// The words for the tarot draw in tarot.js. Loads only after the card on the counter is found.
//
// Every reading is about one thing, whatever the visitor has on their mind, but the lines can't know
// what that is. So the first card talks about "something", and the rest call it "it". Never "this is", which
// sounds like a claim about their life. The three cards read as one train of thought, so the lines are sorted to fit each other:
//
// - `here` is how things stand. Each line belongs to a stage: new, going, hard, stuck, ending or shared.
// - `snag` is what's in the way. Each line is one kind of trouble: unsaid, waiting, toomuch, unsure,
//   holding, perfect or tired. Keep each kind narrow, or the advice for it stops fitting.
// - `try` is the advice. Each card has an answer for every kind of trouble, and the reading uses the one
//   for the trouble that came up. Upside down, the advice is a smaller or gentler step.
//   The second and third parts follow on from that advice and no other. The third is a question, the next
//   thing to ask yourself once you've read the second. Leave it out if there isn't a good one.
//
// Then all together, which should read as one thought and not a list of statements: `together` joins that
// stage and that trouble into a sentence or two and says something kind about it, `minds` carries on from
// there about what the visitor said was on their mind, and `start` ends it by pointing back at the third card.
//
// Keep it plain. `here` and `snag` only describe, and the advice waits for the third card. None of it
// claims to know the visitor, so nothing starts "You've been" or "You have". `together` can say something
// has been on their mind, because the draw starts by asking them to think of something.
window.tarotLines = {
  cards: [
    { // 0
      name: 'The Fool',
      here: {
        upright: [
          { stage: 'new', say: 'Something is at the very beginning, and nobody knows yet how it’ll go.' },
          { stage: 'new', say: 'There’s a new idea around. It hasn’t cost anything yet, so it’s safe to play with.' },
        ],
        reversed: [
          { stage: 'new', say: 'Something is trying to start, and little things keep getting in the way.' },
          { stage: 'new', say: 'Something is off to a shaky start, with more nerves than plans.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'toomuch', say: 'It’s easy to say yes to all of it at once.' },
          { kind: 'unsaid', say: 'Somebody’s worried about it and hasn’t said so.' },
        ],
        reversed: [
          { kind: 'waiting', say: 'Somebody’s waiting to feel ready, and that could take a while.' },
          { kind: 'waiting', say: 'The risk looks bigger every time it gets put off.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Just say it. It doesn’t have to come out perfectly.', 'Most people would rather hear it badly than not at all.', 'Who needs to hear it?'],
          waiting: ['Do a bit of it today, before it feels like a good time.', 'It’ll feel more normal once there’s something to look at.', 'Which bit could be done today?'],
          toomuch: ['Keep one part and put the rest on hold.', 'You can go back to the others when that one’s done.', 'Which part would you keep?'],
          unsure: ['Try a little of it and find out. That’s quicker than guessing.', 'You’ll know more by tonight than you do now.', 'Which bit of it could you try today?'],
          holding: ['Do it the way a beginner would, without the old rules.', 'Beginners ask good questions, like “why do we do it this way?”', 'What would a beginner ask about it?'],
          perfect: ['Do it like it’s your first try. Nobody expects much from a first try.', 'You might even enjoy it more.', 'What would you do differently if it were your first try?'],
          tired: ['Take a day off from being serious, and do something fun.', 'Fun counts as rest too.', 'What would be fun?'],
        },
        reversed: {
          unsaid: ['Work out what you want to say, then say one part of it.', 'One part is enough to get people talking.', 'Which part would you say first?'],
          waiting: ['Do half of the next part. You can still change your mind after.', 'Halfway is a good place to decide about the rest.', 'Where’s the halfway point?'],
          toomuch: ['Finish what’s already started before saying yes to anything else.', 'New things can wait for an empty spot.', 'What’s closest to being finished?'],
          unsure: ['Ask one practical question before going any further.', 'Something simple is fine, like when, or how much.', 'What would you ask first?'],
          holding: ['Try a new way for one day. The old one will still be there.', 'One day is long enough to see if it’s any better.', 'Which day would you try it?'],
          perfect: ['Call it done a little early, and see if anyone minds.', 'They probably won’t.', 'What’s left to do that you could skip?'],
          tired: ['Don’t take on anything new this week.', 'New things can wait until next week.'],
        },
      },
    },
    { // 1
      name: 'The Magician',
      here: {
        upright: [
          { stage: 'going', say: 'Something is ready to go, and everything it needs is already here.' },
          { stage: 'new', say: 'Somebody has the skills for something new and hasn’t put them to use yet.' },
        ],
        reversed: [
          { stage: 'stuck', say: 'Something is getting talked about a lot more than it’s getting worked on.' },
          { stage: 'stuck', say: 'Somebody has the skill for something, and it still isn’t getting anywhere.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'There’s always one more thing to get first.' },
          { kind: 'toomuch', say: 'Too many things are open at once, and none of them is getting finished.' },
        ],
        reversed: [
          { kind: 'unsaid', say: 'It looks easy from the outside, so nobody knows it’s hard.' },
          { kind: 'unsure', say: 'Something about it doesn’t add up yet.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say it in your own words. You don’t need a speech.', 'It’ll probably be a shorter talk than expected.', 'How would you say it in one sentence?'],
          waiting: ['Do a rough version of the next part, with what’s already here.', 'Rough is easier to fix than nothing.', 'What would a rough version look like?'],
          toomuch: ['Pick one part and work on only that today.', 'It’ll go faster with your whole attention on it.', 'Which part gets today?'],
          unsure: ['Check one small part of it yourself.', 'If that part holds up, the rest probably will too.', 'Which part could you check yourself?'],
          holding: ['Use what works now, even if it wasn’t the plan.', 'The plan can be changed to match.', 'What’s working now?'],
          perfect: ['Use the easy way this time. Nobody’s giving points for the hard one.', 'It’ll come out about the same.', 'What’s the easy way?'],
          tired: ['Do it the easy way this week, and save your energy.', 'You can go back to the long way when you’ve had some rest.', 'What’s the easy way to do it?'],
        },
        reversed: {
          unsaid: ['Tell one person how it’s really going.', 'After that, somebody else knows, and that helps.', 'Who would you tell?'],
          waiting: ['Do ten minutes of it and see how far you get.', 'If it’s going well, keep going. If not, it was ten minutes.', 'Which bit would you start with?'],
          toomuch: ['Put one of the jobs away where you can’t see it.', 'It’s easier to focus with less in front of you.', 'Which job could go out of sight?'],
          unsure: ['Ask somebody who knows more about it than you do.', 'They may be able to clear it up in a minute.', 'Who would know?'],
          holding: ['Stop doing one part of it that isn’t working.', 'You don’t need something new to put in its place yet.', 'Which part isn’t working?'],
          perfect: ['Let somebody see it while it’s still messy.', 'They’ll probably like more of it than you’d expect.', 'Who would you show first?'],
          tired: ['Ask somebody for a hand with one part of it.', 'People like being asked for something small.', 'Which part would you ask for help with?'],
        },
      },
    },
    { // 2
      name: 'The High Priestess',
      here: {
        upright: [
          { stage: 'shared', say: 'Somebody else knows a lot about something, and might be glad to share it.' },
          { stage: 'stuck', say: 'Something is in a quiet spell. Not much is happening that anyone can see.' },
        ],
        reversed: [
          { stage: 'shared', say: 'There’s a lot of noise around something, and everybody has an opinion.' },
          { stage: 'stuck', say: 'Something doesn’t feel quite right, and it isn’t moving forward either.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsaid', say: 'Everyone’s guessing, because nobody’s said anything.' },
          { kind: 'unsaid', say: 'Part of it is being kept quiet, and other people would want to know.' },
        ],
        reversed: [
          { kind: 'unsure', say: 'There are a lot of opinions about it, and not many facts.' },
          { kind: 'waiting', say: 'Somebody’s waiting to be completely sure, and nobody ever is.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say it, then stay quiet long enough to hear the answer.', 'The answer may be nicer than expected.', 'What are you hoping they’ll say?'],
          waiting: ['Do the part you already understand, and leave the rest for now.', 'The rest may make more sense from there.', 'Which part do you already understand?'],
          toomuch: ['Write down everything that’s going on, and cross off what doesn’t matter.', 'It usually looks more manageable on paper.', 'What would you cross off first?'],
          unsure: ['Write down what your gut says, then ask someone if it’s right.', 'A guess is fine as long as somebody checks it.', 'What does your gut say?'],
          holding: ['Notice one thing about the old way that bothers you, and change that.', 'The parts that don’t bother you can stay.', 'What bothers you most about the old way?'],
          perfect: ['Go with your gut on the next part, and don’t change it after.', 'Your first idea is often fine.', 'What was your first idea?'],
          tired: ['Spend a quiet evening with the phone off.', 'Anything important will still be there in the morning.'],
        },
        reversed: {
          unsaid: ['Tell one person you trust. It can be in private.', 'They can help work out who else should know.', 'Who would you tell first?'],
          waiting: ['Pick the next step yourself, and do it today.', 'It’s one less thing to keep putting off.', 'When could you fit it in today?'],
          toomuch: ['Say no to one part without giving a reason.', '“I can’t this time” is a full answer.', 'Which part would you say no to?'],
          unsure: ['Ask one person who’d really know, and leave the others out of it.', 'One good answer is easier to use than ten opinions.', 'Who would really know?'],
          holding: ['Do one part of it your own way this week.', 'If it goes fine, do another.', 'Which part would you do your own way?'],
          perfect: ['Stop looking at it for one evening.', 'It’ll look better when you come back to it.'],
          tired: ['Say no to one thing, and go to bed early.', 'Tomorrow will go better for it.', 'What could you say no to?'],
        },
      },
    },
    { // 3
      name: 'The Empress',
      here: {
        upright: [
          { stage: 'going', say: 'Something is growing well, because somebody’s taking good care of it.' },
          { stage: 'going', say: 'Something has plenty going for it, and it’s coming along nicely.' },
        ],
        reversed: [
          { stage: 'hard', say: 'Something is taking a lot of care at the moment, and not giving much back.' },
          { stage: 'hard', say: 'It’s a slow, low week for something that usually goes better.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'It’s easier to leave it as it is than to take the next step.' },
          { kind: 'perfect', say: 'It could always be a little nicer, so it never feels good enough.' },
        ],
        reversed: [
          { kind: 'toomuch', say: 'There’s more to look after than one week can hold.' },
          { kind: 'tired', say: 'Everyone else gets looked after first, and it’s tiring.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Invite them for something to eat, and talk about it there.', 'It’s easier to talk over food.', 'Who would you invite?'],
          waiting: ['Pick one small part and look after it every day this week.', 'A little each day adds up.', 'Which part would you pick?'],
          toomuch: ['Look after the part that matters most and let the rest go.', 'If that part’s okay, the rest can be a bit messy.', 'Which part matters most?'],
          unsure: ['Ask one person about it this week, in a friendly way.', 'People tend to say more when it isn’t a test.', 'Who would you ask?'],
          holding: ['Swap one part of it for something you’d enjoy more.', 'It’ll go quicker if you like doing it.', 'Which part would you swap?'],
          perfect: ['Let someone else enjoy it the way it is.', 'They won’t be looking for the mistakes.', 'Who would enjoy it?'],
          tired: ['Eat a proper meal, and let somebody else cook if you can.', 'Everything’s harder on an empty stomach.'],
        },
        reversed: {
          unsaid: ['Bring it up while you’re doing something else, like the dishes.', 'It feels less like a big talk that way.'],
          waiting: ['Do a small part of it that nobody else will see.', 'It doesn’t matter if that one’s a bit rough.', 'Which part could you do without anyone seeing?'],
          toomuch: ['See if somebody else could take one job off the list.', 'People often say yes if it’s one clear job.', 'Which job would be easiest to hand over?'],
          unsure: ['Ask one question and leave it alone until they answer.', 'Until then, there’s nothing to work out.'],
          holding: ['Skip one of the old steps this week and see if it matters.', 'If nobody notices, it can stay skipped.', 'Which step would you skip?'],
          perfect: ['Let someone help, and don’t redo it after them.', 'It’ll be a bit different, and that’s fine.', 'Which part would you let them do?'],
          tired: ['Say yes if somebody offers to help.', 'They wouldn’t offer if they didn’t want to.', 'What would you let them do?'],
        },
      },
    },
    { // 4
      name: 'The Emperor',
      here: {
        upright: [
          { stage: 'going', say: 'Something has a solid plan behind it, and the plan mostly works.' },
          { stage: 'going', say: 'Something has settled into a routine, and it’s holding up pretty well.' },
        ],
        reversed: [
          { stage: 'hard', say: 'Something has a lot of rules around it, and they’re not helping much.' },
          { stage: 'stuck', say: 'Nobody’s really in charge of something, so it’s drifting.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'holding', say: 'The plan’s old, and it’s still being followed.' },
          { kind: 'perfect', say: 'There’s a feeling that all of it has to be done exactly right.' },
        ],
        reversed: [
          { kind: 'waiting', say: 'Everyone’s waiting for somebody to say “go.”' },
          { kind: 'perfect', say: 'Every small part gets checked three times before anyone moves on.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Set a time to talk about it, and keep to it.', 'Once it’s on the calendar, it’s harder to put off.', 'Which day would work?'],
          waiting: ['Pick a date and tell somebody what it is.', 'It’s harder to put off once somebody else knows.', 'What’s the date, and who will you tell?'],
          toomuch: ['Make a short list, and stick to what’s on it.', 'Anything new goes on next week’s list.', 'What has to be on this week’s list?'],
          unsure: ['Find out who’s responsible, and ask them directly.', 'It saves going through three other people.', 'What do you need them to tell you?'],
          holding: ['Make a new plan that fits how things are now.', 'It can be short. Half a page is fine.', 'What would be at the top of the new plan?'],
          perfect: ['Set a time to stop, and stop then.', 'However it looks at that point is how it looks.', 'What time would you stop?'],
          tired: ['Pick a day to rest, and ask somebody to cover for you.', 'If it’s on the calendar, it’s more likely to happen.', 'Which day would you pick?'],
        },
        reversed: {
          unsaid: ['Pick one person to tell. Ask what they think, too.', 'It’s easier to start with one person than with everybody.', 'Who would be the easiest to start with?'],
          waiting: ['The plan can be rough. Do the part you know.', 'You can fill in the rest as you go.', 'Which part do you know?'],
          toomuch: ['Drop one part that nobody would notice.', 'If someone does notice, you can always bring it back.', 'Which part would nobody miss?'],
          unsure: ['Say you don’t know yet, and ask who does.', 'Somebody will point you the right way.'],
          holding: ['Cross out the parts of the plan that don’t apply anymore.', 'What’s left may still be a good plan.', 'What doesn’t apply anymore?'],
          perfect: ['Let somebody else do one part of it their own way.', 'It may turn out better than you’d think.', 'Which part could you hand over?'],
          tired: ['Let the small jobs slide this week.', 'A bit of mess won’t hurt anyone.', 'Which small jobs could slide?'],
        },
      },
    },
    { // 5
      name: 'The Hierophant',
      here: {
        upright: [
          { stage: 'shared', say: 'There’s a usual way to do something, and there are people who know it well.' },
          { stage: 'shared', say: 'Somebody has done something like it before and could help with it now.' },
        ],
        reversed: [
          { stage: 'hard', say: 'The usual way of doing something doesn’t quite fit, and that makes it harder.' },
          { stage: 'shared', say: 'Other people have their own ideas about how something should go.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'Somebody’s waiting for permission that nobody needs to give.' },
          { kind: 'holding', say: 'It’s always been done this way, even where that doesn’t work.' },
        ],
        reversed: [
          { kind: 'unsaid', say: 'It’s awkward to bring up, so nobody has.' },
          { kind: 'tired', say: 'It’s tiring to work all of it out alone.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Ask somebody older how they’d bring it up, then do it.', 'They’ve probably had to say something like this before.', 'Who would you ask?'],
          waiting: ['Do the next step the way it’s usually done. You can change it later.', 'That’s one less thing to decide.', 'What’s the usual next step?'],
          toomuch: ['Go back to the basics and skip the extras.', 'The basics are what people will remember.', 'What are the basics here?'],
          unsure: ['Ask someone who’s done it before.', 'They’ll know which parts are worth worrying about.', 'What would you want to know from them?'],
          holding: ['Ask how other people do it these days.', 'Somebody’s probably found an easier way.', 'Who could you ask?'],
          perfect: ['Do it the ordinary way. The ordinary way is fine.', 'It’ll be done sooner, and it’ll still be good.', 'What’s the ordinary way?'],
          tired: ['Ask for help from someone who’s been through it.', 'They’ll know what kind of help you need.', 'Who do you know who’s been through it?'],
        },
        reversed: {
          unsaid: ['Say it in your own way, even if it isn’t the usual way.', 'People will understand what you mean.'],
          waiting: ['Do the next part now, and sort out the proper way later.', 'It’s easy to correct once it’s there.'],
          toomuch: ['Skip one step that’s only there because it’s always been there.', 'That’s some time back every week.', 'Which step is only there out of habit?'],
          unsure: ['Ask someone outside of it how it looks to them.', 'They might spot something everyone else has missed.', 'Who could look at it from the outside?'],
          holding: ['Ask about one part that nobody can explain.', 'If there’s no reason for it, it can probably go.', 'Which part makes the least sense to you?'],
          perfect: ['Leave one small thing out and see if anyone says anything.', 'If they don’t, you can leave out another.', 'What could you leave out?'],
          tired: ['Do only what’s needed this week, and get help with that.', 'The extras can wait until there’s more energy.', 'What really needs doing this week?'],
        },
      },
    },
    { // 6
      name: 'The Lovers',
      here: {
        upright: [
          { stage: 'shared', say: 'Two people are in something together, and it matters to both of them.' },
          { stage: 'shared', say: 'Something affects a few people, even if only one of them is dealing with it.' },
        ],
        reversed: [
          { stage: 'shared', say: 'Two people want different things from something, and both have their reasons.' },
          { stage: 'shared', say: 'Something is a bit lopsided. One person’s doing more of it than the other.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'The next step keeps moving to next week.' },
          { kind: 'unsaid', say: 'One person’s hoping the other one will guess.' },
        ],
        reversed: [
          { kind: 'waiting', say: 'It keeps getting put off for something easier.' },
          { kind: 'holding', say: 'The way it’s done was picked a long time ago, and things are different now.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Start by telling the person you’re closest to.', 'Everybody else can hear it later.', 'Who would you tell first?'],
          waiting: ['Start with the part you care about most.', 'It’s easier to keep going with a part you like.', 'What does that part need first?'],
          toomuch: ['Keep the part you care about most, and let another part go.', 'It’s fine to choose the one you like.', 'Which part do you like most?'],
          unsure: ['Talk it through with someone who’ll be honest with you.', 'It helps to hear which parts sound right and which don’t.', 'Which part would you want their opinion on?'],
          holding: ['Choose the way that suits you now, even if you used to like the other one.', 'It’s normal to want something different after a while.', 'What do you want from it now?'],
          perfect: ['Show it to someone who likes you.', 'They’ll tell you what’s good about it.', 'Who would you show?'],
          tired: ['Ask someone you like to do part of it with you.', 'It’s less work, and it’s better company.', 'Who would you ask?'],
        },
        reversed: {
          unsaid: ['Have the awkward conversation this week.', 'It’ll be awkward for a few minutes, and then it’s done.', 'Which day this week could you talk?'],
          waiting: ['Skip the part you don’t like for now, and do the one after it.', 'The other part will be easier once something’s done.', 'Which part would you do first instead?'],
          toomuch: ['Pick one thing for this week and move the rest to next week.', 'Next week it may not even look so urgent.', 'What’s the one thing for this week?'],
          unsure: ['Ask the people involved directly.', 'They know more about it than anyone who’s guessing.', 'What would you ask them?'],
          holding: ['Try doing it both ways, and see which one you’d pick today.', 'It might still be the old one, and that’s fine.'],
          perfect: ['Get the main part right and leave the rest.', 'The main part is what people will look at.', 'What’s the main part?'],
          tired: ['Take one night off, and let somebody else handle it.', 'They may do it differently, but it’ll get done.', 'Which night could you take?'],
        },
      },
    },
    { // 7
      name: 'The Chariot',
      here: {
        upright: [
          { stage: 'going', say: 'Something is moving, and mostly in the right direction.' },
          { stage: 'going', say: 'Something has a clear goal and a bit of speed behind it.' },
        ],
        reversed: [
          { stage: 'stuck', say: 'A lot of effort is going into something, and it isn’t getting very far.' },
          { stage: 'stuck', say: 'Something was moving along fine for a while, and then it stalled.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'toomuch', say: 'There are so many parts to it that some of them are getting missed.' },
          { kind: 'perfect', say: 'There’s a lot of pressure for it to be the best, and that slows it down.' },
        ],
        reversed: [
          { kind: 'toomuch', say: 'There’s something else big going on at the same time, so it only gets half the attention.' },
          { kind: 'waiting', say: 'It’s waiting until everybody’s on board, and that may never happen.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Bring it up today and get it over with.', 'Tomorrow it’ll already be behind you.'],
          waiting: ['Do the hard part before lunch tomorrow.', 'Then the rest of the day is easy.', 'What’s the hard part?'],
          toomuch: ['Choose one goal and finish it before you look at the next.', 'Two half-finished things take longer than one after the other.', 'Which goal comes first?'],
          unsure: ['Go and find out for yourself.', 'Then you don’t have to go by what other people say.', 'Where would you look first?'],
          holding: ['Pick a new way and stick with it for a week.', 'The first couple of days will be the slowest.', 'What new way would you pick?'],
          perfect: ['Do the part that matters most well, and do the rest quickly.', 'Quick is good enough for the rest.', 'Which part matters most?'],
          tired: ['Do the next part only, then stop for the day.', 'Stopping on time is part of the job.'],
        },
        reversed: {
          unsaid: ['Ask how the other person is first. Then bring it up.', 'It’s a softer way to start.', 'When will you see them next?'],
          waiting: ['Do one slow hour of it this week.', 'Slow still counts.', 'Which hour would you give it?'],
          toomuch: ['Stop adding to it for a week, and finish one part.', 'It’ll feel good to have something done.', 'Which part would you finish?'],
          unsure: ['Ask somebody who knows before you do any more.', 'It could save having to do it twice.', 'Who would you ask?'],
          holding: ['Go one week without doing it the old way.', 'After a week, you’ll know which parts of it you miss.'],
          perfect: ['Leave it alone for a week, and then see if anything still bothers you.', 'Most of it won’t.'],
          tired: ['Stop and do nothing for one evening.', 'It’s harder than it sounds, and worth it.'],
        },
      },
    },
    { // 8
      name: 'Strength',
      here: {
        upright: [
          { stage: 'going', say: 'Something is going okay because somebody’s being patient with it.' },
          { stage: 'hard', say: 'Something is difficult, and somebody is still sticking with it.' },
        ],
        reversed: [
          { stage: 'hard', say: 'Something has been going on for a while, and it’s gotten tiring.' },
          { stage: 'hard', say: 'Something has gone wrong a few times, and that can knock anyone’s confidence.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsaid', say: 'Being nice about it is hiding how serious it is.' },
          { kind: 'tired', say: 'It’s a lot of work for one person, and it’s starting to show.' },
        ],
        reversed: [
          { kind: 'tired', say: 'There’s not much energy left for it by the end of the day.' },
          { kind: 'perfect', say: 'Somebody’s trying to get every part of it right, even the parts that don’t matter much.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say it calmly, and don’t rush the other person.', 'They may need a minute to take it in.'],
          waiting: ['Be patient with yourself, and do a bit of it anyway.', 'A bit done now is a bit less to do later.', 'Which bit could you do first?'],
          toomuch: ['Say no, nicely, to the next thing that comes up.', 'Most people will just ask somebody else.'],
          unsure: ['Stay calm, and ask about the part that isn’t clear.', 'A calm question usually gets a better answer.', 'Who could explain it?'],
          holding: ['Change one part of it slowly, and keep the rest for now.', 'There’s no hurry to replace all of it.', 'Which part would you change first?'],
          perfect: ['Be as easy on it as you’d be on a friend’s work.', 'You’d probably tell them it’s good.', 'What’s good about it?'],
          tired: ['Take the night off, and ask for help in the morning.', 'It’s easier to ask after some sleep.', 'Who would you ask in the morning?'],
        },
        reversed: {
          unsaid: ['Admit that it’s hard to talk about. People are usually nice about it.', 'That’s often enough to get the rest out.'],
          waiting: ['Pick one easy part and do it today.', 'Once one part’s done, the next is easier.', 'Which part looks easiest?'],
          toomuch: ['Do less of it this week, and don’t apologize.', 'Hardly anyone will ask why.'],
          unsure: ['Get some sleep first, then look into it.', 'It’s easier to think straight in the morning.'],
          holding: ['Try it a different way once, even if you like the old way better.', 'If it doesn’t work, you can go straight back.', 'What would you do differently, just once?'],
          perfect: ['Leave it alone for a few days.', 'The small things won’t look so big after that.'],
          tired: ['Rest first. It’ll still be there after a nap.', 'It’ll probably go faster, too.'],
        },
      },
    },
    { // 9
      name: 'The Hermit',
      here: {
        upright: [
          { stage: 'stuck', say: 'Something is still at the thinking stage. It’s quiet, and that’s fine for now.' },
          { stage: 'stuck', say: 'Something is on hold for now, and it’s not clear for how long.' },
        ],
        reversed: [
          { stage: 'hard', say: 'Something is harder than it looks from the outside.' },
          { stage: 'hard', say: 'Somebody is dealing with something hard, and it’s gotten a little lonely.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'Thinking about it has started to replace doing it.' },
          { kind: 'unsaid', say: 'Somebody’s already made up their mind about it, and hasn’t said so.' },
        ],
        reversed: [
          { kind: 'tired', say: 'One person’s doing it alone, and that’s more tiring than it needs to be.' },
          { kind: 'unsaid', say: 'It’s been quiet for so long that getting in touch feels awkward.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Write down what you want to say first, then say it.', 'It’s fine to read it off the paper.', 'What’s the first sentence?'],
          waiting: ['Take one evening to think it over, then do the next part.', 'One evening is enough thinking for now.', 'Which evening is free?'],
          toomuch: ['Step back for a day and decide what can be cut.', 'It’s easier to see what’s extra after a break.'],
          unsure: ['Look into it yourself, one question at a time.', 'Start with the easiest one.', 'What’s the easiest question to answer?'],
          holding: ['Step back from it for a weekend, then decide what to change.', 'It’s easier to see what’s out of date after a break.'],
          perfect: ['Take a long walk before you look at it again.', 'The small things may look smaller when you’re back.'],
          tired: ['Take a night to yourself, and tell people so they don’t worry.', 'One night is a small thing to ask for.'],
        },
        reversed: {
          unsaid: ['Get in touch with one person. A short message is enough.', 'The longer talk can come after they write back.', 'Who would you write to?'],
          waiting: ['Ask someone to do the next part with you.', 'It’s harder to put off when somebody’s coming over.', 'Who would you ask?'],
          toomuch: ['Ask someone to help you decide what to drop.', 'It’s easier for somebody else to see what isn’t needed.', 'Who would you ask?'],
          unsure: ['Tell a friend about it, and ask what they’d check.', 'They’ll probably think of something you haven’t.', 'Which friend would you tell?'],
          holding: ['Talk to someone who does it differently.', 'You could borrow one thing from them and leave the rest.', 'Who do you know who does it differently?'],
          perfect: ['Ask somebody else how it looks to them.', 'They’ll see the whole thing, and not just the flaws.', 'Who would you ask?'],
          tired: ['Ask someone to take a bit of it off your hands.', 'Pick a part that’s easy to explain.', 'Which part would you hand over?'],
        },
      },
    },
    { // 10
      name: 'Wheel of Fortune',
      here: {
        upright: [
          { stage: 'going', say: 'Something is changing, and so far it’s changing for the better.' },
          { stage: 'going', say: 'Something has a bit of luck on its side at the moment.' },
        ],
        reversed: [
          { stage: 'hard', say: 'Something has had a run of bad luck, and it’s been hard to keep going.' },
          { stage: 'stuck', say: 'Something keeps going around in circles and ending up in the same place.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'It’s being left to luck, and nobody’s doing the next part.' },
          { kind: 'waiting', say: 'It’s waiting for things to settle down first, and they may not.' },
        ],
        reversed: [
          { kind: 'holding', say: 'Things have changed since the plan was made, and the plan hasn’t.' },
          { kind: 'unsure', say: 'There’s no news yet, and it’s hard not to guess.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Bring it up the next time you see them.', 'It doesn’t need a special occasion.', 'When will you see them next?'],
          waiting: ['Take the next chance to move it along, even if the timing isn’t perfect.', 'The perfect time may never come, and an okay one is enough.'],
          toomuch: ['Skip one part of it this week.', 'You can pick it up again next week.', 'Which part could you skip?'],
          unsure: ['Make a plan that works even if you never find out.', 'Then it matters less if the answer takes a while.'],
          holding: ['Go along with the change for a month and see.', 'A month is long enough to get used to it.'],
          perfect: ['Leave one part of it a bit plain.', 'Not every part has to be special.', 'Which part could be plain?'],
          tired: ['Say yes to the next person who offers to help.', 'People like knowing exactly what to do.', 'What small job could you give them?'],
        },
        reversed: {
          unsaid: ['Wait for a calm day this week, then say it.', 'It’s easier for people to listen when nobody’s in a rush.', 'Which day looks the calmest?'],
          waiting: ['Do the one part that doesn’t depend on anyone else.', 'It’s a start, and the rest can come after.', 'Which part is only up to you?'],
          toomuch: ['Get one small part done, then stop for the day.', 'One finished thing beats five open ones.', 'Which small part could be done today?'],
          unsure: ['Ask one person today, then leave it alone until tomorrow.', 'They’ll need some time to answer.'],
          holding: ['Change one small thing about it this week.', 'Next week you can change another, if it helped.', 'Which small thing would you start with?'],
          perfect: ['Call it good enough for this week.', 'You can look at it again next week, if you still want to.'],
          tired: ['Keep this week simple. Do the dishes and get some sleep.', 'A simple week is still a good week.'],
        },
      },
    },
    { // 11
      name: 'Justice',
      here: {
        upright: [
          { stage: 'shared', say: 'There’s something to settle between people, and it can be done fairly.' },
          { stage: 'ending', say: 'Something is close to being settled, and it looks like it’ll be settled fairly.' },
        ],
        reversed: [
          { stage: 'hard', say: 'Something isn’t fair, and it’s hard to just let it go.' },
          { stage: 'shared', say: 'There are two sides to something, and only one of them is being heard.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'perfect', say: 'One small mistake is getting all the attention.' },
          { kind: 'perfect', say: 'The bar is set so high that nothing gets over it.' },
        ],
        reversed: [
          { kind: 'unsure', say: 'Part of the story is missing, and nobody’s sure which part.' },
          { kind: 'unsaid', say: 'Nobody wants to go first and admit their half of it.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Tell them how it looks from your side, then ask for theirs.', 'It’s easier for them to be honest if you go first.', 'What would you want them to know?'],
          waiting: ['Write down the next three steps, then do one of them.', 'With one done, the other two won’t look so big.', 'What are the three steps?'],
          toomuch: ['Work out how many hours each part takes, and cut the worst one.', 'The numbers make it easier to choose.', 'Which part takes the most hours?'],
          unsure: ['Get the facts in one place before deciding anything.', 'It’ll be easier to see what’s still missing.', 'What do you know for sure so far?'],
          holding: ['Compare what the old way costs with what it gives back.', 'If it costs more, that’s a good reason to change it.', 'What does the old way still give you?'],
          perfect: ['Write down what it really needs, and do only that.', 'The list is probably short.', 'What does it really need?'],
          tired: ['Share the work out fairly.', 'Start by telling people how much there is.', 'Who needs to know how much there is?'],
        },
        reversed: {
          unsaid: ['Say your side of it, and leave room for theirs.', 'There may be something you haven’t heard yet.', 'What would you like to ask them?'],
          waiting: ['It may never feel completely certain. Do the next part anyway.', 'You’ll know more after doing it than before.'],
          toomuch: ['Say no to the next thing somebody asks for.', 'You can say yes to the one after that.'],
          unsure: ['Ask to hear the other side of it.', 'It may explain the part that doesn’t make sense.', 'Which part doesn’t make sense?'],
          holding: ['Write down what didn’t work about the old way, and do one of those differently.', 'One change is plenty to start with.', 'What would you change first?'],
          perfect: ['Forgive one mistake in it and move on.', 'It’s one mistake, and there’s a lot that’s fine.', 'Which mistake would you let go?'],
          tired: ['Hand back one job that isn’t really yours.', 'That’s one less thing to carry around all week.', 'Which job isn’t really yours?'],
        },
      },
    },
    { // 12
      name: 'The Hanged Man',
      here: {
        upright: [
          { stage: 'stuck', say: 'Something is on pause, and it isn’t going to move by itself.' },
          { stage: 'stuck', say: 'Something can’t go ahead yet, because it depends on something else.' },
        ],
        reversed: [
          { stage: 'stuck', say: 'Something has been on hold for longer than anyone planned.' },
          { stage: 'hard', say: 'More goes into something than comes back out, and it’s been like that for a while.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsaid', say: 'Staying quiet is being taken for a yes.' },
          { kind: 'waiting', say: 'It’s waiting, and nobody’s said until when.' },
        ],
        reversed: [
          { kind: 'waiting', say: 'Somebody’s looking for a sign before doing the next part.' },
          { kind: 'tired', say: 'It takes up a lot of time, and there isn’t much left for rest.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Think about how it looks to them, then tell them how it looks to you.', 'You may agree on more than you’d expect.', 'What do you think they’d say about it?'],
          waiting: ['Pick a day this week and start on it that day.', 'Once there’s a day for it, it’s easier to begin.', 'Which day?'],
          toomuch: ['Move one part to next week, and tell people today.', 'Most people don’t mind if they hear about it early.', 'Which part could move?'],
          unsure: ['Ask somebody who isn’t involved to take a look at it.', 'It’s easier to be fair about it from the outside.', 'Who isn’t involved and wouldn’t mind looking?'],
          holding: ['Do it in a different order, just to see.', 'You might find a step you don’t need.'],
          perfect: ['Show it to one person you trust, exactly as it is.', 'Ask what they like before you ask what’s wrong.', 'Who would you show it to?'],
          tired: ['Take a real day off.', 'A day where nobody can ask for anything is best.', 'Which day could you take?'],
        },
        reversed: {
          unsaid: ['Stop hinting. Say it directly.', 'Hints are easy to miss.', 'What’s the direct way to say it?'],
          waiting: ['Do something small about it by Friday.', 'It can be very small, as long as it’s this week.', 'What could be done by Friday?'],
          toomuch: ['Give up one part that isn’t giving anything back.', 'That time can go to a part that does.', 'Which part gives the least back?'],
          unsure: ['Ask for a straight answer.', 'Even “I don’t know” would tell you something.'],
          holding: ['Do one part of it a new way, and leave the rest alone.', 'That way it isn’t a big risk.', 'Which part would you try it on?'],
          perfect: ['Pick one small detail that doesn’t matter much, and let it go.', 'Most people won’t notice, and the rest won’t mind.', 'Which detail could go?'],
          tired: ['Skip one job this week and rest in that time.', 'Pick one that nobody’s waiting on.', 'Which job could you skip?'],
        },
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
          { stage: 'ending', say: 'Something should be over by now, but it’s dragging on.' },
          { stage: 'ending', say: 'It can take a long time for something to end, even when it’s nearly there.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'holding', say: 'The old way doesn’t work anymore, and it’s still being used.' },
          { kind: 'unsaid', say: 'Everyone acts fine about it, so nobody knows something’s wrong.' },
        ],
        reversed: [
          { kind: 'holding', say: 'It’s hard to give up the old way, even when it isn’t helping.' },
          { kind: 'holding', say: 'The old way keeps needing to be patched up.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say it once, clearly, and leave it there.', 'You don’t have to keep explaining it.', 'What’s the clearest way to put it?'],
          waiting: ['Cross one other thing off this week, and use the time for this.', 'An hour would probably be enough to get going.', 'What could you cross off?'],
          toomuch: ['Drop one part of it completely this week.', 'It may feel strange for a day, and then it’s just gone.', 'Which part would you drop?'],
          unsure: ['Put the guesses aside and go through the facts again.', 'Some of what’s worrying may only be a guess.', 'Which parts are facts, and which are guesses?'],
          holding: ['Pick the new way each time this week.', 'It’ll feel odd for a few days, and then less odd.'],
          perfect: ['Say “that’s enough,” and stop there.', 'It may be hard to leave alone for a day or two.'],
          tired: ['Give one job away for good.', 'Somebody else might even like doing it.', 'Which job would you give away?'],
        },
        reversed: {
          unsaid: ['Say the hard part first. The rest is easier.', 'Once that part’s out, it’s just a conversation.', 'Which part is the hard one?'],
          waiting: ['Put one other thing away, then do the next part of it.', 'It’s easier to get to with something else out of the way.', 'What could you put away first?'],
          toomuch: ['Drop the smallest part first.', 'It’s good practice for the bigger ones.', 'Which part is the smallest?'],
          unsure: ['Pick the part that makes the least sense, and ask about that.', 'The rest might fall into place after it.', 'Who could explain that part?'],
          holding: ['Let go of one small piece of the old way.', 'Start with a piece you wouldn’t miss.', 'Which piece would be easiest to let go of?'],
          perfect: ['Do a plain version of the next part, and leave it at that.', 'Plain and finished is a good result.', 'What would the plain version look like?'],
          tired: ['Let one job wait until next week.', 'Pick the one nobody will ask about.', 'Which job could wait?'],
        },
      },
    },
    { // 14
      name: 'Temperance',
      here: {
        upright: [
          { stage: 'going', say: 'Something is going at a good, steady pace at the moment.' },
          { stage: 'going', say: 'Something is coming along slowly, and slowly is working.' },
        ],
        reversed: [
          { stage: 'hard', say: 'Something is out of balance. It’s taking up too much room.' },
          { stage: 'hard', say: 'Two things want the same hours, and one of them keeps losing.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'toomuch', say: 'There are a few things to fix, and they all came up at the same time.' },
          { kind: 'unsaid', say: 'Everybody’s trying to be nice, so nobody’s saying what they really want.' },
        ],
        reversed: [
          { kind: 'toomuch', say: 'All of it feels urgent, so none of it gets finished.' },
          { kind: 'toomuch', say: 'Too much of it lands on the same day.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Pick a quiet moment and just say it.', 'There won’t be a perfect moment, so a quiet one will do.'],
          waiting: ['Do a little today and a little tomorrow.', 'By the weekend there’ll be something to show for it.'],
          toomuch: ['Do half of it today and leave the other half for later in the week.', 'Half is a fair day’s work.', 'Which half would you do first?'],
          unsure: ['Ask two people, and look for the part where they agree.', 'That’s probably the part you can trust.', 'Which two people would you ask?'],
          holding: ['Keep some of the old steps and swap out the others.', 'The good parts are worth keeping.', 'Which steps are worth keeping?'],
          perfect: ['Aim for good enough. It doesn’t have to be the best.', 'Good enough is still pretty good.'],
          tired: ['Trade an hour of it for an hour of rest.', 'You’ll get some of that hour back in energy.', 'Which hour would you trade?'],
        },
        reversed: {
          unsaid: ['Mention it in a sentence or two.', 'If there’s more to say, there’ll be another day for it.'],
          waiting: ['Do the smallest possible version of it.', 'It can get bigger later, if it’s worth it.', 'What would the smallest version look like?'],
          toomuch: ['Decide which part is the last one, and stop there.', 'Anything else can go in the next round.', 'Which part would be the last one?'],
          unsure: ['Stop reading about it and ask a real person.', 'They can answer the question you really have.', 'Who would that be?'],
          holding: ['Try the new way on something small first.', 'If it goes wrong, it won’t matter much.', 'What’s small enough to try it on?'],
          perfect: ['Ease off on the details for a few days and see if anyone minds.', 'If nobody does, that’s your answer.'],
          tired: ['Do half of what was planned today, and ask for help with the rest.', 'Half is plenty on a day like this.', 'Who could help with the rest?'],
        },
      },
    },
    { // 15
      name: 'The Devil',
      here: {
        upright: [
          { stage: 'stuck', say: 'Something keeps going the same way every week, and it’s hard to change.' },
          { stage: 'hard', say: 'It’s hard to walk away from something, even on the days when it’s no fun.' },
        ],
        reversed: [
          { stage: 'ending', say: 'Something is winding down, and there isn’t much of it left.' },
          { stage: 'ending', say: 'The worst of something is over, and the rest should be easier.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'holding', say: 'It’s done out of habit now, and nobody’s asked why in a while.' },
          { kind: 'toomuch', say: 'Small extras keep getting added, and they add up.' },
        ],
        reversed: [
          { kind: 'holding', say: 'It’s easy to fall back into the old way.' },
          { kind: 'unsaid', say: 'Once everybody’s been told it’s fine, it’s hard to say when it isn’t.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say the thing nobody wants to say.', 'Somebody else is probably thinking it too.', 'Who else might be thinking it?'],
          waiting: ['Do it tonight, then do something fun.', 'The fun part will be better with this done.', 'What’s the fun thing for after?'],
          toomuch: ['Find one part that’s easy to say no to, and say no to it.', 'The next no will be easier.', 'What would be easiest to say no to?'],
          unsure: ['Check where the story came from before you believe it.', 'It may have changed a bit on the way to you.', 'Who did you hear it from first?'],
          holding: ['Go one day without the old way and see how that feels.', 'It might be a relief. If it isn’t, the old way is still there.'],
          perfect: ['Add up the hours going into the small fixes.', 'Then decide if they’re worth it.', 'Which one takes the most time?'],
          tired: ['Hand off the part that wears you out the most.', 'The rest will feel lighter without it.', 'Who might not mind doing it?'],
        },
        reversed: {
          unsaid: ['Tell one person what you really think about it.', 'It gets easier to say the second time.', 'Who would you tell first?'],
          waiting: ['Get one excuse out of the way tonight.', 'Without it, tomorrow should be easier.', 'Which excuse comes up the most?'],
          toomuch: ['Finish this week with one part fewer than you started with.', 'It doesn’t matter much which one.'],
          unsure: ['Don’t believe the scary version until you’ve checked it.', 'It’s usually the one with the fewest facts in it.'],
          holding: ['Make the old way a little harder to do.', 'If the old way takes more effort, the new one gets used more.', 'What would make the old way more of a hassle?'],
          perfect: ['Take one evening off from fixing it.', 'It’ll still be there tomorrow, and it’ll look the same to everyone else.'],
          tired: ['Swap one late night for an early one.', 'One good night’s sleep makes a real difference.'],
        },
      },
    },
    { // 16
      name: 'The Tower',
      here: {
        upright: [
          { stage: 'hard', say: 'Something has broken, or something that was hidden just came out.' },
          { stage: 'hard', say: 'Something was planned one way, and that isn’t working anymore.' },
        ],
        reversed: [
          { stage: 'hard', say: 'Something is a bit shaky at the moment, and people can tell.' },
          { stage: 'hard', say: 'Something has a problem in it, and it’s still early enough to fix.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsure', say: 'It could go a few different ways, and nobody knows which.' },
          { kind: 'perfect', say: 'A lot of time is going into small fixes that nobody else would notice.' },
        ],
        reversed: [
          { kind: 'unsaid', say: 'Everybody’s noticed, and nobody’s mentioned it.' },
          { kind: 'tired', say: 'Rest keeps getting pushed to later.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Get it out in the open, even if it comes out messy.', 'It can be tidied up once people know.'],
          waiting: ['Pick a day for it now, before somebody else picks one.', 'It’s nicer to choose the day yourself.', 'Which day would you choose?'],
          toomuch: ['Take one thing off the list, even if you’ve started it.', 'The rest will be easier with one less.', 'What’s coming off the list?'],
          unsure: ['Go straight to the question you’d rather not ask.', 'It’s probably the one that matters.', 'Who could answer it?'],
          holding: ['Stop doing it the old way this week, even if there’s no new way yet.', 'You can take a few days to pick a new one.'],
          perfect: ['Leave one small mistake in, and see if anybody minds.', 'Most small mistakes don’t lead to anything.', 'Which mistake would that be?'],
          tired: ['Put it all down for tonight, and deal with it tomorrow.', 'Nothing about it will change overnight.'],
        },
        reversed: {
          unsaid: ['Bring it up now, while it’s still small.', 'Small things are easier to sort out.', 'What would you say if you brought it up today?'],
          waiting: ['Start with the part you already have everything for.', 'You can get the rest when you need it.', 'Which part is ready to go?'],
          toomuch: ['Take one thing off the list before anything new goes on it.', 'That way the list stops growing.', 'What could come off the list first?'],
          unsure: ['Get someone to look at it with you.', 'Two people usually notice more than one.', 'Who would you look at it with?'],
          holding: ['Change one thing now, while it’s still easy to change.', 'Later there’ll be more to undo.', 'What gets harder to change if you leave it?'],
          perfect: ['Fix the one thing that matters and ignore the rest.', 'One good fix makes more difference than ten tiny ones.', 'What’s the one thing to fix?'],
          tired: ['Ask for help before you really need it.', 'It’s easier for people to help when there’s still time.', 'Who could you ask?'],
        },
      },
    },
    { // 17
      name: 'The Star',
      here: {
        upright: [
          { stage: 'going', say: 'Something is getting better, after a harder stretch.' },
          { stage: 'going', say: 'There’s good reason to be hopeful, because something is starting to work.' },
        ],
        reversed: [
          { stage: 'hard', say: 'It’s hard to feel hopeful about something at the moment.' },
          { stage: 'stuck', say: 'Something was exciting at first, and now it’s just sitting there.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'There’s plenty of wishing, and nobody’s picked a next step.' },
          { kind: 'holding', say: 'The old way feels safer, so it keeps coming back.' },
        ],
        reversed: [
          { kind: 'tired', say: 'Everybody’s tired, so even the easy parts take longer.' },
          { kind: 'tired', say: 'It’s on somebody’s mind all day, so there’s no real rest from it.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say it, and say what you’d like to happen next.', 'Then people know what to do about it.', 'What would you like to happen next?'],
          waiting: ['Write down what you want from it, then do one thing toward it.', 'It helps to remember why it’s worth doing.', 'What do you want from it?'],
          toomuch: ['Keep the part you’re looking forward to, and cut one you aren’t.', 'It’s allowed to be that simple.', 'Which part are you looking forward to?'],
          unsure: ['Ask one question today, and try not to worry until you hear back.', 'That’s all that can be done about it today.'],
          holding: ['Make a new plan for next month, and put something you like in it.', 'It’s nice to have a plan you’re looking forward to.', 'What would you put in it?'],
          perfect: ['Make a list of the parts that are fine already.', 'It’s probably most of them.', 'Which parts are already fine?'],
          tired: ['Take tonight off, and ask somebody to do one part of it.', 'One part less makes the rest easier.', 'Which part would you hand over?'],
        },
        reversed: {
          unsaid: ['Start with one small, honest sentence.', 'That’s enough to begin, and the rest can follow.', 'What would that sentence be?'],
          waiting: ['Think of one time something like this worked, and do what you did then.', 'Then you don’t have to start from nothing.', 'What did you do that time?'],
          toomuch: ['Do one small part well and leave the rest.', 'The rest can wait a few days.', 'Which small part would you pick?'],
          unsure: ['Find one thing that’s definitely true, and write it down.', 'It gives you something to start from.', 'What do you know for sure?'],
          holding: ['Keep one good thing from before, and change the rest a little at a time.', 'That way it’ll still feel familiar.', 'Which good thing would you keep?'],
          perfect: ['Leave it as it is tonight.', 'If it still bothers you tomorrow, fix one thing.'],
          tired: ['Take ten quiet minutes today.', 'It isn’t much, but it’s a start.'],
        },
      },
    },
    { // 18
      name: 'The Moon',
      here: {
        upright: [
          { stage: 'stuck', say: 'It’s hard to see something clearly yet, so it isn’t moving.' },
          { stage: 'stuck', say: 'Something is half facts and half guessing, and it’s stuck in between.' },
        ],
        reversed: [
          { stage: 'going', say: 'Something is clearer than it was, and it’s going the right way.' },
          { stage: 'ending', say: 'The confusing part of something is over, and there isn’t much left to do.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsure', say: 'There are gaps in the story, and worry is filling them in.' },
          { kind: 'unsure', say: 'It’s easy to imagine the worst without the facts.' },
        ],
        reversed: [
          { kind: 'unsure', say: 'The facts and the guesses are getting mixed up.' },
          { kind: 'unsure', say: 'There’s no real answer yet, only guesses.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say it plainly. Hints don’t work on most people.', 'If it’s clear, nobody has to work out what you meant.', 'What’s the plainest way to say it?'],
          waiting: ['Do the next part, even if the rest isn’t clear.', 'You only need to see one step ahead.', 'What’s the next step?'],
          toomuch: ['Sleep on it before you agree to anything else.', 'Some of it won’t sound as good in the morning.'],
          unsure: ['Don’t decide tonight. Look into it in the morning.', 'Most things are easier to check in the daytime.'],
          holding: ['Try it a new way once, even if you’re not sure how it’ll go.', 'You’ll know more after one try.'],
          perfect: ['Sleep on it before you fix anything else.', 'It may look fine in the morning.'],
          tired: ['Go to bed early. It’ll look different tomorrow.', 'And if it doesn’t, you’ll at least have slept.'],
        },
        reversed: {
          unsaid: ['Say it out loud to yourself first, then to them.', 'It sounds less scary the second time.'],
          waiting: ['Pick the part that scares you least, and do that.', 'The scarier parts can wait until you’ve warmed up.', 'Which part scares you least?'],
          toomuch: ['Check what really has to be done this week. The list is probably shorter.', 'A lot of it only feels urgent.', 'What happens if the rest is late?'],
          unsure: ['Ask about it. The answer’s probably better than what you’re picturing.', 'And if it isn’t, at least you’ll know.'],
          holding: ['Ask someone if there’s still a reason to do it this way.', 'If nobody can think of one, that’s your answer.', 'Who would you ask first?'],
          perfect: ['Ask someone else which parts they’d change.', 'It’s probably fewer than you’d think.'],
          tired: ['Tell someone you’re worn out, and let them help.', 'They may not know unless you say so.', 'Who would you tell?'],
        },
      },
    },
    { // 19
      name: 'The Sun',
      here: {
        upright: [
          { stage: 'going', say: 'Something is going well, and most people would be happy with it.' },
          { stage: 'going', say: 'Something is going nicely, and there’s a lot in it to enjoy.' },
        ],
        reversed: [
          { stage: 'going', say: 'It may not feel like it, but something is going well.' },
          { stage: 'going', say: 'Something is going fine. It’s just a little flat at the moment.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'unsaid', say: 'Something small is wrong, and nobody wants to spoil the mood.' },
          { kind: 'toomuch', say: 'There’s so much going on that nobody’s checking the details.' },
        ],
        reversed: [
          { kind: 'unsure', say: 'Nobody’s checked how it’s really going, so it’s all guesses.' },
          { kind: 'unsaid', say: 'It’s hard to find a good time to bring it up.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Say hello first, then say what’s on your mind.', 'A friendly start makes the rest easier.'],
          waiting: ['Start with the part that’s fun.', 'There’s no rule that the boring part goes first.', 'Which part is the fun one?'],
          toomuch: ['Keep the part you enjoy and drop one you don’t.', 'It’s easier to keep going with less to do.', 'Which part would you gladly drop?'],
          unsure: ['Ask a direct question, and write down the answer.', 'Then you don’t have to go back over it later.', 'What would you ask?'],
          holding: ['Do it a new way, one you’ve always wanted to try.', 'This is as good a time as any.', 'What have you always wanted to try?'],
          perfect: ['Go and have some fun, and leave it alone for the day.', 'It doesn’t need you every day.'],
          tired: ['Spend an afternoon outside, and leave all of it at home.', 'You’ll come back to it in a better mood.', 'Where would you go?'],
        },
        reversed: {
          unsaid: ['Start with something nice, then get to the point.', 'Just don’t get stuck on the nice part.', 'What’s something nice you could start with?'],
          waiting: ['Do it badly and have some fun with it.', 'You can do it properly next time.'],
          toomuch: ['Pick one part for today, and take a proper lunch.', 'The rest can wait until after a break.'],
          unsure: ['Find one thing you can check today, and check it.', 'One thing you know is better than a day of wondering.', 'What could you check today?'],
          holding: ['Do one part of it differently, just for fun.', 'If that part goes better, change another one.', 'Which part would be fun to change?'],
          perfect: ['Check it once more, then leave it.', 'One check catches most of it.'],
          tired: ['Do one thing today only because you like it.', 'It can be tiny, like a good snack.', 'What’s something small you like doing?'],
        },
      },
    },
    { // 20
      name: 'Judgement',
      here: {
        upright: [
          { stage: 'ending', say: 'Something is almost settled, with only one part to go.' },
          { stage: 'new', say: 'Something is getting a second chance, so it’s starting over.' },
        ],
        reversed: [
          { stage: 'hard', say: 'Something from a while ago still isn’t sorted out, and it’s making things harder.' },
          { stage: 'stuck', say: 'Something old keeps coming back, even after it seemed finished.' },
        ],
      },
      snag: {
        upright: [
          { kind: 'waiting', say: 'It keeps getting put off until tomorrow, and then tomorrow comes.' },
          { kind: 'holding', say: 'The plan is to do it the same way as last time, and last time wasn’t great.' },
        ],
        reversed: [
          { kind: 'tired', say: 'It’s gotten to the point where rest feels like slacking off.' },
          { kind: 'waiting', say: 'It feels like there’s plenty of time, so it keeps slipping.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Call the person who most needs to know.', 'A call is quicker than working out the perfect message.', 'When are they usually free?'],
          waiting: ['Do one part of it today, even a short one.', 'Tomorrow it’ll be something you’re already doing.'],
          toomuch: ['Think ahead to next month, and do the part that’ll still matter then.', 'A lot of the rest will have sorted itself out.', 'What will still matter next month?'],
          unsure: ['Make the call that would settle it.', 'It may only take a few minutes.', 'Who would you call?'],
          holding: ['Pick a new way, and don’t be hard on yourself about the old one.', 'It probably made sense at the time.', 'What would you do differently this time?'],
          perfect: ['Hand it over as it is.', 'Once somebody else has it, it’s easier to stop.', 'Who gets it next?'],
          tired: ['Take the break, and don’t feel guilty about it.', 'That’s what breaks are for.'],
        },
        reversed: {
          unsaid: ['Say the awkward part first, and don’t apologize for it.', 'After that, there’s nothing left to dread.'],
          waiting: ['Do the next part before you think about it again.', 'There’s been enough thinking for now.'],
          toomuch: ['Move one thing to next week, and don’t add anything new.', 'Most things can wait a few days.', 'What could move to next week?'],
          unsure: ['Ask whoever’s in charge of it, even if you’ve asked before.', 'They may know more by now.'],
          holding: ['Pick the part that bothers you most, and do it another way.', 'The rest can stay the same for now.', 'Which part bothers you most?'],
          perfect: ['Stop checking how good it is, and let it be finished.', 'Nobody else is keeping score.'],
          tired: ['Go easy on yourself today. It’s fine if not much gets done.', 'Being hard on yourself won’t make it go any faster.'],
        },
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
          { kind: 'unsure', say: 'It isn’t clear what happens next, and nobody’s asked.' },
          { kind: 'toomuch', say: 'People keep asking for a bit more, and nobody’s said no.' },
        ],
        reversed: [
          { kind: 'perfect', say: 'It keeps getting touched up, so it never gets shown to anyone.' },
          { kind: 'toomuch', say: 'There’s always one more part to add, so it keeps getting bigger.' },
        ],
      },
      try: {
        upright: {
          unsaid: ['Tell the person it affects most.', 'They’d want to hear it from you.', 'How do you think they’ll take it?'],
          waiting: ['Decide what finished looks like, then do the next piece.', 'It’s easier to walk toward something you can picture.', 'What does finished look like?'],
          toomuch: ['Finish one part completely before starting another.', 'It’s nice to be able to cross something off.', 'Which part would you finish first?'],
          unsure: ['Write down everything that’s known so far. See what’s missing.', 'There may only be one or two gaps.', 'What’s still missing?'],
          holding: ['Finish up with the old way, and tell people you’re changing it.', 'They’ll help you stick to it.', 'Who would you tell?'],
          perfect: ['Decide what “done” means, and stop when it gets there.', 'Otherwise there’s always one more thing.', 'How close is it already?'],
          tired: ['Count what’s done so far, and rest before the next part.', 'It’s probably more than it feels like.', 'What’s done already?'],
        },
        reversed: {
          unsaid: ['Say the one thing that’s been left out.', 'It’s probably the part people need most.', 'Who needs to hear it most?'],
          waiting: ['Do the smallest part that’s left.', 'Then there’s one part less.', 'What’s the smallest part left?'],
          toomuch: ['Stop adding to it. Finish what’s there.', 'What’s there is probably enough.'],
          unsure: ['Pick the one question that bothers you most, and ask it.', 'The smaller ones can wait.', 'Which question bothers you most?'],
          holding: ['Change one part of the old way now, and another next week.', 'A slow change is easier to keep.', 'Which part goes first?'],
          perfect: ['Call this version the last one.', 'If something’s really wrong, somebody will say so.'],
          tired: ['Stop for today, and ask someone to help tomorrow.', 'It’s fine to leave it half done overnight.'],
        },
      },
    },
  ],
  // The first two cards as one thought: the stage, then the trouble.
  together: {
    new: {
      unsaid: [
        'Something new has been on your mind, and there’s a part of it that hasn’t been said yet. It’s early, so nobody will mind if it comes out a bit rough.',
        'You’re near the start of something, and it would be easier if it were out in the open. It doesn’t have to be all worked out before you bring it up.',
      ],
      waiting: [
        'Something new has been on your mind, and the first step keeps getting pushed back. It can be a very small step.',
        'There’s something you’d like to start, but it never feels like quite the right time. Most things start before anyone feels ready.',
      ],
      toomuch: [
        'Something new has been on your mind, but there’s already a lot going on around it. Starting with just one piece is still starting.',
        'You’re near the start of something, and there’s already a lot to keep track of. It can stay small for a while.',
      ],
      unsure: [
        'Something new has been on your mind, and there’s a lot about it that nobody knows yet. That’s normal this early, and it gets clearer.',
        'You’re near the start of something, and it’s mostly questions so far. The answers usually come once it’s going.',
      ],
      holding: [
        'Something new has been on your mind, but the old way of doing things keeps getting in. It’s early enough to do it differently.',
        'You’re near the start of something, but the old habits make it harder to begin. It’s okay if it takes a few tries.',
      ],
      perfect: [
        'Something new has been on your mind, and it’s already being held to a high standard. It’s allowed to be a bit messy at the start.',
        'You’re near the start of something, and there’s already pressure to get it right. Everybody’s bad at things when they’re new.',
      ],
      tired: [
        'Something new has been on your mind, but there isn’t much energy to start it with. It’s okay to rest first. The idea will keep.',
        'There’s something you’d like to start, and it’s come along at a tiring time. Going slowly is fine.',
      ],
    },
    going: {
      unsaid: [
        'Something’s been going well, but there’s a part of it that hasn’t been said. Bringing it up won’t undo the good parts.',
        'What’s on your mind is mostly good, with one quiet thing underneath. It’s okay to like how it’s going and still have something to say.',
      ],
      waiting: [
        'Something’s been going well, but it’s waiting on one more step. It’s in good shape, so that step may be easier than it looks.',
        'What’s on your mind is mostly good, and it’s only waiting on the next part. It looks ready, whenever you want to start.',
      ],
      toomuch: [
        'Something’s been going well, and more keeps getting added to it. It could stay the size it is now and still be good.',
        'What’s on your mind is mostly good, but it’s a lot to keep up with. Even a good thing can be too much in one week.',
      ],
      unsure: [
        'Something’s been going well, but there’s a question in the back of your mind about it. You can ask about it and still enjoy the rest.',
        'What’s on your mind is mostly good, except for the part nobody’s sure about. It makes sense to want to know.',
      ],
      holding: [
        'Something’s been going well, but part of it is still done the old way. That part can change without touching the good parts.',
        'What’s on your mind is mostly good, and it’s ready for a small change. That doesn’t mean the old way was wrong.',
      ],
      perfect: [
        'Something’s been going well, but it’s hard to see that when you’re looking at the small stuff. From a few steps back, it probably looks good.',
        'What’s on your mind is mostly good, even if it doesn’t feel good enough. It probably looks better to everyone else.',
      ],
      tired: [
        'Something’s been going well, but it’s been taking a lot of energy to keep it that way. It’s okay to be proud of it and tired of it.',
        'What’s on your mind is mostly good, and it still wears you out. Something can go well and need a break.',
      ],
    },
    hard: {
      unsaid: [
        'Something’s been weighing on you lately, and it’s harder when nobody’s talking about it. It’s okay to say it’s been hard.',
        'There’s something hard on your mind, and not everybody knows about it. It might feel lighter once somebody does.',
      ],
      waiting: [
        'Something’s been weighing on you lately, and putting it off hasn’t made it any lighter. Doing a little of it might.',
        'There’s something hard on your mind, and it makes sense that it keeps getting left for later. A small start still counts.',
      ],
      toomuch: [
        'Something’s been weighing on you lately, and there’s a lot to do at once. Nobody could get to all of that in one week.',
        'There’s something hard on your mind, and there’s a lot of it to keep track of. Some of it can wait.',
      ],
      unsure: [
        'Something’s been weighing on you lately, and not knowing makes it worse. You can say you don’t know yet. Most people will understand.',
        'There’s something hard on your mind, and nobody seems to have the full story. Some of it may turn out better than it looks.',
      ],
      holding: [
        'Something’s been weighing on you lately, and the old way of handling it isn’t helping much. It’s okay to want something different.',
        'There’s something hard on your mind, and the way it’s being done makes it harder. You’re allowed to change that.',
      ],
      perfect: [
        'Something’s been weighing on you lately, and trying to get it exactly right adds to it. It doesn’t have to be perfect.',
        'There’s something hard on your mind, and it’s being held to a very high standard. When something’s hard, just getting it done is enough.',
      ],
      tired: [
        'Something’s been weighing on you lately, and it’s wearing you out. It’s okay to say so, and it’s okay to rest.',
        'There’s something hard on your mind, and it’s been a tiring time. You don’t have to carry all of it this week.',
      ],
    },
    stuck: {
      unsaid: [
        'Something’s been stuck lately, and part of the reason is that nobody’s talked about it. Somebody has to bring it up first, and it could be you.',
        'What’s on your mind hasn’t moved in a while, and there’s something about it that still needs saying. Once it’s said, the rest should be easier.',
      ],
      waiting: [
        'Something’s been stuck lately, and it’s gotten easy to leave it there. Even after a long wait, it can start again.',
        'What’s on your mind hasn’t moved in a while, and it’s hard to say when it will. The next step can be a small one.',
      ],
      toomuch: [
        'Something’s been stuck lately, and with so much else going on, that’s no surprise. Putting a few things down would help.',
        'What’s on your mind hasn’t moved in a while, and there’s a lot still to do on it. It doesn’t all have to be done at once.',
      ],
      unsure: [
        'Something’s been stuck lately, because it’s hard to decide much without the facts. It’s okay not to know yet.',
        'What’s on your mind hasn’t moved in a while, and there’s still something to find out. One answer could be enough to get it going.',
      ],
      holding: [
        'Something’s been stuck lately, and doing it the usual way hasn’t helped. Trying another way once wouldn’t hurt.',
        'What’s on your mind hasn’t moved in a while, and the old way isn’t helping it along. Some of that can go now.',
      ],
      perfect: [
        'Something’s been stuck lately, and trying to get every part right makes it harder to move. Good enough is fine for most of it.',
        'What’s on your mind hasn’t moved in a while, and the small details are holding it up. Most of them can wait.',
      ],
      tired: [
        'Something’s been stuck lately, and there isn’t much energy left to push it. It’s okay to stop pushing for a bit.',
        'What’s on your mind hasn’t moved in a while, and it’s hard to push it along without enough rest. A break might do more than another try.',
      ],
    },
    ending: {
      unsaid: [
        'Something’s been weighing on you lately, but it’s close to being settled. It’s okay to say it’s been hard.',
        'What’s on your mind is nearly over, but there’s one thing left to say. It’s okay to say it now, even this late.',
      ],
      waiting: [
        'Something’s been on your mind lately, and it’s nearly done, but the last bit keeps getting left. It’s only a small bit, and then you can stop thinking about it.',
        'What’s on your mind is nearly over, and it only needs one more push. After that, you can put it down.',
      ],
      toomuch: [
        'Something’s been on your mind lately, and it’s hard to finish it with so much going on. The last part can wait for a quieter day.',
        'What’s on your mind is nearly over, but there’s still a lot going on around it. The last part can be done one piece at a time.',
      ],
      unsure: [
        'Something’s been on your mind lately, and it’s close to over, apart from one thing that still isn’t clear. It’s worth asking now, before it’s finished.',
        'What’s on your mind is nearly over, but it’s still hard to tell what’s true. It’ll be easier to put down once you know.',
      ],
      holding: [
        'Something’s been on your mind lately, and it’s nearly done, but the old way is hard to let go of. It’s okay to miss it a little.',
        'What’s on your mind is nearly over, and some of the old way can end along with it. The good parts can stay.',
      ],
      perfect: [
        'Something’s been on your mind lately, and it’s nearly done, except that it never feels quite finished. It’s okay to leave it as it is.',
        'What’s on your mind is nearly over, and the last little fixes are keeping it open. It’s allowed to be finished without being perfect.',
      ],
      tired: [
        'Something’s been weighing on you lately, but it’s nearly over. It’s okay to be tired after getting it this far.',
        'What’s on your mind is nearly over, and getting here took a lot out of you. The last part can go slowly.',
      ],
    },
    shared: {
      unsaid: [
        'Something’s been on your mind lately, and it involves other people, but it hasn’t really been talked about. They may be waiting for somebody to say it first.',
        'What’s on your mind isn’t only about you, and somebody else has a side to it too. They might be relieved if you brought it up.',
      ],
      waiting: [
        'Something’s been on your mind lately, and it involves other people, and that’s partly why it keeps getting put off. Agreeing on one next step would help.',
        'What’s on your mind isn’t only up to you, and that makes it easy to put off. Somebody else may be glad you started.',
      ],
      toomuch: [
        'Something’s been on your mind lately, and it’s a lot to take on at once. Other people are part of it, and they may be glad to help.',
        'What’s on your mind involves other people, and it keeps getting bigger. Some of it can be shared, and some of it can wait.',
      ],
      unsure: [
        'Something’s been on your mind lately, and it involves other people, but nobody has all the facts. Somebody else may know the part that’s missing.',
        'What’s on your mind isn’t only about you, and it’s hard to know what’s true from one side. Hearing the other side would help.',
      ],
      holding: [
        'Something’s been on your mind lately, and it involves other people, who are used to it being done a certain way. You can suggest another, and see what they say.',
        'What’s on your mind isn’t only about you, and the old way may not suit anyone anymore. The others might be ready for a change too.',
      ],
      perfect: [
        'Something’s been on your mind lately, and it involves other people, but they probably aren’t checking it as closely as you’d think. Good enough will do.',
        'What’s on your mind isn’t only yours, and it doesn’t have to be perfect for everyone. They’d probably be happy with less.',
      ],
      tired: [
        'Something’s been on your mind lately, and it involves other people, but the work hasn’t been shared out evenly. You can tell them it’s a lot.',
        'What’s on your mind involves somebody else too, and it’s a lot for one person to sort out. It’s okay to say it’s been tiring.',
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
      lead: 'Since it’s about somebody,',
      lines: {
        unsaid: [
          'Tell them in person if you can, somewhere you can both sit down.',
          'Pick a time when neither of you is in a hurry.',
          'If it’s hard to begin, try “Can I tell you something?”',
        ],
        waiting: [
          'Suggest a day and a place. That’s better than “sometime.”',
          'They might be waiting too. One of you has to text first.',
          'Tell them what you’re planning, so they can ask how it went.',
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
      lead: 'As for the decision,',
      lines: {
        unsaid: [
          'If it affects somebody else, talk to them before you pick.',
          'Tell one person where you are with it, and why.',
          'If it’s already decided, tell people soon, and tell them why.',
        ],
        waiting: [
          'Give yourself until the end of the week, then go with whichever one is ahead.',
          'If you can, try one option for a few days first.',
          'There may be more than one good choice. Pick one and see.',
        ],
        toomuch: [
          'If two choices are close, pick the one that’s less work.',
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
          'It can wait until the weekend. It’s easier to choose when you’re not tired.',
        ],
      },
    },
    me: {
      label: 'me',
      lead: '',
      lines: {
        unsaid: [
          'Write down the one sentence you most need to say.',
          'If you’re nervous, practice on a friend first.',
          'Tell somebody who’ll just listen for a bit.',
        ],
        waiting: [
          'Ten minutes on it would be enough for one evening.',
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
          'Pick one evening this week to try it a new way.',
          'It’s fine if the new way takes a while to get used to.',
        ],
        perfect: [
          'Decide what good enough looks like, and stop there.',
          'Pick one thing tonight that’s already good enough, and leave it alone.',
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
  // How every reading ends, so all three cards are in it. {card} is the third one.
  start: [
    'The advice from {card} is a good place to start.',
    'If you only do one thing about it, try the advice from {card}.',
    'When you’re ready, go with the advice from {card}.',
    'For now, the advice from {card} is enough to go on.',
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
