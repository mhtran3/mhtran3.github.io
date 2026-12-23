// The words for the tarot draw in tarot.js. Loads only after the card on the counter is found.
//
// Each card has three spots: where you are, what's in the way, what to try. Each spot has lines for
// the card upright and reversed, and the draw alternates between them. Add as many as you like.
// A line shows up when its card is turned over. Once all three are up, the reading looks at them
// together: one thing to notice (`looks`), a line about two of the cards (`pairs`), and a question.
//
// `pairs` holds one line for every two cards that can turn up together, keyed by their numbers with
// the lower one first: '1-8' is the Magician and Strength.
window.tarotLines = {
  cards: [
    { // 0
      name: 'The Fool',
      here: {
        upright: [
          'You’re at the start of something, and you don’t have the whole plan yet.',
          'Something new has your attention, and most of your life hasn’t caught up with it yet.',
        ],
        reversed: [
          'You’re standing at the edge of something, and you can’t tell if you’re being careful or just scared.',
          'You’ve been acting like it doesn’t matter, and it’s starting to matter.',
        ],
      },
      snag: {
        upright: [
          'You’re so taken with the new idea that you haven’t looked down.',
          'You packed for the fun part and forgot the boring part.',
        ],
        reversed: [
          'You keep waiting to feel ready, and that isn’t going to happen first.',
          'You’re treating a small step like a cliff.',
        ],
      },
      try: {
        upright: [
          'Take the first step anyway. Pack light and bring the dog.',
          'Say yes to one thing you’d usually talk yourself out of.',
        ],
        reversed: [
          'Look before this one. Sleep on it, and ask what it costs if it goes wrong.',
          'Ask one practical question before you leap. The dull ones are best.',
        ],
      },
    },
    { // 1
      name: 'The Magician',
      here: {
        upright: [
          'You’ve got what you need for this. It’s all on the table already.',
          'You’ve got more to work with than you did last time.',
        ],
        reversed: [
          'You’re putting on a good show, and it’s getting tiring to keep up.',
          'You’re better at this than you’ve been letting on, and that takes effort too.',
        ],
      },
      snag: {
        upright: [
          'You’re clever enough to talk your way around the problem, so you do.',
          'You keep adding tools. You had enough three tools ago.',
        ],
        reversed: [
          'Something here is a trick. Someone may be selling you a shortcut, or you may be selling it to yourself.',
          'You’re so good at explaining the plan that nobody has noticed it hasn’t started.',
        ],
      },
      try: {
        upright: [
          'Pick one tool up and use it today.',
          'Make the rough version today and show it to one person.',
        ],
        reversed: [
          'Put the act down. Tell one person how it’s really going.',
          'Do it without an audience for once. Nobody has to know until it’s done.',
        ],
      },
    },
    { // 2
      name: 'The High Priestess',
      here: {
        upright: [
          'You already know something about this that you haven’t said out loud.',
          'You’re waiting for something to become clear, and it’s closer than it was.',
        ],
        reversed: [
          'You’ve had a feeling about this for a while, and you keep arguing with it.',
          'There’s a quiet part of this you’ve been talking over.',
        ],
      },
      snag: {
        upright: [
          'You’re keeping it to yourself, and nobody can help with what they can’t see.',
          'You’re reading between the lines when you could just ask.',
        ],
        reversed: [
          'You’ve asked so many people that you can’t hear your own opinion anymore.',
          'You’ve been told something in confidence, or told yourself something, and it’s getting heavy.',
        ],
      },
      try: {
        upright: [
          'Give it a quiet day. Don’t ask anyone, and see what you think by the evening.',
          'Write it down where nobody will read it. See what comes out.',
        ],
        reversed: [
          'Say the thing you’ve been keeping quiet. Start with someone safe.',
          'Trust the first answer you had, before you started checking.',
        ],
      },
    },
    { // 3
      name: 'The Empress',
      here: {
        upright: [
          'Something you’ve looked after is growing, and it’s been good to watch.',
          'There’s plenty here, more than you’ve stopped to count.',
        ],
        reversed: [
          'You’ve been looking after everybody, and there isn’t much left over for you.',
          'The well’s a bit low. You’ve been pouring from it all week.',
        ],
      },
      snag: {
        upright: [
          'It’s comfortable here, and comfortable is hard to leave.',
          'You’re so busy tending it that you haven’t enjoyed it.',
        ],
        reversed: [
          'You’re hovering. Whatever you’re growing needs some air.',
          'You’re giving people what you’d want, and they haven’t asked for it.',
        ],
      },
      try: {
        upright: [
          'Feed it and be patient. Cook something, make something, get outside.',
          'Make the place nicer. Clean sheets, real food, a window open.',
        ],
        reversed: [
          'Let someone take care of you for once. Say yes when they offer.',
          'Put one thing down that you’ve been carrying for somebody else.',
        ],
      },
    },
    { // 4
      name: 'The Emperor',
      here: {
        upright: [
          'You’ve got this under control, more or less, and people are leaning on you.',
          'You’ve built something that stands up on its own, and that took a while.',
        ],
        reversed: [
          'Someone’s gripping the wheel too tightly, and it might be you.',
          'There are a lot of rules around this, and not all of them are helping.',
        ],
      },
      snag: {
        upright: [
          'The plan was supposed to hold you up, and it’s turned into a wall.',
          'You’re the only one who knows how it works, so you can’t leave.',
        ],
        reversed: [
          'Nobody’s in charge of this, and everyone’s noticed.',
          'You’d rather be in charge than be helped.',
        ],
      },
      try: {
        upright: [
          'Set a rule and a date, and say both out loud.',
          'Decide. A fair decision today beats a perfect one next month.',
        ],
        reversed: [
          'Loosen one rule. See if anything actually falls over.',
          'Ask somebody else what they’d do, then let them do it.',
        ],
      },
    },
    { // 5
      name: 'The Hierophant',
      here: {
        upright: [
          'You’re doing this the way you were taught, and it’s mostly working.',
          'Someone taught you how to handle this, and you can still hear them.',
        ],
        reversed: [
          'You’ve outgrown the way you were taught to do this.',
          'The old way doesn’t fit, and you feel a little guilty about it.',
        ],
      },
      snag: {
        upright: [
          'You’re waiting for permission from somebody who isn’t going to give it.',
          'You’re following the steps so closely that you’ve lost track of what they’re for.',
        ],
        reversed: [
          'You’re so set on doing it your own way that you’re redoing work someone finished years ago.',
          'You’ve thrown out the whole recipe because of one bad step.',
        ],
      },
      try: {
        upright: [
          'Ask someone who has done it before. Do it their way once.',
          'Go back to the basics. They’re boring, and they work.',
        ],
        reversed: [
          'Break the small rule that nobody can explain.',
          'Try it your way, and tell the person who taught you.',
        ],
      },
    },
    { // 6
      name: 'The Lovers',
      here: {
        upright: [
          'There’s something, or someone, you care about a lot in the middle of this.',
          'You’re close to somebody, or close to a decision, and it’s hard to tell which matters more.',
        ],
        reversed: [
          'You and someone else aren’t pulling evenly, or two parts of you aren’t.',
          'Something that used to be easy between you two has gone a bit quiet.',
        ],
      },
      snag: {
        upright: [
          'You want two things at once, and you’re going to have to pick.',
          'You’re asking everybody else which one they’d choose.',
        ],
        reversed: [
          'You’ve put the choice off so long that it’s starting to get made for you.',
          'You’ve said yes with your mouth and no with your calendar.',
        ],
      },
      try: {
        upright: [
          'Choose the one you’d be happy to explain to a friend.',
          'Pick the one you keep bringing up in conversation.',
        ],
        reversed: [
          'Have the awkward conversation before you decide anything.',
          'Stop splitting it down the middle. Say which half you want.',
        ],
      },
    },
    { // 7
      name: 'The Chariot',
      here: {
        upright: [
          'You’re moving, and fast. It feels good.',
          'You know where you’re headed, and people have started moving out of the way.',
        ],
        reversed: [
          'You’re putting in the hours and not getting much closer.',
          'You’re tired of driving, and nobody’s offered to take over.',
        ],
      },
      snag: {
        upright: [
          'You’re going so fast that you’ve stopped checking the map.',
          'You won’t slow down long enough to hear that you missed the turn.',
        ],
        reversed: [
          'You’re steering two ways at once.',
          'You’re waiting for the horses to agree with each other first.',
        ],
      },
      try: {
        upright: [
          'Keep going. Look straight ahead, and rest when you get there.',
          'Finish the part in front of you before you look at the next part.',
        ],
        reversed: [
          'Stop the cart. Pick one direction, then start again.',
          'Take the slower road for a while. You’ll still get there.',
        ],
      },
    },
    { // 8
      name: 'Strength',
      here: {
        upright: [
          'You’ve been handling something hard, quietly, and better than you think.',
          'People trust you with difficult things, and there’s a reason for that.',
        ],
        reversed: [
          'You’re worn out, and you’ve been calling it laziness.',
          'Your patience is thinner than usual, and you’ve been hiding it.',
        ],
      },
      snag: {
        upright: [
          'You’re so used to coping that nobody thinks to ask how you are.',
          'You’ve been so gentle about it that nobody knows it’s a problem.',
        ],
        reversed: [
          'You keep trying to wrestle it, and it keeps winning.',
          'You think asking for help would undo all the work you’ve put in.',
        ],
      },
      try: {
        upright: [
          'Go gently. Put a hand on the lion and take your time.',
          'Stay calm a little longer than the other person does.',
        ],
        reversed: [
          'Rest first. The lion will still be there after a nap.',
          'Admit that it’s hard. That alone will take some weight off.',
        ],
      },
    },
    { // 9
      name: 'The Hermit',
      here: {
        upright: [
          'You’ve stepped back from things to think, and you needed to.',
          'You’re seeing this more clearly than the people standing in the middle of it.',
        ],
        reversed: [
          'You’ve been on your own with this for too long.',
          'You came up here for some quiet, and it’s gone a bit too quiet.',
        ],
      },
      snag: {
        upright: [
          'You’re still looking for the perfect answer, by yourself, in the dark.',
          'You’ve worked it all out and told nobody.',
        ],
        reversed: [
          'Being alone has started to feel easier than explaining yourself.',
          'You’ve started turning down invitations before you’ve read them.',
        ],
      },
      try: {
        upright: [
          'Take an evening alone with it. You only need to see the next few steps.',
          'Turn your phone off for an hour. Let the first few thoughts go by.',
        ],
        reversed: [
          'Come down the mountain. Text somebody back.',
          'Sit with somebody. You don’t have to talk about it.',
        ],
      },
    },
    { // 10
      name: 'Wheel of Fortune',
      here: {
        upright: [
          'Things are shifting, and you didn’t start it.',
          'It’s a different week from last week, and you can feel it.',
        ],
        reversed: [
          'You’ve had a run of bad luck, and it’s been hard not to take it personally.',
          'You’re at the bottom of the wheel. It’s a real place, and people do leave it.',
        ],
      },
      snag: {
        upright: [
          'You’re counting on luck to do a job that’s yours.',
          'You’re waiting to see where it stops before you do anything.',
        ],
        reversed: [
          'You’re fighting a change that has already happened.',
          'You keep trying to get last year back.',
        ],
      },
      try: {
        upright: [
          'When things turn your way, go with them, and put a little aside.',
          'Take the chance that’s in front of you, even if it isn’t the one you ordered.',
        ],
        reversed: [
          'Look after the small things you control and let the rest turn.',
          'Wait this one out. Do the dishes, answer the email, get some sleep.',
        ],
      },
    },
    { // 11
      name: 'Justice',
      here: {
        upright: [
          'You’re trying to be fair about this, and you’ve got most of the facts.',
          'You’re about to get back roughly what you put in.',
        ],
        reversed: [
          'Something here isn’t fair, and you’ve noticed.',
          'You’re holding on to a verdict, and nobody else knows there was a trial.',
        ],
      },
      snag: {
        upright: [
          'You’re keeping score.',
          'You want it to be fair more than you want it to be over.',
        ],
        reversed: [
          'There’s a part of this story you’ve been leaving out.',
          'You’re being easier on yourself than you’d be on a friend. Or it’s the other way around.',
        ],
      },
      try: {
        upright: [
          'Write down what actually happened, then decide.',
          'Read the small print. Then keep your end of it.',
        ],
        reversed: [
          'If you owe an apology, go first. If you’re owed one, say so.',
          'Tell the version where you’re a little bit wrong.',
        ],
      },
    },
    { // 12
      name: 'The Hanged Man',
      here: {
        upright: [
          'You’re stuck for now, and oddly calm about it.',
          'You’re between things, and it’s strange how much you can see from here.',
        ],
        reversed: [
          'You’ve been waiting so long that waiting has become the plan.',
          'You’ve been putting up with something in case it pays off.',
        ],
      },
      snag: {
        upright: [
          'You’re giving something up for this, and you haven’t asked if anyone needs you to.',
          'You’re so patient that people think you’ve agreed.',
        ],
        reversed: [
          'You’re holding out for a sign, and this is as close as you’ll get.',
          'You keep describing it as a sacrifice. Check that anyone asked.',
        ],
      },
      try: {
        upright: [
          'Leave it alone for a week, then look at it upside down.',
          'Do nothing for a day, on purpose.',
        ],
        reversed: [
          'Get down from there. The knot was never that tight.',
          'Pick a date. If nothing’s changed by then, go.',
        ],
      },
    },
    { // 13
      name: 'Death',
      here: {
        upright: [
          'Something is finishing, and part of you knew it would.',
          'You’re clearing something out, and there’s a lot of floor under there.',
        ],
        reversed: [
          'You’re keeping something going that ended a while ago.',
          'You know how this one ends. You’re just reading slowly.',
        ],
      },
      snag: {
        upright: [
          'You’re still saying goodbye, and that takes up more room than you expected.',
          'You’re trying to skip to the part where it doesn’t hurt.',
        ],
        reversed: [
          'You can’t start the next thing with your hands full of the last one.',
          'You’ve kept the box because throwing it away would make it official.',
        ],
      },
      try: {
        upright: [
          'If something’s ending, let it end properly. Leave the space empty for a bit.',
          'Finish one thing completely. Return the keys.',
        ],
        reversed: [
          'Stop propping up the thing that’s over. You don’t have to be glad about it.',
          'Tell someone it’s over. It’ll be easier to believe out loud.',
        ],
      },
    },
    { // 14
      name: 'Temperance',
      here: {
        upright: [
          'You’ve nearly got the balance right.',
          'You’re getting better at doing a bit of each.',
        ],
        reversed: [
          'There’s been too much of something lately, and you know what it is.',
          'Two parts of your life have been getting in each other’s way.',
        ],
      },
      snag: {
        upright: [
          'You’re adjusting it so carefully that you never call it done.',
          'You’re keeping the peace, and the peace is getting expensive.',
        ],
        reversed: [
          'You’re trying to mix two things that don’t want to be mixed.',
          'You go all in, burn out, then go all in again.',
        ],
      },
      try: {
        upright: [
          'Change one thing and taste it before you change the next.',
          'Mix the two things you’ve been keeping separate. A small cup first.',
        ],
        reversed: [
          'Pick the thing you’ve had too much of. Cut it by half for a week and see how you feel.',
          'Skip a day. See if anybody notices.',
        ],
      },
    },
    { // 15
      name: 'The Devil',
      here: {
        upright: [
          'Something has a hold on you, and some of it is fun, which is the trouble.',
          'You know exactly what you’re doing, and you’re doing it anyway.',
        ],
        reversed: [
          'You’re getting loose from something that had a hold on you.',
          'You’ve started to notice how much time it was taking.',
        ],
      },
      snag: {
        upright: [
          'You’ve gotten used to the chain. It lifts right off, but you haven’t checked lately.',
          'It’s easier to keep the bad habit than to explain why you’re stopping.',
        ],
        reversed: [
          'You’re almost free of an old habit, and you keep going back for one last look.',
          'You’ve quit, but you still have the shortcut saved.',
        ],
      },
      try: {
        upright: [
          'Look straight at the thing you’d rather not mention, and say what it costs you.',
          'Name the price. Work out what it costs you in a month.',
        ],
        reversed: [
          'There’s something you’ve been doing without. Keep it that way, and tell someone, so they can ask how it’s going.',
          'Clear out whatever makes it easy to go back.',
        ],
      },
    },
    { // 16
      name: 'The Tower',
      here: {
        upright: [
          'Something just came down, or it’s about to.',
          'The thing you were relying on turned out to be mostly paint.',
        ],
        reversed: [
          'You can feel the wobble, even if nobody else has mentioned it.',
          'You’ve been walking on tiptoe so nothing falls.',
        ],
      },
      snag: {
        upright: [
          'The ground is still shaking, so everything looks worse than it is.',
          'You’re sorting through the rubble for someone to blame.',
        ],
        reversed: [
          'You’re using all your energy to hold up something that wants to fall.',
          'You heard the crack weeks ago and turned the music up.',
        ],
      },
      try: {
        upright: [
          'If it’s going to fall, let it. Then look at what was holding it up.',
          'Get clear of it first. You can work out what happened later.',
        ],
        reversed: [
          'If something’s wobbling, fix it now while it’s still cheap.',
          'Have the conversation you’ve been putting off, while it can still be a small one.',
        ],
      },
    },
    { // 17
      name: 'The Star',
      here: {
        upright: [
          'You’ve come through a rough stretch, and things are slowly mending.',
          'It’s quiet again, and you’re starting to make plans.',
        ],
        reversed: [
          'You’ve lost some faith in this, and maybe in yourself.',
          'You’ve been running on habit, and you miss caring about this.',
        ],
      },
      snag: {
        upright: [
          'You’re hoping it works out, and the hoping has taken the place of doing.',
          'You’re wishing for something so big that you can’t see the first step.',
        ],
        reversed: [
          'You’ve decided it won’t work, so you’ve stopped noticing when it does.',
          'Somebody said something kind and you argued with it.',
        ],
      },
      try: {
        upright: [
          'Go outside tonight and look up. Give it time.',
          'Tell somebody what you’re hoping for. Use the real words.',
        ],
        reversed: [
          'Do one small thing you used to love, and don’t grade it.',
          'Borrow a little faith from someone who’s seen you do this before.',
        ],
      },
    },
    { // 18
      name: 'The Moon',
      here: {
        upright: [
          'It’s hard to see clearly right now, and everything looks a bit stranger than it is.',
          'You’ve only got half the story, and your imagination is busy with the rest.',
        ],
        reversed: [
          'The fog is starting to lift.',
          'You’re starting to see what was real in all of that.',
        ],
      },
      snag: {
        upright: [
          'You’re scared of something you’ve only seen in the dark.',
          'You’re treating a feeling like it’s evidence.',
        ],
        reversed: [
          'You’ve mixed up what happened with what you were afraid would happen.',
          'You already found out it was fine, and your stomach hasn’t heard yet.',
        ],
      },
      try: {
        upright: [
          'Don’t decide tonight. Keep walking and wait for daylight.',
          'Ask the plain question. You’ve been guessing for a while.',
        ],
        reversed: [
          'Turn on the light and check. It’s probably a coat on a chair.',
          'Say what scared you out loud. It’ll sound smaller.',
        ],
      },
    },
    { // 19
      name: 'The Sun',
      here: {
        upright: [
          'Things are good, as good as they look.',
          'You’re in a good mood, or there’s one on its way, and other people can tell.',
        ],
        reversed: [
          'Something went well lately, and you barely stopped to enjoy it.',
          'It’s a nice day and you’re inside, more or less.',
        ],
      },
      snag: {
        upright: [
          'You don’t want to spoil the mood, so you haven’t mentioned the one thing that’s wrong.',
          'You’re assuming everybody else is having as good a time as you are.',
        ],
        reversed: [
          'You keep looking for the catch.',
          'You’re saving the good news until you’re sure. You can be sure later.',
        ],
      },
      try: {
        upright: [
          'Find the good part and enjoy it. Call someone and tell them.',
          'Go outside. Take someone with you.',
        ],
        reversed: [
          'Open the blinds. Find one thing that went well and stay there a minute.',
          'Do something you’re bad at and like anyway.',
        ],
      },
    },
    { // 20
      name: 'Judgement',
      here: {
        upright: [
          'Something’s been calling you, and you’ve heard it more than once.',
          'You’re looking back at an older version of yourself and you’re nearly on good terms.',
        ],
        reversed: [
          'You’ve been hard on yourself about something that’s over.',
          'There’s something you’d do differently now, and you’ve thought about it a lot.',
        ],
      },
      snag: {
        upright: [
          'You keep going back over how you got here, and you’re still here.',
          'You’re waiting for a bigger sign. That was the sign.',
        ],
        reversed: [
          'You’re pretending you didn’t hear the trumpet.',
          'You keep asking for forgiveness from someone who’s forgotten all about it.',
        ],
      },
      try: {
        upright: [
          'Answer the call. Forgive what you can on the way.',
          'Do the thing you said you’d do when you were ready.',
        ],
        reversed: [
          'Close the case. You’ve learned what there was to learn.',
          'Talk to yourself like you’d talk to a kid who tried.',
        ],
      },
    },
    { // 21
      name: 'The World',
      here: {
        upright: [
          'You’ve finished something big, or you’re about to.',
          'A long thing is coming around to its end, and you can see all of it now.',
        ],
        reversed: [
          'You’re nearly done, and the last bit is the dull bit.',
          'It’s ninety percent done, and it has been for some time.',
        ],
      },
      snag: {
        upright: [
          'You haven’t worked out what comes after this.',
          'You’ve done it so well that people want you to do it again.',
        ],
        reversed: [
          'There’s one loose end, and you keep stepping around it.',
          'You’re avoiding the end because you don’t know who you are without the project.',
        ],
      },
      try: {
        upright: [
          'Stop and look at what you made. You’ve earned the coffee.',
          'Celebrate before you tidy up.',
        ],
        reversed: [
          'Write down what’s left and do the smallest one.',
          'Close one tab. Any of them.',
        ],
      },
    },
  ],
  pairs: {
    '0-1': 'The Fool has a small bag and the Magician has a full table. You don’t need everything on it to set off.',
    '0-2': 'The High Priestess knows how this goes and the Fool doesn’t want it spoiled. Ask her for one hint, no more.',
    '0-3': 'The Fool is leaving and the Empress is asking if he’s eaten. Take the snack. It isn’t holding you back.',
    '0-4': 'The Emperor wants to see the plan and the Fool hasn’t got one. Write three lines on the back of something and call it a plan.',
    '0-5': 'The Hierophant has the rule book and the Fool has already left the building. There’s one page in there worth reading first.',
    '0-6': 'The Fool jumps and the Lovers choose. Make sure you know which one of those you’re doing.',
    '0-7': 'The Fool wanders and the Chariot aims. You can wander for a while and still be on your way.',
    '0-8': 'The Fool has a dog and Strength has a lion. Same idea, bigger animal. Be kind to it.',
    '0-9': 'One card is setting off and the other has been up the mountain for years. The Hermit was a Fool once, and he’d probably say go.',
    '0-10': 'The Fool walks off the edge and the Wheel turns underneath him. Some of this is luck, and it’s allowed to be.',
    '0-11': 'The Fool travels light because he hasn’t counted the cost. Justice has the scales out. Count it, then go.',
    '0-12': 'The Fool is about to drop and the Hanged Man already has. He looks fine, by the way.',
    '0-13': 'Death and the Fool make a clean break and a first step. You don’t have to do them on the same day.',
    '0-14': 'The Fool would drink the whole thing and Temperance would sip. Try half.',
    '0-15': 'The Fool thinks he’s free and the Devil’s two think they aren’t. Everyone here could use a second look at the chain.',
    '0-16': 'The Tower comes down and the Fool walks out of the dust with one bag. You need less than you thought.',
    '0-17': 'The Fool has a white rose and the Star has a clear sky. It’s a good night to start something small.',
    '0-18': 'The Fool is setting off and the Moon has the lights down low. Go slowly and keep the dog close.',
    '0-19': 'The Fool and the Sun are the two youngest cards in the deck. You’re allowed to be a beginner who’s having a nice time.',
    '0-20': 'Judgement is calling and the Fool is humming to himself. That noise is for you.',
    '0-21': 'The Fool starts the deck and the World ends it. You’re finishing one thing and starting another, and it’s fine to be new again.',
    '1-2': 'The Magician talks and the High Priestess doesn’t. You’ve got something to say here and something to keep to yourself.',
    '1-3': 'The Magician makes things happen and the Empress lets them grow. This needs a push, then it needs leaving alone.',
    '1-4': 'The Magician can do it and the Emperor can schedule it. You’ve got the skill. What’s missing is a Tuesday.',
    '1-5': 'The Hierophant teaches the method and the Magician shows off with it. Learn the plain version before the fancy one.',
    '1-6': 'The Magician can make either choice look good. That’s a reason to be careful about how you sell it to yourself.',
    '1-7': 'The Magician has the tools and the Chariot has the speed. Check what you packed before you pull away.',
    '1-8': 'The same figure eight floats over the Magician and the woman with the lion, and it looks the same either way up. Whatever made you good at this, you still have it.',
    '1-9': 'The Magician needs a crowd and the Hermit needs a door that shuts. Work alone first, then show people.',
    '1-10': 'The Magician thinks he’s running this and the Wheel knows better. Do your part well and leave the rest.',
    '1-11': 'Justice wants to see up the Magician’s sleeve. If there’s nothing up there, you’ve got nothing to worry about.',
    '1-12': 'The Magician has his hands full and the Hanged Man’s are behind his back. You could stop doing things for an hour and see what’s left.',
    '1-13': 'One trick is finished. The Magician can learn another, and Death would like the stage cleared first.',
    '1-14': 'The Magician and Temperance both have cups on the go. One is performing and one is measuring. Measure.',
    '1-15': 'The Magician points up and down at once, and the Devil copies the pose. Same gesture, different reasons. Ask yourself which one is yours.',
    '1-16': 'The Magician can explain anything, and the Tower isn’t listening. Skip the speech and move the furniture.',
    '1-17': 'The Magician does it with effort and the Star does it by staying put. You’ve tried the first way for a while now.',
    '1-18': 'It’s easy to do magic in the dark. With the Moon out, double-check what you think you saw.',
    '1-19': 'The Magician works under a yellow sky and the Sun is right there in the next one. Do it in daylight, where people can see how it’s done.',
    '1-20': 'The Magician has spent years getting good at this. Judgement is asking what it was for.',
    '1-21': 'The Magician holds up one wand and the dancer in the World holds two. You’ve learned more than you give yourself credit for.',
    '2-3': 'The High Priestess keeps the secret and the Empress is showing. Something you’ve kept quiet is about to be obvious.',
    '2-4': 'The Emperor wants a reason and the High Priestess just knows. You’re allowed to know first and find the reason later.',
    '2-5': 'The High Priestess keeps quiet and the Hierophant teaches. Sort out what you know yourself from what you were told.',
    '2-6': 'The Lovers are standing in the open and the High Priestess is half behind a curtain. Someone here doesn’t have the whole picture.',
    '2-7': 'The High Priestess hasn’t moved in hours and the Chariot can’t stay still. Sit down for ten minutes before you drive anywhere.',
    '2-8': 'Neither the High Priestess nor Strength raises her voice. You can be quiet about this and still mean it.',
    '2-9': 'The High Priestess and the Hermit are both very good at not telling people things. One of them should probably say something.',
    '2-10': 'The Wheel spins and the High Priestess watches it. You’ve seen this pattern before, haven’t you.',
    '2-11': 'Justice and the High Priestess both sit between two pillars. One wants the facts and the other has a feeling. They’re describing the same thing.',
    '2-12': 'The High Priestess and the Hanged Man are both waiting. That’s a lot of patience for one reading, so give it a deadline.',
    '2-13': 'Part of you knew this was ending. The High Priestess had it written down before Death got on the horse.',
    '2-14': 'The High Priestess has the moon at her feet and Temperance has a foot in the water. Go by feel, a little at a time.',
    '2-15': 'The Devil likes a secret and the High Priestess keeps them. Check which kind you’ve got.',
    '2-16': 'The High Priestess knew about the cracks. If the Tower surprised everybody else, it didn’t completely surprise you.',
    '2-17': 'The High Priestess hides the water behind a curtain and the Star pours it out in the open. You could tell someone.',
    '2-18': 'The High Priestess has the moon at her feet and here’s the Moon itself. Your gut is loud tonight. It’s worth hearing and it isn’t always right.',
    '2-19': 'The Sun has nothing to hide and the High Priestess has plenty. Something would feel better out in the light.',
    '2-20': 'Judgement plays the trumpet and the High Priestess already heard the tune. You’ve known what this was about for a while.',
    '2-21': 'The High Priestess waits at the door and the World is what’s on the other side. You’ve been ready longer than you think.',
    '3-4': 'You drew the Empress and the Emperor together. This needs some care and some rules, and probably not in equal amounts.',
    '3-5': 'The Empress goes by season and the Hierophant goes by the book. The tomatoes don’t read.',
    '3-6': 'The Empress and the Lovers both have a garden. Somebody has to water it, so talk about who.',
    '3-7': 'The Empress has nowhere to be and the Chariot is late. Whatever you’re growing won’t go faster because you’re in a hurry.',
    '3-8': 'The Empress looks after things and Strength keeps calm around them. You’re good at both, and they’re both tiring.',
    '3-9': 'The Empress has a full house and the Hermit has a lamp. You can love people and still want an evening off.',
    '3-10': 'Crops do well one year and badly the next. The Empress has lived through a few turns of that Wheel.',
    '3-11': 'The Empress gives and Justice keeps count. If it’s been one-sided, it’s all right to notice.',
    '3-12': 'The Empress feeds everyone and the Hanged Man gives up his turn. Somebody in this reading should have lunch.',
    '3-13': 'The Empress’s field gets cut down so it can be planted again. Death rides through and it’s still the same field.',
    '3-14': 'The Empress pours a lot and Temperance pours exactly. A little less would still be generous.',
    '3-15': 'The Empress likes nice things and the Devil knows it. Enjoy it. Just check who’s paying.',
    '3-16': 'The Tower fell in one night and the Empress takes months. Rebuild at her speed.',
    '3-17': 'There’s a stream behind the Empress and a pool in front of the Star. You’re being looked after a bit more than you’ve noticed.',
    '3-18': 'Things grow at night too. The Empress isn’t worried about the Moon, and you can leave this one alone until morning.',
    '3-19': 'The Empress planted it and the Sun is out. This is the part where you sit and look at the garden.',
    '3-20': 'Judgement wants you up and the Empress wants you rested. Get up, but have breakfast first.',
    '3-21': 'The Empress grew the leaves and the World is wearing the wreath. Something you’ve been tending is nearly done.',
    '4-5': 'The Emperor makes the rules and the Hierophant explains them. If you don’t agree with either, now would be the time to say so.',
    '4-6': 'The Emperor decides and the Lovers have to live with it. Ask before you announce.',
    '4-7': 'The Emperor sits and the Chariot goes. Somebody has to stay with the plan while you’re out carrying it out.',
    '4-8': 'The Emperor uses a throne and Strength uses a hand on the jaw. Both work. One of them makes fewer enemies.',
    '4-9': 'The Emperor runs the place and the Hermit has moved out of it. You’re allowed to take a day off from being responsible.',
    '4-10': 'The Emperor’s throne is made of stone and the Wheel doesn’t care. Build it so it can take a bump.',
    '4-11': 'The Emperor can say what happens, and Justice asks if it’s fair. Good question to ask before someone else does.',
    '4-12': 'The Emperor hasn’t bent his knees in years and the Hanged Man is upside down. A little flexibility wouldn’t hurt.',
    '4-13': 'In the Death card there’s a king flat on the ground. The Emperor might want to plan for being replaced, and that isn’t a bad thing.',
    '4-14': 'The Emperor says exactly how much and Temperance tastes it. Keep the recipe and trust your tongue.',
    '4-15': 'The Emperor and the Devil both like to be in charge. Work out which one is running your evenings.',
    '4-16': 'The Emperor built it and the Tower is what happens when nobody checks the foundations. Go and check them.',
    '4-17': 'The Emperor’s hills are dry and the Star has two jugs of water. You’ve been strict for a while. Let something soft in.',
    '4-18': 'The Emperor hates not knowing and the Moon won’t tell him. Make the plan that works either way.',
    '4-19': 'The Emperor is guarding it and the Sun is riding around with no saddle. You’ve earned an afternoon without a schedule.',
    '4-20': 'The Emperor gives the orders and Judgement is the one card he has to stand up for. Something here outranks the plan.',
    '4-21': 'The Emperor kept it all standing long enough for the World to come around. Say thanks to the boring parts.',
    '5-6': 'The Hierophant could marry the Lovers. Whatever this is, it’s asking to be made official or let go.',
    '5-7': 'The Hierophant says wait and the Chariot has its engine running. You’ve had enough lessons for today.',
    '5-8': 'The Hierophant teaches it with words and Strength teaches it with her hands. You’ll learn this one by doing it.',
    '5-9': 'The Hierophant has students and the Hermit has a hill. You’ve heard the lesson. Now go think about it by yourself.',
    '5-10': 'The Hierophant says it’s always been this way, and the Wheel says give it a minute.',
    '5-11': 'The Hierophant knows the rule and Justice knows whether it’s fair. They don’t always match, and you’ve noticed where.',
    '5-12': 'The Hierophant’s students kneel and the Hanged Man hangs there with a halo. There’s more than one way to look at the same teaching.',
    '5-13': 'There’s a bishop standing in front of the horse in the Death card. Even he’s asking politely. Some things end whatever the rules say.',
    '5-14': 'The Hierophant hands down the recipe and Temperance adjusts it. Your grandmother did both.',
    '5-15': 'The Hierophant and the Devil sit the same way, with two people in front of them. Look at who you’ve been listening to.',
    '5-16': 'The Tower takes the roof off and the Hierophant is still halfway through the ceremony. You can keep what you believe and lose the building.',
    '5-17': 'The Hierophant’s answers are indoors and the Star’s are outside. Get some air.',
    '5-18': 'The Hierophant has an answer for everything and the Moon isn’t asking. Being unsure isn’t a mistake.',
    '5-19': 'The Hierophant is explaining and the Sun has already gone out to play. You understand it well enough. Go.',
    '5-20': 'The Hierophant tells you what you should do and Judgement asks what you’re for. They aren’t the same question.',
    '5-21': 'You learned it from the Hierophant and finished it in the World. You could teach this now.',
    '6-7': 'The Lovers have a choice and the Chariot has already left. Decide before it’s decided for you by the traffic.',
    '6-8': 'The Lovers fell into it and Strength does the everyday part. That’s where most of the love is, honestly.',
    '6-9': 'The Lovers are two and the Hermit is one. You can want company and want to be left alone in the same afternoon.',
    '6-10': 'You met by luck, or it feels that way. The Wheel did the introductions and the Lovers did the rest.',
    '6-11': 'The Lovers go with the heart and Justice wants it in writing. Somewhere in the middle, say what you both expect.',
    '6-12': 'The Lovers are choosing and the Hanged Man is giving something up. Be sure you’d do it even if nobody thanked you.',
    '6-13': 'Choosing one thing means the other one goes. That’s Death’s part in this, and it’s smaller than it sounds.',
    '6-14': 'The Lovers want all of it and Temperance is pouring slowly. It can be good and still take time.',
    '6-15': 'The Lovers and the Devil show the same two people, once free and once in chains. It’s worth asking which picture you’re in.',
    '6-16': 'The Lovers are standing outside, which is a good place to be when the Tower goes. See who’s standing there with you.',
    '6-17': 'The Lovers are looking up and the Star is looking down at the water. You’ve been looking for this in the wrong direction, maybe.',
    '6-18': 'The Lovers met in full daylight and the Moon makes everybody look mysterious. Ask them. Don’t guess.',
    '6-19': 'The Lovers have the sun over their heads and here it is again. Whatever you two are doing, it’s working.',
    '6-20': 'The Lovers chose a while ago, and Judgement wants to know if you’d choose it again. It’s fine to take a minute.',
    '6-21': 'The Lovers begin with two people and the World ends with one, dancing. You bring all of yourself, or it doesn’t count.',
    '7-8': 'The Chariot holds two sphinxes and Strength holds one lion, and nobody has a leash. It’s all in how you talk to them.',
    '7-9': 'The Chariot is loud and the Hermit is up there trying to think. Park it for one evening.',
    '7-10': 'The Chariot has wheels and the Wheel is one. You’re steering, but the road’s moving too.',
    '7-11': 'The Chariot wants to win and Justice wants to know how. Win it in a way you can talk about.',
    '7-12': 'The Chariot is moving and the Hanged Man can’t. There’s a time for each, and you’re somewhere between them.',
    '7-13': 'The Chariot rides out and Death rides through. One horse at a time. Let the first one pass.',
    '7-14': 'The Chariot goes flat out and Temperance keeps one foot in the stream. You’d get there in one piece if you did a bit of both.',
    '7-15': 'The Chariot has no reins and the Devil has the chains. Check that you’re the one driving.',
    '7-16': 'The Chariot is heading straight for the Tower. Look up from the dashboard.',
    '7-17': 'There are stars on the Chariot’s canopy and more of them over the Star. You were aiming at something once. Remember what?',
    '7-18': 'The Chariot is fast and the Moon road isn’t lit. Slow down until you can see the edges.',
    '7-19': 'The Chariot worked for the win and the kid in the Sun is just riding. Try it for fun next time.',
    '7-20': 'The Chariot can’t hear the trumpet over the wheels. Stop for a second. Judgement has a message.',
    '7-21': 'The Chariot was always going somewhere, and the World is it. You can get out now.',
    '8-9': 'Strength works up close and the Hermit works from far away. You’ve been too near to this one, or too far.',
    '8-10': 'The Wheel goes up and down and Strength keeps her hand steady. You can’t stop it turning. You can stop flinching.',
    '8-11': 'Justice holds a sword and Strength holds a lion’s mouth. Be fair, and be gentle about it.',
    '8-12': 'Strength keeps going and the Hanged Man stops. You’ve proved you can do the first one.',
    '8-13': 'It takes nerve to let something end without making a scene. Strength could show Death to the door and offer him tea.',
    '8-14': 'Strength and Temperance are the two calmest people in the deck. Whatever this is, it won’t be solved by shouting.',
    '8-15': 'Strength and the Devil both have a beast in the picture. She knows its name, and that helps.',
    '8-16': 'The Tower falls all at once and Strength doesn’t move fast for anybody. Be the calm one, then have your shake later.',
    '8-17': 'Strength got you through it and the Star is what’s on the other side. You can put the lion down now.',
    '8-18': 'There are animals howling at the Moon and Strength is good with animals. It’s only noise. Sit with it.',
    '8-19': 'The lion’s asleep in the Sun. You did the hard part already, so let it be easy.',
    '8-20': 'You’ve been strong for so long that Judgement is asking what you’d do if you didn’t have to be.',
    '8-21': 'There’s a lion in the corner of the World card, and it looks relaxed. That one’s yours.',
    '9-10': 'The Hermit watches the Wheel from a long way up, where it looks small. Borrow his view for a day.',
    '9-11': 'The Hermit thinks it over and Justice needs an answer. You’ve had long enough with this one.',
    '9-12': 'The Hermit and the Hanged Man both went off to find something out. One of them could still walk home.',
    '9-13': 'The Hermit has seen a lot of things end from up there. He’d tell you it gets quieter afterward, and that quiet is all right.',
    '9-14': 'The Hermit has been all alone and Temperance is about mixing. Add one person.',
    '9-15': 'The Devil does his best work when the Hermit has nobody to talk to. Call somebody.',
    '9-16': 'The Hermit was already outside when the Tower fell. Some of the distance you’ve been keeping made sense.',
    '9-17': 'The Hermit carries a star in his lantern and here’s a sky full of them. You weren’t the only one with a light.',
    '9-18': 'The Hermit has a lantern and the Moon road needs one. You already know how to walk in the dark.',
    '9-19': 'The Hermit carries a lantern, and the Sun doesn’t need one. Some of this gets easier in company.',
    '9-20': 'It took a trumpet to get the Hermit’s attention. Judgement would like you to come down now.',
    '9-21': 'The Hermit went off alone and the World is a dance. You found what you were looking for. Bring it back.',
    '10-11': 'The Wheel hands things out at random and Justice tries to even them up. You didn’t earn all of it, good or bad.',
    '10-12': 'The Wheel turns and the Hanged Man hangs still. From where he is, he can see all the way around it.',
    '10-13': 'The Wheel comes back around and Death doesn’t. Work out which kind of change this is.',
    '10-14': 'The Wheel throws things at you and Temperance finds somewhere to put them. Small adjustments, all day long.',
    '10-15': 'The Wheel always feels like it’s about to pay out, and the Devil owns the casino. Walk away while you’re even.',
    '10-16': 'The Wheel gives you some warning and the Tower doesn’t. You can’t plan for both, so keep a bag by the door and get on with it.',
    '10-17': 'The Wheel dipped and the Star came out. It’s allowed to get better without you knowing why.',
    '10-18': 'The Wheel is turning and the Moon won’t show you which way. Hold on to something that doesn’t move.',
    '10-19': 'The Wheel is up and the Sun is out. Don’t analyze it. Go and buy ice cream.',
    '10-20': 'The Wheel says it happened and Judgement asks what you’ll do about it. That second part is yours.',
    '10-21': 'The Wheel and the World have the same four creatures in the corners. You’ve been going around, and it turns out you were getting somewhere.',
    '11-12': 'Justice weighs it up and the Hanged Man gives it away. You can be fair to yourself too.',
    '11-13': 'Justice closes the account and Death turns off the lights. Nobody owes anybody anything now.',
    '11-14': 'Justice has scales and Temperance has cups. One wants it even and one wants it to taste right. Go for taste.',
    '11-15': 'The Devil has a very reasonable contract and Justice has read it. Ask her about page four.',
    '11-16': 'The Tower looks like bad luck and Justice isn’t so sure. Some of this was a bill that finally arrived.',
    '11-17': 'Justice made the call and the Star is what comes after. You can be sorry and still sleep tonight.',
    '11-18': 'Justice needs evidence and the Moon only has shadows. Wait until you’ve got something you could show another person.',
    '11-19': 'Justice was worried you’d be found out, and the Sun found you having a nice time. There was nothing to find.',
    '11-20': 'Justice and Judgement both look back at what happened. Once is useful. After that you’re only rehearsing it.',
    '11-21': 'Justice checked the sums and the World came out whole. You did it properly. You can stop checking.',
    '12-13': 'The Hanged Man waits and Death gets on with it. If you were hoping to be told when it’s over, this is that.',
    '12-14': 'The Hanged Man comes to a stop and Temperance goes slowly. Nobody in this reading is rushing you.',
    '12-15': 'The Hanged Man chose the rope and the Devil’s two forgot about the chain. Check which one you’re wearing.',
    '12-16': 'The Hanged Man was already upside down when the Tower tipped over. You’re better prepared for this than you look.',
    '12-17': 'The Hanged Man gave something up and the Star is pouring it back. It doesn’t come back in the same shape.',
    '12-18': 'The Hanged Man sees it upside down and the Moon sees it in the dark. Get a third opinion, from someone who’s had lunch.',
    '12-19': 'The Hanged Man has a glow around his head and the Sun has the rest of it. You already had the good idea. Come down and use it.',
    '12-20': 'The Hanged Man has been waiting for a call and Judgement is the call. Pick up.',
    '12-21': 'The Hanged Man and the dancer in the World cross their legs the same way, one upside down and one upright. It was the same move all along.',
    '13-14': 'In the deck, Temperance comes right after Death. Something ends, then you work out the new balance.',
    '13-15': 'Death would let you go and the Devil would rather you stayed. One of them is being honest with you.',
    '13-16': 'Death knocks and the Tower doesn’t. Either way it’s done, and you’re still here.',
    '13-17': 'Death clears the field and the Star comes out over it. It’s sad, and it’s also a lot of sky.',
    '13-18': 'Death is simple and the Moon makes it complicated. It ended. The rest is you lying awake.',
    '13-19': 'There’s a sun coming up behind Death’s horse, and here it is, properly up. You came out the other side.',
    '13-20': 'Death ends it and Judgement gets you up again. You’re allowed a day in between.',
    '13-21': 'Death and the World are both endings. One gets a goodbye and the other gets a party, and this might need a bit of each.',
    '14-15': 'The Devil says all of it and Temperance says some. You’ve tried all of it.',
    '14-16': 'The Tower did the big change for you. Temperance has the small ones, and they’re next.',
    '14-17': 'Temperance and the Star each keep one foot in the water and one on land. You can feel all of this and still be sensible about it.',
    '14-18': 'Temperance is careful and the Moon has moved the furniture. Go one step at a time and keep a hand on the wall.',
    '14-19': 'Temperance got the mix right and the Sun is how you can tell. Write down what you did.',
    '14-20': 'There’s an angel in Temperance and another in Judgement. The first one whispers and the second one has a trumpet. You’ve heard both.',
    '14-21': 'Temperance spent ages on the mixing and the World is the finished drink. Try it. It’s good.',
    '15-16': 'The Devil had you comfortable and the Tower had other plans. It’s a rough way to get out, but you’re out.',
    '15-17': 'The Devil keeps the lights low and the Star doesn’t. You look different from here, and better.',
    '15-18': 'The Devil and the Moon both do their best work after midnight. Go to bed. See if you still want it at ten in the morning.',
    '15-19': 'The Devil calls it fun and the Sun actually is. You can tell by how you feel the next day.',
    '15-20': 'Judgement is calling you up and the Devil is asking for five more minutes. You know how that goes.',
    '15-21': 'You can’t dance in a chain. The World is waiting for the Devil to be finished with you, or for you to be finished first.',
    '16-17': 'In the deck, the Star comes right after the Tower. The repair starts as soon as the noise stops.',
    '16-18': 'The Tower was loud and the Moon is what it’s like afterward, when every small sound makes you jump. That wears off.',
    '16-19': 'There’s a lot more light since the Tower came down. The Sun was behind it the whole time.',
    '16-20': 'The Tower knocked you down and Judgement is asking you to stand up. Take a second. Then stand up.',
    '16-21': 'The Tower broke one thing and the World is the whole of it. You lost a wall, and you’ve still got the house.',
    '17-18': 'The Star is steady and the Moon keeps changing shape. When you can’t tell what’s true, go by the one that stays put.',
    '17-19': 'The Star is a small light and the Sun is a big one. You’ve been getting by on the small one, and that took some doing.',
    '17-20': 'The Star healed you quietly and now Judgement is being loud about it. You’re well enough to answer.',
    '17-21': 'You wished for something under the Star, and the World looks a lot like it. Notice that before you wish for the next thing.',
    '18-19': 'The Moon comes right before the Sun in the deck. You may just be up too early.',
    '18-20': 'The Moon had you half asleep and Judgement is the alarm. Get up. You’ll feel better once you’re moving.',
    '18-21': 'The Moon only ever shows you part of it and the World shows you all of it. It made more sense than you thought.',
    '19-20': 'The Sun says enjoy it and Judgement says do something with it. You can do them in that order.',
    '19-21': 'The Sun and the World are the two happiest cards here, and you got both. Don’t look for the catch. Tell someone.',
    '20-21': 'Judgement comes right before the World, so you’re one step from the end. Answer it and go finish.',
  },
  // One question to leave with, about the card that's in the way. They work whichever way up it is.
  questions: [
    ['What are you hoping nobody asks you about the plan?', 'If it went badly, what would you actually lose?'],
    ['What have you already got that you keep forgetting to count?', 'Who are you trying to impress?'],
    ['What would you say if you knew nobody would argue?', 'What do you already know that you’re pretending to wonder about?'],
    ['Who’s looking after you while you do all this?', 'How much would be enough?'],
    ['What happens if you’re not in charge of this for a week?', 'Which part of the plan is really just worry?'],
    ['Whose voice is that, telling you how it should be done?', 'Would you still do it this way if nobody had shown you how?'],
    ['Which one would you miss?', 'What are you hoping somebody else will decide for you?'],
    ['Where were you going when you started?', 'What would you notice if you went half as fast?'],
    ['What are you being patient about that you shouldn’t have to be?', 'Who would you let see you tired?'],
    ['Who would you call, if you were going to call someone?', 'What did you go off by yourself to work out?'],
    ['Which part of this was ever up to you?', 'What would you do if your luck stayed exactly the same?'],
    ['What would fair look like, if you got to say?', 'Which part of the story do you tell a bit too fast?'],
    ['What are you waiting for, exactly?', 'Did anyone ask you to give that up?'],
    ['What would you have room for if this were over?', 'What are you keeping that you’ve already finished with?'],
    ['What would half as much look like?', 'What are you smoothing over?'],
    ['What do you get out of it? There’s usually something.', 'If you could stop tomorrow, would you want to?'],
    ['Which part did you already know was shaky?', 'What’s still standing?'],
    ['When did you last feel hopeful about this, and where were you?', 'What would you wish for if you weren’t being reasonable?'],
    ['Which parts do you know for sure, and which are you filling in?', 'What would this look like after a night’s sleep?'],
    ['What’s going well that you haven’t told anybody?', 'When did you last do something only because it was fun?'],
    ['What do you keep getting called back to?', 'What would you tell a friend who’d done the same thing?'],
    ['How will you know when you’re done?', 'What do you want to be doing the week after this ends?'],
  ],
  // Pair lines that say things are going well. They wait for a draw where both cards are upright.
  goodNews: ['0-19', '2-21', '3-17', '3-19', '3-21', '4-21', '5-21', '6-19', '7-21', '8-19', '8-21', '10-17', '10-19', '11-21', '12-19', '13-19', '14-19', '14-21', '16-19', '17-21', '19-21'],
  // The first thing to notice about all three together. tarot.js works out which of these are true of a
  // draw and says one. {card}, {first} and {second} become names, and {count} becomes "two" or "all three".
  //
  // `facing` and the last five depend on what's drawn on the 1909 cards. If the art changes, check them.
  looks: {
    // Upright cards that face left or right: what they're heading for, or what they've turned away from.
    facing: {
      0: { way: -1, toward: 'The Fool is strolling toward {card} with his chin up, and he hasn’t noticed it yet.', away: 'The Fool has his back to the other two and he’s on his way out. Part of you would like to go with him.' },
      9: { way: -1, toward: 'The Hermit is holding his lantern out toward {card}. Look there first.', away: 'The Hermit has his back to the other two. There’s a part of this you’ll need to think about alone.' },
      13: { way: 1, toward: 'Death is riding toward {card}. Whatever that one’s about won’t stay the way it is.', away: 'Death is riding away from the other two. The worst of it may already be behind you.' },
      19: { way: 1, toward: 'The kid in the Sun is riding straight at {card} with both arms out. That’s the part to feel good about.', away: 'The kid in the Sun is already riding off ahead of the other two. You can enjoy yourself before the rest is sorted out.' },
      21: { way: -1, toward: 'The dancer in the World is looking back at {card}. You’re further past that than you think.', away: 'The dancer in the World is looking the other way from the rest. You may be more finished with this than you’ve let on.' },
    },
    // One card the other way up from the rest, by where it landed: where you are, in the way, to try.
    oneReversed: [
      ['Only {card} is upside down, and it’s the one about you. The rest of this is steadier than you feel.', 'Two of these are upright, and you’re the one who’s been turned over. That’s the part to be gentle with.'],
      ['Only {card} is upside down, and it’s the one in the way. A lot of the trouble is on the inside.', 'The card in the way is the only one upside down. It has less of a grip than it seems to.'],
      ['Only {card} is upside down, and it’s the advice. That’ll be the hard part.', 'You’ve got two cards standing up and the advice on its head. You may have been doing the opposite.'],
    ],
    oneUpright: [
      ['Only {card} is the right way up, and it’s where you’re standing. You’re on better ground than it looks.', 'The other two are upside down and you’re not. Start from that.'],
      ['Only {card} is the right way up, and it’s the one in the way. At least you can see it clearly.', 'The thing in the way is the one card standing up straight. It’s real, so you can stop wondering if you made it up.'],
      ['Two cards upside down, then {card} standing up straight at the end. There’s a way through this, and it’s a plain one.', 'Only the advice is the right way up. When the rest gets confusing, go back to that.'],
    ],
    allReversed: [
      'All three cards came up reversed. Most of this is happening on the inside, so be easy on yourself.',
      'Every card is upside down. Things probably look calmer from the outside than they feel.',
      'Three reversed cards. Try turning the whole question around and asking it again.',
    ],
    allUpright: [
      'All three cards came up the right way. This is out in the open and it’s moving, so let it.',
      'Nothing’s upside down. What you see is pretty much what’s going on.',
      'Three upright cards. You don’t need to dig for a hidden meaning in this one.',
    ],
    // The numbers on the cards.
    rising: ['These came up in the same order they sit in the deck. One thing leads to the next here, so don’t skip ahead.', 'The numbers go up from left to right. This is already moving forward, even if it’s slow.'],
    falling: ['These run backwards through the deck. You may have to go back for something before you can go on.', 'The numbers count down from left to right. Something’s getting simpler.'],
    neighbors: ['{first} and {second} sit side by side in the deck. Treat those two as one thing.', '{first}, then {second}. They’re next to each other in the deck, and you’re somewhere between the two.'],
    // Which third of the deck they're from: 1 to 7, 8 to 14, 15 to 21.
    early: ['All three are from the start of the deck, where everyone’s busy finding their place. This one’s about work and other people.'],
    middle: ['All three are from the middle of the deck, where it goes quiet and people start asking themselves things. Most of this is between you and you.'],
    late: ['All three are from the end of the deck, where the weather gets big. It’s all right if this feels like a lot.'],
    oneOfEach: ['You got one card from each part of the deck. This has crept into more of your life than you’ve admitted.', 'One early card, one from the middle and one late. It’s been going on for a while, and you’ve changed along the way.'],
    // A hard card and a kind one.
    hardThenKind: ['{first} comes before {second}. The hard part is first, and there’s something good after it.', '{first} is a rough card to see, but look what comes after it.'],
    kindThenHard: ['{first} comes before {second}. Keep hold of the first one while you deal with the other.', '{first} got here ahead of {second}. You’re in better shape for this than you’d expect.'],
    twoHard: ['{first} and {second} are cards people dread. They look worse than they are, and mostly they mean something’s being cleared out.'],
    // What's in the pictures.
    angels: ['There’s an angel in {count} of these. Someone’s trying to get your attention, and they mean well.'],
    animals: ['There’s an animal in {count} of these. Your gut has probably worked this out already.'],
    seated: ['{Count} of these are sitting very still. Nobody here is in a hurry, except maybe you.'],
    suns: ['There’s a sun in {count} of these. You’ve got more light to see by than you think.'],
    water: ['There’s water in {count} of these. This is more about how you feel than what you do.'],
  },
  // Said when a card comes back in a later draw. {card} becomes its name.
  cameBack: [
    'You drew {card} last time too. There must be more to say about it.',
    'You’ve got {card} two draws running. Read that line twice.',
    '{card} again. Same card, new company.',
  ],
  cameBackTurned: [
    'You drew {card} last time too, and it’s the other way up now. Something’s moved.',
    'You had {card} last time, facing the other way. Compare the two.',
  ],
  keepsComing: [
    'You keep drawing {card}. That’s {count} of your last {draws}, for what it’s worth.',
    '{card} again, for the {nth} time lately. You could just ask it what it wants.',
  ],
};
dispatchEvent(new Event('tarot:lines'));
