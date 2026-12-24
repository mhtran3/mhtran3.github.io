(() => {
  const dialog = document.querySelector('#story-dialog');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const automatic = new Map();
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      const state = automatic.get(entry.target);
      if (state) state.visible = entry.isIntersecting && entry.intersectionRatio >= .35;
    }
    syncMedia();
  }, { threshold: [0, .35] }) : null;

  // A programmatic pause must not be confused with the viewer's pause button.
  function pauseVideo(video) {
    if (video.paused) return;
    const state = automatic.get(video);
    if (state) state.internalPauses++;
    video.pause();
  }
  function inView(video, state) {
    return state.visible && video.isConnected && !document.hidden &&
      (!dialog?.open || dialog.contains(video));
  }
  function syncMedia() {
    for (const [video, state] of automatic) {
      if (!inView(video, state)) pauseVideo(video);
    }
    // Loops wait for a press when the visitor has asked to save data.
    if (motion.matches || navigator.connection?.saveData) return;
    for (const [video, state] of automatic) {
      if (!inView(video, state) || !video.paused || state.userPaused || state.blocked || state.pending) continue;
      // Never interrupt a clip the reader started; silent loops play side by side.
      if ([...document.querySelectorAll('video')].some(other => other !== video && !automatic.has(other) && !other.paused && !other.ended)) continue;
      state.pending = true;
      video.muted = true;
      video.play().then(() => {
        if (!inView(video, state) || motion.matches) pauseVideo(video);
      }).catch(error => {
        // A visibility pause can abort loading; a policy rejection stays manual.
        if (error.name !== 'AbortError') state.blocked = true;
      }).finally(() => {
        state.pending = false;
        // Let a queued pause event record reader intent before retrying.
        setTimeout(syncMedia, 0);
      });
    }
  }
  function observeMedia(root) {
    if (!observer) return; // Native controls remain the fallback.
    root.querySelectorAll('video[data-autoplay="visible"]').forEach(video => {
      if (automatic.has(video)) return;
      const state = { visible: false, userPaused: false, internalPauses: 0, pending: false, blocked: false };
      automatic.set(video, state);
      video.muted = true;
      video.addEventListener('pause', () => {
        if (state.internalPauses) state.internalPauses--;
        else if (!video.ended) state.userPaused = true;
      });
      video.addEventListener('play', () => { state.userPaused = false; });
      // Unplayable file: stop trying; the poster and link remain.
      video.querySelector('source:last-of-type')?.addEventListener('error', () => { state.blocked = true; });
      // Controls hide while a clip plays on its own, and return on hover, focus, tap or pause.
      let over = false, focused = false, tapped = 0;
      const controls = () => { video.controls = over || focused || video.paused || !!tapped; };
      video.tabIndex = 0;
      video.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { over = true; controls(); } });
      video.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') { over = false; controls(); } });
      video.addEventListener('pointerdown', event => {
        if (event.pointerType === 'mouse') return;
        clearTimeout(tapped); tapped = setTimeout(() => { tapped = 0; controls(); }, 3500); controls();
      });
      video.addEventListener('focus', () => { focused = true; controls(); });
      video.addEventListener('blur', () => { focused = false; controls(); });
      ['play', 'pause'].forEach(type => video.addEventListener(type, controls));
      // Space or K toggles the focused clip in every browser.
      video.addEventListener('keydown', event => {
        if (event.target !== video || !(event.key === ' ' || event.key === 'k' || event.key === 'K')) return;
        event.preventDefault();
        if (video.paused) video.play().catch(() => {}); else video.pause();
      });
      controls();
      observer.observe(video);
    });
  }
  function releaseMedia(root) {
    root.querySelectorAll('video').forEach(video => {
      pauseVideo(video);
      observer?.unobserve(video);
      automatic.delete(video);
    });
  }
  // A clip the reader starts plays alone; loops keep running.
  document.addEventListener('play', event => {
    if (event.target.tagName !== 'VIDEO' || automatic.has(event.target)) return;
    document.querySelectorAll('video').forEach(video => {
      if (video !== event.target) pauseVideo(video);
    });
  }, true);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) document.querySelectorAll('video').forEach(pauseVideo);
    else syncMedia();
  });
  motion.addEventListener('change', () => {
    if (motion.matches) automatic.forEach((_state, video) => pauseVideo(video));
    else syncMedia();
  });

  if (dialog && typeof dialog.showModal === 'function') {
    const content = document.querySelector('#dialog-content');
    const closeButton = document.querySelector('#close-dialog');
    let opener = null;

    // Delegation also handles links inside cloned stories.
    document.addEventListener('click', event => {
        const link = event.target.closest?.('[data-story]');
        if (!link) return;
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const story = document.getElementById(link.dataset.story);
        if (!story) return;
        event.preventDefault();
        if (!dialog.open) opener = link;
        releaseMedia(content);
        document.querySelectorAll('video').forEach(pauseVideo);
        content.replaceChildren(...Array.from(story.children, child => child.cloneNode(true)));
        content.querySelector('h2').id = 'dialog-title';
        content.querySelectorAll('video[data-poster]').forEach(v => { v.poster = v.dataset.poster; });
        document.body.classList.add('dialog-open');
        if (!dialog.open) dialog.showModal();
        observeMedia(content);
        syncMedia();
        dialog.scrollTop = 0;
        closeButton.focus({ preventScroll: true });
    });
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      const rect = dialog.getBoundingClientRect();
      if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
    });
    dialog.addEventListener('close', () => {
      // Closing a story must stop its media, including audio added in future work.
      releaseMedia(content);
      content.replaceChildren();
      document.body.classList.remove('dialog-open');
      opener?.focus({ preventScroll: true });
      syncMedia();
    });
    // Native anchors remain readable without JavaScript and for direct story links.
    function showDirectStory() {
      const id = window.location.hash.slice(1);
      if (document.getElementById(id)?.classList.contains('story')) {
        document.getElementById(id).querySelectorAll('video[data-poster]').forEach(v => { v.poster = v.dataset.poster; });
        document.documentElement.classList.remove('js-ready');
      }
    }
    document.documentElement.classList.add('js-ready');
    showDirectStory();
    window.addEventListener('hashchange', showDirectStory);
  }
  // Observe only after the enhanced page has hidden its source story library.
  observeMedia(document);
})();

