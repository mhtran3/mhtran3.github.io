/* The SAT practice page: shows the questions, keeps time, and draws each topic as it goes.
   Which question comes next is decided in practice-rules.js. Nothing is stored or sent. */
(function () {
  'use strict';
  var set = window.PRACTICE, R = window.PracticeRules;
  var $ = function (id) { return document.getElementById(id); };
  if (!set || !set.questions.length) { $('no-questions').hidden = false; return; }

  var desk = $('desk'), sheet = $('sheet'), topics = $('topics');
  var log = [], now = null, chosen = -1, watching = false, playing = false, timer = 0;
  var spent = 0, since = 0;                       // the clock only runs while the page is in view
  var total = set.skills.length + R.ROUNDS;
  var STEP = 2600;                                // how long the sample run rests on each question

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function button(text, main, act) {
    var b = el('button', main ? 'main' : '', text);
    b.type = 'button';
    b.addEventListener('click', act);
    return b;
  }
  // [[underlined]] and *italic* are the only marks a question can have.
  function marked(text) {
    var p = el('p', 'passage');
    text.split(/(\[\[.*?\]\]|\*.*?\*)/).forEach(function (bit) {
      if (bit.slice(0, 2) === '[[') p.appendChild(el('u', '', bit.slice(2, -2)));
      else if (bit.length > 2 && bit[0] === '*') p.appendChild(el('i', '', bit.slice(1, -1)));
      else p.appendChild(document.createTextNode(bit));
    });
    return p;
  }
  function skillOf(id) { return set.skills.filter(function (s) { return s.id === id; })[0]; }

  function startClock() { spent = 0; since = document.hidden ? 0 : Date.now(); }
  function stopClock() { if (since) spent += Date.now() - since; since = 0; return Math.max(1, Math.round(spent / 1000)); }
  document.addEventListener('visibilitychange', function () {
    if (!now || now.done || watching) return;
    if (document.hidden) { if (since) spent += Date.now() - since; since = 0; } else since = Date.now();
  });

  // Each topic is a small track: left to right is the order, up and down is how hard the question was.
  function draw() {
    topics.textContent = '';
    $('progress-title').textContent = watching ? 'The sample student’s topics' : 'Your topics';
    var X = function (i) { return 62 + i * 46; }, Y = function (level) { return 66 - (level - 1) * 26; };
    set.skills.forEach(function (s) {
      var tries = R.of(log, s.id), live = now && !now.done && now.q.skill === s.id;
      var box = el('div', 'topic'), head = el('div', 'topic-head');
      head.appendChild(el('b', '', s.name));
      var right = tries.filter(function (t) { return t.right; }).length;
      head.appendChild(el('span', '', tries.length ? right + ' of ' + tries.length + ' right' : 'Not tried yet'));
      box.appendChild(head);
      var words = tries.map(function (t) { return R.NAMES[t.level] + ', ' + { good: 'right', slow: 'right but slow', missed: 'missed', rushed: 'missed' }[R.pace(t)]; });
      var svg = '<svg viewBox="0 0 280 78" role="img" aria-label="' + (words.length ? 'In order: ' + words.join('; ') : 'No questions yet') + '">';
      [3, 2, 1].forEach(function (l) {
        svg += '<text x="0" y="' + (Y(l) + 4) + '">' + { 1: 'Easy', 2: 'Medium', 3: 'Hard' }[l] + '</text><path class="rail" d="M46 ' + Y(l) + 'H280"/>';
      });
      if (tries.length > 1) svg += '<path class="path" d="M' + tries.map(function (t, i) { return X(i) + ' ' + Y(t.level); }).join('L') + '"/>';
      tries.forEach(function (t, i) {
        var x = X(i), y = Y(t.level), p = R.pace(t);
        svg += p === 'good' ? '<circle class="m-good" cx="' + x + '" cy="' + y + '" r="6.5"/>'
          : p === 'slow' ? '<circle class="m-slow" cx="' + x + '" cy="' + y + '" r="5.5"/>'
            : '<path class="m-miss" d="M' + (x - 5) + ' ' + (y - 5) + 'l10 10m0-10l-10 10"/>';
      });
      if (live) svg += '<circle class="now" cx="' + X(tries.length) + '" cy="' + Y(now.q.level) + '" r="6.5"/>';
      var holder = el('div'); holder.innerHTML = svg + '</svg>';
      box.appendChild(holder.firstChild);
      topics.appendChild(box);
    });
  }

  function home() {
    clearTimeout(timer); log = []; now = null; watching = playing = false;
    sheet.textContent = '';
    var box = el('div', 'start');
    box.appendChild(el('h2', '', total + ' grammar questions'));
    box.appendChild(el('p', '', 'It takes about ten minutes. Each question is timed, and the clock stops if you switch tabs. Your answers stay on this page and disappear when you close it.'));
    box.appendChild(el('p', '', 'If you’d rather see it work first, watch a made-up student go through it.'));
    var row = el('div', 'actions');
    row.appendChild(button('Start', true, function () { begin(false); }));
    row.appendChild(button('Watch a sample student', false, function () { begin(true); }));
    box.appendChild(row); sheet.appendChild(box);
    draw();
  }

  function begin(sample) { log = []; watching = playing = sample; next(true); }

  function next(focus) {
    clearTimeout(timer);
    var n = R.pick(set, log);
    if (!n) { finish(focus); return; }
    now = { q: n.q, why: n.why, done: false }; chosen = -1;
    ask();
    if (focus) sheet.focus({ preventScroll: true });
    if (focus && sheet.getBoundingClientRect().top < 0) sheet.scrollIntoView();
    if (watching) answer(); else startClock();
  }

  function ask() {
    var q = now.q;
    sheet.textContent = '';
    var top = el('div', 'sheet-top');
    top.appendChild(el('span', '', 'Question ' + (log.length + 1) + ' of ' + total));
    top.appendChild(el('span', '', skillOf(q.skill).name + ', ' + R.NAMES[q.level]));
    sheet.appendChild(top);
    var why = now.why;
    if (watching) why = why.replace(/^You /, 'They ').replace('Everyone starts', 'They start');
    sheet.appendChild(el('p', 'sheet-why', why));
    sheet.appendChild(marked(q.text));
    var form = el('form'), group = el('fieldset', 'choices');
    group.appendChild(el('legend', '', 'Choose the best version of the underlined part.'));
    q.choices.forEach(function (c, i) {
      var label = el('label', 'choice'), input = el('input');
      input.type = 'radio'; input.name = 'choice'; input.value = i;
      input.addEventListener('change', function () {
        chosen = i; check.disabled = false;
        group.querySelectorAll('.choice').forEach(function (l, j) { l.classList.toggle('picked', j === i); });
      });
      label.appendChild(input); label.appendChild(el('b', '', 'ABCD'[i])); label.appendChild(el('span', '', c)); label.appendChild(el('small'));
      group.appendChild(label);
    });
    form.appendChild(group);
    var row = el('div', 'actions'), check = el('button', 'main', 'Check answer');
    check.type = 'submit'; check.disabled = true;
    if (!watching) row.appendChild(check);
    form.appendChild(row);
    form.addEventListener('submit', function (e) { e.preventDefault(); if (!now.done && chosen >= 0) answer(); });
    sheet.appendChild(form);
    draw();
  }

  function answer() {
    var q = now.q, secs;
    if (watching) { var s = R.sample(q, set); chosen = s.choice; secs = s.secs; } else secs = stopClock();
    var t = { id: q.id, skill: q.skill, level: q.level, right: chosen === q.answer, secs: secs };
    log.push(t); now.done = true;
    var group = sheet.querySelector('.choices');
    group.classList.add('done');
    group.querySelectorAll('.choice').forEach(function (l, i) {
      var input = l.querySelector('input'); input.disabled = true; input.checked = i === chosen;
      if (i === q.answer) { l.classList.add('right'); l.querySelector('small').textContent = 'Correct answer'; }
      else if (i === chosen) { l.classList.add('wrong'); l.querySelector('small').textContent = watching ? 'Their answer' : 'Your answer'; }
    });
    var out = el('div', 'outcome'), first = el('p'), p = R.pace(t);
    first.appendChild(el('strong', '', t.right ? 'Right' : 'Not quite'));
    first.appendChild(document.createTextNode(', in ' + secs + (secs === 1 ? ' second.' : ' seconds.') + (p === 'slow' ? ' That’s slower than the test allows on average.' : '')));
    out.appendChild(first);
    out.appendChild(el('p', '', q.why));
    out.appendChild(el('p', 'from', 'Question and explanation by ' + set.credit + ', from ' + set.source + ', page ' + q.page + '.'));
    var row = sheet.querySelector('.actions');
    row.textContent = '';
    row.before(out);
    var last = !R.pick(set, log), go = button(last ? 'See how it went' : 'Next question', true, function () { next(true); });
    row.appendChild(go);
    if (watching) {
      var pause = button(playing ? 'Pause' : 'Play', false, function () {
        playing = !playing; pause.textContent = playing ? 'Pause' : 'Play';
        clearTimeout(timer); if (playing) timer = setTimeout(next, 600);
      });
      row.appendChild(pause);
      row.appendChild(button('Skip to the end', false, function () {
        clearTimeout(timer);
        for (var n; (n = R.pick(set, log));) { var s = R.sample(n.q, set); log.push({ id: n.q.id, skill: n.q.skill, level: n.q.level, right: s.choice === n.q.answer, secs: s.secs }); }
        finish(true);
      }));
      if (playing) timer = setTimeout(next, STEP);
    } else {
      out.tabIndex = -1; out.style.outline = 'none'; out.focus({ preventScroll: true });
      if (go.getBoundingClientRect().bottom > innerHeight) go.scrollIntoView({ block: 'end' });
    }
    draw();
  }

  function finish(focus) {
    clearTimeout(timer); now = null;
    sheet.textContent = '';
    var box = el('div', 'finish'), who = watching ? 'They' : 'You';
    var right = log.filter(function (t) { return t.right; }).length;
    var average = Math.round(log.reduce(function (a, t) { return a + t.secs; }, 0) / log.length);
    box.appendChild(el('h2', '', who + ' got ' + right + ' of ' + log.length + ' right'));
    box.appendChild(el('p', '', 'The average was ' + average + ' seconds a question. The questions got harder or easier along the way, so the topics say more than the total does.'));
    var ranked = set.skills.map(function (s) { var t = R.of(log, s.id); return { s: s, t: t, v: R.strength(t) }; }).sort(function (a, b) { return a.v - b.v; });
    var low = ranked[0], missed = low.t.filter(function (t) { return !t.right; }).length;
    var slow = set.skills.filter(function (s) { return R.of(log, s.id).filter(function (t) { return R.pace(t) === 'slow'; }).length > 1; });
    if (missed) box.appendChild(el('p', '', 'Start with ' + low.s.name.toLowerCase() + ': ' + (watching ? 'they' : 'you') + ' missed ' + missed + ' of ' + low.t.length + '. In ' + set.credit + '’s workbook that’s the chapter called “' + low.s.chapter + '.”'));
    else box.appendChild(el('p', '', 'No topic stood out as weak in this set.'));
    slow.forEach(function (s) { if (s !== low.s || !missed) box.appendChild(el('p', '', s.name + ' came out right but slow, so timed practice would help more there than new rules.')); });
    var row = el('div', 'actions');
    if (watching) { row.appendChild(button('Try it yourself', true, function () { begin(false); })); row.appendChild(button('Back to the start', false, home)); }
    else { row.appendChild(button('Start over', true, home)); }
    box.appendChild(row); sheet.appendChild(box);
    if (focus) sheet.focus({ preventScroll: true });
    if (focus && sheet.getBoundingClientRect().top < 0) sheet.scrollIntoView();
    draw();
  }

  $('credit').textContent = 'The questions and explanations are by ' + set.credit + ', from ' + set.source + '. The easy, medium, and hard levels were added for this page.';
  desk.hidden = false;
  home();
})();
