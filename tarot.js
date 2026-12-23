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

    // ——— Putting a reading together ———
    function compose(hand) {
      const [here, snag, attempt] = ['here', 'snag', 'try'].map((spot, place) => {
        const { index, reversed } = hand[place];
        const side = reversed ? 'reversed' : 'upright';
        return fresh(`${index}-${spot}-${side}`, CARDS[index][spot][side]);
      });
      // Three cards make three pairs. Use two, and leave out the one that was mentioned most recently.
      const said = pair => memory.said[pair] || 0;
      const pairs = [[0, 1], [1, 2], [0, 2]].map(places => places.map(place => hand[place].index).sort((a, b) => a - b).join('-'));
      const latest = Math.max(...pairs.map(said));
      const skip = any(pairs.filter(pair => said(pair) === latest));
      const [between, after] = pairs.filter(pair => pair !== skip);
      memory.said.draws = (memory.said.draws || 0) + 1;
      memory.said[between] = memory.said[after] = memory.said.draws;
      return [`${here} ${snag}`, PAIRS[between], attempt, PAIRS[after], notice(hand)].filter(Boolean);
    }

    // Something about this draw in particular. Most draws don't have one.
    function notice(hand) {
      const before = memory.hands.at(-1) || [];
      const lately = card => memory.hands.filter(past => past.some(([index]) => index === card.index)).length + 1;
      const fill = (line, card, count) => line
        .replace('{card}', CARDS[card.index].name).replace('{count}', ['', 'one', 'two', 'three', 'four', 'five'][count] || count)
        .replace('{nth}', ['', 'first', 'second', 'third', 'fourth', 'fifth'][count] || `${count}th`).replace('{draws}', memory.hands.length + 1);
      const often = hand.filter(card => lately(card) >= 4).sort((a, b) => lately(b) - lately(a))[0];
      if (often) return fill(fresh('keepsComing', LINES.keepsComing), often, lately(often));
      const back = hand.find(card => before.some(([index]) => index === card.index));
      if (back) {
        const turned = before.find(([index]) => index === back.index)[1] !== Number(back.reversed);
        return fill(turned ? fresh('cameBackTurned', LINES.cameBackTurned) : fresh('cameBack', LINES.cameBack), back);
      }
      if (hand.every(card => card.reversed)) return fresh('allReversed', LINES.allReversed);
      if (hand.every(card => !card.reversed)) return fresh('allUpright', LINES.allUpright);
      return '';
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
    const title = make('h2', '', 'Turn over your cards');
    title.id = 'tarot-title';
    const spread = make('div', 'tarot-spread');
    const words = make('div', 'tarot-words');
    words.setAttribute('aria-live', 'polite');
    const again = make('button', 'tarot-again', 'Draw again');
    again.type = 'button';
    const credit = make('p', 'tarot-credit', 'Just for fun. Cards drawn by Pamela Colman Smith, 1909.');
    dialog.append(close, title, spread, words, again, credit);
    document.body.append(dialog);

    function deal() {
      // Three different cards from a full deck, each as likely to land either way up.
      const deck = CARDS.map((_card, i) => i);
      const hand = SPOTS.map(() => ({
        index: deck.splice(Math.floor(Math.random() * deck.length), 1)[0], reversed: Math.random() < .5, turned: false,
      }));
      again.hidden = true;
      words.replaceChildren(make('p', 'tarot-hint', 'Any order you like.'));
      spread.replaceChildren(...hand.map((card, place) => lay(card, place, hand)));
    }

    function lay(card, place, hand) {
      const { name } = CARDS[card.index];
      const spot = make('div', 'tarot-spot');
      const button = make('button', 'tarot-card');
      button.type = 'button';
      button.style.setProperty('--place', place - 1);
      button.setAttribute('aria-label', `${SPOTS[place]}: card face down`);
      const turn = make('span', 'tarot-turn');
      const face = make('img', 'tarot-side tarot-face');
      face.src = picture(card.index);
      face.alt = '';
      if (card.reversed) face.classList.add('is-reversed');
      // If a picture can't load, the card turns over blank and its name still shows underneath.
      face.addEventListener('error', () => face.classList.add('is-missing'));
      turn.append(make('span', 'tarot-side tarot-back'), face);
      button.append(turn);
      const label = make('p', 'tarot-name');
      spot.append(make('p', 'tarot-where', SPOTS[place]), button, label);

      button.addEventListener('click', async () => {
        if (card.turned) return;
        card.turned = true;
        // Give a slow picture a moment so the card doesn't turn over blank.
        await Promise.race([face.decode().catch(() => {}), new Promise(done => setTimeout(done, 2500))]);
        if (!button.isConnected) return;
        button.classList.add('is-turned');
        button.setAttribute('aria-disabled', 'true');
        button.setAttribute('aria-label', `${SPOTS[place]}: ${name}${card.reversed ? ', reversed' : ''}`);
        label.textContent = name;
        if (card.reversed) label.append(make('span', 'tarot-way', ' reversed'));
        card.shown = true;
        if (hand.every(other => other.shown)) read(hand);
        else words.replaceChildren(make('p', 'visually-hidden', button.getAttribute('aria-label')), make('p', 'tarot-hint', hand.filter(other => other.shown).length === 1 ? 'Two more.' : 'One more.'));
      });
      return spot;
    }

    function read(hand) {
      words.replaceChildren(...compose(hand).map((text, i) => {
        const line = make('p', 'tarot-reading', text);
        line.style.setProperty('--turn', i);
        return line;
      }));
      memory.hands = [...memory.hands, hand.map(card => [card.index, Number(card.reversed)])].slice(-KEEP);
      remember();
      again.hidden = false;
    }

    const start = () => { deal(); dialog.scrollTop = 0; spread.querySelector('button').focus(); };
    again.addEventListener('click', start);
    find.addEventListener('click', () => {
      document.body.classList.add('dialog-open');
      dialog.showModal();
      start();
    });
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('dialog-open');
      find.focus({ preventScroll: true });
    });
  }
})();
