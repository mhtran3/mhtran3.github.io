// The card under the egg coffee. cafe.js loads this file, tarot.css and nothing else when someone
// finishes the cup; the pictures load only for the cards that are dealt.
(() => {
  const drinks = document.querySelector('.counter-drinks');
  const coffee = document.querySelector('.sip-coffee');
  if (!drinks || !coffee || typeof HTMLDialogElement !== 'function') return;

  const SPOTS = ['Where you are', 'What’s in the way', 'What to try'];

  // In deck order, so the index is also the picture's file name. Each card has a line for each spot,
  // [upright, reversed]. The three lines are read straight through, so each has to stand on its own.
  const CARDS = [
    ['The Fool',
      ['You’re at the start of something, and you don’t have the whole plan yet.', 'You’re standing at the edge of something, and you can’t tell if you’re being careful or just scared.'],
      ['You’re so taken with the new idea that you haven’t looked down.', 'You keep waiting to feel ready, and that isn’t going to happen first.'],
      ['Take the first step anyway. Pack light and bring the dog.', 'Look before this one. Sleep on it, and ask what it costs if it goes wrong.']],
    ['The Magician',
      ['You’ve got what you need for this. It’s all on the table already.', 'You’re putting on a good show, and it’s getting tiring to keep up.'],
      ['You’re clever enough to talk your way around the problem, so you do.', 'Something here is a trick. Someone may be selling you a shortcut, or you may be selling it to yourself.'],
      ['Pick one tool up and use it today.', 'Put the act down. Tell one person how it’s really going.']],
    ['The High Priestess',
      ['You already know something about this that you haven’t said out loud.', 'You’ve had a feeling about this for a while, and you keep arguing with it.'],
      ['You’re keeping it to yourself, and nobody can help with what they can’t see.', 'You’ve asked so many people that you can’t hear your own opinion anymore.'],
      ['Give it a quiet day. Don’t ask anyone, and see what you think by the evening.', 'Say the thing you’ve been keeping quiet. Start with someone safe.']],
    ['The Empress',
      ['Something you’ve looked after is growing, and it’s been good to watch.', 'You’ve been looking after everybody, and there isn’t much left over for you.'],
      ['It’s comfortable here, and comfortable is hard to leave.', 'You’re hovering. Whatever you’re growing needs some air.'],
      ['Feed it and be patient. Cook something, make something, get outside.', 'Let someone take care of you for once. Say yes when they offer.']],
    ['The Emperor',
      ['You’ve got this under control, more or less, and people are leaning on you.', 'Someone’s gripping the wheel too tightly, and it might be you.'],
      ['The plan was supposed to hold you up, and it’s turned into a wall.', 'Nobody’s in charge of this, and everyone’s noticed.'],
      ['Set a rule and a date, and say both out loud.', 'Loosen one rule. See if anything actually falls over.']],
    ['The Hierophant',
      ['You’re doing this the way you were taught, and it’s mostly working.', 'You’ve outgrown the way you were taught to do this.'],
      ['You’re waiting for permission from somebody who isn’t going to give it.', 'You’re so set on doing it your own way that you’re redoing work someone finished years ago.'],
      ['Ask someone who has done it before. Do it their way once.', 'Break the small rule that nobody can explain.']],
    ['The Lovers',
      ['There’s something, or someone, you care about a lot in the middle of this.', 'You and someone else aren’t pulling evenly, or two parts of you aren’t.'],
      ['You want two things at once, and you’re going to have to pick.', 'You’ve put the choice off so long that it’s starting to get made for you.'],
      ['Choose the one you’d be happy to explain to a friend.', 'Have the awkward conversation before you decide anything.']],
    ['The Chariot',
      ['You’re moving, and fast. It feels good.', 'You’re putting in the hours and not getting much closer.'],
      ['You’re going so fast that you’ve stopped checking the map.', 'You’re steering two ways at once.'],
      ['Keep going. Look straight ahead, and rest when you get there.', 'Stop the cart. Pick one direction, then start again.']],
    ['Strength',
      ['You’ve been handling something hard, quietly, and better than you think.', 'You’re worn out, and you’ve been calling it laziness.'],
      ['You’re so used to coping that nobody thinks to ask how you are.', 'You keep trying to wrestle it, and it keeps winning.'],
      ['Go gently. Put a hand on the lion and take your time.', 'Rest first. The lion will still be there after a nap.']],
    ['The Hermit',
      ['You’ve stepped back from things to think, and you needed to.', 'You’ve been on your own with this for too long.'],
      ['You’re still looking for the perfect answer, by yourself, in the dark.', 'Being alone has started to feel easier than explaining yourself.'],
      ['Take an evening alone with it. You only need to see the next few steps.', 'Come down the mountain. Text somebody back.']],
    ['Wheel of Fortune',
      ['Things are shifting, and you didn’t start it.', 'You’ve had a run of bad luck, and it’s been hard not to take it personally.'],
      ['You’re counting on luck to do a job that’s yours.', 'You’re fighting a change that has already happened.'],
      ['When things turn your way, go with them, and put a little aside.', 'Look after the small things you control and let the rest turn.']],
    ['Justice',
      ['You’re trying to be fair about this, and you’ve got most of the facts.', 'Something here isn’t fair, and you’ve noticed.'],
      ['You’re keeping score.', 'There’s a part of this story you’ve been leaving out.'],
      ['Write down what actually happened, then decide.', 'If you owe an apology, go first. If you’re owed one, say so.']],
    ['The Hanged Man',
      ['You’re stuck for now, and oddly calm about it.', 'You’ve been waiting so long that waiting has become the plan.'],
      ['You’re giving something up for this, and you haven’t asked if anyone needs you to.', 'You’re holding out for a sign, and this is as close as you’ll get.'],
      ['Leave it alone for a week, then look at it upside down.', 'Get down from there. The knot was never that tight.']],
    ['Death',
      ['Something is finishing, and part of you knew it would.', 'You’re keeping something going that ended a while ago.'],
      ['You’re still saying goodbye, and that takes up more room than you expected.', 'You can’t start the next thing with your hands full of the last one.'],
      ['If something’s ending, let it end properly. Leave the space empty for a bit.', 'Stop propping up the thing that’s over. You don’t have to be glad about it.']],
    ['Temperance',
      ['You’ve nearly got the balance right.', 'There’s been too much of something lately, and you know what it is.'],
      ['You’re adjusting it so carefully that you never call it done.', 'You’re trying to mix two things that don’t want to be mixed.'],
      ['Change one thing and taste it before you change the next.', 'Pick the thing you’ve had too much of. Cut it by half for a week and see how you feel.']],
    ['The Devil',
      ['Something has a hold on you, and some of it is fun, which is the trouble.', 'You’re getting loose from something that had a hold on you.'],
      ['You’ve gotten used to the chain. It lifts right off, but you haven’t checked lately.', 'You’re almost free of an old habit, and you keep going back for one last look.'],
      ['Look straight at the thing you’d rather not mention, and say what it costs you.', 'There’s something you’ve been doing without. Keep it that way, and tell someone, so they can ask how it’s going.']],
    ['The Tower',
      ['Something just came down, or it’s about to.', 'You can feel the wobble, even if nobody else has mentioned it.'],
      ['The ground is still shaking, so everything looks worse than it is.', 'You’re using all your energy to hold up something that wants to fall.'],
      ['If it’s going to fall, let it. Then look at what was holding it up.', 'If something’s wobbling, fix it now while it’s still cheap.']],
    ['The Star',
      ['You’ve come through a rough stretch, and things are slowly mending.', 'You’ve lost some faith in this, and maybe in yourself.'],
      ['You’re hoping it works out, and the hoping has taken the place of doing.', 'You’ve decided it won’t work, so you’ve stopped noticing when it does.'],
      ['Go outside tonight and look up. Give it time.', 'Do one small thing you used to love, and don’t grade it.']],
    ['The Moon',
      ['It’s hard to see clearly right now, and everything looks a bit stranger than it is.', 'The fog is starting to lift.'],
      ['You’re scared of something you’ve only seen in the dark.', 'You’ve mixed up what happened with what you were afraid would happen.'],
      ['Don’t decide tonight. Keep walking and wait for daylight.', 'Turn on the light and check. It’s probably a coat on a chair.']],
    ['The Sun',
      ['Things are good, as good as they look.', 'Something went well lately, and you barely stopped to enjoy it.'],
      ['You don’t want to spoil the mood, so you haven’t mentioned the one thing that’s wrong.', 'You keep looking for the catch.'],
      ['Find the good part and enjoy it. Call someone and tell them.', 'Open the blinds. Find one thing that went well and stay there a minute.']],
    ['Judgement',
      ['Something’s been calling you, and you’ve heard it more than once.', 'You’ve been hard on yourself about something that’s over.'],
      ['You keep going back over how you got here, and you’re still here.', 'You’re pretending you didn’t hear the trumpet.'],
      ['Answer the call. Forgive what you can on the way.', 'Close the case. You’ve learned what there was to learn.']],
    ['The World',
      ['You’ve finished something big, or you’re about to.', 'You’re nearly done, and the last bit is the dull bit.'],
      ['You haven’t worked out what comes after this.', 'There’s one loose end, and you keep stepping around it.'],
      ['Stop and look at what you made. You’ve earned the coffee.', 'Write down what’s left and do the smallest one.']],
  ];

  // What the cards say to each other. Two cards that belong together, wherever they landed, come
  // first; otherwise it's about which way up the three are.
  const PAIRS = [
    [1, 8, 'The same figure eight floats over the Magician and the woman with the lion, and it looks the same either way up. Whatever made you good at this, you still have it.'],
    [16, 17, 'In the deck, the Star comes right after the Tower. The repair starts as soon as the noise stops.'],
    [6, 15, 'The Lovers and the Devil show the same two people, once free and once in chains. It’s worth asking which picture you’re in.'],
    [13, 14, 'In the deck, Temperance comes right after Death. Something ends, then you work out the new balance.'],
    [14, 17, 'Temperance and the Star each keep one foot in the water and one on land. You can feel all of this and still be sensible about it.'],
    [18, 19, 'The Moon comes right before the Sun in the deck. You may just be up too early.'],
    [0, 21, 'The Fool starts the deck and the World ends it. You’re finishing one thing and starting another, and it’s fine to be a beginner again.'],
    [3, 4, 'You drew the Empress and the Emperor together. This needs some care and some rules, and probably not in equal amounts.'],
    [2, 5, 'The High Priestess keeps quiet and the Hierophant teaches. Sort out what you know yourself from what you were told.'],
    [11, 20, 'Justice and Judgement both look back at what happened. Once is useful. After that you’re only rehearsing it.'],
    [9, 19, 'The Hermit carries a lantern, and the Sun doesn’t need one. Some of this gets easier in company.'],
    [7, 12, 'The Chariot is moving and the Hanged Man can’t. There’s a time for each, and you’re somewhere between them.'],
  ];
  function together(hand) {
    const has = index => hand.some(card => card.index === index);
    const pair = PAIRS.find(([a, b]) => has(a) && has(b));
    if (pair) return pair[2];
    const [first, middle, last] = hand.map(card => card.reversed);
    if (first && middle && last) return 'All three cards came up reversed. Most of this is happening on the inside, so be easy on yourself.';
    if (!first && !middle && !last) return 'All three cards came up the right way. This is out in the open and it’s moving, so let it.';
    if (first && !last) return 'The first card is upside down and the last one isn’t. That’s a good direction to be going in.';
    if (!first && last) return 'The last card landed upside down, so try the advice in a small dose first.';
    if (middle) return 'Only the middle card is upside down. The snag is real, but the rest of this is the right way up.';
    return 'The outside cards are upside down and the middle one is steady. The snag may be easier to move than it looks.';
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

  let lastHand = [];

  function deal() {
    // Three different cards, none from the hand before, each as likely to land either way up.
    const deck = CARDS.map((_card, i) => i).filter(i => !lastHand.includes(i));
    const hand = SPOTS.map(() => ({
      index: deck.splice(Math.floor(Math.random() * deck.length), 1)[0], reversed: Math.random() < .5, turned: false,
    }));
    lastHand = hand.map(card => card.index);
    again.hidden = true;
    words.replaceChildren(make('p', 'tarot-hint', 'Any order you like.'));
    spread.replaceChildren(...hand.map((card, place) => lay(card, place, hand)));
  }

  function lay(card, place, hand) {
    const name = CARDS[card.index][0];
    const spot = make('div', 'tarot-spot');
    const button = make('button', 'tarot-card');
    button.type = 'button';
    button.style.setProperty('--place', place - 1);
    button.setAttribute('aria-label', `${SPOTS[place]}: card face down`);
    const turn = make('span', 'tarot-turn');
    const face = make('img', 'tarot-side tarot-face');
    face.src = `assets/tarot/${String(card.index).padStart(2, '0')}.webp`;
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
    const line = place => CARDS[hand[place].index][place + 1][Number(hand[place].reversed)];
    words.replaceChildren(make('p', 'tarot-reading', `${line(0)} ${line(1)}`), make('p', 'tarot-reading', line(2)), make('p', 'tarot-reading', together(hand)));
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
})();
