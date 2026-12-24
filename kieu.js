// The book behind the chè. cafe.js loads this file, its words (kieu-lines.js) and kieu.css when someone
// finishes the glass. It's bói Kiều: ask a question, open Truyện Kiều anywhere, and read where you land.
(() => {
  // Whichever script arrives second starts things off.
  if (window.kieuLines) begin(); else addEventListener('kieu:lines', begin, { once: true });

  function begin() {
    const drinks = document.querySelector('.counter-drinks');
    const che = document.querySelector('.sip-che');
    if (!drinks || !che || typeof HTMLDialogElement !== 'function') return;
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

    // ——— The book on the counter ———
    // The picture sits behind the glass and the button in front, so nothing covers the place you press.
    const find = make('button', 'kieu-find');
    find.type = 'button';
    find.append(make('span', 'visually-hidden', 'Pick up the book behind the chè'));
    const small = make('span', 'kieu-small');
    small.setAttribute('aria-hidden', 'true');
    che.after(find, small);
    const status = document.querySelector('#cafe-status');
    setTimeout(() => { if (status) status.textContent = 'The glass is empty. There’s a small book behind it.'; }, 1200);

    // ——— The reading ———
    const dialog = make('dialog', 'kieu');
    dialog.setAttribute('aria-labelledby', 'kieu-title');
    const close = make('button', 'kieu-close', 'Close');
    close.type = 'button';
    const title = make('h2', 'visually-hidden', 'Ask the book');
    title.id = 'kieu-title';
    const stage = make('div', 'kieu-stage');
    const again = make('button', 'kieu-again', 'Ask something else');
    again.type = 'button';
    const credit = make('p', 'kieu-credit', 'Just for fun. The book is ');
    credit.append(vietnamese(make('cite', '', 'Truyện Kiều')), ', by Nguyễn Du (1765–1820).');
    const about = more('kieu-about', 'More about bói Kiều', ...ABOUT.map(written));
    about.addEventListener('toggle', () => { if (about.open) about.scrollIntoView({ block: 'nearest' }); });
    dialog.append(close, title, stage, again, about, credit);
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
      stage.className = 'kieu-stage';
      again.hidden = true;
      about.open = false;
      const book = askew(make('button', 'kieu-book'), 1.4);
      book.type = 'button';
      book.append(make('span', 'kieu-gap'), make('span', 'visually-hidden', 'Open the book'));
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
      const greeting = make('p', '', 'Some people greet it first: ');
      greeting.append(vietnamese(make('i', '', 'Lạy vua Từ Hải, lạy vãi Giác Duyên, lạy tiên Thúy Kiều.')), ' That’s a rebel king, a nun and Kiều herself.');
      note.append(make('p', '', 'Tell the book your name and what you want to know. Not out loud. Then open it anywhere.'),
        greeting, make('p', '', 'Whatever you land on is about you. Never mind the plot.'));
      stage.replaceChildren(book, note);
      return book;
    }

    function opened([line, one, two, reading, story, why, sources]) {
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

      // The reading is on today's page off a block calendar, the kind that hangs in every kitchen.
      const leaf = askew(make('div', 'kieu-leaf'), 1.1);
      const today = new Date();
      const day = make('p', 'kieu-day');
      day.setAttribute('aria-hidden', 'true');
      day.dataset.day = today.getDay();
      day.append(make('b', '', String(today.getDate())), vietnamese(make('span', '', ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'][today.getDay()])));
      const english = make('p', 'kieu-english');
      english.append(make('span', '', one), ' ', make('span', '', two));
      leaf.append(day, english, make('p', 'kieu-reading', reading), make('p', 'kieu-story', story),
        more('kieu-why', 'Why it says that', written(why), written(sources)));

      const answer = make('div', 'kieu-answer');
      answer.tabIndex = -1;
      answer.setAttribute('role', 'group');
      answer.setAttribute('aria-label', 'Where you landed');
      answer.append(spread, leaf);
      stage.replaceChildren(answer);
      again.hidden = false;
      dialog.scrollTop = 0;
      answer.focus({ preventScroll: true });
    }

    again.addEventListener('click', () => { const book = closed(); dialog.scrollTop = 0; book.focus({ preventScroll: true }); });
    // The café table itself comes along, with whatever light is on it, and goes back when the book is put away.
    const table = document.querySelector('.cafe-table');
    const home = table && document.createComment('table');
    find.addEventListener('click', () => {
      if (table) { table.before(home); dialog.prepend(table); }
      document.body.classList.add('dialog-open');
      const book = closed();
      dialog.showModal();
      book.focus({ preventScroll: true });
    });
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('dialog-open');
      if (table) home.replaceWith(table);
      find.focus({ preventScroll: true });
    });
  }
})();