// Seal comparison: one position moves the line through both seals. On touch, only a sideways
// drag or a tap moves it, so scrolling past never does. The range input handles keyboards.
document.querySelectorAll('.compare').forEach(compare => {
  const range = compare.querySelector('.cmp-range');
  const set = value => {
    const cut = Math.min(100, Math.max(0, value)), whole = Math.round(cut);
    compare.style.setProperty('--cut', `${cut}%`);
    range.value = whole;
    range.setAttribute('aria-valuetext', `${whole}% as given, ${100 - whole}% restored`);
  };
  range.addEventListener('input', () => set(+range.value));
  compare.querySelectorAll('.seal-cmp').forEach(seal => {
    const place = e => { const box = seal.getBoundingClientRect(); set((e.clientX - box.left) / box.width * 100); };
    seal.addEventListener('pointerdown', down => {
      if (down.button) return;
      let drag = down.pointerType === 'mouse';
      if (drag) { down.preventDefault(); place(down); }
      seal.setPointerCapture(down.pointerId);
      const move = e => { if (drag ||= Math.abs(e.clientX - down.clientX) > 6) place(e); };
      const end = e => {
        if (!drag && e.type === 'pointerup') place(e);   // a tap moves the line there
        seal.removeEventListener('pointermove', move);
        seal.removeEventListener('pointerup', end);
        seal.removeEventListener('pointercancel', end);
      };
      seal.addEventListener('pointermove', move);
      seal.addEventListener('pointerup', end);
      seal.addEventListener('pointercancel', end);
    });
  });
  compare.classList.add('compare-ready');
  set(+range.value);
  // The first time the seals come into view, the line sweeps across once to show what it does; not
  // with reduced motion or Eye candy off, and never once the reader has touched it.
  let touched = false;
  ['pointerdown', 'keydown', 'focusin'].forEach(type => compare.addEventListener(type, () => { touched = true; }));
  const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('still');
  if (!('IntersectionObserver' in window)) return;
  const seen = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    seen.disconnect();
    if (touched || calm()) return;
    const keys = [[0, 50], [.32, 16], [.72, 84], [1, 50]], length = 2600;
    let start = null;
    const step = now => {
      if (touched) return;
      start ??= now;
      const t = Math.min(1, (now - start) / length);
      const i = keys.findIndex(([at]) => at >= t) || 1;
      const [t0, v0] = keys[i - 1], [t1, v1] = keys[i];
      const f = (1 - Math.cos(Math.PI * (t - t0) / (t1 - t0))) / 2;   // ease in and out of each stop
      set(v0 + (v1 - v0) * f);
      if (t < 1) requestAnimationFrame(step);
    };
    setTimeout(() => requestAnimationFrame(step), 350);
  }, { threshold: .6 });
  seen.observe(compare.querySelector('.compare-seals'));
});
// Papers on the table: each turns by its --tilt. Its outline is a clip-path polygon sized to the
// paper (recomputed when it resizes, never on scroll), so the light inside stays fixed to the room
// while the words turn. A folded pamphlet also gets the outline of its inside page, splayed a little
// from the fold, and the shadow its lifted cover casts on it; a note folded twice gets the layers
// beneath it. Narrow screens get a gentler turn. Papers off screen switch their light off.
(() => {
  const papers = [...document.querySelectorAll('.pp')];
  if (!papers.length || !('ResizeObserver' in window)) return;
  const narrow = window.matchMedia('(max-width: 860px)');
  const M = 14;   // the shadow and inside-page layers are drawn in a box this much larger all round
  const poly = (pts, o = 0) => `polygon(${pts.map(([x, y]) => `${(x + o).toFixed(1)}px ${(y + o).toFixed(1)}px`).join(', ')})`;
  function shape(pp) {
    const tilt = parseFloat(getComputedStyle(pp).getPropertyValue('--tilt')) || 0;
    const turn = narrow.matches ? tilt * .35 : tilt;
    const s = Math.abs(Math.sin(turn * Math.PI / 180));
    const w = pp.offsetWidth, h = pp.offsetHeight;
    const a = h * s, b = w * s;   // how far each corner moves along its edge
    const [tl, tr, br, bl] = turn >= 0 ? [[a, 0], [w, b], [w - a, h], [0, h - b]] : [[0, b], [w - a, 0], [w, h - b], [a, h]];
    // The paper's own directions: u along the top edge, v down the fold.
    const unit = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / d, (q[1] - p[1]) / d]; };
    const u = unit(tl, tr), v = unit(tl, bl);
    const at = (p, du, dv) => [p[0] + du * u[0] + dv * v[0], p[1] + du * u[1] + dv * v[1]];
    let outline = [tl, tr, br, bl], outer = outline;
    if (pp.classList.contains('pp--quarter')) {
      // Folded twice, down the left and across the top. The layers inside stay within those folds and
      // fan out toward the open corner, each out of line with the next; where the folds meet, the corner
      // is blunted by the bulk of paper wrapped inside it.
      outline = [at(tl, 0, 3.5), at(tl, 1, 1), at(tl, 3.5, 0), tr, br, bl];
      const layers = [
        [[.5, .5], [.6, .3], [2.6, 2.2], [.4, .7]],
        [[.5, .5], [1.1, .4], [4.2, 4.8], [.5, 1.1]],
        [[.5, .5], [.8, .5], [6.4, 5.6], [.6, 1.5]],
      ];
      const corners = [tl, tr, br, bl];
      layers.forEach((offsets, i) => pp.style.setProperty(i ? `--back-clip-${i + 1}` : '--back-clip',
        poly(corners.map((c, j) => at(c, ...offsets[j])), M)));
      outer = [...outline.slice(0, 3), at(tr, 1.1, .5), at(br, 6.4, 5.6), at(bl, .6, 1.5)];
      pp.style.setProperty('--lift-clip', poly([tl, at(tr, .5, .5), at(br, 2.5, 2.5), at(bl, .5, .5)], M));
    } else if (pp.querySelector(':scope > .pp-back')) {
      const n = papers.indexOf(pp), wide = 7.5 + n % 3 * 1.5, low = 6.5 + (n + 1) % 3 * 1.5;
      // The inside page is joined to the cover at the fold and fans out toward the open corner.
      outer = [at(tl, .5, 0), at(tr, 2, -.3), at(br, wide, low), at(bl, .5, 1.2)];
      pp.style.setProperty('--back-clip', poly(outer, M));
      pp.style.setProperty('--lift-clip', poly([at(tl, 0, 1), at(tr, 1.5, 2), at(br, wide * .7, low * .75), at(bl, 0, 1.5)], M));
    }
    pp.style.setProperty('--clip', poly(outline));
    pp.style.setProperty('--outer-clip', poly(outer, M));
    pp.style.setProperty('--a', `${a}px`);
    pp.style.setProperty('--b', `${b}px`);
    pp.style.setProperty('--turn', `${turn}deg`);
    const k = papers.indexOf(pp);
    // Set directly: a style variable inside the background would make the texture redraw on every light change.
    const grain = pp.querySelector('.pp-grain'); if (grain) grain.style.backgroundPosition = `${k * 137 % 384}px ${k * 211 % 384}px`;
  }
  const resize = new ResizeObserver(entries => entries.forEach(e => shape(e.target)));
  papers.forEach(pp => resize.observe(pp));
  narrow.addEventListener('change', () => papers.forEach(shape));
  if ('IntersectionObserver' in window) {
    const seen = new IntersectionObserver(entries => entries.forEach(e => e.target.classList.toggle('is-away', !e.isIntersecting)),
      { rootMargin: '25% 0px' });
    [...papers, ...document.querySelectorAll('.panel, .counter-light')].forEach(el => seen.observe(el));
    // Once the counter hides the table, the table's light holds still.
    const front = document.querySelector('.counter-front');
    if (front) new IntersectionObserver(([e]) => document.body.classList.toggle('at-counter', e.isIntersecting), { rootMargin: '0% 0% -55%' }).observe(front);
  }
})();

