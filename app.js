(function () {
  'use strict';

  var LECS = window.APP_DATA.lectures;
  var KEY = 'computers-mcq-v1';
  var INTRO_KEY = 'computers-mcq-intro-v1';

  var state = {
    view: 'home',
    lec: null,
    lastLec: null,
    answers: {},   // { lecId: { questionIndex: chosenIndex } }
    cur: {},       // { lecId: questionIndex }
    filter: 'all'
  };

  var el = {
    tabHome: document.getElementById('tabHome'),
    tabQuiz: document.getElementById('tabQuiz'),
    tabMistakes: document.getElementById('tabMistakes'),
    badge: document.getElementById('mistakeBadge'),
    counter: document.getElementById('counter'),
    answered: document.getElementById('answeredCount'),
    progress: document.getElementById('progressFill'),
    homeView: document.getElementById('homeView'),
    homeSummary: document.getElementById('homeSummary'),
    lectureList: document.getElementById('lectureList'),
    quizView: document.getElementById('quizView'),
    qChip: document.getElementById('qChip'),
    qLec: document.getElementById('qLec'),
    qDerived: document.getElementById('qDerived'),
    qText: document.getElementById('qText'),
    options: document.getElementById('options'),
    feedback: document.getElementById('feedback'),
    qNote: document.getElementById('qNote'),
    study: document.getElementById('studyBlock'),
    terms: document.getElementById('termsList'),
    explain: document.getElementById('explainText'),
    mistakesView: document.getElementById('mistakesView'),
    mistakesSummary: document.getElementById('mistakesSummary'),
    mistakeFilters: document.getElementById('mistakeFilters'),
    mistakesList: document.getElementById('mistakesList'),
    navbar: document.getElementById('navbar'),
    prev: document.getElementById('prevBtn'),
    next: document.getElementById('nextBtn'),
    aboutBtn: document.getElementById('aboutBtn'),
    aboutBtnHome: document.getElementById('aboutBtnHome'),
    clearBtn: document.getElementById('clearBtn'),
    clearBtnHome: document.getElementById('clearBtnHome'),
    modal: document.getElementById('clearModal'),
    cancelClear: document.getElementById('cancelClear'),
    confirmClear: document.getElementById('confirmClear'),
    toast: document.getElementById('toast'),
    intro: document.getElementById('introModal'),
    introOk: document.getElementById('introOk'),
    about: document.getElementById('aboutModal'),
    aboutClose: document.getElementById('aboutClose'),
    aboutShowIntro: document.getElementById('aboutShowIntro')
  };

  function clamp(n, lo, hi) { return Math.min(Math.max(n, lo), hi); }

  function byId(id) {
    for (var i = 0; i < LECS.length; i++) { if (LECS[i].id === id) return LECS[i]; }
    return null;
  }

  function lecIndex(id) {
    for (var i = 0; i < LECS.length; i++) { if (LECS[i].id === id) return i; }
    return -1;
  }

  function shortName(lec) { return 'L' + lec.num; }

  function label(q, i) {
    var L = 'abcd'.charAt(i);
    if (q.ls === 'paren') return '(' + L.toUpperCase() + ')';
    if (q.ls === 'upper') return L.toUpperCase() + ')';
    return L + ')';
  }

  function ansOf(lec) { return state.answers[lec.id] || {}; }

  function answeredCount(lec) {
    var a = ansOf(lec), n = 0, k;
    for (k in a) { if (Object.prototype.hasOwnProperty.call(a, k)) n++; }
    return n;
  }

  function correctCount(lec) {
    var a = ansOf(lec), n = 0, k;
    for (k in a) {
      if (!Object.prototype.hasOwnProperty.call(a, k)) continue;
      var q = lec.q[+k];
      if (q && a[k] === q.a) n++;
    }
    return n;
  }

  function wrongItems(lec) {
    var a = ansOf(lec), out = [];
    lec.q.forEach(function (q, i) {
      var chosen = a[i];
      if (chosen !== undefined && chosen !== null && chosen !== q.a) {
        out.push({ lec: lec, idx: i, q: q, chosen: chosen });
      }
    });
    return out;
  }

  function totalQuestions() {
    var n = 0;
    LECS.forEach(function (l) { n += l.q.length; });
    return n;
  }

  function totalAnswered() {
    var n = 0;
    LECS.forEach(function (l) { n += answeredCount(l); });
    return n;
  }

  function totalCorrect() {
    var n = 0;
    LECS.forEach(function (l) { n += correctCount(l); });
    return n;
  }

  function totalWrong() {
    var n = 0;
    LECS.forEach(function (l) { n += wrongItems(l).length; });
    return n;
  }

  /* ---------------- storage ---------------- */

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify({
        v: 1, answers: state.answers, cur: state.cur, lastLec: state.lastLec
      }));
    } catch (e) { /* storage blocked: the app still works for this session */ }
  }

  function load() {
    var raw;
    try { raw = localStorage.getItem(KEY); } catch (e) { return; }
    if (!raw) return;
    var p;
    try { p = JSON.parse(raw); } catch (e) { return; }
    if (!p || typeof p !== 'object') return;

    if (p.answers && typeof p.answers === 'object') {
      LECS.forEach(function (lec) {
        var src = p.answers[lec.id];
        if (!src || typeof src !== 'object') return;
        var dst = {};
        Object.keys(src).forEach(function (k) {
          var i = parseInt(k, 10), v = src[k];
          if (isFinite(i) && i >= 0 && i < lec.q.length &&
              typeof v === 'number' && v >= 0 && v < lec.q[i].o.length) {
            dst[i] = v;
          }
        });
        state.answers[lec.id] = dst;
      });
    }

    if (p.cur && typeof p.cur === 'object') {
      LECS.forEach(function (lec) {
        var c = p.cur[lec.id];
        if (typeof c === 'number' && isFinite(c)) {
          state.cur[lec.id] = clamp(Math.floor(c), 0, lec.q.length - 1);
        }
      });
    }

    if (typeof p.lastLec === 'string' && byId(p.lastLec)) state.lastLec = p.lastLec;
  }

  /* ---------------- shared bits ---------------- */

  var toastTimer = null;
  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.hidden = true; }, 2200);
  }

  function lockScroll(on) { document.body.classList.toggle('is-locked', on); }

  function updateBadge() {
    var n = totalWrong();
    el.badge.textContent = String(n);
    el.badge.style.display = n ? '' : 'none';
  }

  function setTabs(active) {
    el.tabHome.classList.toggle('is-active', active === 'home');
    el.tabQuiz.classList.toggle('is-active', active === 'quiz');
    el.tabMistakes.classList.toggle('is-active', active === 'mistakes');
  }

  /* ---------------- home ---------------- */

  function renderHome() {
    state.view = 'home';
    el.homeView.hidden = false;
    el.quizView.hidden = true;
    el.mistakesView.hidden = true;
    el.navbar.style.display = 'none';
    setTabs('home');

    var total = totalQuestions();
    var ans = totalAnswered();
    var corr = totalCorrect();
    el.counter.textContent = LECS.length + ' محاضرات · ' + total + ' سؤال';
    el.answered.textContent = ans + ' مُجاب · ' + corr + ' صح';
    el.progress.style.width = (total ? (ans / total) * 100 : 0) + '%';
    el.homeSummary.textContent = ans
      ? 'كمّلت ' + ans + ' من ' + total + ' سؤال. اضغط على أي محاضرة تكملها.'
      : 'اختار محاضرة وابدأ. إجاباتك بتتحفظ لوحدها على الجهاز.';

    el.lectureList.innerHTML = '';
    LECS.forEach(function (lec) {
      var n = lec.q.length;
      var a = answeredCount(lec);
      var w = wrongItems(lec).length;
      var cur = state.cur[lec.id] || 0;

      var card = document.createElement('div');
      card.className = 'lec';

      var main = document.createElement('button');
      main.type = 'button';
      main.className = 'lec-main';

      var top = document.createElement('span');
      top.className = 'lec-top';
      var title = document.createElement('span');
      title.className = 'lec-title';
      title.appendChild(document.createTextNode('المحاضرة '));
      var num = document.createElement('bdi');
      num.setAttribute('dir', 'ltr');
      num.textContent = lec.num;
      title.appendChild(num);
      title.appendChild(document.createTextNode(': ' + lec.name));
      var count = document.createElement('span');
      count.className = 'lec-count';
      count.textContent = n + ' سؤال';
      top.appendChild(title);
      top.appendChild(count);
      main.appendChild(top);

      var sub = document.createElement('span');
      sub.className = 'lec-sub';
      sub.textContent = lec.sub;
      main.appendChild(sub);

      if (lec.note) {
        var note = document.createElement('span');
        note.className = 'lec-note' + (lec.warn ? ' warn' : '');
        note.textContent = lec.note;
        main.appendChild(note);
      }

      var bar = document.createElement('span');
      bar.className = 'lec-bar';
      var fill = document.createElement('i');
      fill.style.width = ((a / n) * 100) + '%';
      bar.appendChild(fill);
      main.appendChild(bar);

      var foot = document.createElement('span');
      foot.className = 'lec-foot';
      var prog = document.createElement('span');
      prog.className = 'lec-progress';
      prog.textContent = a + ' من ' + n + ' مُجاب' + (w ? ' · ' + w + ' خطأ' : '');
      var go = document.createElement('span');
      go.className = 'lec-go';
      go.textContent = a === 0 ? 'ابدأ' : (a === n ? 'راجع من الأول' : 'كمّل من سؤال ' + (cur + 1));
      foot.appendChild(prog);
      foot.appendChild(go);
      main.appendChild(foot);

      main.addEventListener('click', function () { openLecture(lec.id); });
      card.appendChild(main);
      el.lectureList.appendChild(card);
    });

    updateBadge();
    window.scrollTo(0, 0);
  }

  /* ---------------- quiz ---------------- */

  function openLecture(id, idx) {
    var lec = byId(id);
    if (!lec) return;
    state.lec = lec.id;
    state.lastLec = lec.id;
    if (typeof idx === 'number') {
      state.cur[lec.id] = clamp(idx, 0, lec.q.length - 1);
    } else if (typeof state.cur[lec.id] !== 'number') {
      state.cur[lec.id] = 0;
    }
    save();
    renderQuiz();
  }

  function renderStudy(q, a) {
    if (a === undefined || a === null) {
      el.study.hidden = true;
      el.terms.innerHTML = '';
      el.explain.textContent = '';
      return;
    }
    el.terms.innerHTML = '';
    (q.terms || []).forEach(function (pair) {
      var li = document.createElement('li');
      var en = document.createElement('span');
      en.className = 'term-en';
      en.dir = 'ltr';
      en.textContent = pair[0];
      var eq = document.createElement('span');
      eq.className = 'term-eq';
      eq.textContent = '=';
      var ar = document.createElement('span');
      ar.className = 'term-ar';
      ar.textContent = pair[1];
      li.appendChild(en);
      li.appendChild(eq);
      li.appendChild(ar);
      el.terms.appendChild(li);
    });
    el.explain.textContent = q.explain || '';
    el.study.hidden = !(q.terms && q.terms.length) && !q.explain;
  }

  function renderQuiz() {
    var lec = byId(state.lec);
    if (!lec) { renderHome(); return; }
    state.view = 'quiz';
    el.homeView.hidden = true;
    el.quizView.hidden = false;
    el.mistakesView.hidden = true;
    el.navbar.style.display = '';
    setTabs('quiz');

    var i = clamp(state.cur[lec.id] || 0, 0, lec.q.length - 1);
    state.cur[lec.id] = i;
    var q = lec.q[i];
    var a = ansOf(lec)[i];

    el.qChip.textContent = 'Q' + q.n;
    el.qLec.textContent = shortName(lec);
    el.qDerived.hidden = !lec.derived;

    el.qText.innerHTML = q.q;

    el.counter.textContent = 'السؤال ' + (i + 1) + ' من ' + lec.q.length;
    el.answered.textContent = answeredCount(lec) + ' مُجاب · ' + correctCount(lec) + ' صح';
    el.progress.style.width = (((i + 1) / lec.q.length) * 100) + '%';

    el.options.innerHTML = '';
    q.o.forEach(function (text, k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'opt';
      var ol = document.createElement('span');
      ol.className = 'ol';
      ol.textContent = label(q, k);
      var ot = document.createElement('span');
      ot.className = 'ot';
      ot.innerHTML = text;
      b.appendChild(ol);
      b.appendChild(ot);
      if (a !== undefined && a !== null) {
        b.disabled = true;
        if (k === q.a) b.classList.add('correct');
        if (k === a && a !== q.a) b.classList.add('wrong');
      } else {
        b.addEventListener('click', function () { choose(k); });
      }
      el.options.appendChild(b);
    });

    if (a === undefined || a === null) {
      el.feedback.textContent = 'اختر الإجابة الصحيحة';
      el.feedback.className = 'feedback muted';
    } else if (a === q.a) {
      el.feedback.textContent = 'إجابة صحيحة ✓';
      el.feedback.className = 'feedback ok';
    } else {
      el.feedback.className = 'feedback no';
      el.feedback.innerHTML = 'إجابة خاطئة · الصح <span class="en">' +
        label(q, q.a) + ' ' + q.o[q.a] + '</span>';
    }

    if (q.d) {
      el.qNote.hidden = false;
      el.qNote.innerHTML = q.d;
    } else {
      el.qNote.hidden = true;
      el.qNote.innerHTML = '';
    }

    renderStudy(q, a);

    el.prev.disabled = i === 0;
    el.next.disabled = i === lec.q.length - 1;
    el.next.textContent = i === lec.q.length - 1 ? 'آخر سؤال' : 'التالي';

    updateBadge();
  }

  function choose(k) {
    var lec = byId(state.lec);
    if (!lec) return;
    var i = state.cur[lec.id] || 0;
    var q = lec.q[i];
    if (ansOf(lec)[i] !== undefined) return;
    if (!state.answers[lec.id]) state.answers[lec.id] = {};
    state.answers[lec.id][i] = k;
    save();
    renderQuiz();
  }

  function goTo(i) {
    var lec = byId(state.lec);
    if (!lec) return;
    state.cur[lec.id] = clamp(i, 0, lec.q.length - 1);
    save();
    renderQuiz();
    window.scrollTo(0, 0);
  }

  /* ---------------- mistakes ---------------- */

  function renderMistakes() {
    state.view = 'mistakes';
    el.homeView.hidden = true;
    el.quizView.hidden = true;
    el.mistakesView.hidden = false;
    el.navbar.style.display = 'none';
    setTabs('mistakes');

    var scope = state.filter === 'all' ? LECS : [byId(state.filter)].filter(Boolean);
    if (!scope.length) { state.filter = 'all'; scope = LECS; }

    el.mistakeFilters.innerHTML = '';
    var allChip = document.createElement('button');
    allChip.type = 'button';
    allChip.className = 'chip' + (state.filter === 'all' ? ' is-active' : '');
    allChip.textContent = 'الكل (' + totalWrong() + ')';
    allChip.addEventListener('click', function () { state.filter = 'all'; renderMistakes(); });
    el.mistakeFilters.appendChild(allChip);

    LECS.forEach(function (lec) {
      var c = document.createElement('button');
      c.type = 'button';
      c.className = 'chip' + (state.filter === lec.id ? ' is-active' : '');
      c.textContent = shortName(lec) + ' (' + wrongItems(lec).length + ')';
      c.addEventListener('click', function () { state.filter = lec.id; renderMistakes(); });
      el.mistakeFilters.appendChild(c);
    });

    var items = [];
    scope.forEach(function (lec) {
      wrongItems(lec).forEach(function (it) { items.push(it); });
    });

    var scopeQuestions = 0;
    var scopeAnswered = 0;
    scope.forEach(function (lec) { scopeQuestions += lec.q.length; scopeAnswered += answeredCount(lec); });
    el.progress.style.width = (scopeQuestions ? (scopeAnswered / scopeQuestions) * 100 : 0) + '%';

    el.counter.textContent = 'الأخطاء: ' + items.length;
    el.answered.textContent = state.filter === 'all'
      ? 'كل المحاضرات'
      : 'المحاضرة ' + byId(state.filter).num + ' · ' + byId(state.filter).name;

    el.mistakesSummary.textContent = items.length
      ? 'أخطأت في ' + items.length + ' سؤال. اضغط على أي سؤال ترجع له.'
      : 'مفيش أخطاء لحد الآن.';

    el.mistakesList.innerHTML = '';

    if (!items.length) {
      var p = document.createElement('p');
      p.className = 'empty';
      p.textContent = 'أكمل الأسئلة، وكل سؤال تخطئ فيه هيظهر هنا مع إجابتك والإجابة الصحيحة.';
      el.mistakesList.appendChild(p);
      updateBadge();
      window.scrollTo(0, 0);
      return;
    }

    var lastGroup = null;
    items.forEach(function (it) {
      if (state.filter === 'all' && lastGroup !== it.lec.id) {
        var g = document.createElement('div');
        g.className = 'm-group';
        var gt = document.createElement('strong');
        gt.textContent = 'المحاضرة ' + it.lec.num + ': ' + it.lec.name;
        var gn = document.createElement('span');
        gn.textContent = wrongItems(it.lec).length + ' خطأ من ' + it.lec.q.length;
        g.appendChild(gt);
        g.appendChild(gn);
        el.mistakesList.appendChild(g);
        lastGroup = it.lec.id;
      }

      var card = document.createElement('div');
      card.className = 'm-card';
      var body = document.createElement('div');
      body.className = 'm-body';

      var t = document.createElement('div');
      t.className = 'm-title';
      t.appendChild(document.createTextNode('سؤال ' + (it.idx + 1) + ' من ' + it.lec.q.length + ' · '));
      var src = document.createElement('bdi');
      src.setAttribute('dir', 'ltr');
      src.textContent = 'Q' + it.q.n + ' · ' + shortName(it.lec);
      t.appendChild(src);

      var qt = document.createElement('p');
      qt.className = 'm-q';
      qt.innerHTML = it.q.q;

      var c = document.createElement('div');
      c.className = 'm-chosen';
      c.innerHTML = 'اخترت <span class="en">' + label(it.q, it.chosen) + ' ' +
        it.q.o[it.chosen] + '</span>';

      var r = document.createElement('div');
      r.className = 'm-right';
      r.innerHTML = 'الصح <span class="en">' + label(it.q, it.q.a) + ' ' +
        it.q.o[it.q.a] + '</span>';

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'm-jump';
      btn.textContent = 'اذهب إلى السؤال';
      btn.addEventListener('click', function () { openLecture(it.lec.id, it.idx); });

      body.appendChild(t);
      body.appendChild(qt);
      body.appendChild(c);
      body.appendChild(r);
      if (it.q.terms && it.q.terms.length) {
        var mt = document.createElement('div');
        mt.className = 'm-terms';
        mt.textContent = it.q.terms.map(function (p) { return p[0] + ' = ' + p[1]; }).join(' · ');
        body.appendChild(mt);
      }
      if (it.q.explain) {
        var ex = document.createElement('div');
        ex.className = 'm-explain';
        ex.textContent = it.q.explain;
        body.appendChild(ex);
      }
      body.appendChild(btn);
      card.appendChild(body);
      el.mistakesList.appendChild(card);
    });

    updateBadge();
    window.scrollTo(0, 0);
  }

  /* ---------------- modals ---------------- */

  function openModal() { el.modal.hidden = false; lockScroll(true); }
  function closeModal() { el.modal.hidden = true; lockScroll(false); }

  function introSeen() {
    try { return localStorage.getItem(INTRO_KEY) === '1'; } catch (e) { return false; }
  }

  function openIntro() {
    el.intro.hidden = false;
    lockScroll(true);
    if (el.introOk && el.introOk.focus) el.introOk.focus();
  }

  function closeIntro() {
    el.intro.hidden = true;
    lockScroll(false);
    try { localStorage.setItem(INTRO_KEY, '1'); } catch (e) {}
  }

  function openAbout() { el.about.hidden = false; lockScroll(true); }
  function closeAbout() { el.about.hidden = true; lockScroll(false); }

  function clearAll() {
    try { localStorage.removeItem(KEY); } catch (e) {}
    state.answers = {};
    state.cur = {};
    state.lastLec = null;
    state.lec = null;
    state.filter = 'all';
    closeModal();
    renderHome();
    toast('تم مسح كل البيانات');
  }

  /* ---------------- wiring ---------------- */

  el.prev.addEventListener('click', function () {
    var lec = byId(state.lec);
    if (lec) goTo((state.cur[lec.id] || 0) - 1);
  });
  el.next.addEventListener('click', function () {
    var lec = byId(state.lec);
    if (lec) goTo((state.cur[lec.id] || 0) + 1);
  });

  el.tabHome.addEventListener('click', function () { renderHome(); });
  el.tabQuiz.addEventListener('click', function () {
    if (state.view === 'quiz' && state.lec) renderQuiz();
    else openLecture(state.lastLec || LECS[0].id);
  });
  el.tabMistakes.addEventListener('click', function () {
    state.filter = (state.view === 'quiz' && state.lec) ? state.lec : 'all';
    renderMistakes();
  });

  el.clearBtn.addEventListener('click', openModal);
  el.clearBtnHome.addEventListener('click', openModal);
  el.cancelClear.addEventListener('click', closeModal);
  el.confirmClear.addEventListener('click', clearAll);
  el.modal.addEventListener('click', function (e) { if (e.target === el.modal) closeModal(); });

  el.aboutBtn.addEventListener('click', openAbout);
  el.aboutBtnHome.addEventListener('click', openAbout);
  el.aboutClose.addEventListener('click', closeAbout);
  el.about.addEventListener('click', function (e) { if (e.target === el.about) closeAbout(); });
  el.aboutShowIntro.addEventListener('click', function () { closeAbout(); openIntro(); });

  el.introOk.addEventListener('click', closeIntro);
  el.intro.addEventListener('click', function (e) { if (e.target === el.intro) closeIntro(); });

  document.addEventListener('keydown', function (e) {
    if (!el.intro.hidden) { if (e.key === 'Escape') closeIntro(); return; }
    if (!el.about.hidden) { if (e.key === 'Escape') closeAbout(); return; }
    if (!el.modal.hidden) { if (e.key === 'Escape') closeModal(); return; }
    if (state.view !== 'quiz') return;
    if (e.key === 'ArrowLeft') el.next.click();
    if (e.key === 'ArrowRight') el.prev.click();
  });

  load();
  if (state.lastLec) openLecture(state.lastLec);
  else renderHome();
  if (!introSeen()) openIntro();
})();
