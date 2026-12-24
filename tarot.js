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

    const { cards: CARDS, pairs: PAIRS, ...LINES } = window.tarotLines;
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

    // ——— What a card says by itself, as it's turned over ———
    const says = ({ index, reversed }, place) => {
      const [spot, side] = [['here', 'snag', 'try'][place], reversed ? 'reversed' : 'upright'];
      return fresh(`${index}-${spot}-${side}`, CARDS[index][spot][side]);
    };

    // ——— What the three say together ———
    // One thing to notice about all of them, one line about two of them, something about what's on the
    // visitor's mind if they said, and a question to leave with.
    function together(hand) {
      memory.said.draws = (memory.said.draws || 0) + 1;
      const opening = comeback(hand) || look(hand);
      return [opening, pair(hand), ...about(hand[2]), fresh(`question-${hand[1].index}`, LINES.questions[hand[1].index])];
    }

    // Out of several choices, one that hasn't been used for the longest.
    function rested(keys) {
      const used = key => memory.said[key] || 0;
      const key = any(keys.filter(key => used(key) === Math.min(...keys.map(used))));
      memory.said[key] = memory.said.draws;
      return key;
    }

    function pair(hand) {
      const pairs = [[0, 1], [1, 2], [0, 2]].map(places => places.map(place => hand[place]).sort((a, b) => a.index - b.index));
      const keys = list => list.map(cards => cards.map(card => card.index).join('-'));
      // Good news about a card that's upside down would argue with its own line.
      // Nor should it repeat the opening, when that was about two cards being next to each other.
      const paired = memory.said['look-neighbors'] === memory.said.draws;
      const fitting = keys(pairs.filter(cards => !paired || cards[1].index - cards[0].index > 1).filter(cards => !cards.some(card => card.reversed) || !LINES.goodNews.includes(keys([cards])[0])));
      const key = rested(fitting.length ? fitting : keys(pairs));
      // The line doesn't always name its two cards, so they lead into it.
      const [first, second] = key.split('-').map(index => called({ index }));
      return { about: `${first} and ${second}.`.replace(/^./, letter => letter.toUpperCase()), text: PAIRS[key] };
    }

    // What the visitor picked, if anything. It's kept for the next draw but never stored.
    let mind = '';
    const about = ({ index, reversed }) => mind ? [{ about: LINES.minds[mind].lead, text: LINES.minds[mind].lines[index][Number(reversed)] }] : [];

    // A card's name in a sentence: "the Fool", "Strength", "the Wheel of Fortune".
    const called = ({ index }) => CARDS[index].name.replace(/^The /, 'the ').replace(/^Wheel/, 'the Wheel');
    const fill = (line, words) => {
      const filled = line.replace(/\{(\w+)\}/g, (_all, word) => words[word] ?? words[word.toLowerCase()].replace(/^./, first => first.toUpperCase()));
      return filled.replace(/^./, first => first.toUpperCase());
    };

    // A card from the last draw, or one that keeps turning up. Someone drawing again and again would see
    // one most of the time, so never twice running, and not every time after that.
    function comeback(hand) {
      const { draws, cameBackAt = -1 } = memory.said;
      if (draws - cameBackAt < 2 || Math.random() < .4) return '';
      const line = returning(hand);
      if (line) memory.said.cameBackAt = draws;
      return line;
    }

    function returning(hand) {
      const before = memory.hands.at(-1) || [];
      const lately = card => memory.hands.filter(past => past.some(([index]) => index === card.index)).length + 1;
      const often = hand.filter(card => lately(card) >= 5).sort((a, b) => lately(b) - lately(a))[0];
      if (often) {
        const count = lately(often);
        return fill(fresh('keepsComing', LINES.keepsComing), {
          card: called(often), draws: memory.hands.length + 1, count: { 5: 'five', 6: 'six' }[count] || count, nth: { 5: 'fifth', 6: 'sixth' }[count] || `${count}th`,
        });
      }
      const back = hand.find(card => before.some(([index]) => index === card.index));
      if (!back) return '';
      const turned = before.find(([index]) => index === back.index)[1] !== Number(back.reversed);
      return fill(turned ? fresh('cameBackTurned', LINES.cameBackTurned) : fresh('cameBack', LINES.cameBack), { card: called(back) });
    }

    // Everything that's true of these three, side by side, and then one of them.
    function look(hand) {
      const { looks } = LINES;
      const seen = {};
      const see = (kind, list, words = {}) => { seen[kind] = [list, words]; };
      const numbers = hand.map(card => card.index);
      const having = set => hand.filter(card => set.includes(card.index));

      hand.forEach((card, place) => {
        const facing = looks.facing[card.index];
        if (!facing || card.reversed) return;
        const next = hand[place + facing.way];
        if (next) see(`facing-${card.index}`, [facing.toward], { card: called(next) });
        // In the middle there's always someone to face, so this is a card at the edge looking out.
        else see(`facing-${card.index}`, [facing.away]);
      });

      const upsideDown = hand.filter(card => card.reversed);
      if (upsideDown.length === 3) see('allReversed', looks.allReversed);
      else if (!upsideDown.length) see('allUpright', looks.allUpright);
      else {
        const odd = hand.findIndex(card => card.reversed === (upsideDown.length === 1));
        const kind = upsideDown.length === 1 ? 'oneReversed' : 'oneUpright';
        see(kind, looks[kind][odd], { card: called(hand[odd]) });
      }

      const [low, middle, high] = [...hand].sort((a, b) => a.index - b.index);
      if (numbers[0] < numbers[1] && numbers[1] < numbers[2]) see('rising', looks.rising);
      if (numbers[0] > numbers[1] && numbers[1] > numbers[2]) see('falling', looks.falling);
      const [first, second] = middle.index - low.index === 1 ? [low, middle] : [middle, high];
      if (second.index - first.index === 1) see('neighbors', looks.neighbors, { first: called(first), second: called(second) });

      // The Fool has no place in the count, so he doesn't belong to any part of the deck.
      const parts = numbers.map(number => Math.ceil(number / 7));
      if (!parts.includes(0)) {
        const different = new Set(parts).size;
        if (different === 3) see('oneOfEach', looks.oneOfEach);
        if (different === 1) { const part = ['early', 'middle', 'late'][parts[0] - 1]; see(part, looks[part]); }
      }

      const hard = having([13, 15, 16]);
      const kind = having([17, 19, 21]).filter(card => !card.reversed);
      if (hard.length > 1) see('twoHard', looks.twoHard, { first: called(hard[0]), second: called(hard[1]) });
      else if (hard.length && kind.length === 1) {
        const inOrder = hand.filter(card => card === hard[0] || card === kind[0]);
        const order = inOrder[0] === hard[0] ? 'hardThenKind' : 'kindThenHard';
        see(order, looks[order], { first: called(inOrder[0]), second: called(inOrder[1]) });
      }

      const pictures = { angels: [6, 14, 20], animals: [0, 7, 8, 10, 13, 18, 19, 21], seated: [2, 3, 4, 5, 11], suns: [0, 6, 13, 14, 19], water: [2, 3, 13, 14, 17, 18, 20] };
      for (const [kind, set] of Object.entries(pictures)) {
        const count = having(set).length;
        if (count > 1) see(kind, looks[kind], { count: count === 3 ? 'all three' : 'two' });
      }

      const chosen = rested(Object.keys(seen).map(kind => `look-${kind}`)).slice(5);
      const [list, words] = seen[chosen];
      return fill(fresh(`line-${chosen}-${chosen.startsWith('one') ? hand.findIndex(card => card.reversed === (upsideDown.length === 1)) : ''}`, list), words);
    }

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
        line.append(make('span', 'visually-hidden', `${SPOTS[place]}: `), make('b', '', `${name}${card.reversed ? ', reversed' : ''}.`), ` ${says(card, place)}`);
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
      whole.append(make('p', 'visually-hidden', 'All together:'), ...together(hand).map((said, i, all) => {
        const line = askew(make('p', i === all.length - 1 ? 'tarot-question' : ''), .9);
        if (said.about) line.append(make('b', '', said.about), ' ');
        line.append(make('span', '', said.text || said));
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
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('dialog-open');
      if (table) home.replaceWith(table);
      find.focus({ preventScroll: true });
    });
  }
})();
