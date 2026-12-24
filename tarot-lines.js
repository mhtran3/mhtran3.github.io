// The words for the tarot draw in tarot.js. Loads only after the card on the counter is found.
//
// Every reading is about one thing, whatever the visitor has on their mind, and the lines call it "this"
// or "it". The three cards read as one train of thought, so the lines are sorted to fit each other:
//
// - `here` is how things stand. Each line belongs to a stage: new, going, hard, stuck, ending or shared.
// - `snag` is what's in the way. Each line is one kind of trouble: unsaid, waiting, toomuch, unsure,
//   holding, perfect or tired. Keep each kind narrow, or the advice for it stops fitting.
//   `ask` is the question the reading ends on, so it has to follow from that line.
// - `try` is the advice. Each card has an answer for every kind of trouble, and the reading uses the one
//   for the trouble that came up. Upside down, the advice is a smaller or gentler step.
//   The second half of each pair is saved for the end, and follows on from that advice and no other.
//
// Then all together: `together` says what that stage and that trouble add up to, the second half of the
// advice comes next, and `minds` brings it to what the visitor said was on their mind.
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
          { kind: 'toomuch', say: 'It’s easy to say yes to all of it at once.', ask: 'Which part would you keep if you could only keep one?' },
          { kind: 'unsaid', say: 'Somebody’s worried about it and hasn’t said so.', ask: 'What’s the worry, in one sentence?' },
        ],
        reversed: [
          { kind: 'waiting', say: 'Waiting to feel ready.', ask: 'What would you do this week if you already felt ready?' },
          { kind: 'waiting', say: 'The risk looks bigger every time it gets put off.', ask: 'What’s the worst that would really happen?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Just say it. It doesn’t have to come out perfectly.', 'Most people would rather hear it badly than not at all.'],
          waiting: ['Do a bit of it today, before it feels like a good time.', 'It’ll feel more normal once there’s something to look at.'],
          toomuch: ['Keep one part and put the rest on hold.', 'You can go back to the others when that one’s done.'],
          unsure: ['Try a little of it and find out. That’s quicker than guessing.', 'You’ll know more by tonight than you do now.'],
          holding: ['Do it the way a beginner would, without the old rules.', 'Beginners ask good questions, like “why do we do it this way?”'],
          perfect: ['Do it like it’s your first try. Nobody expects much from a first try.', 'You might even enjoy it more.'],
          tired: ['Take a day off from being serious, and do something fun.', 'Fun counts as rest too.'],
        },
        reversed: {
          unsaid: ['Work out what you want to say, then say one part of it.', 'One part is enough to get people talking.'],
          waiting: ['Do half of the next part. You can still change your mind after.', 'Halfway is a good place to decide about the rest.'],
          toomuch: ['Finish what’s already started before saying yes to anything else.', 'New things can wait for an empty spot.'],
          unsure: ['Ask one practical question before going any further.', 'Something simple is fine, like when, or how much.'],
          holding: ['Try a new way for one day. The old one will still be there.', 'One day is long enough to see if it’s any better.'],
          perfect: ['Call it done a little early, and see if anyone minds.', 'They probably won’t.'],
          tired: ['Don’t take on anything new this week.', 'What’s there already is plenty.'],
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
          { stage: 'stuck', say: 'The skill’s there, but this still isn’t getting anywhere.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'There’s always one more thing to get first.', ask: 'What could be done with only what’s here?' },
          { kind: 'toomuch', say: 'Too many things are open at once.', ask: 'Which one could be closed today?' },
        ],
        reversed: [
          { kind: 'unsaid', say: 'It looks easy from the outside, so nobody knows it’s hard.', ask: 'Who thinks this is going fine?' },
          { kind: 'unsure', say: 'Something about it doesn’t add up yet.', ask: 'Which part doesn’t add up?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say it in your own words. You don’t need a speech.', 'It’ll probably be a shorter talk than expected.'],
          waiting: ['Do a rough version of the next part, with what’s already here.', 'Rough is easier to fix than nothing.'],
          toomuch: ['Pick one part and work on only that today.', 'It’ll go faster with your whole attention on it.'],
          unsure: ['Check one small part of it yourself.', 'If that part holds up, the rest probably will too.'],
          holding: ['Use what works now, even if it wasn’t the plan.', 'The plan can be changed to match.'],
          perfect: ['Use the easy way this time. Nobody’s giving points for the hard one.', 'It’ll come out about the same.'],
          tired: ['Do it the easy way this week, and save your energy.', 'You can go back to the long way when you’ve had some rest.'],
        },
        reversed: {
          unsaid: ['Tell one person how it’s really going.', 'After that, somebody else knows, and that helps.'],
          waiting: ['Do ten minutes of it and see how far you get.', 'If it’s going well, keep going. If not, it was ten minutes.'],
          toomuch: ['Put one of the jobs away where you can’t see it.', 'It’s easier to focus with less in front of you.'],
          unsure: ['Ask somebody who knows more about it than you do.', 'They may be able to clear it up in a minute.'],
          holding: ['Stop doing one part of it that isn’t working.', 'You don’t need something new to put in its place yet.'],
          perfect: ['Let somebody see it while it’s still messy.', 'They’ll probably like more of it than you’d expect.'],
          tired: ['Ask somebody for a hand with one part of it.', 'People like being asked for something small.'],
        },
      },
    },
    { // 2
      name: 'The High Priestess',
      here: {
        upright: [
          { stage: 'shared', say: 'Somebody else knows a lot about this.' },
          { stage: 'stuck', say: 'This is in a quiet spell. Not much is happening that anyone can see.' },
        ],
        reversed: [
          { stage: 'shared', say: 'There’s a lot of noise around this, and a lot of opinions.' },
          { stage: 'stuck', say: 'Something about this doesn’t feel right, and it isn’t moving.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsaid', say: 'Everyone’s guessing, because nobody’s said anything.', ask: 'Who should hear it from you, and not from someone else?' },
          { kind: 'unsaid', say: 'Something’s being kept quiet.', ask: 'Who would be better off knowing?' },
        ],
        reversed: [
          { kind: 'unsure', say: 'There are a lot of opinions about it, and not many facts.', ask: 'Who actually knows?' },
          { kind: 'waiting', say: 'Waiting to be completely sure.', ask: 'How sure would be sure enough?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say it, then stay quiet long enough to hear the answer.', 'The answer may be nicer than expected.'],
          waiting: ['Do the part you already understand, and leave the rest for now.', 'The rest may make more sense from there.'],
          toomuch: ['Write down everything that’s going on, and cross off what doesn’t matter.', 'It usually looks more manageable on paper.'],
          unsure: ['Write down what your gut says, then ask someone if it’s right.', 'A guess is fine as long as somebody checks it.'],
          holding: ['Notice one thing about the old way that bothers you, and change that.', 'The parts that don’t bother you can stay.'],
          perfect: ['Go with your gut on the next part, and don’t change it after.', 'Your first idea is often fine.'],
          tired: ['Spend a quiet evening with the phone off.', 'Anything important will still be there in the morning.'],
        },
        reversed: {
          unsaid: ['Tell one person you trust. It can be in private.', 'They can help work out who else should know.'],
          waiting: ['Pick the next step yourself, and do it today.', 'It’s one less thing to keep putting off.'],
          toomuch: ['Say no to one part without giving a reason.', '“I can’t this time” is a full answer.'],
          unsure: ['Ask one person who’d really know, and leave the others out of it.', 'One good answer is easier to use than ten opinions.'],
          holding: ['Do one part of it your own way this week.', 'If it goes fine, do another.'],
          perfect: ['Stop looking at it for one evening.', 'It’ll look better when you come back to it.'],
          tired: ['Say no to one thing, and go to bed early.', 'Tomorrow will go better for it.'],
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
          { stage: 'hard', say: 'This is having a slow, low week.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'It’s easier to leave it as it is than to take the next step.', ask: 'What would make the next part easier?' },
          { kind: 'perfect', say: 'It could always be a little nicer, so it never feels good enough.', ask: 'What would count as good enough?' },
        ],
        reversed: [
          { kind: 'toomuch', say: 'There’s more to look after than one week can hold.', ask: 'What would be fine without you for a few days?' },
          { kind: 'tired', say: 'Everyone else gets looked after first, and it’s tiring.', ask: 'Who could look after things for a night?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Invite them for something to eat, and talk about it there.', 'It’s easier to talk over food.'],
          waiting: ['Pick one small part and look after it every day this week.', 'A little each day adds up.'],
          toomuch: ['Look after the part that matters most and let the rest go.', 'If that part’s okay, the rest can be a bit messy.'],
          unsure: ['Ask one person about it this week, in a friendly way.', 'People tend to say more when it isn’t a test.'],
          holding: ['Swap one part of it for something you’d enjoy more.', 'It’ll go quicker if you like doing it.'],
          perfect: ['Let someone else enjoy it the way it is.', 'They won’t be looking for the mistakes.'],
          tired: ['Eat a proper meal, and let somebody else cook if you can.', 'Everything’s harder on an empty stomach.'],
        },
        reversed: {
          unsaid: ['Bring it up while you’re doing something else, like the dishes.', 'It feels less like a big talk that way.'],
          waiting: ['Do a small part of it that nobody else will see.', 'It doesn’t matter if that one’s a bit rough.'],
          toomuch: ['See if somebody else could take one job off the list.', 'People often say yes if it’s one clear job.'],
          unsure: ['Ask one question and leave it alone until they answer.', 'Until then, there’s nothing to work out.'],
          holding: ['Skip one of the old steps this week and see if it matters.', 'If nobody notices, it can stay skipped.'],
          perfect: ['Let someone help, and don’t redo it after them.', 'It’ll be a bit different, and that’s fine.'],
          tired: ['Say yes if somebody offers to help.', 'They wouldn’t offer if they didn’t want to.'],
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
          { stage: 'hard', say: 'This is under a lot of rules, and they’re not helping much.' },
          { stage: 'stuck', say: 'Nobody’s really in charge of this, so it drifts.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'holding', say: 'The plan’s old, and it’s still being followed.', ask: 'What was the plan for in the first place?' },
          { kind: 'perfect', say: 'It all has to be done exactly right.', ask: 'Who decided what “right” looks like?' },
        ],
        reversed: [
          { kind: 'waiting', say: 'Everyone’s waiting for somebody to say “go.”', ask: 'Who could say “go”?' },
          { kind: 'perfect', say: 'Every small part gets checked three times.', ask: 'Which part would be fine with one check?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Set a time to talk about it, and keep to it.', 'Once it’s on the calendar, it’s harder to put off.'],
          waiting: ['Pick a date and tell somebody what it is.', 'It’s harder to put off once somebody else knows.'],
          toomuch: ['Make a short list, and stick to what’s on it.', 'Anything new goes on next week’s list.'],
          unsure: ['Find out who’s responsible, and ask them directly.', 'It saves going through three other people.'],
          holding: ['Make a new plan that fits how things are now.', 'It can be short. Half a page is fine.'],
          perfect: ['Set a time to stop, and stop then.', 'However it looks at that point is how it looks.'],
          tired: ['Pick a day to rest, and ask somebody to cover for you.', 'If it’s on the calendar, it’s more likely to happen.'],
        },
        reversed: {
          unsaid: ['Pick one person to tell. Ask what they think, too.', 'It’s easier to start with one person than with everybody.'],
          waiting: ['The plan can be rough. Do the part you know.', 'You can fill in the rest as you go.'],
          toomuch: ['Drop one part that nobody would notice.', 'If someone does notice, you can always bring it back.'],
          unsure: ['Say you don’t know yet, and ask who does.', 'Somebody will point you the right way.'],
          holding: ['Cross out the parts of the plan that don’t apply anymore.', 'What’s left may still be a good plan.'],
          perfect: ['Let somebody else do one part of it their own way.', 'It may turn out better than you’d think.'],
          tired: ['Let the small jobs slide this week.', 'A bit of mess won’t hurt anyone.'],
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
          { kind: 'holding', say: 'It’s always been done this way, even where that doesn’t work.', ask: 'Which part could go, and nobody would miss it?' },
        ],
        reversed: [
          { kind: 'unsaid', say: 'It’s awkward to bring up, so nobody has.', ask: 'What’s the worst thing they could say?' },
          { kind: 'tired', say: 'It’s tiring to work all of it out alone.', ask: 'Who could take a turn?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Ask somebody older how they’d bring it up, then do it.', 'They’ve probably had to say something like this before.'],
          waiting: ['Do the next step the way it’s usually done. You can change it later.', 'That’s one less thing to decide.'],
          toomuch: ['Go back to the basics and skip the extras.', 'The basics are what people will remember.'],
          unsure: ['Ask someone who’s done it before.', 'They’ll know which parts are worth worrying about.'],
          holding: ['Ask how other people do it these days.', 'Somebody’s probably found an easier way.'],
          perfect: ['Do it the ordinary way. The ordinary way is fine.', 'It’ll be done sooner, and it’ll still be good.'],
          tired: ['Ask for help from someone who’s been through it.', 'They’ll know what kind of help you need.'],
        },
        reversed: {
          unsaid: ['Say it in your own way, even if it isn’t the usual way.', 'People will understand what you mean.'],
          waiting: ['Do the next part now, and sort out the proper way later.', 'It’s easy to correct once it’s there.'],
          toomuch: ['Skip one step that’s only there because it’s always been there.', 'That’s some time back every week.'],
          unsure: ['Ask someone outside of it how it looks to them.', 'They might spot something everyone else has missed.'],
          holding: ['Ask about one part that nobody can explain.', 'If there’s no reason for it, it can probably go.'],
          perfect: ['Leave one small thing out and see if anyone says anything.', 'If they don’t, you can leave out another.'],
          tired: ['Do only what’s needed this week, and get help with that.', 'The extras can wait until there’s more energy.'],
        },
      },
    },
    { // 6
      name: 'The Lovers',
      here: {
        upright: [
          { stage: 'shared', say: 'There’s another person in this, and it matters to both of you.' },
          { stage: 'shared', say: 'This affects somebody else, too.' },
        ],
        reversed: [
          { stage: 'shared', say: 'Two people want different things from this.' },
          { stage: 'shared', say: 'This is lopsided. One person’s doing more of it than the other.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'The next step keeps moving to next week.', ask: 'What’s the smallest part that could happen today?' },
          { kind: 'unsaid', say: 'One person’s hoping the other one will guess.', ask: 'What would they have to guess?' },
        ],
        reversed: [
          { kind: 'waiting', say: 'It keeps getting put off for something easier.', ask: 'What usually gets done first?' },
          { kind: 'holding', say: 'The way it’s done was picked a long time ago, and things are different now.', ask: 'How would you do it if you were choosing today?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Start by telling the person you’re closest to.', 'Everybody else can hear it later.'],
          waiting: ['Start with the part you care about most.', 'It’s easier to keep going with a part you like.'],
          toomuch: ['Keep the part you care about most, and let another part go.', 'It’s fine to choose the one you like.'],
          unsure: ['Talk it through with someone who’ll be honest with you.', 'It helps to hear which parts sound right and which don’t.'],
          holding: ['Choose the way that suits you now, even if you used to like the other one.', 'It’s normal to want something different after a while.'],
          perfect: ['Show it to someone who likes you.', 'They’ll tell you what’s good about it.'],
          tired: ['Ask someone you like to do part of it with you.', 'It’s less work, and it’s better company.'],
        },
        reversed: {
          unsaid: ['Have the awkward conversation this week.', 'It’ll be awkward for a few minutes, and then it’s done.'],
          waiting: ['Skip the part you don’t like for now, and do the one after it.', 'The other part will be easier once something’s done.'],
          toomuch: ['Pick one thing for this week and move the rest to next week.', 'Next week it may not even look so urgent.'],
          unsure: ['Ask the people involved directly.', 'They know more about it than anyone who’s guessing.'],
          holding: ['Try doing it both ways, and see which one you’d pick today.', 'It might still be the old one, and that’s fine.'],
          perfect: ['Get the main part right and leave the rest.', 'The main part is what people will look at.'],
          tired: ['Take one night off, and let somebody else handle it.', 'They may do it differently, but it’ll get done.'],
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
          { kind: 'toomuch', say: 'There are so many parts to it that some of them are getting missed.', ask: 'Which part has been left the longest?' },
          { kind: 'perfect', say: 'It’s supposed to be better than everyone else’s.', ask: 'Would it matter if nobody was comparing?' },
        ],
        reversed: [
          { kind: 'toomuch', say: 'There are two big things going on in the same week.', ask: 'Which one could wait?' },
          { kind: 'waiting', say: 'Waiting until everybody’s on board.', ask: 'What could one person start alone?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Bring it up today and get it over with.', 'Tomorrow it’ll already be behind you.'],
          waiting: ['Do the hard part before lunch tomorrow.', 'Then the rest of the day is easy.'],
          toomuch: ['Choose one goal and finish it before you look at the next.', 'Two half-finished things take longer than one after the other.'],
          unsure: ['Go and find out for yourself.', 'Then you don’t have to go by what other people say.'],
          holding: ['Pick a new way and stick with it for a week.', 'The first couple of days will be the slowest.'],
          perfect: ['Do the part that matters most well, and do the rest quickly.', 'Quick is good enough for the rest.'],
          tired: ['Do the next part only, then stop for the day.', 'Stopping on time is part of the job.'],
        },
        reversed: {
          unsaid: ['Ask how they are first. Then bring it up.', 'It’s a softer way to start.'],
          waiting: ['Do one slow hour of it this week.', 'Slow still counts.'],
          toomuch: ['Stop adding to it for a week, and finish one part.', 'It’ll feel good to have something done.'],
          unsure: ['Ask somebody who knows before you do any more.', 'It could save having to do it twice.'],
          holding: ['Go one week without doing it the old way.', 'By the end of it you’ll know what you really needed.'],
          perfect: ['Leave it alone for a week, and then see if anything still bothers you.', 'Most of it won’t.'],
          tired: ['Stop and do nothing for one evening.', 'It’s harder than it sounds, and worth it.'],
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
          { kind: 'tired', say: 'It’s a lot of work for one person.', ask: 'What would you ask for if it was easy to ask?' },
        ],
        reversed: [
          { kind: 'tired', say: 'There’s not much energy left for it.', ask: 'What would a proper rest look like?' },
          { kind: 'perfect', say: 'Trying to get every part of it right.', ask: 'Which part really has to be right?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say it calmly, and don’t rush the other person.', 'They may need a minute to take it in.'],
          waiting: ['Be patient with yourself, and do a bit of it anyway.', 'A bit done now is a bit less to do later.'],
          toomuch: ['Say no, nicely, to the next thing that comes up.', 'Most people will just ask somebody else.'],
          unsure: ['Stay calm, and ask about the part that isn’t clear.', 'A calm question usually gets a better answer.'],
          holding: ['Change one part of it slowly, and keep the rest for now.', 'There’s no hurry to replace all of it.'],
          perfect: ['Be as easy on this as you’d be on a friend’s work.', 'You’d probably tell them it’s good.'],
          tired: ['Take the night off, and ask for help in the morning.', 'It’s easier to ask after some sleep.'],
        },
        reversed: {
          unsaid: ['Admit that it’s hard to talk about. People are usually nice about it.', 'That’s often enough to get the rest out.'],
          waiting: ['Pick one easy part and do it tomorrow.', 'Once one part’s done, the next is easier.'],
          toomuch: ['Do less of it this week, and don’t apologize.', 'Hardly anyone will ask why.'],
          unsure: ['Get some sleep first, then look into it.', 'It’s easier to think straight in the morning.'],
          holding: ['Try it a different way once, even if you like the old way better.', 'If it doesn’t work, you can go straight back.'],
          perfect: ['Leave it alone for a few days.', 'The small things won’t look so big after that.'],
          tired: ['Rest first. It’ll still be there after a nap.', 'It’ll probably go faster, too.'],
        },
      },
    },
    { // 9
      name: 'The Hermit',
      here: {
        upright: [
          { stage: 'stuck', say: 'This is at the thinking stage. It’s quiet, and that’s fine for now.' },
          { stage: 'stuck', say: 'This is on hold for now, and it’s not clear for how long.' },
        ],
        reversed: [
          { stage: 'hard', say: 'This is heavier than it looks from the outside.' },
          { stage: 'hard', say: 'This has gotten a little lonely.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'Thinking about it has started to replace doing it.', ask: 'What would ten minutes of doing it look like?' },
          { kind: 'unsaid', say: 'Something’s been decided, and nobody’s been told.', ask: 'Who should hear it first?' },
        ],
        reversed: [
          { kind: 'tired', say: 'It’s more tiring to do this alone.', ask: 'Who would say yes if you asked for a hand?' },
          { kind: 'unsaid', say: 'It’s been quiet for so long that getting in touch feels awkward.', ask: 'Who’d be glad to hear from you?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Write down what you want to say first, then say it.', 'It’s fine to read it off the paper.'],
          waiting: ['Take one evening to think it over, then do the next part.', 'One evening is enough thinking for now.'],
          toomuch: ['Step back for a day and decide what can be cut.', 'It’s easier to see what’s extra after a break.'],
          unsure: ['Look into it yourself, one question at a time.', 'Start with the easiest one.'],
          holding: ['Step back from it for a weekend, then decide what to change.', 'It’s easier to see what’s out of date after a break.'],
          perfect: ['Take a long walk before you look at it again.', 'The small things may look smaller when you’re back.'],
          tired: ['Take a night to yourself, and tell people so they don’t worry.', 'One night is a small thing to ask for.'],
        },
        reversed: {
          unsaid: ['Get in touch with one person. A short message is enough.', 'The longer talk can come after they write back.'],
          waiting: ['Ask someone to do the next part with you.', 'It’s harder to put off when somebody’s coming over.'],
          toomuch: ['Ask someone to help you decide what to drop.', 'It’s easier for somebody else to see what isn’t needed.'],
          unsure: ['Tell a friend about it, and ask what they’d check.', 'They’ll probably think of something you haven’t.'],
          holding: ['Talk to someone who does it differently.', 'You could borrow one thing from them and leave the rest.'],
          perfect: ['Ask somebody else how it looks to them.', 'They’ll see the whole thing, and not just the flaws.'],
          tired: ['Ask someone to take a bit of it off your hands.', 'Pick a part that’s easy to explain.'],
        },
      },
    },
    { // 10
      name: 'Wheel of Fortune',
      here: {
        upright: [
          { stage: 'going', say: 'This is changing, and so far it’s for the better.' },
          { stage: 'going', say: 'This has some luck on its side at the moment.' },
        ],
        reversed: [
          { stage: 'hard', say: 'This has had some bad luck.' },
          { stage: 'stuck', say: 'This keeps going around in the same circle.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'It’s being left to luck.', ask: 'What would you do if your luck stayed exactly the same?' },
          { kind: 'waiting', say: 'Waiting for things to settle down first.', ask: 'What could be done while it’s still messy?' },
        ],
        reversed: [
          { kind: 'holding', say: 'Things have changed, and the plan hasn’t.', ask: 'What’s different now from when the plan was made?' },
          { kind: 'unsure', say: 'There’s no news yet, and it’s hard not to guess.', ask: 'What do you know for sure today?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Bring it up the next time you see them.', 'It doesn’t need a special occasion.'],
          waiting: ['Take the next chance that comes, even if it isn’t the perfect one.', 'A perfect one may never come, and an okay one is enough.'],
          toomuch: ['Skip one part of it this week.', 'You can pick it up again next week.'],
          unsure: ['Make a plan that works even if you never find out.', 'Then it matters less if the answer takes a while.'],
          holding: ['Go along with the change for a month and see.', 'A month is long enough to get used to it.'],
          perfect: ['Leave one part of it a bit plain.', 'Not every part has to be special.'],
          tired: ['Say yes to the next person who offers to help.', 'Have one small job ready to give them.'],
        },
        reversed: {
          unsaid: ['Wait for a calm day this week, then say it.', 'It’s easier for people to listen when nobody’s in a rush.'],
          waiting: ['Do the one part that doesn’t depend on anyone else.', 'It’s a start, and the rest can come after.'],
          toomuch: ['Get one small part done, then stop for the day.', 'One finished thing beats five open ones.'],
          unsure: ['Ask one person today, then leave it alone until tomorrow.', 'They’ll need some time to answer.'],
          holding: ['Change one small thing about it this week.', 'Next week you can change another, if it helped.'],
          perfect: ['Call it good enough for this week.', 'You can look at it again next week, if you still want to.'],
          tired: ['Keep this week simple. Do the dishes and get some sleep.', 'A simple week is still a good week.'],
        },
      },
    },
    { // 11
      name: 'Justice',
      here: {
        upright: [
          { stage: 'shared', say: 'This needs to be settled fairly, and it can be.' },
          { stage: 'ending', say: 'This is close to being settled.' },
        ],
        reversed: [
          { stage: 'hard', say: 'Something about this isn’t fair.' },
          { stage: 'shared', say: 'There are two sides to this, and only one is being heard.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'perfect', say: 'One small mistake is getting all the attention.', ask: 'What went right, apart from that?' },
          { kind: 'perfect', say: 'The bar for this is set very high.', ask: 'Would you set the bar this high for a friend?' },
        ],
        reversed: [
          { kind: 'unsure', say: 'Part of the story is missing.', ask: 'Which part of the story is missing, and who has it?' },
          { kind: 'unsaid', say: 'Nobody wants to go first and admit their half of it.', ask: 'Which half is yours?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Give them the facts, and your part in it too.', 'It’s easier for them to be honest if you go first.'],
          waiting: ['Write down the next three steps, then do one of them.', 'With one done, the other two won’t look so big.'],
          toomuch: ['Work out how many hours each part takes, and cut the worst one.', 'The numbers make it easier to choose.'],
          unsure: ['Get the facts in one place before deciding anything.', 'It’ll be easier to see what’s still missing.'],
          holding: ['Compare what the old way costs with what it gives back.', 'If it costs more, that’s a good reason to change it.'],
          perfect: ['Write down what it really needs, and do only that.', 'The list is probably short.'],
          tired: ['Share the work out fairly.', 'Start by telling people how much there is.'],
        },
        reversed: {
          unsaid: ['Say your side of it, and leave room for theirs.', 'There may be something you haven’t heard yet.'],
          waiting: ['It may never feel completely certain. Do the next part anyway.', 'You’ll know more after doing it than before.'],
          toomuch: ['Say no to the next thing somebody asks for.', 'You can say yes to the one after that.'],
          unsure: ['Ask to hear the other side of it.', 'It may explain the part that doesn’t make sense.'],
          holding: ['Write down what the old way got wrong, and fix one of those.', 'One fix is plenty to start with.'],
          perfect: ['Forgive one mistake in it and move on.', 'It’s one mistake, and there’s a lot that’s fine.'],
          tired: ['Hand back one job that isn’t really yours.', 'That’s one less thing to carry around all week.'],
        },
      },
    },
    { // 12
      name: 'The Hanged Man',
      here: {
        upright: [
          { stage: 'stuck', say: 'This is on pause. It isn’t moving at the moment.' },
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
          { kind: 'waiting', say: 'Looking for a sign before doing the next part.', ask: 'What would count as a sign?' },
          { kind: 'tired', say: 'It’s taking up the evenings that were meant for rest.', ask: 'Which evening could you take back?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Think about how it looks to them, then tell them how it looks to you.', 'You may agree on more than you’d expect.'],
          waiting: ['Pick a day this week and start on it that day.', 'Once there’s a day for it, it’s easier to begin.'],
          toomuch: ['Move one part to next week, and tell people today.', 'Most people don’t mind if they hear about it early.'],
          unsure: ['Ask somebody who isn’t involved to take a look at it.', 'It’s easier to be fair about it from the outside.'],
          holding: ['Do it in a different order, just to see.', 'You might find a step you don’t need.'],
          perfect: ['Show it to one person you trust, exactly as it is.', 'Ask what they like before you ask what’s wrong.'],
          tired: ['Take a real day off.', 'A day where nobody can ask for anything is best.'],
        },
        reversed: {
          unsaid: ['Stop hinting. Say it directly.', 'Hints are easy to miss.'],
          waiting: ['Do something small about it by Friday.', 'It can be very small, as long as it’s this week.'],
          toomuch: ['Give up one part that isn’t giving anything back.', 'That time can go to a part that does.'],
          unsure: ['Ask for a straight answer.', 'Even “I don’t know” would tell you something.'],
          holding: ['Do one part of it a new way, and leave the rest alone.', 'That way it isn’t a big risk.'],
          perfect: ['Give up on one small detail.', 'You’ll be the only one who knows it’s missing.'],
          tired: ['Skip one job this week and rest in that time.', 'Pick one that nobody’s waiting on.'],
        },
      },
    },
    { // 13
      name: 'Death',
      here: {
        upright: [
          { stage: 'ending', say: 'This is coming to an end.' },
          { stage: 'ending', say: 'This is on its last stretch.' },
        ],
        reversed: [
          { stage: 'ending', say: 'This is nearly over, but it’s dragging on.' },
          { stage: 'ending', say: 'This is taking a long time to end.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'holding', say: 'The old way doesn’t work anymore, and it’s still being used.', ask: 'What stopped working about it?' },
          { kind: 'unsaid', say: 'Everyone acts fine about it, so nobody knows something’s wrong.', ask: 'Who would want to know?' },
        ],
        reversed: [
          { kind: 'holding', say: 'It’s hard to give up the old way.', ask: 'What would be easier if you tried something else?' },
          { kind: 'holding', say: 'The old way keeps needing to be patched up.', ask: 'Which part of it needs fixing most often?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say it once, clearly, and leave it there.', 'You don’t have to keep explaining it.'],
          waiting: ['Cross one other thing off this week, and use the time for this.', 'An hour would probably be enough to get going.'],
          toomuch: ['Drop one part of it completely this week.', 'It may feel strange for a day, and then it’s just gone.'],
          unsure: ['Put the guesses aside and go through the facts again.', 'There may be more to go on than it feels like.'],
          holding: ['Pick the new way each time this week.', 'It’ll feel odd for a few days, and then less odd.'],
          perfect: ['Say “that’s enough,” and stop there.', 'It may be hard to leave alone for a day or two.'],
          tired: ['Give one job away for good.', 'Somebody else might even like doing it.'],
        },
        reversed: {
          unsaid: ['Say the hard part first. The rest is easier.', 'Once that part’s out, it’s just a conversation.'],
          waiting: ['Put one other thing away, then do this.', 'It’s easier to get to with something else out of the way.'],
          toomuch: ['Drop the smallest part first.', 'It’s good practice for the bigger ones.'],
          unsure: ['Pick the part that makes the least sense, and ask about that.', 'The rest might fall into place after it.'],
          holding: ['Let go of one small piece of the old way.', 'Start with a piece you wouldn’t miss.'],
          perfect: ['Do a plain version of the next part, and leave it at that.', 'Plain and finished is a good result.'],
          tired: ['Let one job wait until next week.', 'Pick the one nobody will ask about.'],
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
          { kind: 'toomuch', say: 'There are about five things to fix, all at the same time.', ask: 'Which one matters most this week?' },
          { kind: 'unsaid', say: 'Everybody’s trying to be nice, so nobody’s saying what they really want.', ask: 'What would you want, if nobody minded?' },
        ],
        reversed: [
          { kind: 'toomuch', say: 'All of it feels urgent, so none of it gets finished.', ask: 'Which part is really due first?' },
          { kind: 'toomuch', say: 'There’s too much of it on one day.', ask: 'Which part could wait until next week?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Pick a quiet moment and just say it.', 'There won’t be a perfect moment, so a quiet one will do.'],
          waiting: ['Do a little today and a little tomorrow.', 'By the weekend there’ll be something to show for it.'],
          toomuch: ['Do half today and leave the other half for Wednesday.', 'Half is a fair day’s work.'],
          unsure: ['Ask two people, and look for the part where they agree.', 'That’s probably the part you can trust.'],
          holding: ['Keep some of the old steps and swap out the others.', 'The good parts are worth keeping.'],
          perfect: ['Aim for the middle. It doesn’t have to be the best one.', 'The middle is still pretty good.'],
          tired: ['Trade an hour of it for an hour of rest.', 'You’ll get some of that hour back in energy.'],
        },
        reversed: {
          unsaid: ['Mention it in a sentence or two.', 'If there’s more to say, there’ll be another day for it.'],
          waiting: ['Do the smallest possible version of it.', 'It can get bigger later, if it’s worth it.'],
          toomuch: ['Decide which part is the last one, and stop there.', 'Anything else can go in the next round.'],
          unsure: ['Stop reading about it and ask a real person.', 'They can answer the question you really have.'],
          holding: ['Try the new way on something small first.', 'If it goes wrong, it won’t matter much.'],
          perfect: ['Ease off on the details for a few days and see if anyone minds.', 'If nobody does, that’s your answer.'],
          tired: ['Do half of what was planned today, and ask for help with the rest.', 'Half is plenty on a day like this.'],
        },
      },
    },
    { // 15
      name: 'The Devil',
      here: {
        upright: [
          { stage: 'stuck', say: 'This has turned into the same thing every week.' },
          { stage: 'hard', say: 'This is hard to walk away from, even when it isn’t much fun.' },
        ],
        reversed: [
          { stage: 'ending', say: 'This is winding down.' },
          { stage: 'ending', say: 'The worst of this is nearly over.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'holding', say: 'It’s done out of habit now, and nobody’s asked why in a while.', ask: 'What would happen if it just stopped?' },
          { kind: 'toomuch', say: 'Small extras keep getting added, and they add up.', ask: 'Which of the extras would you drop first?' },
        ],
        reversed: [
          { kind: 'holding', say: 'It’s easy to fall back into the old way.', ask: 'What makes the old way so easy to go back to?' },
          { kind: 'unsaid', say: 'Once everybody’s been told it’s fine, it’s hard to say when it isn’t.', ask: 'Who still thinks it’s fine?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say the thing nobody wants to say.', 'Somebody else is probably thinking it too.'],
          waiting: ['Do it tonight, then do something fun.', 'The fun part will be better with this done.'],
          toomuch: ['Find one part that’s easy to say no to, and say no to it.', 'The next no will be easier.'],
          unsure: ['Check where the story came from before you believe it.', 'It may have changed a bit on the way to you.'],
          holding: ['Go one day without the old way and see how that feels.', 'It might be a relief.'],
          perfect: ['Add up the hours going into the small fixes.', 'Then decide if they’re worth it.'],
          tired: ['Hand off the part that wears you out the most.', 'The rest will feel lighter without it.'],
        },
        reversed: {
          unsaid: ['Tell one person what you really think about it.', 'It gets easier to say the second time.'],
          waiting: ['Get one excuse out of the way tonight.', 'Without it, tomorrow should be easier.'],
          toomuch: ['Finish this week with one part fewer than you started with.', 'It doesn’t matter much which one.'],
          unsure: ['Don’t believe the scary version until you’ve checked it.', 'It’s usually the one with the fewest facts in it.'],
          holding: ['Make the old way a little harder to do.', 'If the old way takes more effort, the new one gets used more.'],
          perfect: ['Take one evening off from fixing it.', 'It’ll still be there tomorrow, and it’ll look the same to everyone else.'],
          tired: ['Swap one late night for an early one.', 'One good night’s sleep makes a real difference.'],
        },
      },
    },
    { // 16
      name: 'The Tower',
      here: {
        upright: [
          { stage: 'hard', say: 'Something about this has broken, or just came out.' },
          { stage: 'hard', say: 'The plan for this isn’t working anymore.' },
        ],
        reversed: [
          { stage: 'hard', say: 'This is shaky, and people can tell.' },
          { stage: 'hard', say: 'There’s a problem with this that hasn’t blown up yet.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsure', say: 'It could go a few different ways, and nobody knows which.', ask: 'Which parts look fine so far?' },
          { kind: 'perfect', say: 'A lot of time is going into small fixes that nobody else would notice.', ask: 'Which fix would you skip if you were in a hurry?' },
        ],
        reversed: [
          { kind: 'unsaid', say: 'Everybody’s noticed, and nobody’s mentioned it.', ask: 'Who would be easiest to bring it up with?' },
          { kind: 'tired', say: 'Rest keeps getting pushed to later.', ask: 'What would happen if it all stopped for a day?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Get it out in the open, even if it comes out messy.', 'It can be tidied up once people know.'],
          waiting: ['Pick a day for it now, before somebody else picks one.', 'It’s nicer to choose the day yourself.'],
          toomuch: ['Take one thing off the list, even if you’ve started it.', 'The rest will be easier with one less.'],
          unsure: ['Go straight to the question you’d rather not ask.', 'It’s probably the one that matters.'],
          holding: ['Stop doing it the old way this week, even if there’s no new way yet.', 'You can take a few days to pick one.'],
          perfect: ['Let one thing go wrong, and see how little happens.', 'Most small mistakes don’t lead to anything.'],
          tired: ['Put it all down for tonight, and deal with it tomorrow.', 'Nothing about it will change overnight.'],
        },
        reversed: {
          unsaid: ['Bring it up now, while it’s still small.', 'Small things are easier to sort out.'],
          waiting: ['Start with the part you already have everything for.', 'You can get the rest when you need it.'],
          toomuch: ['Take one thing off the list before anything new goes on it.', 'That way the list stops growing.'],
          unsure: ['Get someone to look at it with you.', 'Two people usually notice more than one.'],
          holding: ['Change one thing now, while it’s still easy to change.', 'Later there’ll be more to undo.'],
          perfect: ['Fix the one thing that matters and ignore the rest.', 'One good fix makes more difference than ten tiny ones.'],
          tired: ['Ask for help before you really need it.', 'It’s easier for people to help when there’s still time.'],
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
          { kind: 'waiting', say: 'There’s plenty of wishing, and nobody’s picked a next step.', ask: 'What’s one thing you could get done by Tuesday?' },
          { kind: 'holding', say: 'The old way feels safer, so it keeps coming back.', ask: 'What feels safe about it?' },
        ],
        reversed: [
          { kind: 'tired', say: 'Everybody’s tired.', ask: 'What could wait until everyone’s had some sleep?' },
          { kind: 'tired', say: 'It’s on somebody’s mind all day, so there’s no real rest from it.', ask: 'What would you do with a whole day off?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say it, and say what you’d like to happen next.', 'Then people know what to do about it.'],
          waiting: ['Write down what you want from it, then do one thing toward it.', 'It helps to remember why it’s worth doing.'],
          toomuch: ['Keep the part you’re looking forward to, and cut one you aren’t.', 'It’s allowed to be that simple.'],
          unsure: ['Ask one question today, and try not to worry until you hear back.', 'That’s all that can be done about it today.'],
          holding: ['Make a new plan for next month, and put something you like in it.', 'It’s nice to have a plan you’re looking forward to.'],
          perfect: ['Make a list of the parts that are fine already.', 'It’s probably most of them.'],
          tired: ['Take tonight off, and ask somebody to do one part of it.', 'One part less makes the rest easier.'],
        },
        reversed: {
          unsaid: ['Start with one small, honest sentence.', 'That’s enough to begin, and the rest can follow.'],
          waiting: ['Think of one time something like this worked, and do what you did then.', 'Then you don’t have to start from nothing.'],
          toomuch: ['Do one small part well and leave the rest.', 'The rest can wait a few days.'],
          unsure: ['Find one thing that’s definitely true, and write it down.', 'It gives you something to start from.'],
          holding: ['Keep one good thing from before, and change the rest a little at a time.', 'That way it’ll still feel familiar.'],
          perfect: ['Leave it as it is tonight.', 'If it still bothers you tomorrow, fix one thing.'],
          tired: ['Take ten quiet minutes today.', 'It isn’t much, but it’s a start.'],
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
          { stage: 'going', say: 'This is clearer than it was, and going the right way.' },
          { stage: 'ending', say: 'The confusing part of this is over, and there isn’t much left.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsure', say: 'There are gaps in the story, and worry is filling them in.', ask: 'Which parts do you know, and which are you guessing?' },
          { kind: 'unsure', say: 'It’s easy to imagine the worst without the facts.', ask: 'What’s most likely to happen?' },
        ],
        reversed: [
          { kind: 'unsure', say: 'The facts and the guesses are getting mixed up.', ask: 'Which parts are facts?' },
          { kind: 'unsure', say: 'There’s no real answer yet, only guesses.', ask: 'What’s the one thing you’d most like to know?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say it plainly. Hints don’t work on most people.', 'If it’s clear, nobody has to work out what you meant.'],
          waiting: ['Do the next part, even if the rest isn’t clear.', 'You only need to see one step ahead.'],
          toomuch: ['Sleep on it before you agree to anything else.', 'Some of it won’t sound as good in the morning.'],
          unsure: ['Don’t decide tonight. Look into it in the morning.', 'Most things are easier to check in the daytime.'],
          holding: ['Try it a new way once, even if you’re not sure how it’ll go.', 'You’ll know more after one try.'],
          perfect: ['Sleep on it before you fix anything else.', 'It may look fine in the morning.'],
          tired: ['Go to bed early. It’ll look different tomorrow.', 'And if it doesn’t, you’ll at least have slept.'],
        },
        reversed: {
          unsaid: ['Say it out loud to yourself first, then to them.', 'It sounds less scary the second time.'],
          waiting: ['Pick the part that scares you least, and do that.', 'The scarier parts can wait until you’ve warmed up.'],
          toomuch: ['Check what really has to be done this week. The list is probably shorter.', 'A lot of it only feels urgent.'],
          unsure: ['Ask about it. The answer’s probably better than what you’re picturing.', 'And if it isn’t, at least you’ll know.'],
          holding: ['Ask someone if there’s still a reason to do it this way.', 'If nobody can think of one, that’s your answer.'],
          perfect: ['Ask someone else which parts they’d change.', 'It’s probably fewer than you’d think.'],
          tired: ['Tell someone you’re worn out, and let them help.', 'They may not know unless you say so.'],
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
          { kind: 'toomuch', say: 'There’s so much going on that nobody’s checking the details.', ask: 'What’s most likely to get missed this week?' },
        ],
        reversed: [
          { kind: 'unsure', say: 'Everybody’s assuming it’s fine, and nobody’s checked.', ask: 'What would you check first?' },
          { kind: 'unsaid', say: 'It’s hard to find a good time to bring it up.', ask: 'When would be a quiet moment for it this week?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say hello first, then say what’s on your mind.', 'A friendly start makes the rest easier.'],
          waiting: ['Start with the part that’s fun.', 'There’s no rule that the boring part goes first.'],
          toomuch: ['Keep the part you enjoy and drop one you don’t.', 'You’ll do more of it if you like it.'],
          unsure: ['Ask a direct question, and write down the answer.', 'Then you don’t have to go back over it later.'],
          holding: ['Do it a new way, one you’ve always wanted to try.', 'This is as good a time as any.'],
          perfect: ['Go and have some fun, and leave it alone for the day.', 'It doesn’t need you every day.'],
          tired: ['Spend an afternoon outside, and leave all of this at home.', 'You’ll come back to it in a better mood.'],
        },
        reversed: {
          unsaid: ['Start with something nice, then get to the point.', 'Just don’t get stuck on the nice part.'],
          waiting: ['Do it badly and have some fun with it.', 'You can do it properly next time.'],
          toomuch: ['Pick one part for today, and take a proper lunch.', 'The rest will still be there at two o’clock.'],
          unsure: ['Find one thing you can check today, and check it.', 'One thing you know is better than a day of wondering.'],
          holding: ['Do one part of it differently, just for fun.', 'If that part goes better, change another one.'],
          perfect: ['Check it once more, then leave it.', 'One check catches most of it.'],
          tired: ['Do one thing today only because you like it.', 'It can be tiny, like a good snack.'],
        },
      },
    },
    { // 20
      name: 'Judgement',
      here: {
        upright: [
          { stage: 'ending', say: 'This is almost settled. There’s one part to go.' },
          { stage: 'new', say: 'This is a second chance, so it’s starting over.' },
        ],
        reversed: [
          { stage: 'hard', say: 'An old mistake is still hanging over this.' },
          { stage: 'stuck', say: 'This keeps coming back up.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'The reminder keeps getting snoozed.', ask: 'What time of day would you really do it?' },
          { kind: 'holding', say: 'The plan is to do it the same way as last time, and last time wasn’t great.', ask: 'What would you do differently this time?' },
        ],
        reversed: [
          { kind: 'tired', say: 'It’s gotten to the point where rest feels like slacking off.', ask: 'What could be skipped this week?' },
          { kind: 'waiting', say: 'It feels like there’s plenty of time, so it keeps slipping.', ask: 'How much time is there, really?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Call the person who most needs to know.', 'A call is quicker than working out the perfect message.'],
          waiting: ['Do one part of it today, even a short one.', 'Tomorrow it’ll be something you’re already doing.'],
          toomuch: ['Think ahead to next month, and do the part that’ll still matter then.', 'A lot of the rest will have sorted itself out.'],
          unsure: ['Make the call that would settle it.', 'It may only take a few minutes.'],
          holding: ['Pick a new way, and don’t be hard on yourself about the old one.', 'It probably made sense at the time.'],
          perfect: ['Hand it over as it is.', 'Once somebody else has it, it’s easier to stop.'],
          tired: ['Take the break, and don’t feel guilty about it.', 'That’s what breaks are for.'],
        },
        reversed: {
          unsaid: ['Say the awkward part first, and don’t apologize for it.', 'After that, there’s nothing left to dread.'],
          waiting: ['Do the next part before you think about it again.', 'There’s been enough thinking for now.'],
          toomuch: ['Move one thing to next week, and don’t add anything new.', 'Most things can wait a few days.'],
          unsure: ['Ask whoever’s in charge of it, even if you’ve asked before.', 'They may know more by now.'],
          holding: ['Pick the part that bothers you most, and do it another way.', 'The rest can stay the same for now.'],
          perfect: ['Stop grading it.', 'Nobody else is keeping score.'],
          tired: ['Go easy on yourself today. A kid who tried this hard would get a snack.', 'So have a snack.'],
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
          { kind: 'unsure', say: 'It isn’t clear what happens next.', ask: 'Who might know what happens next?' },
          { kind: 'toomuch', say: 'People keep asking for a bit more.', ask: 'What would you say no to, if you could?' },
        ],
        reversed: [
          { kind: 'perfect', say: 'It keeps getting touched up, so it never gets shown to anyone.', ask: 'Who would you show it to first?' },
          { kind: 'toomuch', say: 'There’s always one more part to add.', ask: 'What was on the original list?' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Tell the person it affects most.', 'They’d want to hear it from you.'],
          waiting: ['Decide what finished looks like, then do the next piece.', 'It’s easier to walk toward something you can picture.'],
          toomuch: ['Finish one part completely before starting another.', 'It’s nice to be able to cross something off.'],
          unsure: ['Write down everything that’s known so far. See what’s missing.', 'There may only be one or two gaps.'],
          holding: ['Finish up with the old way, and tell people you’re changing it.', 'They’ll help you stick to it.'],
          perfect: ['Decide what “done” means, and stop when it gets there.', 'Otherwise there’s always one more thing.'],
          tired: ['Count what’s done so far, and rest before the next part.', 'It’s probably more than it feels like.'],
        },
        reversed: {
          unsaid: ['Say the one thing that’s been left out.', 'It’s probably the part people need most.'],
          waiting: ['Do the smallest part that’s left.', 'Then there’s one part less.'],
          toomuch: ['Stop adding to it. Finish what’s there.', 'What’s there is probably enough.'],
          unsure: ['Pick the one question that bothers you most, and ask it.', 'The smaller ones can wait.'],
          holding: ['Change one part of the old way now, and another next week.', 'A slow change is easier to keep.'],
          perfect: ['Call this version the last one.', 'If something’s really wrong, somebody will say so.'],
          tired: ['Stop for today, and ask someone to help tomorrow.', 'It’s fine to leave it half done overnight.'],
        },
      },
    },
  ],
  // What the first two cards add up to: the stage, then the trouble.
  together: {
    new: {
      unsaid: [
        'Not much is decided yet, so it’s a good time to say something.',
        'This is new, and one short talk now would clear a lot up.',
      ],
      waiting: [
        'It hasn’t really begun, and more waiting won’t change that.',
        'Nothing’s lost yet. This only needs a first step.',
      ],
      toomuch: [
        'There’s a lot going on already, so a small start will be easier to manage.',
        'This is only getting started. It doesn’t need everything at once.',
      ],
      unsure: [
        'It’s normal not to know much at the start. A few facts would make it a lot less scary.',
        'There isn’t much to go on yet, so most of what anyone thinks about it is still a guess.',
      ],
      holding: [
        'It’s early, so this is a good time to drop the old way.',
        'Nothing’s set yet, so it’s easy to change how it’s done.',
      ],
      tired: [
        'It’s hard to start something while worn out. The idea may be fine.',
        'There’s nothing wrong with the idea. It would go faster with some rest and some help.',
      ],
      perfect: [
        'It’s early, so it’s allowed to be rough.',
        'This is only the start, and it’s already being held to a high standard.',
      ],
    },
    going: {
      unsaid: [
        'Most of this is working, so it can handle an honest talk.',
        'This is going well enough that saying something won’t break it.',
      ],
      waiting: [
        'Most of this is working. It only needs a small push.',
        'Nothing’s really wrong here, so there’s no need to wait.',
      ],
      toomuch: [
        'This is going well, and that makes it easy to pile more on.',
        'Most of this is working. There’s just too much to keep track of.',
      ],
      unsure: [
        'This is going fine at the moment. It’s still worth getting the facts.',
        'The part that’s known looks good. The worry is about the rest.',
      ],
      holding: [
        'This is going well, so there’s room to change how it’s done.',
        'This is going well, and it could go even better with a few changes.',
      ],
      tired: [
        'This is going well, but keeping it that way is wearing somebody out.',
        'The work is going fine. The person doing it could use a break.',
      ],
      perfect: [
        'This is already going well. A few small flaws won’t change that.',
        'This already works, so it’s safe to let it go a little.',
      ],
    },
    hard: {
      unsaid: [
        'This is hard, and it’s harder when nobody talks about it.',
        'People can’t help much with this until somebody says something.',
      ],
      waiting: [
        'This isn’t much fun right now, and waiting won’t make it better.',
        'It won’t sort itself out, and putting it off makes it take longer.',
      ],
      toomuch: [
        'This is hard enough without everything else piled on top.',
        'It’s hard to do any of this well when there’s this much of it.',
      ],
      unsure: [
        'This is hard, and not knowing makes it feel even worse.',
        'Some of this is a real problem and some of it is guessing. It helps to know which is which.',
      ],
      holding: [
        'This isn’t easy, and the old way isn’t making it easier.',
        'Part of what’s hard here is the way it’s being done.',
      ],
      tired: [
        'This is hard, and it’s harder when somebody’s worn out. Rest and help come first.',
        'It’s hard to fix anything while worn out. That’s the first thing to take care of.',
      ],
      perfect: [
        'This is hard enough already. It’s all right to let some of it be average.',
        'This is a hard one, so “okay” would be a good result.',
      ],
    },
    stuck: {
      unsaid: [
        'Nothing much will change here until somebody brings it up.',
        'This is stuck on something that hasn’t been said. Once it’s said, it can move.',
      ],
      waiting: [
        'There’s one next part that isn’t getting done. That’s the one to do.',
        'It’s been sitting there. A little time on it would help.',
      ],
      toomuch: [
        'There’s more here than anyone can do at once. Fewer parts would move faster.',
        'It won’t get moving with more added to it.',
      ],
      unsure: [
        'This can’t move on until somebody finds out a bit more.',
        'It’s hard to do much about this with so little to go on. One good fact would help.',
      ],
      holding: [
        'The old way isn’t getting this anywhere, so it’s worth trying another.',
        'It’s stuck, and doing the same thing again won’t change that.',
      ],
      tired: [
        'This isn’t moving because whoever’s doing it is worn out.',
        'It’s stuck, and more hours won’t fix that. A break or some help might.',
      ],
      perfect: [
        'This isn’t moving because nothing about it seems good enough yet.',
        'It’s stuck on the details. Most of them can wait.',
      ],
    },
    ending: {
      unsaid: [
        'It’s nearly over, and there’s still something worth saying.',
        'It’s almost done, but something still needs to be said.',
      ],
      waiting: [
        'There’s only a bit left, and it keeps getting left for later.',
        'This is nearly done, and a small push would finish it.',
      ],
      toomuch: [
        'This is nearly done, as long as nothing new gets added.',
        'There’s only a bit left, so it’s fine to do one part at a time.',
      ],
      unsure: [
        'This is nearly done, but one part of it still isn’t clear.',
        'It’s almost over, and a clear answer would help finish it.',
      ],
      holding: [
        'This is nearly done, so changing one thing now won’t cost much.',
        'There’s only a bit left, and the old way is making it slower.',
      ],
      tired: [
        'There’s only a bit left to do here, and it can be done slowly.',
        'It’s nearly over, and somebody’s worn out from getting it this far.',
      ],
      perfect: [
        'This is nearly finished, and the last little fixes are what’s keeping it open.',
        'It’s almost done. It doesn’t need to be perfect to be finished.',
      ],
    },
    shared: {
      unsaid: [
        'This involves other people, so it won’t get sorted out in one person’s head.',
        'Everyone in this is missing part of the story. A talk would fix some of that.',
      ],
      waiting: [
        'Other people are in this, but it only takes one person to get it going.',
        'Other people are in this too, and nobody’s made the next move yet.',
      ],
      toomuch: [
        'Other people are in this too, so it’s fine to tell them it’s too much.',
        'There’s a lot here, and the other people in it may not know how much.',
      ],
      unsure: [
        'Other people are in this, so some of the missing answers are probably with them.',
        'There are other people in this. Asking them would be quicker than guessing.',
      ],
      holding: [
        'Other people are in this too, and they may be ready to do it differently.',
        'Other people are in this too, so it’s worth asking if the old way still works for them.',
      ],
      tired: [
        'This doesn’t have to be done by one person. Somebody else can take a turn.',
        'There are other people in this, and one of them could probably help.',
      ],
      perfect: [
        'This matters to somebody else too, and they’d probably be happy with less than perfect.',
        'The other people in this probably care less about the details.',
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
          'Talk to one person before the next meeting or class.',
          'If talking about it is hard, an email’s fine.',
          'Start with the person there who’s easiest to talk to.',
        ],
        waiting: [
          'Put half an hour on the calendar this week, just for this.',
          'Do it first thing one morning, before opening your email.',
          'Tell somebody there when you’ll have it done.',
        ],
        toomuch: [
          'Ask which part is due first. Everything else can wait.',
          'Turn down one new thing. “I can’t get to it this month” is fine.',
          'Close everything except the one thing that’s due.',
        ],
        unsure: [
          'Ask the person who’d know. A quick message is enough.',
          'Get it in writing, so nobody has to guess later.',
          'Make a list of what’s been confirmed and work from that.',
        ],
        holding: [
          'Ask someone there why it’s done this way. They may not know either.',
          'Drop one report or form that nobody reads.',
          'Ask the newest person there what they’d change.',
        ],
        perfect: [
          'Show someone what’s there so far, even if it’s rough.',
          'Ask what’s good enough there. It may be less than you think.',
          'Ask what they need it to do, and stop there.',
        ],
        tired: [
          'Stop on time tomorrow, even if it isn’t finished.',
          'Tell somebody there it’s too much right now, and ask what can wait.',
          'Take the email off your phone for the weekend.',
        ],
      },
    },
    somebody: {
      label: 'somebody',
      lead: 'About them.',
      lines: {
        unsaid: [
          'Tell them in person if you can, somewhere you can both sit down.',
          'Pick a time when neither of you is in a hurry.',
          'If it’s hard to begin, try “Can I tell you something?”',
        ],
        waiting: [
          'Suggest a day and a place. That’s better than “sometime.”',
          'They might be waiting too. One of you has to text first.',
          'Tell them you’re doing it this week, so they can ask how it went.',
        ],
        toomuch: [
          'A quiet evening together would do more than a big plan.',
          'Tell them what you’re cutting down on, so they know.',
          'Tell them it’s a busy week. They’ll understand.',
        ],
        unsure: [
          'Only they know how they feel, so go by what they tell you.',
          'Ask them what they’d like to happen next.',
          'If you’re not sure what they think, ask them.',
        ],
        holding: [
          'Ask what they want now. It may not be the same as before.',
          'Do something together that you haven’t done before.',
          'Ask them what they’d like to do differently.',
        ],
        perfect: [
          'They probably don’t need it to be perfect. Ask them.',
          'They probably haven’t noticed the small stuff.',
          'Show them how it looks now.',
        ],
        tired: [
          'Let them help. Tell them one specific thing they could do.',
          'It’s fine to say you’re tired and stay in together.',
          'If they’re the tired one, bring food.',
        ],
      },
    },
    choice: {
      label: 'a decision',
      lead: 'About the decision.',
      lines: {
        unsaid: [
          'If this affects somebody else, talk to them before you pick.',
          'Tell one person where you are with it, and why.',
          'If it’s already decided, tell people soon, and tell them why.',
        ],
        waiting: [
          'Give yourself until the end of the week, then go with whichever one is ahead.',
          'If you can, try one option for a few days first.',
          'There may be more than one good choice. Pick one and see.',
        ],
        toomuch: [
          'If two are close, pick the one that’s less work.',
          'Stop adding options. There are enough already.',
          'Pick the one that takes up less of your week.',
        ],
        unsure: [
          'Work out which fact would change your mind, and get that one first.',
          'Talk to somebody who’s made the same choice and ask how it went.',
          'Wait until you’ve heard back before you pick.',
        ],
        holding: [
          'Pretend the usual choice isn’t there. What would you pick then?',
          'Pick the one you’d still want if nobody had done it before.',
          'Pick the one that fits your life as it is this year.',
        ],
        perfect: [
          'There may not be a perfect choice. Pick a good enough one.',
          'Let somebody else pick, and see how you feel about it.',
          'Write down two things it has to have, and don’t worry about the others.',
        ],
        tired: [
          'Don’t decide this one tired. Give it until after a good night’s sleep.',
          'Pick the one that leaves you some free evenings.',
          'Leave the decision until the weekend, on purpose, and rest.',
        ],
      },
    },
    me: {
      label: 'me',
      lead: 'About you.',
      lines: {
        unsaid: [
          'Write down the one sentence you most need to say.',
          'If you’re nervous, practice on a friend first.',
          'It’s okay to say it’s been hard, if it has.',
        ],
        waiting: [
          'Choose one evening this week and keep it for this.',
          'Set a timer for ten minutes and stop when it rings.',
          'Tell a friend about it, so somebody asks how it’s going.',
        ],
        toomuch: [
          'Look at this week and cancel one thing.',
          'Leave one evening with nothing in it.',
          'Do one thing at a time today, even if it’s slower.',
        ],
        unsure: [
          'Write down what you know on one side and what you’re guessing on the other.',
          'Save the worrying for daytime. Nothing can be checked at two in the morning.',
          'Put the questions in a list, so they aren’t all in your head at once.',
        ],
        holding: [
          'Tell a friend you’re making a change, so they can ask how it went.',
          'Pick one evening this week to do something different.',
          'It’s fine to be bad at the new way for a while.',
        ],
        perfect: [
          'Do something you’re bad at, just for fun.',
          'Leave one thing unfinished on purpose tonight.',
          'Let somebody help you with something small.',
        ],
        tired: [
          'Go to bed an hour early tonight.',
          'Eat a real lunch, sitting down.',
          'Have an easy dinner one night this week, like cereal.',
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
