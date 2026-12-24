// The words for the tarot draw in tarot.js. Loads only after the card on the counter is found.
//
// Each card has three spots: where you are, what's in the way, what to try. Each spot has lines for
// the card upright and reversed, and the draw takes turns between them. Add as many as you like.
// A line shows up when its card is turned over. Once all three are up, the reading looks at them
// together: one thing to notice (`looks`), a line about two of the cards (`pairs`), something about
// what's on the visitor's mind if they said (`minds`), and a question.
//
// None of it claims to know the visitor. The lines are about the cards, or they ask, or they suggest
// something to do. So nothing that starts "You've been" or "You're".
// They're plain, too. Each one says something a person could use or do today, and the pictures on the
// cards mostly stay out of it, because describing a picture turns into a riddle.
//
// `pairs` holds one line for every two cards that can turn up together, keyed by their numbers with
// the lower one first: '1-8' is the Magician and Strength.
window.tarotLines = {
  cards: [
    { // 0
      name: 'The Fool',
      here: {
        upright: [
          'The start of something new. It’s normal not to know much yet.',
          'A good week to sign up for something. Beginners are allowed to ask anything.',
          'It’s still just an idea. Give it a name and tell one person about it.',
        ],
        reversed: [
          'There’s a start here, and some nerves. Write down the one thing that could really go wrong.',
          'Something new is stuck at the planning stage. Pick the day it begins.',
          'This card can mean rushing in. Check the price and the date before saying yes.',
        ],
      },
      snag: {
        upright: [
          'The boring part is getting skipped. The cost, the dates, who’s driving.',
          'Somebody has a worry about this plan, and they might be right. Hear them out.',
          'It’s easy to say yes to everything new. Check what’s already on the calendar.',
        ],
        reversed: [
          'Waiting to feel ready. Most people start before they do.',
          'The risk might be smaller than it sounds. Put a number on it and see.',
          'Too much reading about it. After the third article they all say the same thing.',
        ],
      },
      try: {
        upright: [
          'Go. Pack light, bring the dog.',
          'Say yes to one thing you’d usually talk yourself out of.',
          'Start before the good notebook arrives.',
        ],
        reversed: [
          'Look before this one. Sleep on it, and ask what it costs if it goes wrong.',
          'Ask one practical question before you leap. The dull ones are best.',
          'Go halfway and have a look. You can still turn around from there.',
        ],
      },
    },
    { // 1
      name: 'The Magician',
      here: {
        upright: [
          'Everything this needs is probably in the house already. Have a look before buying anything.',
          'A good time to make something. An hour is enough for a first version.',
          'There’s skill to use here. Offer to do the part that comes easily.',
        ],
        reversed: [
          'There’s a skill here that isn’t getting used. Give it an hour this week.',
          'A lot of talk and not much to show yet. Make one small thing people can look at.',
          'The supplies are bought and still in the bag. Open one of them tonight.',
        ],
      },
      snag: {
        upright: [
          'Talking about a project can feel like working on it. Do ten minutes before telling anyone else.',
          'There’s always one more tool to buy first. Try it with the cheap one.',
          'Too many projects open at once. Choose the one with a due date.',
        ],
        reversed: [
          'Watch for a shortcut that somebody’s selling. Look up the reviews.',
          'A good explanation can hide the fact that nothing’s started. Ask to see the work.',
          'If it looks easy, nobody offers to help. Say which part is hard.',
        ],
      },
      try: {
        upright: [
          'Pick one tool up and use it today.',
          'Make the rough version today and show it to one person.',
          'Use what’s in the drawer. Don’t go to the store.',
        ],
        reversed: [
          'Put the act down. Tell one person how it’s really going.',
          'Do it without an audience for once. Nobody has to know until it’s done.',
          'Ask somebody how they did it, and let them see that you don’t know.',
        ],
      },
    },
    { // 2
      name: 'The High Priestess',
      here: {
        upright: [
          'There’s probably a gut feeling about this already. Write it down before asking around.',
          'Somebody knows more than they’ve said. Ask them when it’s just the two of you.',
          'Some of the facts aren’t in yet. It’s fine to say “I don’t know” for a few days.',
        ],
        reversed: [
          'The gut says one thing and the list of pros and cons says another. Start with the gut, then check it.',
          'Something private may be about to come out. It’s better to tell it first.',
          'It’s too noisy to think. Try twenty minutes without a phone.',
        ],
      },
      snag: {
        upright: [
          'Everyone’s guessing because nobody’s asked. One question would fix it.',
          'Keeping a secret is tiring. Is there one person who could hear it?',
          'Dropping hints doesn’t work on most people. Say it in a sentence.',
        ],
        reversed: [
          'Too many opinions. Stop asking after two.',
          'The answer’s clear, and it’s not the one anyone wanted. Read it again anyway.',
          'Waiting for complete proof could take all year. Decide how much would be enough.',
        ],
      },
      try: {
        upright: [
          'One day, no polling your friends. See what you think by dinner.',
          'Write it down where nobody will read it. See what comes out.',
          'Don’t answer that message tonight.',
        ],
        reversed: [
          'Say one quiet thing out loud. Start with someone safe.',
          'Go with the first answer, the one from before all the checking.',
          'Tell one person what you actually think. You can whisper.',
        ],
      },
    },
    { // 3
      name: 'The Empress',
      here: {
        upright: [
          'Something’s going well. Work out what’s helping, and keep doing that.',
          'A good card for home and family. Have people over, even if it’s only for soup.',
          'Something’s close to ready. Give it a bit more time and don’t rush the last part.',
        ],
        reversed: [
          'The person who looks after everyone needs looking after too. Who’s cooking for them?',
          'Energy’s low. Cancel what can be cancelled and go to bed early.',
          'Too much stuff, or too many people needing things. Start with one room.',
        ],
      },
      snag: {
        upright: [
          'It’s hard to leave a comfortable couch. Make a plan with someone, so there’s a person waiting.',
          'It could always be a little nicer. Decide what counts as finished.',
          'There’s so much upkeep that nobody gets to enjoy it. Take one evening off from fixing things.',
        ],
        reversed: [
          'Checking on it every hour won’t speed it up. Try once a day.',
          'Help that nobody asked for can feel like criticism. Ask what they need first.',
          '“It’s no trouble” is how one person ends up with all the dishes. Ask for a hand with them.',
        ],
      },
      try: {
        upright: [
          'Feed it and be patient. Cook something, make something, get outside.',
          'Make the place nicer. Clean sheets, real food, a window open.',
          'Make too much and give some away.',
        ],
        reversed: [
          'Let someone take care of you for once. Say yes when they offer.',
          'Put one thing down that belongs to somebody else.',
          'Buy yourself the good fruit. Don’t save it for guests.',
        ],
      },
    },
    { // 4
      name: 'The Emperor',
      here: {
        upright: [
          'Something here is solid. A job, a routine, a person who keeps their word. Build on that.',
          'A good time for a plan with dates in it. One page is plenty.',
          'Somebody has to be in charge of this. Settle who it is.',
        ],
        reversed: [
          'Somebody’s holding on too tight. Hand over one small job and don’t check on it.',
          'Some of these rules are out of date. Find one that could go.',
          'It’s hard to tell who’s in charge. Ask, before two people do the same job.',
        ],
      },
      snag: {
        upright: [
          'Being too formal about it. A phone call would go better than a memo.',
          'Only one person knows how it all works. Get them to write it down.',
          'The plan’s from a while ago and things have changed. Cross out the parts that are old.',
        ],
        reversed: [
          'Nobody’s made a decision, so nothing’s moving. Someone should name a date.',
          'Everyone’s waiting for someone else to begin. Offer to go first.',
          'It can be hard to take help from someone with less experience. Take it anyway.',
        ],
      },
      try: {
        upright: [
          'Set a rule and a date, and say both out loud.',
          'Decide. A fair decision today beats a perfect one next month.',
          'Put it on the calendar with a time next to it. “Soon” isn’t a time.',
        ],
        reversed: [
          'Loosen one rule. See if anything actually falls over.',
          'Ask somebody else what they’d do, then let them do it.',
          'Let somebody else do one thing badly.',
        ],
      },
    },
    { // 5
      name: 'The Hierophant',
      here: {
        upright: [
          'There’s a usual way to do this, and it mostly works. Learn that first.',
          'A good card for a teacher, a class or a family tradition. Which one could help here?',
          'Somebody’s already been through this. Ask what they’d do differently.',
        ],
        reversed: [
          'The usual way doesn’t fit this one. Keep the parts that work and change one thing.',
          'Some advice was good ten years ago. Check whether it still is.',
          'There’s an expectation here from family or school. Do you agree with it?',
        ],
      },
      snag: {
        upright: [
          'Waiting for permission. It’s possible nobody needs to give it.',
          'Following the steps without knowing what they’re for. Ask somebody why step three is there.',
          'The instructions are for a slightly different situation. Use them as a rough guide.',
        ],
        reversed: [
          'Doing it all from scratch takes months. Somebody’s probably shared a template.',
          'One bad teacher can put a person off a whole subject. Try a different one.',
          'It’s awkward to ask someone who’ll say “I told you so.” Ask, and let them say it.',
        ],
      },
      try: {
        upright: [
          'Ask someone who has done it before. Do it their way once.',
          'Go back to the basics. They’re boring, and they work.',
          'Find the person who’s done this forty times and buy them a coffee.',
        ],
        reversed: [
          'Break the small rule that nobody can explain.',
          'Try it your way, and tell the person who taught you.',
          'Skip the step that nobody likes. See if the cake still rises.',
        ],
      },
    },
    { // 6
      name: 'The Lovers',
      here: {
        upright: [
          'A choice that matters, probably with another person in it. Talk to them before deciding.',
          'Two people who can be honest with each other. It’s a good time to bring up the real subject.',
          'This one’s about what matters most. Name the top two things and see if they fit in the same week.',
        ],
        reversed: [
          'Everyone’s being polite and something isn’t getting said. Bring it up over a meal.',
          'One person’s doing most of the work. Split the list and put names on it.',
          'Two people want different things here. Find out exactly what, before anyone compromises.',
        ],
      },
      snag: {
        upright: [
          'Wanting both. Work out what each one would cost in time and money.',
          'Asking six friends which one to pick. They won’t be the ones living with it.',
          'Somebody’s hoping the other person will guess. Just tell them.',
        ],
        reversed: [
          'Putting off the choice is turning into a choice. Set a day for it.',
          'A yes without a date usually turns into a no. Put it on the calendar.',
          'Comparing it with the one that got away. List what was wrong with that one too.',
        ],
      },
      try: {
        upright: [
          'Choose the one you’d be happy to explain to a friend.',
          'Pick the one that keeps coming up in conversation.',
          'Say something nice to them. People don’t know until they’re told.',
        ],
        reversed: [
          'Have the awkward conversation before you decide anything.',
          'Stop splitting it down the middle. Say which half you want.',
          'Ask them what they want. The old list might be out of date.',
        ],
      },
    },
    { // 7
      name: 'The Chariot',
      here: {
        upright: [
          'It’s moving, so keep going. This is a bad week to start something else.',
          'A good stretch for getting things done. Take on the big one while there’s energy for it.',
          'There’s a clear goal here. Write it in one sentence and stick it on the fridge.',
        ],
        reversed: [
          'A lot of effort and not much distance. Check what’s eating the time.',
          'Something’s stalled. Find the one thing it’s waiting on, and chase that.',
          'Too many directions at once. Drop one for the rest of the month.',
        ],
      },
      snag: {
        upright: [
          'Going too fast to check anything. Reread it once before it goes out.',
          'It’s turned into a competition. Would it still be worth doing if nobody was keeping score?',
          'Somebody’s been trying to get a word in. Slow down and ask them what it is.',
        ],
        reversed: [
          'Two parts of the plan pull in opposite directions. One of them will have to go second.',
          'Waiting until everyone agrees. They might not, so go with most of them.',
          'The plan says one thing and the calendar says another. Look at where last week actually went.',
        ],
      },
      try: {
        upright: [
          'Keep going. Look straight ahead, and rest when you get there.',
          'Finish the part in front of you before you look at the next part.',
          'Do the hard part before lunch.',
        ],
        reversed: [
          'Stop for a day. Pick one direction, then start again.',
          'Take the slower road for a while. You’ll still get there.',
          'Pull over and eat something. Nobody drives well like this.',
        ],
      },
    },
    { // 8
      name: 'Strength',
      here: {
        upright: [
          'Patience will do more than pressure here. Give it another week.',
          'Staying calm in a hard situation takes a lot of energy. Plan a break from it.',
          'A kind tone is going to get further than a good argument.',
        ],
        reversed: [
          'This one’s about being worn out. Rest before making any big decisions.',
          'Confidence is low. Do one thing that’s easy to get right, then try the hard one.',
          'Small things are setting off big feelings. Eat something, and deal with it tomorrow.',
        ],
      },
      snag: {
        upright: [
          'People who seem fine don’t get offered help. Say it’s a hard week.',
          'Being nice about it can hide how serious it is. Use the word “serious.”',
          'Say “it’s fine” often enough and more work turns up. Try “not this week.”',
        ],
        reversed: [
          'Trying to force it. Take a break and come back with a different idea.',
          'Being angry about being tired. A nap would do more.',
          'Asking for help can feel like failing. Most people like being asked.',
        ],
      },
      try: {
        upright: [
          'Go gently. Ask once, nicely, and give them time.',
          'Stay calm a little longer than the other person does.',
          'Talk to them like you’d talk to a nervous dog.',
        ],
        reversed: [
          'Rest first. The problem will still be there after a nap.',
          'Admit that it’s hard. That alone will take some weight off.',
          'Let somebody see you not coping. Pick someone who’ll put the kettle on.',
        ],
      },
    },
    { // 9
      name: 'The Hermit',
      here: {
        upright: [
          'A good time to be alone with it for a bit. Tell people, so they don’t worry.',
          'Some distance helps. Look at it again after a day away.',
          'There’s something to figure out here. Write the question down first.',
        ],
        reversed: [
          'Too much time alone makes most problems look bigger. Make a plan to see someone this week.',
          'Quiet is good up to a point. Have lunch with somebody.',
          'This is a hard one to sort out alone. Pick one person and tell them the short version.',
        ],
      },
      snag: {
        upright: [
          'Thinking about it has started to replace doing it. Try one small part and see.',
          'The decision’s made and nobody’s been told. Tell the people it affects.',
          'Turning down invitations gets to be a habit. Say yes to the next short one.',
        ],
        reversed: [
          'Staying home is easier than explaining the long silence. “Sorry I disappeared” covers it.',
          'Everyone’s waiting for someone else to text first. It can be a photo of lunch.',
          'Turning down help before anyone’s finished offering it. Let them get to the end of the sentence.',
        ],
      },
      try: {
        upright: [
          'Take an evening alone with it. You only need to see the next few steps.',
          'Turn your phone off for an hour. Let the first few thoughts go by.',
          'Go somewhere with no signal, and take a sandwich.',
        ],
        reversed: [
          'Text somebody back. It can be short.',
          'Sit with somebody. You don’t have to talk about it.',
          'Go to the thing for half an hour. Keep your coat on if it helps.',
        ],
      },
    },
    { // 10
      name: 'Wheel of Fortune',
      here: {
        upright: [
          'Things are changing, and mostly for the better. Be ready to say yes quickly.',
          'There’s some luck around. Apply for the thing, enter the raffle, make the call.',
          'A change is coming that nobody planned. Keep next week a little open.',
        ],
        reversed: [
          'A run of bad luck. It isn’t a sign of anything, and it does end.',
          'Something’s delayed. Use the time for the part that doesn’t depend on it.',
          'The same problem keeps coming back. Look at what happens right before it does.',
        ],
      },
      snag: {
        upright: [
          'Counting on luck. Have a second plan in case it doesn’t come through.',
          'Waiting for things to settle down first. They may not, so start anyway.',
          'It worked once by accident. Find out why before betting on it again.',
        ],
        reversed: [
          'Things have changed and the plan hasn’t. Update the plan.',
          'Too much comparing with last year. Look at what’s possible this month.',
          'Checking for news every ten minutes. Pick two times a day to look.',
        ],
      },
      try: {
        upright: [
          'When things turn your way, go with them, and put a little aside.',
          'Take the chance that’s in front of you, even if it isn’t the one you ordered.',
          'Buy the ticket while it’s cheap.',
        ],
        reversed: [
          'Look after the small things you control. Leave the rest for now.',
          'Wait this one out. Do the dishes, answer the email, get some sleep.',
          'Do the next small thing, and then have a snack.',
        ],
      },
    },
    { // 11
      name: 'Justice',
      here: {
        upright: [
          'This decision should come down to facts. Collect them in one place.',
          'Something’s due. A bill, a reply, a thank-you. Take care of it this week.',
          'This can come out fair for everyone. Be honest about your part of it.',
        ],
        reversed: [
          'Something here isn’t fair. Say so to the person who can change it.',
          'Some of the facts are missing. Ask for them before agreeing to anything.',
          'It’s easy to blame the wrong person. Check who actually made the decision.',
        ],
      },
      snag: {
        upright: [
          'Keeping score. Let one go and see if things get easier.',
          'Being right and getting along might not both happen today. Choose which one matters more.',
          'The argument’s been won and it’s still going. Somebody could change the subject.',
        ],
        reversed: [
          'One part of the story keeps getting left out. It’s probably the important part.',
          'Judging one person harder than everyone else. Is that person you?',
          'Nobody wants to admit their half. Go first and it’ll be a shorter conversation.',
        ],
      },
      try: {
        upright: [
          'Write down what actually happened, then decide.',
          'Read the small print. Then keep your end of it.',
          'Is there something borrowed on a shelf somewhere? Give it back.',
        ],
        reversed: [
          'If you owe an apology, go first. If you’re owed one, say so.',
          'Tell the version where you’re a little bit wrong.',
          'Ask them how it looked from where they were standing.',
        ],
      },
    },
    { // 12
      name: 'The Hanged Man',
      here: {
        upright: [
          'Nothing’s going to move this week. Catch up on sleep or laundry.',
          'A good time to look at it from the other person’s side.',
          'Things are on pause. Decide now what would have to change before they start again.',
        ],
        reversed: [
          'The waiting has gone on long enough. Ask for an answer.',
          'There’s a delay with no good reason behind it. Find out who can end it.',
          'Something’s been given up and nothing’s come back for it. Is it still worth it?',
        ],
      },
      snag: {
        upright: [
          'Somebody’s giving something up for this and hasn’t said so. Ask what it’s costing them.',
          'Keeping quiet can look like agreeing. If it’s a no, say no.',
          'There’s no end date on the waiting. Set one.',
        ],
        reversed: [
          'Looking for a sign. A phone call would be quicker.',
          'Making a sacrifice that nobody asked for. Check whether they even want it.',
          'It’s embarrassing to change course this late. Most people will just say “good.”',
        ],
      },
      try: {
        upright: [
          'Leave it alone for a week, then look at it again.',
          'Do nothing for a day, on purpose.',
          'Let the phone ring. Look out of the window like it’s your job.',
        ],
        reversed: [
          'Stop waiting on this one. Make another plan for the week.',
          'Pick a date. If nothing’s changed by then, go.',
          'Ask them straight out if it’s happening. Then go home either way.',
        ],
      },
    },
    { // 13
      name: 'Death',
      here: {
        upright: [
          'Something’s ending, and it’s probably time. Make a list of what has to be wrapped up.',
          'One thing finishes and another starts. It’s fine to take a week off in between.',
          'A good card for clearing out. Start with the closet.',
        ],
        reversed: [
          'Something’s over, and it’s hard to admit. Say it to one person first.',
          'Dragging out an ending makes it harder. Pick the last day.',
          'Old things are taking up room and money. Cancel one subscription.',
        ],
      },
      snag: {
        upright: [
          'A long goodbye. Say it once, properly, and go home.',
          'Wanting to feel fine about it right away. Expect a few bad weeks.',
          'If everyone thinks it’s going fine, nobody knows to help. Tell a friend it’s hard.',
        ],
        reversed: [
          'There’s no room for the new thing until the old one’s gone. What could go this week?',
          'There’s still something that needs to be given back. Pick a day to drop it off.',
          'Fixing it one more time. Add up what the last three fixes cost.',
        ],
      },
      try: {
        upright: [
          'If something’s ending, let it end properly. Leave the space empty for a bit.',
          'Finish one thing completely. Return the keys.',
          'Take the photo down and put it in a box. You don’t have to throw out the box.',
        ],
        reversed: [
          'Stop propping up the thing that’s over. You don’t have to be glad about it.',
          'Tell someone it’s over. It’ll be easier to believe out loud.',
          'Say thank you and go. You can cry at the bus stop.',
        ],
      },
    },
    { // 14
      name: 'Temperance',
      here: {
        upright: [
          'It’s close to right. Small adjustments from here, nothing drastic.',
          'Two different things are working well together. Keep the schedule the way it is.',
          'Slow progress is easy to miss. Compare it with a month ago.',
        ],
        reversed: [
          'Too much of something. It’s usually work, worry or sugar.',
          'Two things want the same hours. Look at the calendar and move one.',
          'Doing it all on Monday makes for a bad Tuesday. Spread it out.',
        ],
      },
      snag: {
        upright: [
          'Adjusting it forever. At some point it has to go out the door.',
          'Keeping everybody happy leaves one person out. Say what you’d like for dinner.',
          'Asking for one more opinion. Go with the last version.',
        ],
        reversed: [
          'Two things that don’t go together are being done at once. Put them on different days.',
          'All or nothing. Twenty minutes counts.',
          'Sounding calm while being furious. People can tell, so say what it’s about.',
        ],
      },
      try: {
        upright: [
          'Change one thing and taste it before you change the next.',
          'Take two things that live in separate rooms and mix them. A small cup first.',
          'Half of it today, and the other half on Wednesday.',
        ],
        reversed: [
          'Pick one thing there’s too much of. Cut it by half for a week and see how that feels.',
          'Skip a day. See if anybody notices.',
          'Eat a vegetable, drink some water, and see if it’s still a crisis.',
        ],
      },
    },
    { // 15
      name: 'The Devil',
      here: {
        upright: [
          'A habit that’s hard to drop. Notice what time of day it starts.',
          '“Just this once” has a way of happening every week. Count how many times.',
          'It can feel like there’s no way out of something. Ask someone who isn’t in it.',
        ],
        reversed: [
          'A bad habit’s getting easier to say no to. Plan something else for the evenings.',
          'Something that had too much say is losing it. Don’t go back to argue.',
          'Getting free of a thing takes a few tries. A slip on Thursday doesn’t undo the week.',
        ],
      },
      snag: {
        upright: [
          'Quitting would mean explaining it to people. “I stopped” is enough.',
          'It started as a treat and now it’s every Tuesday. Skip one and see.',
          'Everyone involved could walk away, and nobody’s said so. Say it.',
        ],
        reversed: [
          'One last look usually turns into an hour. Delete the app.',
          'The number’s still in the phone. Take it out.',
          'Telling everyone “I’m over it” makes it hard to ask for help later. Keep one person up to date.',
        ],
      },
      try: {
        upright: [
          'The thing you’d rather not mention. Mention it.',
          'Name the price. Work out what it costs you in a month.',
          'Leave it in the other room for an evening and see what your hands do.',
        ],
        reversed: [
          'If there’s something that’s better left alone, leave it alone, and tell someone, so they can ask how it’s going.',
          'Clear out whatever makes it easy to go back.',
          'Same time of day, different thing to do.',
        ],
      },
    },
    { // 16
      name: 'The Tower',
      here: {
        upright: [
          'Something breaks, or comes out all at once. Deal with today’s part of it first.',
          'A plan falls through. Call the people who need to know, then have dinner.',
          'The truth’s out, and it’s uncomfortable. At least nobody has to pretend now.',
        ],
        reversed: [
          'Something’s about to give and everyone can tell. Bring it up this week.',
          'There’s a subject everyone’s avoiding. Ask about it directly.',
          'A big change got put off. Use the extra time to get ready for it.',
        ],
      },
      snag: {
        upright: [
          'It’s too early to know how bad it is. Wait a few days before promising anything.',
          'Looking for someone to blame takes up the whole day. Fix the part that’s leaking.',
          'Cleaning up before it’s over. Make sure it’s finished first.',
        ],
        reversed: [
          'One person’s holding the whole thing together. What happens if they get sick?',
          'Everybody’s noticed the problem and nobody’s written it down. Write it down.',
          '“It’s always been like that.” Get someone to look at it anyway.',
        ],
      },
      try: {
        upright: [
          'If it’s going to fall, let it. Then look at what was holding it up.',
          'Get clear of it first. You can work out what happened later.',
          'Call someone and say “you won’t believe this.”',
        ],
        reversed: [
          'If something’s wobbling, fix it now while it’s still cheap.',
          'Have the awkward conversation while it can still be a small one.',
          'Take something off the list before trying to fix the rest.',
        ],
      },
    },
    { // 17
      name: 'The Star',
      here: {
        upright: [
          'Things are calming down after a hard time. Go slowly and don’t fill up the week.',
          'Getting better takes longer than people say. Keep the small routines going.',
          'There’s good reason to hope here. Make one plan for next month.',
        ],
        reversed: [
          'Hope’s running low. Make a list of what’s gone right this year, even the small stuff.',
          '“It’ll work out” isn’t much help. Ask for something specific, like a ride or a reference.',
          'Everything feels like a chore. Do the short version of it for a few days.',
        ],
      },
      snag: {
        upright: [
          'Wishing for it and leaving it there. What could happen on Tuesday?',
          'The dream’s huge and there are no dates in it. Write down what the first month looks like.',
          'Trying to get back to exactly how things were. Pick the one part that’s worth getting back.',
        ],
        reversed: [
          'Expecting it to fail makes it easy to miss what’s working. List three things that are.',
          'Brushing off compliments. Try “thank you” and nothing else.',
          'Aiming low so it won’t hurt. Ask for the amount you really want.',
        ],
      },
      try: {
        upright: [
          'Go outside tonight and look up. Give it time.',
          'Tell somebody what you’re hoping for. Use the real words.',
          'Have a bath, or go and sit by some water. Bring a towel and nothing else.',
        ],
        reversed: [
          'Do one small thing you used to love, and don’t grade it.',
          'Borrow a little faith from someone who’s seen you do this before.',
          'Find one bit of proof that it ever worked. Stick it on the fridge.',
        ],
      },
    },
    { // 18
      name: 'The Moon',
      here: {
        upright: [
          'Things aren’t clear yet, so don’t sign anything. Ask more questions first.',
          'Half the story’s missing and it’s easy to imagine the worst. Find out what happened.',
          'Everyone’s a bit on edge. Assume they’re tired before taking it personally.',
        ],
        reversed: [
          'It’s getting clearer. Anything decided late at night is worth a second look.',
          'A worry turns out smaller than it seemed. Cross it off.',
          'A misunderstanding is clearing up. Somebody should still say sorry for it.',
        ],
      },
      snag: {
        upright: [
          'Worrying at night, when nobody can answer an email. Write it down for the morning.',
          'A bad feeling isn’t proof. What did they actually say?',
          'Reading a text in an angry voice. Read it again as if they were in a hurry.',
        ],
        reversed: [
          'What happened and what might have happened are getting mixed up. Stick to what happened.',
          'The problem’s solved and the worrying hasn’t stopped. Go for a walk and give it a day.',
          'Checking the same thing over and over. Once was enough.',
        ],
      },
      try: {
        upright: [
          'Don’t decide tonight. Look at it again in the morning.',
          'Ask the plain question. It beats guessing.',
          'Write down what you know in one column and what you’re guessing in the other.',
        ],
        reversed: [
          'Go and check. It’s probably less scary than it sounds.',
          'Say what scared you out loud. It’ll sound smaller.',
          'Sleep with the window open a bit and ask again at breakfast.',
        ],
      },
    },
    { // 19
      name: 'The Sun',
      here: {
        upright: [
          'This is a good one. Things are going fine and there’s no trick to it.',
          'A good week for anything that needs a good mood, like calling the bank.',
          'A good time to be around people. Say yes to dinner.',
        ],
        reversed: [
          'Good things are happening and getting skipped over. Write one down tonight.',
          'It’s fine, just a little flat. Get outside before noon.',
          'Something went right and didn’t get much attention. Celebrate it, even if it’s late.',
        ],
      },
      snag: {
        upright: [
          'Something small is wrong and nobody wants to spoil the mood. Mention it while it’s small.',
          'When everything’s cheerful, it’s hard for people to say they’re struggling. Ask how they are, and wait.',
          'Feeling so sure that nobody’s checked. Look at the booking again.',
        ],
        reversed: [
          'Looking for the catch. If two people have checked, there isn’t one.',
          '“Can’t complain” doesn’t say much. What would make it good?',
          'Keeping good news quiet until it’s certain. One person can know now.',
        ],
      },
      try: {
        upright: [
          'Find the good part and enjoy it. Call someone and tell them.',
          'Go outside. Take someone with you.',
          'Take the long lunch.',
        ],
        reversed: [
          'Open the blinds. Find one thing that went well and stay there a minute.',
          'Do something you’re bad at and like anyway.',
          'Put on the loud shirt.',
        ],
      },
    },
    { // 20
      name: 'Judgement',
      here: {
        upright: [
          'It’s time to answer something that’s been waiting. Start with the oldest message.',
          'A good time to look back and be fair about it. What went better than people remember?',
          'A second chance is possible here. Ask for it.',
        ],
        reversed: [
          'An old mistake is getting too much attention. Write down what it taught and leave it there.',
          'An old argument’s still going. Write the perfect reply, then throw it out.',
          'Somebody’s being judged too hard. Would you say it to a friend?',
        ],
      },
      snag: {
        upright: [
          'Going over the past again. Set a timer for ten minutes, then do something else.',
          'Waiting for a bigger sign. The first one was clear enough.',
          'Cleaning the kitchen to avoid the real job. The kitchen’s fine.',
        ],
        reversed: [
          'Ignoring the call. It gets more awkward each week, so do it now.',
          'Asking forgiveness from someone who may not even remember it. Check with them.',
          'Everyone else has moved on from this. It’s okay to do the same.',
        ],
      },
      try: {
        upright: [
          'Make the call you’d rather not make. Keep it under five minutes.',
          'That thing for “when I’m ready”? Do it a bit early.',
          'Call back. Don’t write out what you’ll say first.',
        ],
        reversed: [
          'Close the case. There’s no new evidence.',
          'Talk to yourself like you’d talk to a kid who tried.',
          'Read your old diary, and be nice to whoever wrote it.',
        ],
      },
    },
    { // 21
      name: 'The World',
      here: {
        upright: [
          'Something’s finished, or very close. Mark it somehow, even with takeout.',
          'Look at how much got done since the start. Write it down before it’s forgotten.',
          'Something long is wrapping up. Thank the people who helped.',
        ],
        reversed: [
          'Nearly done. What’s left is dull, and it’ll take about an hour.',
          'It’s been almost finished for a long time. Name the last step and do only that.',
          'One thing was never settled. Make the call that would settle it.',
        ],
      },
      snag: {
        upright: [
          'It’s hard to finish without knowing what comes next. Finish first, then decide.',
          'Do a job well and people ask for it again. Decide now if the answer’s yes.',
          'Finishing can feel a bit empty. Plan something nice for the day after.',
        ],
        reversed: [
          'There’s one loose end. It’s probably a form.',
          'If it’s never finished, nobody can judge it. Show it to someone kind first.',
          'Adding just one more part. It was done two parts ago.',
        ],
      },
      try: {
        upright: [
          'Stop and look at it. Walk all the way around it.',
          'Celebrate before you tidy up.',
          'Go back to where you started and have a look around.',
        ],
        reversed: [
          'Write down what’s left and do the smallest one.',
          'Close one tab. Any of them.',
          'Send it. The typo can live there.',
        ],
      },
    },
  ],
  pairs: {
    '0-1': 'All that gear on the Magician’s table and the Fool’s leaving with one bag. Copy the Fool.',
    '0-2': 'The Priestess says wait and the Fool says go. Give it two days, then go.',
    '0-3': 'Eat before you go. Hungry people make bad decisions.',
    '0-4': 'The Emperor would like to see a plan. Write three lines on the back of a receipt and wave it at him.',
    '0-5': 'Fine, skip the lecture. But read the safety page.',
    '0-6': 'Is this the one you want, or just the quickest way out? Work that out before you say yes.',
    '0-7': 'One of these cards knows where it’s going and the other one doesn’t. Pick a place, even a rough one, before setting off.',
    '0-8': 'It’s new and it could bite. Go slowly the first time.',
    '0-9': 'Do the thinking first, but put a limit on it. A week, then go.',
    '0-10': 'Some of this is dumb luck. Take it, luck doesn’t ask to see your résumé.',
    '0-11': 'Before you go, what does it cost? Say an actual number.',
    '0-12': 'One wants to go now and the other wants to wait. Do the part that can be undone.',
    '0-13': 'Finish the old thing before starting the new one. It might only take one last email.',
    '0-14': 'Half. Whatever amount you were about to say, half.',
    '0-15': '“I could stop whenever I want.” Okay, Thursday. See what happens.',
    '0-16': 'Something falls apart, and that leaves room for a fresh start. Keep only what’s useful.',
    '0-17': 'Nice night for it. Start small, start badly, start before you’ve told everyone.',
    '0-18': 'Going somewhere unfamiliar in the dark? Give someone the address.',
    '0-19': 'You get to be bad at this and have a great time. That’s an actual option.',
    '0-20': 'There’s a call to answer and a new thing to start. Do them in that order.',
    '0-21': 'Last card, first card. Get good at something, then go and be terrible at something else.',
    '1-2': 'He talks and she waits. Leave a gap this time and see who fills it.',
    '1-3': 'The work’s been put in. Leave it alone for a week before changing anything.',
    '1-4': 'Nobody doubts you can do it. They’d like to know which day.',
    '1-5': 'Learn it the boring way first. Then you can show off.',
    '1-6': 'It’d be easy to get talked into this one. Decide without the salesman in the room.',
    '1-7': 'Check the bag before leaving. Charger, tickets, keys.',
    '1-8': 'Both of these cards come down to practice. Fifteen minutes a day, starting today.',
    '1-9': 'Shut the door and make it ugly first. Nobody has to see this version.',
    '1-10': 'Some of this is skill and some of it’s luck. Put the hours into the skill part.',
    '1-11': 'Be open about how it was done. If it’s all above board, showing people will help.',
    '1-12': 'Stop working on it for a day. The answer might turn up while you do the dishes.',
    '1-13': 'The old way of doing this doesn’t work anymore. Try a different one before trying harder.',
    '1-14': 'Taste as you go. Forget the audience, they’re not drinking it.',
    '1-15': 'Somebody here is very persuasive. Get the offer in writing and read it at home.',
    '1-16': 'Talking won’t fix this one. Grab a box and start cleaning up.',
    '1-17': 'More effort won’t help tonight. Rest, and pick it up tomorrow.',
    '1-18': 'Whatever you signed last night, read it again in daylight.',
    '1-19': 'Do this one out in the open, where people can see how it works.',
    '1-20': 'All right, he’s good at it. Is it the thing worth doing, though? Think about that before taking on more.',
    '1-21': 'There’s a lot of practice between card one and card twenty-one. Give it a year before judging it.',
    '2-3': 'There’s news here that people can probably guess. Go ahead and tell them.',
    '2-4': 'You don’t owe him a reason yet. “I just know” is a full sentence.',
    '2-5': 'Some of this came from a teacher and some of it’s your own opinion. Work out which part is which.',
    '2-6': 'One person’s being open and the other’s holding something back. Ask what it is.',
    '2-7': 'Sit down for ten minutes before driving off. Decide where you’re going first.',
    '2-8': 'Stay quiet and stay firm. Nobody needs to raise their voice for this.',
    '2-9': 'These are the two quietest cards in the deck. Somebody should make a phone call.',
    '2-10': 'This kind of thing comes around more than once. What happened last time?',
    '2-11': 'One of them just knows and the other one needs it in writing. Get it in writing.',
    '2-12': 'That’s a lot of waiting for three cards. Give it till Sunday, then decide.',
    '2-13': 'This ending isn’t much of a surprise. Start planning for the week after it.',
    '2-14': 'There’s no set way to do this. Try a little and see how it feels.',
    '2-15': 'Is it a fun secret, or the kind that keeps people up? If it’s the second kind, tell someone.',
    '2-16': 'Somebody saw this coming and was too polite to say so. Ask them what else they noticed.',
    '2-17': 'Go on, tell someone. Pick the friend who doesn’t give advice.',
    '2-18': 'Trust your gut on this, but not late at night and not after wine.',
    '2-19': 'Say it out loud in the daytime. Most secrets sound smaller that way.',
    '2-20': 'The answer was clear the first time. Go and act on it.',
    '2-21': 'Everything’s ready. Stop preparing and go in.',
    '3-4': 'One of them brings soup and one of them brings a spreadsheet. This needs both, soup first.',
    '3-5': 'The instructions say one thing and the garden says another. Go by the garden.',
    '3-6': 'Something good here needs regular care. Decide who’s doing it, by name.',
    '3-7': 'Pushing won’t make it go faster. Check on it again in two weeks.',
    '3-8': 'If one person’s doing all the caring and all the coping, that’s two jobs. Split them up.',
    '3-9': 'You can love a full house and still go sit in the car for a bit.',
    '3-10': 'Bad year for tomatoes. It happens. Plant them again anyway.',
    '3-11': 'Talk about who does what around the house. Bring a list, and be nice about it.',
    '3-12': 'Somebody’s been left out of dinner. Save them a plate.',
    '3-13': 'Cutting back looks awful for a while, and then it grows. Give it a season.',
    '3-14': 'That’s generous, and it might be too much. Ask what they’d actually use.',
    '3-15': 'Enjoy it! Then check who’s paying.',
    '3-16': 'It can go wrong in one night and take months to fix. Do a little each week.',
    '3-17': 'Both of these are about getting better. Drink some water, see a friend, go to bed on time.',
    '3-18': 'Leave it overnight. Nothing here needs an answer before morning.',
    '3-19': 'This is the bit where you sit down and look at the garden. Actually sit. In a chair.',
    '3-20': 'Yes, get up. Breakfast first, though.',
    '3-21': 'Somebody put in a lot of quiet work to get this finished. Go and thank them.',
    '4-5': 'Two men in big chairs explaining how it’s done. Listen politely, then do what makes sense.',
    '4-6': 'Ask before you announce it. It goes in that order.',
    '4-7': 'Somebody has the actual plan. Text them before going any further.',
    '4-8': 'Kindness will work better than rules on this one. Ask nicely first.',
    '4-9': 'Take a day off from being the responsible one. They’ll cope. It might be annoying how well they cope.',
    '4-10': 'Even a good plan gets knocked around. Leave room in it for one surprise.',
    '4-11': 'Sure, you can. Is it fair, though? Someone’s about to ask, so get there first.',
    '4-12': 'Bend a little on this one. Pick a rule that can wait until next month.',
    '4-13': 'Nobody runs a thing forever. Write down your passwords and show someone how it works.',
    '4-14': 'Follow the recipe until it tastes wrong. Then add some salt.',
    '4-15': 'What’s really running the day? Check the screen time.',
    '4-16': 'Go and look at the foundations. Bring someone qualified, and nobody who’ll say it’s probably fine.',
    '4-17': 'This plan is all work. Put one free evening in it.',
    '4-18': 'There’s no clear yes or no yet. Make a plan that works either way.',
    '4-19': 'Take the afternoon off. The plan can manage until tomorrow.',
    '4-20': 'This matters more than the schedule. Move a meeting for it.',
    '4-21': 'The dull work paid off. Say so to whoever did it.',
    '5-6': 'So is this official or what? Somebody’s aunt is going to ask.',
    '5-7': 'That’s enough studying. Go and try it.',
    '5-8': 'Reading about it only goes so far. Practice on a real one.',
    '5-9': 'Take the advice for a walk, and decide which parts you agree with.',
    '5-10': '“We’ve always done it this way” is about to stop working. Have another way ready.',
    '5-11': 'It’s in the rules and it still stinks. Both of those can go in the complaint.',
    '5-12': 'Everybody’s doing it the same way. It’s okay to sit this one out and think.',
    '5-13': 'Asking nicely won’t stop this one from ending. Ask for help with what comes next.',
    '5-14': 'Learn the recipe, then change it to taste. Every grandmother does.',
    '5-15': 'Check who’s giving the advice, and what they get if you take it.',
    '5-16': 'The rule book doesn’t cover this. Make a decision and explain it afterward.',
    '5-17': 'This one won’t come out of a book. Go outside for an hour.',
    '5-18': 'The expert isn’t sure either. Ask what they’d do if it were theirs.',
    '5-19': 'It doesn’t need any more studying. Go and play.',
    '5-20': 'Good students wait to be called on. That’s the call. So, what do you want?',
    '5-21': 'Somebody a few steps behind could use a hand. Show them how it’s done.',
    '6-7': 'Pick. The car’s running and there’s someone behind you.',
    '6-8': 'The falling part’s easy. Then somebody has to take the bins out for forty years.',
    '6-9': 'Wanting company and wanting to be alone can happen on the same day. Tell people which one it is before they come over.',
    '6-10': 'A lot of good things start by accident. Go to the party, even if it’s raining.',
    '6-11': 'Say what you’re expecting, out loud, in dull words. Dates. Money. Who’s driving.',
    '6-12': 'If nobody ever said thanks, would it still be worth doing? Answer that before offering more.',
    '6-13': 'Choosing one means really letting the other one go. Unsubscribe from it.',
    '6-14': 'Slow down. If it’s a good idea, it’ll still be good in a month.',
    '6-15': 'Love and habit can look the same from close up. What would you miss after a month?',
    '6-16': 'Think about who shows up when things go wrong. Call that one.',
    '6-17': 'Big hopes are fine. What this needs tonight is somebody to do the dishes.',
    '6-18': 'It’s possible to invent a whole person out of three texts. Ask them something.',
    '6-19': 'Two happy cards. Plan something together for Saturday.',
    '6-20': 'If it were today, would you pick it again? Time how long that takes to answer.',
    '6-21': 'This doesn’t have to involve anyone else. Go to the movie by yourself.',
    '7-8': 'Ask people, don’t push them. It’ll go faster.',
    '7-9': 'Take a day off from chasing this. Check that it’s still the right direction.',
    '7-10': 'The plan’s fine, but conditions have changed. Check the route again.',
    '7-11': 'Win it in a way you’d be okay telling at dinner.',
    '7-12': 'One says go and one says wait. Choose one for this week and stick to it.',
    '7-13': 'Let this one go past. Chasing it would take months.',
    '7-14': 'Slow down a little. It’ll arrive in better shape.',
    '7-15': 'Check who’s really deciding here. If it’s an old grudge, stop the car.',
    '7-16': 'There’s trouble straight ahead. Change the plan today, while it’s cheap.',
    '7-17': 'Why did this start? Write the reason down and check the plan against it.',
    '7-18': 'It’s hard to see far ahead on this one. Slow down and ask for directions.',
    '7-19': 'There’s no deadline here. Enjoy the ride.',
    '7-20': 'It’s hard to hear anyone at that speed. Stop and check the messages.',
    '7-21': 'That’s the goal, right there. Stop working on it.',
    '8-9': 'One’s too close to it and one’s too far away. Help out, and then go home at six.',
    '8-10': 'It’s going to change either way. Unclench your jaw and see to the small stuff.',
    '8-11': 'Be fair, and be nice about it. Both fit in one email.',
    '8-12': 'Try letting go of this for a week. If it falls apart, pick it back up.',
    '8-13': 'Let it end and don’t make a scene. You can make one later, in the car.',
    '8-14': 'Shouting won’t work here. Lower your voice and ask again.',
    '8-15': 'A craving usually passes if you wait it out. Go and do something with your hands.',
    '8-16': 'Hold it together until everyone’s out. Then go fall apart somewhere with snacks.',
    '8-17': 'The hard part’s over for now. Take a proper rest before the next thing.',
    '8-18': 'Something can be scary without being dangerous. Give it ten minutes and see.',
    '8-19': 'Everything’s calm. Leave it alone and enjoy the afternoon.',
    '8-20': 'Nobody has to be the strong one every time. Ask someone else to take this turn.',
    '8-21': 'That took a lot of patience, and it worked. Tell someone how it was done.',
    '9-10': 'Get some distance before reacting. A day is usually enough.',
    '9-11': 'That’s enough thinking. Give them an answer.',
    '9-12': 'That’s a lot of sitting alone for one reading. Somebody should call their mother.',
    '9-13': 'The first quiet weeks after an ending are the worst ones. Plan something for the weekends.',
    '9-14': 'Add one person. Not a party. One.',
    '9-15': 'A bad idea can sound reasonable at home alone. Run it past somebody.',
    '9-16': 'Somebody got out before this went wrong. Ask them what they saw.',
    '9-17': 'There’s always somebody else awake. Send the message.',
    '9-18': 'It’s hard to see far on this one. Do the next step, then look again.',
    '9-19': 'That’s enough time alone. Go find the others.',
    '9-20': 'There’s an invitation in this one. Go, even if staying in sounds better.',
    '9-21': 'There’s an answer here. Practice explaining it in two minutes.',
    '10-11': 'Some of this is earned and some of it’s luck. Take credit for the right half.',
    '10-12': 'There’s nothing to win this week. Sit this round out.',
    '10-13': 'Some chances come around again and some don’t. Take the one that won’t.',
    '10-14': 'Make a small change today and another one tomorrow. That’s enough.',
    '10-15': 'It always feels like the next one’s going to pay out. Set a limit and stop there.',
    '10-16': 'Things could change fast. Keep a little money aside.',
    '10-17': 'Things are getting better and nobody knows why. Enjoy it.',
    '10-18': 'Too much is changing to plan very far ahead. Keep the same bedtime and the same breakfast.',
    '10-19': 'Go buy an ice cream. That’s it, that’s the reading.',
    '10-20': 'It’s nobody’s fault, and somebody still has to deal with it. Volunteer, or pick a name.',
    '10-21': 'It took a few rounds to get here. Write down what worked, for next time.',
    '11-12': 'Would you tell a friend to put up with this?',
    '11-13': 'Account closed. Nobody owes anybody. You can delete the spreadsheet.',
    '11-14': 'It doesn’t have to split exactly in half. Is everybody okay with it?',
    '11-15': 'Read the contract, all of it. The bad part’s usually near the end.',
    '11-16': 'This was always going to come due. Pay it, and that’s one less thing.',
    '11-17': 'Make the fair decision and feel bad about it for a day. Then let it go.',
    '11-18': 'A bad feeling isn’t enough to accuse anyone. Wait for a receipt.',
    '11-19': 'An official envelope isn’t always bad news. Open it.',
    '11-20': 'Go over it once, write down what you’d change, and stop there.',
    '11-21': 'The numbers add up. Stop checking them and close the laptop.',
    '12-13': 'It’s over, so the waiting can stop too. Make a plan for the weekend.',
    '12-14': 'There’s no rush on this. Take the extra week.',
    '12-15': 'Some waiting is a choice. What would happen if you just left?',
    '12-16': 'Something’s about to change. Don’t commit to anything until it has.',
    '12-17': 'Give one thing up and there’s room for another. It can take a few months to turn up.',
    '12-18': 'Stuck and confused is a bad time to decide. Find someone who’s had lunch and ask them.',
    '12-19': 'It’s a good idea. Do something with it today, while it’s sunny.',
    '12-20': 'All that waiting for a call, and it’s ringing. Pick up!',
    '12-21': 'The waiting was useful after all. Use what it taught, and finish.',
    '13-14': 'After an ending, the small stuff feels strange, like how much coffee to make for one. Give it a few weeks.',
    '13-15': 'Leave while it’s easy to leave. One more drink and it’s another year.',
    '13-16': 'Two cards about big changes. Don’t add any more this month.',
    '13-17': 'It’s sad, and it gets better. Put something nice on the calendar for Friday.',
    '13-18': 'It’s over. Ignore anything it says at three in the morning.',
    '13-19': 'Something ends, and something good comes right after it. Keep the weekend free.',
    '13-20': 'Take one day in bed. Then get up and answer people.',
    '13-21': 'This ending deserves a party. Buy the cake.',
    '14-15': 'There’s all of it and there’s none of it. Try some of it.',
    '14-16': 'The big change is done. Now sort out the small things, like where the forks go.',
    '14-17': 'Cry a bit, then do your email. Both fit in one afternoon.',
    '14-18': 'It’s hard to tell what’s working. Change one thing at a time until it’s clearer.',
    '14-19': 'This is a good balance. Write down what the week looked like, so it’s easy to do again.',
    '14-20': 'The gentle reminder comes first and the loud one comes later. Answer the gentle one.',
    '14-21': 'That’s enough stirring. It’s done. Go and enjoy it.',
    '15-16': 'It’s a messy way out of something, but it’s out. Don’t go back for the sweater.',
    '15-17': 'Get away from it for a weekend. It’s easier to see what it costs from somewhere else.',
    '15-18': 'Go to bed. See if you still want it at ten in the morning.',
    '15-19': 'How do you feel the next day? That’s how to tell a treat from a problem.',
    '15-20': '“Five more minutes,” for the fifth time. Put the alarm in another room.',
    '15-21': 'There’s one habit between here and finished. Drop it for a week.',
    '16-17': 'The worst part’s over. Sleep, eat, and leave the paperwork for Monday.',
    '16-18': 'After a shock, every little noise sounds like another one. That wears off.',
    '16-19': 'Having it out in the open is a relief. Go and do something fun.',
    '16-20': 'It’s terrible timing, but somebody needs an answer. Give them a short one.',
    '16-21': 'One part failed. Check the rest before calling the whole thing a loss.',
    '17-18': 'When nothing’s clear, go with the one thing you know for sure.',
    '17-19': 'Two hopeful cards. Make the plan that sounds a little too hopeful.',
    '17-20': 'Rest first, then answer. People can wait until after lunch.',
    '17-21': 'A wish works out here, just not quite the way it was planned. Take it.',
    '18-19': 'Everything looks worse at six in the morning. Check again at ten.',
    '18-20': 'The first ten minutes are the awful part. Get up and start.',
    '18-21': 'The end of a long project is always confusing. Keep going, there isn’t much left.',
    '19-20': 'Enjoy it now, do something with it Monday.',
    '19-21': 'This went well. Don’t go hunting for the catch. Tell someone.',
    '20-21': 'One last thing to answer and it’s finished. Do it today.',
  },
  // One question to leave with, about the card that's in the way. They work whichever way up it is.
  questions: [
    ['What’s the first question a nosy aunt would ask about this?', 'If it went badly, what would you actually lose?', 'What would you do if it only had to work for a week?'],
    ['What’s already on the table that could do the job?', 'Who’s this for?', 'What could you finish this week with what’s already in the house?'],
    ['What would you say if you knew nobody would argue?', 'If you had to guess the answer right now, what would you say?', 'What was the very first thing you thought about it?'],
    ['Who does the looking after around here?', 'How much would be enough?', 'When did somebody last make you dinner?'],
    ['What happens if you’re not in charge of this for a week?', 'Which part of the plan could go, and nobody would miss it?', 'What would you let slide if nobody was checking?'],
    ['Whose voice is that, telling you how it should be done?', 'Would you still do it this way if nobody had shown you how?', 'Who taught you that, and were they happy?'],
    ['Which one would you miss?', 'If somebody else decided for you, which answer would annoy you?', 'If you couldn’t tell anyone what you picked, which one would it be?'],
    ['Where were you going when you started?', 'What would you notice if you went half as fast?', 'Is anybody else in this race?'],
    ['What would you stop being patient about, if you could stop one thing?', 'Who would you let see you tired?', 'What’s the least polite way of putting it?'],
    ['Who would you call, if you were going to call someone?', 'What’s easier to think about alone?', 'Who’d be glad to hear from you?'],
    ['Which part of this was ever up to you?', 'What would you do if your luck stayed exactly the same?', 'What’s gone right lately that had nothing to do with you?'],
    ['What would fair look like, if you got to say?', 'Which part of the story would you rather skip?', 'What would the other person say happened?'],
    ['What would have to happen for the waiting to be over?', 'Did anyone actually ask for this?', 'How long would you tell a friend to wait?'],
    ['What would you have room for if this were over?', 'What’s one thing in the house that you could let go of this week?', 'What did you like about it, back when you liked it?'],
    ['What would half as much look like?', 'What would happen if nobody kept the peace?', 'What could this week do with less of?'],
    ['What’s good about it? There’s usually something.', 'If you could stop tomorrow, would you want to?', 'When did it stop being fun?'],
    ['Which part would you check first?', 'What’s still standing?', 'Who’s the first person you’d call if it came down?'],
    ['When did you last feel hopeful about this, and where were you?', 'What would you wish for if you weren’t being reasonable?', 'What’s the smallest version of it you’d still be happy with?'],
    ['Which parts do you know for sure, and which are you filling in?', 'What would this look like after a night’s sleep?', 'What do you need to ask, and who’s got the answer?'],
    ['What’s one good thing nobody’s asked you about?', 'When did you last do something only because it was fun?', 'What was the best ten minutes of your week?'],
    ['What keeps coming back up?', 'What would you tell a friend who’d done the same thing?', 'If you forgave yourself on Monday, what would you do on Tuesday?'],
    ['How will you know when you’re done?', 'What do you want to be doing the week after this ends?', 'What are you going to miss about it?'],
  ],
  // Only if the visitor says what's on their mind: a line about that, from the card that says what to try.
  // For each kind of thing, every card in order, [upright, reversed].
  minds: {
    work: {
      label: 'work or school',
      lead: 'About work.',
      lines: [
        ['Raise your hand for the thing you’re not qualified for. The qualified people didn’t read the email.', 'Don’t quit on a Friday afternoon. See how it looks on Monday with coffee.'],
        ['Show them the rough version. They’ve been nodding at the word “soon” for a while.', 'You don’t have to sound like you know. Say “I’ll find out” and watch everyone relax.'],
        ['Something about that last meeting bugged you. Go back to your notes and find the spot.', 'Say it in the room this time, instead of in the hallway afterward.'],
        ['Look after it like it’s a plant. A bit every day, and no digging it up to check.', 'If somebody else’s part has landed on top of yours, hand it back for a week and see who notices.'],
        ['Ask who decides, and by when. Write it down in front of them.', 'Ask for help before it’s late. It’s a much smaller conversation now.'],
        ['Somebody there has seen this exact mess before. They’re probably having lunch alone.', 'There’s a form for this, and nobody knows why. Ask if you can skip the form.'],
        ['Think about who you’d be sitting next to all day. That’s most of it.', 'Two people can’t both have Thursday. Tell one of them today.'],
        ['Close everything except the one thing that’s due. Yes, that tab too.', 'Busy is hard to measure. Write down what actually got finished, and start from there.'],
        ['Let them finish talking. Then say no, quietly, and don’t explain it three times.', 'Take a day off. What are the days being saved for?'],
        ['Find a room, shut the door, and do the thinking part where nobody can ping you.', 'If it’s stuck, take it to somebody. It might take them ten minutes.'],
        ['If something opens up, say you’re interested the same day. You can work out the details after.', 'A lot of that had nothing to do with you. Budgets, timing, somebody’s cousin. Send the next one.'],
        ['Get it in an email. Friendly, two lines, with the number in it.', 'If that was your mistake, say so before someone finds it. It’ll take one awkward minute.'],
        ['Leave the draft alone until tomorrow. You’ll see the problem in the first paragraph.', '“Soon” isn’t on any calendar. Ask for a date.'],
        ['Stop keeping the old version alive just in case. Put it away, and tell people you have.', 'If part of this is over, look around a bit. Looking’s free.'],
        ['Do an hour of the hard thing and an hour of the dull thing. Swap when you get cranky.', 'Stop on time tomorrow. It’ll all still be there, that’s the trouble with it.'],
        ['Work out what the extra hours are getting you. Use a calculator.', 'Take the email off your phone for a weekend. It’ll still be there Monday, unfortunately.'],
        ['The plan’s broken, so stop fixing the slides. Tell them what you’d do instead.', 'Say “I think this is going to be late” today. You’ll hate it less than saying it on the day.'],
        ['Tell someone what you’d really like to be doing there. They can’t offer it if they don’t know.', 'Dig out something you made that turned out well. Do it that way again.'],
        ['Nobody knows what an email means, not even the person who sent it. Go over and ask, with your face.', 'Ask if everything’s okay. If they say it is, believe them, and get on with the day.'],
        ['Tell people it went well. You can say “I did that” and then stop talking.', 'Some part of it was fun once. Do that part first tomorrow, before the inbox.'],
        ['Got an idea that won’t go away? Put it in front of somebody.', 'Write down what the old mistake taught, and then stop bringing it up.'],
        ['Finish it, send it, and tell them it’s finished. Then take an actual lunch.', 'Do the last boring bit. The file names, the thank-you note, all that.'],
      ],
    },
    somebody: {
      label: 'somebody',
      lead: 'About them.',
      lines: [
        ['Text them something silly. It doesn’t need a reason, and it doesn’t need three drafts.', 'See how they treat a waiter before you rearrange your life.'],
        ['Suggest a day and a place. “We should hang out” has had its chance.', 'Stop being so charming and tell them what’s bothering you.'],
        ['People change the subject for a reason. Ask about it, gently.', 'Tell them. It’s easy to tell everyone else and miss out the one person.'],
        ['Feed them. Or let them feed you, if that’s the problem.', 'You can love them and not do their laundry.'],
        ['Say what you will and won’t do, once, in a normal voice. Then stick to it.', 'They’re a grown-up. Let them pick the wrong restaurant.'],
        ['Ask somebody who’s been through it. An aunt, maybe. Aunts know things.', 'It doesn’t have to look like anyone else’s version. Ask what the two of you would actually like.'],
        ['Tell them plainly. “I like you,” or “I miss you,” or “that hurt.” Pick whichever’s true.', 'Who calls first, most of the time? Swap for a week.'],
        ['Go and see them. If you wait for a good week, you’ll be waiting a while.', 'Nobody gets a trophy for winning this one. Stop the car and ask them about their day.'],
        ['When they snap, something hurts. You can be kind about it from the next room.', 'Being the strong one is a job for two. Ask them to take a turn this week.'],
        ['Take a night to yourself before you answer. Tell them that’s what you’re doing, so they don’t guess.', 'Silence is easy to misread. Send one line. “Been hiding, miss you” will do.'],
        ['If it’s a good patch, enjoy it. Take a photo, make a plan, don’t analyze it.', 'They may just be having a rotten month, with you standing nearest. Ask how the month’s going.'],
        ['Tell them how it went from your side, without the word “always.”', 'Do your half of the apology first. Keep it short, and leave out the “but.”'],
        ['Let them be a bit wrong about you for now. You don’t have to send a correction.', 'Waiting for somebody to change goes faster if you ask whether they’re planning to.'],
        ['You can miss them for as long as you like. You don’t have to do anything about it.', 'Read the old messages one more time if you have to. Then go and sit with somebody who’s here.'],
        ['Meet in the middle, somewhere with food. Neither of you gets to be completely right.', 'There’s all day every day, and there’s vanishing. Try a normal Tuesday amount.'],
        ['Notice how you feel on the way home from seeing them. Do it three times and you’ll know.', 'A bit of distance is allowed. Keep it, even when they’re being funny.'],
        ['If it came out badly, at least it came out. Don’t take it back just to make dinner easier.', 'If there’s a thing, bring it up on a walk. It’s easier side by side.'],
        ['Let them be nice to you. Don’t make a joke. Just say thanks.', 'Don’t make a new person pay for what the last one did.'],
        ['Nobody can hear a tone of voice in a text. Ask what they meant.', 'It could just be a mix-up. Somebody has to go first, so go first.'],
        ['Go and do something stupid together. Mini golf. Bring a prize.', 'If you’re fond of them, say so. Hardly anyone minds hearing it.'],
        ['If it’s time to get in touch, get in touch. If it’s been years, start with “it’s been years.”', 'One good sorry is enough. Then have dinner.'],
        ['Tell them what they’ve done for you, all of it. Embarrass everyone.', 'There’s one thing you never got to say. Write it down, even if you don’t send it.'],
      ],
    },
    choice: {
      label: 'a decision',
      lead: 'About the decision.',
      lines: [
        ['Pick the one that scares you a little and makes you want to pack.', 'Don’t do it because you’re bored. Go for a walk, have a sandwich, then look at it again.'],
        ['Stop collecting options. Pick one and try it for a week.', 'Read the part nobody’s excited to talk about. It’s near the bottom.'],
        ['Tell somebody about both of them. Notice which one takes longer.', 'Pretend it’s already decided, just for an hour. Is that a relief?'],
        ['Which one would you still want to look after in February?', 'One of them suits everybody. Everybody includes you.'],
        ['Give it a deadline. Friday, five o’clock, then dinner.', 'There are nine steps in the plan. Today only needs the first one.'],
        ['Find somebody who picked the one you’re leaning toward. Ask them how their Mondays are.', 'Cross off the one you only put there because you’re supposed to want it.'],
        ['Write down which one you want and which one you’d feel guilty about. Look at the paper.', 'Keeping both means somebody gets a no later on. It’s kinder this week.'],
        ['Choose, and then stop reading reviews.', 'Going fast is one way to avoid deciding. Take your foot off for a day.'],
        ['You can say no nicely. You can also say yes without being sure.', 'Don’t decide this one tired. Sleep, eat, and ask yourself again.'],
        ['Take it for a walk by yourself, no podcast.', 'Say it out loud to someone and watch their eyebrows.'],
        ['You can probably change your mind later. Pick the one that’s open now.', 'You can’t work out how it’ll go. Nobody could. Which one would you be okay with on a bad day?'],
        ['Write out what each one costs. Money, time, who you’d have to call.', 'Say the bad part about the favorite, just to be fair.'],
        ['You may not have to answer today. Look up the actual deadline.', 'There may not be any more information coming. Decide with what’s here.'],
        ['One of these is over already. That makes it a shorter list.', 'Take the old one off the list for a day and see how you sleep.'],
        ['Try a small piece of each. A weekend, a class, a borrowed one.', 'The perfect third option probably isn’t coming. Choose between the two.'],
        ['If one of them’s easy now and awful by the third week, cross it out.', 'Say no to the bad one again. It gets shorter every time.'],
        ['Say it goes wrong. What do you do the next morning? If you’ve got an answer, you can go ahead.', 'Got a bad feeling about one of them? Go and see that one in person.'],
        ['Forget which one’s sensible for a minute. Which one did you smile about?', 'Put the unlikely one on the list too, the one you’d really want. It’s only a list.'],
        ['What’s the one fact that would settle it? Find that out, and leave the rest alone until then.', 'Go and look at it again while it’s light out.'],
        ['Take the one you’d tell people about with your mouth full.', 'Pick the fun one. Nobody’s checking.'],
        ['Ask yourself at sixteen. That person had opinions.', 'The last choice doesn’t get to decide this one. What’s different now?'],
        ['Pick it, tell people, and order something nice.', 'Finish whatever’s half done first. It might only take an afternoon.'],
      ],
    },
    me: {
      label: 'me',
      lead: 'About you.',
      lines: [
        ['Do something you’ve never done, where nobody knows you. Be terrible at it.', 'Go and stand at the back with the other beginners. There’s always room at the back.'],
        ['Write a list of everything you can do, including the odd ones. Parallel parking counts.', 'Next time somebody asks how it’s going, tell them something other than “good.”'],
        ['Take an hour with nothing on. No music, no scrolling. See what you think about.', '“What’s wrong with me?” is a bad question. Try “what am I upset about?”'],
        ['Eat lunch. A real one, on a plate, sitting down.', 'Go and buy groceries. The kind you’d buy for a guest.'],
        ['Pick one thing you’ll do every day. Make it so small it’s embarrassing.', 'Take one day off from tracking anything. No steps, no calories, no list.'],
        ['Go back to something you used to do every week. It’s probably still on Thursdays.', 'Some of those rules came from somebody else. Find out who gave you the one about resting.'],
        ['Take yourself out. Get the table by the window.', 'Keep one evening this week that nobody else gets a piece of.'],
        ['Drink some water and keep going.', 'If it’s before six and it’s a worry, it can wait. Go back to bed.'],
        ['Think of one hard thing that’s behind you. Go and get it a cake.', 'Lie down for half an hour. The dishes can wait.'],
        ['Take yourself off somewhere quiet, and tell one person where you’ve gone.', 'Invite somebody over, even if the place is a mess. Especially then.'],
        ['Try the haircut. Hair grows back.', 'Some weeks are just bad weeks. Keep your appointments and eat some soup.'],
        ['How much sleep are you getting? Say the actual number.', 'One bad afternoon isn’t the whole week. Think of two that went fine.'],
        ['Lie on the floor for ten minutes. It’s surprisingly good down there.', 'Whoever’s always letting people go ahead ends up at the back. Get in line.'],
        ['You can stop liking a thing. There’s no paperwork.', 'Clear out one drawer. Keep only what you’d use this month.'],
        ['Get some outside, some company and some sleep. All three, before Sunday.', 'Swap it for something completely different for an hour. Literally anything else.'],
        ['Put something else within reach for the sad evenings. Tea, a phone number, a dog.', 'If there’s a streak going, tell someone the number. They’ll clap.'],
        ['Sit down, and don’t fix anything until you’ve eaten.', 'Cancel something this week, and let one person know why.'],
        ['Go easy this week. Early nights and short lists.', 'If somebody says something nice this week, don’t change the subject. Let them finish.'],
        ['Everybody’s head gets dramatic after dark. Nothing it says counts until morning.', 'Open the curtains. Do that before anything else.'],
        ['Go outside with no errand. Wave at a dog.', 'Have a nice afternoon, and don’t pay it back afterward.'],
        ['Take one “one day I’d like to” and put a date next to it.', 'Most people did what they could on about four hours’ sleep. Go easy on that one.'],
        ['Go and find a photo from five years ago. What’s better now?', 'Don’t start a big self-improvement plan right before a deadline.'],
      ],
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
  // Pair lines that say things are going well. They wait for a draw where both cards are upright.
  goodNews: ['0-19', '2-21', '3-17', '3-19', '3-21', '4-21', '5-21', '6-19', '7-21', '8-19', '8-21', '10-17', '10-19', '11-21', '12-19', '13-19', '14-19', '14-21', '16-19', '17-21', '19-21', '17-20', '9-21', '8-17', '12-21', '16-17', '20-21'],
  // The first thing to notice about all three together. tarot.js works out which of these are true of a
  // draw and says one. {card}, {first} and {second} become names, and {count} becomes "two" or "all three".
  //
  // `facing` and the last five depend on what's drawn on the 1909 cards. If the art changes, check them.
  looks: {
    // Upright cards that face left or right: what they're heading for, or what they've turned away from.
    facing: {
      0: { way: -1, toward: 'The Fool is strolling toward {card} with his chin up, and he hasn’t noticed it yet.', away: 'The Fool has his back to the other two and he’s on his way out. It’s tempting to go with him.' },
      9: { way: -1, toward: 'The Hermit is holding his lantern out toward {card}. Look there first.', away: 'The Hermit has his back to the other two. There’s a part of this you’ll need to think about alone.' },
      13: { way: 1, toward: 'Death is riding toward {card}. Whatever that one’s about won’t stay the way it is.', away: 'Death is riding away from the other two. That might have been the worst of it, back there.' },
      19: { way: 1, toward: 'The kid in the Sun is riding straight at {card} with both arms out. That’s the part to feel good about.', away: 'The kid in the Sun is already riding off ahead of the other two. Go with them. The other stuff will still be there.' },
      21: { way: -1, toward: 'The dancer in the World is looking back at {card}. It’s further behind than it feels.', away: 'The dancer in the World is looking the other way from the rest. That one’s finished, so leave it alone.' },
    },
    // One card the other way up from the rest, by where it landed: where you are, in the way, to try.
    oneReversed: [
      ['{card} is the only one upside down, and it’s in the first spot. Everything else here is standing up fine.', 'Two cards on their feet, and the first one on its head. Go easy on that one.'],
      ['{card} is in the way and it’s upside down. That usually means the problem’s smaller than it seems.', 'The thing in the way is upside down. It should be easier to move than it looks.'],
      ['The advice came up upside down, so take it slowly. Try a small version first.', 'Two fine, and the advice upside down. The obvious move might not be the best one here.'],
    ],
    oneUpright: [
      ['Everything’s upside down except {card}, and that’s the spot for where things are now. Start with what’s working.', 'The first card’s on its feet and the other two are on their heads. Start from the first one.'],
      ['The only upright card is {card}, and it’s the one in the way. Deal with that first and the rest gets easier.', 'The thing in the way is the only upright card. It’s a real problem, so give it some real time.'],
      ['The first two are upside down, and then {card} comes up straight. Listen to the advice in this one.', 'Only the advice came up the right way. Ignore the rest if you have to.'],
    ],
    allReversed: [
      'All three are upside down. That usually means slow going, so don’t plan too much this week.',
      'Every one of them is upside down. Fix one thing before starting another.',
      'Three reversed cards. Try turning the whole question around and asking it again.',
    ],
    allUpright: [
      'All three are the right way up. Things are moving, so let them.',
      'Nothing’s upside down. What you see is pretty much what’s going on.',
      'Three upright cards. You don’t need to dig for a hidden meaning in this one.',
    ],
    // The numbers on the cards.
    rising: ['They came up in order, low to high. So this happens, then this, then this. No skipping.', 'The numbers climb from left to right. Take it one step at a time, in that order.'],
    falling: ['The numbers run backwards. There may be something to go back and finish.', 'The numbers count down. Something’s wrapping up, so leave new projects for later.'],
    neighbors: ['{first} and {second} live next door to each other in the deck. They talk. Treat them as one problem.', '{first} and {second} come one after the other in the deck. Finish with the first before starting on the second.'],
    // Which third of the deck they're from: 1 to 7, 8 to 14, 15 to 21.
    early: ['All three from the front of the deck. That’s bosses, parents, crushes, jobs. You know, people.', 'Nothing past number seven. This is all about other people and what they want from you by Friday.'],
    middle: ['All three are from the middle of the deck, and those are the thinking ones. Take some time alone with this.', 'All from the quiet middle of the deck. You won’t find this one out by asking around.'],
    late: ['All three are from the back of the deck, where the big changes are. Clear some time this week.', 'The big ones, all three. Give yourself more than a weekend for this.'],
    oneOfEach: ['One from the front of the deck, one from the middle, one from the back. This one touches a bit of everything.', 'One early, one middle, one late. How long has this been going on?'],
    // A hard card and a kind one.
    hardThenKind: ['{first} first, sorry. Then {second}. It’s worth getting through the one to get to the other.', '{first} is a rough card to see, but look what comes after it.'],
    kindThenHard: ['You get {first}, then {second}. Start with the good part and use it to get through the other.', '{second} is a hard one, but {first} is here too. Lean on that.'],
    twoHard: ['{first} and {second}, in one draw. People get up and leave the table for less. Relax, it mostly means something’s getting thrown out.', '{first} and {second} in the same draw. Somebody shuffle better next time.'],
    // What's in the pictures.
    angels: ['There’s an angel in {count} of these. Somebody’s trying to help. Let them carry something.', '{Count} of these have an angel in them. There’s more help around than it looks.'],
    animals: ['There’s an animal in {count} of these. Go with the gut on this one.', '{Count} of these have an animal in them. Be a bit more like that. Eat, nap, go outside.'],
    seated: ['{Count} of these are sitting down. Nobody here is in a hurry.', 'Lots of chairs. {Count} of these people are sitting down, and they’d like you to pull one up.'],
    suns: ['There’s a sun in {count} of these. That’s a good sign. Go outside if it’s nice out.', '{Count} of these have a sun in them. Whatever’s going well, do more of that.'],
    water: ['There’s water in {count} of these. So it’s a feelings one. Sorry.', '{Count} of these have water in them. You could cry about this, you know. People do.'],
  },
  // Said when a card comes back in a later draw. {card} becomes its name.
  cameBack: [
    '{card} came up last time too. There must be more to say about it.',
    '{card}, two draws running. Read that line twice.',
    '{card} again. Same card, new company.',
  ],
  cameBackTurned: [
    '{card} came up last time too, and it’s the other way up now. Something’s moved.',
    '{card} was here last time, facing the other way. Compare the two.',
  ],
  keepsComing: [
    '{card} keeps turning up. That’s {count} of the last {draws} draws, for what it’s worth.',
    '{card} again, for the {nth} time lately. You could just ask it what it wants.',
  ],
};
dispatchEvent(new Event('tarot:lines'));
