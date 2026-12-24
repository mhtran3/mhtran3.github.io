// The card under the egg coffee. cafe.js loads this file, its words (tarot-lines.js) and tarot.css when
// someone finishes the cup; the pictures load only for the cards that are dealt.
(() => {
  // Whichever script arrives second starts things off.
  if (window.tarotLines) begin(); else addEventListener('tarot:lines', begin, { once: true });

  function begin() {
    const drinks = document.querySelector('.counter-drinks');
    const coffee = document.querySelector('.sip-coffee');
    if (!drinks || !coffee || typeof HTMLDialogElement !== 'function') return;

    const SPOTS = ['Where you are', 'What’s in the way', 'What to try'];

    // Any picture shaped roughly like a card works here, at any size: it's cropped to fit. Drop in a
    // sharper scan or a new drawing under the same number and nothing else has to change.
    const picture = index => `assets/tarot/${String(index).padStart(2, '0')}.webp`;

    const { cards: CARDS, ...LINES } = window.tarotLines;
    const any = list => list[Math.floor(Math.random() * list.length)];

    // ——— What this visitor has drawn before ———
    // Kept in their own browser and never sent anywhere. It stops a line from coming up twice running,
    // and lets a reading notice when a card comes back. Without storage the draw simply forgets.
    const KEEP = 10;
    const memory = (() => {
      try {
        const saved = JSON.parse(localStorage.getItem('tarot'));
        if (Array.isArray(saved?.hands) && saved.hands.every(past => Array.isArray(past) && past.every(Array.isArray)) && saved.said && typeof saved.said === 'object') return saved;
      } catch { /* start fresh */ }
      return { hands: [], said: {} };
    })();
    const remember = () => { try { localStorage.setItem('tarot', JSON.stringify(memory)); } catch { /* fine */ } };

    // One line from a list, never the one it gave last time.
    function fresh(key, list) {
      const line = any(list.length > 1 ? list.map((_line, i) => i).filter(i => i !== memory.said[key]) : [0]);
      memory.said[key] = line;
      return list[line];
    }

    // ——— What the cards say ———
    // The three lines are picked together, before any card is turned, so they follow from each other: how
    // things stand, what's in the way, and what this third card would do about that.
    const side = card => card.reversed ? 'reversed' : 'upright';
    function plan([here, snag, advice]) {
      const stands = fresh(`${here.index}-here-${side(here)}`, CARDS[here.index].here[side(here)]);
      // A line that would argue with the first card is left out.
      const fits = CARDS[snag.index].snag[side(snag)].filter(line => !line.not?.split(' ').includes(stands.stage));
      const trouble = fresh(`${snag.index}-snag-${side(snag)}`, fits);
      const [say, brief, ...rest] = CARDS[advice.index].try[side(advice)][trouble.kind];
      return { stands, trouble, brief, says: [stands.say, trouble.say, [say, ...rest].join(' ')] };
    }

    // What the visitor picked, if anything. It's kept for the next draw but never stored.
    let mind = '';

    // All three together, as one thought: the first two cards, something kind about the part of life
    // they picked or about the trouble itself, then the third card's advice again, in a few words.
    function together(hand, { stands, trouble, brief }) {
      const { stage } = stands, { kind } = trouble, { any: usual, hard } = LINES.comfort[kind];
      const join = ['new', 'going', 'ending'].includes(stage) ? 'but' : 'and';
      let kindly;
      if (mind) {
        const { lead, lines } = LINES.minds[mind];
        kindly = fresh(`topic-${kind}`, lines[kind]);
        if (lead) kindly = `${lead} ${kindly.replace(/^./, first => first.toLowerCase())}`;
      } else kindly = fresh(`comfort-${kind}`, stage === 'hard' ? [...usual, ...hard] : usual);
      const thought = `${stands.brief}, ${join} ${trouble.brief}. ${kindly}`;
      const lines = [`${thought} ${capital(fresh('start', LINES.start).replace('{card}', called(hand[2])).replace('{advice}', brief))}`];
      const before = memory.hands.at(-1) || [];
      const back = hand.findIndex((card, place) => before[place]?.[0] === card.index);
      if (back >= 0) lines.unshift(capital(LINES.again[back].replace('{card}', called(hand[back]))));
      return lines;
    }

    // A card's name in a sentence: "the Fool", "Strength", "the Wheel of Fortune".
    const called = ({ index }) => CARDS[index].name.replace(/^The /, 'the ').replace(/^Wheel/, 'the Wheel').replace(/^Death|the Devil/, '$& card').replace(/^Death/, 'the Death');
    const capital = text => text.replace(/^./, first => first.toUpperCase());

    const make = (tag, className, text) => {
      const el = document.createElement(tag);
      if (className) el.className = className;
      if (text) el.textContent = text;
      return el;
    };

    // ——— The card on the counter ———
    // The picture sits behind the drinks and the button in front, so the bowl covers the card's edge
    // but nothing covers the place you press.
    const find = make('button', 'tarot-find');
    find.type = 'button';
    find.append(make('span', 'visually-hidden', 'Pick up the card under the egg coffee'));
    const slip = make('span', 'tarot-slip tarot-back');
    slip.setAttribute('aria-hidden', 'true');
    coffee.after(find, slip);
    const status = document.querySelector('#cafe-status');
    setTimeout(() => { if (status) status.textContent = 'The cup is empty. There’s a card tucked under the bowl.'; }, 1200);

    // ——— The draw ———
    const dialog = make('dialog', 'tarot');
    dialog.setAttribute('aria-labelledby', 'tarot-title');
    const close = make('button', 'tarot-close', 'Close');
    close.type = 'button';
    const title = make('h2', 'visually-hidden', 'Turn over three cards');
    title.id = 'tarot-title';
    const spread = make('div', 'tarot-spread');
    const words = make('div', 'tarot-words');
    words.setAttribute('aria-live', 'polite');
    // Turns something a little, a different amount every time, so nothing sits quite straight.
    const askew = (el, most) => {
      const lean = (.35 + Math.random() * .65) * most;
      el.style.setProperty('--lean', `${(Math.random() < .5 ? -lean : lean).toFixed(2)}deg`);
      return el;
    };
    const paper = make('div', 'tarot-paper');
    paper.append(words);
    const again = make('button', 'tarot-again', 'Draw again');
    again.type = 'button';
    const credit = make('p', 'tarot-credit', 'Just for fun. Cards drawn by Pamela Colman Smith, 1909.');
    dialog.append(close, title, spread, paper, again, credit);
    document.body.append(dialog);

    function deal() {
      // Three different cards from a full deck, each as likely to land either way up.
      const deck = CARDS.map((_card, i) => i);
      const hand = SPOTS.map(() => ({
        index: deck.splice(Math.floor(Math.random() * deck.length), 1)[0], reversed: Math.random() < .5, turned: false,
      }));
      hand.plan = plan(hand);
      again.hidden = true;
      words.replaceChildren(make('p', 'tarot-hint', `${hint()} Then turn the cards over, in any order.`), ask());
      spread.replaceChildren(...hand.map((card, place) => lay(card, place, hand)));
    }

    let today = 0;
    function hint() {
      const now = new Date(), hour = now.getHours(), day = now.getDay();
      today += 1;
      if (today > 3) return LINES.hints.many;
      if (hour < 5) return LINES.hints.late;
      if (hour < 7) return LINES.hints.early;
      if (day === 1 && hour < 12) return LINES.hints.monday;
      if (day === 0 && hour > 17) return LINES.hints.sunday;
      return LINES.hints.usual;
    }

    // Saying what it's about is up to them. The cards turn over either way.
    function ask() {
      const choices = make('div', 'tarot-ask');
      choices.setAttribute('role', 'group');
      const label = make('p', '', 'You can say what it’s about, if you like:');
      label.id = 'tarot-about';
      choices.setAttribute('aria-labelledby', label.id);
      const buttons = Object.entries(LINES.minds).map(([kind, { label: text }]) => {
        const button = make('button', '', text);
        button.type = 'button';
        button.setAttribute('aria-pressed', mind === kind);
        button.addEventListener('click', () => {
          mind = mind === kind ? '' : kind;
          for (const other of buttons) other.setAttribute('aria-pressed', other === button && mind === kind);
        });
        return button;
      });
      choices.append(label, ...buttons);
      return choices;
    }

    function lay(card, place, hand) {
      const { name } = CARDS[card.index];
      const spot = make('div', 'tarot-spot');
      const button = make('button', 'tarot-card');
      button.type = 'button';
      button.style.setProperty('--place', place - 1);
      askew(button, 1.1);
      button.style.setProperty('--drop', `${Math.round(Math.random() * 6 - 3)}px`);
      // Nobody deals at an even pace.
      button.style.setProperty('--wait', `${(place * .13 + Math.random() * .12).toFixed(2)}s`);
      button.setAttribute('aria-label', `${SPOTS[place]}: card face down`);
      const turn = make('span', 'tarot-turn');
      const front = make('span', 'tarot-side tarot-front');
      const face = make('img', 'tarot-face');
      face.src = picture(card.index);
      face.alt = '';
      if (card.reversed) front.classList.add('is-reversed');
      // The same creases, turned a different way on each card.
      front.style.setProperty('--wear', any(['1, 1', '-1, 1', '1, -1', '-1, -1']));
      front.append(face);
      // If a picture can't load, the card turns over blank and the reading still names it.
      face.addEventListener('error', () => face.classList.add('is-missing'));
      turn.append(make('span', 'tarot-side tarot-back'), front);
      button.append(turn);
      spot.append(askew(make('p', 'tarot-where', SPOTS[place]), 1.2), button);

      button.addEventListener('click', async () => {
        if (card.turned) return;
        card.turned = true;
        words.querySelector('.tarot-ask')?.remove();
        // Give a slow picture a moment so the card doesn't turn over blank.
        await Promise.race([face.decode().catch(() => {}), new Promise(done => setTimeout(done, 2500))]);
        if (!button.isConnected) return;
        button.classList.add('is-turned');
        button.setAttribute('aria-disabled', 'true');
        button.setAttribute('aria-label', `${SPOTS[place]}: ${name}${card.reversed ? ', reversed' : ''}`);
        card.shown = true;
        // Its line goes where it belongs in the reading, whichever card was turned first.
        const line = askew(make('p', 'tarot-line'), .9);
        line.dataset.place = place;
        line.append(make('span', 'visually-hidden', `${SPOTS[place]}: `), make('b', '', `${name}${card.reversed ? ', reversed' : ''}.`), ` ${hand.plan.says[place]}`);
        const after = [...words.querySelectorAll('.tarot-line')].find(other => other.dataset.place > place);
        words.insertBefore(line, after || words.querySelector('.tarot-hint'));
        const left = hand.filter(other => !other.shown).length;
        const hint = words.querySelector('.tarot-hint');
        if (left) hint.textContent = left === 2 ? 'Two more.' : 'One more.';
        else { hint.remove(); read(hand); }
      });
      return spot;
    }

    function read(hand) {
      const whole = make('div', 'tarot-together');
      whole.append(make('p', 'visually-hidden', 'All together:'), ...together(hand, hand.plan).map((said, i) => {
        const line = askew(make('p'), .9);
        line.append(make('span', '', said));
        line.style.setProperty('--turn', i);
        return line;
      }));
      words.append(whole);
      memory.hands = [...memory.hands, hand.map(card => [card.index, Number(card.reversed)])].slice(-KEEP);
      remember();
      again.hidden = false;
    }

    const start = () => { deal(); dialog.scrollTop = 0; spread.querySelector('button').focus(); };
    again.addEventListener('click', start);
    // The café table itself comes along, with whatever light is on it, and goes back when the cards are put away.
    const table = document.querySelector('.cafe-table');
    const home = table && document.createComment('table');
    find.addEventListener('click', () => {
      if (table) { table.before(home); dialog.prepend(table); }
      askew(paper, 1.1);
      document.body.classList.add('dialog-open');
      dialog.showModal();
      start();
    });
    // Only Close or Esc puts the cards away: a click that misses a card shouldn't end the reading.
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => {
      document.body.classList.remove('dialog-open');
      if (table) home.replaceWith(table);
      find.focus({ preventScroll: true });
    });
  }
})();
