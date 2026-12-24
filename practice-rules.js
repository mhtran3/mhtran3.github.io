/* How the practice page decides what comes next. No page code in here, so it can be tested alone.
   A try is { id, skill, level, right, secs }. */
(function (root) {
  'use strict';
  var TARGET = 71;      // seconds per question on the SAT's reading and writing section (64 min, 54 questions)
  var SLOW = 1.1;       // more than this much over the target counts as slow
  var RUSHED = 8;       // a miss faster than this was probably a guess
  var ROUNDS = 8;       // questions after the first check
  var CAP = 4;          // most follow-ups one topic can take
  var NAMES = { 1: 'easy', 2: 'medium', 3: 'hard' };

  function pace(t) {
    if (t.right) return t.secs > TARGET * SLOW ? 'slow' : 'good';
    return t.secs < RUSHED ? 'rushed' : 'missed';
  }

  // What one try says about a topic, from 0 to 1. A hard question answered well says more than an easy
  // one, and missing an easy one says more than missing a hard one.
  function worth(t) {
    if (!t.right) return [0, 0, 0.15, 0.3][t.level];
    return [0, 0.7, 0.85, 1][t.level] - (pace(t) === 'slow' ? 0.25 : 0);
  }

  // Recent tries count more. Every topic starts from the middle so one answer can't swing it all the way.
  function strength(tries) {
    var sum = 0.5, weight = 1, w = 1;
    for (var i = tries.length - 1; i >= 0; i--, w *= 0.8) { sum += worth(tries[i]) * w; weight += w; }
    return sum / weight;
  }

  // The level the next question in a topic should have.
  function nextLevel(tries) {
    if (!tries.length) return 2;
    var last = tries[tries.length - 1], p = pace(last);
    if (p === 'good') return Math.min(3, last.level + 1);
    if (p === 'missed') return Math.max(1, last.level - 1);
    return last.level;
  }

  function of(log, skill) { return log.filter(function (t) { return t.skill === skill; }); }

  function lower(name) { return name.charAt(0).toLowerCase() + name.slice(1); }

  function reason(skill, tries, level, others) {
    var last = tries[tries.length - 1], p = pace(last), name = lower(skill.name);
    var first = {
      good: 'You got the last question on ' + name + ' at a good pace',
      slow: 'You got the last question on ' + name + ', but it took ' + last.secs + ' seconds',
      missed: 'You missed the last question on ' + name,
      rushed: 'You missed the last question on ' + name + ' in ' + last.secs + ' seconds, which looks like a rushed guess'
    }[p];
    var want = nextLevel(tries);
    var then = level !== want ? '. There are no more ' + NAMES[want] + ' ones left, so this one is ' + NAMES[level] + '.'
      : level > last.level ? ', so this one is harder.'
      : level < last.level ? ', so this one is easier.'
        : ', so this one stays at ' + NAMES[level] + '.';
    return first + then + (others ? ' ' + others : '');
  }

  // Returns { q, why, part } or null when the session is over.
  function pick(set, log) {
    var skills = set.skills, seen = {};
    log.forEach(function (t) { seen[t.id] = true; });
    var left = function (skill, level) {
      return set.questions.filter(function (q) { return q.skill === skill && q.level === level && !seen[q.id]; });
    };
    // First, one medium question from each topic.
    for (var i = 0; i < skills.length; i++) {
      if (!of(log, skills[i].id).length && left(skills[i].id, 2).length) {
        return { q: left(skills[i].id, 2)[0], part: 'check', why: 'Everyone starts with one medium question from each topic.' };
      }
    }
    if (log.length >= skills.length + ROUNDS) return null;
    var a = log[log.length - 1], b = log[log.length - 2];
    var resting = a && b && a.skill === b.skill ? a.skill : '';
    var options = skills.map(function (s) {
      var tries = of(log, s.id), want = nextLevel(tries), level = 0;
      [want, want - 1, want + 1].some(function (l) { if (l > 0 && l < 4 && left(s.id, l).length) { level = l; return true; } return false; });
      return { skill: s, tries: tries, level: level, strength: strength(tries), last: log.map(function (t) { return t.skill; }).lastIndexOf(s.id) };
    }).filter(function (o) { return o.level && o.tries.length && o.tries.length <= CAP; });
    options.sort(function (x, y) { return x.strength - y.strength || x.last - y.last; });
    var ready = options.filter(function (o) { return o.skill.id !== resting; });
    var best = ready[0] || options[0];
    if (!best) return null;
    var note = options[0] !== best ? 'The last two were both on ' + lower(options[0].skill.name) + ', so that topic gets a break.' : '';
    return { q: left(best.skill.id, best.level)[0], part: 'practice', why: reason(best.skill, best.tries, best.level, note) };
  }

  // A made-up student for the sample run: fine at joining sentences, slow at transitions, weak at pronouns.
  function sample(q, set) {
    var spot = set.skills.map(function (s) { return s.id; }).indexOf(q.skill);
    var ability = [3, 2, 1, 3][spot % 4], slow = spot % 4 === 3;
    var right = q.level <= ability;
    var secs = (slow ? 84 : 34) + q.level * 7 + q.text.length % 9;
    return { choice: right ? q.answer : (q.answer === 0 ? 1 : 0), secs: secs };
  }

  root.PracticeRules = { TARGET: TARGET, ROUNDS: ROUNDS, NAMES: NAMES, pace: pace, strength: strength, nextLevel: nextLevel, pick: pick, sample: sample, of: of };
})(typeof module === 'object' && module.exports ? module.exports : window);
