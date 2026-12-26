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
// - `try` is what might help. Each card has an answer for every kind of trouble, and the reading uses the
//   one for the trouble that came up. It says something about it and never sets a task ("write it down").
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
          unsaid: 'It might come out a little clumsy, and that’s fine. People forgive clumsy pretty easily.',
          waiting: 'It won’t feel like the right time, and it’ll probably go fine anyway.',
          toomuch: 'There’s one part of it you’d hate to lose. The others can wait without much harm.',
          unsure: 'Some things only make sense once you’re a little way in, and it may be one of them.',
          holding: 'It’s all right to be a beginner at it again. Beginners don’t know the old rules.',
          perfect: 'A first try only has to give people the idea.',
          tired: 'A silly day off would do more good than another sensible one.',
        },
        reversed: {
          unsaid: 'Only a small part of it needs to come out for now. The rest will be easier after that.',
          waiting: 'It doesn’t need much of a plan. A small, slightly silly start would still count.',
          toomuch: 'The new things will still be around next month. It’s fine to say not yet.',
          unsure: 'A simple question would clear up more of it than you’d think, even a silly-sounding one.',
          holding: 'A day of doing it differently won’t break anything. The old way will still be there tomorrow.',
          perfect: 'It could be called done a little early, and nobody would mind.',
          tired: 'Nothing new has to start this week. It’ll be better with some sleep first.',
        },
      },
      also: {
        upright: [
          'A last-minute invitation will be better than it sounds.',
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
          unsaid: 'The way you’d say it to a friend is probably the right way to say it.',
          waiting: 'Most of what it needs is already here. The rest can come later.',
          toomuch: 'It’ll go quicker one thing at a time, even if it feels slower.',
          unsure: 'The missing piece is probably something small and practical, like a date or a price.',
          holding: 'Whatever’s working now is worth keeping, even if it was never part of the plan.',
          perfect: 'The easy way will probably come out about the same.',
          tired: 'The easy way is fine for now. The long way will still be there after some rest.',
        },
        reversed: {
          unsaid: 'The first person to hear how it’s really going will be easier to talk to than you’d think.',
          waiting: 'A rough version will be easier to fix than to imagine.',
          toomuch: 'It’s hard to think with all of it in view. A clear table would help more than a longer day.',
          unsure: 'Somebody you know could clear it up in a minute or two.',
          holding: 'One part of it isn’t working, and it doesn’t need a replacement right away.',
          perfect: 'People will like more of it than you’d expect, mess and all.',
          tired: 'People like being asked for something small, so help should be easy to find.',
        },
      },
      also: {
        upright: [
          'Someone will ask you to show them how you do something.',
          'What you need is probably already in a drawer at home.',
        ],
        reversed: [
          'Something you buy this week will last longer than you expect.',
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
          unsaid: 'There may be a silence after it’s said. The other person will only need a second.',
          waiting: 'Some of it already makes sense to you, and that’s enough to go on.',
          toomuch: 'You probably know already which part could go.',
          unsure: 'Your first feeling about it is probably close to right.',
          holding: 'You probably know what bothers you about the old way, even if it’s hard to explain.',
          perfect: 'Your first idea for it was probably the good one.',
          tired: 'A quiet evening with the phone off would be nice. Whatever comes in can wait.',
        },
        reversed: {
          unsaid: 'Somebody you trust can keep it to themselves, and they’ll know what to do.',
          waiting: 'Nobody else needs to approve of it first. You’re a good judge of what comes next.',
          toomuch: '“I can’t this time” is a full answer, and nobody needs the reason.',
          unsure: 'Everybody has an opinion about it, and only one or two of them actually know.',
          holding: 'Your own way of doing it may turn out better than the one you were shown.',
          perfect: 'It’ll be easier to judge tomorrow than it is tonight.',
          tired: 'You’ll know when it’s time to stop, and it may be a bit earlier than planned.',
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
          unsaid: 'It’ll be easier to talk about over a good meal.',
          waiting: 'It’ll come along at its own speed, as long as it gets a little time each week.',
          toomuch: 'The part that matters most will be fine if the rest gets a little messy.',
          unsure: 'People will tell you more if it feels like a chat and not a test.',
          holding: 'You’ll stick with a new way longer if there’s something in it you enjoy.',
          perfect: 'It’s nice the way it is, and people won’t be looking for the mistakes.',
          tired: 'A proper meal will help, especially if somebody else cooks it.',
        },
        reversed: {
          unsaid: 'It should come up naturally while everybody’s busy with something else, like the dishes.',
          waiting: 'Nobody has to see the early part, so it can be as bad as it likes.',
          toomuch: 'Somebody else could do one of these jobs, and they might even like it.',
          unsure: 'An answer’s coming, and worrying about it won’t bring it any sooner.',
          holding: 'One of the old steps isn’t needed anymore, and nobody will notice when it goes.',
          perfect: 'Somebody else may not do it your way, and they’ll still be a good help.',
          tired: 'Someone will offer to help, and they’ll mean it.',
        },
      },
      also: {
        upright: [
          'Let somebody else do the cooking one night this week.',
          'The weather should cooperate for once.',
        ],
        reversed: [
          'You’ll come across a small treat that’s worth the money.',
          'Lunch will be the best part of one of your days this week.',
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
          unsaid: 'You can be firm about it and still be nice. People will like knowing where you stand.',
          waiting: 'It’ll go better with a day set aside for it. Otherwise something else always comes up.',
          toomuch: 'It’ll feel smaller with a limit on it. Anything new can belong to next week.',
          unsure: 'Whoever’s in charge of it can settle it quickly.',
          holding: 'The plan was made for a different time, and it’s all right to change it.',
          perfect: 'There’ll always be one more thing to fix, so at some point you get to say it’s finished.',
          tired: 'A day of rest counts as much as any other appointment.',
        },
        reversed: {
          unsaid: 'Whoever you’re nervous about telling will be more reasonable than they look.',
          waiting: 'The plan can stay rough. Nobody’s going to ask to see it.',
          toomuch: 'Not all of it has to be kept under control. Some of it will sort itself out.',
          unsure: '“I don’t know yet” is a perfectly good answer for now.',
          holding: 'Some of the old rules don’t apply anymore. What’s left is pretty simple.',
          perfect: 'Someone else’s way of doing it may turn out better than you’d think.',
          tired: 'A bit of mess won’t hurt anyone this week.',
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
          unsaid: 'Somebody older has had the same kind of talk before, and they’ll remember how it went.',
          waiting: 'The usual way of doing it is good enough to get things moving.',
          toomuch: 'The basics are enough for a while. They’re the part people remember anyway.',
          unsure: 'Someone else has been through it already, and they’ll remember what turned out to matter.',
          holding: 'Somebody you know does it a little differently, and part of their way would suit you.',
          perfect: 'There’s nothing wrong with the ordinary way of doing it.',
          tired: 'Somebody you know has been this worn out before, and they’ll know what helps.',
        },
        reversed: {
          unsaid: 'It doesn’t need to be said the way everybody else would say it. They’ll get what you mean.',
          waiting: 'Nobody’s checking whether it gets done in the proper order.',
          toomuch: 'One of the steps is only there because it’s always been there. Nobody would miss it.',
          unsure: 'The usual advice may not fit. Someone on the outside could see it more clearly.',
          holding: 'Nobody remembers why it’s done that way, and that’s a pretty good reason to stop.',
          perfect: 'Nobody else is keeping track of the rule you’re worried about breaking.',
          tired: 'Not all of it really has to be done. Some of it is just how it’s usually done.',
        },
      },
      also: {
        upright: [
          'Someone older will tell you a story you’ve heard before, with a new part in it.',
          'An old teacher or an old boss still remembers you fondly.',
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
          unsaid: 'The person you’re closest to would like to know before anyone else.',
          waiting: 'The part you like best is a perfectly good place to begin.',
          toomuch: 'It’s all right to lose interest in some of it, if that leaves more time for the part you love.',
          unsure: 'An honest friend will be a big help here, even if it isn’t all nice to hear.',
          holding: 'You’re allowed to like something different now. The old one was good too.',
          perfect: 'Somebody who likes you is going to like it, and they’ll tell you why.',
          tired: 'Even the dull parts will be better with someone you like around.',
        },
        reversed: {
          unsaid: 'It’ll be awkward for a few minutes, and much less awkward after that.',
          waiting: 'It’s all right if nobody else sees why it matters. It’s enough that you like the idea.',
          toomuch: 'You can’t give everything the same attention, and nobody’s really expecting you to.',
          unsure: 'The people involved know a lot more than the people guessing about it.',
          holding: 'You may go back to the old way in the end, and at least you’ll know why.',
          perfect: 'You don’t have to love every part of it. The main part is right.',
          tired: 'Someone else can handle it for a night. They may do it differently, and that’s fine.',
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
          unsaid: 'It could easily be done today, and then tomorrow starts without it.',
          waiting: 'Once it’s moving, it’ll go faster than anybody expects.',
          toomuch: 'Getting one thing finished will feel better than keeping four of them moving.',
          unsure: 'It’ll look different once you see it for yourself.',
          holding: 'The first couple of days of a new way are the slowest. It picks up after that.',
          perfect: 'The part people will notice is already good. The rest can be quick.',
          tired: 'It’s all right to stop early, even if there’s daylight left.',
        },
        reversed: {
          unsaid: 'There’s no need to get it all out in one go. People will be patient about it.',
          waiting: 'Slow still gets there. One unhurried hour can do a lot for it.',
          toomuch: 'There’s no prize for doing all of it this week.',
          unsure: 'There’s no rush to go further with it until a few things are clearer.',
          holding: 'You’ll find out which parts of the old way you miss, and there may not be many.',
          perfect: 'It won’t get much better by pushing harder at it this week.',
          tired: 'An evening with good company will help more than an evening of trying harder.',
        },
      },
      also: {
        upright: [
          'A short trip will go very well, even if it’s only across town.',
          'You’ll win a small argument, and it’d be nice not to mention it afterwards.',
        ],
        reversed: [
          'Leave a little early if you’re going anywhere, because there’ll be a delay.',
          'The slower way home will turn out to be the nicer one.',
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
          unsaid: 'You can stay calm about it even if somebody gets upset. It can still go well.',
          waiting: 'It takes less courage than it seems to. The first few minutes are the worst of it.',
          toomuch: 'People take a kind no pretty well. Most of them will just ask someone else.',
          unsure: 'The confusing part is confusing for everyone, so there’s no need to feel silly about it.',
          holding: 'It can change a little at a time. That’ll be easier on everybody.',
          perfect: 'If it were a friend’s work, you’d probably tell them it’s good.',
          tired: 'It’ll feel a lot more possible after a night off.',
        },
        reversed: {
          unsaid: 'It’ll feel scarier beforehand than it does once it’s out.',
          waiting: 'The easy part counts too, even if it isn’t the important part.',
          toomuch: 'Less of it would be fine for now. Hardly anyone will notice.',
          unsure: 'It’ll be easier to be sure of anything after a good night’s sleep.',
          holding: 'A new way is bound to be a bit messy at first, so be nice to yourself about it.',
          perfect: 'It’s a good week for doing something you don’t have to be good at.',
          tired: 'It’ll still be there after a nap.',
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
          unsaid: 'A quiet evening alone should make it clearer what needs saying.',
          waiting: 'One more quiet evening to think it over is fine. After that, thinking won’t add much.',
          toomuch: 'A day away from it should make it easier to see what can go.',
          unsure: 'You can work out more of it by yourself than you’d expect, given a quiet hour.',
          holding: 'There’s one thing that makes the new way hard, and it’s probably easy to fix.',
          perfect: 'A long walk will do more for it than another hour of looking at it.',
          tired: 'A night to yourself would be good, and people will understand.',
        },
        reversed: {
          unsaid: 'Somebody would be glad to hear about it, even if they only hear part of it.',
          waiting: 'It’d be easier with company, and somebody would probably say yes to helping.',
          toomuch: 'A friend could look at it and see right away what doesn’t need to be there.',
          unsure: 'It’ll go better talked over with somebody than thought about alone.',
          holding: 'Somebody who does it differently will be happy to show you how.',
          perfect: 'Other people will see the whole thing, and not just the flaws.',
          tired: 'People may not know how tiring it is. Someone would want to help if they did.',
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
          unsaid: 'There’ll be a good opening for it soon, probably when you aren’t looking for one.',
          waiting: 'A chance is coming up, and the timing may be a little off. It’s still a good one.',
          toomuch: 'Some of it will drop off by itself in the next week or two.',
          unsure: 'It could go either way, and you’ll be all right with both.',
          holding: 'It’ll feel normal in about a month. Most changes do.',
          perfect: 'It’s all right if one part of it stays plain.',
          tired: 'Help is on its way, possibly from someone you wouldn’t think to ask.',
        },
        reversed: {
          unsaid: 'The timing hasn’t been great. A calmer day is coming, and people will listen better then.',
          waiting: 'The slow spell won’t last. It should be easier to get going by the weekend.',
          toomuch: 'It’s an unusually busy stretch, and it won’t stay like that.',
          unsure: 'The odd part should make more sense in a few days.',
          holding: 'Only one small thing needs to change for now. The rest can follow when it’s ready.',
          perfect: 'Most of what’s bothering you about it won’t bother you next week.',
          tired: 'It’s a low week. The next one should have more energy in it.',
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
          unsaid: 'Everybody’s side of it deserves to be heard, and that includes yours.',
          waiting: 'It looks like a lot when it’s all seen at once. The next bit is pretty small.',
          toomuch: 'One part of it takes more time than it’s worth, and you may already suspect which.',
          unsure: 'You may know more about it than you think, once the facts are all in one place.',
          holding: 'The old way had some good in it, and there’s no need to throw all of it out.',
          perfect: 'There isn’t much that it really needs. The rest is extra.',
          tired: 'It’d be fair to share the work out more evenly, and people should see that.',
        },
        reversed: {
          unsaid: 'There’s something you don’t know yet about their side of it. It’ll help once it comes out.',
          waiting: 'Nobody’s completely sure about these things beforehand. You’ll know more once it’s going.',
          toomuch: 'Some of it was never your job. It’d be fair to give that part back.',
          unsure: 'There’s another side to it, and hearing it should explain the part that seems odd.',
          holding: 'If it went wrong before, there was probably one particular reason, and that can be fixed.',
          perfect: 'One mistake doesn’t cancel out the rest of it.',
          tired: 'One of these jobs was never really yours.',
        },
      },
      also: {
        upright: [
          'Something you were owed is on its way back to you.',
          'Someone will be glad you told them the truth.',
        ],
        reversed: [
          'You’ll get blamed for something small that wasn’t your fault, and it’ll blow over.',
          'There’ll be a mistake on a bill, and it’ll be easy to fix.',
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
          unsaid: 'It probably looks a bit different from where they are, and it’ll be good to hear how.',
          waiting: 'A short wait won’t hurt it, as long as the wait has an end.',
          toomuch: 'A pause wouldn’t hurt it. People don’t mind waiting if they know about it.',
          unsure: 'It’s easier to be fair about it from a little distance.',
          holding: 'It might make more sense in a different order.',
          perfect: 'It’s good enough to be seen just as it is.',
          tired: 'A day where nobody can ask you for anything would be worth a lot right now.',
        },
        reversed: {
          unsaid: 'Hints are easy to miss. People will need to hear it in plain words.',
          waiting: 'The waiting is more tiring than the thing itself will be.',
          toomuch: 'Some of the time going into it could be spent on something nicer.',
          unsure: 'A straight answer is on its way, even if the answer’s only “I don’t know.”',
          holding: 'It isn’t much of a risk if only one part changes.',
          perfect: 'Some of it only needs to be close enough, and it’s already there.',
          tired: 'Lying down is a perfectly good use of an afternoon.',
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
          unsaid: 'Once is enough, as long as it’s clear. Nobody needs the whole explanation.',
          waiting: 'Something else may have to go to make room for it, and you probably won’t miss it.',
          toomuch: 'One part of it has probably run its course, and it’d be a relief to let it end.',
          unsure: 'What’s known for sure is less worrying than what’s been guessed.',
          holding: 'The old way can be over and still have been good while it lasted.',
          perfect: 'It may take a day or two to stop thinking about it once it’s finished, and then you will.',
          tired: 'One of these jobs could go to somebody else for good, and they might even like it.',
        },
        reversed: {
          unsaid: 'The hard part only takes a minute to say. After that it’s just a conversation.',
          waiting: 'There’s enough here to begin with. The shopping for it can come later.',
          toomuch: 'The smallest thing on the pile will be the easiest to let go of.',
          unsure: 'The old answer may not be right anymore, and the new one shouldn’t be hard to find.',
          holding: 'There’s at least one small piece of the old way that you wouldn’t miss.',
          perfect: 'Plain and finished would be a good result.',
          tired: 'Nobody will ask about most of it before next week.',
        },
      },
      also: {
        upright: [
          'Something at the back of the closet is about to be useful again.',
          'A small change at home will be nicer than you expected.',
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
          unsaid: 'A quiet moment will do. It doesn’t need to be a perfect one.',
          waiting: 'A little today and a little tomorrow adds up. By the weekend there’ll be something to show for it.',
          toomuch: 'Half of it would be plenty for today. It’ll go better at that pace.',
          unsure: 'Two people will tell you different things about it. The part they agree on is probably true.',
          holding: 'The old way and the new way can be mixed. Nobody says it has to be one or the other.',
          perfect: 'Pretty good is nicer to live with than perfect.',
          tired: 'An hour less of it and an hour more of rest would be a good trade.',
        },
        reversed: {
          unsaid: 'A sentence or two is plenty for now. There’ll be another day for the rest.',
          waiting: 'Small is fine. It can always get bigger once it exists.',
          toomuch: 'It’s a lot for one week. It’ll feel better spread over two.',
          unsure: 'The internet will have too many answers. A real person will have the one you need.',
          holding: 'It’s fine if the new way goes wrong a few times. It’s still early.',
          perfect: 'You won’t miss the small details as much as you think.',
          tired: 'Half of what you planned is plenty on a day like this.',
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
          unsaid: 'People keep stepping around it, and somebody will be relieved when it’s finally said.',
          waiting: 'The couch will be very persuasive tonight. You’ll feel pretty good if you beat it.',
          toomuch: 'Saying yes to everything is a hard habit to drop. The second no is easier than the first.',
          unsure: 'The story may have changed a bit on its way to you.',
          holding: 'A day without the old way could be a relief.',
          perfect: 'One look at it was probably enough. The fifth one won’t find anything new.',
          tired: 'The late nights aren’t helping as much as they seem to.',
        },
        reversed: {
          unsaid: 'You’ll feel lighter once one other person knows. They may think the same thing you do.',
          waiting: 'There’ll always be a good reason to leave it until tomorrow, and most of them can be ignored.',
          toomuch: 'You’d be surprised how little happens when one thing doesn’t get done.',
          unsure: 'The scary version of it usually has the fewest facts in it.',
          holding: 'You’ll go back to the old way without thinking, and a bit less every week.',
          perfect: 'Nobody else will be able to tell which part you were worried about.',
          tired: 'It can be put down for a night. Nothing about it will change by morning.',
        },
      },
      also: {
        upright: [
          'You’ll be tempted by something you don’t need, and a small treat won’t hurt.',
          'You’ll forget about your phone for an evening and enjoy it.',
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
          unsaid: 'It’ll be messy once it’s out in the open, and it can be tidied up from there.',
          waiting: 'It’s nicer to choose your own time for it than to have somebody else choose.',
          toomuch: 'A few of these things could fall through and nobody would mind.',
          unsure: 'The real answer should be easier to live with than all the guessing.',
          holding: 'The old way can stop before there’s a new one. A gap for a week or two won’t hurt.',
          perfect: 'It’ll still work with a few things wrong with it.',
          tired: 'People will have more time to help now than they will at the last minute.',
        },
        reversed: {
          unsaid: 'It’s still a small thing for now, and people will be glad it came up early.',
          waiting: 'Part of it is ready now. The rest will catch up.',
          toomuch: 'Some of it can stay half done. Not everything has to be finished.',
          unsure: 'It won’t look so bad with somebody else looking at it too.',
          holding: 'It’s still easy to change, and it won’t always be that easy.',
          perfect: 'Only one thing about it really needs fixing. The other nine are fine.',
          tired: 'It’s all right to skip a night and do something that feels good.',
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
          unsaid: 'There’s room to be hopeful about it. People will like hearing what you want to happen.',
          waiting: 'Whatever made you want it in the first place is probably still a good reason.',
          toomuch: 'The part you’re looking forward to deserves the most room.',
          unsure: 'There’s a good chance the news is fine. It’s okay to hope so while you wait.',
          holding: 'Next month looks better than the last one. There’s room in it for a new plan.',
          perfect: 'Most of it is already good, and that’s easy to forget.',
          tired: 'Your energy will come back, probably sooner than you expect.',
        },
        reversed: {
          unsaid: 'A little worry is nothing to hide. Most people will understand it right away.',
          waiting: 'Something like it has worked out before, and it could again.',
          toomuch: 'One small part done well is enough for now.',
          unsure: 'At least one thing about it is definitely true, and that’s enough to go on for today.',
          holding: 'One good thing from before can stay just as it is.',
          perfect: 'You’ll like it better in a few days, after a break from it.',
          tired: 'Ten quiet minutes isn’t much, and it would still help.',
        },
      },
      also: {
        upright: [
          'Good news is coming from somewhere far away.',
          'You’ll get a small wish this week, so pick a good one.',
        ],
        reversed: [
          'A person who’s easy to be around will have some free time.',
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
          unsaid: 'Plain words will clear up most of it. People are guessing more than you’d think.',
          waiting: 'Not all of it makes sense yet, and it doesn’t have to. It’ll be clearer once you get there.',
          toomuch: 'It may all sound important late at night. Some of it won’t in the morning.',
          unsure: 'Things look stranger at night than they are. It can wait for morning.',
          holding: 'You can’t tell yet how a new way would turn out. It’s worth finding out.',
          perfect: 'It may look fine in the morning, with nothing changed.',
          tired: 'Everything looks a little worse when you’re tired. It’ll look better after some sleep.',
        },
        reversed: {
          unsaid: 'It sounds worse in your head than it will out loud.',
          waiting: 'The scary part is smaller than it looks. You’ll probably laugh about it later.',
          toomuch: 'What really has to happen this week is less than it feels like.',
          unsure: 'Most of what seems strange about it will have an ordinary explanation.',
          holding: 'The reason for doing it that way may be gone by now.',
          perfect: 'The part you’d change is probably one that nobody else sees.',
          tired: 'Somebody may already be wondering how they can help.',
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
          unsaid: 'It can be a friendly talk. Not everything important has to be serious.',
          waiting: 'The fun part can go first. Nobody said it had to be the boring one.',
          toomuch: 'The fun part should be the last thing to go.',
          unsure: 'It’ll probably turn out simpler than it seems now.',
          holding: 'It could be done the way you always wanted to do it. Now’s as good a time as any.',
          perfect: 'It’s good, and you’re allowed to go and enjoy the rest of the day.',
          tired: 'Some sun and fresh air would do you good, with all of it left at home.',
        },
        reversed: {
          unsaid: 'There’s good and bad in it, and people can handle hearing both.',
          waiting: 'It’s allowed to be fun, even if you turn out to be no good at it.',
          toomuch: 'There’s still time for a proper lunch in the middle of it all.',
          unsure: 'One real fact will take care of a lot of the worry.',
          holding: 'A little fun would help it along. It doesn’t all have to be sensible.',
          perfect: 'It’s allowed to be fun without being impressive.',
          tired: 'A good snack and an hour of doing nothing would help more than you’d think.',
        },
      },
      also: {
        upright: [
          'Somebody will make you laugh this week, in a place where you shouldn’t.',
          'A compliment is coming from a person who doesn’t give many.',
        ],
        reversed: [
          'An outing gets rained off, and what you do in its place will be just as nice.',
          'Something you do just for fun will be the highlight of the week.',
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
          unsaid: 'The person who most needs to know will be glad to hear from you.',
          waiting: 'It’ll feel good to finally be in the middle of it.',
          toomuch: 'Only some of it will still matter next month, and that’s a fair way to choose.',
          unsure: 'One phone call could settle it, and it might only take a few minutes.',
          holding: 'The old way probably made sense at the time, and there’s no need to feel bad about it.',
          perfect: 'Somebody’s waiting to see it, and they’ll be happy with it as it is.',
          tired: 'It’s fine to take a break from it and come back later. Nobody will think less of you.',
        },
        reversed: {
          unsaid: 'There’s nothing to apologize for in bringing it up.',
          waiting: 'It’s been thought about plenty. The next bit doesn’t need any more thinking.',
          toomuch: 'It isn’t lazy to leave a gap in the week. You’ll be glad it’s there.',
          unsure: 'People may know more now than they did the last time it came up.',
          holding: 'The part that bothers you the most is the one worth changing.',
          perfect: 'You don’t have to be completely happy with it for it to be done.',
          tired: 'Nobody needs a full report on it this week.',
        },
      },
      also: {
        upright: [
          'You’ll hear from someone you’d nearly forgotten.',
          'A second chance at something small is coming around.',
        ],
        reversed: [
          'Someone will apologize to you, a little late and a little clumsily.',
          'An old photo will turn up and make you laugh.',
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
          unsaid: 'The people it affects the most would like to hear about it from you.',
          waiting: 'It doesn’t have to go on forever. It’ll help to know what counts as finished.',
          toomuch: 'Getting one piece all the way done will make the rest feel lighter.',
          unsure: 'Nearly everything about it is known by now. There may only be one or two gaps.',
          holding: 'People will get used to the new way faster than you expect.',
          perfect: 'It’s closer to finished than it feels.',
          tired: 'A lot of it is already done, and that’s worth a rest.',
        },
        reversed: {
          unsaid: 'One small part keeps getting left out, and it’s probably the part that explains the rest.',
          waiting: 'What’s left is smaller than it looks. One good afternoon could cover most of it.',
          toomuch: 'What’s already there is probably enough. It doesn’t need anything added.',
          unsure: 'Only one of the open questions really matters. The small ones can stay open.',
          holding: 'Slow changes tend to last, so it’s fine to be only halfway there.',
          perfect: 'If something were really wrong with it, somebody would say so.',
          tired: 'Halfway through is an all right place to stop for today. It’ll keep overnight.',
        },
      },
      also: {
        upright: [
          'Something you finish this week deserves a nice dinner.',
          'There’s a nice trip ahead, even if it’s a long way off.',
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
        'You may spend part of the day thinking about something you’d like to start. It’ll be on your mind more than usual, in a good way.',
      ],
      toomuch: [
        'There’s a new thing asking for your attention, and the older things haven’t gone anywhere. The people around you need to hear that you’re busy this week.',
        'Today could bring a good idea in the middle of a full day. It’ll keep until there’s a free hour.',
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
        'Things are comfortable at the moment, and that’s a good time to try something different. A different lunch might be all it takes.',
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
        'It may feel like a long day, mostly because of something you’re keeping to yourself. A friend would happily listen to you complain for a while.',
      ],
      waiting: [
        'There’s a chore you’d love to have done by tonight. An hour on it should be enough, and then the evening’s yours.',
        'A relative will remind you about a thing you were hoping to leave until next week. Getting it over with should make for a much nicer evening.',
        'Today might start slowly and get better once one chore is out of the way. The evening looks much nicer.',
      ],
      toomuch: [
        'Today may ask more of you than you’d like to give. Someone will need to hear the word no, and they’ll probably take it better than you expect.',
        'It could be one of those weeks with too many small things in it. One of them may get canceled, and you won’t be sorry.',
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
        'You may be putting more care into something than anyone asked for. If it’s finished early, you’ll get a nice evening out of it.',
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
        'There’ll be a small argument today, and it should clear something up. You’ll both feel better by the evening.',
      ],
      waiting: [
        'Something needs fixing, and today’s a better day for it than it looks. You may find it takes half the time you expected.',
        'You’ll get a message you don’t feel like opening. The news in it is probably better than your guess.',
        'Things have been a bit rough lately, and they could start turning around this week. It’ll likely begin with something small.',
      ],
      toomuch: [
        'A few things may go wrong at once today, and only one of them really matters. Somebody calm would be good to have around.',
        'It could be a messy day, so keep your plans loose. A person you didn’t expect may step in and help.',
        'Someone might bring you their problem while you’re still busy with yours. You can help them tomorrow.',
      ],
      unsure: [
        'It’s not a good day for jumping to conclusions. Someone may look guilty of something and turn out to have a good explanation.',
        'Something isn’t working, and the reason may be a boring one. It’ll probably be funny once you find it.',
        'You may hear some bad news secondhand today. The person it’s about will tell it differently.',
      ],
      holding: [
        'A plan will fall through this week, and what replaces it could suit you better. Someone else might be more upset about it than you are.',
        'You may feel like going back to how you used to do things. The new way should feel more normal in a few days.',
        'Today could make you rethink something you were sure about. An old friend may be a good person to talk it over with.',
      ],
      perfect: [
        'Something may go a little wrong today, and it’ll probably be a good story by next week. Most people won’t be half as bothered by it as you are.',
        'The thing you’re fussing over is probably fine for the person who asked for it. They’ll be happy just to have it.',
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
        'You may be waiting for an easier week, and there might not be one right away. It’ll feel easier with somebody sitting next to you.',
        'Today may not feel like the day for hard things. You’ll have more patience for them later in the week.',
      ],
      toomuch: [
        'It could be a heavy day, so leave out whatever isn’t urgent. The people who care about you won’t mind a short reply.',
        'There’s one hard thing on your mind and a dozen small ones in the way. Let somebody else take a few of the small ones this week.',
        'People will ask for things today without knowing what kind of week it’s been. You’re allowed to turn them down without explaining.',
      ],
      unsure: [
        'Something has been weighing on you lately, and part of that is not knowing how it’ll turn out. You could hear something more definite in the next few days.',
        'You may be picturing the worst today. The person who’d actually know would probably tell you something milder.',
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
        'Things aren’t quite even at the moment, and this week might be a good time to change that. You’ll probably get a yes faster than you think.',
      ],
      toomuch: [
        'Somebody will hand you a job today that isn’t really yours. You can hand it back with a smile.',
        'You could be the reliable one in more places than you’d like. Let one of them manage without you this week.',
        'A small favor may turn into a big one if you aren’t careful. It’s fine to say yes to only part of it.',
      ],
      unsure: [
        'You may feel like taking sides today. There could be a part of the story you haven’t heard yet.',
        'Something doesn’t seem fair, and you may be right about that. One detail is still missing, and it should turn up soon.',
        'You’ll hear a story that makes another person look bad. It could be true, and it’s still worth asking about.',
      ],
      holding: [
        'Somebody will tell you that’s just how it works. You can still ask them to do it differently, and today’s a decent day to try.',
        'An old arrangement may not suit you anymore. The other person could be thinking the same thing and feel awkward about saying it.',
        'You may be keeping a promise that nobody remembers asking for. It’s all right to bring it to an end this week.',
      ],
      perfect: [
        'You may be doing your share and fixing somebody else’s too. They’ll manage with theirs if you leave it alone.',
        'Someone could criticize a thing they didn’t help with. You can thank them and leave it exactly as it is.',
        'You don’t need to have the perfect argument ready to say that something’s unfair. A plain sentence to the right person could do it today.',
      ],
      tired: [
        'You may be tired of being the one who’s always understanding. Take the day off from it, and let somebody else be patient for once.',
        'A relative or a coworker hasn’t noticed how much you do. It’ll be easier to talk about later in the week, when you’re in a better mood.',
        'It’s a good day to stop keeping score and do something for yourself. The question of who does what can wait until the weekend.',
      ],
    },
    paused: {
      unsaid: [
        'Somebody will be a little quieter than usual today. They’d probably like to be asked about it.',
        'Something has stopped, and it’s possible that two people are each waiting for the other to speak. You could be the one who goes first today.',
        'You may be wondering why you haven’t heard back from someone. They could be wondering the same about you.',
      ],
      waiting: [
        'Today could be the end of a slow stretch, if you’d like it to be. Things should pick up by the evening, even if it’s only a little.',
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
        'Someone knows more about a delay than they’re telling you. They’ll probably tell you if you ask nicely.',
        'Something you keep wondering about could get answered today. It may be the only thing you need before you can go on.',
      ],
      holding: [
        'You’ll get restless today, because every day looks the same lately. Lunch somewhere new would help.',
        'You’ll meet someone this week who’s easy to talk to. They could have a good idea or two for you.',
        'You might be saving your place in something that’s already changed. You may not even want it anymore.',
      ],
      perfect: [
        'You may be holding something back until it’s better. It’s probably more finished than you think, and somebody would like to see it.',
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
        'Somebody knows why a thing keeps getting stuck, and they don’t want to upset you. It’ll come out this week, and you’ll take it better than they expect.',
        'There’s a conversation you keep almost having. Today would be as good a day as any for it, and it could be a short one.',
      ],
      waiting: [
        'You’re hoping for a push from somebody today. It could come, but you’d probably get there faster by yourself.',
        'Something hasn’t gone anywhere for a while, and this could be the week it does. The easiest part may turn out to be most of it.',
        'Somebody will ask about a thing you were hoping they’d forgotten. A short answer will be enough, and then you can both talk about something else.',
      ],
      toomuch: [
        'You could be busy all day today and still feel like nothing got done. One finished thing will make up for it.',
        'There’s too much on the table for any of it to move. A friend with a clear head might help you choose what to drop.',
        'Someone may add one more thing to an already long list. It can probably wait until next month.',
      ],
      unsure: [
        'You may feel like you’re guessing a lot today. Someone nearby probably has the answer, and they won’t think it’s a silly question.',
        'If you keep getting stuck in the same spot, you may be missing one piece of information. A phone call could be all it takes this week.',
        'It’s a better day for finding things out than for deciding. Something you read or overhear could be useful.',
      ],
      holding: [
        'You’ll find yourself trying the same thing again today and getting the same result. A friend does it completely differently, and their way might suit you.',
        'An old habit could get in your way this week. You’ll probably laugh about it once you notice.',
        'A parent or an old friend will give you advice you’ve heard before. It might be worth actually trying it this time.',
      ],
      perfect: [
        'You could finish something today if you’d let it be a little plain. Someone’s been hoping to see it.',
        'You’ll start the same thing three times today and like none of them. Keep the second one and go have a snack.',
        'A person you admire probably has a drawer full of half-good things. One of yours is probably ready to be seen.',
      ],
      tired: [
        'If nothing’s working today, it may be time to stop for the day. It could come to you while you’re doing something else.',
        'You might be annoyed with yourself for not getting further. Take the evening off, and try again when you aren’t so tired.',
        'Somebody will tell you to try harder, and that’s probably not what you need. A slow weekend would do more for you.',
      ],
    },
    unclear: {
      unsaid: [
        'Someone is dropping hints today. They’d probably be relieved if you asked what they mean.',
        'People will say whatever they think you want to hear. One of them won’t, and that’s the one worth listening to.',
        'You could sense that something’s a little off with someone. It probably isn’t about you.',
      ],
      waiting: [
        'Today may not make things much clearer, and you can still do a little. You might understand it better after you’ve tried it.',
        'You’ll get a chance to try something out this week. You don’t need to be sure about it first.',
        'Somebody will ask you a yes or no question today. Go with your first answer, because you can probably change it later.',
      ],
      toomuch: [
        'It’s a noisy sort of day. A walk by yourself would be a nice break from it.',
        'A lot of people have something to say this week, and they can’t all be right. Listen to one person you trust, and skip the rest.',
        'It may be hard to concentrate today, with so many things half finished. It should settle down by the evening.',
      ],
      unsure: [
        'It’s a good day to keep your money and your opinions to yourself for a bit. Something should come out this week that changes the picture.',
        'Somebody will sound very sure of themselves today and be wrong. You’ll be glad you didn’t repeat it.',
        'You may not get a straight answer today, even if you ask nicely. Someone else will be more help tomorrow.',
      ],
      holding: [
        'You may reach for what you know today because everything else is a bit confusing. Something you’ve never tried could turn out to be a favorite.',
        'Someone new will explain an old problem in a way that finally makes sense. It’ll only take them a few minutes.',
        'Someone won’t react the way you expect today. It should be a nice surprise.',
      ],
      perfect: [
        'You’ll spend a long time choosing something today, and either one would be fine. Flip a coin if it gets late.',
        'A person in a hurry will want an answer before you feel ready to give one. They’ll settle for what you think so far.',
        'You won’t be able to plan for everything this week. Someone may change the plan anyway, so keep it simple.',
      ],
      tired: [
        'Things will seem more confusing today than they are, especially if you slept badly. Long messages can wait until tomorrow.',
        'You may misread someone today because you’re tired. They probably meant it kindly.',
        'It’s a good evening for a film you’ve already seen. Whatever you’re trying to work out should be simpler in a day or two.',
      ],
    },
    shared: {
      unsaid: [
        'Someone close to you may have something to say and be waiting for a quiet moment. It’ll probably come out this evening.',
        'Someone will ask you a direct question today. A short, honest answer will go over better than you’d expect.',
        'A person you see often could be a bit distant this week. There’s probably something on their mind, and they’d like some company at lunch.',
      ],
      waiting: [
        'Somebody is waiting to hear from you before they make a plan. Even a maybe would make them happy.',
        'You could be asked to join in on something this week. Don’t wait to see who else is going.',
        'There’s a call or a message you keep meaning to get to. The person at the other end would love it if that happened today.',
      ],
      toomuch: [
        'You may feel like you belong to everyone else today. Keep an hour for yourself, and don’t tell anybody what it’s for.',
        'A few people may be counting on you this week, and they could count on each other a bit more. One of them should be ready to take a turn.',
        'Two people will tell you very different things today. Both of them will be a little bit right.',
      ],
      unsure: [
        'You may be trying to guess what somebody thinks of you or your idea. The answer’s probably kinder than your guess.',
        'Someone may say one thing and seem to mean another. It could be nothing, but it’s worth a second question.',
        'There’s going to be a mix-up over a time or a place this week. It’ll get sorted out with one quick message.',
      ],
      holding: [
        'You and someone else may have gotten used to doing things a certain way. They may be a little bored of it too.',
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
        'Things are wrapping up, and someone may be sadder about it than they let on. They’d like it if you noticed.',
      ],
      waiting: [
        'You could finish something today that’s been almost done for a long time. Celebrate a little, even if nobody else knows about it.',
        'You may be putting off the last bit because you don’t know what comes after. Someone could have a suggestion for you this week.',
        'There’s one form, one email or one box left somewhere. It’ll be nice not to think about it tomorrow.',
      ],
      toomuch: [
        'A few things may finish around the same time this week, and it could get hectic. Somebody will offer to help, and you’ll be glad of it.',
        'You’re close to the end of something, with a lot of other things going on around it. By next week there should be more room in your days.',
        'Somebody will want to start something new with you before the last thing is done. They won’t mind waiting until next week.',
      ],
      unsure: [
        'Something is coming to a close, and you may not know what’s next. You could hear about an opportunity from someone you don’t know very well.',
        'You may still wonder how one part of it will turn out. Someone should be able to tell you before the week is over.',
        'People will ask what you’re doing next. You can say you don’t know yet and change the subject.',
      ],
      holding: [
        'You’ll come across something today that you don’t need anymore. Someone you know would be happy to have it.',
        'Somebody will try to talk you into going back to how things were. It’s nice to be asked, and you can still say no.',
        'It’s a sentimental sort of day. The old photos will be nice to look at, and next week will be nice too.',
      ],
      perfect: [
        'You could call something finished today, and nobody would argue. Someone may even wonder what took you so long.',
        'You’ll want to go over something one last time. A friend will drag you out before you can, and that’s probably for the best.',
        'A small mistake may turn up right at the end. Fix it if it takes a minute, and leave it if it doesn’t.',
      ],
      tired: [
        'It’s nearly over, and you may be more worn out than you expected. The week after should be a lot easier.',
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
          'At work or school, there’s one person who’s good at listening, and they’ll have time this week.',
          'If something at work or school is bothering you, you’re probably not the only one.',
          'Someone at work or school will ask for your opinion, and it’s fine to give it.',
        ],
        waiting: [
          'A job or an assignment that’s been sitting there will go faster than you think.',
          'If there’s something you’d like at work or school, the timing’s good this week.',
          'A quick email will settle something at work or school.',
        ],
        toomuch: [
          'Work or school will take as much time as you give it, so don’t give it your evenings.',
          'Someone at work or school has a free hour and would be glad to help you.',
          'There’s something at work or school that can wait until next week, and you probably know which one.',
        ],
        unsure: [
          'At work or school, everyone’s wondering the same thing and too shy to ask.',
          'Something at work or school is about to change, so keep your ears open.',
          'You’re doing better at work or school than anyone’s told you.',
        ],
        holding: [
          'A new person or a new tool at work or school will make things easier than you expect.',
          'You’ll get to do something at work or school that isn’t usually your job.',
          'If work or school feels stale, a small change of scene should help.',
        ],
        perfect: [
          'Something for work or school is ready to hand in, even if you aren’t quite happy with it.',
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
          'The person on your mind has some news to share.',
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
          'You’ll learn something new about the person on your mind.',
        ],
        holding: [
          'The person on your mind will surprise you a little this week.',
          'The person on your mind would enjoy going somewhere new with you, even if it’s only a café.',
          'Try not to bring up old arguments with the person on your mind.',
        ],
        perfect: [
          'The person on your mind would enjoy a quiet evening with no big plans.',
          'Your message to the person on your mind is fine the way it is.',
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
          'If you’re trying to decide something, the people it affects will be easier about it than you expect.',
          'Your decision will be easier to explain than you think.',
          'A friend will have a useful opinion on your decision.',
        ],
        waiting: [
          'You probably know what you want to decide, and it’s all right to go with it.',
          'A decision could get made over one cup of coffee this week.',
          'If you’re choosing between two things, one of them will start to look better by the weekend.',
        ],
        toomuch: [
          'If you’re trying to decide something, wait for a quieter day.',
          'Out of all the decisions waiting for you, only one is due soon.',
          'With a decision on your mind, it’s simpler to choose what you don’t want first.',
        ],
        unsure: [
          'Someone you know made the same kind of decision once, and they’d be happy to talk about it.',
          'There’s one thing you’ll want to know before you decide, and it only takes a phone call.',
          'A decision should get easier this week, once you hear from someone.',
        ],
        holding: [
          'The choice that made sense last year isn’t always the one you’d make now.',
          'You may be leaning toward one choice only because it’s familiar.',
          'You can change your mind about a decision, even if you told people about it.',
        ],
        perfect: [
          'There are probably two good answers to the thing you’re deciding, so you can stop looking for the best one.',
          'After one more night’s sleep, your decision should feel good enough.',
          'Whatever you decide, the small things can be fixed later.',
        ],
        tired: [
          'Don’t make your decision tonight if you can help it.',
          'A decision will look different after a weekend off.',
          'If you’re deciding something, you’ll know better by Friday.',
        ],
      },
    },
    me: {
      label: 'me',
      lines: {
        unsaid: [
          'A friend would be happy to help with something you want for yourself.',
          'If there’s something you’d like for your birthday, start dropping hints.',
          'A person who knows you well has a good suggestion, if you ask.',
        ],
        waiting: [
          'There’s room this week for something you’d like to do for yourself.',
          'Something you promised yourself could happen this month.',
          'The thing you keep looking at is probably worth signing up for.',
        ],
        toomuch: [
          'Keep one evening this week for yourself, and don’t feel guilty about it.',
          'Leave some gaps between your plans, because you’ll want the quiet.',
          'You’ll have the most fun this week with something you’re bad at.',
        ],
        unsure: [
          'You don’t need to know what you want yet.',
          'Something you’re only a little curious about could turn into a hobby.',
          'A friend could tell you what you’re good at, and you might be surprised.',
        ],
        holding: [
          'You’re due for a change, even if it’s only a haircut.',
          'You don’t need to like the same things you liked five years ago.',
          'A little change to your routine will put you in a better mood.',
        ],
        perfect: [
          'You’re probably the only one who’s counting your mistakes.',
          'Wear the nice thing, and don’t save it for a better day.',
          'You’ll look better in the photo than you think.',
        ],
        tired: [
          'Keep one evening free this week, and don’t let anyone fill it.',
          'An afternoon of doing nothing useful would suit you this week.',
          'A couple of early nights will make the whole week feel better.',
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
