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
//
// `pairs` holds one line for every two cards that can turn up together, keyed by their numbers with
// the lower one first: '1-8' is the Magician and Strength.
window.tarotLines = {
  cards: [
    { // 0
      name: 'The Fool',
      here: {
        upright: [
          'A cliff, a small dog and a great mood. It’s the first day of something.',
          'He packed one bag and didn’t check the weather. New things start about like that.',
          'It’s all still an idea, and ideas weigh nothing. Look how he’s walking.',
        ],
        reversed: [
          'Careful and scared look the same from the outside. Which one is this?',
          'Upside down, he’s falling up. It’s a start, only with some panic in it.',
          'The bag’s by the door. The person is not by the door.',
        ],
      },
      snag: {
        upright: [
          'Nobody up here is looking down. Someone should mention the cliff.',
          'Packed for the fun part. Forgot the boring part.',
          'The dog’s been barking for a while now. What’s the dog’s point?',
        ],
        reversed: [
          'Waiting to feel ready takes ages. Nobody in this deck looks ready.',
          'It might be a curb. From up close a curb can look a lot like a cliff.',
          'A list of everything that could go wrong gets longer every time it’s read.',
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
          'Cup, sword, stick, coin. It’s all on the table already.',
          'One hand up, one hand down, everything within reach. Good place to begin.',
          'He hasn’t done the trick yet. Everyone’s still leaning in.',
        ],
        reversed: [
          'Great show. How are his feet?',
          'The table’s upside down and the tools have slid off somewhere. They’re not gone, they’re under the sofa.',
          'All the gear, still in the box. It’s a very nice box.',
        ],
      },
      snag: {
        upright: [
          'Talking about it feels a lot like doing it. That’s the trouble with talking.',
          'There’s always one more tool to buy first.',
          'Look how tidy that table is. Nobody’s made anything on it today.',
        ],
        reversed: [
          'Something here is a trick. It could be a shortcut somebody’s selling.',
          'A plan can be explained so well that nobody notices it hasn’t started.',
          'He’s pretending it’s easy. Nobody offers to help a man who makes it look easy.',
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
          'She has the whole answer in her lap, and she’s covered half of it with her sleeve.',
          'It’s quiet between those two pillars. Something’s known here that hasn’t been said.',
          'There’s a curtain, and there’s something behind the curtain. No hurry.',
        ],
        reversed: [
          'The curtain’s hanging the wrong way up and everybody can see a corner of it.',
          'A gut feeling and a pros and cons list have been left alone in a room together.',
          'It’s noisy in here for a card about listening.',
        ],
      },
      snag: {
        upright: [
          'Everybody’s guessing, because nobody’s asked.',
          'A secret takes up more room than it looks. It’s half of what’s on that chair.',
          'She isn’t going to bring it up first. She’d like that to be clear.',
        ],
        reversed: [
          'Too many opinions in the room, and the quietest one is the useful one.',
          'There’s a scroll with the answer on it, and it’s being used as a coaster.',
          'Waiting for proof can turn into a hobby.',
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
          'Wheat up to the knees, cushions, a stream. Something’s going well here.',
          'There’s plenty. Go and look in the fridge if that sounds unlikely.',
          'This card smells like bread. Something is nearly ready.',
        ],
        reversed: [
          'Everybody’s been fed except the cook.',
          'The stream’s a bit low this week. It happens to streams.',
          'Upside down, all the cushions fall off. Good excuse to get up.',
        ],
      },
      snag: {
        upright: [
          'That’s a very good couch. It’s hard to see over the back of it.',
          'So much weeding. The flowers are up, has anybody looked?',
          'It could always be nicer. It could also be finished.',
        ],
        reversed: [
          'Hovering. Whatever’s growing down there would like some light.',
          'Giving people the thing they didn’t ask for is still a lot of work.',
          '“It’s no trouble,” said somebody, carrying all the plates.',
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
          'Four stone rams and a man who’s sure. Something here is solid.',
          'It took ages to build, and it holds.',
          'Everything has a place in this one. Even the beard looks organized.',
        ],
        reversed: [
          'Somebody’s gripping the wheel too hard. Check the knuckles.',
          'There’s a rule for everything here. Half of them are about one guy who left.',
          'The throne’s on its head. So who’s in charge today, exactly?',
        ],
      },
      snag: {
        upright: [
          'He’s wearing armor to a meeting.',
          'A good system with one person who understands it. What happens when they’re on vacation?',
          'The plan used to be a way of getting there. Look, now it’s got its own chair.',
        ],
        reversed: [
          'Nobody’s in charge. It’s not even a secret.',
          'Everyone’s waiting for somebody to say “okay, let’s start.”',
          'Being helped looks a lot like losing, if you’re sitting on that throne.',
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
          'There’s a proper way to do this, and somebody wrote it down.',
          'Two students, one teacher, a set of keys. Somebody here has done this before.',
          'This is the card for hearing an old teacher’s voice while chopping an onion.',
        ],
        reversed: [
          'The rule book’s upside down and it reads about the same.',
          'Like an old school jacket. It still goes on, sort of.',
          'One of those students at the front has stopped taking notes.',
        ],
      },
      snag: {
        upright: [
          'Waiting for permission from a man who’s posing for a picture.',
          'Step nine, step ten. What was this for again?',
          'These are very good instructions, for a slightly different piece of furniture.',
        ],
        reversed: [
          'Starting from scratch is noble. Somebody finished this part years ago, though.',
          'One bad step isn’t the whole recipe.',
          'Nobody wants to ask, because he’d say “I told you so.” He would, too.',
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
          'He’s looking at her. She’s looking at the angel. Somebody should say something.',
          'Two people, no pockets. Nothing’s hidden in this one.',
          'There’s a choice here, and there’s a person in the choice.',
        ],
        reversed: [
          'Everybody’s being very polite. It’s awful.',
          'One person’s doing the work. It’s supposed to take two.',
          'Upside down, the angel’s at the bottom, trying to hold everyone up.',
        ],
      },
      snag: {
        upright: [
          'Two trees, and the snake’s only in one of them. It can’t be both trees.',
          'Asking everybody else which one they’d choose. They don’t have to live with it.',
          'Somebody here wants the other one to guess. People are terrible at guessing.',
        ],
        reversed: [
          'Not picking is a slow way of picking.',
          'A yes that never made it onto the calendar.',
          'Looking back at the other one after choosing. It always looks good from there.',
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
          'A city behind him, stars overhead, nobody in the way. It’s moving.',
          'Two sphinxes, no reins, straight ahead anyway. It’s working. Nobody’s sure how.',
          'Somebody in this picture has a look on his face, and people are getting out of the way.',
        ],
        reversed: [
          'Lots of driving. About a block, if we’re measuring.',
          'The cart’s on its roof and the wheels are still going round.',
          'The keys are in one hand. The other hand is looking for the keys.',
        ],
      },
      snag: {
        upright: [
          'Fast enough that nobody’s checking the map.',
          'It’s turned into a race. Who else is running?',
          'He can’t hear a thing over those wheels. The turn was back there.',
        ],
        reversed: [
          'One sphinx wants left and one wants right.',
          'Waiting for the sphinxes to agree with each other first. They’re sphinxes.',
          'The left blinker’s on and the whole thing is turning right.',
        ],
      },
      try: {
        upright: [
          'Keep going. Look straight ahead, and rest when you get there.',
          'Finish the part in front of you before you look at the next part.',
          'Do the hard part before lunch.',
        ],
        reversed: [
          'Stop the cart. Pick one direction, then start again.',
          'Take the slower road for a while. You’ll still get there.',
          'Pull over and eat something. Nobody drives well like this.',
        ],
      },
    },
    { // 8
      name: 'Strength',
      here: {
        upright: [
          'She’s got her hands on a lion and flowers round her waist. It’s going okay.',
          'Somebody’s staying calm here, and it’s taking all of it.',
          'Nobody’s shouting in this picture. Look how much is getting done.',
        ],
        reversed: [
          'Worn out isn’t lazy. They get mixed up from the outside.',
          'The lion’s on top in this one. It’s mostly just heavy.',
          'This is the card for crying at a commercial that wasn’t about anything.',
        ],
      },
      snag: {
        upright: [
          'From across the field it looks like she doesn’t need help.',
          'A hint that gentle might just sound like a nice thing to say.',
          'Say “it’s fine” sweetly enough and somebody will bring another lion.',
        ],
        reversed: [
          'Wrestling it. It’s a lion.',
          'Being angry about being tired is a second job.',
          'Asking for help means somebody finds out. That’s the lion.',
        ],
      },
      try: {
        upright: [
          'Go gently. Put a hand on the lion and take your time.',
          'Stay calm a little longer than the other person does.',
          'Talk to it like you’d talk to a nervous dog.',
        ],
        reversed: [
          'Rest first. The lion will still be there after a nap.',
          'Admit that it’s hard. That alone will take some weight off.',
          'Let somebody see you not coping. Pick someone who’ll put the kettle on.',
        ],
      },
    },
    { // 9
      name: 'The Hermit',
      here: {
        upright: [
          'Snow, a lantern, no signal. Somebody needed a bit of quiet.',
          'From up here the whole mess is about the size of a plate.',
          'He took the long way on purpose.',
        ],
        reversed: [
          'It’s been a long winter up on that mountain.',
          'Quiet’s lovely. There’s a point where it’s just an empty room.',
          'The lamp’s upside down and he’s still carrying it around. Company would help.',
        ],
      },
      snag: {
        upright: [
          'Looking for the perfect answer, alone, in the dark, with one lamp.',
          'All worked out, and nobody’s been told.',
          'They’ve started eating down there. It smells good.',
        ],
        reversed: [
          'Staying in is easier than explaining last time.',
          'The group chat’s gone quiet. Somebody has to go first.',
          'The hood’s up, so nobody’s sure he heard.',
        ],
      },
      try: {
        upright: [
          'Take an evening alone with it. You only need to see the next few steps.',
          'Turn your phone off for an hour. Let the first few thoughts go by.',
          'Go somewhere with no signal, and take a sandwich.',
        ],
        reversed: [
          'Come down the mountain. Text somebody back.',
          'Sit with somebody. You don’t have to talk about it.',
          'Go to the thing for half an hour. Keep your coat on if it helps.',
        ],
      },
    },
    { // 10
      name: 'Wheel of Fortune',
      here: {
        upright: [
          'It’s all moving, and nobody in the picture is pushing.',
          'Something’s on its way up. It has a jackal’s head, but it’s on its way up.',
          'One green light, then another one. Don’t slow down to wonder about it.',
        ],
        reversed: [
          'The toast, the train, the email, the rain. It’s just one of those.',
          'Bottom of the wheel. It’s a real place, and people do leave it.',
          'The wheel’s stuck. Listen, it’s making that noise.',
        ],
      },
      snag: {
        upright: [
          'Luck’s been given a job, and luck doesn’t do jobs.',
          'Waiting to see where it stops. It doesn’t really stop.',
          'It worked by accident once, and now it’s being called a strategy.',
        ],
        reversed: [
          'It already changed. Some of the mail is still going to the old address.',
          'Last year isn’t taking visitors.',
          'Same forecast as an hour ago. Same forecast as the hour before that.',
        ],
      },
      try: {
        upright: [
          'When things turn your way, go with them, and put a little aside.',
          'Take the chance that’s in front of you, even if it isn’t the one you ordered.',
          'Buy the ticket while it’s cheap.',
        ],
        reversed: [
          'Look after the small things you control and let the rest turn.',
          'Wait this one out. Do the dishes, answer the email, get some sleep.',
          'Do the next small thing, and then have a snack.',
        ],
      },
    },
    { // 11
      name: 'Justice',
      here: {
        upright: [
          'She’s got the scales out and one shoe showing. She’s ready to hear it.',
          'Bill’s here. It’s about what anyone would expect.',
          'This one’s about the facts. Most of them are on the table. Most.',
        ],
        reversed: [
          'It isn’t fair. The card agrees.',
          'The scales are upside down and everything’s rolled under the bench.',
          'Somebody was found guilty in a trial they weren’t invited to.',
        ],
      },
      snag: {
        upright: [
          'Keeping score. Even the winner has to carry the scoreboard.',
          'Wanting it fair and wanting it over are pulling in different directions.',
          'There’s a won argument sitting on the bench, and nobody’s come to collect it.',
        ],
        reversed: [
          'A part of the story’s been left out. It’s usually a small part.',
          'Harder on one side of the scale than the other. Whose side?',
          'It’s always the other lawyer who gets the good chair.',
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
          'He’s hanging by one foot and he looks fine. Give it a second, it’s a funny view.',
          'Nothing’s happening. It’s that kind of card.',
          'Everybody else is rushing around, and this one’s watching a pigeon.',
        ],
        reversed: [
          'Turn him over and it looks like he’s dancing. So he can come down now.',
          'On hold for so long that the music’s starting to sound good.',
          '“Let’s wait and see.” There’s been a lot of waiting. What’s there to see?',
        ],
      },
      snag: {
        upright: [
          'Somebody’s giving something up here. Does the other person know?',
          'From a distance, patient looks a lot like agreeing.',
          'Nobody asked how long the waiting was supposed to take.',
        ],
        reversed: [
          'Holding out for a sign. This is a card with a man tied to a tree, so.',
          'Call it a sacrifice, sure. Did anyone ask for it?',
          'Coming down means everyone will ask how it was up there.',
        ],
      },
      try: {
        upright: [
          'Leave it alone for a week, then look at it upside down.',
          'Do nothing for a day, on purpose.',
          'Let the phone ring. Look out of the window like it’s your job.',
        ],
        reversed: [
          'Get down from there. The knot was never that tight.',
          'Pick a date. If nothing’s changed by then, go.',
          'Ask them straight out if it’s happening. Then go home either way.',
        ],
      },
    },
    { // 13
      name: 'Death',
      here: {
        upright: [
          'Something’s finishing. It’s got a nice horse, at least.',
          'Look past the horse. The sun’s coming up between those two towers.',
          'Clearing out. There’s a floor under there!',
        ],
        reversed: [
          'The horse has been and gone, and somebody’s still holding the door.',
          'This one’s reading the last chapter very slowly.',
          'The old key’s still on the ring. It doesn’t open anything.',
        ],
      },
      snag: {
        upright: [
          'Saying goodbye, then standing in the doorway for an hour.',
          'Everyone wants to skip to the part where it doesn’t hurt.',
          'Being brave about it means nobody brings a casserole.',
        ],
        reversed: [
          'Hard to open the new front door with both arms full of the old apartment.',
          'The box is still in the hall. Throwing it out would make it official.',
          'Fix it up a little, and a little more, and it never has to be over.',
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
          'Nearly. A bit more, a bit less, nearly.',
          'One foot in the water, one on the grass. It’s a good mix.',
          'Nobody’s spilled anything yet. Look how slowly it’s going.',
        ],
        reversed: [
          'Both cups are full and it’s still pouring. There’s going to be a puddle.',
          'Two halves of a life have met in the hallway, and neither one’s backing up.',
          'A whole week’s worth on Monday makes for a long Tuesday.',
        ],
      },
      snag: {
        upright: [
          'Another pinch, another stir. At some point it’s soup.',
          'Keeping the peace. The peace isn’t paying rent.',
          'Everyone’s been asked if it needs salt. It’s fine. It was fine.',
        ],
        reversed: [
          'Two things that don’t mix, and now it’s gone a funny color.',
          'All in, burned out, all in again. It’s a very tiring circle.',
          'Being calm at someone isn’t the same as being calm.',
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
          'It’s got a grip. Some of it’s really fun, that’s the trouble.',
          '“Just this once” is about to have a birthday.',
          'Those chains are loose. Look closely, they’d lift right off.',
        ],
        reversed: [
          'The chain’s on the floor. That’s a good place for it.',
          'Something with a hold is losing it, a finger at a time.',
          'A whole day without it, and nobody noticed till dinner.',
        ],
      },
      snag: {
        upright: [
          'A bad habit’s easy to keep. Stopping would need explaining.',
          'It used to be a treat. When did it turn into a Tuesday?',
          'Everybody in this picture could leave. Nobody’s mentioned it.',
        ],
        reversed: [
          'One last look. It’s never that good, and it’s never the last one.',
          'The shortcut’s still saved on the phone.',
          '“I’m over it,” to everyone, and now it’s hard to say otherwise.',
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
          'Crash. Or give it a minute.',
          'The top’s come off. It was mostly paint up there anyway.',
          'Well, that’s out in the open now. The whole hill heard.',
        ],
        reversed: [
          'It’s wobbling. Everyone’s being very polite about the wobble.',
          'Tiptoeing around it. It’s murder on the calves.',
          'Upside down, they’re falling back in through the windows. It’s not over, it’s just quieter.',
        ],
      },
      snag: {
        upright: [
          'It’s still shaking. Don’t count anything yet.',
          'Looking through the rubble for someone to blame. It’s mostly rubble.',
          'There isn’t a roof, and somebody’s sweeping.',
        ],
        reversed: [
          'One person with their back against the wall so it won’t come down. How’s the back?',
          'There was a crack, and then somebody turned the music up.',
          '“It’s always made that noise.”',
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
          'Take the heavy stuff off the shelf before you fix the shelf.',
        ],
      },
    },
    { // 17
      name: 'The Star',
      here: {
        upright: [
          'The storm’s gone through. There’s a pond, some stars, and nobody’s in a hurry.',
          'Mending, slowly, in the wrong order. It still counts.',
          'There’s a bird in the tree back there. Things are starting up again.',
        ],
        reversed: [
          'The jugs are empty and the stars are still up there, being no help.',
          '“It’ll work out,” people say. Who told them?',
          'Going through the motions. It still gets water to the grass.',
        ],
      },
      snag: {
        upright: [
          'All that wishing, and there’s a jug right there.',
          'A big dream with nothing in it for Tuesday.',
          'Waiting for the old self to come back. There might be a new one on the way.',
        ],
        reversed: [
          'Decide it won’t work, and it’s easy to miss it working.',
          'Somebody says something nice, and there’s an argument.',
          'Hopes kept so low that people trip on them.',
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
          'Everything looks odd in this light. That bush isn’t a man.',
          'Half a story, and the dark’s filling in the rest. It’s not writing a comedy.',
          'A dog, a wolf and a lobster have all shown up. Nobody knows what’s going on.',
        ],
        reversed: [
          'The fog’s going. It’s the same road it always was.',
          'It’s nearly morning in this one. Half of that was real and half of it was two a.m.',
          'The dog’s stopped howling. Listen.',
        ],
      },
      snag: {
        upright: [
          'Scary things are mostly scary because the light’s off.',
          'A bad feeling isn’t a file folder. Careful what goes in it.',
          'That’s only one side of the conversation, and it’s being read in a mean voice.',
        ],
        reversed: [
          'What happened and what might have happened have gotten mixed up in the wash.',
          'It’s fine. The news just hasn’t reached the stomach yet.',
          'Checking a true thing for tricks. It’ll hold up.',
        ],
      },
      try: {
        upright: [
          'Don’t decide tonight. Keep walking and wait for daylight.',
          'Ask the plain question. It beats guessing.',
          'Write down what you know in one column and what you’re guessing in the other.',
        ],
        reversed: [
          'Turn on the light and check. It’s probably a coat on a chair.',
          'Say what scared you out loud. It’ll sound smaller.',
          'Sleep with the window open a bit and ask again at breakfast.',
        ],
      },
    },
    { // 19
      name: 'The Sun',
      here: {
        upright: [
          'It’s good! It’s actually just good.',
          'A kid on a horse, no saddle, no plan, having the best day.',
          'Four sunflowers looking over a wall to see what the fuss is about.',
        ],
        reversed: [
          'It’s a nice day out there. The blinds are down.',
          'Something went right and got about four seconds.',
          'The sun’s still in the picture. It’s just at the bottom, being modest.',
        ],
      },
      snag: {
        upright: [
          'One thing’s wrong, and nobody wants to be the one to say it at a party.',
          'Being this cheerful can make it hard for other people to speak up.',
          'It’s bright enough that nobody can see who isn’t enjoying it.',
        ],
        reversed: [
          'Looking for the catch. Some things don’t come with one.',
          '“I can’t complain.” Fine, but is it good?',
          'Good news, kept in a drawer until it’s certain.',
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
          'Somebody’s blowing a trumpet right over the bed.',
          'It’s calling again, and it’s on silent.',
          'This is the card for finding an old photo and not hating it.',
        ],
        reversed: [
          'That’s been over for ages. The yelling’s still going.',
          'The perfect comeback, five years late, in the shower.',
          'Graded in red pen. Nobody asked for it to be graded.',
        ],
      },
      snag: {
        upright: [
          'There’s a path worn in the grass from going back over it.',
          'Waiting for a bigger sign. It’s a trumpet. It’s got a flag on it.',
          'A very clean kitchen, and the thing still isn’t done.',
        ],
        reversed: [
          '“What trumpet?”',
          'Asking forgiveness from someone who’s forgotten all about it.',
          'Everyone else in this picture has climbed out of the box already.',
        ],
      },
      try: {
        upright: [
          'Answer the call. Forgive what you can on the way.',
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
          'There’s a wreath and there’s dancing. Something’s done, or it’s Thursday and it’ll be done by Friday.',
          'The whole thing fits in the frame. It’s bigger than it looked from inside.',
          'Four faces in the corners, all watching somebody finish.',
        ],
        reversed: [
          'Nearly done. The last bit’s the dull bit, of course it is.',
          'Ninety percent. It’s been ninety percent for some time.',
          'Everything’s packed except the one drawer.',
        ],
      },
      snag: {
        upright: [
          'What comes after this? The card stops here, it doesn’t say.',
          'Do a thing well and people ask for it again.',
          'Finishing leaves both hands empty. It’s a strange feeling, hands.',
        ],
        reversed: [
          'There’s one loose end. It’s right there on the stairs.',
          'If it’s never finished, nobody can ask what’s next.',
          'Another page, so there’ll be another page.',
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
    '0-2': 'She knows how this turns out. She’s not going to tell you, and you’d only be annoyed if she did.',
    '0-3': 'Eat before you go. The Empress isn’t trying to stop anyone, she just knows about hungry people and decisions.',
    '0-4': 'The Emperor would like to see a plan. Write three lines on the back of a receipt and wave it at him.',
    '0-5': 'Fine, skip the lecture. But read the page about the cliff.',
    '0-6': 'Jumping isn’t the same as choosing. It feels the same for about a day.',
    '0-7': 'One of these cards has a destination and the other one has a dog. Honestly, could go either way.',
    '0-8': 'Dog in one card, lion in the other. Work out which one this is before you put your arm in.',
    '0-9': 'The Hermit was a Fool once. Terrible shoes. Went anyway.',
    '0-10': 'Some of this is dumb luck. Take it, luck doesn’t ask to see your résumé.',
    '0-11': 'Before you go, what does it cost? Say an actual number.',
    '0-12': 'One’s about to fall and the other’s been upside down since Tuesday. He’s fine. He says it’s fine.',
    '0-13': 'Hard to start one party while you’re still hosting the last one.',
    '0-14': 'Half. Whatever amount you were about to say, half.',
    '0-15': '“I could stop whenever I want.” Okay, Thursday. See what happens.',
    '0-16': 'The tower’s down, the Fool’s walking off with one bag, and nobody’s asked him to go back for the lamp.',
    '0-17': 'Nice night for it. Start small, start badly, start before you’ve told everyone.',
    '0-18': 'Heading out in the dark with a worried dog. Listen to the dog.',
    '0-19': 'You get to be bad at this and have a great time. That’s an actual option.',
    '0-20': 'That noise isn’t the neighbors. It’s for whoever’s nearest the cliff.',
    '0-21': 'Last card, first card. Get good at something, then go and be terrible at something else.',
    '1-2': 'He talks and she waits. Leave a gap this time and see who fills it.',
    '1-3': 'The seeds are in. Leave them alone, nobody ever hurried one up by staring.',
    '1-4': 'Nobody doubts you can do it. They’d like to know which day.',
    '1-5': 'Learn it the boring way first. Then you can show off.',
    '1-6': 'The Magician could sell anybody either one. Don’t ask the salesman.',
    '1-7': 'Hang on, did you pack the charger?',
    '1-8': 'Look above their heads. Same loop, a sideways eight, on both of them. It goes round and comes back, same as practice does.',
    '1-9': 'Shut the door and make it ugly first. Nobody has to see this version.',
    '1-10': 'He thinks he’s running the show. Look at the size of that wheel.',
    '1-11': 'Roll up your sleeves, all the way, so everyone can see. If there’s nothing up there you’ll be fine.',
    '1-12': 'One’s got his hands full. The other’s got his behind his back, and he’s the one with the halo.',
    '1-13': 'That trick’s done. The horse has seen it.',
    '1-14': 'Taste as you go. Forget the audience, they’re not drinking it.',
    '1-15': 'One hand up, one hand down. Now look at the Devil. Same pose. Ask yourself who’s been copying who.',
    '1-16': 'You can’t talk a building back up. Grab a box.',
    '1-17': 'There’s effort, and there’s more effort. She’s sitting by a pond.',
    '1-18': 'Whatever you signed last night, read it again in daylight.',
    '1-19': 'Do this one out in the open where people can see your hands.',
    '1-20': 'All right, he’s good at it. Good at it for what, though?',
    '1-21': 'He holds up one wand. She’s got two and she’s dancing. Give him a few years.',
    '2-3': 'One’s hiding something and one’s obviously pregnant. People can count.',
    '2-4': 'You don’t owe him a reason yet. “I just know” is a full sentence.',
    '2-5': 'Some of what’s behind that curtain came from a teacher. Hard to tell which bits anymore.',
    '2-6': 'Two people with nothing to hide, and one who’s half behind a curtain. Which card is this about?',
    '2-7': 'Ten minutes in a chair. Then you can have the keys back.',
    '2-8': 'Neither of them has raised her voice once. Everybody’s doing what they say.',
    '2-9': 'God, the two quietest people in the deck. Somebody say something.',
    '2-10': 'It’s come around before. It had different furniture.',
    '2-11': 'One of them just knows and the other one needs it in writing. Get it in writing.',
    '2-12': 'That’s a lot of waiting for three cards. Give it till Sunday.',
    '2-13': 'Some endings aren’t a surprise. The surprise is how much of a surprise they aren’t.',
    '2-14': 'There’s no recipe for this one. Stick a toe in.',
    '2-15': 'Is it a fun secret, or the kind that keeps people up? No need to say.',
    '2-16': 'Somebody in this building heard the plaster cracking and was too polite to bring it up.',
    '2-17': 'Go on, tell someone. Pick the friend who doesn’t give advice.',
    '2-18': 'Moon at her feet, moon in the sky, moon everywhere. Trust the gut, but not after wine.',
    '2-19': 'Take it outside and look at it. It’s smaller than it was in the drawer.',
    '2-20': 'It was loud enough the first time. The trumpet’s just being polite about it.',
    '2-21': 'There’s a comfy chair outside that door. The door’s open, though. Go in.',
    '3-4': 'One of them brings soup and one of them brings a spreadsheet. Which one hasn’t been invited in a while?',
    '3-5': 'The Empress goes by season and the Hierophant goes by the book. The tomatoes don’t read.',
    '3-6': 'Lovely garden. Who’s watering it? No, say a name.',
    '3-7': 'It’s not going to grow faster because somebody’s double-parked.',
    '3-8': 'One of them’s calm and one of them brings snacks. If that’s all one person, it’s two jobs.',
    '3-9': 'You can love a full house and still go sit in the car for a bit.',
    '3-10': 'Bad year for tomatoes. It happens, and she’s planting again anyway.',
    '3-11': 'Nobody’s keeping count. Okay, but what’s it up to?',
    '3-12': 'Somebody save that man a plate.',
    '3-13': 'The field gets cut. It looks awful for a while. Then it’s a field again.',
    '3-14': 'That was generous. It was also a bit much.',
    '3-15': 'Enjoy it! Then check whose card is on the tab.',
    '3-16': 'It took one night to come down and it’ll take months to put right. Go at her speed, she’s done this before.',
    '3-17': 'Water behind one, water in front of the other. Go and stand near whoever fills the jug.',
    '3-18': 'Stuff grows at night. Leave it alone and go to bed.',
    '3-19': 'This is the bit where you sit down and look at the garden. Actually sit. In a chair.',
    '3-20': 'Yes, get up. Breakfast first, though.',
    '3-21': 'That wreath had to grow somewhere. Somebody watered it.',
    '4-5': 'Two men in big chairs telling you how it’s done. You’re allowed to leave the meeting.',
    '4-6': 'Ask before you announce it. It goes in that order.',
    '4-7': 'Somebody’s at home holding the plan. Text them.',
    '4-8': 'He’s got armor on under that robe. She’s got a flower belt and a lion. Guess who’s sleeping better.',
    '4-9': 'Take a day off from being the responsible one. They’ll cope. It might be annoying how well they cope.',
    '4-10': 'Solid stone, that throne. The wheel’s going to clip it anyway.',
    '4-11': 'Sure, you can. Is it fair, though? Someone’s about to ask, so get there first.',
    '4-12': 'He hasn’t bent a knee in years. The other one’s bent like a pretzel and doing better.',
    '4-13': 'There’s a king flat on his back under that horse. Crown’s come off and everything. Write down your passwords.',
    '4-14': 'Follow the recipe until it tastes wrong. Then follow your tongue.',
    '4-15': 'Ask yourself who’s in charge after ten at night. It isn’t him.',
    '4-16': 'Go and look at the foundations. Take a flashlight, and don’t bring anyone who’ll say it’s probably fine.',
    '4-17': 'Nothing grows on those hills behind him. She’s got a jug. Let her at it.',
    '4-18': 'He wants a yes or a no and the Moon’s giving him a shrug. Plan for the shrug.',
    '4-19': 'That kid isn’t even wearing shoes. Take the afternoon.',
    '4-20': 'The Emperor outranks nearly everyone here. He doesn’t outrank that.',
    '4-21': 'Hats off to the boring parts. The boring parts held the whole thing up.',
    '5-6': 'So is this official or what? Somebody’s aunt is going to ask.',
    '5-7': 'Class is over. The cart’s outside. Go.',
    '5-8': 'You can’t read your way into this one. Put your hands on it.',
    '5-9': 'Take the sermon for a walk and work out which parts still sound true outdoors.',
    '5-10': '“We’ve always done it this way.” Give it a minute.',
    '5-11': 'It’s in the rules and it still stinks. Both of those can go in the complaint.',
    '5-12': 'The students are on their knees and that guy’s hanging by his foot. He’s the one with the halo.',
    '5-13': 'That’s a bishop in front of the horse, hands together, asking nicely. The horse is still coming.',
    '5-14': 'Somebody’s grandmother has the recipe written down and has never once followed it.',
    '5-15': 'Put those two cards side by side. Same pose, same pair standing at his feet. Check who’s giving the advice.',
    '5-16': 'The roof’s off and he’s still on page twelve.',
    '5-17': 'You won’t find it indoors. Shoes on.',
    '5-18': 'Nobody knows. The man in the big hat doesn’t know either, he’s just got a good voice.',
    '5-19': 'Nobody needs to understand it any better. Go and play.',
    '5-20': 'Good students wait to be called on. That’s the call. So, what do you want?',
    '5-21': 'The student finishes and somebody hands him the chair. Is there anyone a few steps behind who’d like a hand?',
    '6-7': 'Pick. The car’s running and there’s someone behind you.',
    '6-8': 'The falling part’s easy. Then somebody has to take the bins out for forty years.',
    '6-9': 'Company, and also for everyone to leave. Both at four in the afternoon.',
    '6-10': 'Think of the day you nearly didn’t go somewhere. Funny thing, a wheel.',
    '6-11': 'Say what you’re expecting, out loud, in dull words. Dates. Money. Who’s driving.',
    '6-12': 'If they never thanked you, would you still have done it? Careful, that’s a real question.',
    '6-13': 'The other option doesn’t die, exactly. You just stop getting its mail.',
    '6-14': 'Slow down, it isn’t going anywhere. Or if it is, slowing down’s a good way to find out.',
    '6-15': 'Same two people in both cards. In one of them they’ve got tails. Work out when that happened.',
    '6-16': 'When it all came down, who was standing next to you? Keep that one.',
    '6-17': 'She’s not looking up at the stars at all. She’s busy with the water.',
    '6-18': 'It’s possible to invent a whole person out of three texts. Ask them something.',
    '6-19': 'Look at the two of them, out in the sun. Gross. Good for them.',
    '6-20': 'If it were today, would you pick it again? Time how long that takes to answer.',
    '6-21': 'She’s dancing by herself in there and she looks fine. It’s allowed.',
    '7-8': 'He’s got no reins and she’s got no leash. It’s all in the talking.',
    '7-9': 'Turn the engine off. The Hermit can hear you from up there.',
    '7-10': 'The steering’s fine. The road’s moving, that’s all.',
    '7-11': 'Win it in a way you’d be okay telling at dinner.',
    '7-12': 'Third gear with the handbrake on. Pick one.',
    '7-13': 'Let the horse go past. Nobody wants to race that horse.',
    '7-14': 'You’d get there in one piece if you drove like you had soup in the back.',
    '7-15': 'Check who’s got the wheel. No, look properly.',
    '7-16': 'Tower. Dead ahead. Look up from the dashboard.',
    '7-17': 'Those are stars on his canopy. There was a reason for all this driving, once. What was it?',
    '7-18': 'No streetlights on that road. Slow down.',
    '7-19': 'Nobody’s timing the kid on the horse.',
    '7-20': 'You can’t hear a thing over those wheels. Stop for a second, someone’s calling you.',
    '7-21': 'This is it, this is the place. You can turn the engine off.',
    '8-9': 'One’s got her hands on it and one’s watching from a mountain. Try the middle of the room.',
    '8-10': 'It’s going to turn whether you flinch or not. So unclench your jaw.',
    '8-11': 'Fair’s fair. You could still be nice about it.',
    '8-12': 'One holds on and the other one lets go. Holding on is the famous one. Try the other thing.',
    '8-13': 'Let it end and don’t make a scene. You can make one later, in the car.',
    '8-14': 'You couldn’t get a rise out of either of these two. Shouting won’t work here.',
    '8-15': 'She calls hers by name and scratches it under the chin. What’s yours called?',
    '8-16': 'Hold it together until everyone’s out. Then go fall apart somewhere with snacks.',
    '8-17': 'Somebody can put the lion down now. There’s a pond right there for sore arms.',
    '8-18': 'It’s howling. It isn’t biting. Sit with it a while.',
    '8-19': 'The lion’s asleep in the sun with its feet in the air. Leave it. Leave it!',
    '8-20': 'Who decided who gets to be the strong one? Is there a form for changing it?',
    '8-21': 'There’s a lion in the corner of that card, looking pleased with itself. It’s come a long way since card eight.',
    '9-10': 'From up there it’s a bicycle wheel. Go up for a day.',
    '9-11': 'There’s thinking about it, and there’s thinking about having thought about it. Answer.',
    '9-12': 'Two men went off to find themselves. One of them could at least call his mother.',
    '9-13': 'It gets quiet after. The first week that’s horrible, and then one morning it’s just quiet.',
    '9-14': 'Add one person. Not a party. One.',
    '9-15': 'Too long alone with that voice and it starts to sound reasonable. Call somebody.',
    '9-16': 'The Hermit had already moved out. He sends his regards.',
    '9-17': 'One guy with a lantern, and then the whole sky comes on. There’s always somebody else up.',
    '9-18': 'Bad road, no lights. Good thing he does this every night.',
    '9-19': 'You can turn the lamp off, it’s noon. Go find the others.',
    '9-20': 'They had to send a trumpet up the mountain to get him. It must be a good party.',
    '9-21': 'Found it! Now somebody has to come down and explain it to people.',
    '10-11': 'Nobody earns all of it. The good or the bad. Sit with that one.',
    '10-12': 'He’s the only person here not trying to win something. Great view, too.',
    '10-13': 'This part comes around again. That part doesn’t. Sort out which is which before you go calling anyone.',
    '10-14': 'Nudge it. Then nudge it again. That’s the whole job today.',
    '10-15': 'It feels like the next one’s going to pay out. It always feels like that, they built it that way.',
    '10-16': 'Keep a bag by the door and get on with your life.',
    '10-17': 'Some things get better and nobody knows why. Don’t poke at it.',
    '10-18': 'Everything’s moving and nobody can see which way. Hold on to something bolted down.',
    '10-19': 'Go buy an ice cream. That’s it, that’s the reading.',
    '10-20': 'It’s nobody’s fault. It’s still somebody’s turn.',
    '10-21': 'Look in the corners. The same four faces in both cards. All that going around in circles was going somewhere.',
    '11-12': 'Would you tell a friend to put up with this?',
    '11-13': 'Account closed. Nobody owes anybody. You can delete the spreadsheet.',
    '11-14': 'It doesn’t have to be even. Is it any good?',
    '11-15': 'Page four. Read page four.',
    '11-16': 'That wasn’t lightning. That was an invoice.',
    '11-17': 'Make the call, feel bad about it, and still get eight hours. People do it.',
    '11-18': 'A shadow and a bad feeling. Come back when there’s a receipt.',
    '11-19': 'Braced for bad news, and it’s somebody bringing cake.',
    '11-20': 'Go over it once. After that it’s a rehearsal for a trial nobody’s holding.',
    '11-21': 'It adds up. It’ll add up tomorrow too. Close the laptop.',
    '12-13': 'Somebody wanted to be told when it was over. Hi.',
    '12-14': 'Nobody’s rushing you. It’s a bit eerie, actually.',
    '12-15': 'He tied that rope himself. Those two just never looked down. Which one’s yours?',
    '12-16': 'If the building tips over, the man who’s already upside down has the best seat.',
    '12-17': 'Give a thing up and something else turns up. It’s never the same thing, and it takes a while to like it.',
    '12-18': 'One’s upside down and one’s in the dark. Find someone who’s had lunch and ask them.',
    '12-19': 'Good idea. It’s sunny out. Come down and do something about it.',
    '12-20': 'All that waiting for a call, and it’s ringing. Pick up!',
    '12-21': 'Turn him the right way up and look at the legs. It’s her dance. He was practicing.',
    '13-14': 'Something ends and then you have to learn how much coffee to make for one.',
    '13-15': 'One of them’s holding the door for you. The other one just remembered a funny story.',
    '13-16': 'He knocks, at least. The other one comes in through the roof.',
    '13-17': 'It’s sad. It’s also a lot of sky.',
    '13-18': 'It ended. The rest is just three in the morning, doing all the voices.',
    '13-19': 'There’s a tiny sun coming up behind that horse. Go look. And now here’s the big one.',
    '13-20': 'You can have one day in bed. Then there’s a trumpet.',
    '13-21': 'Goodbye in one hand and cake in the other. It’s that kind of party.',
    '14-15': 'There’s none of it, there’s all of it, and there’s some of it. Has anyone tried some of it?',
    '14-16': 'The big change is done, the tower saw to that. Now it’s where do the forks go.',
    '14-17': 'They’ve each got one foot in the water and one on dry land. Cry a bit, then do your email.',
    '14-18': 'Someone’s moved the furniture and it’s dark. Hand on the wall, small steps.',
    '14-19': 'That’s it, that’s the mix. Write down what you did before you forget.',
    '14-20': 'First there’s a whisper. Then there’s a horn.',
    '14-21': 'That’s enough stirring. Drink it! It’s good!',
    '15-16': 'Not how anyone would choose to leave. Out is out, though.',
    '15-17': 'Everybody looks better out here. The lighting in there wasn’t doing anyone any favors.',
    '15-18': 'Go to bed. See if you still want it at ten in the morning.',
    '15-19': 'How do you feel the next day? That’s how you tell them apart.',
    '15-20': '“Five more minutes,” for the fifth time.',
    '15-21': 'It’s hard to dance with that thing around your neck. And it lifts off, have you tried?',
    '16-17': 'Listen. No, that’s it, that’s the quiet. It’s stopped.',
    '16-18': 'After a crash, every little noise is another crash. That wears off. It really does wear off.',
    '16-19': 'Well, it’s a lot brighter in here without the roof.',
    '16-20': 'Flat on the floor, and somebody’s blowing a trumpet. Rude. Get up anyway.',
    '16-21': 'That’s one wall. Count the rest of the house.',
    '17-18': 'When everything’s changing shape, look for the one light that isn’t.',
    '17-19': 'A whole winter on one little lamp. That’s hard, and nobody claps for it.',
    '17-20': 'Rested? Good. People are starting to look behind the pond.',
    '17-21': 'Somebody’s wish came true here. Not exactly the wish, but squint.',
    '18-19': 'It’s just early. Give it an hour.',
    '18-20': 'That’s the alarm. It’s awful for ten minutes and then it’s fine.',
    '18-21': 'That was the keyhole. This is the room, and it’s a lot nicer.',
    '19-20': 'Enjoy it now, do something with it Monday.',
    '19-21': 'Well, look at you. Don’t go hunting for the catch. Tell someone.',
    '20-21': 'One more door. You can hear the party from here.',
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
    ['What would fair look like, if you got to say?', 'Which part of the story goes by a bit fast?', 'What would the other person say happened?'],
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
        ['Tell someone what you’d really like to be doing there. They can’t offer it if they don’t know.', 'Dig out something you made once that turned out well. Same hands.'],
        ['Nobody knows what an email means, not even the person who sent it. Go over and ask, with your face.', 'Ask if everything’s okay. If they say it is, believe them, and get on with the day.'],
        ['Tell people it went well. You can say “I did that” and then stop talking.', 'Some part of it was fun once. Do that part first tomorrow, before the inbox.'],
        ['Got an idea that won’t go away? Put it in front of somebody.', 'An old mistake can go in a drawer once the lesson’s been taken out of it.'],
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
        ['Let them be nice to you. Don’t make a joke. Just say thanks.', 'This is a different person from the last one. Let them run up their own bill.'],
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
        ['Which one would you still want to look after in February?', 'One of them suits everybody. You’re also one of the everybody.'],
        ['Give it a deadline. Friday, five o’clock, then dinner.', 'There are nine steps in the plan. Today only needs the first one.'],
        ['Find somebody who picked the one you’re leaning toward. Ask them how their Mondays are.', 'Cross off the one you only put there because you’re supposed to want it.'],
        ['Write down which one you want and which one you’d feel guilty about. Look at the paper.', 'Keeping both means somebody gets a no later on. It’s kinder this week.'],
        ['Choose, and then stop reading reviews.', 'Going fast is one way to avoid deciding. Take your foot off for a day.'],
        ['You can say no nicely. You can also say yes without being sure.', 'Don’t decide this one tired. Sleep, eat, and ask yourself again.'],
        ['Take it for a walk by yourself, no podcast.', 'Say it out loud to someone and watch their eyebrows.'],
        ['You can probably change your mind later. Pick the one that’s open now.', 'You can’t work out how it’ll go. Nobody could. Which one would you be okay with on a bad day?'],
        ['Write out what each one costs. Money, time, who you’d have to call.', 'Say the bad part about the favorite, just to be fair.'],
        ['You may not have to answer today. Check, though. Is that true, or do you just like the hammock?', 'There may not be any more information coming. See what this looks like as the information.'],
        ['One of these is over already. That makes it a shorter list.', 'Take the old one off the list for a day and see how you sleep.'],
        ['Try a small piece of each. A weekend, a class, a borrowed one.', 'The third option, with all the good bits and none of the bad, isn’t on the menu. Two dishes. Which one?'],
        ['If one of them’s easy now and awful by the third week, cross it out.', 'Say no to the bad one again. It gets shorter every time.'],
        ['Say it goes wrong. What do you do the next morning? If you’ve got an answer, you can go ahead.', 'Got a bad feeling about one of them? Go and knock on the wall.'],
        ['Forget which one’s sensible for a minute. Which one did you smile about?', 'Put the unlikely one on the list too, the one you’d really want. It’s only a list.'],
        ['What’s the one fact that would settle it? Find that out, and leave the rest alone until then.', 'Go and look at it again while it’s light out.'],
        ['Take the one you’d tell people about with your mouth full.', 'You’re allowed to pick the fun one. Nobody’s checking.'],
        ['Ask yourself at sixteen. That person had opinions.', 'The last choice is the last choice. This one doesn’t know anything about it.'],
        ['Pick it, tell people, and order something nice.', 'Finish whatever’s half done first. It might only take an afternoon.'],
      ],
    },
    me: {
      label: 'me',
      lead: 'About you.',
      lines: [
        ['Do something you’ve never done, where nobody knows you. Be terrible at it.', 'Go and stand at the back with the other beginners. There’s always room at the back.'],
        ['Write a list of everything you can do, including the odd ones. Parallel parking counts.', 'Next time somebody asks how it’s going, tell them something other than “good.”'],
        ['Take an hour with nothing on. No music, no scrolling. See who turns up.', '“What’s wrong with me?” is a bad question. Try “what am I upset about?”'],
        ['Eat lunch. A real one, on a plate, sitting down.', 'Go and buy groceries. The kind you’d buy for a guest.'],
        ['Pick one thing you’ll do every day. Make it so small it’s embarrassing.', 'You can put down the clipboard. It’s Sunday somewhere.'],
        ['Go back to something you used to do every week. It’s probably still on Thursdays.', 'Some of those rules came from somebody else. Find out who gave you the one about resting.'],
        ['Take yourself out. Get the table by the window.', 'Keep one evening this week that nobody else gets a piece of.'],
        ['Drink some water and keep going.', 'If it’s before six and it’s a worry, it can wait. Go back to bed.'],
        ['Think of one hard thing that’s behind you. Go and get it a cake.', 'Lie down. The dishes will understand.'],
        ['Take yourself off somewhere quiet, and tell one person where you’ve gone.', 'Invite somebody over, even if the place is a mess. Especially then.'],
        ['Try the haircut. Buy the shoes. It’s a wheel, it’ll come round again.', 'Some weeks are just bad weeks. Keep your appointments, eat the soup, wait for the turn.'],
        ['How much sleep are you getting? Say the actual number.', 'One bad afternoon doesn’t get to be the whole trial. Call some of the other afternoons as witnesses.'],
        ['Lie on the floor for ten minutes. It’s surprisingly good down there.', 'Whoever’s always letting people go ahead ends up at the back. Get in line.'],
        ['You can stop liking a thing. There’s no paperwork.', 'Clear out one drawer. Keep whatever still fits the person who’s standing there.'],
        ['Get some outside, some company and some sleep. All three, before Sunday.', 'Swap it for something completely different for an hour. Literally anything else.'],
        ['Put something else within reach for the sad evenings. Tea, a phone number, a dog.', 'If there’s a streak going, tell someone the number. They’ll clap.'],
        ['Sit down, and don’t fix anything until you’ve eaten.', 'Cancel something this week, and let one person know why.'],
        ['Go easy, and leave the porch light on.', 'If somebody says something nice this week, don’t change the subject. Let them finish.'],
        ['Everybody’s head gets dramatic after dark. Nothing it says counts until morning.', 'Open the curtains. Do that before anything else.'],
        ['Go outside with no errand. Wave at a dog.', 'Have a nice afternoon, and don’t pay it back afterward.'],
        ['Take one “one day I’d like to” and put a date next to it.', 'Most people did what they could on about four hours’ sleep. Let that one go to bed.'],
        ['Go and find a photo from five years ago. Look how far that was, and in those shoes.', 'Don’t start redecorating yourself just before the end of something.'],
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
  goodNews: ['0-19', '2-21', '3-17', '3-19', '3-21', '4-21', '5-21', '6-19', '7-21', '8-19', '8-21', '10-17', '10-19', '11-21', '12-19', '13-19', '14-19', '14-21', '16-19', '17-21', '19-21', '17-20', '9-21'],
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
      21: { way: -1, toward: 'The dancer in the World is looking back at {card}. It’s further behind than it feels.', away: 'The dancer in the World is looking the other way from the rest. That one’s already finished and it’d like to go home.' },
    },
    // One card the other way up from the rest, by where it landed: where you are, in the way, to try.
    oneReversed: [
      ['{card} is the only one upside down, and it’s in the first spot. Everything else here is standing up fine.', 'Two cards on their feet, and the first one on its head. Go easy on that one.'],
      ['{card} is in the way and it’s upside down. So the trouble’s mostly in your head, which is a bad place for it.', 'The thing in the way is upside down. It’s got a worse grip than it’s letting on.'],
      ['The advice came up on its head. It’s going to be that sort of advice.', 'Two fine, and the advice upside down. Try doing the exact opposite of the obvious thing.'],
    ],
    oneUpright: [
      ['Everything’s upside down except {card}, and that’s the spot for where things are now. Solid ground. Stay there a minute.', 'The first card’s on its feet and the other two are on their heads. Start from the first one.'],
      ['The only thing standing up straight is {card}, and it’s right in your way. At least you can see it.', 'The thing in the way is the one card standing up straight. It’s real, then.'],
      ['Mess, mess, and then {card}, standing up straight. There’s your way out.', 'Only the advice came up the right way. Ignore the rest if you have to.'],
    ],
    allReversed: [
      'All three on their heads. Wow. Okay. It’s a lot of blood to the head.',
      'Every one of them upside down. From across the room they’d look totally fine.',
      'Three reversed cards. Try turning the whole question around and asking it again.',
    ],
    allUpright: [
      'All three the right way up. It’s out in the open and it’s moving. Let it.',
      'Nothing’s upside down. What you see is pretty much what’s going on.',
      'Three upright cards. You don’t need to dig for a hidden meaning in this one.',
    ],
    // The numbers on the cards.
    rising: ['They came up in order, low to high. So this happens, then this, then this. No skipping.', 'The numbers climb, left to right. It’s slow, but look at the numbers.'],
    falling: ['These run backwards. Something got left behind, and it’s worth going back for.', 'It’s a countdown. Look, big, smaller, smallest.'],
    neighbors: ['{first} and {second} live next door to each other in the deck. They talk. Treat them as one problem.', '{first}, then {second}. That’s how the deck goes, one after the other, and this is the doorstep between them.'],
    // Which third of the deck they're from: 1 to 7, 8 to 14, 15 to 21.
    early: ['All three from the front of the deck. That’s bosses, parents, crushes, jobs. You know, people.', 'Nothing past number seven. This is all about other people and what they want from you by Friday.'],
    middle: ['All three from the middle of the deck, where nobody talks and everyone’s thinking. It’s an inside sort of reading.', 'All from the quiet middle of the deck. You won’t find this one out by asking around.'],
    late: ['All three from the back of the deck, where the weather is. If this feels like a lot, it is a lot.', 'The big ones, all three. Give yourself more than a weekend for this.'],
    oneOfEach: ['One from the front of the deck, one from the middle, one from the back. This gets into everything, like sand.', 'One early, one middle, one late. How long has this been going on?'],
    // A hard card and a kind one.
    hardThenKind: ['{first} first, sorry. Then {second}. It’s worth getting through the one to get to the other.', '{first} is a rough card to see, but look what comes after it.'],
    kindThenHard: ['You get {first}, then {second}. Put a bit of the first one in your pocket.', '{second} turned up late. {first} got here first, so there’s some padding.'],
    twoHard: ['{first} and {second}, in one draw. People get up and leave the table for less. Relax, it mostly means something’s getting thrown out.', '{first} and {second} in the same draw. Somebody shuffle better next time.'],
    // What's in the pictures.
    angels: ['There’s an angel in {count} of these. Somebody’s trying to help. Let them carry something.', '{Count} of these have an angel in them. There’s more help around than it looks.'],
    animals: ['There’s an animal in {count} of these. Go with the gut on this one.', '{Count} of these have an animal in them. Be a bit more like that. Eat, nap, go outside.'],
    seated: ['{Count} of these are sitting down. Nobody here is in a hurry.', 'Lots of chairs. {Count} of these people are sitting down, and they’d like you to pull one up.'],
    suns: ['There’s a sun in {count} of these. Take the sunglasses off for this bit.', '{Count} of these have a sun in them. Go and stand in it.'],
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
