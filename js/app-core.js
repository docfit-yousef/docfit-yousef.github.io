/* ===== تمرين / Doc Fit — النواة ===== */
window.APP = { views: {} };
(function () {
  'use strict';
  var KEY = 'docfit.v1';
  var DEF = {
    v: 1, lang: 'ar', gender: 'male', units: 'kg', rest: 90, advanced: false,
    plates: [25, 20, 15, 10, 5, 2.5, 1.25], bar: 20,
    profile: null, programId: null, dayIdx: 0, programStart: null,
    sessions: [], prs: {}, active: null, onboarded: false, customPlan: null,
    customEx: [], overrides: {}
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  window.S = (function () {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return clone(DEF);
      var o = JSON.parse(raw);
      var base = clone(DEF);
      Object.keys(o || {}).forEach(function (k) { base[k] = o[k]; });
      return base;
    } catch (e) { return clone(DEF); }
  })();

  window.save = function () {
    try { localStorage.setItem(KEY, JSON.stringify(window.S)); } catch (e) { }
  };

  window.L = function (ar, en) { return window.S.lang === 'en' ? en : ar; };
  window.exName = function (e) { return !e ? '—' : (window.S.lang === 'en' ? e.en : e.ar); };
  var HUES = { chest: 206, back: 266, shoulders: 318, biceps: 42, triceps: 158, quads: 188, hams: 240, glutes: 300, calves: 172, abs: 50, forearms: 24, full: 12, cardio: 128 };
  window.muscleBadge = function (k, size) {
    var m = window.MUSCLE[k];
    var hue = HUES[k] === undefined ? 200 : HUES[k];
    var letter = m ? (window.S.lang === 'en' ? m.en.charAt(0) : m.ar.charAt(0)) : '•';
    var st = 'background:hsla(' + hue + ',70%,55%,.13);color:hsl(' + hue + ',72%,64%);border-color:hsla(' + hue + ',70%,55%,.2);font-weight:800';
    if (size) st += ';width:' + size + 'px;height:' + size + 'px;font-size:' + Math.round(size * 0.4) + 'px';
    return '<div class="thumb" style="' + st + '">' + letter + '</div>';
  };
  window.muscleName = function (k) { var m = window.MUSCLE[k]; return m ? (window.S.lang === 'en' ? m.en : m.ar) : k; };
  window.equipName = function (k) { var m = window.EQUIP[k]; return m ? (window.S.lang === 'en' ? m.en : m.ar) : k; };

  window.fmt = function (n, d) {
    if (n === null || n === undefined || isNaN(n)) return '—';
    var v = Math.round(n * Math.pow(10, d || 0)) / Math.pow(10, d || 0);
    return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };
  window.fmtW = function (w) {
    var u = window.S.units === 'lb' ? 'lb' : 'كجم';
    if (window.S.lang === 'en') u = window.S.units === 'lb' ? 'lb' : 'kg';
    return window.fmt(w, w % 1 ? 1 : 0) + ' ' + u;
  };
  window.d = function (iso) { return new Date(iso); };
  window.dayKey = function (dt) {
    var x = dt || new Date();
    return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
  };
  window.weekStart = function (dt) {
    var x = new Date(dt || new Date());
    x.setHours(0, 0, 0, 0);
    x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
    return x;
  };
  window.dateLbl = function (iso) {
    var dt = new Date(iso);
    var loc = window.S.lang === 'en' ? 'en-GB' : 'ar-EG-u-nu-latn';
    try { return dt.toLocaleDateString(loc, { day: 'numeric', month: 'short' }); }
    catch (e) { return dt.getDate() + '/' + (dt.getMonth() + 1); }
  };

  /* ===== toast + sheet ===== */
  var toastT = null;
  window.toast = function (msg, kind) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.className = 'toast' + (kind ? ' ' + kind : '');
    document.body.classList.add('toasting');
    clearTimeout(toastT);
    toastT = setTimeout(function () {
      el.classList.add('hidden');
      document.body.classList.remove('toasting');
    }, 3500);
  };
  window.sheet = function (html) {
    var s = document.getElementById('sheet');
    document.getElementById('sheetCard').innerHTML =
      '<div style="display:flex;justify-content:flex-end;margin-bottom:-6px">' +
      '<button data-act="closeSheet" aria-label="إغلاق" style="width:34px;height:34px;border-radius:99px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);color:#fff;font-size:16px;line-height:1;display:flex;align-items:center;justify-content:center">✕</button></div>' + html;
    s.classList.remove('hidden');
    s.scrollTop = 0;
  };
  window.closeSheet = function () { document.getElementById('sheet').classList.add('hidden'); };
  window.sheetOpen = function () { return !document.getElementById('sheet').classList.contains('hidden'); };

  /* ===== routing ===== */
  window.TAB = 'home';
  window.go = function (tab) {
    window.TAB = tab;
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (b) {
      b.classList.toggle('active', b.getAttribute('data-tab') === tab);
    });
    window.render();
    if (window.syncRestBar) window.syncRestBar(tab);
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  };

  window.render = function () {
    if (window.backendReady && window.backendReady() && window.renderGate && !(window.loggedIn && window.loggedIn())) {
      var gm = document.getElementById('view');
      if (gm) gm.innerHTML = window.renderGate();
      var sc = document.getElementById('sheet');
      if (sc) { sc.classList.add('hidden'); sc.classList.remove('open'); }
      var tb = document.getElementById('tabbar');
      if (tb) tb.classList.add('hidden');
      var t0 = document.querySelector('.topbar');
      if (t0) t0.classList.add('hidden');
      return;
    }
    var tb2 = document.getElementById('tabbar');
    if (tb2) tb2.classList.remove('hidden');
    var t1 = document.querySelector('.topbar');
    if (t1) t1.classList.remove('hidden');
    var fn = window.APP.views[window.TAB] || window.APP.views.home;
    var v = document.getElementById('view');
    v.innerHTML = fn ? fn() : '';
    if (window.APP.after) window.APP.after(window.TAB);
  };

  /* ===== program helpers ===== */
  window.getProgram = function () {
    var id = window.S.programId;
    if (id === 'personal' && window.S.myProgram && window.personalProgram) return window.personalProgram();
    if (id === 'gen' && window.S.genProgram) return window.normalizeProgram ? window.normalizeProgram(window.S.genProgram) : window.S.genProgram;
    var p = window.PROGRAMS.filter(function (x) { return x.id === id; })[0];
    if (p && window.normalizeProgram) return window.normalizeProgram(p);
    return p || null;
  };
  window.todayDay = function () {
    var p = window.getProgram();
    if (!p) return null;
    return p.plan[window.S.dayIdx % p.plan.length];
  };
  window.nextDay = function () {
    var p = window.getProgram();
    if (!p) return;
    window.S.dayIdx = (window.S.dayIdx + 1) % p.plan.length;
    window.save();
  };

  /* ===== PR ===== */
  window.checkPR = function (exId, w, r) {
    var pr = window.S.prs[exId] || { w: 0, r: 0, e1rm: 0, date: null };
    var e1 = window.oneRM(w, r);
    var out = [];
    if (w > pr.w) out.push('w');
    else if (w === pr.w && r > pr.r) out.push('r');
    if (e1 > pr.e1rm + 0.4) out.push('e');
    return { isPR: out.length > 0, kinds: out, prev: pr };
  };
  window.commitPR = function (exId, w, r) {
    var pr = window.S.prs[exId] || { w: 0, r: 0, e1rm: 0, date: null };
    var e1 = window.oneRM(w, r);
    var changed = false;
    if (w > pr.w) { pr.w = w; pr.r = r; changed = true; }
    else if (w === pr.w && r > pr.r) { pr.r = r; changed = true; }
    if (e1 > pr.e1rm) { pr.e1rm = e1; changed = true; }
    if (changed) {
      pr.date = new Date().toISOString();
      window.S.prs[exId] = pr;
      if (window.touch) window.touch('pr', exId);
    }
    return changed;
  };

  /* ===== last session helpers ===== */
  window.lastEntry = function (exId) {
    for (var i = window.S.sessions.length - 1; i >= 0; i--) {
      var s = window.S.sessions[i];
      for (var j = 0; j < s.entries.length; j++) {
        if (s.entries[j].x === exId && s.entries[j].sets.length) return s.entries[j];
      }
    }
    return null;
  };

  /* ===== volume helpers ===== */
  window.sessionVolume = function (s) {
    var v = 0;
    s.entries.forEach(function (e) { e.sets.forEach(function (st) { v += (+st.w || 0) * (+st.r || 0); }); });
    return Math.round(v);
  };
  window.weekVolume = function (start) {
    var end = new Date(start.getTime() + 7 * 864e5);
    return window.S.sessions.filter(function (s) {
      var t = new Date(s.date);
      return t >= start && t < end;
    }).reduce(function (a, s) { return a + window.sessionVolume(s); }, 0);
  };
  window.streakWeeks = function () {
    var n = 0, ws = window.weekStart();
    for (var i = 0; i < 60; i++) {
      var v = window.weekVolume(new Date(ws.getTime() - i * 7 * 864e5));
      if (v > 0) n++; else if (i > 0) break;
    }
    return n;
  };
})();