// Native anchors work without JS. Mark arrival once scrolling has settled.
(() => {
  let frame = 0, timer = 0, active = null;
  document.querySelectorAll('.role-links a').forEach(link => {
    link.addEventListener('click', event => {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const card = document.getElementById(link.hash.slice(1));
      if (!card) return;
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      active?.classList.remove('role-arrival');
      active = card;
      const keyboard = event.detail === 0, start = performance.now();
      let last = window.scrollY, stable = start;
      function settled(now) {
        if (Math.abs(window.scrollY - last) > .5) stable = now;
        last = window.scrollY;
        if ((now - start < 180 || now - stable < 100) && now - start < 2500) {
          frame = requestAnimationFrame(settled);
          return;
        }
        if (keyboard) card.querySelector('.pp-link')?.focus({ preventScroll: true });
        card.classList.add('role-arrival');
        timer = setTimeout(() => card.classList.remove('role-arrival'), 1600);
      }
      frame = requestAnimationFrame(settled);
    });
  });
})();

// The note by the lamp: a hello that follows the café clock (lighting.js).
(() => {
  const el = document.querySelector('#greeting');
  if (!el) return;
  const parts = [[300, 'Late night? Same here.|Up late too?'], [480, 'Up before the sun?|Early start today.'],
    [720, 'Morning. Coffee first?|Vietnamese coffee time.'], [1020, 'Afternoon nap, anyone?|Afternoon slump?'],
    [1260, 'Evening. Tea time?|Long day?'], [1440, 'Winding down?|Tea before bed?']]
    .map(([end, lines]) => [end, lines.split('|')[Math.random() * 2 | 0]]);
  document.addEventListener('cafe:light', event => {
    const text = parts.find(([end]) => event.detail.minute % 1440 < end)[1];
    if (el.textContent !== text) el.textContent = text;
  });
})();
