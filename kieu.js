// The little red book on the counter. cafe.js loads this file, its words (kieu-lines.js) and kieu.css when
// someone says yes to it. It's bói Kiều: ask a question, open Truyện Kiều anywhere, and read where you land.
(() => {
  // Whichever script arrives second starts things off.
  if (window.kieuLines) begin(); else addEventListener('kieu:lines', begin, { once: true });

  function begin() {
    const small = document.querySelector('.little-book');
    if (!small || typeof HTMLDialogElement !== 'function') return;
    const { verses: VERSES, openings: OPENINGS, sources: SOURCES, about: ABOUT } = window.kieuLines;

    const make = (tag, className, text) => {
      const el = document.createElement(tag);
      if (className) el.className = className;
      if (text) el.textContent = text;
      return el;
    };
    const vietnamese = el => { el.lang = 'vi'; return el; };
    // Puts text into a paragraph, with [words](key) as links to the sources and *words* in italics.
    const written = text => {
      const p = make('p');
      text.split(/(\[[^\]]+\]\(\w+\)|\*[^*]+\*)/).forEach(part => {
        const link = part.match(/^\[(.+)\]\((\w+)\)$/);
        if (link) {
          const a = make('a', '', link[1]);
          a.href = SOURCES[link[2]];
          a.target = '_blank';
          a.rel = 'noopener';
          p.append(a);
        } else p.append(/^\*.+\*$/.test(part) ? make('cite', '', part.slice(1, -1)) : part);
      });
      return p;
    };
    const more = (className, label, ...inside) => {
      const details = make('details', className);
      details.append(make('summary', '', label), ...inside);
      return details;
    };
    // Turns something a little, a different amount every time, so nothing sits quite straight.
    const askew = (el, most) => {
      const lean = (.35 + Math.random() * .65) * most;
      el.style.setProperty('--lean', `${(Math.random() < .5 ? -lean : lean).toFixed(2)}deg`);
      return el;
    };

    // ——— Two languages ———
    const ENGLISH = {
      close: 'Close', title: 'Ask the book', again: 'Ask something else', open: 'Open the book', landed: 'Where you landed',
      about: 'About this custom', why: 'Why it says that',
      credit: ['Just for fun. The book is ', ' (The Tale of Kiều), by Nguyễn Du (1765–1820).'],
      note: ['This is *The Tale of Kiều*, a long poem that people in Vietnam open at random when they want advice.',
        'Think of a question, then open the book anywhere. You’ll get two lines from the poem, in Vietnamese and in English, and what they could mean for your question.'],
    };
    let speaking = 'en';
    const ui = () => speaking === 'vi' ? window.kieuTiengViet.ui : ENGLISH;
    // The Vietnamese words are a second file, fetched the first time someone wants them.
    let fetching;
    const fetchVietnamese = () => fetching ??= new Promise((resolve, reject) => {
      const script = make('script');
      script.src = document.querySelector('script[data-vi-src]').dataset.viSrc;
      script.onload = resolve;
      script.onerror = () => { fetching = null; script.remove(); reject(new Error('No Vietnamese words')); };
      document.head.append(script);
    });
    const remember = language => { try { localStorage.setItem('kieu-language', language); } catch { /* private window */ } };
    const preferred = () => {
      try { const kept = localStorage.getItem('kieu-language'); if (kept) return kept; } catch { /* private window */ }
      return /^vi\b/i.test(navigator.language) ? 'vi' : 'en';
    };

    // ——— The reading ———
    const dialog = make('dialog', 'kieu');
    dialog.setAttribute('aria-labelledby', 'kieu-title');
    const close = make('button', 'kieu-close');
    close.type = 'button';
    const swap = make('button', 'kieu-swap');
    swap.type = 'button';
    const title = make('h2', 'visually-hidden');
    title.id = 'kieu-title';
    const stage = make('div', 'kieu-stage');
    const again = make('button', 'kieu-again');
    again.type = 'button';
    const credit = make('p', 'kieu-credit');
    const about = more('kieu-about', '');
    about.addEventListener('toggle', () => { if (about.open) about.scrollIntoView({ block: 'nearest' }); });
    dialog.append(close, swap, title, stage, again, about, credit);
    // Everything around the reading, in whichever language is on.
    function label() {
      const words = ui();
      dialog.lang = speaking;
      close.textContent = words.close;
      title.textContent = words.title;
      again.textContent = words.again;
      swap.textContent = speaking === 'vi' ? 'English' : 'Tiếng Việt';
      swap.lang = speaking === 'vi' ? 'en' : 'vi';
      credit.replaceChildren(words.credit[0], vietnamese(make('cite', '', 'Truyện Kiều')), words.credit[1]);
      about.replaceChildren(make('summary', '', words.about), ...(speaking === 'vi' ? window.kieuTiengViet.about : ABOUT).map(written));
    }
    document.body.append(dialog);

    const seen = [];
    function choose(at) {
      // Land near the spot that was pressed, but not on anything from the last few tries.
      const middle = at * (VERSES.length - 1);
      const near = VERSES.map((_verse, i) => i).filter(i => !seen.includes(i))
        .sort((a, b) => Math.abs(a - middle) - Math.abs(b - middle)).slice(0, 4);
      const pick = near[Math.floor(Math.random() * near.length)];
      seen.push(pick);
      if (seen.length > 12) seen.shift();
      return VERSES[pick];
    }

    function closed() {
      showing = null;
      stage.className = 'kieu-stage';
      again.hidden = true;
      about.open = false;
      const book = askew(make('button', 'kieu-book'), 1.4);
      book.type = 'button';
      book.append(make('span', 'kieu-gap'), make('span', 'visually-hidden', ui().open));
      let at = null;
      const move = to => { at = Math.max(0, Math.min(1, to)); book.style.setProperty('--at', at); book.classList.add('is-parted'); };
      const under = event => { const box = book.getBoundingClientRect(); return (event.clientX - box.left - 16) / (box.width - 32); };
      book.addEventListener('pointermove', event => { if (!book.classList.contains('is-opening')) move(under(event)); });
      book.addEventListener('keydown', event => {
        const step = { ArrowLeft: -.05, ArrowRight: .05 }[event.key];
        if (step) { event.preventDefault(); move((at ?? .5) + step); }
      });
      book.addEventListener('click', event => {
        if (book.classList.contains('is-opening')) return;
        // A key press opens the book where the arrow keys left it, or anywhere at all.
        move(event.detail ? under(event) : at ?? Math.random());
        const verse = choose(at);
        book.classList.add('is-opening');
        const still = document.body.classList.contains('still') || matchMedia('(prefers-reduced-motion: reduce)').matches;
        setTimeout(() => { if (book.isConnected && dialog.open) opened(verse); }, still ? 0 : 380);
      });
      const note = askew(make('div', 'kieu-note'), 1.1);
      note.append(...ui().note.map(written));
      stage.replaceChildren(book, note);
      return book;
    }

    // The reading is on today's page off a block calendar, the kind that hangs in every kitchen. In Vietnamese the
    // two lines are printed on it as they are, the way those calendars print a verse for the day.
    function leafFor([line, one, two, ...english]) {
      const inVietnamese = speaking === 'vi';
      const [reading, story, why, sources] = inVietnamese ? window.kieuTiengViet.verses[line] : english;
      if (inVietnamese) [one, two] = OPENINGS[Math.floor((line - 1) / 20)].split('|').slice((line - 1) % 20);
      const leaf = make('div', 'kieu-leaf');
      const today = new Date();
      const day = make('p', 'kieu-day');
      day.setAttribute('aria-hidden', 'true');
      day.dataset.day = today.getDay();
      day.append(make('b', '', String(today.getDate())), make('span', '', today.toLocaleDateString(inVietnamese ? 'vi-VN' : 'en-US', { weekday: 'long' })));
      const couplet = make('p', 'kieu-lines');
      couplet.append(make('span', '', one), ' ', make('span', '', two));
      // A screen reader has just read these out from the book.
      if (inVietnamese) couplet.setAttribute('aria-hidden', 'true');
      leaf.append(day, couplet, make('p', 'kieu-story', story), make('p', 'kieu-reading', reading),
        more('kieu-why', ui().why, written(why), written(sources)));
      return leaf;
    }

    let showing = null;
    function opened(verse) {
      const [line] = verse;
      showing = verse;
      stage.className = 'kieu-stage is-open';
      const opening = Math.floor((line - 1) / 20);
      const lines = OPENINGS[opening].split('|');
      const spread = askew(make('div', 'kieu-spread'), .7);
      // The stack of pages on each side is as thick as it would be this far into the book.
      spread.style.setProperty('--read', (line / 3254).toFixed(3));
      for (const side of [0, 1]) {
        const page = make('div', 'kieu-page');
        lines.slice(side * 10, side * 10 + 10).forEach((_line, i, all) => {
          if (i % 2) return;
          const couplet = vietnamese(make('p', 'kieu-couplet'));
          couplet.append(make('span', '', all[i]), ' ', make('span', '', all[i + 1]));
          // The other lines are there to look at; a screen reader goes straight to the two that count.
          if (opening * 20 + side * 10 + i + 1 === line) { couplet.classList.add('is-yours'); page.classList.add('has-yours'); }
          else couplet.setAttribute('aria-hidden', 'true');
          page.append(couplet);
        });
        const number = make('p', 'kieu-folio', String(opening * 2 + side + 1));
        number.setAttribute('aria-hidden', 'true');
        page.append(number);
        spread.append(page);
      }

      const leaf = askew(leafFor(verse), 1.1);
      const answer = make('div', 'kieu-answer');
      answer.tabIndex = -1;
      answer.setAttribute('role', 'group');
      answer.setAttribute('aria-label', ui().landed);
      answer.append(spread, leaf);
      stage.replaceChildren(answer);
      again.hidden = false;
      dialog.scrollTop = 0;
      answer.focus({ preventScroll: true });
    }

    again.addEventListener('click', () => { const book = closed(); dialog.scrollTop = 0; book.focus({ preventScroll: true }); });
    // Changing the language keeps the same two lines, and whatever was unfolded stays unfolded.
    swap.addEventListener('click', async () => {
      const next = speaking === 'vi' ? 'en' : 'vi';
      if (next === 'vi') { try { await fetchVietnamese(); } catch { return; } }
      speaking = next;
      remember(next);
      label();
      if (showing) {
        const old = stage.querySelector('.kieu-leaf'), leaf = leafFor(showing);
        leaf.style.cssText = old.style.cssText;
        leaf.style.animation = 'none';
        leaf.querySelector('.kieu-why').open = old.querySelector('.kieu-why').open;
        old.replaceWith(leaf);
        stage.querySelector('.kieu-answer').setAttribute('aria-label', ui().landed);
      } else {
        stage.querySelector('.kieu-note')?.replaceChildren(...ui().note.map(written));
        stage.querySelector('.kieu-book .visually-hidden')?.replaceChildren(ui().open);
      }
    });
    // The café table itself comes along, with whatever light is on it, and goes back when the book is put away.
    const table = document.querySelector('.cafe-table');
    const home = table && document.createComment('table');
    const open = () => {
      if (table) { table.before(home); dialog.prepend(table); }
      document.body.classList.add('dialog-open');
      const book = closed();
      dialog.showModal();
      book.focus({ preventScroll: true });
    };
    small.addEventListener('kieu:open', open);
    // Only Close or Esc puts the book away: a click that misses it shouldn't end the reading.
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => {
      document.body.classList.remove('dialog-open');
      if (table) home.replaceWith(table);
      small.focus({ preventScroll: true });
    });
    (preferred() === 'vi' ? fetchVietnamese().then(() => { speaking = 'vi'; }).catch(() => {}) : Promise.resolve())
      .then(() => { label(); open(); });
  }
})();
