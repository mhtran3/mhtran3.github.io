// The words for the tarot draw in tarot.js. Loads only after the card on the counter is found.
//
// Every reading is about one thing, whatever the visitor has on their mind, but the lines can't know
// what that is. So the first card talks about "something", and the rest call it "it". Never "this is", which
// sounds like a claim about their life.
//
// - `here` is how things stand. Each line belongs to a stage: new, well, drain, trouble, heavy, unfair,
//   paused, stuck, unclear, shared or ending.
// - `snag` is what's in the way. Each line is one kind of trouble: unsaid, waiting, toomuch, unsure,
//   holding, perfect or tired. `not` names the stages a line would argue with, and the card's other
//   line is used for those.
// - `try` is the advice. Each card has an answer for every kind of trouble, and the reading uses the one
//   for the trouble that came up.
//
// Then all together, which reads more like a daily horoscope: it talks to the visitor about their day and the
// people in it, and never repeats or explains the cards. `whole` goes by the first card's stage and the second
// card's trouble. `minds` adds a sentence about the part of life the visitor picked, if they did. The third
// card's `also` is a last thing to look out for, so it has to be all right after any of the others.
//
// Keep it plain and light, like a friend talking. It can guess ("someone may", "you could"), but none of it
// claims to know the visitor, so nothing says "you've been" or "you have", and nothing says "this is".
window.tarotLines = {
  cards: [
    { // 0
      name: 'The Fool',
      here: {
        upright: [
          { stage: 'new', say: 'Something is at the very beginning, and nobody knows yet how it’ll go.' },
          { stage: 'new', say: 'Something is still only an idea, so trying it out wouldn’t cost much.' },
        ],
        reversed: [
          { stage: 'new', say: 'Something is trying to start, and little things keep getting in the way.' },
          { stage: 'new', say: 'Something got started in a rush, and a few steps were skipped along the way.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'toomuch', say: 'It’s easy to say yes to every part of it before knowing how long it all takes.', not: 'ending' },
          { kind: 'unsaid', say: 'There’s a worry about it that hasn’t been said out loud.' },
        ],
        reversed: [
          { kind: 'waiting', say: 'It’s being left until it feels safe, and that could take a while.', not: 'well ending' },
          { kind: 'waiting', say: 'The next part of it feels risky, so it keeps getting put off.' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Just say it, even if it comes out clumsy. People forgive clumsy pretty easily.',
          waiting: 'Do a bit of it today, before you’ve talked yourself out of it.',
          toomuch: 'Choose the one part you’d hate to lose, and put everything else on hold for now.',
          unsure: 'Try a little of it and find out. That’s usually quicker than wondering.',
          holding: 'Pretend you’ve never done it before. A beginner wouldn’t know the old rules.',
          perfect: 'Treat it like a first try. It only needs to give people the idea.',
          tired: 'Take a day off from being responsible, and do something silly.',
        },
        reversed: {
          unsaid: 'Start with one part of it and see how it goes. The rest can come up later.',
          waiting: 'Go ahead with what you’ve got. The rest can come later if you need it.',
          toomuch: 'Finish something before you say yes to anything new. The new things will still be around.',
          unsure: 'Ask something simple and practical, like when, or how much.',
          holding: 'Try it a new way for one day. The old way will still be there tomorrow.',
          perfect: 'Call it done a little early, and see if anybody minds.',
          tired: 'Leave anything new for next week. You don’t have to start it tired.',
        },
      },
      also: {
        upright: [
          'Say yes to a last-minute invitation, even if you only stay an hour.',
          'You’ll find something good by taking a wrong turn.',
        ],
        reversed: [
          'Read things twice before you sign them or send them this week.',
          'An offer that sounds too easy probably comes with a catch.',
        ],
      },
    },
    { // 1
      name: 'The Magician',
      here: {
        upright: [
          { stage: 'well', say: 'Something is ready to go, and everything it needs is already here.' },
          { stage: 'new', say: 'Something new is possible, and the skills for it are already there.' },
        ],
        reversed: [
          { stage: 'stuck', say: 'Something is getting talked about a lot more than it’s getting worked on.' },
          { stage: 'paused', say: 'Something has everything it needs, and it still isn’t getting anywhere.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'There’s always one more thing to get before the next part of it.' },
          { kind: 'toomuch', say: 'Too many parts of it are open at once, and none of them is getting finished.', not: 'well ending' },
        ],
        reversed: [
          { kind: 'unsaid', say: 'It looks easy from the outside, so nobody knows it’s hard.' },
          { kind: 'unsure', say: 'One part of it doesn’t add up yet.' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Say it the way you’d say it to a friend. It doesn’t need to be a speech.',
          waiting: 'Make a rough version with whatever’s already around. It’ll be easier to fix than to imagine.',
          toomuch: 'Give one part your whole attention today. You might be surprised how fast it goes.',
          unsure: 'Check one small part of it yourself. That’s one less thing to guess about.',
          holding: 'Use whatever’s working now, even if it was never part of the plan.',
          perfect: 'Take the easy way this time. It’ll probably come out about the same.',
          tired: 'Do it the easy way this week. You can go back to the long way when you’ve had some rest.',
        },
        reversed: {
          unsaid: 'Tell one person how it’s really going. They might be easier to talk to than you’d think.',
          waiting: 'Give it ten minutes and see how far you get. If you want to stop after that, stop.',
          toomuch: 'Put a few of the pieces somewhere you can’t see them. It’s easier to think that way.',
          unsure: 'Ask somebody who knows more about it. They may clear it up in a minute.',
          holding: 'Drop one part of it that isn’t working. You don’t need something to put in its place yet.',
          perfect: 'Show somebody while it’s still messy. They’ll likely like more of it than you’d expect.',
          tired: 'Ask somebody for a hand with one part of it. People like being asked for something small.',
        },
      },
      also: {
        upright: [
          'Someone will ask you to show them how you do something.',
          'What you need is probably already in a drawer at home.',
        ],
        reversed: [
          'Read the small print on anything you buy this week.',
          'Something you borrowed needs to go back to its owner.',
        ],
      },
    },
    { // 2
      name: 'The High Priestess',
      here: {
        upright: [
          { stage: 'shared', say: 'There’s more to something than people are saying.' },
          { stage: 'paused', say: 'Something is in a quiet spell, and there isn’t much to see from the outside.' },
        ],
        reversed: [
          { stage: 'unclear', say: 'Everybody has an opinion about something, and it’s hard to hear yourself think.' },
          { stage: 'unclear', say: 'Something feels a little off, and it’s hard to move ahead until it’s clear why.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsaid', say: 'Everyone’s guessing about it, because nobody’s said anything.' },
          { kind: 'unsaid', say: 'Part of it is being kept quiet, and other people would want to know.' },
        ],
        reversed: [
          { kind: 'unsure', say: 'There are a lot of opinions about it, and not many facts.' },
          { kind: 'waiting', say: 'It’s waiting for a feeling of being completely sure, and that may not come.' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Say it, and then leave some quiet for the other person. They might need a second.',
          waiting: 'Do the part you already understand. The rest may make more sense from there.',
          toomuch: 'Write all of it down, then cross off whatever you forgot you were even doing.',
          unsure: 'Write down what your gut says, then ask someone if it sounds right to them.',
          holding: 'Notice what bothers you about the old way. You probably already know.',
          perfect: 'Go with your first idea, and don’t go back to change it.',
          tired: 'Have a quiet evening with the phone off. Whatever comes in can wait until morning.',
        },
        reversed: {
          unsaid: 'Tell one person you trust, somewhere private. They can help you work out who else should know.',
          waiting: 'Decide the next step yourself, without checking with anyone, and do it today.',
          toomuch: 'Say no to one part of it, and don’t give a reason. “I can’t this time” is enough.',
          unsure: 'Find the one person who’d really know, and leave the other opinions for later.',
          holding: 'Do one part of it your own way this week, and see if anyone minds.',
          perfect: 'Don’t look at it for one evening. It’ll be easier to judge tomorrow.',
          tired: 'See if one part of it can wait until next week. That might make the rest easier to keep up with.',
        },
      },
      also: {
        upright: [
          'If you get a funny feeling about something, pay attention to it.',
          'You’ll have an odd dream, and it’ll make a good story.',
        ],
        reversed: [
          'Your neighbors will be talking, and you don’t need to join in.',
          'A friend will tell you a secret, and it’ll be a good one.',
        ],
      },
    },
    { // 3
      name: 'The Empress',
      here: {
        upright: [
          { stage: 'well', say: 'Something is growing well, because it’s been well looked after.' },
          { stage: 'well', say: 'Something has had time and care put into it, and it’s beginning to pay off.' },
        ],
        reversed: [
          { stage: 'drain', say: 'Something is taking a lot of care at the moment, and not giving much back.' },
          { stage: 'drain', say: 'Something that usually goes well has been having a slow, low week.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'It’s comfortable where it is, so the next step keeps getting left.', not: 'drain trouble heavy unfair ending' },
          { kind: 'perfect', say: 'It could always be a little nicer, so it never feels good enough.' },
        ],
        reversed: [
          { kind: 'toomuch', say: 'There’s more of it to look after than one week can hold.', not: 'ending' },
          { kind: 'tired', say: 'Everyone else gets looked after first, so there isn’t much energy left for it.' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Talk about it over food. It’s easier to talk when there’s something on the table.',
          waiting: 'Pick one small part and give it a little time every day this week, the way you’d water a plant.',
          toomuch: 'Look after the part that matters most, and let the rest get a little messy.',
          unsure: 'Ask about it in a friendly way, like you’re just curious. People say more when it isn’t a test.',
          holding: 'Swap one part for something you’d enjoy more. It’ll go quicker if you like it.',
          perfect: 'Let somebody enjoy it the way it is. They won’t be looking for the mistakes.',
          tired: 'Eat a proper meal, and let somebody else cook it if you can.',
        },
        reversed: {
          unsaid: 'Bring it up while you’re both doing something else, like the dishes. It feels less like a big talk that way.',
          waiting: 'Try a part of it that nobody else will ever see. It can be as bad as it likes.',
          toomuch: 'Hand one job over to somebody else. Pick one that’s easy to explain.',
          unsure: 'Ask your question once, and then try to leave it alone until they answer.',
          holding: 'Skip one of the old steps and see if it matters. If nobody notices, it can stay skipped.',
          perfect: 'Let somebody help, and try not to redo it after them.',
          tired: 'If somebody offers to help, say yes. They wouldn’t offer if they didn’t want to.',
        },
      },
      also: {
        upright: [
          'Let somebody else do the cooking one night this week.',
          'Get outside for an hour while the weather’s decent.',
        ],
        reversed: [
          'Buy yourself something small, and don’t wait for a special occasion.',
          'Have a proper lunch one day this week, away from your phone.',
        ],
      },
    },
    { // 4
      name: 'The Emperor',
      here: {
        upright: [
          { stage: 'well', say: 'Something has a solid plan behind it, and the plan mostly works.' },
          { stage: 'well', say: 'Something has settled into a routine, and it’s holding up pretty well.' },
        ],
        reversed: [
          { stage: 'trouble', say: 'Something has a lot of rules around it, and some of them only make it harder.' },
          { stage: 'unclear', say: 'Nobody’s really in charge of something, so it’s drifting.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'holding', say: 'The plan for it is an old one, and it’s still being followed.', not: 'new ending' },
          { kind: 'perfect', say: 'There’s a feeling that every part of it has to be done exactly right.' },
        ],
        reversed: [
          { kind: 'waiting', say: 'The next part of it is waiting for somebody to say “go.”', not: 'well' },
          { kind: 'perfect', say: 'Every small part of it gets checked three times before the next one.' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Pick a time to talk about it and put it on the calendar. It’s harder to back out of that way.',
          waiting: 'Pick a date, and tell somebody what it is so you can’t quietly move it.',
          toomuch: 'Make a short list for the week, and leave anything new for the next one.',
          unsure: 'Go straight to whoever’s responsible for it. It saves hearing it from three other people.',
          holding: 'Make a new plan for how things are now. Half a page is enough.',
          perfect: 'Pick a time to stop, and stop then, wherever it is.',
          tired: 'Pick a day to rest and protect it like you would any other appointment.',
        },
        reversed: {
          unsaid: 'Try it out on one person first, and ask what they think you should do.',
          waiting: 'The plan can stay rough. Go ahead with the part you know.',
          toomuch: 'Quietly drop something nobody would notice. If somebody does, you can bring it back.',
          unsure: 'Say “I don’t know yet” out loud, and see who can help. It’s an easier thing to admit than it sounds.',
          holding: 'Cross out the parts of the plan that don’t apply anymore, and see what’s left.',
          perfect: 'Let somebody else do one part their own way. It may turn out better than you’d think.',
          tired: 'Let the small jobs slide this week. A bit of mess won’t hurt anyone.',
        },
      },
      also: {
        upright: [
          'It’s a good week for sorting out bills and paperwork.',
          'People will look to you to pick the restaurant, so have one in mind.',
        ],
        reversed: [
          'A coworker or a relative will give you more instructions than you need.',
          'Let someone else make the plans for once.',
        ],
      },
    },
    { // 5
      name: 'The Hierophant',
      here: {
        upright: [
          { stage: 'shared', say: 'There’s a usual way to do something, and so far that’s what everyone’s going with.' },
          { stage: 'shared', say: 'Other people have done something like it before, and they’d know how it goes.' },
        ],
        reversed: [
          { stage: 'trouble', say: 'The usual way of doing something doesn’t fit this time, and that makes it harder.' },
          { stage: 'shared', say: 'Other people have firm ideas about how something should be done.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'It’s waiting for permission that nobody needs to give.' },
          { kind: 'holding', say: 'It’s always been done this way, even the parts that don’t work.', not: 'new ending' },
        ],
        reversed: [
          { kind: 'unsaid', say: 'It isn’t what people would expect, so nobody’s brought it up.' },
          { kind: 'tired', say: 'It’s tiring to work all of it out alone.' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Ask somebody older how they’d bring it up. They’ve probably had a talk like it before.',
          waiting: 'Do it the usual way for now, just to get moving. You can make it your own later.',
          toomuch: 'Go back to the basics for a while. That’s the part people remember anyway.',
          unsure: 'Look for someone who’s been through it already, and ask what turned out to matter.',
          holding: 'Ask somebody how they’d do it. You can borrow the part you like.',
          perfect: 'Do it the ordinary way. There’s nothing wrong with ordinary.',
          tired: 'Ask for help from somebody who’s been there. They’ll know what kind you need.',
        },
        reversed: {
          unsaid: 'Say it your own way, even if people aren’t used to hearing it. They’ll get what you mean.',
          waiting: 'Go ahead and do it out of order. The proper way can wait.',
          toomuch: 'Skip a step that’s only there because it’s always been there.',
          unsure: 'Ask someone outside of it how it looks to them. They may see something obvious.',
          holding: 'Ask why it’s done that way. If nobody can remember, that’s a pretty good answer.',
          perfect: 'Leave out one small thing you’d normally fuss over, and see if anyone says anything.',
          tired: 'Do only what’s needed this week. The extras can wait until you’ve got the energy.',
        },
      },
      also: {
        upright: [
          'Someone older will tell you a story you’ve heard before, with a new part in it.',
          'Write to an old teacher or an old boss, and they’ll be happy to hear from you.',
        ],
        reversed: [
          'You’ll break a small rule this week, and nothing bad will come of it.',
          'Some of the advice you get will be terrible, however kindly it’s meant.',
        ],
      },
    },
    { // 6
      name: 'The Lovers',
      here: {
        upright: [
          { stage: 'shared', say: 'Two people are in something together, and it matters to both of them.' },
          { stage: 'shared', say: 'Something affects more than one person, even if only one of them is dealing with it.' },
        ],
        reversed: [
          { stage: 'shared', say: 'Two people want different things from something, and both have their reasons.' },
          { stage: 'unfair', say: 'Something is lopsided, with one person doing more of it than the other.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'It’s hard to choose, so the next step keeps moving to next week.', not: 'well ending' },
          { kind: 'unsaid', say: 'One person’s hoping the other one will guess.' },
        ],
        reversed: [
          { kind: 'waiting', say: 'It keeps getting put off for something easier.', not: 'well' },
          { kind: 'holding', say: 'It’s set up for how things used to be, and they’re different now.', not: 'new ending' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Start with the person you’re closest to. Everybody else can hear about it later.',
          waiting: 'Begin with the part you like best. It’s easier to keep going from there.',
          toomuch: 'Keep the part you really care about, and let yourself lose interest in another one.',
          unsure: 'Talk it through with someone who’ll be honest, even if it isn’t what you’d like to hear.',
          holding: 'Go with the way that suits you now. It’s okay if you used to like the other one.',
          perfect: 'Show it to somebody who likes you. They’ll tell you what’s good about it.',
          tired: 'Get someone you like to do part of it with you. Even the dull parts are better with company.',
        },
        reversed: {
          unsaid: 'Have the awkward conversation this week, before it gets any more awkward.',
          waiting: 'Pick any part that looks doable and start there. It doesn’t have to go in order.',
          toomuch: 'Pick one thing for this week, and move the rest to next week without feeling bad about it.',
          unsure: 'Ask the people it involves. They know more about it than anyone who’s guessing.',
          holding: 'Try the other way once, and see which one you’d choose. It might still be the old one.',
          perfect: 'Get the main part right, and let the rest be fine.',
          tired: 'Take one night off, and let somebody else handle it. They may do it differently, and that’s fine.',
        },
      },
      also: {
        upright: [
          'Somebody likes you more than they’re showing.',
          'You’ll be offered two nice things and have to pick one.',
        ],
        reversed: [
          'A small misunderstanding with someone should clear up by the weekend.',
          'You’ll turn something down this week and feel good about it.',
        ],
      },
    },
    { // 7
      name: 'The Chariot',
      here: {
        upright: [
          { stage: 'well', say: 'Something is moving, and mostly in the right direction.' },
          { stage: 'well', say: 'Something has a clear goal, and it’s getting there fairly quickly.' },
        ],
        reversed: [
          { stage: 'stuck', say: 'A lot of effort is going into something, and it isn’t getting very far.' },
          { stage: 'stuck', say: 'Something was moving along fine, and then it stalled.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'toomuch', say: 'It has so many moving parts that some of them are getting missed.' },
          { kind: 'perfect', say: 'There’s a lot of pressure for it to be the best, and that makes it hard to leave alone.' },
        ],
        reversed: [
          { kind: 'toomuch', say: 'There’s something else big going on at the same time, so it only gets half the attention.' },
          { kind: 'waiting', say: 'Not everybody agrees about it yet, so it hasn’t started.', not: 'ending' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Bring it up today. It’ll feel good not to carry it into tomorrow.',
          waiting: 'Do the hardest bit tomorrow morning, before anything else gets a chance to come up.',
          toomuch: 'Finish one thing before you look at the next. It usually goes quicker that way.',
          unsure: 'Go and see for yourself, so you don’t have to rely on what people say.',
          holding: 'Pick the new way and stick with it for a week. The first couple of days will be the slowest.',
          perfect: 'Put your effort into the part people will notice, and do the rest quickly.',
          tired: 'Do the next part and stop there for the day, even if there’s daylight left.',
        },
        reversed: {
          unsaid: 'Start by asking the other person how their week is going. It makes the next part easier. It makes the next part easier for both of you.',
          waiting: 'Give it one slow, unhurried hour this week. Slow still gets there.',
          toomuch: 'Don’t add anything to it for a week. Just finish a piece that’s already there.',
          unsure: 'Hold off on doing any more until you’ve checked with someone. It might save you doing it twice.',
          holding: 'Go a week without doing it the old way. You’ll find out which parts you miss.',
          perfect: 'Leave it alone for a week. If something still bothers you after that, fix that one thing.',
          tired: 'Take one evening off from it, and spend it with someone who’s good company.',
        },
      },
      also: {
        upright: [
          'A short trip will go very well, even if it’s only across town.',
          'You’ll win a small argument, and it’d be nice not to mention it afterwards.',
        ],
        reversed: [
          'Leave a little early if you’re going anywhere, because there’ll be a delay.',
          'Take the slower way home one day this week.',
        ],
      },
    },
    { // 8
      name: 'Strength',
      here: {
        upright: [
          { stage: 'well', say: 'Something is going okay, mostly because of a lot of patience.' },
          { stage: 'heavy', say: 'Something is difficult, and it takes a lot of patience to stick with it.' },
        ],
        reversed: [
          { stage: 'drain', say: 'Something has needed a lot of patience, and it’s running low.' },
          { stage: 'trouble', say: 'Something has gone wrong a few times, and that’s hard on anyone’s confidence.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsaid', say: 'Everyone’s being so nice about it that nobody can tell it’s serious.', not: 'well' },
          { kind: 'tired', say: 'It’s a lot of work for one person, and it’s starting to show.' },
        ],
        reversed: [
          { kind: 'tired', say: 'By the end of the day, there isn’t much energy left for it.' },
          { kind: 'perfect', say: 'Every part of it gets the same effort, even the parts that don’t matter much.' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Say it calmly, and let them be upset if they need to be. It can still go well.',
          waiting: 'Pick one small thing to do about it, and do that today. The rest can wait.',
          toomuch: 'The next time somebody asks, say no kindly. Most people will just ask someone else.',
          unsure: 'Ask about the part that’s confusing, without worrying about how the question sounds.',
          holding: 'Change one part of it slowly, and leave the rest alone for now.',
          perfect: 'Go as easy on it as you would on a friend’s work. You’d probably tell them it’s good.',
          tired: 'Take tonight off. If you want help with it, it’ll be easier to ask in the morning.',
        },
        reversed: {
          unsaid: 'Tell one person you trust, even if you only tell them part of it.',
          waiting: 'Pick the easiest part and do that one today. It doesn’t have to be the important part.',
          toomuch: 'Do less of it this week, and don’t apologize. Hardly anyone will ask.',
          unsure: 'Get some sleep before you look into it. It’s hard to be sure of anything late at night.',
          holding: 'Do it differently just once, and be nice to yourself if it’s a little messy.',
          perfect: 'Leave it be for a few days, and do something you don’t have to be good at.',
          tired: 'Rest first. It’ll still be there after a nap.',
        },
      },
      also: {
        upright: [
          'A difficult person will be easier to deal with if you’re gentle.',
          'An animal or a small child will take a liking to you.',
        ],
        reversed: [
          'Don’t compare yourself with anybody online for a few days.',
          'Be patient with the person behind the counter, who’s having a worse day than you.',
        ],
      },
    },
    { // 9
      name: 'The Hermit',
      here: {
        upright: [
          { stage: 'paused', say: 'Something is still at the thinking stage, and nothing’s been decided.' },
          { stage: 'paused', say: 'Something is on hold for now, and it’s not clear for how long.' },
        ],
        reversed: [
          { stage: 'heavy', say: 'Something is harder than it looks from the outside.' },
          { stage: 'heavy', say: 'Something hard is being handled alone, and it’s gotten a little lonely.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'Thinking about it has started to replace doing it.', not: 'well ending' },
          { kind: 'unsaid', say: 'There’s already a decision about it, and nobody else has been told.', not: 'paused stuck unclear' },
        ],
        reversed: [
          { kind: 'tired', say: 'It’s all being done alone, and that’s more tiring than it needs to be.' },
          { kind: 'unsaid', say: 'It’s been quiet for so long that getting in touch about it feels awkward.', not: 'new well' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Write it down before you say it. You can even read it off the paper.',
          waiting: 'Give yourself one evening to think it over. After that, go with whatever you’ve got.',
          toomuch: 'Take a day away from it, then look at what could go. It’s easier to see from a distance.',
          unsure: 'Look into it on your own for a while, one question at a time. Start with the easy one.',
          holding: 'Pick one evening this weekend and work out what makes the new way hard. Then change just that bit.',
          perfect: 'Take a long walk before you look at it again.',
          tired: 'Take a night to yourself, and tell people so they don’t worry.',
        },
        reversed: {
          unsaid: 'Send one person a short message, something like “do you have a minute this week?”',
          waiting: 'Ask someone to do it with you. It’s harder to put off once somebody’s coming over.',
          toomuch: 'Have a friend look at the list and tell you what they’d cut.',
          unsure: 'Tell a friend about it and ask what they’d check. They’ll probably think of something new.',
          holding: 'Talk to someone who does it differently, and try one thing they do.',
          perfect: 'Ask somebody how it looks to them. They’ll see the whole thing, and not just the flaws.',
          tired: 'Ask someone to take a piece of it off your hands. They may not know you’d like that.',
        },
      },
      also: {
        upright: [
          'Keep an hour or two just for yourself.',
          'There’s a book you meant to finish, and this would be a good week for it.',
        ],
        reversed: [
          'An old friend is thinking about you, so you could be the first to call.',
          'If you’re invited to something small, you’ll be glad you went.',
        ],
      },
    },
    { // 10
      name: 'Wheel of Fortune',
      here: {
        upright: [
          { stage: 'well', say: 'Something is changing, and so far it’s changing for the better.' },
          { stage: 'well', say: 'Something has good timing on its side, and a bit of luck too.' },
        ],
        reversed: [
          { stage: 'trouble', say: 'Something has had a run of bad luck, and it’s been hard to keep going.' },
          { stage: 'stuck', say: 'Something keeps going around in circles and ending up in the same place.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'It’s being left to luck, and the next part isn’t getting done.', not: 'well' },
          { kind: 'waiting', say: 'It’s waiting for things to settle down first, and they may not.' },
        ],
        reversed: [
          { kind: 'holding', say: 'The plan for it is an old one, and a lot has changed since then.', not: 'new ending' },
          { kind: 'unsure', say: 'There’s no news about it yet, and it’s hard not to guess.' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Mention it the next time you see them. It doesn’t need a special occasion.',
          waiting: 'Take the next chance that comes up, even if the timing’s a little off.',
          toomuch: 'Let one part of it go this week. You can always pick it up again.',
          unsure: 'Make a plan that works either way. Then it matters less how it turns out.',
          holding: 'Go along with the change for a month before you decide how you feel about it.',
          perfect: 'Let one part of it stay plain. Not everything has to be special.',
          tired: 'Say yes to the next person who offers. Have something small in mind for them to do.',
        },
        reversed: {
          unsaid: 'Wait for a calm day this week, and say it then. People listen better when nobody’s in a rush.',
          waiting: 'Do one small part of it before anything else today. You can go back to the easy things after.',
          toomuch: 'Get one small piece done today, and then stop. It’s still a good day’s work.',
          unsure: 'Ask one person about the part that doesn’t add up, and leave the rest until they answer.',
          holding: 'Change one small thing about it this week. Next week you can change another.',
          perfect: 'Leave it as it is for this week. You can look again next week, if you still want to.',
          tired: 'Keep this week simple, and put something you enjoy at the end of each day.',
        },
      },
      also: {
        upright: [
          'A lucky coincidence will make you smile this week.',
          'Plans are going to change suddenly, and mostly for the better.',
        ],
        reversed: [
          'Take an umbrella, and don’t bet on anything this week.',
          'You’ll lose something small and find it again by the weekend.',
        ],
      },
    },
    { // 11
      name: 'Justice',
      here: {
        upright: [
          { stage: 'shared', say: 'Something needs settling between people, and there’s a fair way to do it.' },
          { stage: 'ending', say: 'Something is close to being settled, and it looks like it’ll be fair.' },
        ],
        reversed: [
          { stage: 'unfair', say: 'Something isn’t fair, and it’s hard to just let it go.' },
          { stage: 'unfair', say: 'There are two sides to something, and only one of them is being heard.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'perfect', say: 'One small mistake in it is getting all the attention.' },
          { kind: 'perfect', say: 'The bar for it is set so high that nothing gets over it.' },
        ],
        reversed: [
          { kind: 'unsure', say: 'Part of the story is missing, and it’s not clear which part.' },
          { kind: 'unsaid', say: 'Nobody wants to be the first to bring up their part in it.' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Tell them how it looks from where you are, and then ask how it looks to them.',
          waiting: 'Write down the next three steps, then only look at the first one.',
          toomuch: 'Add up where the hours go. One part of it probably costs more than it’s worth.',
          unsure: 'Put everything you know in one place before you decide. You may know more than you think.',
          holding: 'Write down what’s good about the old way and what isn’t. Then you can keep the first list.',
          perfect: 'Write down what it really needs. The list is probably short.',
          tired: 'Share the work out more evenly. You might have to tell people how much there is.',
        },
        reversed: {
          unsaid: 'Say your side of it, and be ready to hear something you didn’t know.',
          waiting: 'Go ahead without being completely sure. You’ll know more after than you do now.',
          toomuch: 'Say no to the next request, even a nice one. You can say yes to the one after.',
          unsure: 'Ask somebody else how they see it. It might explain the part that doesn’t add up.',
          holding: 'Think of what went wrong last time, and change that one thing.',
          perfect: 'Forgive one mistake in it, and move on to something else.',
          tired: 'Hand back one job that was never really yours.',
        },
      },
      also: {
        upright: [
          'Something you were owed is on its way back to you.',
          'Someone will be glad you told them the truth.',
        ],
        reversed: [
          'You’ll get blamed for something small that wasn’t your fault, and it’ll blow over.',
          'Check the bill before you pay it.',
        ],
      },
    },
    { // 12
      name: 'The Hanged Man',
      here: {
        upright: [
          { stage: 'paused', say: 'Something is on pause, and it isn’t going to move by itself.' },
          { stage: 'paused', say: 'Something is caught up behind something else, so it’s been sitting still.' },
        ],
        reversed: [
          { stage: 'paused', say: 'Something has been on hold for longer than anyone planned.' },
          { stage: 'drain', say: 'Something takes more than it gives back, and it’s been like that for a while.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsaid', say: 'Staying quiet about it is being taken for a yes.' },
          { kind: 'waiting', say: 'The next step is waiting on somebody else, and nobody’s said how long it’ll take.', not: 'well' },
        ],
        reversed: [
          { kind: 'waiting', say: 'It’s waiting for a sign, and there may not be one.', not: 'well' },
          { kind: 'tired', say: 'It takes up a lot of time, and there isn’t much left over for rest.' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Before you say anything, try telling the story from their side. You might word it differently after that.',
          waiting: 'Choose a day this week to start, and leave it alone until then.',
          toomuch: 'Move something to next week, and tell people today so nobody’s surprised.',
          unsure: 'Get somebody who isn’t involved to take a look. It’s easier to be fair from the outside.',
          holding: 'Do it in a different order, just to see. You might find a step you don’t need.',
          perfect: 'Show it to one person you trust, exactly as it is, and ask what they like.',
          tired: 'Take a real day off, the kind where nobody can ask you for anything.',
        },
        reversed: {
          unsaid: 'Skip the hints and say it straight. Hints are easy to miss.',
          waiting: 'Do something small about it by Friday. It really can be small.',
          toomuch: 'Let go of a part that doesn’t give you much back. The time could go to one that does.',
          unsure: 'Ask for a straight answer. Even “I don’t know” would tell you something.',
          holding: 'Try one part of it a new way, and leave the rest alone. It isn’t a big risk like that.',
          perfect: 'Pick one detail that’s close enough, and let it stay the way it is.',
          tired: 'Skip something this week, and use that time to lie down.',
        },
      },
      also: {
        upright: [
          'Your best idea this week will come while you’re doing nothing at all.',
          'There’ll be some waiting around, so bring a book.',
        ],
        reversed: [
          'Your weekend should turn out quieter than planned, and nicer for it.',
          'A parcel or a message will arrive once you stop checking for it.',
        ],
      },
    },
    { // 13
      name: 'Death',
      here: {
        upright: [
          { stage: 'ending', say: 'Something is coming to an end, with a bit of tidying up left to do.' },
          { stage: 'ending', say: 'It’s the last stretch of something, with only a little way to go.' },
        ],
        reversed: [
          { stage: 'ending', say: 'Something should be over by now, and it’s still dragging on.' },
          { stage: 'ending', say: 'Something is nearly over, and the end is taking longer than anyone expected.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'holding', say: 'The old way of doing it has stopped working, and it’s still being used.', not: 'new well ending' },
          { kind: 'unsaid', say: 'Everyone acts fine about it, so the one thing that’s wrong never comes up.' },
        ],
        reversed: [
          { kind: 'holding', say: 'It’s hard to give up the old way of doing it, even when it isn’t helping.', not: 'new' },
          { kind: 'holding', say: 'It’s easy to do it the old way, just because it’s familiar.', not: 'ending' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Say it once, clearly, and leave it there. You don’t have to keep explaining.',
          waiting: 'Drop something else this week, and use that time to get started.',
          toomuch: 'Drop one part completely, just for this week, and see if you miss it.',
          unsure: 'Go back over what you know for sure. Some of what’s worrying may only be a guess.',
          holding: 'Let the old way be over. You can still say it was good while it lasted.',
          perfect: 'Say “that’s enough” and close it. It may take a day to stop thinking about it.',
          tired: 'Give one job away for good. Somebody might even like having it.',
        },
        reversed: {
          unsaid: 'Say the hard part first. After that it’s just a conversation.',
          waiting: 'Use what’s already here, and leave the shopping for later. There’s probably enough to begin.',
          toomuch: 'Start by dropping the smallest thing. It’s good practice for the bigger ones.',
          unsure: 'Pick the part that makes the least sense, and ask about that one.',
          holding: 'Let go of one small piece of the old way, maybe one you wouldn’t miss.',
          perfect: 'Do the plain version. Plain and finished is a good result.',
          tired: 'Let one job wait until next week. Pick the one nobody will ask about.',
        },
      },
      also: {
        upright: [
          'Throw out that thing at the back of the closet.',
          'Move something around at home, and see if you like it better.',
        ],
        reversed: [
          'There’s a box somewhere in your house that hasn’t been opened in years.',
          'You’ll think of someone you miss, and it’ll mostly be a nice thought.',
        ],
      },
    },
    { // 14
      name: 'Temperance',
      here: {
        upright: [
          { stage: 'well', say: 'Something is going at a good, steady pace, and that seems to suit it.' },
          { stage: 'well', say: 'Something is coming along slowly, and slowly is working.' },
        ],
        reversed: [
          { stage: 'drain', say: 'Something is out of balance, and other things are getting squeezed out.' },
          { stage: 'drain', say: 'Something needs a lot of hours, and there aren’t enough of them.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'toomuch', say: 'There are a few things about it to fix, and they all came up at once.', not: 'well ending' },
          { kind: 'unsaid', say: 'Everybody’s trying to keep the peace, so nobody’s saying what they really want.' },
        ],
        reversed: [
          { kind: 'toomuch', say: 'All of it feels urgent, and it can’t all be done first.', not: 'well ending' },
          { kind: 'toomuch', say: 'Too much of it lands on the same day.' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Wait for a quiet moment, and don’t hold out for a perfect one.',
          waiting: 'Do a little today and a little tomorrow. By the weekend there’ll be something to show for it.',
          toomuch: 'Do half today and leave half for later in the week. Half is plenty for one day.',
          unsure: 'Ask two different people. The part they agree on is probably true.',
          holding: 'Mix the two. Keep the old steps that work, and swap out the ones that don’t.',
          perfect: 'Aim for pretty good. Pretty good is nicer to live with.',
          tired: 'Trade an hour of it for an hour of rest. You’ll get some of it back in energy.',
        },
        reversed: {
          unsaid: 'Mention it in a sentence or two. If there’s more to say, there’ll be another day for it.',
          waiting: 'Do the smallest version you can think of. It can always get bigger.',
          toomuch: 'Decide where this round ends. Anything new can go in the next one.',
          unsure: 'Put the phone down and ask a real person. They can answer the question you actually have.',
          holding: 'Try the new way on something small first, where it doesn’t matter if it goes wrong.',
          perfect: 'Ease up on the small details for a few days, and see if you miss them.',
          tired: 'Do half of what you planned today. Half is plenty on a day like this.',
        },
      },
      also: {
        upright: [
          'Have a bit of everything this week, and not too much of any one thing.',
          'Two people you know will get along better because of you.',
        ],
        reversed: [
          'Go easy on the coffee, or the shopping, for a few days.',
          'Dinner will be late a couple of nights, so keep something easy in the kitchen.',
        ],
      },
    },
    { // 15
      name: 'The Devil',
      here: {
        upright: [
          { stage: 'stuck', say: 'Something keeps going the same way every week, and it’s hard to change.' },
          { stage: 'heavy', say: 'Something is hard to walk away from, even on the days when it’s no fun.' },
        ],
        reversed: [
          { stage: 'ending', say: 'Something was hard to walk away from for a while, and now it’s nearly over.' },
          { stage: 'ending', say: 'The worst of something is over, and the rest should be easier.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'holding', say: 'It’s done out of habit now, and nobody’s asked why in a while.', not: 'new' },
          { kind: 'toomuch', say: 'Small extras keep getting added to it, and they add up.' },
        ],
        reversed: [
          { kind: 'holding', say: 'It’s easy to slip back into the old way of doing it.' },
          { kind: 'unsaid', say: 'Everyone’s been told it’s fine, so it’s hard to say when it isn’t.' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Say the thing everybody’s been stepping around. Somebody will probably be relieved.',
          waiting: 'Do it tonight, and plan something nice for right after.',
          toomuch: 'Look for something that’s easy to say no to, and start there.',
          unsure: 'Find out where the story came from. It may have changed a bit on the way to you.',
          holding: 'Go one day without the old way and see how it feels. It might be a relief.',
          perfect: 'Check it once, and then hand it over. One look is probably enough.',
          tired: 'Hand off the part that wears you out most. The rest will feel lighter without it.',
        },
        reversed: {
          unsaid: 'Tell one person what you really think. They may tell you what they think too.',
          waiting: 'Do ten minutes of it today, even if there’s a good reason to leave it until tomorrow.',
          toomuch: 'Try to end the week with one thing fewer than you started with. It doesn’t matter much which.',
          unsure: 'Don’t believe the scary version until you’ve checked it. It usually has the fewest facts in it.',
          holding: 'Make the old way a little harder to reach for. You’ll use it less without trying.',
          perfect: 'Take tonight off from fixing it. Nobody else will be able to tell.',
          tired: 'Swap one late night for an early one. It helps more than you’d think.',
        },
      },
      also: {
        upright: [
          'You’ll be tempted by something you don’t need, and a small treat won’t hurt.',
          'Leave your phone in another room for an evening.',
        ],
        reversed: [
          'A bad habit will be easier to drop than you expect.',
          'There’s a subscription somewhere that you forgot to cancel.',
        ],
      },
    },
    { // 16
      name: 'The Tower',
      here: {
        upright: [
          { stage: 'trouble', say: 'Something went wrong all of a sudden, and there’s a lot to sort out.' },
          { stage: 'trouble', say: 'Something was planned one way, and that plan isn’t working anymore.' },
        ],
        reversed: [
          { stage: 'trouble', say: 'Something is a bit shaky at the moment, and it could still be steadied.' },
          { stage: 'trouble', say: 'Something has a problem in it, and it’s still early enough to fix.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsure', say: 'It could go a few different ways from here, and it’s hard to tell which.' },
          { kind: 'perfect', say: 'One thing went wrong with it, and now every part gets checked too much.', not: 'new' },
        ],
        reversed: [
          { kind: 'unsaid', say: 'Everybody’s noticed the problem with it, and nobody’s mentioned it.' },
          { kind: 'tired', say: 'Keeping it from falling apart takes a lot of energy.', not: 'new well' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Get it out in the open, messy or not. It can be tidied up once people know.',
          waiting: 'Pick a day for it before somebody else picks one for you.',
          toomuch: 'Take something off the list, even if it’s half done. You don’t have to finish everything you start.',
          unsure: 'Ask about it directly. Even a short answer would be better than guessing.',
          holding: 'Stop doing it the old way this week, even if you don’t have a new way yet.',
          perfect: 'Do the parts that matter properly, and do the rest quickly.',
          tired: 'Put it down for tonight. Nothing about it will change by morning.',
        },
        reversed: {
          unsaid: 'Bring it up now, while it’s still a small thing.',
          waiting: 'Start with whichever part is ready now. The rest can catch up.',
          toomuch: 'Before anything new goes on the list, take something off.',
          unsure: 'Get someone to look at it with you. Two people notice more than one.',
          holding: 'Change one thing now, while it’s still easy to change.',
          perfect: 'Fix the one thing that really matters, and ignore the other nine.',
          tired: 'Ask for help before you really need it, while there’s still time for people to say yes.',
        },
      },
      also: {
        upright: [
          'Expect a surprise or two, and don’t make your plans too tight.',
          'You’ll hear some unexpected news, and it’ll have everybody talking.',
        ],
        reversed: [
          'The thing you were nervous about will turn out to be nothing much.',
          'A near miss of some kind will end well.',
        ],
      },
    },
    { // 17
      name: 'The Star',
      here: {
        upright: [
          { stage: 'well', say: 'Something is getting better, after a harder stretch.' },
          { stage: 'well', say: 'Something is starting to work, and there’s good reason to be hopeful.' },
        ],
        reversed: [
          { stage: 'heavy', say: 'It’s hard to feel hopeful about something at the moment.' },
          { stage: 'stuck', say: 'Something was exciting at first, and now it’s just sitting there.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'There’s plenty of hoping about it, and nobody’s picked a next step.', not: 'well' },
          { kind: 'holding', say: 'The old way of doing it feels safer, so it keeps coming back.', not: 'new ending' },
        ],
        reversed: [
          { kind: 'tired', say: 'Everybody’s tired, so even the easy parts of it take longer.' },
          { kind: 'tired', say: 'It comes to mind all day long, so there’s no real rest from it.' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Bring it up, and say what you’re hoping for too. People like knowing how they can help.',
          waiting: 'Think about why you wanted it in the first place, and do one thing toward that.',
          toomuch: 'Keep the part you’re looking forward to, and cut one you aren’t.',
          unsure: 'Ask your question, and hope for the best while you wait. There’s nothing else to do about it today.',
          holding: 'Make a new plan for next month, and put something you’re looking forward to in it.',
          perfect: 'Make a list of what’s already good about it. It’s probably most of it.',
          tired: 'Take the night off and do something that feels good. It’s allowed.',
        },
        reversed: {
          unsaid: 'Start with one small, honest sentence, like “I’ve been a little worried about this.”',
          waiting: 'Remember the last time something like it worked out, and start the same way.',
          toomuch: 'Do one small part of it well. That’s enough for now.',
          unsure: 'Write down one thing that’s definitely true, and work from there.',
          holding: 'Keep one good thing from before, and let the rest change around it.',
          perfect: 'Leave it as it is tonight. If it still bothers you tomorrow, change one thing.',
          tired: 'Take ten quiet minutes today. It isn’t much, but it’s a start.',
        },
      },
      also: {
        upright: [
          'Good news is coming from somewhere far away.',
          'You’ll get a small wish this week, so pick a good one.',
        ],
        reversed: [
          'Spend some time with a person who’s easy to be around.',
          'Someone else’s good news will cheer you up more than you’d think.',
        ],
      },
    },
    { // 18
      name: 'The Moon',
      here: {
        upright: [
          { stage: 'unclear', say: 'Something is hard to see clearly, so it’s hard to know where to go with it.' },
          { stage: 'unclear', say: 'Something is half facts and half guesses, and it’s stuck in between.' },
        ],
        reversed: [
          { stage: 'well', say: 'Something is clearer than it was, and it’s going the right way.' },
          { stage: 'ending', say: 'The confusing part of something is over, and the rest looks simpler.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsure', say: 'There are gaps in the story, and worry is filling them in.' },
          { kind: 'unsure', say: 'It’s easy to imagine the worst about it without the facts.' },
        ],
        reversed: [
          { kind: 'unsure', say: 'The facts about it and the guesses are getting mixed up.' },
          { kind: 'unsure', say: 'There are only guesses about it so far, and no real answer.' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Say it plainly, so nobody has to work out what you meant.',
          waiting: 'Go as far as you can see. The next bit usually shows up once you’re there.',
          toomuch: 'Sleep on it before you agree to anything else. It may not sound as good in the morning.',
          unsure: 'Leave it for the morning. Things look stranger at night than they are.',
          holding: 'Try the new way once, even if you can’t tell how it’ll go.',
          perfect: 'Sleep on it before you change anything else. It may look fine in the morning.',
          tired: 'Go to bed early. Everything looks a little worse when you’re tired.',
        },
        reversed: {
          unsaid: 'Practice it out loud when nobody’s home. It sounds less scary the second time.',
          waiting: 'Do the part that scares you the least. It’ll warm you up for the others.',
          toomuch: 'Check what really has to happen this week. The list is probably shorter than it feels.',
          unsure: 'Ask about it instead of imagining the answer. It’ll probably be a relief to hear it.',
          holding: 'Ask if there’s still a reason to do it that way. There may not be.',
          perfect: 'Ask someone which parts they’d change. It’s probably fewer than you think.',
          tired: 'Tell somebody you’re worn out. They may have been wondering how to help.',
        },
      },
      also: {
        upright: [
          'Don’t believe all the gossip you hear this week.',
          'It’s a good night to stay in.',
        ],
        reversed: [
          'A missing sock, key or receipt will turn up by itself.',
          'Someone will finally explain themselves, and it’ll make more sense than you expected.',
        ],
      },
    },
    { // 19
      name: 'The Sun',
      here: {
        upright: [
          { stage: 'well', say: 'Something is going well, and people have noticed.' },
          { stage: 'well', say: 'Something is going nicely, and there’s a lot in it to enjoy.' },
        ],
        reversed: [
          { stage: 'well', say: 'Something is going better than it feels at the moment.' },
          { stage: 'well', say: 'Something is going fine, and it’s just a little flat right now.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsaid', say: 'There’s one small thing wrong with it, and nobody wants to be the one to say so.' },
          { kind: 'toomuch', say: 'There’s so much going on around it that the details are getting missed.' },
        ],
        reversed: [
          { kind: 'unsure', say: 'It’s been a while since anyone checked how it’s really going.', not: 'new' },
          { kind: 'unsaid', say: 'It’s hard to find a good time to bring it up.' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Start with something friendly and go from there. It doesn’t have to be a serious talk.',
          waiting: 'Start with the fun part. Nobody said the boring part has to go first.',
          toomuch: 'Hang on to the part that’s fun, and let go of one that isn’t.',
          unsure: 'Look at it in broad daylight, one fact at a time. It might be simpler than it seemed.',
          holding: 'Do it the way you’ve always wanted to. Now’s as good a time as any.',
          perfect: 'Show it to one person, and then go and enjoy the rest of the day.',
          tired: 'Spend an afternoon outside, and leave all of it at home.',
        },
        reversed: {
          unsaid: 'Start with something you like about it, and then get to the part you don’t.',
          waiting: 'Play around with it for an evening, without trying to be any good at it.',
          toomuch: 'Pick one part for today, and take a proper lunch in the middle of it.',
          unsure: 'Find one thing you can check today, and check it. It’s something to do besides worry.',
          holding: 'Do one part of it differently, just for fun.',
          perfect: 'Check it once more, and then let it go.',
          tired: 'Do one thing today only because you like it. It can be tiny, like a good snack.',
        },
      },
      also: {
        upright: [
          'Somebody will make you laugh this week, in a place where you shouldn’t.',
          'A compliment is coming from a person who doesn’t give many.',
        ],
        reversed: [
          'An outing gets rained off, and what you do in its place will be just as nice.',
          'Do one thing this week only because it’s fun.',
        ],
      },
    },
    { // 20
      name: 'Judgement',
      here: {
        upright: [
          { stage: 'ending', say: 'Something is nearly finished, and it’s a good point to look at how it went.' },
          { stage: 'new', say: 'Something is getting a second chance, so it’s starting over.' },
        ],
        reversed: [
          { stage: 'heavy', say: 'Something from a while ago was never sorted out, and it’s making things harder.' },
          { stage: 'stuck', say: 'Something old keeps coming back, even after it seemed finished.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'It keeps getting left until tomorrow, and then tomorrow comes.', not: 'well' },
          { kind: 'holding', say: 'The plan is to do it the same way as last time, and last time wasn’t great.', not: 'new ending' },
        ],
        reversed: [
          { kind: 'tired', say: 'It’s gotten to the point where resting feels like slacking off.' },
          { kind: 'waiting', say: 'It feels like there’s plenty of time for it, so it keeps slipping.', not: 'well' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Call the person who most needs to know. It’s quicker than getting a message just right.',
          waiting: 'Do one short piece of it today. It’ll be easier to come back to tomorrow.',
          toomuch: 'Think about which part will still matter next month, and do that one.',
          unsure: 'Make the phone call that would settle it. It might only take a few minutes.',
          holding: 'Pick a new way, and forgive the old one. It probably made sense at the time.',
          perfect: 'Hand it over as it is. It’s easier to stop once somebody else has it.',
          tired: 'Take a break from it, and don’t feel guilty. You can come back to it later.',
        },
        reversed: {
          unsaid: 'Say the awkward part and don’t apologize for it. You’re allowed to bring it up.',
          waiting: 'Go ahead and do the next bit before you think about it again. It’s been thought about plenty.',
          toomuch: 'Move one thing to next week, and don’t fill the gap with something else.',
          unsure: 'Ask again, even if you’ve asked before. They may know more by now.',
          holding: 'Start with the part that’s bothered you the longest, and do that one differently.',
          perfect: 'Let it be finished. You don’t have to be completely happy with it.',
          tired: 'Tell one person where it’s gotten to. The rest can wait for another day.',
        },
      },
      also: {
        upright: [
          'You’ll hear from someone you’d nearly forgotten.',
          'A second chance at something small is coming around.',
        ],
        reversed: [
          'Someone will apologize to you, a little late and a little clumsily.',
          'There’s an old photo worth looking for this week.',
        ],
      },
    },
    { // 21
      name: 'The World',
      here: {
        upright: [
          { stage: 'ending', say: 'Something is finished, or so close that it nearly counts.' },
          { stage: 'ending', say: 'Something has come a long way, and it’s nearly done.' },
        ],
        reversed: [
          { stage: 'ending', say: 'Something is almost done, except for one last piece.' },
          { stage: 'stuck', say: 'Something got to ninety percent done, and it’s staying at ninety.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsure', say: 'It isn’t clear what comes after it, and nobody’s asked.' },
          { kind: 'toomuch', say: 'People keep asking for a bit more of it, and nobody’s said no.', not: 'paused stuck unclear' },
        ],
        reversed: [
          { kind: 'perfect', say: 'It keeps getting touched up, so it never gets shown to anyone.' },
          { kind: 'toomuch', say: 'There’s always one more part to add, so it keeps getting bigger.', not: 'well ending' },
        ],
      },
      try: {
        upright: {
          unsaid: 'Tell the person it affects the most. They’d want to hear it from you.',
          waiting: 'Decide what counts as finished, and put a date next to it.',
          toomuch: 'Finish one piece all the way before starting another. Crossing it off feels good.',
          unsure: 'Write down everything that’s known so far. There may only be one or two gaps.',
          holding: 'Finish up with the old way, and tell people you’re changing it. They’ll help you stick to it.',
          perfect: 'Decide what “done” means before you go back to it, and stop when you get there.',
          tired: 'Look at how much is already done, then rest before the next part.',
        },
        reversed: {
          unsaid: 'Say the one thing that keeps getting left out. It’s probably the part that explains the rest.',
          waiting: 'Look for the smallest thing that’s left, and get that one out of the way.',
          toomuch: 'Stop adding to it, and finish what’s there. What’s there is probably enough.',
          unsure: 'Ask the question that bothers you most, and let the small ones go.',
          holding: 'Change a bit of it now and a bit more next week. Slow changes tend to last.',
          perfect: 'Make this version the last one. If something’s really wrong, somebody will say so.',
          tired: 'Stop for today, even if it’s halfway through something. It’ll keep overnight.',
        },
      },
      also: {
        upright: [
          'Something you finish this week deserves a nice dinner.',
          'Start thinking about a trip, even if it’s a long way off.',
        ],
        reversed: [
          'There’s a small errand you keep forgetting, and it’d be nice to have it done.',
          'You’ll find the last piece of something you were looking for.',
        ],
      },
    },
  ],
  // The day, going by the first two cards: the stage, then the trouble.
  whole: {
    new: {
      unsaid: [
        'Today’s a good day to bring something up before it turns into a big conversation. Someone close to you may already be wondering about it.',
        'A friend has time for a proper catch-up this week. They’ll turn out to be a real help with something new.',
        'You may feel like keeping a new idea to yourself for a while. Telling one friend shouldn’t spoil it, and they may have a worry of their own to share.',
      ],
      waiting: [
        'A chance to begin something may come up today, probably at a slightly awkward time. You don’t need to feel ready to say yes to it.',
        'Today looks good for a first try. Your family will tell you to wait a while longer, but that’s up to you.',
        'You may spend part of the day thinking about something you’d like to start. Twenty minutes on it this evening would be a nice beginning.',
      ],
      toomuch: [
        'There’s a new thing asking for your attention, and the older things haven’t gone anywhere. The people around you need to hear that you’re busy this week.',
        'Today could bring a good idea in the middle of a full day. Write it down, and come back to it when there’s a free hour.',
        'It should be an exciting stretch, with more going on than usual. You won’t get to all of it, and the people around you will understand.',
      ],
      unsure: [
        'Today’s better for asking questions than for making promises. You’ll meet someone who tried the same thing and can tell you how it went.',
        'Something new looks promising, and there’s a detail about it you’ll want to check. The answer should be easy enough to find.',
        'People may want to know your plans before you know them yourself. It’s fine to tell them you’re still looking into it.',
      ],
      holding: [
        'You could surprise yourself today by enjoying something you’d normally skip. Somebody at home will tease you a little for it.',
        'A new start is close, and you may be tempted to do it the way you did the last one. A friend might suggest something odd that turns out to be a good idea.',
        'Today should be a good day to change a small habit. It’ll feel strange for about a week, and then you’ll probably stop noticing.',
      ],
      perfect: [
        'Today should be a day for trying things without worrying how they turn out. A friend will ask to see what you’re working on, and it’s all right if it’s rough.',
        'Whatever you start today will probably look a bit clumsy. A person with more practice may offer some advice, and they were clumsy at it once too.',
        'You may be comparing your first try with somebody else’s tenth. Have some fun with it for now, and leave the fixing for later in the week.',
      ],
      tired: [
        'There’s something to look forward to, though maybe not tonight. An early night should put you in a much better mood for it.',
        'A friend is very excited about a plan and wants you to be just as excited. You can like the idea and still ask for a few days.',
        'Today could go slowly, and that won’t hurt anything new that’s on its way. It should pick up once you’re rested.',
      ],
    },
    well: {
      unsaid: [
        'It should be a pleasant day, with one conversation in it that you’d rather skip. It’ll probably go better than you expect.',
        'Things are going your way, and one small thing is still bothering you. The person who could fix it may have no idea.',
        'You’re likely to be in a good mood today, which makes it a good time to be honest with someone. They’ll probably thank you for it.',
      ],
      waiting: [
        'Today looks like a good day to ask for a little more. Someone may say yes faster than you expected.',
        'Luck seems to be on your side for now, so you don’t need to be too careful. Something you were saving for later could happen this week.',
        'Things are going well enough to take the next step. If someone tries to talk you out of it, hear them out and then decide for yourself.',
      ],
      toomuch: [
        'It should be a good day, and a full one. You’ll get asked for a favor, and it’s all right to say no to it.',
        'Good news tends to bring more to do, and you could see some of that this week. Leave yourself an evening with no plans.',
        'People like having you around at the moment, so expect a few invitations. You’ll enjoy them more if you only pick one or two.',
      ],
      unsure: [
        'It looks like a good day, even if one question is still open. Someone will drop the answer into a conversation without realizing it.',
        'Things are mostly going right, so you can afford to be curious. A quick look into something may put your mind at ease.',
        'You’ll hear two versions of the same story today. It shouldn’t spoil anything, but it’s worth finding out which one is right.',
      ],
      holding: [
        'It should be an easy day. A friend will try to talk you into going somewhere new, and you’ll probably like it.',
        'Things are comfortable at the moment, and that’s a good time to try something different. Start with something small, like a different lunch.',
        'A person you trust has a better way of doing something you do every week. Let them show you before you say no.',
      ],
      perfect: [
        'Someone will say something kind about you or your work today. Try to take it without pointing out what’s wrong with it.',
        'It should be an easy day if you let it be. There’s one small thing you’ll want to redo, and nobody else is likely to notice it.',
        'Today’s a day to enjoy how things turned out. You’re probably the only person who’s still looking for mistakes.',
      ],
      tired: [
        'Things are going well, and a day off wouldn’t change that. A neighbor or a coworker will offer to take something off your hands, so let them.',
        'You’ll probably get some good news this week. Save the celebrating for the weekend, when you can enjoy it.',
        'It should be a good day to stop a bit early. The people who count on you will manage fine until tomorrow.',
      ],
    },
    drain: {
      unsaid: [
        'You could use some help today, and the people around you may not know that. One of them will probably say yes if you ask.',
        'People think you don’t mind doing all of this. It might be a good day to tell them it’s getting to be a lot.',
        'It may feel like a long day, mostly because of something you’re keeping to yourself. Call a friend later, even if it’s only to complain a little.',
      ],
      waiting: [
        'There’s a chore you’d love to have done by tonight. An hour on it should be enough, and then the evening’s yours.',
        'A relative will remind you about a thing you were hoping to leave until next week. Getting it over with should make for a much nicer evening.',
        'Today might start slowly and get better once one chore is out of the way. Pick the one that’s been bothering you the most.',
      ],
      toomuch: [
        'Today may ask more of you than you’d like to give. Someone will need to hear the word no, and they’ll probably take it better than you expect.',
        'It could be one of those weeks with too many small things in it. Cancel something you weren’t looking forward to anyway.',
        'Three people will want something from you at the same time. You don’t need to answer them all today.',
      ],
      unsure: [
        'You may be wondering if something is still worth your time. Today could bring a clue, maybe from someone who’s been watching from the side.',
        'It’s a good day to look at where your time and money are going. One of the answers may surprise you.',
        'Somebody will promise you that things get easier soon. Ask them when.',
      ],
      holding: [
        'There’s probably an easier way to do something that wears you out every week. Someone younger or newer than you will be the one to notice it.',
        'You could save yourself some trouble today by not doing things the usual way. If anyone asks why, you can say you’re trying something.',
        'Something you used to enjoy feels more like a chore lately. It’s all right to do it less often and see if you miss it.',
      ],
      perfect: [
        'Today’s a good day to do the short version of everything. The people waiting on you will mostly be happy that it’s done.',
        'You may be putting more care into something than anyone asked for. Finish it early and go do something you like.',
        'Someone with lower standards may seem to be having a better week. You could borrow their way of doing things for a day or two.',
      ],
      tired: [
        'Today should be a day for doing less. Someone may need you, but it can probably wait until you’ve had some sleep.',
        'It’s been tiring lately, and it’s okay to say so. Let somebody else cook, or drive, or decide where to eat.',
        'You may not be very good company today, and people will forgive you for it. A quiet evening should help more than anything else.',
      ],
    },
    trouble: {
      unsaid: [
        'Somebody close to you has guessed that it’s been a rough week. That should make it easier to bring up.',
        'There’s a problem that everyone’s being very polite about. If you’re the one who brings it up, you may find out you’re not alone with it.',
        'There’ll be a small argument today, and it should clear something up. Try to have it in person and not over text.',
      ],
      waiting: [
        'Something needs fixing, and today’s a better day for it than it looks. You may find it takes half the time you expected.',
        'You’ll get a message you don’t feel like opening. Open it anyway, because the news in it is probably better than your guess.',
        'Things have been a bit rough lately, and they could start turning around this week. It’ll likely begin with one small job you do today.',
      ],
      toomuch: [
        'A few things may go wrong at once today, and only one of them really matters. Somebody calm would be good to have around.',
        'It could be a messy day, so keep your plans loose. A person you didn’t expect may step in and help.',
        'Someone might bring you their problem while you’re still busy with yours. You can help them tomorrow.',
      ],
      unsure: [
        'It’s not a good day for jumping to conclusions. Someone may look guilty of something and turn out to have a good explanation.',
        'Something isn’t working, and the reason may be a boring one. Check the simple things before you start to worry.',
        'You may hear some bad news secondhand today. Ask the person it’s about before you believe it.',
      ],
      holding: [
        'A plan will fall through this week, and what replaces it could suit you better. Someone else might be more upset about it than you are.',
        'You may feel like going back to how you used to do things. Give the new way a few more days first.',
        'Today could make you rethink something you were sure about. An old friend may be a good person to talk it over with.',
      ],
      perfect: [
        'Something may go a little wrong today, and it’ll probably be a good story by next week. Most people won’t be half as bothered by it as you are.',
        'The thing you’re fussing over is probably fine for the person who asked for it. Let them see it this week.',
        'You might catch yourself going over an old mistake. The other people who were there have likely forgotten most of it.',
      ],
      tired: [
        'Not much will get solved today, and that’s all right. The problem should look smaller after a good night’s sleep.',
        'You may be short with someone because you’re tired. A quick sorry will fix it, and so would a nap.',
        'It’s been a rough patch, so go easy on yourself this week. Someone may offer help, and you don’t need a reason to take it.',
      ],
    },
    heavy: {
      unsaid: [
        'Something has been weighing on you lately, and today might be a good day to tell someone. They may have noticed already and not known how to ask.',
        'Someone will probably ask how you are today. You could tell them the truth, even if it takes a minute.',
        'It’s been hard lately, and it’s okay to say so. A friend you haven’t talked to in a while will understand it better than you’d expect.',
      ],
      waiting: [
        'Something has been weighing on you lately, and a small part of it could get done today. You might sleep better for it.',
        'You may be waiting for an easier week, and there might not be one right away. Ask someone to sit with you while you make a start.',
        'Today may not feel like the day for hard things. Even one phone call would make the rest of the week easier.',
      ],
      toomuch: [
        'It could be a heavy day, so leave out whatever isn’t urgent. The people who care about you won’t mind a short reply.',
        'There’s one hard thing on your mind and a dozen small ones in the way. Let somebody else take a few of the small ones this week.',
        'People will ask for things today without knowing what kind of week it’s been. You’re allowed to turn them down without explaining.',
      ],
      unsure: [
        'Something has been weighing on you lately, and part of that is not knowing how it’ll turn out. You could hear something more definite in the next few days.',
        'You may be picturing the worst today. Talk to the person who’d actually know, because they’ll probably tell you something milder.',
        'It’s okay not to have an answer yet. Someone may push you for one, and you can tell them you’re still working it out.',
      ],
      holding: [
        'It’s been hard lately, and a small change could help. Someone will show you a quicker way to do something you do every week.',
        'You may miss how things were today. It’s okay to be a bit sad about it and still plan something nice for the weekend.',
        'You’ll surprise someone today, in a good way. Let them ask about it.',
      ],
      perfect: [
        'Today only needs to be all right. If dinner is toast and the laundry waits, that still counts as a good day.',
        'Something has been weighing on you lately, and you may be hard on yourself about how you’re handling it. A friend would probably say you’re doing fine.',
        'You don’t need to be good at everything this week. Someone may even like you better with a few things undone.',
      ],
      tired: [
        'It’s been a hard stretch, and today should be a quiet one if you can manage it. Let someone else be in charge for the evening.',
        'Something has been weighing on you lately, and you’re probably more tired than you’ve let on. Go to bed early, and let the messages wait.',
        'A friend will try to cheer you up today. You don’t need to be cheerful for them, but it might be nice to have the company.',
      ],
    },
    unfair: {
      unsaid: [
        'Somebody is getting more out of an arrangement than they realize. You can tell them today without making it a fight.',
        'You might notice that you’re the one doing the dishes again, so to speak. It’s a good day to say something about it, kindly and early.',
        'A person close to you may not know that something’s been bothering you. They’d probably rather hear it from you than guess.',
      ],
      waiting: [
        'If you’re hoping someone will notice and make it right, you could be waiting a while. Today’s a good day to ask for what you want.',
        'Someone owes you something, even if it’s only a thank-you. You may get it sooner if you bring it up.',
        'Things aren’t quite even at the moment, and this week might be a good time to change that. Say what you’d like, and you’ll probably get a yes faster than you think.',
      ],
      toomuch: [
        'Somebody will hand you a job today that isn’t really yours. You can hand it back with a smile.',
        'You could be the reliable one in more places than you’d like. Let one of them manage without you this week.',
        'A small favor may turn into a big one if you aren’t careful. Decide how much you’re willing to do before you say yes.',
      ],
      unsure: [
        'You may feel like taking sides today. Wait until you’ve talked to the other person, because there could be a part you haven’t heard.',
        'Something doesn’t seem fair, and you may be right about that. Check the details first, so you’re ready if someone argues.',
        'You’ll hear a story that makes another person look bad. It could be true, and it’s still worth asking about.',
      ],
      holding: [
        'Somebody will tell you that’s just how it works. You can still ask them to do it differently, and today’s a decent day to try.',
        'An old arrangement may not suit you anymore. The other person could be thinking the same thing and feel awkward about saying it.',
        'You may be keeping a promise that nobody remembers asking for. It’s all right to bring it to an end this week.',
      ],
      perfect: [
        'You may be doing your share and fixing somebody else’s too. Leave theirs alone today and see what happens.',
        'Someone could criticize a thing they didn’t help with. You can thank them and leave it exactly as it is.',
        'You don’t need to have the perfect argument ready to say that something’s unfair. A plain sentence to the right person could do it today.',
      ],
      tired: [
        'You may be tired of being the one who’s always understanding. Take the day off from it, and let somebody else be patient for once.',
        'A relative or a coworker hasn’t noticed how much you do. Bring it up later in the week, when you’re in a better mood.',
        'It’s a good day to stop keeping score and do something for yourself. The question of who does what can wait until the weekend.',
      ],
    },
    paused: {
      unsaid: [
        'Somebody will be a little quieter than usual today. Ask them about it, and you may get things moving again.',
        'Something has stopped, and it’s possible that two people are each waiting for the other to speak. You could be the one who goes first today.',
        'You may be wondering why you haven’t heard back from someone. Send them another message, because they could be wondering the same about you.',
      ],
      waiting: [
        'Today could be the end of a slow stretch, if you’d like it to be. Pick something small and get it done before dinner.',
        'You may be waiting on a person who’s forgotten all about it. A friendly reminder should get you an answer.',
        'A quiet spell is nice for a while, and you may be getting bored of it. Someone could suggest a plan this week that’s worth getting up for.',
      ],
      toomuch: [
        'One thing is on hold because of all the others, and that’s fine for today. You may get some time back when somebody cancels.',
        'People will ask how a certain thing is going, and it isn’t going anywhere right now. You can tell them it’s waiting until things calm down.',
        'It’ll be a busy week, but not in the part you care about most. Try to keep one evening free for that.',
      ],
      unsure: [
        'It should be a slow day, and a fairly pleasant one. News could come toward the end of the week.',
        'Someone knows more about a delay than they’re telling you. Ask them directly, and they’ll probably be glad you did.',
        'Today’s a good day to look something up that you keep wondering about. It may be the only thing you need before you can go on.',
      ],
      holding: [
        'You’ll get restless today, because every day looks the same lately. Go somewhere new for lunch, or take a different way home.',
        'You’ll meet someone this week who’s easy to talk to. They could have a good idea or two for you.',
        'You might be saving your place in something that’s already changed. Have a look at it this week, in case you don’t want it anymore.',
      ],
      perfect: [
        'You may be holding something back until it’s better. Show it to somebody today, because it’s probably more finished than you think.',
        'It’s an ordinary day, and that’s a fine day to pick something back up. Someone may be pleased just to see it again.',
        'A friend will ask about something you put away a while ago. You could tell them it’s not ready, or you could just show them.',
      ],
      tired: [
        'Today’s a good day to do nothing much. Somebody will think you’re being lazy, and you can let them think so.',
        'Things are quiet for now, and you may need that more than you realize. Your energy should be back in a few days.',
        'You’ll get a free hour or two this week. Try not to fill it with chores.',
      ],
    },
    stuck: {
      unsaid: [
        'You may go over the same thing twice with someone today and still not agree. It might help to say what’s really bothering you about it.',
        'Somebody knows why a thing keeps getting stuck, and they don’t want to upset you. Tell them you’d like to hear it anyway.',
        'There’s a conversation you keep almost having. Today would be as good a day as any for it, and it could be a short one.',
      ],
      waiting: [
        'You’re hoping for a push from somebody today. It could come, but you’d probably get there faster by yourself.',
        'Something hasn’t gone anywhere for a while, and this could be the week it does. Do the easiest part before the day’s over.',
        'Somebody will ask about a thing you were hoping they’d forgotten. Give them a short answer, and then talk about something else.',
      ],
      toomuch: [
        'You could be busy all day today and still feel like nothing got done. Do one thing all the way through before you answer anybody.',
        'There’s too much on the table for any of it to move. A friend with a clear head might help you choose what to drop.',
        'Someone may add one more thing to an already long list. Ask them if it can wait until next month.',
      ],
      unsure: [
        'You may feel like you’re guessing a lot today. Someone nearby probably has the answer, and they won’t think it’s a silly question.',
        'If you keep getting stuck in the same spot, you may be missing one piece of information. A phone call could be all it takes this week.',
        'It’s a better day for finding things out than for deciding. Something you read or overhear could be useful.',
      ],
      holding: [
        'You’ll find yourself trying the same thing again today and getting the same result. Ask a friend how they’d do it.',
        'An old habit could get in your way this week. You’ll probably laugh about it once you notice.',
        'A parent or an old friend will give you advice you’ve heard before. It might be worth actually trying it this time.',
      ],
      perfect: [
        'You could finish something today if you’d let it be a little plain. Someone’s been hoping to see it.',
        'You’ll start the same thing three times today and like none of them. Keep the second one and go have a snack.',
        'A person you admire probably has a drawer full of half-good things. Let one of yours go out the door this week.',
      ],
      tired: [
        'If nothing’s working today, it may be time to stop for the day. It could come to you while you’re doing something else.',
        'You might be annoyed with yourself for not getting further. Take the evening off, and try again when you aren’t so tired.',
        'Somebody will tell you to try harder, and that’s probably not what you need. A slow weekend would do more for you.',
      ],
    },
    unclear: {
      unsaid: [
        'Someone is dropping hints today. You can save you both some time by asking what they mean.',
        'People will say whatever they think you want to hear. Find the one who doesn’t, and ask them.',
        'You could sense that something’s a little off with someone. Ask how they’re doing before you decide it’s about you.',
      ],
      waiting: [
        'Today may not make things much clearer, and you can still do a little. You might understand it better after you’ve tried it.',
        'You’ll get a chance to try something out this week. You don’t need to be sure about it first.',
        'Somebody will ask you a yes or no question today. Go with your first answer, because you can probably change it later.',
      ],
      toomuch: [
        'It’s a noisy sort of day. Go for a walk by yourself, and leave your phone in your pocket.',
        'A lot of people have something to say this week, and they can’t all be right. Listen to one person you trust, and skip the rest.',
        'It may be hard to concentrate today, with so many things half finished. Put a few of them out of sight.',
      ],
      unsure: [
        'It’s a good day to keep your money and your opinions to yourself for a bit. Something should come out this week that changes the picture.',
        'Somebody will sound very sure of themselves today and be wrong. Check it yourself before you repeat it to anyone.',
        'You may not get a straight answer today, even if you ask nicely. Try a different person tomorrow.',
      ],
      holding: [
        'You may reach for what you know today because everything else is a bit confusing. Order something you’ve never tried, just to see.',
        'Someone new will explain an old problem in a way that finally makes sense. Give them a few minutes.',
        'Someone won’t react the way you expect today. It should be a nice surprise.',
      ],
      perfect: [
        'You’ll spend a long time choosing something today, and either one would be fine. Flip a coin if it gets late.',
        'A person in a hurry will want an answer before you feel ready to give one. Tell them what you think so far, and that it might change.',
        'You won’t be able to plan for everything this week. Someone may change the plan anyway, so keep it simple.',
      ],
      tired: [
        'Things will seem more confusing today than they are, especially if you slept badly. Don’t answer any long messages tonight.',
        'You may misread someone today because you’re tired. Assume they meant it kindly, and check with them tomorrow.',
        'It’s a good evening for a film you’ve already seen. Whatever you’re trying to work out should be simpler in a day or two.',
      ],
    },
    shared: {
      unsaid: [
        'Someone close to you may have something to say and be waiting for a quiet moment. Make some time for them today.',
        'Someone will ask you a direct question today. A short, honest answer will go over better than you’d expect.',
        'A person you see often could be a bit distant this week. Ask them to lunch, and let them do most of the talking.',
      ],
      waiting: [
        'Somebody is waiting to hear from you before they make a plan. Let them know today, even if your answer is only a maybe.',
        'You could be asked to join in on something this week. Don’t wait to see who else is going.',
        'There’s a call or a message you keep meaning to get to. The person at the other end would love it if that happened today.',
      ],
      toomuch: [
        'You may feel like you belong to everyone else today. Keep an hour for yourself, and don’t tell anybody what it’s for.',
        'A few people may be counting on you this week, and they could count on each other a bit more. Ask one of them to take a turn.',
        'Two people will tell you very different things today. Listen to both before you say what you think.',
      ],
      unsure: [
        'You may be trying to guess what somebody thinks of you or your idea. Ask them today, because the answer’s probably kinder than your guess.',
        'Someone may say one thing and seem to mean another. It could be nothing, but it’s worth a second question.',
        'There’s going to be a mix-up over a time or a place this week. Double-check with the other person before you leave the house.',
      ],
      holding: [
        'You and someone else may have gotten used to doing things a certain way. Suggest something different today, and see if they’re bored of it too.',
        'An older person in your life has strong ideas about how you should do a thing. Some of it will be useful, and you can leave the rest.',
        'A person you find difficult is in a better mood than last time. It’s a good day to talk to them.',
      ],
      perfect: [
        'You may be worrying about what someone will think. They’re probably busy worrying about what you think.',
        'If you’re having people over or meeting someone soon, don’t go to too much trouble. They’ll remember the company more than the food.',
        'Somebody at home or at work will do a thing differently from how you’d do it today. Let it go if it works, and you’ll both have a nicer evening.',
      ],
      tired: [
        'A friend will want your company today when you’d rather be alone. You can see them another day, and they’ll still like you.',
        'You’re allowed to be tired of talking things over. See the friend who’s happy to sit there and not say much.',
        'Two friends will want you to sort out an argument that isn’t yours. You’re allowed to stay out of it this week.',
      ],
    },
    ending: {
      unsaid: [
        'There may be a thank-you or a sorry you’d like to say to somebody. Today would be a nice day for it.',
        'You’ll run into someone you haven’t seen in years. It should be a nice five minutes.',
        'Things are wrapping up, and someone may be sadder about it than they let on. Ask them how they feel about it.',
      ],
      waiting: [
        'You could finish something today that’s been almost done for a long time. Celebrate a little, even if nobody else knows about it.',
        'You may be putting off the last bit because you don’t know what comes after. Someone could have a suggestion for you this week.',
        'There’s one form, one email or one box left somewhere. Get to it today, and enjoy not thinking about it tomorrow.',
      ],
      toomuch: [
        'A few things may finish around the same time this week, and it could get hectic. Do them one at a time, and say yes if somebody offers to help.',
        'You’re close to the end of something, with a lot of other things going on around it. By next week there should be more room in your days.',
        'Somebody will want to start something new with you before the last thing is done. Ask them to give you until next week.',
      ],
      unsure: [
        'Something is coming to a close, and you may not know what’s next. You could hear about an opportunity from someone you don’t know very well.',
        'You may still wonder how one part of it will turn out. Someone should be able to tell you before the week is over.',
        'People will ask what you’re doing next. You can say you don’t know yet and change the subject.',
      ],
      holding: [
        'You’ll come across something today that you don’t need anymore. Give it to someone who’ll use it.',
        'Somebody will try to talk you into going back to how things were. It’s nice to be asked, and you can still say no.',
        'It’s a sentimental sort of day. Look at the old photos, and then make a plan for next week.',
      ],
      perfect: [
        'You could call something finished today, and nobody would argue. Someone may even wonder what took you so long.',
        'You’ll want to go over something one last time. Go out with a friend first, and then see how you feel about it.',
        'A small mistake may turn up right at the end. Fix it if it takes a minute, and leave it if it doesn’t.',
      ],
      tired: [
        'It’s nearly over, and you may be more worn out than you expected. Plan something easy for the week after.',
        'A friend will ask you out when you’d rather stay in. Next week is fine too.',
        'The last stretch could feel slow today. Do your part and go home, because the rest can be finished without you.',
      ],
    },
  },
  // Only if the visitor says what's on their mind: that part of life, going by the trouble.
  minds: {
    work: {
      label: 'work or school',
      lines: {
        unsaid: [
          'At work or school, there’s one person who’s good at listening, so begin with them.',
          'If something at work or school is bothering you, tell someone before the end of the week.',
          'Someone at work or school will ask for your opinion, and it’s fine to give it.',
        ],
        waiting: [
          'A job or an assignment that’s been sitting there will go faster than you think.',
          'Ask for something at work or school this week, because the timing’s good.',
          'A quick email will settle something at work or school.',
        ],
        toomuch: [
          'Work or school will take as much time as you give it, so pick an hour to stop.',
          'Someone at work or school will offer to help, and you should take them up on it.',
          'There’s something at work or school that can wait until next week, and you probably know which one.',
        ],
        unsure: [
          'At work or school, ask the question everyone else is too shy to ask.',
          'Something at work or school is about to change, so keep your ears open.',
          'You’re doing better at work or school than anyone’s told you.',
        ],
        holding: [
          'A new person or a new tool at work or school will make things easier than you expect.',
          'You’ll get to do something at work or school that isn’t usually your job.',
          'If work or school feels stale, change where you sit or when you start.',
        ],
        perfect: [
          'Hand something in at work or school a little before you’re happy with it.',
          'Someone at work or school will like what you’ve done more than you do.',
          'A mistake at work or school won’t take long to fix.',
        ],
        tired: [
          'Try not to bring any work or homework to bed with you.',
          'Nothing at work or school should need you to stay late this week.',
          'If you can get a day off from work or school, use it.',
        ],
      },
    },
    somebody: {
      label: 'somebody',
      lines: {
        unsaid: [
          'The person on your mind would like to hear how you feel.',
          'The person on your mind has some news to share, so ask what’s new.',
          'The person on your mind would probably like a phone call more than a text.',
        ],
        waiting: [
          'The person on your mind is hoping you’ll make the first move.',
          'If somebody’s on your mind, a short message is enough to start with.',
          'The person on your mind has more free time this week than usual.',
        ],
        toomuch: [
          'The person on your mind would be happy with a short visit.',
          'The person on your mind is just as busy as you are, so don’t read much into a slow reply.',
          'An hour with the person on your mind could be the nicest part of a busy week.',
        ],
        unsure: [
          'The person on your mind is hard to read lately, and it probably isn’t about you.',
          'The person on your mind should be easier to talk to than you think this week.',
          'Ask the person on your mind a different kind of question, and you’ll learn something new about them.',
        ],
        holding: [
          'The person on your mind will surprise you a little this week.',
          'Take the person on your mind somewhere neither of you has been, even if it’s only a new café.',
          'Try not to bring up old arguments with the person on your mind.',
        ],
        perfect: [
          'The person on your mind would enjoy a quiet evening with no big plans.',
          'Don’t spend too long on that message to the person on your mind, and just send it.',
          'The person on your mind will forget something small this week, and it won’t mean much.',
        ],
        tired: [
          'The person on your mind is tired too, so keep things easy between you.',
          'See the person on your mind when you’re rested, because you’ll both enjoy it more.',
          'It’s all right to tell the person on your mind that you need a night in.',
        ],
      },
    },
    choice: {
      label: 'a decision',
      lines: {
        unsaid: [
          'If you’re trying to decide something, let the people it affects hear about it from you first.',
          'Your decision will be easier to explain than you think.',
          'Say your decision out loud to a friend, and see how it sounds.',
        ],
        waiting: [
          'You probably know what you want to decide, so set a day for it.',
          'A decision could get made over one cup of coffee this week.',
          'If you’re choosing between two things, try one for a week and see.',
        ],
        toomuch: [
          'If you’re trying to decide something, wait for a quieter day.',
          'Out of all the decisions waiting for you, only one is due soon.',
          'With a decision on your mind, it’s simpler to choose what you don’t want first.',
        ],
        unsure: [
          'Before you decide, find someone who made the same choice and ask how it went.',
          'There’s one thing you’ll want to know before you decide, and it only takes a phone call.',
          'A decision should get easier this week, once you hear from someone.',
        ],
        holding: [
          'The choice that made sense last year isn’t always the one you’d make now.',
          'When you’re deciding, notice if you’re only picking something because it’s familiar.',
          'You can change your mind about a decision, even if you told people about it.',
        ],
        perfect: [
          'There are probably two good answers to the thing you’re deciding, so you can stop looking for the best one.',
          'Sleep on your decision once more, and then tell somebody what you picked.',
          'If you’re deciding between two things, pick one by the weekend and see how it feels.',
        ],
        tired: [
          'Don’t make your decision tonight if you can help it.',
          'A decision will look different after a weekend off.',
          'If you’re deciding something, write down what you’d pick today, and look at it again on Friday.',
        ],
      },
    },
    me: {
      label: 'me',
      lines: {
        unsaid: [
          'Tell a friend about one thing you’d like for yourself this year.',
          'If there’s something you’d like for your birthday, start dropping hints.',
          'A person who knows you well has a good suggestion, if you ask.',
        ],
        waiting: [
          'If you’d like to do something for yourself, put it on the calendar before the week fills up.',
          'Something you promised yourself could happen this month.',
          'Sign up for the thing you keep looking at.',
        ],
        toomuch: [
          'Keep one evening this week for yourself, and don’t feel guilty about it.',
          'Leave some gaps between your plans, because you’ll want the quiet.',
          'Do something you’re bad at this week, just because it’s fun.',
        ],
        unsure: [
          'You don’t need to know what you want yet.',
          'Try something you’re only a little curious about.',
          'Ask a friend what they think you’re good at.',
        ],
        holding: [
          'You’re due for a change, even if it’s only a haircut.',
          'You don’t need to like the same things you liked five years ago.',
          'A little change to your routine will put you in a better mood.',
        ],
        perfect: [
          'You’re probably the only one who’s counting your mistakes.',
          'Wear the nice thing, and don’t save it for a better day.',
          'Take the photo, even if your hair isn’t right.',
        ],
        tired: [
          'Keep one evening free this week, and don’t let anyone fill it.',
          'Do something this week that isn’t useful at all.',
          'Go to bed early once or twice, and see how much better the week feels.',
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
    '{card} was the first card last time too, so it may be part of the same thing.',
    '{card} was in the way last time too. It’s probably worth dealing with first.',
    '{card} was the advice last time too. It’s probably worth listening to.',
  ],
};
dispatchEvent(new Event('tarot:lines'));
