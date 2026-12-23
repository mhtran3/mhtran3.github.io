// The card under the egg coffee. cafe.js loads this file, tarot.css and nothing else when someone
// finishes the cup; each card's picture loads only when it is drawn.
(() => {
  const drinks = document.querySelector('.counter-drinks');
  const coffee = document.querySelector('.sip-coffee');
  if (!drinks || !coffee || typeof HTMLDialogElement !== 'function') return;

  // [name, upright, reversed], in deck order: the index is also the picture's file name.
  const CARDS = [
    ['The Fool',
      'You’re at the start of something and you don’t have the whole plan yet. That’s fine. Pack light, and listen to the dog, who has noticed the cliff.',
      'Either you’re about to jump without looking, or you’ve stood at the edge so long your legs are stiff. Work out which one it is before you move.'],
    ['The Magician',
      'Everything you need is already on the table. You’ve been calling this a supplies problem, but you just haven’t started. Pick one thing up and use it today.',
      'Something looks more impressive than it is. It might be somebody’s pitch, or it might be yours. Ask to see how the trick works before you pay for it.'],
    ['The High Priestess',
      'You know more about this than you’ve admitted. Stop asking for opinions for a day and see what you think when it’s quiet.',
      'You’ve been talking yourself out of a gut feeling. It may turn out to be wrong, but it has been right before, so at least hear it out.'],
    ['The Empress',
      'Something you’ve been looking after is starting to grow. Keep feeding it, and don’t dig it up to check the roots. Eat a proper meal, too.',
      'You’ve been taking care of everyone and skipping yourself. The garden will survive one afternoon without you. Go do something that has no use at all.'],
    ['The Emperor',
      'This needs some structure, and you’re the one who can give it. Set the deadline or say the rule out loud. People will be relieved somebody did.',
      'Someone is holding on too tightly. If it’s you, pick one thing this week and let another person do it their way, even if they do it worse.'],
    ['The Hierophant',
      'Somebody has already worked out the thing you’re stuck on. Ask a teacher, an aunt, or whoever has been there longest. Learn it their way first and change it later.',
      'You’ve been following a rule because it was there when you arrived. Find out what it was for. If nobody remembers, you can probably put it down.'],
    ['The Lovers',
      'There’s a choice in front of you, and it says something about who you want to be. It could be about love, but it doesn’t have to be. Choose the one you’d be happy to explain.',
      'Two things you care about are pulling in different directions, and you’ve been hoping it sorts itself out. Have the awkward conversation, even if the other person in it is you.'],
    ['The Chariot',
      'Go. You have the momentum, and the two sphinxes will pull the same way as long as you keep looking ahead. Rest when you get there.',
      'You’re working hard and not getting anywhere, which usually means you’re steering two ways at once. Stop the cart, pick a direction, then start again.'],
    ['Strength',
      'She has a hand on the lion’s jaw and she’s taking her time. Be patient with whatever you’re dealing with. Pushing harder will only make it bite.',
      'You’re running low, and you’ve been calling it laziness. Be as kind to yourself as you would be to a tired friend. The lion can wait until you’ve slept.'],
    ['The Hermit',
      'Take some time alone with this one. The lantern only lights a few steps ahead, and a few steps is enough to keep walking.',
      'You’ve been on the mountain for a while now. The thinking is done, or as done as it’s going to get. Text somebody back.'],
    ['Wheel of Fortune',
      'Something is about to turn, and you didn’t cause it. Luck is allowed to be on your side. Enjoy it while it’s here and put a little aside.',
      'A run of bad luck feels personal, and it usually isn’t. The wheel keeps moving. Look after the small things you control until it comes back around.'],
    ['Justice',
      'Be fair about this, including to yourself. Look at what actually happened before the version you’ve been telling. The honest answer is probably simpler than you expect.',
      'Something doesn’t add up, and you’ve noticed. You might owe an apology, or be owed one. Either way, someone has to bring it up first.'],
    ['The Hanged Man',
      'You’re stuck, so you may as well enjoy the view. He looks pretty calm up there. Try looking at the problem upside down before you fight your way out of it.',
      'Turned this way, he’s nearly on his feet. You’ve been waiting for a sign, and the waiting has become the plan. You can get down now.'],
    ['Death',
      'Don’t panic, this one rarely means what people think. Something is finishing, and it was ready to. Say a proper goodbye and leave the space open for a while.',
      'You’re keeping something going that ended a while ago, and it’s tiring. You don’t have to be glad it’s over. You only have to stop propping it up.'],
    ['Temperance',
      'Pour a bit, taste it, adjust. You’re close to getting the mix right. Go slowly and don’t change everything at once.',
      'Too much of something. You probably knew what it was before you finished reading that sentence. Cut it by half for a week and see how you feel.'],
    ['The Devil',
      'Look at the chains on those two: they’re loose enough to lift off. Something has a hold on you mostly because you’ve stopped checking. Check.',
      'You’re already getting free of it. The first few days of going without are the loudest. Keep going, and tell someone so they can ask how it’s going.'],
    ['The Tower',
      'Something shaky is coming down, and it will be loud. Afterward you’ll be able to see what was holding it up, and you’ll build the next one better.',
      'You can feel the wobble and you’ve been pretending you can’t. Fix it while it’s still a wobble. It’s cheaper now.'],
    ['The Star',
      'After a rough stretch, this is a good card to get. Things are mending, slowly. Go outside tonight and look up for a minute.',
      'You’ve lost some faith in this, maybe in yourself. It’s still there under the tiredness. Do one small thing you used to love and don’t grade it.'],
    ['The Moon',
      'It’s hard to see clearly right now, and things look stranger at night than they are. Don’t decide anything big yet. Walk the path and wait for morning.',
      'The fog is lifting. Something that scared you is turning out to be a coat on a chair. Laugh at it a little and get on with your day.'],
    ['The Sun',
      'A good one. Things are as nice as they look, and you don’t need to go hunting for the catch. Call someone and share it.',
      'The sun’s still out, you’ve just got the blinds down. Something went well recently and you skipped past it. Go back and be pleased about it for a minute.'],
    ['Judgement',
      'You’re being called to something, and you’ve heard it more than once. Look back honestly at how you got here, forgive what you can, and answer.',
      'You’re being a harsh judge, and the defendant is you. The mistake was real. So is everything you’ve learned since. Close the case.'],
    ['The World',
      'You finished something. Before you run off to the next thing, stop and look at it. You’ve earned the coffee.',
      'You’re nearly there, and the last bit is the dull bit. Write down the two or three things that are left. Then do the smallest one.'],
  ];

  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.classList.contains('still');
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
  const title = make('h2', '', 'Pick a card');
  title.id = 'tarot-title';
  title.tabIndex = -1;
  const spread = make('div', 'tarot-spread');
  const words = make('div', 'tarot-words');
  const credit = make('p', 'tarot-credit', 'Just for fun. Cards drawn by Pamela Colman Smith, 1909.');
  dialog.append(close, title, spread, words, credit);
  document.body.append(dialog);

  let last = -1;
  let busy = false;

  function deal() {
    // Three different cards, never the one just drawn, each as likely to land either way up.
    const deck = CARDS.map((_card, i) => i).filter(i => i !== last);
    const hand = Array.from({ length: 3 }, () => deck.splice(Math.floor(Math.random() * deck.length), 1)[0]);
    busy = false;
    dialog.classList.remove('is-read');
    title.textContent = 'Pick a card';
    words.replaceChildren();
    spread.replaceChildren(...hand.map((index, place) => {
      const card = make('button', 'tarot-card');
      card.type = 'button';
      card.style.setProperty('--place', place - 1);
      card.setAttribute('aria-label', `${['Left', 'Middle', 'Right'][place]} card, face down`);
      const turn = make('span', 'tarot-turn');
      turn.append(make('span', 'tarot-side tarot-back'));
      card.append(turn);
      card.addEventListener('click', () => draw(card, turn, index, Math.random() < .5));
      return card;
    }));
  }

  async function draw(card, turn, index, reversed) {
    if (busy) return;
    busy = true;
    last = index;
    const [name, upright, upsideDown] = CARDS[index];
    const face = make('img', 'tarot-side tarot-face');
    face.src = `assets/tarot/${String(index).padStart(2, '0')}.webp`;
    face.alt = '';
    if (reversed) face.classList.add('is-reversed');
    // Wait for the picture so the card never turns over blank, but not forever. If it can't load,
    // the reading still works and the frame stays plain.
    await Promise.race([face.decode().catch(() => face.remove()), new Promise(done => setTimeout(done, 4000))]);
    if (!dialog.open || !card.isConnected) return;

    const before = card.getBoundingClientRect();
    const picked = make('div', 'tarot-card is-picked');
    turn.append(face);
    picked.append(turn);
    spread.replaceChildren(picked);
    title.textContent = name;
    if (reversed) title.append(make('span', 'tarot-way', ' reversed'));
    const again = make('button', 'tarot-again', 'Draw again');
    again.type = 'button';
    again.addEventListener('click', () => { deal(); spread.firstElementChild.focus(); });
    words.append(make('p', '', reversed ? upsideDown : upright), again);
    dialog.classList.add('is-read');
    dialog.scrollTop = 0;
    title.focus({ preventScroll: true });
    if (still()) return;

    // Slide from where the card was to where it lands, turning over on the way.
    const after = picked.getBoundingClientRect();
    const x = before.left + before.width / 2 - after.left - after.width / 2;
    const y = before.top + before.height / 2 - after.top - after.height / 2;
    const ease = 'cubic-bezier(.3, .7, .25, 1)';
    picked.animate([{ transform: `translate(${x}px, ${y}px) scale(${before.width / after.width})` }, { transform: 'none' }], { duration: 800, easing: ease });
    turn.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(180deg)' }], { duration: 800, easing: ease });
    [title, words].forEach(el => el.animate([{ opacity: 0 }, { opacity: 0, offset: .5 }, { opacity: 1 }], { duration: 1100 }));
  }

  find.addEventListener('click', () => {
    deal();
    document.body.classList.add('dialog-open');
    dialog.showModal();
    spread.firstElementChild.focus();
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    find.focus({ preventScroll: true });
  });
})();
