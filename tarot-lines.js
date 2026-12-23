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
          'You’ve just started and you’re already telling people about it.',
          'Something new’s got hold of you. Your laundry has noticed.',
        ],
        reversed: [
          'Careful or scared? From where you’re standing they look the same.',
          'You keep saying it’s no big deal. You’ve said it to four people now.',
        ],
      },
      snag: {
        upright: [
          'You haven’t looked down. Someone should mention the cliff.',
          'You packed for the fun part and forgot the boring part.',
        ],
        reversed: [
          'You’re waiting to feel ready. People don’t, they just go.',
          'You’re treating a small step like a cliff.',
        ],
      },
      try: {
        upright: [
          'Go. Pack light, bring the dog.',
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
          'Cup, sword, stick, coin. It’s all there, you just haven’t touched any of it.',
          'You’ve got more to work with than you did last time.',
        ],
        reversed: [
          'Great show. How are your feet?',
          'You’re playing dumb about something you’re very good at.',
        ],
      },
      snag: {
        upright: [
          'You talked your way around the problem again. It was a good speech.',
          'You keep adding tools. You had enough three tools ago.',
        ],
        reversed: [
          'Something here is a trick. Someone may be selling you a shortcut, or you may be selling it to yourself.',
          'You’ve explained the plan so well that nobody’s noticed it hasn’t started.',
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
          'There’s a thing you haven’t said out loud. You just thought of it.',
          'You can’t see it yet. You could describe it pretty well, though.',
        ],
        reversed: [
          'You keep arguing with a feeling, and the feeling keeps winning.',
          'There’s a quiet part of this you’ve been talking over.',
        ],
      },
      snag: {
        upright: [
          'Nobody knows. You’ve made sure of that, and now you’re mad nobody’s helping.',
          'You’re reading between the lines when you could just ask.',
        ],
        reversed: [
          'You’ve asked so many people that you can’t hear your own opinion anymore.',
          'You’re carrying somebody’s secret. Might be your own.',
        ],
      },
      try: {
        upright: [
          'One day, no polling your friends. See what you think by dinner.',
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
          'It’s growing! You did that, with all your fussing.',
          'There’s plenty. Go and look in the fridge if you don’t believe it.',
        ],
        reversed: [
          'Everybody’s been fed, driven home and listened to. Who did you?',
          'The well’s a bit low. You’ve been pouring from it all week.',
        ],
      },
      snag: {
        upright: [
          'It’s so comfortable. That’s a very good couch.',
          'You’ve been on your knees weeding for so long you haven’t seen the flowers.',
        ],
        reversed: [
          'You’re hovering. Whatever you’re growing needs some air.',
          'You keep giving people the thing you’d want. They’re being polite about it.',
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
          'You’ve got it handled, more or less. Mostly more.',
          'You built that. It took ages, and it holds.',
        ],
        reversed: [
          'Somebody’s gripping the wheel too hard. Check your knuckles.',
          'There’s a rule for everything here. Half of them are about one guy who left.',
        ],
      },
      snag: {
        upright: [
          'You’re defending the plan now. It was supposed to work for you.',
          'Only you know how it works. You set it up that way, by the way.',
        ],
        reversed: [
          'Nobody’s in charge. It’s not even a secret.',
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
          'You’re doing it how you were taught. Mostly works.',
          'You can still hear them telling you how to hold the knife.',
        ],
        reversed: [
          'You’ve outgrown the way you were taught to do this.',
          'It doesn’t fit anymore and you feel like a traitor.',
        ],
      },
      snag: {
        upright: [
          'You’re waiting for permission from somebody who isn’t going to give it.',
          'Step nine, step ten. What was this for again?',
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
          'There’s somebody in the middle of this. You thought of them straight away.',
          'You’re about to decide something, and you’re hoping they’ll like it.',
        ],
        reversed: [
          'One of you is doing the work. Sometimes both of you is you.',
          'It used to be easy with them. Now you’re rereading your texts.',
        ],
      },
      snag: {
        upright: [
          'You can’t have both. You’ve done the math three times.',
          'You’re asking everybody else which one they’d choose.',
        ],
        reversed: [
          'You haven’t picked, so it’s being picked for you. Slowly.',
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
          'You’re flying. It’s great, isn’t it?',
          'You’ve got a look on your face and people are getting out of the way.',
        ],
        reversed: [
          'So many hours, and you’re about a block from where you started.',
          'You’ve been driving the whole way. Nobody’s even offered.',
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
          'You’ve been dealing with something hard and not saying so. You’re doing okay at it.',
          'People hand you the difficult stuff. They don’t do that with everybody.',
        ],
        reversed: [
          'You’re not lazy. You’re wrecked.',
          'You were this close to saying something. This close.',
        ],
      },
      snag: {
        upright: [
          'You cope so well that nobody asks. You could be on fire.',
          'You’ve hinted so gently that nobody knows there’s a problem.',
        ],
        reversed: [
          'You keep wrestling it. It’s a lion.',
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
          'You’ve gone quiet lately. You needed to.',
          'You can see the whole mess from up here. They can’t.',
        ],
        reversed: [
          'You’ve been on your own with this for too long.',
          'You wanted some quiet. Well, you got it.',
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
          'It’s all moving and you never touched it.',
          'Last week’s over. You can sort of smell it.',
        ],
        reversed: [
          'What a run you’ve had. It isn’t personal. It feels extremely personal.',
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
          'You’re being very fair about this. You’ve got most of the facts. Most.',
          'Bill’s here. It’s about what you’d expect.',
        ],
        reversed: [
          'It isn’t fair. You’re right about that.',
          'You held a trial in your head and found somebody guilty. They’ve no idea.',
        ],
      },
      snag: {
        upright: [
          'You’re keeping score, and you’re winning, and it’s horrible.',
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
          'You’re stuck. You’re weirdly fine about it.',
          'You’re between things. Funny view from here.',
        ],
        reversed: [
          'You’ve been waiting so long that waiting has become the plan.',
          'You’ve been putting up with it in case it pays off. It’s been a while.',
        ],
      },
      snag: {
        upright: [
          'You’re giving something up for them. Do they know?',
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
          'That’s finishing. You’ve started saying “used to.”',
          'You’ve been clearing stuff out. There was a floor under there!',
        ],
        reversed: [
          'That ended a while ago. You’re the only one still turning up.',
          'You know how this one ends. You’re just reading slowly.',
        ],
      },
      snag: {
        upright: [
          'You keep saying goodbye and then standing in the doorway for an hour.',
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
          'Nearly. A bit more, a bit less, nearly.',
          'You’ve started doing a bit of each. It suits you.',
        ],
        reversed: [
          'Too much of it lately. You know what. Yes, that.',
          'Two parts of your life met in the hallway and neither one’s backing up.',
        ],
      },
      snag: {
        upright: [
          'You’re adjusting it so carefully that you never call it done.',
          'You’re keeping the peace. It’s costing you about a night’s sleep a week.',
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
          'It’s got you. Some of it’s really fun, that’s the trouble.',
          'You know exactly what you’re doing. You’re doing it anyway.',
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
          'You’re nearly rid of it and you keep going back for one last look. It’s not even that good.',
          'You’ve quit, but you still have the shortcut saved.',
        ],
      },
      try: {
        upright: [
          'The thing you’d rather not mention. Mention it.',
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
          'Crash. Or give it a minute.',
          'The thing you were relying on turned out to be mostly paint.',
        ],
        reversed: [
          'It’s wobbling. Everyone’s being very polite about the wobble.',
          'You’ve been on tiptoe for weeks. Your calves must be amazing.',
        ],
      },
      snag: {
        upright: [
          'It’s still shaking. Don’t count anything yet.',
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
          'That was a rough one. You’re mending, slowly, in the wrong order.',
          'You’re making plans again. You even bought a notebook.',
        ],
        reversed: [
          'You don’t believe in it like you used to. You still turn up, though.',
          'You’re going through the motions, and you miss it. You really miss it.',
        ],
      },
      snag: {
        upright: [
          'All that hoping. You could have done it twice by now.',
          'You’re wishing for something so big that you can’t see the first step.',
        ],
        reversed: [
          'You’ve decided it won’t work, so you’ve stopped noticing when it does.',
          'Somebody said something nice to you and you argued.',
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
          'Everything looks odd in this light. That bush isn’t a man.',
          'You’ve got half the story and you’re writing the rest yourself. It’s not a comedy.',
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
          'It’s good! It’s actually just good.',
          'You’re in a good mood and it’s getting on people.',
        ],
        reversed: [
          'Something went right and you gave it four seconds.',
          'It’s a nice day and you’re inside, more or less.',
        ],
      },
      snag: {
        upright: [
          'One thing’s wrong and you don’t want to be the one to say it at a party.',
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
          'It’s calling again. You’ve got it on silent.',
          'You found an old photo of yourself and didn’t hate it.',
        ],
        reversed: [
          'You’re still yelling at yourself about that. It’s been over for ages.',
          'You’d do it differently now. You’ve got it all worked out, in the shower.',
        ],
      },
      snag: {
        upright: [
          'You’ve gone back over it so many times there’s a path worn in the grass.',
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
          'You did it. Or it’s Thursday and you’ll have done it by Friday.',
          'You can see the whole thing from here. It’s bigger than you thought, and it’s done.',
        ],
        reversed: [
          'Nearly done. The last bit’s the dull bit, of course it is.',
          'It’s ninety percent done, and it has been for some time.',
        ],
      },
      snag: {
        upright: [
          'You haven’t worked out what comes after this.',
          'You’ve done it so well that people want you to do it again.',
        ],
        reversed: [
          'There’s one loose end. You step over it every morning.',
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
    early: ['All three from the front of the deck. That’s bosses, parents, crushes, jobs. You know, people.'],
    middle: ['All three from the middle of the deck, where nobody talks and everyone’s thinking. This one’s between you and you.'],
    late: ['All three from the back of the deck, where the weather is. If this feels like a lot, it is a lot.'],
    oneOfEach: ['One from the front of the deck, one from the middle, one from the back. This has gotten into everything, like sand.', 'One early, one middle, one late. How long has this been going on?'],
    // A hard card and a kind one.
    hardThenKind: ['{first} first, sorry. Then {second}. It’s worth getting through the one to get to the other.', '{first} is a rough card to see, but look what comes after it.'],
    kindThenHard: ['You get {first}, then {second}. Put a bit of the first one in your pocket.', '{second} turned up late. {first} got here first, so you’ve got some padding.'],
    twoHard: ['{first} and {second}, in one draw. People get up and leave the table for less. Relax, it mostly means you’re throwing things out.'],
    // What's in the pictures.
    angels: ['There’s an angel in {count} of these, waving. Somebody’s trying to help you and you keep saying you’re fine.'],
    animals: ['There’s an animal in {count} of these. Your gut had this figured out on Monday.'],
    seated: ['{Count} of these are sitting down. You’re the only one in a hurry.'],
    suns: ['There’s a sun in {count} of these. Take the sunglasses off, you’re missing it.'],
    water: ['There’s water in {count} of these. So it’s a feelings one. Sorry.'],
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
