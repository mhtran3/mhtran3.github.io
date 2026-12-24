// The words for the tarot draw in tarot.js. Loads only after the card on the counter is found.
//
// Every reading is about one thing, whatever the visitor has on their mind, but the lines can't know
// what that is. So the first card talks about "something", and the rest call it "it". Never "this is", which
// sounds like a claim about their life. The three cards read as one train of thought, so the lines are sorted to fit each other:
//
// - `here` is how things stand. Each line belongs to a stage: new, going, hard, stuck, ending or shared.
// - `snag` is what's in the way. Each line is one kind of trouble: unsaid, waiting, toomuch, unsure,
//   holding, perfect or tired. Keep each kind narrow, or the advice for it stops fitting. `not` names
//   the stages a line would argue with, and the card's other line is used for those.
// - `try` is the advice. Each card has an answer for every kind of trouble, and the reading uses the one
//   for the trouble that came up. Upside down, the advice is a smaller or gentler step.
//   The parts are: the advice, the same advice in a few words for the end of the reading, what follows
//   from it, and a question, the next thing to ask yourself. Leave the question out if there isn't a good one.
//
// Then all together, which should read as one thought and not a list of statements. The first sentence joins
// the `brief` of the two cards that came up, with "and" or "but". `comfort` says something kind about the
// trouble, or `minds` does if the visitor picked a part of life, and `start` ends with
// the third card's advice again. Neither `comfort` nor `minds` gives advice, so a reading asks for one thing.
//
// Keep it plain. `here` and `snag` only describe, and the advice waits for the third card. None of it
// claims to know the visitor, so nothing starts "You've been" or "You have". The `brief` lines can say something
// has been on their mind, because the draw starts by asking them to think of something.
window.tarotLines = {
  cards: [
    { // 0
      name: 'The Fool',
      here: {
        upright: [
          { stage: 'new', say: 'Something is at the very beginning, and nobody knows yet how it’ll go.', brief: 'There’s something new on your mind' },
          { stage: 'new', say: 'Something is still only an idea, so trying it out wouldn’t cost much.', brief: 'There’s an idea on your mind that’s still only an idea' },
        ],
        reversed: [
          { stage: 'new', say: 'Something is trying to start, and little things keep getting in the way.', brief: 'There’s something you’d like to start' },
          { stage: 'new', say: 'Something got started in a rush, and a few steps were skipped along the way.', brief: 'Something on your mind got off to a rushed start' },
        ],
      },
      snag: {
        upright: [
          { kind: 'toomuch', say: 'It’s easy to say yes to every part of it before knowing how long it all takes.', brief: 'it’s easy to say yes to too much of it', not: 'ending' },
          { kind: 'unsaid', say: 'There’s a worry about it that hasn’t been said out loud.', brief: 'there’s a worry about it that nobody’s heard' },
        ],
        reversed: [
          { kind: 'waiting', say: 'It’s being left until it feels safe, and that could take a while.', brief: 'it’s being left until it feels safe', not: 'going ending' },
          { kind: 'waiting', say: 'The next part of it feels risky, so it keeps getting put off.', brief: 'the next part feels risky and keeps getting put off' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Just say it. It doesn’t have to come out perfectly.', 'just say it', 'Most people would rather hear it badly than not at all.', 'Who needs to hear it?'],
          waiting: ['Do a bit of it today, before it feels like a good time.', 'do a bit of it today', 'It’ll feel more normal once there’s something to look at.', 'Which bit could be done today?'],
          toomuch: ['Keep one part and put the rest on hold.', 'keep just one part for now', 'You can go back to the others when that one’s done.', 'Which part would you keep?'],
          unsure: ['Try a little of it and find out. That’s quicker than guessing.', 'find out by trying a little of it', 'You’ll know more by tonight than you do now.', 'Which bit of it could you try today?'],
          holding: ['Do it the way a beginner would, without the old rules.', 'do it the way a beginner would', 'Beginners ask good questions, like “why do we do it this way?”', 'What would a beginner ask about it?'],
          perfect: ['Do it like it’s your first try. Nobody expects much from a first try.', 'do it like it’s your first try', 'You might even enjoy it more.', 'What would you do differently if it were your first try?'],
          tired: ['Take a day off from being serious, and do something fun.', 'take a day off for something fun', 'Fun counts as rest too.', 'What would be fun?'],
        },
        reversed: {
          unsaid: ['Work out what you want to say, then say one part of it.', 'say one part of it', 'One part is enough to get people talking.', 'Which part would you say first?'],
          waiting: ['Do half of the next part. You can still change your mind after.', 'do half of the next part', 'Halfway is a good place to decide about the rest.', 'Where’s the halfway point?'],
          toomuch: ['Finish what’s already started before saying yes to anything else.', 'finish what’s already started', 'New things can wait for an empty spot.', 'What’s closest to being finished?'],
          unsure: ['Ask one practical question before going any further.', 'ask one practical question', 'Something simple is fine, like when, or how much.', 'What would you ask first?'],
          holding: ['Try a new way for one day. The old one will still be there.', 'try a new way for one day', 'One day is long enough to see if it’s any better.', 'Which day would you try it?'],
          perfect: ['Call it done a little early, and see if anyone minds.', 'call it done a little early', 'They probably won’t.', 'What’s left to do that you could skip?'],
          tired: ['Don’t take on anything new this week.', 'leave anything new until next week', 'New things can wait until next week.'],
        },
      },
    },
    { // 1
      name: 'The Magician',
      here: {
        upright: [
          { stage: 'going', say: 'Something is ready to go, and everything it needs is already here.', brief: 'What’s on your mind is ready to go' },
          { stage: 'new', say: 'Something new is possible, and the skills for it are already there.', brief: 'There’s something new on your mind that’s well within reach' },
        ],
        reversed: [
          { stage: 'stuck', say: 'Something is getting talked about a lot more than it’s getting worked on.', brief: 'What’s on your mind has had more talk than work so far' },
          { stage: 'stuck', say: 'Something has everything it needs, and it still isn’t getting anywhere.', brief: 'What’s on your mind has everything it needs and still isn’t moving' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'There’s always one more thing to get before the next part of it.', brief: 'there’s always one more thing to get first' },
          { kind: 'toomuch', say: 'Too many parts of it are open at once, and none of them is getting finished.', brief: 'none of the open parts is getting finished', not: 'going ending' },
        ],
        reversed: [
          { kind: 'unsaid', say: 'It looks easy from the outside, so nobody knows it’s hard.', brief: 'nobody knows how hard it is' },
          { kind: 'unsure', say: 'One part of it doesn’t add up yet.', brief: 'one part of it doesn’t add up' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say it in your own words. You don’t need a speech.', 'say it in your own words', 'It’ll probably be a shorter talk than expected.', 'How would you say it in one sentence?'],
          waiting: ['Do a rough version of the next part, with what’s already here.', 'do a rough version of the next part', 'Rough is easier to fix than nothing.', 'What would a rough version look like?'],
          toomuch: ['Pick one part and work on only that today.', 'work on only one part today', 'It’ll go faster with your whole attention on it.', 'Which part gets today?'],
          unsure: ['Check one small part of it yourself.', 'check one small part of it yourself', 'Then there’s one less thing to guess about.', 'Which part could you check yourself?'],
          holding: ['Use what works now, even if it wasn’t the plan.', 'use what works now', 'The plan can be changed to match.', 'What’s working now?'],
          perfect: ['Use the easy way this time. Nobody’s giving points for the hard one.', 'use the easy way this time', 'It’ll come out about the same.', 'What’s the easy way?'],
          tired: ['Do it the easy way this week, and save your energy.', 'do it the easy way this week', 'You can go back to the long way when you’ve had some rest.', 'What’s the easy way to do it?'],
        },
        reversed: {
          unsaid: ['Tell one person how it’s really going.', 'tell one person how it’s really going', 'After that, somebody else knows, and that helps.', 'Who would you tell?'],
          waiting: ['Do ten minutes of it and see how far you get.', 'do ten minutes of it', 'If it’s going well, keep going. If not, it was ten minutes.', 'Which bit would you start with?'],
          toomuch: ['Put one of the jobs away where you can’t see it.', 'put one of the jobs out of sight', 'It’s easier to focus with less in front of you.', 'Which job could go out of sight?'],
          unsure: ['Ask somebody who knows more about it than you do.', 'ask somebody who knows more about it', 'They may be able to clear it up in a minute.', 'Who would know?'],
          holding: ['Stop doing one part of it that isn’t working.', 'stop doing one part that isn’t working', 'You don’t need something new to put in its place yet.', 'Which part isn’t working?'],
          perfect: ['Let somebody see it while it’s still messy.', 'let somebody see it while it’s still messy', 'They’ll probably like more of it than you’d expect.', 'Who would you show first?'],
          tired: ['Ask somebody for a hand with one part of it.', 'ask somebody for a hand with one part', 'People like being asked for something small.', 'Which part would you ask for help with?'],
        },
      },
    },
    { // 2
      name: 'The High Priestess',
      here: {
        upright: [
          { stage: 'shared', say: 'There’s more to something than people are saying.', brief: 'There’s more to what’s on your mind than people are saying' },
          { stage: 'stuck', say: 'Something is in a quiet spell, and there isn’t much to see from the outside.', brief: 'What’s on your mind has gone quiet lately' },
        ],
        reversed: [
          { stage: 'shared', say: 'Everybody has an opinion about something, and it’s hard to hear yourself think.', brief: 'There are a lot of opinions around what’s on your mind' },
          { stage: 'stuck', say: 'Something feels a little off, and it’s hard to move ahead until it’s clear why.', brief: 'Something’s been feeling a little off lately' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsaid', say: 'Everyone’s guessing about it, because nobody’s said anything.', brief: 'everyone’s still guessing about it' },
          { kind: 'unsaid', say: 'Part of it is being kept quiet, and other people would want to know.', brief: 'part of it is being kept quiet' },
        ],
        reversed: [
          { kind: 'unsure', say: 'There are a lot of opinions about it, and not many facts.', brief: 'there aren’t many facts to go on' },
          { kind: 'waiting', say: 'It’s waiting for a feeling of being completely sure, and that may not come.', brief: 'it’s hard to feel completely sure about it' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say it, then stay quiet long enough to hear the answer.', 'say it, then wait for the answer', 'The answer may be nicer than expected.', 'What are you hoping they’ll say?'],
          waiting: ['Do the part you already understand, and leave the rest for now.', 'do the part you already understand', 'The rest may make more sense from there.', 'Which part do you already understand?'],
          toomuch: ['Write down everything that’s going on, and cross off what doesn’t matter.', 'cross some of it off the list', 'It usually looks more manageable on paper.', 'What would you cross off first?'],
          unsure: ['Write down what your gut says, then ask someone if it’s right.', 'check your gut feeling with someone', 'A guess is fine as long as somebody checks it.', 'What does your gut say?'],
          holding: ['Notice one thing about the old way that bothers you, and change that.', 'change the part that bothers you', 'The parts that don’t bother you can stay.', 'What bothers you most about the old way?'],
          perfect: ['Go with your gut on the next part, and don’t change it after.', 'go with your gut on the next part', 'Your first idea is often fine.', 'What was your first idea?'],
          tired: ['Spend a quiet evening with the phone off.', 'spend a quiet evening with the phone off', 'Anything important will still be there in the morning.'],
        },
        reversed: {
          unsaid: ['Tell one person you trust. It can be in private.', 'tell one person you trust', 'They can help work out who else should know.', 'Who would you tell first?'],
          waiting: ['Pick the next step yourself, and do it today.', 'pick the next step yourself', 'It’s one less thing to keep putting off.', 'When could you fit it in today?'],
          toomuch: ['Say no to one part without giving a reason.', 'say no to one part', '“I can’t this time” is a full answer.', 'Which part would you say no to?'],
          unsure: ['Ask one person who’d really know, and leave the others out of it.', 'ask the one person who’d really know', 'One good answer is easier to use than ten opinions.', 'Who would really know?'],
          holding: ['Do one part of it your own way this week.', 'do one part of it your own way', 'If it goes fine, do another.', 'Which part would you do your own way?'],
          perfect: ['Stop looking at it for one evening.', 'stop looking at it for one evening', 'It’ll look better when you come back to it.'],
          tired: ['Say no to one thing, and go to bed early.', 'say no to one thing', 'Tomorrow will go better for it.', 'What could you say no to?'],
        },
      },
    },
    { // 3
      name: 'The Empress',
      here: {
        upright: [
          { stage: 'going', say: 'Something is growing well, because it’s been well looked after.', brief: 'What’s on your mind is growing well' },
          { stage: 'going', say: 'Something has had time and care put into it, and it’s beginning to pay off.', brief: 'The care that went into what’s on your mind is starting to show' },
        ],
        reversed: [
          { stage: 'hard', say: 'Something is taking a lot of care at the moment, and not giving much back.', brief: 'Something’s been taking a lot of care lately' },
          { stage: 'hard', say: 'Something that usually goes well has been having a slow, low week.', brief: 'Something that usually goes well has been slow lately' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'It’s comfortable where it is, so the next step keeps getting left.', brief: 'it’s comfortable where it is', not: 'hard ending' },
          { kind: 'perfect', say: 'It could always be a little nicer, so it never feels good enough.', brief: 'it never feels quite good enough' },
        ],
        reversed: [
          { kind: 'toomuch', say: 'There’s more of it to look after than one week can hold.', brief: 'it’s more than fits in one week', not: 'ending' },
          { kind: 'tired', say: 'Everyone else gets looked after first, so there isn’t much energy left for it.', brief: 'there isn’t much energy left after looking after everyone else' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Invite someone for something to eat, and talk about it there.', 'talk about it over food', 'It’s easier to talk over food.', 'Who would you invite?'],
          waiting: ['Pick one small part and look after it every day this week.', 'look after one small part every day this week', 'A little each day adds up.', 'Which part would you pick?'],
          toomuch: ['Look after the part that matters most and let the rest go.', 'look after the part that matters most', 'If that part’s okay, the rest can be a bit messy.', 'Which part matters most?'],
          unsure: ['Ask one person about it this week, in a friendly way.', 'ask one person about it this week', 'People tend to say more when it isn’t a test.', 'Who would you ask?'],
          holding: ['Swap one part of it for something you’d enjoy more.', 'swap one part for something you’d enjoy more', 'It’ll go quicker if you like doing it.', 'Which part would you swap?'],
          perfect: ['Let someone else enjoy it the way it is.', 'let someone else enjoy it the way it is', 'They won’t be looking for the mistakes.', 'Who would enjoy it?'],
          tired: ['Eat a proper meal, and let somebody else cook if you can.', 'eat a proper meal', 'Everything’s harder on an empty stomach.'],
        },
        reversed: {
          unsaid: ['Bring it up while you’re doing something else, like the dishes.', 'bring it up while you’re doing something else', 'It feels less like a big talk that way.'],
          waiting: ['Do a small part of it that nobody else will see.', 'do a small part of it that nobody will see', 'It doesn’t matter if that one’s a bit rough.', 'Which part could you do without anyone seeing?'],
          toomuch: ['See if somebody else could take one job off the list.', 'hand one job to somebody else', 'People often say yes if it’s one clear job.', 'Which job would be easiest to hand over?'],
          unsure: ['Ask one question and leave it alone until they answer.', 'ask one question, then wait for the answer', 'Until then, there’s nothing to work out.'],
          holding: ['Skip one of the old steps this week and see if it matters.', 'skip one of the old steps this week', 'If nobody notices, it can stay skipped.', 'Which step would you skip?'],
          perfect: ['Let someone help, and don’t redo it after them.', 'let someone help without redoing it after', 'It’ll be a bit different, and that’s fine.', 'Which part would you let them do?'],
          tired: ['Say yes if somebody offers to help.', 'say yes if somebody offers to help', 'They wouldn’t offer if they didn’t want to.', 'What would you let them do?'],
        },
      },
    },
    { // 4
      name: 'The Emperor',
      here: {
        upright: [
          { stage: 'going', say: 'Something has a solid plan behind it, and the plan mostly works.', brief: 'There’s a good plan behind what’s on your mind' },
          { stage: 'going', say: 'Something has settled into a routine, and it’s holding up pretty well.', brief: 'What’s on your mind has settled into a routine' },
        ],
        reversed: [
          { stage: 'hard', say: 'Something has a lot of rules around it, and some of them only make it harder.', brief: 'There are a lot of rules around what’s on your mind' },
          { stage: 'stuck', say: 'Nobody’s really in charge of something, so it’s drifting.', brief: 'What’s on your mind has been drifting' },
        ],
      },
      snag: {
        upright: [
          { kind: 'holding', say: 'The plan for it is an old one, and it’s still being followed.', brief: 'it’s still running on an old plan', not: 'new ending' },
          { kind: 'perfect', say: 'There’s a feeling that every part of it has to be done exactly right.', brief: 'it feels like all of it has to be exactly right' },
        ],
        reversed: [
          { kind: 'waiting', say: 'The next part of it is waiting for somebody to say “go.”', brief: 'the next part is waiting for somebody to say “go”', not: 'going' },
          { kind: 'perfect', say: 'Every small part of it gets checked three times before the next one.', brief: 'every small part of it gets checked three times' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Set a time to talk about it, and keep to it.', 'set a time to talk about it', 'Once it’s on the calendar, it’s harder to put off.', 'Which day would work?'],
          waiting: ['Pick a date and tell somebody what it is.', 'tell somebody the date you’ve picked', 'It’s harder to put off once somebody else knows.', 'What’s the date, and who will you tell?'],
          toomuch: ['Make a short list, and stick to what’s on it.', 'stick to a short list', 'Anything new goes on next week’s list.', 'What has to be on this week’s list?'],
          unsure: ['Find out who’s responsible, and ask them directly.', 'ask the person who’s responsible', 'It saves going through three other people.', 'What do you need them to tell you?'],
          holding: ['Make a new plan that fits how things are now.', 'make a new plan that fits how things are now', 'It can be short. Half a page is fine.', 'What would be at the top of the new plan?'],
          perfect: ['Set a time to stop, and stop then.', 'set a time to stop', 'However it looks at that point is how it looks.', 'What time would you stop?'],
          tired: ['Pick a day to rest, and ask somebody to cover for you.', 'pick a day to rest', 'If it’s on the calendar, it’s more likely to happen.', 'Which day would you pick?'],
        },
        reversed: {
          unsaid: ['Pick one person to tell. Ask what they think, too.', 'pick one person to tell', 'It’s easier to start with one person than with everybody.', 'Who would be the easiest to start with?'],
          waiting: ['The plan can be rough. Do the part you know.', 'do the part you know', 'You can fill in the rest as you go.', 'Which part do you know?'],
          toomuch: ['Drop one part that nobody would notice.', 'drop one part that nobody would notice', 'If someone does notice, you can always bring it back.', 'Which part would nobody miss?'],
          unsure: ['Say you don’t know yet, and ask who does.', 'ask who knows', 'Somebody will point you the right way.'],
          holding: ['Cross out the parts of the plan that don’t apply anymore.', 'cross out the parts of the plan that don’t apply anymore', 'What’s left may still be a good plan.', 'What doesn’t apply anymore?'],
          perfect: ['Let somebody else do one part of it their own way.', 'let somebody else do one part their own way', 'It may turn out better than you’d think.', 'Which part could you hand over?'],
          tired: ['Let the small jobs slide this week.', 'let the small jobs slide this week', 'A bit of mess won’t hurt anyone.', 'Which small jobs could slide?'],
        },
      },
    },
    { // 5
      name: 'The Hierophant',
      here: {
        upright: [
          { stage: 'shared', say: 'There’s a usual way to do something, and so far that’s what everyone’s going with.', brief: 'What’s on your mind usually gets done a certain way' },
          { stage: 'shared', say: 'Other people have done something like it before, and they’d know how it goes.', brief: 'Other people have already done something like what’s on your mind' },
        ],
        reversed: [
          { stage: 'hard', say: 'The usual way of doing something doesn’t fit this time, and that makes it harder.', brief: 'The usual way isn’t working for what’s on your mind' },
          { stage: 'shared', say: 'Other people have firm ideas about how something should be done.', brief: 'Other people have firm ideas about what’s on your mind' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'It’s waiting for permission that nobody needs to give.', brief: 'it’s waiting for permission that nobody needs to give' },
          { kind: 'holding', say: 'It’s always been done this way, even the parts that don’t work.', brief: 'it’s still done the way it’s always been done', not: 'new ending' },
        ],
        reversed: [
          { kind: 'unsaid', say: 'It isn’t what people would expect, so nobody’s brought it up.', brief: 'nobody’s brought it up yet' },
          { kind: 'tired', say: 'It’s tiring to work all of it out alone.', brief: 'it’s tiring to work all of it out alone' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Ask somebody older how they’d bring it up, then do it.', 'ask somebody older how they’d bring it up', 'They’ve probably had to say something like this before.', 'Who would you ask?'],
          waiting: ['Do one small part the way it’s usually done. You can change it later.', 'do one small part the usual way', 'That’s one less thing to decide.', 'Which part would you do?'],
          toomuch: ['Go back to the basics and skip the extras.', 'go back to the basics', 'The basics are what people will remember.', 'What are the basics here?'],
          unsure: ['Ask someone who’s done it before.', 'ask someone who’s done it before', 'They’ll know which parts are worth worrying about.', 'What would you want to know from them?'],
          holding: ['Ask somebody how they’d do it.', 'ask somebody how they’d do it', 'They may know an easier way.', 'Who could you ask?'],
          perfect: ['Do it the ordinary way. The ordinary way is fine.', 'do it the ordinary way', 'It’ll be done sooner, and it’ll still be good.', 'What’s the ordinary way?'],
          tired: ['Ask for help from someone who’s been through it.', 'ask for help from someone who’s been through it', 'They’ll know what kind of help you need.', 'Who do you know who’s been through it?'],
        },
        reversed: {
          unsaid: ['Say it in your own way, even if it isn’t the usual way.', 'say it in your own way', 'People will understand what you mean.'],
          waiting: ['Do the next part now, and sort out the proper way later.', 'do the next part now', 'It’s easy to correct once it’s there.'],
          toomuch: ['Skip one step that’s only there because it’s always been there.', 'skip one step that’s only there out of habit', 'That’s a bit less to do.', 'Which step is only there out of habit?'],
          unsure: ['Ask someone outside of it how it looks to them.', 'ask someone outside of it how it looks', 'They might spot something everyone else has missed.', 'Who could look at it from the outside?'],
          holding: ['Ask about one part that nobody can explain.', 'ask about the part nobody can explain', 'If there’s no reason for it, it can probably go.', 'Which part makes the least sense to you?'],
          perfect: ['Leave one small thing out and see if anyone says anything.', 'leave one small thing out', 'If they don’t, you can leave out another.', 'What could you leave out?'],
          tired: ['Do only what’s needed this week, and get help with that.', 'do only what’s needed this week', 'The extras can wait until there’s more energy.', 'What really needs doing this week?'],
        },
      },
    },
    { // 6
      name: 'The Lovers',
      here: {
        upright: [
          { stage: 'shared', say: 'Two people are in something together, and it matters to both of them.', brief: 'What’s on your mind matters to both people in it' },
          { stage: 'shared', say: 'Something affects more than one person, even if only one of them is dealing with it.', brief: 'What’s on your mind affects more than one person' },
        ],
        reversed: [
          { stage: 'shared', say: 'Two people want different things from something, and both have their reasons.', brief: 'Two people want different things from what’s on your mind' },
          { stage: 'shared', say: 'Something is lopsided, with one person doing more of it than the other.', brief: 'What’s on your mind isn’t being shared evenly' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'It’s hard to choose, so the next step keeps moving to next week.', brief: 'the next step keeps moving to next week', not: 'going ending' },
          { kind: 'unsaid', say: 'One person’s hoping the other one will guess.', brief: 'one person’s hoping the other will guess' },
        ],
        reversed: [
          { kind: 'waiting', say: 'It keeps getting put off for something easier.', brief: 'easier things keep getting done first', not: 'going' },
          { kind: 'holding', say: 'It’s set up for how things used to be, and they’re different now.', brief: 'it’s set up for how things used to be', not: 'new ending' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Start by telling the person you’re closest to.', 'tell the person you’re closest to first', 'Everybody else can hear it later.', 'Who would you tell first?'],
          waiting: ['Start with the part you care about most.', 'start with the part you care about most', 'It’s easier to keep going with a part you like.', 'What does that part need first?'],
          toomuch: ['Keep the part you care about most, and let another part go.', 'keep the part you care about most', 'It’s fine to choose the one you like.', 'Which part do you like most?'],
          unsure: ['Talk it through with someone who’ll be honest with you.', 'talk it through with someone honest', 'It helps to hear which parts sound right and which don’t.', 'Which part would you want their opinion on?'],
          holding: ['Choose the way that suits you now, even if you used to like the other one.', 'choose the way that suits you now', 'It’s normal to want something different after a while.', 'What do you want from it now?'],
          perfect: ['Talk it over with someone who likes you.', 'talk it over with someone who likes you', 'They’ll tell you what’s good about it.', 'Who would you talk to?'],
          tired: ['Ask someone you like to do part of it with you.', 'ask someone you like to do part of it with you', 'It’s less work, and it’s better company.', 'Who would you ask?'],
        },
        reversed: {
          unsaid: ['Have the awkward conversation this week.', 'have the awkward conversation this week', 'It’ll be awkward for a few minutes, and then it’s done.', 'Which day this week could you talk?'],
          waiting: ['Skip the part you don’t like for now, and do a different one.', 'skip the part you don’t like for now', 'The other part will be easier once something’s done.', 'Which part would you do instead?'],
          toomuch: ['Pick one thing for this week and move the rest to next week.', 'pick one thing for this week', 'Next week it may not even look so urgent.', 'What’s the one thing for this week?'],
          unsure: ['Ask the people involved directly.', 'ask the people involved', 'They know more about it than anyone who’s guessing.', 'What would you ask them?'],
          holding: ['Try it a new way once, and see if you like it better than the old one.', 'try it a new way once', 'It’s fine if you still pick the old one.'],
          perfect: ['Get the main part right and leave the rest.', 'get the main part right', 'The main part is what people will look at.', 'What’s the main part?'],
          tired: ['Take one night off, and let somebody else handle it.', 'take one night off', 'They may do it differently, but it’ll get done.', 'Which night could you take?'],
        },
      },
    },
    { // 7
      name: 'The Chariot',
      here: {
        upright: [
          { stage: 'going', say: 'Something is moving, and mostly in the right direction.', brief: 'What’s on your mind is heading the right way' },
          { stage: 'going', say: 'Something has a clear goal, and it’s getting there fairly quickly.', brief: 'What’s on your mind is getting there fairly quickly' },
        ],
        reversed: [
          { stage: 'stuck', say: 'A lot of effort is going into something, and it isn’t getting very far.', brief: 'A lot of effort has gone into what’s on your mind without much to show for it' },
          { stage: 'stuck', say: 'Something was moving along fine, and then it stalled.', brief: 'What’s on your mind was going fine until it stalled' },
        ],
      },
      snag: {
        upright: [
          { kind: 'toomuch', say: 'It has so many moving parts that some of them are getting missed.', brief: 'some of the moving parts are getting missed' },
          { kind: 'perfect', say: 'There’s a lot of pressure for it to be the best, and that makes it hard to leave alone.', brief: 'there’s a lot of pressure for it to be the best' },
        ],
        reversed: [
          { kind: 'toomuch', say: 'There’s something else big going on at the same time, so it only gets half the attention.', brief: 'something else big is going on at the same time' },
          { kind: 'waiting', say: 'It’s waiting until everybody’s on board, and that may never happen.', brief: 'it’s waiting for everybody to agree', not: 'ending' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Bring it up today and get it over with.', 'bring it up today', 'It’ll be easier to talk about after that.'],
          waiting: ['Do the hard part before lunch tomorrow.', 'do the hard part before lunch tomorrow', 'Then the rest of the day is easy.', 'What’s the hard part?'],
          toomuch: ['Choose one goal and finish it before you look at the next.', 'finish one goal first', 'It’s usually quicker to do them one at a time.', 'Which goal comes first?'],
          unsure: ['Go and find out for yourself.', 'find out for yourself', 'Then you don’t have to go by what other people say.', 'Where would you look first?'],
          holding: ['Pick a new way and stick with it for a week.', 'stick with a new way for a week', 'The first couple of days will be the slowest.', 'What new way would you pick?'],
          perfect: ['Do the part that matters most well, and do the rest quickly.', 'do the part that matters most well', 'Quick is good enough for the rest.', 'Which part matters most?'],
          tired: ['Do the next part only, then stop for the day.', 'stop for the day after the next part', 'Stopping on time is part of the job.'],
        },
        reversed: {
          unsaid: ['Ask how the other person is first. Then bring it up.', 'ask how the other person is first', 'It’s a softer way to start.', 'When will you see them next?'],
          waiting: ['Do one slow hour of it this week.', 'give it one slow hour this week', 'Slow still counts.', 'Which hour would you give it?'],
          toomuch: ['Stop adding to it for a week, and finish one part.', 'stop adding to it for a week', 'It’ll feel good to have something done.', 'Which part would you finish?'],
          unsure: ['Ask somebody who knows before you do any more.', 'ask somebody before you do any more', 'It could save having to do it twice.', 'Who would you ask?'],
          holding: ['Go one week without doing it the old way.', 'go one week without the old way', 'After a week, you’ll know which parts of it you miss.'],
          perfect: ['Leave it alone for a week, and then see if anything still bothers you.', 'leave it alone for a week', 'Most of it won’t.'],
          tired: ['Stop and do nothing for one evening.', 'do nothing for one evening', 'It’s harder than it sounds, and worth it.'],
        },
      },
    },
    { // 8
      name: 'Strength',
      here: {
        upright: [
          { stage: 'going', say: 'Something is going okay, mostly because of a lot of patience.', brief: 'What’s on your mind is going okay, thanks to a lot of patience' },
          { stage: 'hard', say: 'Something is difficult, and it takes a lot of patience to stick with it.', brief: 'Something difficult has been on your mind lately' },
        ],
        reversed: [
          { stage: 'hard', say: 'Something has needed a lot of patience, and it’s running low.', brief: 'Something’s been taking a lot of patience lately' },
          { stage: 'hard', say: 'Something has gone wrong a few times, and that’s hard on anyone’s confidence.', brief: 'Something on your mind has gone wrong a few times now' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsaid', say: 'Everyone’s being so nice about it that nobody can tell it’s serious.', brief: 'nobody can tell how serious it is', not: 'going' },
          { kind: 'tired', say: 'It’s a lot of work for one person, and it’s starting to show.', brief: 'it’s a lot of work for one person' },
        ],
        reversed: [
          { kind: 'tired', say: 'By the end of the day, there isn’t much energy left for it.', brief: 'there isn’t much energy left for it by the end of the day' },
          { kind: 'perfect', say: 'Every part of it gets the same effort, even the parts that don’t matter much.', brief: 'even the parts that don’t matter much get a lot of effort' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say it calmly, and don’t rush the other person.', 'say it calmly', 'They may need a minute to take it in.'],
          waiting: ['Be patient with yourself, and do a bit of it anyway.', 'do a bit of it anyway', 'A bit done now is a bit less to do later.', 'Which bit could you do first?'],
          toomuch: ['Say no, nicely, to the next thing that comes up.', 'say no to the next thing that comes up', 'Most people will just ask somebody else.'],
          unsure: ['Stay calm, and ask about the part that isn’t clear.', 'ask about the part that isn’t clear', 'A calm question usually gets a better answer.', 'Who could explain it?'],
          holding: ['Change one part of it slowly, and keep the rest for now.', 'change one part of it slowly', 'One part is enough to start with.', 'Which part would you change first?'],
          perfect: ['Be as easy on it as you’d be on a friend’s work.', 'be as easy on it as you’d be on a friend’s work', 'You’d probably tell them it’s good.', 'What’s good about it?'],
          tired: ['Take the night off, and ask for help in the morning.', 'take tonight off', 'It’s easier to ask after some sleep.', 'Who would you ask in the morning?'],
        },
        reversed: {
          unsaid: ['Admit that it’s hard to talk about. People are usually nice about it.', 'admit that it’s hard to talk about', 'That’s often enough to get the rest out.'],
          waiting: ['Pick one easy part and do it today.', 'do one easy part today', 'Once one part’s done, the next is easier.', 'Which part looks easiest?'],
          toomuch: ['Do less of it this week, and don’t apologize.', 'do less of it this week', 'Hardly anyone will ask why.'],
          unsure: ['Get some sleep first, then look into it.', 'get some sleep before you look into it', 'It’s easier to think straight in the morning.'],
          holding: ['Try it a different way once, even if you like the old way better.', 'try it a different way once', 'If it doesn’t work, you can go straight back.', 'What would you do differently, just once?'],
          perfect: ['Leave it alone for a few days.', 'leave it alone for a few days', 'The small things won’t look so big after that.'],
          tired: ['Rest first. It’ll still be there after a nap.', 'rest first', 'It’ll probably go faster, too.'],
        },
      },
    },
    { // 9
      name: 'The Hermit',
      here: {
        upright: [
          { stage: 'stuck', say: 'Something is still at the thinking stage, and nothing’s been decided.', brief: 'What’s on your mind is still being thought over' },
          { stage: 'stuck', say: 'Something is on hold for now, and it’s not clear for how long.', brief: 'What’s on your mind is on hold for now' },
        ],
        reversed: [
          { stage: 'hard', say: 'Something is harder than it looks from the outside.', brief: 'Something’s been harder lately than it looks' },
          { stage: 'hard', say: 'Something hard is being handled alone, and it’s gotten a little lonely.', brief: 'Dealing with something hard has gotten a little lonely' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'Thinking about it has started to replace doing it.', brief: 'it’s getting more thinking than doing', not: 'going ending' },
          { kind: 'unsaid', say: 'There’s already a decision about it, and nobody else has been told.', brief: 'nobody else knows what’s been decided', not: 'stuck' },
        ],
        reversed: [
          { kind: 'tired', say: 'It’s all being done alone, and that’s more tiring than it needs to be.', brief: 'all of it is being done alone' },
          { kind: 'unsaid', say: 'It’s been quiet for so long that getting in touch about it feels awkward.', brief: 'it’s been a long time since anyone talked about it', not: 'new going' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Write down what you want to say first, then say it.', 'write it down before you say it', 'It’s fine to read it off the paper.', 'What’s the first sentence?'],
          waiting: ['Take one evening to think it over, then do the next part.', 'give the thinking just one evening', 'One evening is enough thinking for now.', 'Which evening is free?'],
          toomuch: ['Step back for a day and decide what can be cut.', 'take a day to see what can be cut', 'It’s easier to see what’s extra after a break.'],
          unsure: ['Look into it yourself, one question at a time.', 'look into it one question at a time', 'Start with the easiest one.', 'What’s the easiest question to answer?'],
          holding: ['Look at the old way again this weekend, then decide what to change.', 'look at the old way again this weekend', 'It’s easier to see what’s out of date after a break.'],
          perfect: ['Take a long walk before you look at it again.', 'take a long walk before you look at it again', 'The small things may look smaller when you’re back.'],
          tired: ['Take a night to yourself, and tell people so they don’t worry.', 'take a night to yourself', 'One night is a small thing to ask for.'],
        },
        reversed: {
          unsaid: ['Get in touch with one person. A short message is enough.', 'send one person a short message', 'The longer talk can come after they write back.', 'Who would you write to?'],
          waiting: ['Ask someone to do the next part with you.', 'ask someone to do the next part with you', 'It’s harder to put off when somebody’s coming over.', 'Who would you ask?'],
          toomuch: ['Ask someone to help you decide what to drop.', 'ask someone to help you decide what to drop', 'It’s easier for somebody else to see what isn’t needed.', 'Who would you ask?'],
          unsure: ['Tell a friend about it, and ask what they’d check.', 'ask a friend what they’d check', 'They’ll probably think of something you haven’t.', 'Which friend would you tell?'],
          holding: ['Talk to someone who does it differently.', 'talk to someone who does it differently', 'You could borrow one thing from them and leave the rest.', 'Who do you know who does it differently?'],
          perfect: ['Ask somebody else how it looks to them.', 'ask somebody else how it looks', 'They’ll see the whole thing, and not just the flaws.', 'Who would you ask?'],
          tired: ['Ask someone to take a bit of it off your hands.', 'ask someone to take a bit of it off your hands', 'Pick a part that’s easy to explain.', 'Which part would you hand over?'],
        },
      },
    },
    { // 10
      name: 'Wheel of Fortune',
      here: {
        upright: [
          { stage: 'going', say: 'Something is changing, and so far it’s changing for the better.', brief: 'What’s on your mind is changing for the better' },
          { stage: 'going', say: 'Something has good timing on its side, and a bit of luck too.', brief: 'What’s on your mind has good timing on its side' },
        ],
        reversed: [
          { stage: 'hard', say: 'Something has had a run of bad luck, and it’s been hard to keep going.', brief: 'Something’s been weighing on you lately, after a run of bad luck' },
          { stage: 'stuck', say: 'Something keeps going around in circles and ending up in the same place.', brief: 'What’s on your mind keeps ending up in the same place' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'It’s being left to luck, and the next part isn’t getting done.', brief: 'it’s mostly being left to luck', not: 'going' },
          { kind: 'waiting', say: 'It’s waiting for things to settle down first, and they may not.', brief: 'it’s waiting for things to settle down first' },
        ],
        reversed: [
          { kind: 'holding', say: 'Things have changed since it was planned, and the plan hasn’t.', brief: 'the plan for it is out of date', not: 'new ending' },
          { kind: 'unsure', say: 'There’s no news about it yet, and it’s hard not to guess.', brief: 'there’s no news about it yet' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Tell one person about it the next time you see them.', 'tell one person the next time you see them', 'It doesn’t need a special occasion.', 'When will you see them next?'],
          waiting: ['Take the next chance to move it along, even if the timing isn’t perfect.', 'take the next chance to move it along', 'The perfect time may never come, and an okay one is enough.'],
          toomuch: ['Skip one part of it this week.', 'skip one part of it this week', 'You can pick it up again next week.', 'Which part could you skip?'],
          unsure: ['Make a plan that works even if you never find out.', 'make a plan that works either way', 'Then it matters less if the answer takes a while.'],
          holding: ['Go along with the change for a month and see.', 'go along with the change for a month', 'A month is long enough to get used to it.'],
          perfect: ['Leave one part of it a bit plain.', 'leave one part of it a bit plain', 'Not every part has to be special.', 'Which part could be plain?'],
          tired: ['Say yes to the next person who offers to help.', 'say yes to the next offer of help', 'People like knowing exactly what to do.', 'What small job could you give them?'],
        },
        reversed: {
          unsaid: ['Wait for a calm day this week, then say it.', 'say it on a calm day this week', 'It’s easier for people to listen when nobody’s in a rush.', 'Which day looks the calmest?'],
          waiting: ['Do the one part that doesn’t depend on anyone else.', 'do the one part that’s only up to you', 'It’s a start, and the rest can come after.', 'Which part is only up to you?'],
          toomuch: ['Get one small part done, then stop for the day.', 'get one small part done', 'It’ll be nice to have one of them finished.', 'Which small part could be done today?'],
          unsure: ['Ask one person today, then leave it alone until tomorrow.', 'ask one person today', 'They’ll need some time to answer.'],
          holding: ['Change one small thing about it this week.', 'change one small thing about it this week', 'Next week you can change another, if it helped.', 'Which small thing would you start with?'],
          perfect: ['Call it good enough for this week.', 'call it good enough for this week', 'You can look at it again next week, if you still want to.'],
          tired: ['Keep this week simple. Do the dishes and get some sleep.', 'keep this week simple', 'A simple week is still a good week.'],
        },
      },
    },
    { // 11
      name: 'Justice',
      here: {
        upright: [
          { stage: 'shared', say: 'Something needs settling between people, and there’s a fair way to do it.', brief: 'There’s something on your mind to settle with somebody else' },
          { stage: 'ending', say: 'Something is close to being settled, and it looks like it’ll be fair.', brief: 'What’s been weighing on you is close to being settled' },
        ],
        reversed: [
          { stage: 'hard', say: 'Something isn’t fair, and it’s hard to just let it go.', brief: 'Something unfair has been weighing on you lately' },
          { stage: 'shared', say: 'There are two sides to something, and only one of them is being heard.', brief: 'Only one side of what’s on your mind is being heard' },
        ],
      },
      snag: {
        upright: [
          { kind: 'perfect', say: 'One small mistake in it is getting all the attention.', brief: 'one small mistake is getting all the attention' },
          { kind: 'perfect', say: 'The bar for it is set so high that nothing gets over it.', brief: 'the bar for it is set very high' },
        ],
        reversed: [
          { kind: 'unsure', say: 'Part of the story is missing, and it’s not clear which part.', brief: 'part of the story is missing' },
          { kind: 'unsaid', say: 'Nobody wants to be the first to bring up their part in it.', brief: 'nobody wants to be the first to bring it up' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Tell the other person how it looks from your side, then ask for theirs.', 'tell the other person how it looks from your side', 'It’s easier for them to be honest if you go first.', 'What would you want them to know?'],
          waiting: ['Write down the next three steps, then do one of them.', 'do one of the next three steps', 'With one done, the other two won’t look so big.', 'What are the three steps?'],
          toomuch: ['Work out how many hours each part takes, and cut the worst one.', 'cut the part that takes the most hours', 'The numbers make it easier to choose.', 'Which part takes the most hours?'],
          unsure: ['Get the facts in one place before deciding anything.', 'get the facts in one place', 'It’ll be easier to see what’s still missing.', 'What do you know for sure so far?'],
          holding: ['Write down what’s good about the old way and what isn’t.', 'write down what’s good about the old way and what isn’t', 'If the second list is longer, that’s a good reason to change it.', 'What does the old way still give you?'],
          perfect: ['Write down what it really needs, and do only that.', 'do only what it really needs', 'The list is probably short.', 'What does it really need?'],
          tired: ['Share the work out fairly.', 'share the work out fairly', 'Start by telling people how much there is.', 'Who needs to know how much there is?'],
        },
        reversed: {
          unsaid: ['Say your side of it, and leave room for theirs.', 'leave room for their side when you say yours', 'There may be something you haven’t heard yet.', 'What would you like to ask them?'],
          waiting: ['It may never feel completely certain. Do the next part anyway.', 'do the next part before it feels certain', 'You’ll know more after doing it than before.'],
          toomuch: ['Say no to the next thing somebody asks for.', 'say no to the next thing somebody asks for', 'You can say yes to the one after that.'],
          unsure: ['Ask somebody else how they see it.', 'ask somebody else how they see it', 'It may explain the part that doesn’t make sense.', 'Which part doesn’t make sense?'],
          holding: ['Write down what didn’t work about the old way, and do one of those differently.', 'do one thing differently from last time', 'One change is plenty to start with.', 'What would you change first?'],
          perfect: ['Forgive one mistake in it and move on.', 'forgive one mistake in it', 'It’s one mistake, and there’s a lot that’s fine.', 'Which mistake would you let go?'],
          tired: ['Hand back one job that isn’t really yours.', 'hand back one job that isn’t really yours', 'That’s one less thing to carry around all week.', 'Which job isn’t really yours?'],
        },
      },
    },
    { // 12
      name: 'The Hanged Man',
      here: {
        upright: [
          { stage: 'stuck', say: 'Something is on pause, and it isn’t going to move by itself.', brief: 'What’s on your mind isn’t going to move by itself' },
          { stage: 'stuck', say: 'Something is caught up behind something else, so it’s been sitting still.', brief: 'What’s on your mind is stuck behind something else' },
        ],
        reversed: [
          { stage: 'stuck', say: 'Something has been on hold for longer than anyone planned.', brief: 'What’s on your mind has been on hold for a long time' },
          { stage: 'hard', say: 'Something takes more than it gives back, and it’s been like that for a while.', brief: 'Something’s been taking more than it gives back lately' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsaid', say: 'Staying quiet about it is being taken for a yes.', brief: 'staying quiet about it is being taken for a yes' },
          { kind: 'waiting', say: 'The next step is waiting on somebody else, and nobody’s said how long it’ll take.', brief: 'the next step is waiting on somebody else', not: 'going' },
        ],
        reversed: [
          { kind: 'waiting', say: 'It’s waiting for a sign, and there may not be one.', brief: 'it’s waiting for a sign', not: 'going' },
          { kind: 'tired', say: 'It takes up a lot of time, and there isn’t much left over for rest.', brief: 'it doesn’t leave much time for rest' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Think about how it looks to the other person, then tell them how it looks to you.', 'think about their side before you tell yours', 'You may agree on more than you’d expect.', 'What do you think they’d say about it?'],
          waiting: ['Pick a day this week and start on it that day.', 'pick a day this week to start', 'Once there’s a day for it, it’s easier to begin.', 'Which day?'],
          toomuch: ['Move one part to next week, and tell people today.', 'move one part to next week', 'Most people don’t mind if they hear about it early.', 'Which part could move?'],
          unsure: ['Ask somebody who isn’t involved to take a look at it.', 'get somebody who isn’t involved to look at it', 'It’s easier to be fair about it from the outside.', 'Who isn’t involved and wouldn’t mind looking?'],
          holding: ['Do it in a different order, just to see.', 'do it in a different order', 'You might find a step you don’t need.'],
          perfect: ['Show it to one person you trust, exactly as it is.', 'show it to one person as it is', 'Ask what they like before you ask what’s wrong.', 'Who would you show it to?'],
          tired: ['Take a real day off.', 'take a real day off', 'A day where nobody can ask for anything is best.', 'Which day could you take?'],
        },
        reversed: {
          unsaid: ['Stop hinting. Say it directly.', 'say it directly', 'Hints are easy to miss.', 'What’s the direct way to say it?'],
          waiting: ['Do something small about it by Friday.', 'do something small about it by Friday', 'It can be very small, as long as it’s this week.', 'What could be done by Friday?'],
          toomuch: ['Drop one part that doesn’t seem worth the time.', 'drop one part that doesn’t seem worth the time', 'That time can go to a part that does.', 'Which part would that be?'],
          unsure: ['Ask for a straight answer.', 'ask for a straight answer', 'Even “I don’t know” would tell you something.'],
          holding: ['Do one part of it a new way, and leave the rest alone.', 'do one part of it a new way', 'That way it isn’t a big risk.', 'Which part would you try it on?'],
          perfect: ['Pick one small detail that doesn’t matter much, and let it go.', 'let one small detail go', 'Most people won’t notice, and the rest won’t mind.', 'Which detail could go?'],
          tired: ['Skip one job this week and rest in that time.', 'skip one job this week', 'Pick one that nobody’s waiting on.', 'Which job could you skip?'],
        },
      },
    },
    { // 13
      name: 'Death',
      here: {
        upright: [
          { stage: 'ending', say: 'Something is coming to an end, with a bit of tidying up left to do.', brief: 'What’s been on your mind is coming to an end' },
          { stage: 'ending', say: 'It’s the last stretch of something, with only a little way to go.', brief: 'What’s been on your mind is on its last stretch' },
        ],
        reversed: [
          { stage: 'ending', say: 'Something should be over by now, and it’s still dragging on.', brief: 'What’s been on your mind should be over by now' },
          { stage: 'ending', say: 'Something is nearly over, and the end is taking longer than anyone expected.', brief: 'What’s been on your mind is taking a while to end' },
        ],
      },
      snag: {
        upright: [
          { kind: 'holding', say: 'The old way of doing it has stopped working, and it’s still being used.', brief: 'the old way of doing it has stopped working', not: 'new going ending' },
          { kind: 'unsaid', say: 'Everyone acts fine about it, so the one thing that’s wrong never comes up.', brief: 'the one thing that’s wrong with it never comes up' },
        ],
        reversed: [
          { kind: 'holding', say: 'It’s hard to give up the old way of doing it, even when it isn’t helping.', brief: 'the old way of doing it is hard to give up', not: 'new' },
          { kind: 'holding', say: 'It’s easy to do it the old way, just because it’s familiar.', brief: 'the old way of doing it is the familiar one', not: 'ending' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say it once, clearly, and leave it there.', 'say it once, clearly', 'You don’t have to keep explaining it.', 'What’s the clearest way to put it?'],
          waiting: ['Skip one other thing this week, and use the time to do some of it.', 'skip one other thing to make time for it', 'An hour would probably be enough to get going.', 'What could you skip?'],
          toomuch: ['Drop one part of it completely this week.', 'drop one part of it completely', 'It may feel strange for a day, and then it’s just gone.', 'Which part would you drop?'],
          unsure: ['Put the guesses aside and go through the facts again.', 'go through the facts again', 'Some of what’s worrying may only be a guess.', 'Which parts are facts, and which are guesses?'],
          holding: ['Pick the new way each time this week.', 'pick the new way each time this week', 'It’ll feel odd for a few days, and then less odd.'],
          perfect: ['Say “that’s enough,” and stop there.', 'stop at “that’s enough”', 'It’s fine if it takes a day or two to stop wanting to fix it.'],
          tired: ['Give one job away for good.', 'give one job away for good', 'Somebody else might even like doing it.', 'Which job would you give away?'],
        },
        reversed: {
          unsaid: ['Say the hard part first. The rest is easier.', 'say the hard part first', 'Once that part’s out, it’s just a conversation.', 'Which part is the hard one?'],
          waiting: ['Do the next part of it with what’s already here.', 'do the next part with what’s already here', 'The rest can be added later.', 'Which part could you do now?'],
          toomuch: ['Drop the smallest part first.', 'drop the smallest part first', 'It’s good practice for the bigger ones.', 'Which part is the smallest?'],
          unsure: ['Pick the part that makes the least sense, and ask about that.', 'ask about the part that makes the least sense', 'The rest might fall into place after it.', 'Who could explain that part?'],
          holding: ['Let go of one small piece of the old way.', 'let go of one small piece of the old way', 'Start with a piece you wouldn’t miss.', 'Which piece would be easiest to let go of?'],
          perfect: ['Do a plain version of the next part, and leave it at that.', 'do a plain version of the next part', 'Plain and finished is a good result.', 'What would the plain version look like?'],
          tired: ['Let one job wait until next week.', 'let one job wait until next week', 'Pick the one nobody will ask about.', 'Which job could wait?'],
        },
      },
    },
    { // 14
      name: 'Temperance',
      here: {
        upright: [
          { stage: 'going', say: 'Something is going at a good, steady pace, and that seems to suit it.', brief: 'What’s on your mind is going at a good pace' },
          { stage: 'going', say: 'Something is coming along slowly, and slowly is working.', brief: 'What’s on your mind is coming along, if slowly' },
        ],
        reversed: [
          { stage: 'hard', say: 'Something is out of balance, and other things are getting squeezed out.', brief: 'Something’s been taking up too much room lately' },
          { stage: 'hard', say: 'Something needs a lot of hours, and there aren’t enough of them.', brief: 'Something on your mind needs more hours than there are' },
        ],
      },
      snag: {
        upright: [
          { kind: 'toomuch', say: 'There are a few things about it to fix, and they all came up at once.', brief: 'there are a few things to fix at once', not: 'going ending' },
          { kind: 'unsaid', say: 'Everybody’s trying to keep the peace, so nobody’s saying what they really want.', brief: 'nobody’s saying what they really want' },
        ],
        reversed: [
          { kind: 'toomuch', say: 'All of it feels urgent, so it’s hard to know what to do first.', brief: 'it’s hard to know which part to do first', not: 'going ending' },
          { kind: 'toomuch', say: 'Too much of it lands on the same day.', brief: 'too much of it lands on the same day' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Pick a quiet moment and just say it.', 'say it at a quiet moment', 'There won’t be a perfect moment, so a quiet one will do.'],
          waiting: ['Do a little today and a little tomorrow.', 'do a little of it today', 'By the weekend there’ll be something to show for it.'],
          toomuch: ['Do half of it today and leave the other half for later in the week.', 'do only half of it today', 'Half is plenty for one day.', 'Which half would you do first?'],
          unsure: ['Ask two people, and look for the part where they agree.', 'see where two people agree', 'That’s probably the part you can trust.', 'Which two people would you ask?'],
          holding: ['Keep some of the old steps and swap out the others.', 'keep only some of the old steps', 'The good parts are worth keeping.', 'Which steps are worth keeping?'],
          perfect: ['Aim for good enough. It doesn’t have to be the best.', 'aim for good enough', 'Good enough is still pretty good.'],
          tired: ['Trade an hour of it for an hour of rest.', 'trade an hour of it for an hour of rest', 'You’ll get some of that hour back in energy.', 'Which hour would you trade?'],
        },
        reversed: {
          unsaid: ['Mention it in a sentence or two.', 'mention it in a sentence or two', 'If there’s more to say, there’ll be another day for it.'],
          waiting: ['Do the smallest possible version of it.', 'do the smallest possible version of it', 'It can get bigger later, if it’s worth it.', 'What would the smallest version look like?'],
          toomuch: ['Decide where it ends, and stop there.', 'decide where it ends', 'Anything else can go in the next round.', 'Where would you like it to end?'],
          unsure: ['Stop reading about it and ask a real person.', 'ask a real person', 'They can answer the question you really have.', 'Who would that be?'],
          holding: ['Try the new way on something small first.', 'try the new way on something small', 'If it goes wrong, it won’t matter much.', 'What’s small enough to try it on?'],
          perfect: ['Leave the small details for later and see if anyone minds.', 'leave the small details for later', 'If nobody does, that’s your answer.'],
          tired: ['Do half of what was planned today, and ask for help with the rest.', 'do just half of it today', 'Half is plenty on a day like this.', 'Who could help with the rest?'],
        },
      },
    },
    { // 15
      name: 'The Devil',
      here: {
        upright: [
          { stage: 'stuck', say: 'Something keeps going the same way every week, and it’s hard to change.', brief: 'What’s on your mind goes the same way every week' },
          { stage: 'hard', say: 'Something is hard to walk away from, even on the days when it’s no fun.', brief: 'Something’s been hard to walk away from lately' },
        ],
        reversed: [
          { stage: 'ending', say: 'Something was hard to walk away from for a while, and now it’s nearly over.', brief: 'Something that was hard to walk away from is nearly over' },
          { stage: 'ending', say: 'The worst of something is over, and the rest should be easier.', brief: 'The worst of what’s been weighing on you is over' },
        ],
      },
      snag: {
        upright: [
          { kind: 'holding', say: 'It’s done out of habit now, and nobody’s asked why in a while.', brief: 'a lot of it is just habit now', not: 'new' },
          { kind: 'toomuch', say: 'Small extras keep getting added to it, and they add up.', brief: 'the small extras keep adding up' },
        ],
        reversed: [
          { kind: 'holding', say: 'It’s easy to slip back into the old way of doing it.', brief: 'it’s easy to slip back into the old way' },
          { kind: 'unsaid', say: 'Everyone’s been told it’s fine, so it’s hard to say when it isn’t.', brief: 'it’s hard to say when it isn’t fine' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say the thing nobody wants to say.', 'say the thing nobody wants to say', 'Somebody else is probably thinking it too.', 'Who else might be thinking it?'],
          waiting: ['Do it tonight, then do something fun.', 'do it tonight, before the fun part', 'The fun part will be better with this done.', 'What’s the fun thing for after?'],
          toomuch: ['Find one part that’s easy to say no to, and say no to it.', 'say no to the part that’s easiest to turn down', 'The next no will be easier.', 'What would be easiest to say no to?'],
          unsure: ['Check where the story came from before you believe it.', 'check where the story came from', 'It may have changed a bit on the way to you.', 'Who did you hear it from first?'],
          holding: ['Go one day without the old way and see how that feels.', 'go one day without the old way', 'It might be a relief. If it isn’t, the old way is still there.'],
          perfect: ['Add up the hours going into the small fixes.', 'add up the hours going into the small fixes', 'Then decide if they’re worth it.', 'Which one takes the most time?'],
          tired: ['Hand off the part that wears you out the most.', 'hand off the part that wears you out the most', 'The rest will feel lighter without it.', 'Who might not mind doing it?'],
        },
        reversed: {
          unsaid: ['Tell one person what you really think about it.', 'tell one person what you really think', 'It gets easier to say the second time.', 'Who would you tell first?'],
          waiting: ['Get one small thing out of the way tonight.', 'get one small thing out of the way tonight', 'Tomorrow should be easier without it.', 'Which small thing keeps coming up?'],
          toomuch: ['Finish this week with one part fewer than you started with.', 'finish the week with one part fewer', 'It doesn’t matter much which one.'],
          unsure: ['Don’t believe the scary version until you’ve checked it.', 'check the scary version before you believe it', 'It’s usually the one with the fewest facts in it.'],
          holding: ['Make the old way a little harder to do.', 'make the old way a little harder to do', 'If the old way takes more effort, the new one gets used more.', 'What would make the old way more of a hassle?'],
          perfect: ['Take one evening off from fixing it.', 'take one evening off from fixing it', 'It’ll still be there tomorrow, and nobody else will notice the difference.'],
          tired: ['Swap one late night for an early one.', 'swap one late night for an early one', 'One good night’s sleep makes a real difference.'],
        },
      },
    },
    { // 16
      name: 'The Tower',
      here: {
        upright: [
          { stage: 'hard', say: 'Something went wrong all of a sudden, and there’s a lot to sort out.', brief: 'Something that went wrong has been weighing on you lately' },
          { stage: 'hard', say: 'Something was planned one way, and that plan isn’t working anymore.', brief: 'The plan for what’s on your mind isn’t working anymore' },
        ],
        reversed: [
          { stage: 'hard', say: 'Something is a bit shaky at the moment, and it could still be steadied.', brief: 'Something’s been a bit shaky lately' },
          { stage: 'hard', say: 'Something has a problem in it, and it’s still early enough to fix.', brief: 'There’s a problem on your mind that can still be fixed' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsure', say: 'It could go a few different ways from here, and it’s hard to tell which.', brief: 'there are a few different ways it could go' },
          { kind: 'perfect', say: 'One thing went wrong with it, and now every part gets checked too much.', brief: 'every part of it gets checked too much', not: 'new' },
        ],
        reversed: [
          { kind: 'unsaid', say: 'Everybody’s noticed the problem with it, and nobody’s mentioned it.', brief: 'nobody’s mentioned the problem with it' },
          { kind: 'tired', say: 'Keeping it from falling apart takes a lot of energy.', brief: 'it takes a lot of energy to keep it together', not: 'new going' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Get it out in the open, even if it comes out messy.', 'get it out in the open', 'It can be tidied up once people know.'],
          waiting: ['Pick a day for it now, before somebody else picks one.', 'pick a day to do it', 'It’s nicer to choose the day yourself.', 'Which day would you choose?'],
          toomuch: ['Take one thing off the list, even if you’ve started it.', 'take one thing off the list', 'The rest will be easier with one less.', 'What’s coming off the list?'],
          unsure: ['Go straight to the question you’d rather not ask.', 'ask the question you’d rather not ask', 'It’s probably the one that matters.', 'Who could answer it?'],
          holding: ['Stop doing it the old way this week, even if there’s no new way yet.', 'stop doing it the old way this week', 'You can take a few days to pick a new one.'],
          perfect: ['Leave one small mistake in, and see if anybody minds.', 'leave one small mistake in', 'Most small mistakes don’t lead to anything.', 'Which mistake would that be?'],
          tired: ['Put it all down for tonight, and deal with it tomorrow.', 'put it all down for tonight', 'Nothing about it will change overnight.'],
        },
        reversed: {
          unsaid: ['Bring it up now, while it’s still small.', 'bring it up while it’s still small', 'Small things are easier to sort out.', 'What would you say if you brought it up today?'],
          waiting: ['Start with the part you already have everything for.', 'start with the part you already have everything for', 'You can get the rest when you need it.', 'Which part is ready to go?'],
          toomuch: ['Take one thing off the list before anything new goes on it.', 'take one thing off before anything new goes on', 'That way the list stops growing.', 'What could come off the list first?'],
          unsure: ['Get someone to look at it with you.', 'get someone to look at it with you', 'Two people usually notice more than one.', 'Who would you look at it with?'],
          holding: ['Change one thing now, while it’s still easy to change.', 'change one thing while it’s still easy', 'Later there’ll be more to undo.', 'What gets harder to change if you leave it?'],
          perfect: ['Fix the one thing that matters and ignore the rest.', 'fix the one thing that matters', 'The rest probably isn’t worth the time.', 'What’s the one thing to fix?'],
          tired: ['Ask for help before you really need it.', 'ask for help before you really need it', 'It’s easier for people to help when there’s still time.', 'Who could you ask?'],
        },
      },
    },
    { // 17
      name: 'The Star',
      here: {
        upright: [
          { stage: 'going', say: 'Something is getting better, after a harder stretch.', brief: 'What’s on your mind is getting better' },
          { stage: 'going', say: 'Something is starting to work, and there’s good reason to be hopeful.', brief: 'What’s on your mind is starting to work' },
        ],
        reversed: [
          { stage: 'hard', say: 'It’s hard to feel hopeful about something at the moment.', brief: 'Something on your mind has been hard to feel hopeful about' },
          { stage: 'stuck', say: 'Something was exciting at first, and now it’s just sitting there.', brief: 'What’s on your mind isn’t as exciting as it was' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'There’s plenty of hoping about it, and nobody’s picked a next step.', brief: 'there’s been more hoping than doing', not: 'going' },
          { kind: 'holding', say: 'The old way of doing it feels safer, so it keeps coming back.', brief: 'the old way of doing it feels safer', not: 'new ending' },
        ],
        reversed: [
          { kind: 'tired', say: 'Everybody’s tired, so even the easy parts of it take longer.', brief: 'everybody’s tired' },
          { kind: 'tired', say: 'It comes to mind all day long, so there’s no real rest from it.', brief: 'there’s no real rest from it' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Bring it up, and say what you’d like to happen next.', 'say what you’d like to happen next', 'Then people know what to do about it.', 'What would you like to happen next?'],
          waiting: ['Write down what you want from it, then do one thing toward it.', 'write down what you want from it', 'It helps to remember why it’s worth doing.', 'What do you want from it?'],
          toomuch: ['Keep the part you’re looking forward to, and cut one you aren’t.', 'keep the part you’re looking forward to', 'It’s allowed to be that simple.', 'Which part are you looking forward to?'],
          unsure: ['Ask one question today, and try not to worry until you hear back.', 'ask one question today', 'That’s all that can be done about it today.'],
          holding: ['Make a new plan for next month, and put something you like in it.', 'make a new plan with something you like in it', 'It’s nice to have a plan you’re looking forward to.', 'What would you put in it?'],
          perfect: ['Make a list of the parts that are fine already.', 'make a list of the parts that are already fine', 'It’s probably most of them.', 'Which parts are already fine?'],
          tired: ['Take tonight off, and ask somebody to do one part of it.', 'take tonight off', 'One part less makes the rest easier.', 'Which part would you hand over?'],
        },
        reversed: {
          unsaid: ['Start with one small, honest sentence.', 'start with one small, honest sentence', 'That’s enough to begin, and the rest can follow.', 'What would that sentence be?'],
          waiting: ['Think of one time something like this worked, and do what you did then.', 'do what worked the last time', 'Then you don’t have to start from nothing.', 'What did you do that time?'],
          toomuch: ['Do one small part well and leave the rest.', 'do one small part well', 'The rest can wait a few days.', 'Which small part would you pick?'],
          unsure: ['Find one thing that’s definitely true, and write it down.', 'write down one thing that’s definitely true', 'It gives you something to start from.', 'What do you know for sure?'],
          holding: ['Keep one good thing from before, and change the rest a little at a time.', 'keep one good thing from before', 'That way it’ll still feel familiar.', 'Which good thing would you keep?'],
          perfect: ['Leave it as it is tonight.', 'leave it as it is tonight', 'If it still bothers you tomorrow, fix one thing.'],
          tired: ['Take ten quiet minutes today.', 'take ten quiet minutes today', 'It isn’t much, but it’s a start.'],
        },
      },
    },
    { // 18
      name: 'The Moon',
      here: {
        upright: [
          { stage: 'stuck', say: 'Something is hard to see clearly, so it’s hard to know where to go with it.', brief: 'What’s on your mind is hard to see clearly' },
          { stage: 'stuck', say: 'Something is half facts and half guesses, and it’s stuck in between.', brief: 'What’s on your mind is still half guesswork' },
        ],
        reversed: [
          { stage: 'going', say: 'Something is clearer than it was, and it’s going the right way.', brief: 'What’s on your mind is clearer than it was' },
          { stage: 'ending', say: 'The confusing part of something is over, and the rest looks simpler.', brief: 'The confusing part of what’s been on your mind is over' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsure', say: 'There are gaps in the story, and worry is filling them in.', brief: 'worry is filling in the gaps' },
          { kind: 'unsure', say: 'It’s easy to imagine the worst about it without the facts.', brief: 'it’s easy to imagine the worst' },
        ],
        reversed: [
          { kind: 'unsure', say: 'The facts about it and the guesses are getting mixed up.', brief: 'the facts and the guesses are getting mixed up' },
          { kind: 'unsure', say: 'There are only guesses about it so far, and no real answer.', brief: 'there’s no real answer about it yet' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say it plainly. Hints don’t work on most people.', 'say it plainly', 'If it’s clear, nobody has to work out what you meant.', 'What’s the plainest way to say it?'],
          waiting: ['Do the next part, even if the rest isn’t clear.', 'do just the next part', 'You only need to see one step ahead.', 'What’s the next step?'],
          toomuch: ['Sleep on it before you agree to anything else.', 'sleep on it before you agree to anything else', 'Some of it won’t sound as good in the morning.'],
          unsure: ['Don’t decide tonight. Look into it in the morning.', 'look into it in the morning', 'Most things are easier to check in the daytime.'],
          holding: ['Try it a new way once, even if you’re not sure how it’ll go.', 'try it a new way once', 'You’ll know more after one try.'],
          perfect: ['Sleep on it before you fix anything else.', 'sleep on it before you fix anything else', 'It may look fine in the morning.'],
          tired: ['Go to bed early. It’ll look different tomorrow.', 'go to bed early', 'And if it doesn’t, you’ll at least have slept.'],
        },
        reversed: {
          unsaid: ['Say it out loud to yourself first, then to the person who needs to hear it.', 'practice it out loud', 'It sounds less scary the second time.'],
          waiting: ['Pick the part that scares you least, and do that.', 'do the part that scares you least', 'The scarier parts can wait until you’ve warmed up.', 'Which part scares you least?'],
          toomuch: ['Check what really has to be done this week. The list is probably shorter.', 'check what really has to be done this week', 'A lot of it only feels urgent.', 'What happens if the rest is late?'],
          unsure: ['Ask about it. The answer’s probably better than what you’re picturing.', 'ask about it instead of picturing the answer', 'And if it isn’t, at least you’ll know.'],
          holding: ['Ask someone if there’s still a reason to do it this way.', 'ask if there’s still a reason to do it this way', 'If nobody can think of one, that’s your answer.', 'Who would you ask first?'],
          perfect: ['Ask someone else which parts they’d change.', 'ask someone which parts they’d change', 'It’s probably fewer than you’d think.'],
          tired: ['Tell someone you’re worn out, and let them help.', 'tell someone you’re worn out', 'They may not know unless you say so.', 'Who would you tell?'],
        },
      },
    },
    { // 19
      name: 'The Sun',
      here: {
        upright: [
          { stage: 'going', say: 'Something is going well, and people have noticed.', brief: 'What’s on your mind is going well' },
          { stage: 'going', say: 'Something is going nicely, and there’s a lot in it to enjoy.', brief: 'There’s a lot to enjoy in what’s on your mind' },
        ],
        reversed: [
          { stage: 'going', say: 'Something is going better than it feels at the moment.', brief: 'What’s on your mind is going better than it feels' },
          { stage: 'going', say: 'Something is going fine, and it’s just a little flat right now.', brief: 'What’s on your mind is going fine, if a little flat' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsaid', say: 'There’s one small thing wrong with it, and nobody wants to be the one to say so.', brief: 'nobody wants to mention the one small thing that’s wrong' },
          { kind: 'toomuch', say: 'There’s so much going on around it that the details are getting missed.', brief: 'the details of it are getting missed' },
        ],
        reversed: [
          { kind: 'unsure', say: 'It’s been a while since anyone checked how it’s really going.', brief: 'nobody’s checked lately how it’s really going', not: 'new' },
          { kind: 'unsaid', say: 'It’s hard to find a good time to bring it up.', brief: 'there never seems to be a good time to bring it up' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say hello first, then say what’s on your mind.', 'start with a friendly hello', 'A friendly start makes the rest easier.'],
          waiting: ['Start with the part that’s fun.', 'start with the fun part', 'There’s no rule that the boring part goes first.', 'Which part is the fun one?'],
          toomuch: ['Keep the part you enjoy and drop one you don’t.', 'keep the part you enjoy', 'It’s easier to keep going with less to do.', 'Which part would you gladly drop?'],
          unsure: ['Ask a direct question, and write down the answer.', 'ask a direct question', 'Then you don’t have to go back over it later.', 'What would you ask?'],
          holding: ['Do it a new way, one you’ve always wanted to try.', 'try the new way you’ve always wanted to', 'Now’s as good a time as any.', 'What have you always wanted to try?'],
          perfect: ['Go and have some fun, and leave it alone for the day.', 'leave it alone for the day', 'It doesn’t need you every day.'],
          tired: ['Spend an afternoon outside, and leave all of it at home.', 'spend an afternoon outside', 'You’ll come back to it in a better mood.', 'Where would you go?'],
        },
        reversed: {
          unsaid: ['Start with something nice, then get to the point.', 'start with something nice', 'Just don’t get stuck on the nice part.', 'What’s something nice you could start with?'],
          waiting: ['Try one small part of it, just for fun.', 'try one small part of it, just for fun', 'It doesn’t have to go well the first time.'],
          toomuch: ['Pick one part for today, and take a proper lunch.', 'pick one part for today', 'The rest can wait until after a break.'],
          unsure: ['Find one thing you can check today, and check it.', 'check one thing today', 'It’ll give you a bit less to wonder about.', 'What could you check today?'],
          holding: ['Do one part of it differently, just for fun.', 'do one part of it differently for fun', 'If that part goes better, change another one.', 'Which part would be fun to change?'],
          perfect: ['Check it once more, then leave it.', 'check it just once more', 'One check catches most of it.'],
          tired: ['Do one thing today only because you like it.', 'do one thing today just because you like it', 'It can be tiny, like a good snack.', 'What’s something small you like doing?'],
        },
      },
    },
    { // 20
      name: 'Judgement',
      here: {
        upright: [
          { stage: 'ending', say: 'Something is nearly finished, and it’s a good point to look at how it went.', brief: 'What’s been on your mind is nearly finished' },
          { stage: 'new', say: 'Something is getting a second chance, so it’s starting over.', brief: 'What’s on your mind is getting a second chance' },
        ],
        reversed: [
          { stage: 'hard', say: 'Something from a while ago was never sorted out, and it’s making things harder.', brief: 'Something from a while ago has been weighing on you lately' },
          { stage: 'stuck', say: 'Something old keeps coming back, even after it seemed finished.', brief: 'Something old keeps coming back up' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'It keeps getting left until tomorrow, and then tomorrow comes.', brief: 'it keeps getting left until tomorrow', not: 'going' },
          { kind: 'holding', say: 'The plan is to do it the same way as last time, and last time wasn’t great.', brief: 'the plan for it is the same as last time', not: 'new ending' },
        ],
        reversed: [
          { kind: 'tired', say: 'It’s gotten to the point where resting feels like slacking off.', brief: 'resting feels like slacking off' },
          { kind: 'waiting', say: 'It feels like there’s plenty of time for it, so it keeps slipping.', brief: 'it keeps slipping, because there seems to be plenty of time', not: 'going' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Call the person who most needs to know.', 'call the person who most needs to know', 'A call is quicker than working out the perfect message.', 'When are they usually free?'],
          waiting: ['Do one part of it today, even a short one.', 'do one short part of it today', 'Tomorrow it’ll be something you’re already doing.'],
          toomuch: ['Think ahead to next month, and do the part that’ll still matter then.', 'do the part that’ll still matter next month', 'A lot of the rest will have sorted itself out.', 'What will still matter next month?'],
          unsure: ['Make the call that would settle it.', 'make the call that would settle it', 'It may only take a few minutes.', 'Who would you call?'],
          holding: ['Pick a new way, and don’t be hard on yourself about the old one.', 'pick a new way', 'It probably made sense at the time.', 'What would you do differently this time?'],
          perfect: ['Hand it over as it is.', 'hand it over as it is', 'Once somebody else has it, it’s easier to stop.', 'Who gets it next?'],
          tired: ['Take a break from it, and don’t feel guilty about it.', 'take a break from it', 'It’ll be easier to come back to after some rest.'],
        },
        reversed: {
          unsaid: ['Say the awkward part first, and don’t apologize for it.', 'say the awkward part first', 'After that, there’s nothing left to dread.'],
          waiting: ['Do the next part before you think about it again.', 'do the next part without more thinking', 'There’s been enough thinking for now.'],
          toomuch: ['Move one thing to next week, and don’t add anything new.', 'move one thing to next week', 'Most things can wait a few days.', 'What could move to next week?'],
          unsure: ['Ask whoever’s in charge of it, even if you’ve asked before.', 'ask whoever’s in charge of it', 'They may know more by now.'],
          holding: ['Pick the part that bothers you most, and do it another way.', 'change the part that bothers you most', 'The rest can stay the same for now.', 'Which part bothers you most?'],
          perfect: ['Stop checking how good it is, and let it be finished.', 'let it be finished', 'Nobody else is keeping score.'],
          tired: ['Go easy on yourself today. It’s fine if not much gets done.', 'go easy on yourself today', 'You might have more energy for it tomorrow.'],
        },
      },
    },
    { // 21
      name: 'The World',
      here: {
        upright: [
          { stage: 'ending', say: 'Something is finished, or so close that it nearly counts.', brief: 'What’s been on your mind is as good as finished' },
          { stage: 'ending', say: 'Something has come a long way, and it’s nearly done.', brief: 'What’s been on your mind has come a long way' },
        ],
        reversed: [
          { stage: 'ending', say: 'Something is almost done, except for one last piece.', brief: 'What’s been on your mind is almost done' },
          { stage: 'stuck', say: 'Something got to ninety percent done, and it’s staying at ninety.', brief: 'What’s on your mind is ninety percent done' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsure', say: 'It isn’t clear what comes after it, and nobody’s asked.', brief: 'nobody knows what comes after it' },
          { kind: 'toomuch', say: 'People keep asking for a bit more of it, and nobody’s said no.', brief: 'people keep asking for more of it', not: 'stuck' },
        ],
        reversed: [
          { kind: 'perfect', say: 'It keeps getting touched up, so it never gets shown to anyone.', brief: 'nobody’s been shown it yet' },
          { kind: 'toomuch', say: 'There’s always one more part to add, so it keeps getting bigger.', brief: 'it keeps getting bigger', not: 'going ending' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Tell the person it affects most.', 'tell the person it affects most', 'They’d want to hear it from you.', 'How do you think they’ll take it?'],
          waiting: ['Decide what finished looks like, then do the next piece.', 'decide what finished looks like', 'It’s easier to keep going when you know where it stops.', 'What does finished look like?'],
          toomuch: ['Finish one part completely before starting another.', 'finish one part before starting another', 'It’s nice to be able to cross something off.', 'Which part would you finish first?'],
          unsure: ['Write down everything that’s known so far. See what’s missing.', 'write down what’s known so far', 'There may only be one or two gaps.', 'What’s still missing?'],
          holding: ['Finish up with the old way, and tell people you’re changing it.', 'tell people you’re changing the old way', 'They’ll help you stick to it.', 'Who would you tell?'],
          perfect: ['Decide what “done” means, and stop when it gets there.', 'decide what “done” means', 'Otherwise there’s always one more thing.', 'How close is it already?'],
          tired: ['Count what’s done so far, and rest before the next part.', 'rest before the next part', 'It’s probably more than it feels like.', 'What’s done already?'],
        },
        reversed: {
          unsaid: ['Say the one thing that’s been left out.', 'say the one thing that’s been left out', 'It’s probably the part people need most.', 'Who needs to hear it most?'],
          waiting: ['Do the smallest part that’s left.', 'do the smallest part that’s left', 'It won’t take long, and it’ll be done.', 'What’s the smallest part left?'],
          toomuch: ['Stop adding to it. Finish what’s there.', 'finish what’s already there', 'What’s there is probably enough.'],
          unsure: ['Pick the one question that bothers you most, and ask it.', 'ask the question that bothers you most', 'The smaller ones can wait.', 'Which question bothers you most?'],
          holding: ['Change one part of the old way now, and another next week.', 'change one part of the old way now', 'A slow change is easier to keep.', 'Which part goes first?'],
          perfect: ['Call this version the last one.', 'call this version the last one', 'If something’s really wrong, somebody will say so.'],
          tired: ['Stop for today, and ask someone to help tomorrow.', 'stop for today', 'It’s fine to leave it half done overnight.'],
        },
      },
    },
  ],
  // Something kind about that trouble, once the first two cards are joined. The `hard` ones are only for things that are hard.
  comfort: {
    unsaid: {
      any: [
        'It’s okay if you don’t know quite how to say it.',
        'Once it’s been said, the rest is usually easier.',
        'It’s okay if it isn’t all worked out first.',
        'Somebody may be relieved to talk about it.',
      ],
      hard: [
        'It’s okay to say it’s been hard.',
        'It might feel lighter once somebody knows.',
      ],
    },
    waiting: {
      any: [
        'It’s okay to start before everything’s in place.',
        'It doesn’t have to feel ready before you start.',
        'It’s okay to start with something small.',
        'There may be a part of it that doesn’t have to wait.',
      ],
      hard: [
        'Most people would put it off too.',
      ],
    },
    toomuch: {
      any: [
        'It doesn’t all have to happen this week.',
        'It’s okay to do less of it for now.',
        'Nobody could get to all of it at once.',
        'Some of it can probably wait.',
      ],
      hard: [
        'It’s okay to say it’s a lot.',
      ],
    },
    unsure: {
      any: [
        'It’s okay not to know yet.',
        'One answer might clear up most of it.',
        'It makes sense to want to know more.',
        'It may turn out better than it looks from here.',
      ],
      hard: [
        'Not knowing can make it feel worse than it is.',
      ],
    },
    holding: {
      any: [
        'It’s okay to change just one part of it.',
        'It’s okay to want something different.',
        'It’s okay to do it differently this time.',
        'The old way probably made sense at the time.',
      ],
      hard: [
        'Part of what’s hard may be the way it’s being done.',
      ],
    },
    perfect: {
      any: [
        'It’s allowed to be a bit messy.',
        'It may be in better shape than it seems.',
        'Small mistakes tend to look bigger from up close.',
        'Good enough is fine for most of it.',
      ],
      hard: [
        'When something’s hard, just getting it done is plenty.',
      ],
    },
    tired: {
      any: [
        'It makes sense to be tired.',
        'It’s okay to go slowly for a while.',
        'It’s okay to need a break from it.',
        'Some of it can be left for another day.',
      ],
      hard: [
        'It’s okay to say it’s been tiring.',
      ],
    },
  },
  // Only if the visitor says what's on their mind: that trouble, in that part of life. The lead runs
  // straight into the line.
  minds: {
    work: {
      label: 'work or school',
      lead: 'As for work,',
      lines: {
        unsaid: [
          'Most people there would rather hear it early than find out later.',
          'A short talk about it is usually enough.',
          'There’s probably somebody there who’d be easy to tell.',
        ],
        waiting: [
          'Half an hour set aside for it could be enough.',
          'It’s okay if the first try is a bit rough.',
          'There’s rarely a week there with nothing else going on.',
        ],
        toomuch: [
          'Some of it is probably less urgent than it sounds.',
          'Nobody there can see how full your week is unless they’re told.',
          'Most people there would rather have one part of it finished.',
        ],
        unsure: [
          'There’s usually one person there who knows, and they may not realize nobody else does.',
          'It’s okay not to know everything yet.',
          'Not knowing yet is pretty normal, and nobody will mind a question.',
        ],
        holding: [
          'A lot of things get done a certain way only because they always were.',
          'It’s okay to ask if there’s a better way to do it now.',
          'Other people there may be tired of the old way too.',
        ],
        perfect: [
          'What’s good enough for everybody else there is probably good enough for you.',
          'It probably doesn’t have to be as perfect as it feels.',
          'Most small mistakes there can be fixed later.',
        ],
        tired: [
          'It’ll still be there in the morning, and so will everybody else.',
          'It’s okay to leave some of it for tomorrow.',
          'It’s okay to ask somebody there for a hand.',
        ],
      },
    },
    somebody: {
      label: 'somebody',
      lead: 'Since it’s about somebody,',
      lines: {
        unsaid: [
          'They may have noticed already, and be waiting for you to bring it up.',
          'They’d probably rather hear it from you.',
          'It doesn’t have to be settled in one talk.',
        ],
        waiting: [
          'Even a short message to them would count.',
          'They may be waiting on it too.',
          'There may not be a perfect moment, and they won’t be expecting one.',
        ],
        toomuch: [
          'They may be glad to take some of it on.',
          'They may not know how much else is going on.',
          'They’d probably understand if you said it’s a lot right now.',
        ],
        unsure: [
          'Only they know what they’re thinking, and a guess can be a long way off.',
          'They may be wondering about it too.',
          'A short reply or a quiet day doesn’t always mean something’s wrong.',
        ],
        holding: [
          'What suited both of you before may not suit either of you now.',
          'They may like doing it differently for once.',
          'Small changes are easier for both of you to get used to than big ones.',
        ],
        perfect: [
          'They’re probably not looking for mistakes.',
          'They probably won’t notice the small things that still bother you.',
          'They’d probably be happy with something simpler.',
        ],
        tired: [
          'They may not know how much work it’s been.',
          'It’s fine to tell them you’re tired.',
          'They’d probably understand if you did a bit less.',
        ],
      },
    },
    choice: {
      label: 'a decision',
      lead: 'As for the decision,',
      lines: {
        unsaid: [
          'The people it affects will take it better if they hear about it early.',
          'It’s easier to make once everybody has said what they think.',
          'It might be easier once somebody else knows about it.',
        ],
        waiting: [
          'There may be more than one good answer, so it’s okay to just pick one.',
          'Leaving it open takes up energy too.',
          'Most choices can be changed a little afterwards.',
        ],
        toomuch: [
          'It gets easier with fewer options in it.',
          'It’s fine to pick the simpler one.',
          'It’s okay to pick the one that takes less time.',
        ],
        unsure: [
          'There’s probably one fact that matters more than the rest.',
          'It doesn’t have to be made before the facts are in.',
          'It’s normal if it still feels like a bit of a guess at the end.',
        ],
        holding: [
          'What worked last time may not be the best choice this time.',
          'There may be more choices than the usual one.',
          'You can pick differently from last time.',
        ],
        perfect: [
          'There may not be a perfect answer, and a good one will do.',
          'A good one is enough.',
          'It can be a good one without being perfect.',
        ],
        tired: [
          'It’ll probably look clearer after some rest.',
          'Hardly anything has to be decided late at night.',
          'Being worn out can make every option look bad.',
        ],
      },
    },
    me: {
      label: 'me',
      lead: '',
      lines: {
        unsaid: [
          'It’s okay if it comes out a bit awkward.',
          'It helps when at least one other person knows how it’s going for you.',
          'It may sound smaller once you’ve said it to somebody.',
        ],
        waiting: [
          'You can take it at your own pace, as long as there is one.',
          'You don’t need to feel ready for all of it, just for the next bit.',
          'It’s okay to take it slowly.',
        ],
        toomuch: [
          'It’s okay if some of it moves to another day.',
          'You’re allowed to do less for a week.',
          'You can decide which parts of it are worth your time.',
        ],
        unsure: [
          'It’s okay not to have the whole story yet.',
          'Questions like that tend to sound worse late at night.',
          'Even part of an answer would help.',
        ],
        holding: [
          'Habits take a while to change, so a slip or two is normal.',
          'It’s okay if the old way doesn’t suit you anymore.',
          'Nobody else has to approve of the change.',
        ],
        perfect: [
          'One mistake doesn’t mean the rest of it is wrong.',
          'Other people probably won’t notice the small things that still bother you.',
          'You get to say when it’s finished.',
        ],
        tired: [
          'It’s fine to stop for the night with some of it still not done.',
          'Everything feels a bit bigger when you’re tired.',
          'It’s normal to need more rest some weeks than others.',
        ],
      },
    },
  },
  // How every reading ends. {card} is the third one, and {advice} is its advice in a few words.
  start: [
    'For now, listen to {card} and {advice}.',
    'The advice from {card} is worth a try: {advice}.',
    'If nothing else, take the advice from {card} and {advice}.',
    'This time, go with {card} and {advice}.',
  ],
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
