// The words for the tarot draw in tarot.js. Loads only after the card on the counter is found.
//
// Every reading is about one thing, whatever the visitor has on their mind, and the lines call it "this"
// or "it". The three cards read as one train of thought, so the lines are sorted to fit each other:
//
// - `here` is how things stand. Each line belongs to a stage: new, going, hard, stuck, ending or shared.
// - `snag` is what's in the way. Each line is one kind of trouble: unsaid, waiting, toomuch, unsure,
//   holding, tired or grip. `ask` is the question the reading ends on, so it has to follow from that line.
// - `try` is the advice. Each card has an answer for every kind of trouble, and the reading uses the one
//   for the trouble that came up. Upside down, the advice is a smaller or gentler step.
//
// Then all together: `together` says what that stage and that trouble add up to, `then` says what the
// advice would do about it, and `minds` brings it to what the visitor said was on their mind.
//
// Keep it plain. `here` and `snag` only describe, and the advice waits for the third card. None of it
// claims to know the visitor, so nothing starts "You've been" or "You have".
window.tarotLines = {
  cards: [
    { // 0
      name: 'The Fool',
      here: {
        upright: [
          { stage: 'new', say: 'This is at the very beginning. Nobody knows yet how it’ll go.' },
          { stage: 'new', say: 'This is still an idea. It hasn’t cost anything yet.' },
        ],
        reversed: [
          { stage: 'new', say: 'This is trying to start, and something keeps stopping it.' },
          { stage: 'new', say: 'This is a shaky start. There are more nerves than plans.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'toomuch', say: 'It’s exciting, so it’s easy to take on all of it at once.', ask: 'Which part would you start with, if you could only start one?' },
          { kind: 'unsaid', say: 'Somebody has a worry about it, and nobody’s asked them.', ask: 'Who’s worried, and what would they say if you asked?' },
        ],
        reversed: [
          { kind: 'waiting', say: 'Waiting to feel ready.', ask: 'What would you do this week if you already felt ready?' },
          { kind: 'waiting', say: 'The risk looks bigger every time it gets put off.', ask: 'What’s the worst that would really happen?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Just say it. It doesn’t have to come out perfectly.',
          waiting: 'Start today, before it feels like a good time.',
          toomuch: 'Keep one thing and leave the rest at home.',
          unsure: 'Try a little of it and find out. That’s quicker than guessing.',
          holding: 'Do it the way a beginner would, without the old rules.',
          tired: 'Drop the serious stuff for a day and do something fun.',
          grip: 'Ask a beginner what they’d do, and try it.',
        },
        reversed: {
          unsaid: 'Work out what you want to say, then say one part of it.',
          waiting: 'Go halfway and have a look. You can still turn around.',
          toomuch: 'Stop and check the cost before adding anything else.',
          unsure: 'Ask one practical question before going any further.',
          holding: 'Put it down for a day. You can always pick it back up.',
          tired: 'Don’t start anything new this week.',
          grip: 'Let it be a little wrong for a day and see what happens.',
        },
      },
    },
    { // 1
      name: 'The Magician',
      here: {
        upright: [
          { stage: 'going', say: 'Everything this needs is already here.' },
          { stage: 'new', say: 'The skills for this are there. They just haven’t been put to use yet.' },
        ],
        reversed: [
          { stage: 'stuck', say: 'There’s more talk about this than work on it.' },
          { stage: 'stuck', say: 'The skill’s there, but it isn’t going into this.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'There’s always one more thing to get first.', ask: 'What could be done with only what’s here?' },
          { kind: 'toomuch', say: 'Too many things are open at once.', ask: 'Which one would you keep if you could only keep one?' },
        ],
        reversed: [
          { kind: 'unsaid', say: 'It looks easy from the outside, so nobody knows help is needed.', ask: 'Who thinks this is going fine?' },
          { kind: 'unsure', say: 'Something about it sounds too good, and nobody’s checked.', ask: 'What would you want to see before believing it?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Say it in your own words. You don’t need a speech.',
          waiting: 'Make a rough version today with what’s already here.',
          toomuch: 'Pick one thing and work on only that today.',
          unsure: 'Test it yourself on something small.',
          holding: 'Use what works now, even if it wasn’t the plan.',
          tired: 'Use the easy way this time. Nobody’s giving points for the hard one.',
          grip: 'Show somebody else how it’s done, then let them do it.',
        },
        reversed: {
          unsaid: 'Tell one person how it’s really going.',
          waiting: 'Do ten minutes of it without telling anybody.',
          toomuch: 'Put one thing away where you can’t see it.',
          unsure: 'Ask somebody to show you how it works.',
          holding: 'Stop keeping it going just for show.',
          tired: 'Stop making it look easy. Let somebody see the messy part.',
          grip: 'Do it without needing to look good at it.',
        },
      },
    },
    { // 2
      name: 'The High Priestess',
      here: {
        upright: [
          { stage: 'shared', say: 'Somebody knows more about this than they’ve said.' },
          { stage: 'stuck', say: 'This is in a quiet spell. Not much is happening that anyone can see.' },
        ],
        reversed: [
          { stage: 'shared', say: 'There’s a lot of noise around this, and a lot of opinions.' },
          { stage: 'stuck', say: 'There’s a gut feeling about this that keeps getting ignored.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsaid', say: 'Everyone’s guessing, because nobody’s asked.', ask: 'What’s the one question that would clear this up?' },
          { kind: 'unsaid', say: 'Something’s being kept quiet.', ask: 'Who would be better off knowing?' },
        ],
        reversed: [
          { kind: 'unsure', say: 'There are so many opinions that it’s hard to hear your own.', ask: 'What did you think before anyone else weighed in?' },
          { kind: 'waiting', say: 'Waiting for proof that may never come.', ask: 'How sure would be sure enough?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Ask, and then stay quiet long enough to hear the answer.',
          waiting: 'Go with your first answer, the one from before all the thinking.',
          toomuch: 'Spend an hour with everything switched off, then see what still matters.',
          unsure: 'Write down what your gut says, then check it against the facts.',
          holding: 'Go a week without bringing it up. See if it still matters.',
          tired: 'Spend a quiet evening on your own, with the phone off.',
          grip: 'Listen to the whole answer before you reply.',
        },
        reversed: {
          unsaid: 'Tell one person you trust. It can be in private.',
          waiting: 'Stop asking around and do the first part.',
          toomuch: 'Turn the phone off for an evening and leave all of it alone.',
          unsure: 'Stop after two opinions and go with what makes sense to you.',
          holding: 'Be honest about it, at least with yourself.',
          tired: 'Say no to one thing without giving a reason.',
          grip: 'Keep the last word to yourself this time.',
        },
      },
    },
    { // 3
      name: 'The Empress',
      here: {
        upright: [
          { stage: 'going', say: 'This is growing well. Somebody’s taking good care of it.' },
          { stage: 'going', say: 'There’s plenty to work with here.' },
        ],
        reversed: [
          { stage: 'hard', say: 'This takes more care than it gives back.' },
          { stage: 'hard', say: 'This is running on one person’s energy, and it’s low.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'It’s comfortable the way it is, so nothing changes.', ask: 'What would be worth getting off the couch for?' },
          { kind: 'grip', say: 'It could always be a little nicer, so it never counts as finished.', ask: 'What would count as good enough?' },
        ],
        reversed: [
          { kind: 'toomuch', say: 'It’s getting too much attention. Checking on it doesn’t speed it up.', ask: 'What would happen if you left it alone for a week?' },
          { kind: 'tired', say: 'One person’s looking after everyone else first.', ask: 'Who’s looking after that person?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Bring it up over dinner. People listen better when they’ve eaten.',
          waiting: 'Give it a little time every day, starting with today.',
          toomuch: 'Look after the part that matters most and let the rest go.',
          unsure: 'Give it a few days before judging it.',
          holding: 'Put that energy into something new that you like.',
          tired: 'Eat a proper meal, and let somebody else cook if you can.',
          grip: 'Thank someone for their part in it.',
        },
        reversed: {
          unsaid: 'Say what you need first, before asking what everyone else needs.',
          waiting: 'Do the first bit for yourself, even if nobody else needs it done.',
          toomuch: 'Hand back one job that belongs to somebody else.',
          unsure: 'Stop checking on it for a couple of days.',
          holding: 'Put the time it takes into something for yourself.',
          tired: 'Let someone take care of you this time.',
          grip: 'Let someone help, and don’t redo it after them.',
        },
      },
    },
    { // 4
      name: 'The Emperor',
      here: {
        upright: [
          { stage: 'going', say: 'This is on solid ground. There’s a plan, and it mostly works.' },
          { stage: 'going', say: 'This has a routine, and the routine’s holding up.' },
        ],
        reversed: [
          { stage: 'hard', say: 'This is being run too tightly.' },
          { stage: 'stuck', say: 'Nobody’s really in charge of this, so it drifts.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'holding', say: 'The plan has become more important than the reason for it.', ask: 'What was the plan for in the first place?' },
          { kind: 'grip', say: 'There’s only one person who’s allowed to do it.', ask: 'What could somebody else do nearly as well?' },
        ],
        reversed: [
          { kind: 'waiting', say: 'Nobody’s making the decision, so nobody can start.', ask: 'Who gets to decide, and do they know that?' },
          { kind: 'grip', say: 'It’s hard to take help without it feeling like losing.', ask: 'What would it cost to let someone help?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Set a time to talk about it, and keep to it.',
          waiting: 'Pick a date and tell somebody what it is.',
          toomuch: 'Make a short list, and stick to what’s on it.',
          unsure: 'Find out who’s responsible, and ask them directly.',
          holding: 'Make a new rule that fits how things are now.',
          tired: 'Block out time for rest and treat it like an appointment.',
          grip: 'Give somebody else a part of it, with a date. Then leave them to it.',
        },
        reversed: {
          unsaid: 'Ask what they think first. Then say your part.',
          waiting: 'Let somebody else choose this one.',
          toomuch: 'Drop one thing that nobody would notice.',
          unsure: 'Say you don’t know yet. It takes the pressure off.',
          holding: 'Set the old plan aside and make a smaller one.',
          tired: 'Let it be a bit messy this week.',
          grip: 'Let one thing go wrong without stepping in.',
        },
      },
    },
    { // 5
      name: 'The Hierophant',
      here: {
        upright: [
          { stage: 'shared', say: 'There’s a usual way to do this, and people who know it.' },
          { stage: 'shared', say: 'Somebody has done this before and could help with it.' },
        ],
        reversed: [
          { stage: 'hard', say: 'The usual way of doing this doesn’t quite fit.' },
          { stage: 'shared', say: 'Other people have ideas about how this should go.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'Waiting for permission that nobody needs to give.', ask: 'Whose permission would you even need?' },
          { kind: 'holding', say: 'Doing it the way it’s always been done, even where that doesn’t work.', ask: 'Which step could go, and nobody would miss it?' },
        ],
        reversed: [
          { kind: 'unsaid', say: 'It’s awkward to ask the person who knows.', ask: 'What’s the worst thing they could say?' },
          { kind: 'tired', say: 'Working it all out from scratch takes a lot of energy.', ask: 'Who’s already worked some of this out?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Ask somebody older how they’d bring it up, then do it.',
          waiting: 'Do the first step the way it’s usually done. You can change it later.',
          toomuch: 'Go back to the basics and skip the extras.',
          unsure: 'Ask someone who’s done it before.',
          holding: 'Ask how other people moved on from something like this.',
          tired: 'Ask for help from someone who’s been through it.',
          grip: 'Ask someone who’s done it before, and take the advice.',
        },
        reversed: {
          unsaid: 'Say it your own way, even if it isn’t the proper way.',
          waiting: 'Start without asking permission.',
          toomuch: 'Skip one step that’s only there out of habit.',
          unsure: 'Get a second opinion from someone outside of it.',
          holding: 'Break one small rule that nobody can explain.',
          tired: 'Ignore how it’s supposed to be done, and do what’s easiest.',
          grip: 'Drop one rule and see if anything falls over.',
        },
      },
    },
    { // 6
      name: 'The Lovers',
      here: {
        upright: [
          { stage: 'shared', say: 'There’s another person in this, and it matters to both of you.' },
          { stage: 'shared', say: 'This comes down to a choice, and somebody else is affected by it.' },
        ],
        reversed: [
          { stage: 'shared', say: 'Two people want different things from this.' },
          { stage: 'shared', say: 'This is lopsided. One person’s doing more of it than the other.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'Wanting both, so neither one gets picked.', ask: 'Which one would you miss more?' },
          { kind: 'unsaid', say: 'One person’s hoping the other one will guess.', ask: 'What would they have to guess?' },
        ],
        reversed: [
          { kind: 'waiting', say: 'The choice keeps getting put off.', ask: 'If somebody else had to choose for you, which answer would annoy you?' },
          { kind: 'holding', say: 'Comparing it with the one that got away.', ask: 'What was wrong with that one, too?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Say it to the person it’s about.',
          waiting: 'Decide what you want most out of this, and do that part first.',
          toomuch: 'Keep the part you care about most, and let something else go.',
          unsure: 'Talk it through with the person who knows you best.',
          holding: 'Choose what you want now, even if you used to want something else.',
          tired: 'Spend some time with someone who’s easy to be around.',
          grip: 'Do one part of it the way somebody else likes it.',
        },
        reversed: {
          unsaid: 'Have the awkward conversation. Keep it short.',
          waiting: 'Say what you don’t want. It makes the next step easier to see.',
          toomuch: 'Stop trying to please two people at once.',
          unsure: 'Ask the people involved what they want. The old answer may be out of date.',
          holding: 'Ask yourself if you’d choose it again today.',
          tired: 'Take a night off from being good company.',
          grip: 'Let somebody disagree with you, and leave it there.',
        },
      },
    },
    { // 7
      name: 'The Chariot',
      here: {
        upright: [
          { stage: 'going', say: 'This is moving, and in the right direction.' },
          { stage: 'going', say: 'This has a clear goal and some speed behind it.' },
        ],
        reversed: [
          { stage: 'stuck', say: 'A lot of effort is going into this, and it isn’t getting far.' },
          { stage: 'stuck', say: 'This has stalled.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'toomuch', say: 'It’s going so fast that things are getting missed.', ask: 'What would you notice at half the speed?' },
          { kind: 'grip', say: 'It’s turned into a competition.', ask: 'Would it matter if nobody was keeping score?' },
        ],
        reversed: [
          { kind: 'toomuch', say: 'It’s being pulled in two directions.', ask: 'Which direction would you pick if you had to pick today?' },
          { kind: 'waiting', say: 'Waiting until everybody agrees.', ask: 'Who actually needs to agree?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Bring it up today and get it over with.',
          waiting: 'Do the hard part before lunch tomorrow.',
          toomuch: 'Choose one goal and finish it before starting on the next.',
          unsure: 'Go and find out for yourself.',
          holding: 'Keep moving, and don’t go back for it.',
          tired: 'Do the next part only, then stop for the day.',
          grip: 'Stop racing and finish at your own speed.',
        },
        reversed: {
          unsaid: 'Slow down and ask how they are first. Then bring it up.',
          waiting: 'Choose a direction, even if it’s only for this week.',
          toomuch: 'Stop for a day before doing any more.',
          unsure: 'Stop and ask for directions before going further.',
          holding: 'Wait a week before you go back to it.',
          tired: 'Take the slow way. You’ll still get there.',
          grip: 'Stop pushing for a week and see what happens.',
        },
      },
    },
    { // 8
      name: 'Strength',
      here: {
        upright: [
          { stage: 'going', say: 'This is going okay because somebody’s being patient with it.' },
          { stage: 'hard', say: 'This is difficult, and so far it’s being handled well.' },
        ],
        reversed: [
          { stage: 'hard', say: 'This has gotten tiring.' },
          { stage: 'hard', say: 'This is the kind of thing that knocks your confidence a bit.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsaid', say: 'Being nice about it is hiding how serious it is.', ask: 'Who needs to know how serious it is?' },
          { kind: 'tired', say: 'The person who seems fine isn’t getting any help.', ask: 'What would you ask for if it was easy to ask?' },
        ],
        reversed: [
          { kind: 'tired', say: 'There’s not much energy left for it.', ask: 'What would a proper rest look like?' },
          { kind: 'grip', say: 'Trying to force it.', ask: 'What would happen if you stopped pushing?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Say it calmly, and stay calm while they react.',
          waiting: 'Be patient with yourself and start anyway.',
          toomuch: 'Say no, nicely, to the next thing that comes up.',
          unsure: 'Stay calm, and don’t react until you know more.',
          holding: 'Say goodbye to it nicely, and mean it.',
          tired: 'Be as kind to yourself as you’d be to a friend.',
          grip: 'Loosen your grip a little. Being gentle will get you further.',
        },
        reversed: {
          unsaid: 'Admit that it’s hard to talk about. People are usually nice about it.',
          waiting: 'Rest tonight and start with something easy tomorrow.',
          toomuch: 'Do less of it this week, and don’t apologize.',
          unsure: 'Get some sleep before deciding what it means.',
          holding: 'Let it be sad for a few days, if it’s sad.',
          tired: 'Rest first. It’ll still be there after a nap.',
          grip: 'Stop fighting it for a few days.',
        },
      },
    },
    { // 9
      name: 'The Hermit',
      here: {
        upright: [
          { stage: 'stuck', say: 'This is at the thinking stage. It’s quiet, and that’s fine for now.' },
          { stage: 'stuck', say: 'This is on hold while somebody thinks it over.' },
        ],
        reversed: [
          { stage: 'hard', say: 'This is a lot for one person to carry.' },
          { stage: 'hard', say: 'This has gotten a little lonely.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'Thinking about it has started to replace doing it.', ask: 'What would ten minutes of doing it look like?' },
          { kind: 'unsaid', say: 'The decision’s been made, and nobody’s been told.', ask: 'Who should hear it first?' },
        ],
        reversed: [
          { kind: 'tired', say: 'Doing it alone makes it heavier.', ask: 'Who would say yes if you asked them along?' },
          { kind: 'unsaid', say: 'It’s been quiet for so long that getting in touch feels awkward.', ask: 'Who’d be glad to hear from you?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Write down what you want to say first, then say it.',
          waiting: 'Take one evening to think it over, then decide that night.',
          toomuch: 'Step back for a day and look at the whole thing.',
          unsure: 'Look into it yourself, one question at a time.',
          holding: 'Get some distance from it. A weekend would help.',
          tired: 'Take a night to yourself, and tell people so they don’t worry.',
          grip: 'Go for a long walk before the next round of it.',
        },
        reversed: {
          unsaid: 'Get in touch with one person. A short message is enough.',
          waiting: 'Ask someone to do the first part with you.',
          toomuch: 'Let someone help you sort through it.',
          unsure: 'Tell a friend what’s worrying you and hear what they think.',
          holding: 'Talk to someone who isn’t involved.',
          tired: 'Make a plan to see someone this week.',
          grip: 'Ask somebody else how it looks from where they are.',
        },
      },
    },
    { // 10
      name: 'Wheel of Fortune',
      here: {
        upright: [
          { stage: 'going', say: 'This is about to change, and probably for the better.' },
          { stage: 'going', say: 'This has some luck on its side at the moment.' },
        ],
        reversed: [
          { stage: 'hard', say: 'This has had some bad luck.' },
          { stage: 'stuck', say: 'This keeps going around in the same circle.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'Counting on luck to sort it out.', ask: 'What would you do if your luck stayed exactly the same?' },
          { kind: 'waiting', say: 'Waiting for things to settle down first.', ask: 'What could be started while it’s still messy?' },
        ],
        reversed: [
          { kind: 'holding', say: 'Things have changed, and the plan hasn’t.', ask: 'What’s different now from when the plan was made?' },
          { kind: 'unsure', say: 'Checking for news every ten minutes, and there isn’t any.', ask: 'What do you know for sure today?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Bring it up the next time there’s a natural chance.',
          waiting: 'Take the next chance that comes, even if it isn’t the perfect one.',
          toomuch: 'Let one thing go by. There’ll be another.',
          unsure: 'Make a plan that works with either answer.',
          holding: 'Go along with the change for a month and see.',
          tired: 'Say yes to the next nice thing somebody offers.',
          grip: 'Let this one go somebody else’s way.',
        },
        reversed: {
          unsaid: 'Wait for a calm day this week, then say it.',
          waiting: 'Do the part you can control and leave the rest.',
          toomuch: 'Get one small thing done, then stop.',
          unsure: 'Leave it until there’s real news.',
          holding: 'Put it down to bad timing and leave it there.',
          tired: 'Keep this week simple. Do the dishes and get some sleep.',
          grip: 'Call it bad luck and leave it there.',
        },
      },
    },
    { // 11
      name: 'Justice',
      here: {
        upright: [
          { stage: 'shared', say: 'This needs to be settled fairly, and it can be.' },
          { stage: 'ending', say: 'This is close to being decided.' },
        ],
        reversed: [
          { stage: 'hard', say: 'Something about this isn’t fair.' },
          { stage: 'shared', say: 'There are two sides to this, and only one is being heard.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'grip', say: 'Keeping score.', ask: 'What would you do if the score was even?' },
          { kind: 'grip', say: 'Wanting to be right about it.', ask: 'Would you rather be right or be done with it?' },
        ],
        reversed: [
          { kind: 'unsure', say: 'Part of the story is missing.', ask: 'Which part of the story is missing, and who has it?' },
          { kind: 'unsaid', say: 'Nobody wants to admit their half of it.', ask: 'Which half is yours?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Give them the facts, and your part in it too.',
          waiting: 'Write down the reasons for and against, then decide.',
          toomuch: 'Work out what each thing costs in hours, and cut the worst one.',
          unsure: 'Get the facts in one place before deciding anything.',
          holding: 'Count up what it really gives back, and go by that.',
          tired: 'Share the work out fairly.',
          grip: 'Call it even.',
        },
        reversed: {
          unsaid: 'Say your side of it, and leave room for theirs.',
          waiting: 'It may never feel completely certain. Choose anyway.',
          toomuch: 'Give back something you shouldn’t have agreed to.',
          unsure: 'Ask to hear the other side of it.',
          holding: 'Give back anything that isn’t yours to keep.',
          tired: 'Stop taking the blame for all of it.',
          grip: 'Say sorry for your part, if there is one, and move on.',
        },
      },
    },
    { // 12
      name: 'The Hanged Man',
      here: {
        upright: [
          { stage: 'stuck', say: 'This is on pause. Nothing’s wrong, it just isn’t moving.' },
          { stage: 'stuck', say: 'This is waiting on something.' },
        ],
        reversed: [
          { stage: 'stuck', say: 'This has been on hold for too long.' },
          { stage: 'hard', say: 'This asks for a lot, and not much comes back.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsaid', say: 'Staying quiet is being taken for a yes.', ask: 'What would you say if it wasn’t rude?' },
          { kind: 'waiting', say: 'There’s no end date on the waiting.', ask: 'How long would you tell a friend to wait?' },
        ],
        reversed: [
          { kind: 'waiting', say: 'Looking for a sign.', ask: 'What would count as a sign?' },
          { kind: 'tired', say: 'Giving up a lot for it, without anyone asking for that.', ask: 'Did anybody ask for all of that?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Think about how it looks to them, then tell them how it looks to you.',
          waiting: 'Set an end date for the waiting.',
          toomuch: 'Do nothing extra for one day, on purpose.',
          unsure: 'Leave it alone for a few days, then look again.',
          holding: 'Leave it where it is for a week and do something else.',
          tired: 'Take a real day off.',
          grip: 'Look at it from the other side for a change.',
        },
        reversed: {
          unsaid: 'Stop hinting. Say it directly.',
          waiting: 'Stop waiting on it. Make a move by Friday.',
          toomuch: 'Give up one thing that isn’t giving anything back.',
          unsure: 'Ask for a straight answer.',
          holding: 'Change your mind, if you want to. It’s allowed.',
          tired: 'Stop doing the part nobody asked for.',
          grip: 'Give in on one small thing.',
        },
      },
    },
    { // 13
      name: 'Death',
      here: {
        upright: [
          { stage: 'ending', say: 'This is coming to an end.' },
          { stage: 'ending', say: 'One part of this is over, and the next part hasn’t started.' },
        ],
        reversed: [
          { stage: 'ending', say: 'This is over, or nearly, and it’s dragging on.' },
          { stage: 'ending', say: 'This is taking a long time to end.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'holding', say: 'Saying goodbye to it over and over.', ask: 'What are you going to miss about it?' },
          { kind: 'unsaid', say: 'If everyone acts fine about it, nobody knows it hurts.', ask: 'Who would want to know if it hurt?' },
        ],
        reversed: [
          { kind: 'holding', say: 'It’s hard to let go of the old version.', ask: 'What would there be room for if it were gone?' },
          { kind: 'holding', say: 'Fixing it one more time.', ask: 'What did the last few fixes cost?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Say it once, clearly, and don’t take it back.',
          waiting: 'Give up one of the options, so there’s less to decide.',
          toomuch: 'End one thing completely this week.',
          unsure: 'Throw out the guesses and start again from the facts.',
          holding: 'Let it end. Give back what needs giving back.',
          tired: 'Let one job go for good.',
          grip: 'Say “that’s enough,” and stop there.',
        },
        reversed: {
          unsaid: 'Say the hard part first. The rest is easier.',
          waiting: 'Put one old thing away, then begin.',
          toomuch: 'Cut back a little at a time.',
          unsure: 'Look at what’s changed, and go by that.',
          holding: 'Let go of one small piece of it.',
          tired: 'Let yourself be sad about it for a bit, if you are.',
          grip: 'Let go of one small piece of it.',
        },
      },
    },
    { // 14
      name: 'Temperance',
      here: {
        upright: [
          { stage: 'going', say: 'This is in good balance, or close to it.' },
          { stage: 'going', say: 'This is coming along slowly, and slowly is working.' },
        ],
        reversed: [
          { stage: 'hard', say: 'This is out of balance. It’s taking up too much room.' },
          { stage: 'hard', say: 'This and something else want the same hours.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'toomuch', say: 'Changing five things at a time, so nobody can tell what’s working.', ask: 'Which change helped the most?' },
          { kind: 'unsaid', say: 'Keeping everybody happy leaves one person’s opinion out.', ask: 'What would you want, if nobody minded?' },
        ],
        reversed: [
          { kind: 'toomuch', say: 'It’s all or nothing. There’s no normal amount.', ask: 'What would half as much look like?' },
          { kind: 'toomuch', say: 'There’s too much of it on one day.', ask: 'Which part could wait until next week?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Pick a calm moment, and say it in a normal voice.',
          waiting: 'Do a little today and a little tomorrow.',
          toomuch: 'Cut it in half.',
          unsure: 'Look for the answer somewhere in the middle.',
          holding: 'Keep some of the old way and try some of the new.',
          tired: 'Swap one hour of work for one hour of rest.',
          grip: 'Meet in the middle.',
        },
        reversed: {
          unsaid: 'Say some of it now and the rest another day.',
          waiting: 'Do the smallest possible version of it.',
          toomuch: 'Take one day off from it completely.',
          unsure: 'Stop reading about it for a day.',
          holding: 'Cut back on it for a week and see how that feels.',
          tired: 'Drink some water, eat a vegetable, and go to bed.',
          grip: 'Ease off for a week and see how that feels.',
        },
      },
    },
    { // 15
      name: 'The Devil',
      here: {
        upright: [
          { stage: 'stuck', say: 'This has turned into a habit.' },
          { stage: 'hard', say: 'This is hard to walk away from, even when it isn’t much fun.' },
        ],
        reversed: [
          { stage: 'ending', say: 'This is losing its grip.' },
          { stage: 'ending', say: 'The worst of this is nearly over.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'holding', say: 'It’s a habit, and stopping would mean explaining it to people.', ask: 'When did it stop being fun?' },
          { kind: 'toomuch', say: '“Just this once” keeps happening.', ask: 'How many times was it this month?' },
        ],
        reversed: [
          { kind: 'holding', say: 'Going back for one last look.', ask: 'What would you hope to find there?' },
          { kind: 'unsaid', say: 'Once everybody’s been told it’s fine, it’s hard to say when it isn’t.', ask: 'Who could you tell on a bad day?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Name the thing nobody wants to name.',
          waiting: 'Look at what the waiting costs. Put a number on it.',
          toomuch: 'Find the part that’s only there out of habit, and stop doing it.',
          unsure: 'Check who gains from it before you believe it.',
          holding: 'Go one day without it and see how that feels.',
          tired: 'Stop doing one thing that wears you out.',
          grip: 'Work out what winning this would cost.',
        },
        reversed: {
          unsaid: 'Tell one person, so it isn’t a secret anymore.',
          waiting: 'Get rid of whatever makes it easy to put off.',
          toomuch: 'Say no to it once. The second time is easier.',
          unsure: 'Don’t believe the scary version until you’ve checked it.',
          holding: 'Get rid of whatever makes it easy to go back.',
          tired: 'Swap one bad habit for an early night.',
          grip: 'Take one evening off from it.',
        },
      },
    },
    { // 16
      name: 'The Tower',
      here: {
        upright: [
          { stage: 'hard', say: 'Something about this has broken, or just came out.' },
          { stage: 'ending', say: 'The old plan for this isn’t going to work anymore.' },
        ],
        reversed: [
          { stage: 'hard', say: 'This is shaky, and people can tell.' },
          { stage: 'hard', say: 'There’s a problem with this that hasn’t blown up yet.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsure', say: 'It’s too early to tell how bad it is.', ask: 'What’s still standing?' },
          { kind: 'grip', say: 'Looking for somebody to blame.', ask: 'Would knowing whose fault it was change what happens next?' },
        ],
        reversed: [
          { kind: 'unsaid', say: 'Everybody’s noticed, and nobody’s mentioned it.', ask: 'Who else has noticed?' },
          { kind: 'tired', say: 'One person’s holding the whole thing up.', ask: 'What would happen if they took a day off?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Get it out in the open, even if it’s messy.',
          waiting: 'Do it now, before something forces you to.',
          toomuch: 'Cancel something big.',
          unsure: 'Go straight to the question you’d rather not ask.',
          holding: 'If it’s going to fall apart, let it.',
          tired: 'Put it all down for now, and deal with it later.',
          grip: 'Let it fall over once. It may be easier to fix from there.',
        },
        reversed: {
          unsaid: 'Bring it up now, while it’s still small.',
          waiting: 'Do the most urgent bit first and leave the rest.',
          toomuch: 'Take something off the pile before it falls over.',
          unsure: 'Get someone to look at it with you.',
          holding: 'Change one thing now, before you have to change everything.',
          tired: 'Ask for help before it gets worse.',
          grip: 'Loosen one thing now, before something breaks.',
        },
      },
    },
    { // 17
      name: 'The Star',
      here: {
        upright: [
          { stage: 'going', say: 'This is getting better after a hard time.' },
          { stage: 'going', say: 'There’s good reason to be hopeful about this.' },
        ],
        reversed: [
          { stage: 'hard', say: 'It’s hard to feel hopeful about this at the moment.' },
          { stage: 'stuck', say: 'This has lost some of its shine.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'There’s a lot of wishing, and no first step.', ask: 'What could happen by Tuesday?' },
          { kind: 'holding', say: 'Wanting it to go back to exactly how it was.', ask: 'Which part of it would you really want back?' },
        ],
        reversed: [
          { kind: 'tired', say: 'It’s hard to believe it’ll work.', ask: 'When did it last go right?' },
          { kind: 'tired', say: 'The good parts are getting brushed off.', ask: 'What’s one thing that went well this month?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Say what you’re hoping for. Use the real words.',
          waiting: 'Write down what you want from it, then do one thing toward it.',
          toomuch: 'Keep the part that makes you feel hopeful.',
          unsure: 'Assume it might be fine until you hear otherwise.',
          holding: 'Make one plan you can look forward to.',
          tired: 'Go outside tonight for a few minutes, and take it easy.',
          grip: 'Go back to what you wanted in the first place.',
        },
        reversed: {
          unsaid: 'Start with one small, honest sentence.',
          waiting: 'Think of one time something like this worked, and start the same way.',
          toomuch: 'Do one small thing well and leave the rest.',
          unsure: 'Look for one sign that it’s okay, and write it down.',
          holding: 'Keep one good thing from before, and let the rest go.',
          tired: 'Make a short list of what’s gone right, and put it on the fridge.',
          grip: 'Leave it as it is tonight. It’s good enough for now.',
        },
      },
    },
    { // 18
      name: 'The Moon',
      here: {
        upright: [
          { stage: 'stuck', say: 'It’s hard to see this clearly yet.' },
          { stage: 'stuck', say: 'Half of this is facts and half of it is guessing.' },
        ],
        reversed: [
          { stage: 'going', say: 'This is starting to make sense.' },
          { stage: 'ending', say: 'The confusing part of this is almost over.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsure', say: 'There are gaps in the story, and worry is filling them in.', ask: 'Which parts do you know, and which are you guessing?' },
          { kind: 'unsure', say: 'Everything about it seems worse at night.', ask: 'What does it look like at lunchtime?' },
        ],
        reversed: [
          { kind: 'unsure', say: 'What happened is getting mixed up with what might have happened.', ask: 'What actually happened, in one sentence?' },
          { kind: 'unsure', say: 'The answer’s already in, and it keeps getting checked again.', ask: 'What would make you believe it?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Ask the plain question, or give the plain answer.',
          waiting: 'Begin even though you can’t see the whole way.',
          toomuch: 'Sleep on it before you agree to anything else.',
          unsure: 'Don’t decide tonight. Look at it again in the morning.',
          holding: 'Work out what you’d be afraid of losing. It may be only one thing.',
          tired: 'Go to bed. It’ll look different tomorrow.',
          grip: 'Sleep on it before you correct anybody.',
        },
        reversed: {
          unsaid: 'Say the part that worries you out loud.',
          waiting: 'Check the part that scares you most. It may be smaller than it looks.',
          toomuch: 'Check what really has to be done this week. The list is probably shorter.',
          unsure: 'Go and look. It’s probably less scary than it sounds.',
          holding: 'Ask yourself if the reason still makes sense.',
          tired: 'Say what’s bothering you, even if it sounds silly.',
          grip: 'Ask yourself what would really happen if you let go.',
        },
      },
    },
    { // 19
      name: 'The Sun',
      here: {
        upright: [
          { stage: 'going', say: 'This is good. It really is going well.' },
          { stage: 'going', say: 'There’s a lot to enjoy about this.' },
        ],
        reversed: [
          { stage: 'going', say: 'This is going better than it feels.' },
          { stage: 'going', say: 'This is fine, just a little flat.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsaid', say: 'Something small is wrong, and nobody wants to spoil the mood.', ask: 'What’s the small thing?' },
          { kind: 'toomuch', say: 'There’s so much going on that nobody’s checking the details.', ask: 'Which detail would you check first?' },
        ],
        reversed: [
          { kind: 'unsure', say: 'Looking for the catch.', ask: 'What if there isn’t one?' },
          { kind: 'unsaid', say: 'There’s good news, and nobody’s been told.', ask: 'Who would be happy to hear it?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Say it out in the open, and be kind about it.',
          waiting: 'Start with the part that’s fun.',
          toomuch: 'Keep the part you enjoy and drop one you don’t.',
          unsure: 'Ask, and believe the answer.',
          holding: 'Go and do something fun, and leave it behind for the day.',
          tired: 'Spend an afternoon outside with someone you like.',
          grip: 'Go and have some fun, and leave it alone for the day.',
        },
        reversed: {
          unsaid: 'Start with something nice, then say the rest.',
          waiting: 'Do it badly and have some fun with it.',
          toomuch: 'Take a long lunch and don’t bring any of it with you.',
          unsure: 'Look at what’s going right before you look for problems.',
          holding: 'Enjoy what’s good about it now.',
          tired: 'Do one thing today only because you like it.',
          grip: 'Tell somebody they did a good job.',
        },
      },
    },
    { // 20
      name: 'Judgement',
      here: {
        upright: [
          { stage: 'ending', say: 'This has reached the point where it needs an answer.' },
          { stage: 'new', say: 'There’s a second chance in this.' },
        ],
        reversed: [
          { stage: 'hard', say: 'An old mistake is still hanging over this.' },
          { stage: 'stuck', say: 'This keeps getting replayed.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'The reminder’s come more than once, and it keeps getting snoozed.', ask: 'What would it take to answer it today?' },
          { kind: 'holding', say: 'Going back over what’s already happened.', ask: 'What would you tell a friend who’d done the same thing?' },
        ],
        reversed: [
          { kind: 'tired', say: 'Somebody’s being much too hard on themselves about it.', ask: 'What would a kinder person say?' },
          { kind: 'waiting', say: 'Pretending not to hear about it.', ask: 'What happens if it goes unanswered for another month?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Call, and don’t rehearse it.',
          waiting: 'Give an answer today, even a short one.',
          toomuch: 'Work out what you’d regret not doing, and do that first.',
          unsure: 'Make the call that would settle it.',
          holding: 'Forgive what you can and leave it there.',
          tired: 'Take the break, and don’t feel guilty about it.',
          grip: 'Forgive what you can and leave it there.',
        },
        reversed: {
          unsaid: 'Say sorry first, if that’s part of it.',
          waiting: 'Stop going over it and do the first part.',
          toomuch: 'Stop saying yes out of guilt.',
          unsure: 'Go with the last clear answer you got.',
          holding: 'Stop going back over it. Nothing new has turned up.',
          tired: 'Talk to yourself like you’d talk to a kid who tried.',
          grip: 'Close the case.',
        },
      },
    },
    { // 21
      name: 'The World',
      here: {
        upright: [
          { stage: 'ending', say: 'This is finished, or very close.' },
          { stage: 'ending', say: 'This has come a long way, and it’s nearly done.' },
        ],
        reversed: [
          { stage: 'ending', say: 'This is almost done, except for one last piece.' },
          { stage: 'stuck', say: 'This is ninety percent done, and it’s staying at ninety.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsure', say: 'Nobody knows what comes after this.', ask: 'What do you want to be doing the week after this ends?' },
          { kind: 'toomuch', say: 'It went well before, so people keep asking for more.', ask: 'What would you say no to, if you could?' },
        ],
        reversed: [
          { kind: 'waiting', say: 'If it’s never finished, nobody can judge it.', ask: 'Who would you show it to first?' },
          { kind: 'toomuch', say: 'There’s always one more part to add.', ask: 'What was on the original list?' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Tell everyone at once, so it’s done.',
          waiting: 'Decide what finished looks like, then do the first piece.',
          toomuch: 'Finish one thing completely before starting another.',
          unsure: 'Look at the whole thing, from the start until now. The answer may be in there.',
          holding: 'Mark the end of it somehow, then move on.',
          tired: 'Celebrate what’s done, and rest before the next thing.',
          grip: 'Say it’s done, and celebrate with whoever helped.',
        },
        reversed: {
          unsaid: 'Say the last thing that still needs saying.',
          waiting: 'Do the smallest thing left on the list.',
          toomuch: 'Stop adding to it. Finish what’s there.',
          unsure: 'Settle the one loose end that bothers you most.',
          holding: 'Call it finished, even if it isn’t perfect.',
          tired: 'Leave the last bit for tomorrow.',
          grip: 'Call it finished, even if it isn’t perfect.',
        },
      },
    },
  ],
  // What the first two cards add up to: the stage, then the trouble.
  together: {
    new: {
      unsaid: [
        'It’s early, so this is the easiest time to say something. It gets harder once plans are made.',
        'A small talk now would save a long one later.',
      ],
      waiting: [
        'It hasn’t really begun, and waiting won’t make it easier to begin.',
        'Nothing’s lost yet. This only needs a first step, and the first step can be a bad one.',
      ],
      toomuch: [
        'It’s early, and there’s already a lot going on. Starts go better when they’re small.',
        'There’s time to do this properly. Nothing at this stage needs to be rushed.',
      ],
      unsure: [
        'It’s normal not to know much at the start. A few facts would make it a lot less scary.',
        'There isn’t much to go on yet, so any big worry about it is still a guess.',
      ],
      holding: [
        'There isn’t much room for something new while the old way is still taking it up.',
        'This can’t start properly until something older gets put down.',
      ],
      tired: [
        'It’s hard to start something on no energy. That says more about the week than about the idea.',
        'There’s nothing wrong with the idea. Whoever’s starting it needs some help or some sleep.',
      ],
      grip: [
        'It’s early, so nothing has to be right yet.',
        'There’s plenty of room at this stage for somebody else’s way of doing it.',
      ],
    },
    going: {
      unsaid: [
        'Most of this is working, so it can handle an honest talk.',
        'This is going well enough that saying something won’t break it.',
      ],
      waiting: [
        'Most of this is already working. What’s left is to stop waiting and use it.',
        'Things are in good shape, so this is about as easy as it’s going to get.',
      ],
      toomuch: [
        'This is going well, and that makes it easy to overdo it.',
        'It’s working, and it’ll keep working better with a little less piled on.',
      ],
      unsure: [
        'What can be seen of this looks good. The worry is about the part that can’t be seen yet.',
        'Nothing here has gone wrong so far. It’s still worth getting the facts.',
      ],
      holding: [
        'This is going well as it is now. It doesn’t have to match how it used to be.',
        'What’s working now needs more attention than what came before.',
      ],
      tired: [
        'This is going well, but it’s costing somebody a lot to keep it that way.',
        'There’s nothing much wrong with this. The person behind it needs some looking after.',
      ],
      grip: [
        'It’s going well already. Holding on tighter won’t make it go better.',
        'This is strong enough to take a little loosening.',
      ],
    },
    hard: {
      unsaid: [
        'This is hard, and it’s harder because people don’t have the whole picture.',
        'Part of what makes this heavy is that nobody’s talking about it.',
      ],
      waiting: [
        'This is already uncomfortable, and waiting stretches that out.',
        'It’s hard either way. Putting it off just makes it hard for longer.',
      ],
      toomuch: [
        'This is hard enough without everything else piled on top.',
        'Some of this would feel easier if there were simply less of it.',
      ],
      unsure: [
        'This is hard, and not knowing makes it feel even worse.',
        'Some of this is a real problem and some of it is guessing. Only the first part needs fixing.',
      ],
      holding: [
        'Something here isn’t working, and it’s being kept the same anyway.',
        'This is hard, and carrying the old version along makes it heavier.',
      ],
      tired: [
        'This is hard, and there isn’t much energy left to deal with it. Look after the energy first.',
        'It’s hard to fix anything while worn out. That’s the first thing to take care of.',
      ],
      grip: [
        'This is hard, and holding on so tightly is part of the strain.',
        'This is hard enough without having to win it too.',
      ],
    },
    stuck: {
      unsaid: [
        'This isn’t moving, and a conversation is probably what it’s waiting for.',
        'It’s quiet because something hasn’t been said.',
      ],
      waiting: [
        'This isn’t moving, and nobody’s going to come along and move it.',
        'It’s stuck mostly because one thing is waiting for another.',
      ],
      toomuch: [
        'This isn’t moving because it’s too big to move in one go.',
        'There’s plenty of effort here. It’s spread over too many things.',
      ],
      unsure: [
        'This can’t move until there’s something solid to go on.',
        'It’s hard to take a step without knowing what’s true. One good fact would help.',
      ],
      holding: [
        'This isn’t moving because something old is still attached to it.',
        'It’s hard to move this forward while still looking back at it.',
      ],
      tired: [
        'This has slowed down because the energy ran out, and that can be fixed.',
        'It’s hard to get something moving while worn out, and harder alone.',
      ],
      grip: [
        'It’s stuck, and pushing harder is part of why.',
        'This won’t move while everyone’s holding their ground.',
      ],
    },
    ending: {
      unsaid: [
        'This is wrapping up, and something still needs to be said before it does.',
        'It’ll be easier to finish this once everyone knows where things stand.',
      ],
      waiting: [
        'The end of this is close, and putting it off is what’s keeping it open.',
        'This is ready to be finished. It just needs somebody to finish it.',
      ],
      toomuch: [
        'The end is close, so it’s a bad time to add to this.',
        'There isn’t much left to do here, as long as nothing new gets piled on.',
      ],
      unsure: [
        'This is ending, and it’s hard not knowing what comes next. That can be worked out one piece at a time.',
        'The end is in sight. It’s everything after it that’s still a guess.',
      ],
      holding: [
        'This is ready to end, and something’s still hanging on to it.',
        'It’s ending either way. Holding on only makes it take longer.',
      ],
      tired: [
        'It’s normal to be worn out near the end of something.',
        'There’s only a little left to do, and only a little energy to do it with. That’s enough, with some help.',
      ],
      grip: [
        'It’s nearly over, so there isn’t much left to win.',
        'This can end sooner if somebody eases off.',
      ],
    },
    shared: {
      unsaid: [
        'There are other people in this, and they can’t help with something they haven’t heard.',
        'This involves other people, so it won’t get sorted out in one person’s head.',
      ],
      waiting: [
        'Other people are part of this, so when one person waits, everybody waits.',
        'Somebody has to go first, and it may as well be you.',
      ],
      toomuch: [
        'There are other people in this, and there’s too much going on for any of them to keep up.',
        'This would go better if everyone involved did a little less of it.',
      ],
      unsure: [
        'Other people are in this, so some of the missing answers are probably with them.',
        'Everyone in this has a piece of the story. Nobody has all of it.',
      ],
      holding: [
        'The other people in this may have moved on already. It’s worth checking.',
        'More than one person has to let the old way go, and somebody can go first.',
      ],
      tired: [
        'There are other people in this, so it doesn’t all have to land on one of them.',
        'Help is closer than it seems here. Somebody just has to ask for it.',
      ],
      grip: [
        'There’s more than one person in this, so it can’t go exactly one person’s way.',
        'Somebody will have to give a little here, and it’s easier to go first.',
      ],
    },
  },
  // What the advice would do about that trouble, by which way up the third card is.
  then: {
    unsaid: {
      upright: [
        'It’ll probably be a short talk, and things will be clearer afterward.',
        'Once people know, they can do something about it.',
        'It may be awkward for a minute, and then it’s done.',
      ],
      reversed: [
        'It doesn’t all have to come out at once. One person knowing is a good start.',
        'Keep it small and see how it goes. The rest can come later.',
        'The card’s reversed, so go gently. A little honesty is plenty for this week.',
      ],
    },
    waiting: {
      upright: [
        'Once it’s started, it’ll be easier to see what comes next.',
        'It’s easier to fix something that’s started than something that hasn’t.',
        'Do it this week, before there’s another reason to wait.',
      ],
      reversed: [
        'It only has to be a small step. Small ones count.',
        'There’s no need to settle the whole thing today. Just get it moving.',
        'The card’s reversed, so going slowly is fine, as long as something happens.',
      ],
    },
    toomuch: {
      upright: [
        'With less going on, it’ll be easier to see what matters.',
        'The rest will still be there next week, if it’s still needed.',
        'It may feel like falling behind for a day or two. Then it gets easier.',
      ],
      reversed: [
        'Even a little less would help.',
        'There’s no need to drop everything. One thing is enough for now.',
        'The card’s reversed, so ease off a bit at a time.',
      ],
    },
    unsure: {
      upright: [
        'After that, either there’s a real problem to fix or there isn’t one.',
        'It’s easier to decide with one fact than with ten guesses.',
        'Whatever the answer is, it’ll be easier to deal with than the guessing.',
      ],
      reversed: [
        'It’s fine if the answer takes a few days.',
        'It doesn’t all have to be clear right away. One piece will do for now.',
        'The card’s reversed, so don’t push for the whole answer yet.',
      ],
    },
    holding: {
      upright: [
        'That leaves more room for whatever comes next.',
        'It might feel wrong for a few days. That usually passes.',
        'If it turns out to matter, it can be picked up again.',
      ],
      reversed: [
        'It can be a small change. It doesn’t all have to go in one day.',
        'Think of it as a trial. Nothing about it is permanent.',
        'The card’s reversed, so loosen things slowly.',
      ],
    },
    tired: {
      upright: [
        'The problem will look smaller after some rest and some help.',
        'Everything else gets easier to fix after that.',
        'It’s a good use of a day, even if nothing else gets done.',
      ],
      reversed: [
        'Start small. Even one easy evening would help.',
        'There’s no need to feel better right away.',
        'The card’s reversed, so don’t expect too much of yourself this week.',
      ],
    },
    grip: {
      upright: [
        'It may feel like losing for a minute. It’ll be easier after that.',
        'Things usually hold together better than expected.',
        'That leaves some energy for the parts that matter.',
      ],
      reversed: [
        'It only has to be one small thing.',
        'Nobody else has to know it was hard.',
        'The card’s reversed, so loosen up a little at a time.',
      ],
    },
  },
  // Only if the visitor says what's on their mind: that trouble, in that part of life.
  minds: {
    work: {
      label: 'work or school',
      lead: 'About work.',
      lines: {
        unsaid: [
          'Pick one person there and tell them this week. An email’s fine.',
          'The person who could help may not know yet. A two-line message would do it.',
          'Talk to one person before the next meeting or class. It’ll be less of a surprise.',
        ],
        waiting: [
          'Put half an hour on the calendar tomorrow and use it for this.',
          'Send the rough version. People can’t respond to something they haven’t seen.',
          'Do it first thing, before opening your email.',
        ],
        toomuch: [
          'Ask which part is due first. Everything else can wait.',
          'Say no to one new thing. “I can’t get to it this month” is fine.',
          'Close everything except the one thing that’s due.',
        ],
        unsure: [
          'Ask the person who’d know. It might take them one minute to answer.',
          'Get it in writing, so nobody has to guess later.',
          'Make a list of what’s been confirmed and work from that.',
        ],
        holding: [
          'Drop one step that doesn’t help, even if it’s always been there.',
          'Ask what you’d do if you were starting the job or the class today.',
          'Clear out the old files. It makes the new part easier to see.',
        ],
        tired: [
          'Stop on time tomorrow, even if it isn’t finished.',
          'Ask for help with one part of it. Most people say yes.',
          'Take the email off your phone for the weekend.',
        ],
        grip: [
          'Hand one piece to somebody else and don’t check on it.',
          'Let one small thing go this week, even if you were right about it.',
          'Ask a coworker or classmate how they’d do it, and try that.',
        ],
      },
    },
    somebody: {
      label: 'somebody',
      lead: 'About them.',
      lines: {
        unsaid: [
          'Tell them in person if you can, somewhere you can both sit down.',
          'They may have noticed already. It could be a relief to them too.',
          'If it’s hard to begin, try “Can I tell you something?”',
        ],
        waiting: [
          'Suggest a day and a place. That’s better than “sometime.”',
          'They might be waiting too. One of you has to text first.',
          'It doesn’t have to be a big talk. Asking about their week is enough to begin.',
        ],
        toomuch: [
          'A quiet evening together would do more than a big plan.',
          'Leave a little space between messages. They’ll write back.',
          'It doesn’t all have to be fixed in one talk. Pick one part.',
        ],
        unsure: [
          'Ask them what they meant. It’s hard to tell from a text.',
          'Only they know how they feel, so ask.',
          'Give them the benefit of the doubt until you hear it from them.',
        ],
        holding: [
          'Leave the old argument out of the next conversation.',
          'People change. Ask what they want now.',
          'Put the old messages away for a while.',
        ],
        tired: [
          'Let them help. Tell them one specific thing they could do.',
          'It’s fine to say you’re tired and stay in together.',
          'If they’re the tired one, bring food.',
        ],
        grip: [
          'If they do it differently, don’t correct it this time.',
          'Ask how they see it, and don’t answer right away.',
          'Let them win one.',
        ],
      },
    },
    choice: {
      label: 'a decision',
      lead: 'About the decision.',
      lines: {
        unsaid: [
          'Say your first choice out loud to someone. Does it sound right?',
          'If this affects somebody else, ask them before you pick.',
          'Tell one person which way you’re leaning. That often settles it.',
        ],
        waiting: [
          'Give yourself until Friday, then go with whichever one is ahead.',
          'Try one of them for a week before deciding for good.',
          'Both might be fine. Pick one and see.',
        ],
        toomuch: [
          'Cross off everything but the top two.',
          'Give it one night before saying yes to anything.',
          'Stop adding options. There are enough already.',
        ],
        unsure: [
          'Work out which fact would change your mind, and get that one first.',
          'Talk to somebody who picked each one and ask how it went.',
          'Look at both again in the daytime, after some food.',
        ],
        holding: [
          'Take the old favorite off the list for a day and see if you miss it.',
          'What’s already been spent is gone. Look at what each one costs from here.',
          'Pick the one that suits this year, even if last year’s answer was different.',
        ],
        tired: [
          'Don’t decide this one tired. Give it until after a good night’s sleep.',
          'Pick the one that leaves you some free evenings.',
          'Leave the decision until the weekend, on purpose, and rest.',
        ],
        grip: [
          'There may not be a perfect one. Pick the one that’s good enough.',
          'Let somebody else pick, and see how you feel about it.',
          'Stop defending your favorite for a day. You may like the other one.',
        ],
      },
    },
    me: {
      label: 'me',
      lead: 'About you.',
      lines: {
        unsaid: [
          'It’s okay to say you’re having a hard time, if you are.',
          'Write it down first if saying it is too much.',
          'Pick the friend who listens more than they talk.',
        ],
        waiting: [
          'Pick something small enough to do today, and do only that.',
          'Choose one evening this week and keep it for this.',
          'The first try doesn’t have to be good. Nobody’s grading it.',
        ],
        toomuch: [
          'Look at this week and cancel one thing.',
          'Leave one evening with nothing in it.',
          'Do one thing at a time today, even if it’s slower.',
        ],
        unsure: [
          'Write down what you know on one side and what you’re guessing on the other.',
          'Save the worrying for daytime. Nothing can be checked at two in the morning.',
          'It’s okay not to know yet. Check back in a week.',
        ],
        holding: [
          'You’re allowed to stop liking something.',
          'Clear out one drawer. It’s good practice.',
          'If it’s an old mistake, go easy on it. It’s been long enough.',
        ],
        tired: [
          'Go to bed an hour early tonight.',
          'Eat a real lunch, sitting down.',
          'Ask somebody to come over and do nothing with you.',
        ],
        grip: [
          'Do something you’re bad at, just for fun.',
          'Leave one thing unfinished on purpose tonight.',
          'Let somebody help you with something small.',
        ],
      },
    },
  },
  // What the page says before any card is turned, going by the clock on the visitor's own computer.
  hints: {
    usual: 'Think of something that’s been on your mind.',
    late: 'It’s late. Think of whatever’s keeping you up.',
    early: 'It’s early. Think of the first thing you thought of today.',
    monday: 'It’s Monday. Think of something, and it can’t be your inbox.',
    sunday: 'Sunday night. Think of whatever’s waiting on Monday.',
    many: 'That’s a few draws today. Same question, or a new one?',
  },
  // Said first when a card lands in the same spot as last time, by spot.
  again: [
    '{card} was the first card last time too, so this may be part of the same thing.',
    '{card} was in the way last time too. It’s probably worth dealing with first.',
    '{card} was the advice last time too. It’s probably worth listening to.',
  ],
};
dispatchEvent(new Event('tarot:lines'));
