// The words for the tarot draw in tarot.js. Loads only after the card on the counter is found.
//
// Each card has three spots: where you are, what's in the way, what to try. Each spot has lines for
// the card upright and reversed, and the draw takes turns between them. Add as many as you like.
// A line shows up when its card is turned over. Once all three are up, the reading looks at them
// together: one thing to notice (`looks`), a line about two of the cards (`pairs`), something about
// what's on the visitor's mind if they said (`minds`), and a question.
//
// `pairs` holds one line for every two cards that can turn up together, keyed by their numbers with
// the lower one first: '1-8' is the Magician and Strength.
window.tarotLines = {
  cards: [
    { // 0
      name: 'The Fool',
      here: {
        upright: [
          'You’ve just started and you’re already telling people about it.',
          'Something new’s got hold of you. Your laundry has noticed.',
          'You’ve got that look. Eleven tabs open and one of them is flights.',
        ],
        reversed: [
          'Careful or scared? From where you’re standing they look the same.',
          'You keep saying it’s no big deal. You’ve said it to four people now.',
          'You got as far as the front step and remembered something you had to do inside.',
        ],
      },
      snag: {
        upright: [
          'You haven’t looked down. Someone should mention the cliff.',
          'You packed for the fun part and forgot the boring part.',
          'Everyone who loves you has the same question, and you keep changing the subject.',
        ],
        reversed: [
          'You’re waiting to feel ready. People don’t, they just go.',
          'You’re treating a small step like a cliff.',
          'You’ve thought of everything that could go wrong. There’s a list. It’s alphabetical.',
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
          'Cup, sword, stick, coin. It’s all there, you just haven’t touched any of it.',
          'You’ve got more to work with than you did last time.',
          'You fixed it in ten minutes. You’d been dreading it for a month.',
        ],
        reversed: [
          'Great show. How are your feet?',
          'You’re playing dumb about something you’re very good at.',
          'You’ve bought all the gear. It’s still in the box, and it’s a very nice box.',
        ],
      },
      snag: {
        upright: [
          'You talked your way around the problem again. It was a good speech.',
          'You keep adding tools. You had enough three tools ago.',
          'You’re trying to do it all in one go so nobody has to see the middle.',
        ],
        reversed: [
          'Something here is a trick. Someone may be selling you a shortcut, or you may be selling it to yourself.',
          'You’ve explained the plan so well that nobody’s noticed it hasn’t started.',
          'You said “almost finished” again. Luckily nobody’s asked to see the folder.',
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
          'There’s a thing you haven’t said out loud. You just thought of it.',
          'You can’t see it yet. You could describe it pretty well, though.',
          'You went quiet halfway through that conversation. You’d noticed something.',
        ],
        reversed: [
          'You keep arguing with a feeling, and the feeling keeps winning.',
          'There’s a quiet part of this you’ve been talking over.',
          'You had a funny feeling about it on the first day, and you’ve been very reasonable ever since.',
        ],
      },
      snag: {
        upright: [
          'Nobody knows. You’ve made sure of that, and now you’re mad nobody’s helping.',
          'You’re reading between the lines when you could just ask.',
          'You’ve got a theory about them, and you haven’t mentioned it to them.',
        ],
        reversed: [
          'You’ve asked so many people that you can’t hear your own opinion anymore.',
          'You’re carrying somebody’s secret. Might be your own.',
          'You’re waiting for proof. You’ve had it for weeks.',
        ],
      },
      try: {
        upright: [
          'One day, no polling your friends. See what you think by dinner.',
          'Write it down where nobody will read it. See what comes out.',
          'Don’t answer that message tonight.',
        ],
        reversed: [
          'Say the thing you’ve been keeping quiet. Start with someone safe.',
          'Trust the first answer you had, before you started checking.',
          'Tell one person what you actually think. You can whisper.',
        ],
      },
    },
    { // 3
      name: 'The Empress',
      here: {
        upright: [
          'It’s growing! You did that, with all your fussing.',
          'There’s plenty. Go and look in the fridge if you don’t believe it.',
          'Somebody had seconds because of you.',
        ],
        reversed: [
          'Everybody’s been fed, driven home and listened to. Who did you?',
          'The well’s a bit low. You’ve been pouring from it all week.',
          'You watered every plant in the house and had crackers for dinner.',
        ],
      },
      snag: {
        upright: [
          'It’s so comfortable. That’s a very good couch.',
          'You’ve been on your knees weeding for so long you haven’t seen the flowers.',
          'You keep making it nicer so you won’t have to call it finished.',
        ],
        reversed: [
          'You’re hovering. Whatever you’re growing needs some air.',
          'You keep giving people the thing you’d want. They’re being polite about it.',
          'You said it was no trouble. It was quite a lot of trouble.',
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
          'Put one thing down that you’ve been carrying for somebody else.',
          'Buy yourself the good fruit. Don’t save it for guests.',
        ],
      },
    },
    { // 4
      name: 'The Emperor',
      here: {
        upright: [
          'You’ve got it handled, more or less. Mostly more.',
          'You built that. It took ages, and it holds.',
          'People have started asking you where things go.',
        ],
        reversed: [
          'Somebody’s gripping the wheel too hard. Check your knuckles.',
          'There’s a rule for everything here. Half of them are about one guy who left.',
          'You made a very firm decision and then checked everyone’s faces.',
        ],
      },
      snag: {
        upright: [
          'You’re defending the plan now. It was supposed to work for you.',
          'Only you know how it works. You set it up that way, by the way.',
          'You’ve got a system, it’s a good system, and nobody else can find the scissors.',
        ],
        reversed: [
          'Nobody’s in charge. It’s not even a secret.',
          'You’d rather be in charge than be helped.',
          'Everyone’s waiting for somebody to say “okay, let’s start.” You’re one of the everyone.',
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
          'You’re doing it how you were taught. Mostly works.',
          'You can still hear them telling you how to hold the knife.',
          'You caught yourself saying something an old teacher of yours used to say.',
        ],
        reversed: [
          'You’ve outgrown the way you were taught to do this.',
          'It doesn’t fit anymore and you feel like a traitor.',
          'You nodded along again. You haven’t agreed with them for about a year.',
        ],
      },
      snag: {
        upright: [
          'You’re waiting for permission from somebody who isn’t going to give it.',
          'Step nine, step ten. What was this for again?',
          'You’re following the instructions for a slightly different piece of furniture.',
        ],
        reversed: [
          'You’re so set on doing it your own way that you’re redoing work someone finished years ago.',
          'You’ve thrown out the whole recipe because of one bad step.',
          'You won’t ask, because they’d say “I told you so.” They would, too.',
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
          'Skip the step you’ve always hated. See if the cake still rises.',
        ],
      },
    },
    { // 6
      name: 'The Lovers',
      here: {
        upright: [
          'There’s somebody in the middle of this. You thought of them straight away.',
          'You’re about to decide something, and you’re hoping they’ll like it.',
          'You saved them the last bite and thought nothing of it.',
        ],
        reversed: [
          'One of you is doing the work. Sometimes both of you is you.',
          'It used to be easy with them. Now you’re rereading your texts.',
          'You’re both being very polite. It’s awful.',
        ],
      },
      snag: {
        upright: [
          'You can’t have both. You’ve done the math three times.',
          'You’re asking everybody else which one they’d choose.',
          'You want them to guess. They’re not going to guess.',
        ],
        reversed: [
          'You haven’t picked, so it’s being picked for you. Slowly.',
          'You’ve said yes with your mouth and no with your calendar.',
          'You picked, and you keep going back to look at the other one.',
        ],
      },
      try: {
        upright: [
          'Choose the one you’d be happy to explain to a friend.',
          'Pick the one you keep bringing up in conversation.',
          'Say the nice thing you’ve been thinking. They don’t know.',
        ],
        reversed: [
          'Have the awkward conversation before you decide anything.',
          'Stop splitting it down the middle. Say which half you want.',
          'Ask them what they want. You’ve been working off an old list.',
        ],
      },
    },
    { // 7
      name: 'The Chariot',
      here: {
        upright: [
          'You’re flying. It’s great, isn’t it?',
          'You’ve got a look on your face and people are getting out of the way.',
          'You’ve crossed off half the list and you’re eyeing somebody else’s.',
        ],
        reversed: [
          'So many hours, and you’re about a block from where you started.',
          'You’ve been driving the whole way. Nobody’s even offered.',
          'You’re in the car with your coat on and you can’t remember where you said you’d go.',
        ],
      },
      snag: {
        upright: [
          'You’re going so fast that you’ve stopped checking the map.',
          'You won’t slow down long enough to hear that you missed the turn.',
          'You’ve turned it into a race. Nobody else is running.',
        ],
        reversed: [
          'You’re steering two ways at once.',
          'You’re waiting for the horses to agree with each other first.',
          'Two people are giving you directions, and both of them are you.',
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
          'Pull over and eat something. You drive terribly like this.',
        ],
      },
    },
    { // 8
      name: 'Strength',
      here: {
        upright: [
          'You’ve been dealing with something hard and not saying so. You’re doing okay at it.',
          'People hand you the difficult stuff. They don’t do that with everybody.',
          'You kept your voice down. That took everything you had.',
        ],
        reversed: [
          'You’re not lazy. You’re wrecked.',
          'You were this close to saying something. This close.',
          'You cried at a commercial. It wasn’t about the commercial.',
        ],
      },
      snag: {
        upright: [
          'You cope so well that nobody asks. You could be on fire.',
          'You’ve hinted so gently that nobody knows there’s a problem.',
          'You’ve told them it’s fine so nicely that they’ve brought you another one.',
        ],
        reversed: [
          'You keep wrestling it. It’s a lion.',
          'You think asking for help would undo all the work you’ve put in.',
          'You’re mad at yourself for being tired, and that’s tiring.',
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
          'You’ve gone quiet lately. You needed to.',
          'You can see the whole mess from up here. They can’t.',
          'You took the long way home on purpose.',
        ],
        reversed: [
          'You’ve been on your own with this for too long.',
          'You wanted some quiet. Well, you got it.',
          'You practiced a whole conversation in the car and then didn’t have it.',
        ],
      },
      snag: {
        upright: [
          'You’re still looking for the perfect answer, by yourself, in the dark.',
          'You’ve worked it all out and told nobody.',
          'You’ll come back down when you’ve figured it out. They’ve started eating without you.',
        ],
        reversed: [
          'Being alone has started to feel easier than explaining yourself.',
          'You’ve started turning down invitations before you’ve read them.',
          'The group chat’s gone quiet. You went quiet first.',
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
          'It’s all moving and you never touched it.',
          'Last week’s over. You can sort of smell it.',
          'You got a green light, and then another one. Don’t slow down to wonder about it.',
        ],
        reversed: [
          'What a run you’ve had. It isn’t personal. It feels extremely personal.',
          'You’re at the bottom of the wheel. It’s a real place, and people do leave it.',
          'The toast, the train, the email, the rain. It’s just been one of those.',
        ],
      },
      snag: {
        upright: [
          'You’re counting on luck to do a job that’s yours.',
          'You’re waiting to see where it stops before you do anything.',
          'Things went well by accident and you’ve started calling it a strategy.',
        ],
        reversed: [
          'You’re fighting a change that has already happened.',
          'You keep trying to get last year back.',
          'You’re checking the forecast again. It’s the same forecast.',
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
          'You’re being very fair about this. You’ve got most of the facts. Most.',
          'Bill’s here. It’s about what you’d expect.',
          'You reread the whole thread before you said anything. Good.',
        ],
        reversed: [
          'It isn’t fair. You’re right about that.',
          'You held a trial in your head and found somebody guilty. They’ve no idea.',
          'You said sorry and it wasn’t even your turn.',
        ],
      },
      snag: {
        upright: [
          'You’re keeping score, and you’re winning, and it’s horrible.',
          'You want it to be fair more than you want it to be over.',
          'You’ve had this argument won since Tuesday, and nobody’s come to collect.',
        ],
        reversed: [
          'There’s a part of this story you’ve been leaving out.',
          'You’re being easier on yourself than you’d be on a friend. Or it’s the other way around.',
          'You left that bit out when you told your friend. You noticed yourself do it.',
        ],
      },
      try: {
        upright: [
          'Write down what actually happened, then decide.',
          'Read the small print. Then keep your end of it.',
          'Give back the thing you borrowed. You know the thing.',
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
          'You’re stuck. You’re weirdly fine about it.',
          'You’re between things. Funny view from here.',
          'Everybody else is rushing around and you’re watching a pigeon.',
        ],
        reversed: [
          'You’ve been waiting so long that waiting has become the plan.',
          'You’ve been putting up with it in case it pays off. It’s been a while.',
          'You’ve been on hold so long that you know the music.',
        ],
      },
      snag: {
        upright: [
          'You’re giving something up for them. Do they know?',
          'You’re so patient that people think you’ve agreed.',
          'You’ve agreed to wait and you haven’t asked how long.',
        ],
        reversed: [
          'You’re holding out for a sign, and this is as close as you’ll get.',
          'You keep describing it as a sacrifice. Check that anyone asked.',
          'You’d come down, but then people would ask how it was up there.',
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
          'That’s finishing. You’ve started saying “used to.”',
          'You’ve been clearing stuff out. There was a floor under there!',
          'You walked past the old place and didn’t slow down.',
        ],
        reversed: [
          'That ended a while ago. You’re the only one still turning up.',
          'You know how this one ends. You’re just reading slowly.',
          'You’ve still got the key on your ring. You don’t even notice it anymore.',
        ],
      },
      snag: {
        upright: [
          'You keep saying goodbye and then standing in the doorway for an hour.',
          'You’re trying to skip to the part where it doesn’t hurt.',
          'You’re being so brave about it that nobody knows you’re sad.',
        ],
        reversed: [
          'You can’t start the next thing with your hands full of the last one.',
          'You’ve kept the box because throwing it away would make it official.',
          'You keep fixing it up a little, so it can’t be over yet.',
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
          'You’ve started doing a bit of each. It suits you.',
          'You went to bed at a normal time. Who are you?',
        ],
        reversed: [
          'Too much of it lately. You know what. Yes, that.',
          'Two parts of your life met in the hallway and neither one’s backing up.',
          'You did a week’s worth on Monday. It’s been a long Tuesday.',
        ],
      },
      snag: {
        upright: [
          'You’re adjusting it so carefully that you never call it done.',
          'You’re keeping the peace. It’s costing you about a night’s sleep a week.',
          'You keep asking everyone if it needs salt.',
        ],
        reversed: [
          'You’re trying to mix two things that don’t want to be mixed.',
          'You go all in, burn out, then go all in again.',
          'You’re being calm at people. They can tell.',
        ],
      },
      try: {
        upright: [
          'Change one thing and taste it before you change the next.',
          'Mix the two things you’ve been keeping separate. A small cup first.',
          'Half of it today, and the other half on Wednesday.',
        ],
        reversed: [
          'Pick the thing you’ve had too much of. Cut it by half for a week and see how you feel.',
          'Skip a day. See if anybody notices.',
          'Eat a vegetable, drink some water, and see if it’s still a crisis.',
        ],
      },
    },
    { // 15
      name: 'The Devil',
      here: {
        upright: [
          'It’s got you. Some of it’s really fun, that’s the trouble.',
          'You know exactly what you’re doing. You’re doing it anyway.',
          '“Just this once” is about to have a birthday.',
        ],
        reversed: [
          'You’re getting loose from something that had a hold on you.',
          'You’ve started to notice how much time it was taking.',
          'You got rid of it. You’ve thought about it twice since then. That’s fine, it’s still gone.',
        ],
      },
      snag: {
        upright: [
          'You’ve gotten used to the chain. It lifts right off, but you haven’t checked lately.',
          'It’s easier to keep the bad habit than to explain why you’re stopping.',
          'It used to be a treat. When did you last actually enjoy it?',
        ],
        reversed: [
          'You’re nearly rid of it and you keep going back for one last look. It’s not even that good.',
          'You’ve quit, but you still have the shortcut saved.',
          'You’ve told everyone you’re over it, and now you can’t tell anyone you’re not.',
        ],
      },
      try: {
        upright: [
          'The thing you’d rather not mention. Mention it.',
          'Name the price. Work out what it costs you in a month.',
          'Leave it in the other room for an evening and see what your hands do.',
        ],
        reversed: [
          'There’s something you’ve been doing without. Keep it that way, and tell someone, so they can ask how it’s going.',
          'Clear out whatever makes it easy to go back.',
          'Find something else to do at the time of day you used to do it.',
        ],
      },
    },
    { // 16
      name: 'The Tower',
      here: {
        upright: [
          'Crash. Or give it a minute.',
          'The thing you were relying on turned out to be mostly paint.',
          'Well, that’s out in the open now. Everyone heard.',
        ],
        reversed: [
          'It’s wobbling. Everyone’s being very polite about the wobble.',
          'You’ve been on tiptoe for weeks. Your calves must be amazing.',
          'You keep asking if everything’s okay. It’s the way you’re asking.',
        ],
      },
      snag: {
        upright: [
          'It’s still shaking. Don’t count anything yet.',
          'You’re sorting through the rubble for someone to blame.',
          'You’re sweeping. There isn’t a roof, and you’re sweeping.',
        ],
        reversed: [
          'You’re using all your energy to hold up something that wants to fall.',
          'You heard the crack weeks ago and turned the music up.',
          'You’ve told yourself it always made that noise.',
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
          'Have the conversation you’ve been putting off, while it can still be a small one.',
          'Take the heavy stuff off the shelf before you fix the shelf.',
        ],
      },
    },
    { // 17
      name: 'The Star',
      here: {
        upright: [
          'That was a rough one. You’re mending, slowly, in the wrong order.',
          'You’re making plans again. You even bought a notebook.',
          'You laughed yesterday, and then you noticed you’d laughed.',
        ],
        reversed: [
          'You don’t believe in it like you used to. You still turn up, though.',
          'You’re going through the motions, and you miss it. You really miss it.',
          'People keep saying it’ll work out. You’d like to know who told them.',
        ],
      },
      snag: {
        upright: [
          'All that hoping. You could have done it twice by now.',
          'You’re wishing for something so big that you can’t see the first step.',
          'You’re waiting to feel like your old self. You might be getting a new one.',
        ],
        reversed: [
          'You’ve decided it won’t work, so you’ve stopped noticing when it does.',
          'Somebody said something nice to you and you argued.',
          'You’ve lowered your hopes so far that you keep tripping on them.',
        ],
      },
      try: {
        upright: [
          'Go outside tonight and look up. Give it time.',
          'Tell somebody what you’re hoping for. Use the real words.',
          'Have a bath, or go and sit by some water. You’ve been running on fumes.',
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
          'You’ve got half the story and you’re writing the rest yourself. It’s not a comedy.',
          'You’ve reread that message six ways, and one of them is fine.',
        ],
        reversed: [
          'The fog is starting to lift.',
          'You’re starting to see what was real in all of that.',
          'You looked it up, and it’s normal. Everybody’s does that.',
        ],
      },
      snag: {
        upright: [
          'You’re scared of something you’ve only seen in the dark.',
          'You’re treating a feeling like it’s evidence.',
          'You’re filling in their side of the conversation. You write them very mean.',
        ],
        reversed: [
          'You’ve mixed up what happened with what you were afraid would happen.',
          'You already found out it was fine, and your stomach hasn’t heard yet.',
          'Somebody told you the truth and you’re still checking it for tricks.',
        ],
      },
      try: {
        upright: [
          'Don’t decide tonight. Keep walking and wait for daylight.',
          'Ask the plain question. You’ve been guessing for a while.',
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
          'You’re in a good mood and it’s getting on people.',
          'You sang in the car with the windows down. People saw.',
        ],
        reversed: [
          'Something went right and you gave it four seconds.',
          'It’s a nice day and you’re inside, more or less.',
          'You took a picture of the sunset and then read the news.',
        ],
      },
      snag: {
        upright: [
          'One thing’s wrong and you don’t want to be the one to say it at a party.',
          'You’re assuming everybody else is having as good a time as you are.',
          'You’re being so cheerful that nobody can tell you what’s wrong.',
        ],
        reversed: [
          'You keep looking for the catch.',
          'You’re saving the good news until you’re sure. You can be sure later.',
          'You said “I can’t complain.” You could also just say it’s good.',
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
          'It’s calling again. You’ve got it on silent.',
          'You found an old photo of yourself and didn’t hate it.',
          'You heard yourself give somebody good advice and went very quiet.',
        ],
        reversed: [
          'You’re still yelling at yourself about that. It’s been over for ages.',
          'You’d do it differently now. You’ve got it all worked out, in the shower.',
          'You’re grading yourself in red pen. Nobody asked to see it.',
        ],
      },
      snag: {
        upright: [
          'You’ve gone back over it so many times there’s a path worn in the grass.',
          'You’re waiting for a bigger sign. That was the sign.',
          'You know what you’re supposed to do. You’ve started cleaning the kitchen.',
        ],
        reversed: [
          'You’re pretending you didn’t hear the trumpet.',
          'You keep asking for forgiveness from someone who’s forgotten all about it.',
          'You’re apologizing for a version of you that nobody else remembers.',
        ],
      },
      try: {
        upright: [
          'Answer the call. Forgive what you can on the way.',
          'Do the thing you said you’d do when you were ready.',
          'Call back. Don’t write out what you’ll say first.',
        ],
        reversed: [
          'Close the case. You’ve learned what there was to learn.',
          'Talk to yourself like you’d talk to a kid who tried.',
          'Read your old diary, and be nice to whoever wrote it.',
        ],
      },
    },
    { // 21
      name: 'The World',
      here: {
        upright: [
          'You did it. Or it’s Thursday and you’ll have done it by Friday.',
          'You can see the whole thing from here. It’s bigger than you thought, and it’s done.',
          'You did the last bit on your own with nobody watching, and you did a little dance.',
        ],
        reversed: [
          'Nearly done. The last bit’s the dull bit, of course it is.',
          'It’s ninety percent done, and it has been for some time.',
          'You’ve packed up everything except the one drawer.',
        ],
      },
      snag: {
        upright: [
          'You haven’t worked out what comes after this.',
          'You’ve done it so well that people want you to do it again.',
          'You finished, and now you don’t know what to do with your hands.',
        ],
        reversed: [
          'There’s one loose end. You step over it every morning.',
          'You’re avoiding the end because you don’t know who you are without the project.',
          'You keep adding a page so there’ll be another page.',
        ],
      },
      try: {
        upright: [
          'Stop and look at what you made. You’ve earned the coffee.',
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
    '0-3': 'Eat before you go. The Empress isn’t trying to stop you, she just knows what you’re like when you’re hungry.',
    '0-4': 'The Emperor would like to see a plan. Write three lines on the back of a receipt and wave it at him.',
    '0-5': 'Fine, skip the lecture. But read the page about the cliff.',
    '0-6': 'Jumping isn’t the same as choosing. It feels the same for about a day.',
    '0-7': 'One of these cards has a destination and the other one has a dog. Honestly, could go either way.',
    '0-8': 'Dog in one card, lion in the other. You’ve been treating a dog-sized problem like a lion.',
    '0-9': 'The Hermit was a Fool once. Terrible shoes. Went anyway.',
    '0-10': 'Some of this is dumb luck. Take it, luck doesn’t ask to see your résumé.',
    '0-11': 'Before you go, what does it cost? Say an actual number.',
    '0-12': 'One’s about to fall and the other’s been upside down since Tuesday. He’s fine. He says it’s fine.',
    '0-13': 'You can’t start this one while you’re still hosting the last one.',
    '0-14': 'Half. Whatever amount you were about to say, half.',
    '0-15': 'You keep saying you could stop whenever you want. Okay, so stop on Thursday and see what happens.',
    '0-16': 'The tower’s down, the Fool’s walking off with one bag, and nobody’s asked him to go back for the lamp.',
    '0-17': 'Nice night for it. Start small, start badly, start before you’ve told everyone.',
    '0-18': 'You’re heading out in the dark with a dog that’s more worried than you are. Listen to the dog.',
    '0-19': 'You get to be bad at this and have a great time. That’s an actual option.',
    '0-20': 'That noise is for you. No, it isn’t the neighbors. It’s you.',
    '0-21': 'Last card, first card. You just got good at something and now you’re going to be terrible at something else.',
    '1-2': 'You talk when you’re nervous. Leave a gap this time and see who fills it.',
    '1-3': 'You did your bit. Now leave the seeds alone, you can’t hurry them up by staring.',
    '1-4': 'Nobody doubts you can do it. They’d like to know which day.',
    '1-5': 'Learn it the boring way first. Then you can show off.',
    '1-6': 'You could sell yourself either one. That’s the problem, you’re a very good salesman.',
    '1-7': 'Hang on, did you pack the charger?',
    '1-8': 'Look above their heads. Same loop, a sideways eight, on both of them. It runs in the deck and it runs in you.',
    '1-9': 'Shut the door and make it ugly first. Nobody has to see this version.',
    '1-10': 'He thinks he’s running the show. Look at the size of that wheel.',
    '1-11': 'Roll up your sleeves, all the way, so everyone can see. If there’s nothing up there you’ll be fine.',
    '1-12': 'He’s got his hands behind his back and he’s getting a halo for it. You’ve got yours full and you’re getting a headache.',
    '1-13': 'That trick’s done. People have seen it. You’ve seen it.',
    '1-14': 'Taste as you go. You’ve been pouring for the audience.',
    '1-15': 'One hand up, one hand down. Now look at the Devil. Same pose. Ask yourself who’s been copying who.',
    '1-16': 'You can’t talk a building back up. Grab a box.',
    '1-17': 'You’ve tried effort. You’ve tried more effort. She’s sitting by a pond.',
    '1-18': 'Whatever you signed last night, read it again in daylight.',
    '1-19': 'Do this one out in the open where people can see your hands.',
    '1-20': 'All right, you’re good at it. Good at it for what, though?',
    '1-21': 'He holds up one wand. She’s got two and she’s dancing. That’s you, a few years apart.',
    '2-3': 'It’s starting to show, you know. People can count.',
    '2-4': 'You don’t owe him a reason yet. “I just know” is a full sentence.',
    '2-5': 'Somebody told you that so early that you think you came up with it.',
    '2-6': 'One of you is standing there with nothing to hide, and one of you is half behind a curtain. So which are you?',
    '2-7': 'Ten minutes in a chair. Then you can have the keys back.',
    '2-8': 'Neither of them has raised her voice once. Everybody’s doing what they say.',
    '2-9': 'God, the two quietest people in the deck. Somebody say something.',
    '2-10': 'You’ve seen this one before. It had different furniture.',
    '2-11': 'Your gut wrote this down weeks ago. The paperwork is only now catching up.',
    '2-12': 'That’s a lot of waiting for three cards. Give it till Sunday.',
    '2-13': 'You weren’t surprised. You were a bit surprised at how not surprised you were.',
    '2-14': 'There’s no recipe for this one. Stick a toe in.',
    '2-15': 'There are secrets you keep and secrets that keep you up. You know which this is.',
    '2-16': 'You heard the plaster cracking. You even mentioned it once, sort of as a joke.',
    '2-17': 'Go on, tell someone. Pick the friend who doesn’t give advice.',
    '2-18': 'Moon at her feet, moon in the sky, moon everywhere. Your gut’s loud tonight and it’s had some wine.',
    '2-19': 'Take it outside and look at it. It’s smaller than it was in the drawer.',
    '2-20': 'You heard it the first time. The trumpet’s just being polite about it.',
    '2-21': 'You’ve been sitting outside that door so long you’ve got a favorite chair. It’s open. Go in.',
    '3-4': 'One of them brings soup and one of them brings a spreadsheet. You need both, and you know which one you’ve been skipping.',
    '3-5': 'The Empress goes by season and the Hierophant goes by the book. The tomatoes don’t read.',
    '3-6': 'Lovely garden. Who’s watering it? No, say a name.',
    '3-7': 'It’s not going to grow faster because you’re double-parked.',
    '3-8': 'You’re the calm one and the one who brings snacks. That’s two jobs.',
    '3-9': 'You can love a full house and still go sit in the car for a bit.',
    '3-10': 'Bad year for tomatoes. It happens, and she’s planting again anyway.',
    '3-11': 'You’ve been keeping count and pretending you haven’t. What’s it up to?',
    '3-12': 'Everybody ate except you two.',
    '3-13': 'The field gets cut. It looks awful for a while. Then it’s a field again.',
    '3-14': 'That was generous. It was also a bit much.',
    '3-15': 'Enjoy it! Then check whose card is on the tab.',
    '3-16': 'It took one night to come down and it’ll take months to put right. Go at her speed, she’s done this before.',
    '3-17': 'Water behind one, water in front of the other. Someone’s been topping you up and you haven’t noticed who.',
    '3-18': 'Stuff grows at night. Leave it alone and go to bed.',
    '3-19': 'This is the bit where you sit down and look at the garden. Actually sit. In a chair.',
    '3-20': 'Yes, get up. Breakfast first, though.',
    '3-21': 'That wreath had to grow somewhere. You did that, with the watering.',
    '4-5': 'Two men in big chairs telling you how it’s done. You’re allowed to leave the meeting.',
    '4-6': 'Ask before you announce it. You’ve got the order backwards again.',
    '4-7': 'You left somebody at home holding the plan. Text them.',
    '4-8': 'He’s got armor on under that robe. She’s got a flower belt and a lion. Guess who’s sleeping better.',
    '4-9': 'Take a day off from being the responsible one. They’ll cope. It might be annoying how well they cope.',
    '4-10': 'Solid stone, that throne. The wheel’s going to clip it anyway.',
    '4-11': 'Sure, you can. Is it fair, though? Someone’s about to ask, so get there first.',
    '4-12': 'He hasn’t bent a knee in years. The other one’s bent like a pretzel and doing better.',
    '4-13': 'There’s a king flat on his back under that horse. Crown’s come off and everything. Write down your passwords.',
    '4-14': 'Follow the recipe until it tastes wrong. Then follow your tongue.',
    '4-15': 'Ask yourself who’s in charge after ten at night. It isn’t him.',
    '4-16': 'Go and look at the foundations. Take a flashlight, and don’t bring anyone who’ll say it’s probably fine.',
    '4-17': 'Nothing grows on those hills behind him. You’ve been strict for a while now.',
    '4-18': 'He wants a yes or a no and the Moon’s giving him a shrug. Plan for the shrug.',
    '4-19': 'That kid isn’t even wearing shoes. Take the afternoon.',
    '4-20': 'You outrank most people in this. You don’t outrank that.',
    '4-21': 'Hats off to the boring parts. The boring parts held the whole thing up.',
    '5-6': 'So is this official or what? Somebody’s aunt is going to ask.',
    '5-7': 'Class is over. You’ve got your coat on. Go.',
    '5-8': 'You can’t read your way into this one. Put your hands on it.',
    '5-9': 'You’ve heard the sermon. Go for a walk and work out which parts you actually believed.',
    '5-10': '“We’ve always done it this way.” Give it a minute.',
    '5-11': 'It’s in the rules and it still stinks. You’re not imagining that.',
    '5-12': 'The students are on their knees and that guy’s hanging by his foot. He’s the one with the halo.',
    '5-13': 'That’s a bishop in front of the horse, hands together, asking nicely. The horse is still coming.',
    '5-14': 'Your grandmother had the recipe written down and never once followed it.',
    '5-15': 'Put those two cards side by side. Same pose, same pair standing at his feet. Look hard at who you’ve been listening to.',
    '5-16': 'The roof’s off and he’s still on page twelve.',
    '5-17': 'You won’t find it indoors. Shoes on.',
    '5-18': 'Nobody knows. The man in the big hat doesn’t know either, he’s just got a good voice.',
    '5-19': 'You understand it plenty. Go and play.',
    '5-20': 'You’ve been a good student for a very long time. What do you want?',
    '5-21': 'You could teach this now. Somebody a few steps behind you would love that.',
    '6-7': 'Pick. The car’s running and there’s someone behind you.',
    '6-8': 'The falling part’s easy. Then somebody has to take the bins out for forty years.',
    '6-9': 'You want company and you want everyone to leave. Both at four in the afternoon.',
    '6-10': 'You nearly didn’t go that day. Think about that for a second.',
    '6-11': 'Say what you’re expecting, out loud, in dull words. Dates. Money. Who’s driving.',
    '6-12': 'If they never thanked you, would you still have done it? Careful, that’s a real question.',
    '6-13': 'The other option doesn’t die, exactly. You just stop getting its mail.',
    '6-14': 'Slow down, it isn’t going anywhere. Or if it is, slowing down’s a good way to find out.',
    '6-15': 'Same two people in both cards. In one of them they’ve got tails. Work out when that happened.',
    '6-16': 'When it all came down, who was standing next to you? Keep that one.',
    '6-17': 'She’s not looking up at the stars at all. She’s busy with the water.',
    '6-18': 'You’ve invented a whole person out of three texts. Ask them something.',
    '6-19': 'Whatever you two are doing, keep doing it. Gross, but keep doing it.',
    '6-20': 'If it were today, would you pick it again? You took a while to answer.',
    '6-21': 'You turned up as half of something. You don’t have to leave that way.',
    '7-8': 'He’s got no reins and she’s got no leash. It’s all in the talking.',
    '7-9': 'Turn the engine off. The Hermit can hear you from up there.',
    '7-10': 'You’re steering great. The road’s moving, that’s all.',
    '7-11': 'Win it in a way you’d be okay telling at dinner.',
    '7-12': 'You’re in third gear with the handbrake on. Pick one.',
    '7-13': 'Let the horse go past. You really don’t want to race that horse.',
    '7-14': 'You’d get there in one piece if you drove like you had soup in the back.',
    '7-15': 'Check who’s got the wheel. No, look properly.',
    '7-16': 'Tower. Dead ahead. Look up from the dashboard.',
    '7-17': 'Those are stars on his canopy. You had a reason for all this driving, once. What was it?',
    '7-18': 'No streetlights on that road. Slow down.',
    '7-19': 'Nobody’s timing the kid on the horse.',
    '7-20': 'You can’t hear a thing over those wheels. Stop for a second, someone’s calling you.',
    '7-21': 'You’re here. You can turn the engine off. This was it, this was the place.',
    '8-9': 'You’re either standing right on top of this or watching it from a mountain. Try the middle of the room.',
    '8-10': 'It’s going to turn whether you flinch or not. So unclench your jaw.',
    '8-11': 'Fair’s fair. You could still be nice about it.',
    '8-12': 'We know you can keep going. Everyone knows. Try the other thing.',
    '8-13': 'Let it end and don’t make a scene. You can make one later, in the car.',
    '8-14': 'You couldn’t get a rise out of either of these two. Shouting won’t work here.',
    '8-15': 'She calls hers by name and scratches it under the chin. What’s yours called?',
    '8-16': 'Hold it together until everyone’s out. Then go fall apart somewhere with snacks.',
    '8-17': 'You can put the lion down now. Your arms must be killing you.',
    '8-18': 'It’s howling. It isn’t biting. Sit with it a while.',
    '8-19': 'The lion’s asleep in the sun with its feet in the air. Leave it. Leave it!',
    '8-20': 'Who told you that you had to be the strong one? How old were you?',
    '8-21': 'There’s a lion in the corner of that card, looking pleased with itself. It’s come a long way since you met it.',
    '9-10': 'From up there it’s a bicycle wheel. Go up for a day.',
    '9-11': 'You’ve thought about it. You’ve thought about having thought about it. Answer.',
    '9-12': 'Two men went off to find themselves. One of them could at least call his mother.',
    '9-13': 'It gets quiet after. The first week that’s horrible, and then one morning it’s just quiet.',
    '9-14': 'Add one person. Not a party. One.',
    '9-15': 'You’ve been alone with that voice too long and it’s started to sound reasonable. Call somebody.',
    '9-16': 'You’d already moved your stuff out, hadn’t you.',
    '9-17': 'One guy with a lantern, and then the whole sky comes on. You’re not the only one still up.',
    '9-18': 'Bad road, no lights. Good thing you’ve been doing this for years.',
    '9-19': 'You can turn the lamp off, it’s noon. Go find the others.',
    '9-20': 'They had to send a trumpet up the mountain to get you. Come down.',
    '9-21': 'You found it! Now you have to come home and explain it to people.',
    '10-11': 'You didn’t earn all of it. The good or the bad. Sit with that one.',
    '10-12': 'He’s the only person here not trying to win something. Great view, too.',
    '10-13': 'This part comes around again. That part doesn’t. Sort out which is which before you go calling anyone.',
    '10-14': 'Nudge it. Then nudge it again. That’s the whole job today.',
    '10-15': 'It feels like the next one’s going to pay out. It always feels like that, they built it that way.',
    '10-16': 'Keep a bag by the door and get on with your life.',
    '10-17': 'It got better and you don’t know why. Don’t poke at it.',
    '10-18': 'Everything’s moving and you can’t see which way. Hold on to something bolted down.',
    '10-19': 'Go buy an ice cream. That’s it, that’s the reading.',
    '10-20': 'It wasn’t your fault. It’s your turn, though.',
    '10-21': 'Look in the corners. The same four faces in both cards. All that going around in circles was going somewhere.',
    '11-12': 'You’d never let a friend put up with this.',
    '11-13': 'Account closed. Nobody owes anybody. You can delete the spreadsheet.',
    '11-14': 'It doesn’t have to be even. Is it any good?',
    '11-15': 'Page four. Read page four.',
    '11-16': 'That wasn’t lightning. That was an invoice.',
    '11-17': 'You made the call. You can feel bad about it and still get eight hours.',
    '11-18': 'You’ve got a shadow and a bad feeling. Come back when you’ve got a receipt.',
    '11-19': 'You were braced to get caught, and they caught you having a nice time.',
    '11-20': 'Go over it once. After that you’re just rehearsing for a trial nobody’s holding.',
    '11-21': 'It adds up. You checked, and then you checked again. Close the laptop.',
    '12-13': 'You asked to be told when it was over. Hi.',
    '12-14': 'Nobody’s rushing you. It’s a bit eerie, actually.',
    '12-15': 'He tied that rope himself. Those two just never looked down. Which one’s yours?',
    '12-16': 'You were upside down already when the building tipped, so for you it’s sort of the right way up now.',
    '12-17': 'You’ll get something back for this. It won’t be the thing you gave up, and it’ll be a while before you like it.',
    '12-18': 'One of you’s upside down and one of you’s in the dark. Find someone who’s had lunch and ask them.',
    '12-19': 'You had the good idea ages ago. It’s sunny out. Come down and do something about it.',
    '12-20': 'It’s ringing. You’ve been waiting for this call for months. Pick up!',
    '12-21': 'Turn him the right way up and look at the legs. It’s her dance. He was practicing.',
    '13-14': 'Something ends and then you have to learn how much coffee to make for one.',
    '13-15': 'One of them’s holding the door for you. The other one just remembered a funny story.',
    '13-16': 'He knocks, at least. The other one comes in through the roof.',
    '13-17': 'It’s sad. It’s also a lot of sky.',
    '13-18': 'It ended. The rest is you, at three in the morning, doing all the voices.',
    '13-19': 'There’s a tiny sun coming up behind that horse. Go look. And now here’s the big one.',
    '13-20': 'You can have one day in bed. Then there’s a trumpet.',
    '13-21': 'Goodbye in one hand and cake in the other. It’s that kind of party.',
    '14-15': 'You’ve tried all of it. Try some of it.',
    '14-16': 'The big change is done, the tower saw to that. Now it’s where do the forks go.',
    '14-17': 'They’ve each got one foot in the water and one on dry land. Cry a bit, then do your email.',
    '14-18': 'Someone’s moved the furniture and it’s dark. Hand on the wall, small steps.',
    '14-19': 'That’s it, that’s the mix. Write down what you did before you forget.',
    '14-20': 'You ignored the whisper. So now there’s a horn.',
    '14-21': 'You’ve been stirring that for years. Drink it! It’s good!',
    '15-16': 'Not how you’d have chosen to leave. You’re out, though.',
    '15-17': 'You look better out here. The lighting in there was doing you no favors.',
    '15-18': 'Go to bed. See if you still want it at ten in the morning.',
    '15-19': 'How do you feel the next day? That’s how you tell them apart.',
    '15-20': '“Five more minutes.” You’ve said that five times.',
    '15-21': 'It’s hard to dance with that thing around your neck. And it lifts off, have you tried?',
    '16-17': 'Listen. No, that’s it, that’s the quiet. It’s stopped.',
    '16-18': 'Every little noise makes you jump right now. That wears off. It really does wear off.',
    '16-19': 'Well, it’s a lot brighter in here without the roof.',
    '16-20': 'You’re on the floor and somebody’s blowing a trumpet at you. Rude. Get up anyway.',
    '16-21': 'You lost a wall. Count the rest of the house.',
    '17-18': 'When everything’s changing shape, look for the one light that isn’t.',
    '17-19': 'You got through the winter on one little lamp. That was hard and nobody clapped.',
    '17-20': 'You’re better. You’ve been better for a while. People have started to notice you’re hiding in here.',
    '17-21': 'You wished for this. Not this exactly, but squint.',
    '18-19': 'You’re just up too early. Give it an hour.',
    '18-20': 'That’s the alarm. You’re going to feel awful for ten minutes and then fine.',
    '18-21': 'You were looking at it through a keyhole. The room’s a lot nicer.',
    '19-20': 'Enjoy it now, do something with it Monday.',
    '19-21': 'Well, look at you. Don’t go hunting for the catch. Tell someone.',
    '20-21': 'One more door. You can hear the party from here.',
  },
  // One question to leave with, about the card that's in the way. They work whichever way up it is.
  questions: [
    ['What are you hoping nobody asks you about the plan?', 'If it went badly, what would you actually lose?', 'What would you do if it only had to work for a week?'],
    ['What have you already got that you keep forgetting to count?', 'Who are you trying to impress?', 'What could you finish this week with what’s already in the house?'],
    ['What would you say if you knew nobody would argue?', 'What do you already know that you’re pretending to wonder about?', 'What did you notice first, before you talked yourself out of it?'],
    ['Who’s looking after you while you do all this?', 'How much would be enough?', 'When did somebody last make you dinner?'],
    ['What happens if you’re not in charge of this for a week?', 'Which part of the plan is really just worry?', 'What would you let slide if nobody was checking?'],
    ['Whose voice is that, telling you how it should be done?', 'Would you still do it this way if nobody had shown you how?', 'Who taught you that, and were they happy?'],
    ['Which one would you miss?', 'What are you hoping somebody else will decide for you?', 'If you couldn’t tell anyone what you picked, which one would it be?'],
    ['Where were you going when you started?', 'What would you notice if you went half as fast?', 'Who are you trying to beat?'],
    ['What are you being patient about that you shouldn’t have to be?', 'Who would you let see you tired?', 'What would you say if you weren’t being so nice about it?'],
    ['Who would you call, if you were going to call someone?', 'What did you go off by yourself to work out?', 'Who’d be glad to hear from you?'],
    ['Which part of this was ever up to you?', 'What would you do if your luck stayed exactly the same?', 'What’s gone right lately that had nothing to do with you?'],
    ['What would fair look like, if you got to say?', 'Which part of the story do you tell a bit too fast?', 'What would the other person say happened?'],
    ['What are you waiting for, exactly?', 'Did anyone ask you to give that up?', 'How long would you tell a friend to wait?'],
    ['What would you have room for if this were over?', 'What are you keeping that you’ve already finished with?', 'What did you like about it, back when you liked it?'],
    ['What would half as much look like?', 'What are you smoothing over?', 'What did you have too much of this week?'],
    ['What do you get out of it? There’s usually something.', 'If you could stop tomorrow, would you want to?', 'When did it stop being fun?'],
    ['Which part did you already know was shaky?', 'What’s still standing?', 'Who’s the first person you’d call if it came down?'],
    ['When did you last feel hopeful about this, and where were you?', 'What would you wish for if you weren’t being reasonable?', 'What’s the smallest version of it you’d still be happy with?'],
    ['Which parts do you know for sure, and which are you filling in?', 'What would this look like after a night’s sleep?', 'What do you need to ask, and who’s got the answer?'],
    ['What’s going well that you haven’t told anybody?', 'When did you last do something only because it was fun?', 'What was the best ten minutes of your week?'],
    ['What do you keep getting called back to?', 'What would you tell a friend who’d done the same thing?', 'If you forgave yourself on Monday, what would you do on Tuesday?'],
    ['How will you know when you’re done?', 'What do you want to be doing the week after this ends?', 'What are you going to miss about it?'],
  ],
  // Only if the visitor says what's on their mind: a line about that, from the card that says what to try.
  // For each kind of thing, every card in order, [upright, reversed].
  minds: {
    work: {
      label: 'work or school',
      lead: 'About that work.',
      lines: [
        ['Raise your hand for the thing you’re not qualified for. The qualified people didn’t read the email.', 'Don’t quit on a Friday afternoon. See how it looks on Monday with coffee.'],
        ['Show them the rough version. They’ve been nodding at the word “soon” for a while.', 'You don’t have to sound like you know. Say “I’ll find out” and watch everyone relax.'],
        ['Something about that last meeting bugged you. Go back to your notes and find the spot.', 'Say it in the room this time, instead of in the hallway afterward.'],
        ['Look after it like it’s a plant. A bit every day, and no digging it up to check.', 'You’re doing somebody else’s part on top of yours. Stop for a week and see who notices.'],
        ['Ask who decides, and by when. Write it down in front of them.', 'Ask for help before it’s late. It’s a much smaller conversation now.'],
        ['Somebody there has seen this exact mess before. They’re probably having lunch alone.', 'There’s a form for this, and nobody knows why. Ask if you can skip the form.'],
        ['Think about who you’d be sitting next to all day. That’s most of it.', 'You’ve said yes to two people who both need it Thursday. Tell one of them today.'],
        ['Close everything except the one thing that’s due. Yes, that tab too.', 'You’ve been busy all week. Write down what actually got finished, and start from there.'],
        ['Let them finish talking. Then say no, quietly, and don’t explain it three times.', 'Take the day off you’ve been saving. What are you saving it for?'],
        ['Find a room, shut the door, and do the thinking part where nobody can ping you.', 'You’ve been stuck on that by yourself since last week. Somebody could unstick it in ten minutes.'],
        ['If something opens up, say you’re interested the same day. You can work out the details after.', 'A lot of that had nothing to do with you. Budgets, timing, somebody’s cousin. Send the next one.'],
        ['Get it in an email. Friendly, two lines, with the number in it.', 'If that was your mistake, say so before someone finds it. It’ll take one awkward minute.'],
        ['Leave the draft alone until tomorrow. You’ll see the problem in the first paragraph.', 'You’ve been told “soon” a few times now. Ask for a date.'],
        ['Stop keeping the old version alive just in case. Put it away, and tell people you have.', 'You’ve been done with some of this for a while. Start looking around, even if it’s only looking.'],
        ['Do an hour of the hard thing and an hour of the dull thing. Swap when you get cranky.', 'Stop on time tomorrow. It’ll all still be there, that’s the trouble with it.'],
        ['Work out what the extra hours are getting you. Use a calculator.', 'Take the email off your phone for a weekend. You’ve nearly done it twice.'],
        ['The plan’s broken, so stop fixing the slides. Tell them what you’d do instead.', 'Say “I think this is going to be late” today. You’ll hate it less than saying it on the day.'],
        ['Tell someone what you’d really like to be doing there. They may think you’re happy where you are.', 'Dig out something you made that you were proud of. Same hands.'],
        ['You don’t know what that email meant. Go over and ask, with your face.', 'Nobody’s been holding that against you. Ask, if you have to, and then get on with your day.'],
        ['Tell people it went well. You can say “I did that” and then stop talking.', 'Some part of it was fun once. Do that part first tomorrow, before the inbox.'],
        ['You keep having the same idea. Put it in front of somebody.', 'That mistake’s old enough to go to school. You learned the thing, so you can stop reading it aloud.'],
        ['Finish it, send it, and tell them it’s finished. Then take an actual lunch.', 'Do the last boring bit. The file names, the thank-you note, all that.'],
      ],
    },
    somebody: {
      label: 'somebody',
      lead: 'About them.',
      lines: [
        ['Text them something silly. It doesn’t need a reason, and it doesn’t need three drafts.', 'You like them. Fine. See how they treat a waiter before you rearrange your life.'],
        ['Suggest a day and a place. “We should hang out” has had its chance.', 'Stop being so charming and tell them what’s bothering you.'],
        ['They changed the subject last time, and you saw it. Ask about that, gently.', 'You’ve told everyone how you feel about them. You’ve missed somebody out.'],
        ['Feed them. Or let them feed you, if that’s the problem.', 'You can love them and not do their laundry.'],
        ['Say what you will and won’t do, once, in a normal voice. Then stick to it.', 'They’re a grown-up. Let them pick the wrong restaurant.'],
        ['Ask somebody who’s been through it. An aunt, maybe. Aunts know things.', 'It doesn’t have to look like anyone else’s version. Ask what the two of you would actually like.'],
        ['Tell them plainly. “I like you,” or “I miss you,” or “that hurt.” Pick whichever’s true.', 'One of you is always the one who calls. Say so, and don’t make it a joke.'],
        ['Go and see them. If you wait for a good week, you’ll be waiting a while.', 'You’re trying to win this one. Against them! Stop the car.'],
        ['When they snap, something hurts. You can be kind about it from the next room.', 'You’ve been the strong one for both of you. Tell them it’s their turn this week.'],
        ['Take a night to yourself before you answer. Tell them that’s what you’re doing, so they don’t guess.', 'They think you’ve gone off them. Send one line. “Been hiding, miss you” will do.'],
        ['If it’s a good patch, enjoy it. Take a photo, make a plan, don’t analyze it.', 'They may just be having a rotten month, with you standing nearest. Ask how the month’s going.'],
        ['Tell them how it went from your side, without the word “always.”', 'Do your half of the apology first. Keep it short, and leave out the “but.”'],
        ['Let them be a bit wrong about you for now. You don’t have to send a correction.', 'You’ve been waiting for them to change. Have you asked if they’re planning to?'],
        ['You can miss them for as long as you like. You don’t have to do anything about it.', 'Read the old messages one more time if you have to. Then go and sit with somebody who’s here.'],
        ['Meet in the middle, somewhere with food. Neither of you gets to be completely right.', 'You’re all over them or you’ve vanished. Try a normal Tuesday amount.'],
        ['Notice how you feel on the way home from seeing them. Do it three times and you’ll know.', 'You’ve got some distance now. Keep it a while longer, even when they’re being funny.'],
        ['If it came out badly, at least it came out. Don’t take it back just to make dinner easier.', 'You both know there’s a thing. Bring it up on a walk, it’s easier side by side.'],
        ['Let them be nice to you. Don’t make a joke. Just say thanks.', 'Somebody let you down once, and you’ve been sending everyone else the bill.'],
        ['You’ve decided what they meant. You were on the other end of a phone. Ask.', 'It was mostly a mix-up. Somebody has to go first, and you’re already thinking about it.'],
        ['Go and do something stupid together. Mini golf. Bring a prize.', 'You’re fonder of them than you’ve been letting on. They’d probably like to hear it.'],
        ['If you’ve been meaning to get in touch, do it. If it’s been years, start with “it’s been years.”', 'You’ve been sorry about that for long enough. Have dinner.'],
        ['Tell them what they’ve done for you, all of it. Embarrass everyone.', 'There’s one thing you never got to say. Write it down, even if you don’t send it.'],
      ],
    },
    choice: {
      label: 'a decision',
      lead: 'About that decision.',
      lines: [
        ['Pick the one that scares you a little and makes you want to pack.', 'Don’t do it because you’re bored. Go for a walk, have a sandwich, then look at it again.'],
        ['Stop collecting options. Pick one and try it for a week.', 'Read the part nobody’s excited to talk about. It’s near the bottom.'],
        ['You’ve told somebody about this already. Which one did you talk about longer?', 'You made up your mind a while ago. The rest has been paperwork.'],
        ['Which one would you still want to look after in February?', 'You’re picking the one that suits everybody. You’re also one of the everybody.'],
        ['Give it a deadline. Friday, five o’clock, then dinner.', 'You want to plan all nine steps. You only have to choose the first one.'],
        ['Find somebody who picked the one you’re leaning toward. Ask them how their Mondays are.', 'Cross off the one you only put there because you’re supposed to want it.'],
        ['Write down which one you want and which one you’d feel guilty about. Look at the paper.', 'You’re trying to keep both. Somebody’s going to have to hear no, and it’ll be kinder this week.'],
        ['Choose, and then stop reading reviews.', 'You’ve been going fast so you won’t have to decide. Take your foot off for a day.'],
        ['You can say no nicely. You can also say yes without being sure.', 'Don’t decide this one tired. Sleep, eat, and ask yourself again.'],
        ['Take it for a walk by yourself, no podcast.', 'You’ve been going round this alone for too long. Say it out loud to someone and watch their eyebrows.'],
        ['You can probably change your mind later. Pick the one that’s open now.', 'You can’t work out how it’ll go. Nobody could. Which one would you be okay with on a bad day?'],
        ['Write out what each one costs. Money, time, who you’d have to call.', 'You’ve been talking one of them up. Say the bad part, just to be fair.'],
        ['You may not have to answer today. Check, though. Is that true, or do you just like the hammock?', 'You were waiting for more information. This is the information.'],
        ['One of these is over already. That makes it a shorter list.', 'You keep putting the old one back on the list. Take it off for a day and see how you sleep.'],
        ['Try a small piece of each. A weekend, a class, a borrowed one.', 'You’re trying to invent a third option with all the good bits. How long have you been at it?'],
        ['One of them’s easy, and you’ll hate it by the third week. You know which.', 'You’ve already said no to the bad one once. Say it again, it gets shorter.'],
        ['Say it goes wrong. What do you do the next morning? If you’ve got an answer, you can go ahead.', 'You’ve got a bad feeling about one of them. Go and knock on the wall.'],
        ['Forget which one’s sensible for a minute. Which one did you smile about?', 'You’ve left out the one you really want because it seems unlikely. Put it on the list.'],
        ['You’re missing a piece. Find out that one thing, and leave it alone until you do.', 'It looked scarier last week. Go and look again while it’s light out.'],
        ['Take the one you’d tell people about with your mouth full.', 'You’re allowed to pick the fun one. Nobody’s checking.'],
        ['You at sixteen had an opinion about this. What was it?', 'You picked wrong once and you’ve been flinching ever since. This is a different one.'],
        ['You’re ready. Pick it, tell people, and order something nice.', 'Finish the thing you’re in the middle of first. It might only take an afternoon.'],
      ],
    },
    me: {
      label: 'me',
      lead: 'About you.',
      lines: [
        ['Do something you’ve never done, where nobody knows you. Be terrible at it.', 'You’re not too old to start. Go and stand at the back with the other beginners.'],
        ['You’re good at more than you put on the form. Write the whole list, including the odd ones.', 'You do a very good impression of somebody who’s fine. Take a night off from it.'],
        ['Give yourself an hour with nothing on. No music, no scrolling. See who turns up.', 'You’ve been asking what’s wrong with you. Try asking what you’re upset about.'],
        ['Eat lunch. A real one, on a plate, sitting down.', 'You’d never let a friend live on what you’ve eaten this week. Go and buy groceries.'],
        ['Pick one thing you’ll do every day. Make it so small it’s embarrassing.', 'You can put down the clipboard. It’s Sunday somewhere.'],
        ['Go back to something you used to do every week. You never actually decided to stop.', 'Some of those rules came from somebody else. Find out who gave you the one about resting.'],
        ['Take yourself out. Get the table by the window.', 'You’ve been cutting yourself in half to keep people happy. Who got the good half?'],
        ['You’re on a roll. Drink some water and keep going.', 'You’ve been getting up early to worry. Go back to bed.'],
        ['You got through something and never mentioned it to anyone. Go and get a cake.', 'You’re tired. Lie down. The dishes will understand.'],
        ['Take yourself off somewhere quiet, and tell one person where you’ve gone.', 'You’ve had a lot of evenings with just you. Invite somebody over, even if the place is a mess.'],
        ['You’re changing a bit. Buy the shoes.', 'It’s been a bad run. Keep your appointments, eat the soup, wait for the turn.'],
        ['How much sleep are you getting? Say the actual number.', 'You’ve been judging yourself by your worst afternoon. Call some of the other afternoons as witnesses.'],
        ['Lie on the floor for ten minutes. It’s surprisingly good down there.', 'You let everyone go ahead of you, and now you’re at the back. Get in line.'],
        ['You don’t like that anymore. You can stop saying you do.', 'You’re still dressing for somebody you used to be. Clear out one drawer.'],
        ['Get some outside, some company and some sleep. All three, before Sunday.', 'You’ve done nothing but one thing for days. Do literally anything else for an hour.'],
        ['You know what you reach for when you’re sad. Put something else next to it.', 'You’ve been good about it and nobody’s clapped. Tell someone how long it’s been.'],
        ['You fell apart a bit. Okay. Sit down, and don’t fix anything until you’ve eaten.', 'You’re more worn down than you’re telling people. Cancel something this week, and let one person know why.'],
        ['You’re getting better at this. Go easy, and leave the porch light on.', 'Somebody thinks the world of you, and you keep changing the subject. Let them say it.'],
        ['Your head gets dramatic after dark. Nothing it says counts until you’ve slept.', 'You didn’t imagine it, and it’s nearly over. Open the curtains.'],
        ['Go outside with no errand. Wave at a dog.', 'You had a nice afternoon and felt a bit guilty about it. Have another one.'],
        ['You keep saying “one day I’d like to.” Put a date next to it.', 'You did what you could on about four hours’ sleep. Let that one go to bed.'],
        ['Look how far that was. And you did it in those shoes.', 'You’re nearly through this bit. Don’t start redecorating yourself yet.'],
      ],
    },
  },
  // What the page says before any card is turned, going by the clock on the visitor's own computer.
  hints: {
    usual: 'Think of something that’s been on your mind.',
    late: 'It’s late. Think of whatever’s keeping you up.',
    early: 'You’re up early. Think of the first thing you thought of today.',
    monday: 'It’s Monday. Think of something, and it can’t be your inbox.',
    sunday: 'Sunday night. Think of the thing you’ve been putting off thinking about.',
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
      0: { way: -1, toward: 'The Fool is strolling toward {card} with his chin up, and he hasn’t noticed it yet.', away: 'The Fool has his back to the other two and he’s on his way out. Part of you would like to go with him.' },
      9: { way: -1, toward: 'The Hermit is holding his lantern out toward {card}. Look there first.', away: 'The Hermit has his back to the other two. There’s a part of this you’ll need to think about alone.' },
      13: { way: 1, toward: 'Death is riding toward {card}. Whatever that one’s about won’t stay the way it is.', away: 'Death is riding away from the other two. That might have been the worst of it, back there.' },
      19: { way: 1, toward: 'The kid in the Sun is riding straight at {card} with both arms out. That’s the part to feel good about.', away: 'The kid in the Sun is already riding off ahead of the other two. Go with them. The other stuff will still be there.' },
      21: { way: -1, toward: 'The dancer in the World is looking back at {card}. You’re further past that than you think.', away: 'The dancer in the World is looking the other way from the rest. You’re more done with this than you’ve told anyone.' },
    },
    // One card the other way up from the rest, by where it landed: where you are, in the way, to try.
    oneReversed: [
      ['{card} is the only one upside down, and that’s you. Everything else here is standing up fine.', 'Two cards on their feet and you’re the one on your head. Go easy.'],
      ['{card} is in the way and it’s upside down. So the trouble’s mostly in your head, which is a bad place for it.', 'The thing in the way is upside down. It’s got a worse grip than it’s letting on.'],
      ['The advice came up on its head. You’re not going to like the advice.', 'Two fine, and the advice upside down. You’ve been doing the exact opposite, haven’t you.'],
    ],
    oneUpright: [
      ['Everything’s upside down except {card}, and that’s where you’re standing. Good spot. Stay there a minute.', 'The other two are on their heads. You’re not. Start there.'],
      ['The only thing standing up straight is {card}, and it’s right in your way. At least you can see it.', 'The thing in the way is the one card standing up straight. So no, you didn’t make it up.'],
      ['Mess, mess, and then {card}, standing up straight. There’s your way out.', 'Only the advice came up the right way. Ignore the rest if you have to.'],
    ],
    allReversed: [
      'All three on their heads. Wow. Okay. It’s been a lot in there, hasn’t it.',
      'Every one of them upside down. You probably look totally fine from the outside.',
      'Three reversed cards. Try turning the whole question around and asking it again.',
    ],
    allUpright: [
      'All three the right way up. It’s out in the open and it’s moving. Let it.',
      'Nothing’s upside down. What you see is pretty much what’s going on.',
      'Three upright cards. You don’t need to dig for a hidden meaning in this one.',
    ],
    // The numbers on the cards.
    rising: ['They came up in order, low to high. So this happens, then this, then this. No skipping.', 'The numbers climb, left to right. You’re moving. It’s slow, but look at the numbers.'],
    falling: ['These run backwards. You left something behind, and you’re going to have to go and get it.', 'It’s a countdown. Look, big, smaller, smallest.'],
    neighbors: ['{first} and {second} live next door to each other in the deck. They talk. Treat them as one problem.', '{first}, then {second}. That’s how the deck goes, one after the other, and you’re on the doorstep between them.'],
    // Which third of the deck they're from: 1 to 7, 8 to 14, 15 to 21.
    early: ['All three from the front of the deck. That’s bosses, parents, crushes, jobs. You know, people.', 'Nothing past number seven. This is all about other people and what they want from you by Friday.'],
    middle: ['All three from the middle of the deck, where nobody talks and everyone’s thinking. This one’s between you and you.', 'All from the quiet middle of the deck. You won’t find this one out by asking around.'],
    late: ['All three from the back of the deck, where the weather is. If this feels like a lot, it is a lot.', 'The big ones, all three. Give yourself more than a weekend for this.'],
    oneOfEach: ['One from the front of the deck, one from the middle, one from the back. This has gotten into everything, like sand.', 'One early, one middle, one late. How long has this been going on?'],
    // A hard card and a kind one.
    hardThenKind: ['{first} first, sorry. Then {second}. It’s worth getting through the one to get to the other.', '{first} is a rough card to see, but look what comes after it.'],
    kindThenHard: ['You get {first}, then {second}. Put a bit of the first one in your pocket.', '{second} turned up late. {first} got here first, so you’ve got some padding.'],
    twoHard: ['{first} and {second}, in one draw. People get up and leave the table for less. Relax, it mostly means you’re throwing things out.', '{first} and {second} in the same draw. As if you didn’t have enough going on.'],
    // What's in the pictures.
    angels: ['There’s an angel in {count} of these, waving. Somebody’s trying to help you and you keep saying you’re fine.', '{Count} of these have an angel in them. You’ve got more help than you’ve been using.'],
    animals: ['There’s an animal in {count} of these. Your gut had this figured out on Monday.', '{Count} of these have an animal in them. Be a bit more like that. Eat, nap, go outside.'],
    seated: ['{Count} of these are sitting down. You’re the only one in a hurry.', 'Lots of chairs. {Count} of these people are sitting down, and they’d like you to pull one up.'],
    suns: ['There’s a sun in {count} of these. Take the sunglasses off, you’re missing it.', '{Count} of these have a sun in them. Go and stand in it.'],
    water: ['There’s water in {count} of these. So it’s a feelings one. Sorry.', '{Count} of these have water in them. You could cry about this, you know. People do.'],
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
