/* ===== محرر برنامج التمرين بتاع المستخدم ===== */
(function () {
  'use strict';

  function blank() {
    return { t: 'برنامجي', c: '', d: [{ n: 'اليوم أ', n2: 'اليوم أ', ex: [] }] };
  }
  window.builderStart = function () {
    var src = window.S.myProgram;
    window.__bp = src ? JSON.parse(JSON.stringify(src)) : blank();
    if (!window.__bp.d || !window.__bp.d.length) window.__bp.d = blank().d;
    window.__bpMode = 'days';
    window.builderRender();
  };

  window.builderRender = function () {
    var bp = window.__bp;
    var h = '<h3>' + window.L('برنامجي — عدّل براحتك', 'My program — build it your way') + '</h3>' +
      '<div class="tiny muted" style="margin:4px 0 10px">' + window.L('ضيف أيام وتمارين من المكتبة، وظبط المجموعات والعدات. بيتحفظ كبرنامجك.', 'Add days and exercises from the library, set sets and reps. Saves as your own program.') + '</div>';

    if (window.__bpMode === 'pick') {
      h += '<input id="bpSearch" placeholder="' + window.L('دوّر على تمرين…', 'Search an exercise…') + '" oninput="window.builderFilter(this.value)">' +
        '<div class="pill-row" style="margin:8px 0">' + window.MUSCLES.filter(function (m) { return ['full', 'cardio'].indexOf(m.k) < 0; }).map(function (m) {
          return '<button class="chip' + (window.__bpMuscle === m.k ? ' on' : '') + '" data-act="bpMuscle" data-v="' + m.k + '">' + (window.S.lang === 'en' ? m.en : m.ar) + '</button>';
        }).join('') + '</div>' +
        '<div id="bpList" style="max-height:46vh;overflow:auto">' + window.builderList() + '</div>' +
        '<button class="btn ghost big" style="margin-top:10px" data-act="bpBack">' + window.L('رجوع', 'Back') + '</button>';
      window.sheet(h);
      return;
    }

    h += bp.d.map(function (day, di) {
      return '<div class="card tight" style="margin-top:10px">' +
        '<div class="row between"><input value="' + (day.n2 || day.n) + '" oninput="window.bpDayName(' + di + ',this.value)" style="max-width:60%;font-weight:800">' +
        '<div class="row" style="gap:6px">' +
        (di > 0 ? '<button class="btn tiny ghost" data-act="bpUp" data-v="' + di + '">↑</button>' : '') +
        '<button class="btn tiny ghost" data-act="bpDelDay" data-v="' + di + '">✕</button></div></div>' +
        (day.ex.length ? day.ex.map(function (ex, ei) {
          var e = window.EXBY[ex.x];
          return '<div class="kv" style="padding:6px 0;gap:6px"><span style="flex:1">' + (e ? window.exName(e) : ex.x) + '</span>' +
            '<input type="number" value="' + (ex.s || 2) + '" oninput="window.bpSet(' + di + ',' + ei + ',\'s\',this.value)" style="width:52px;text-align:center" title="' + window.L('مجموعات', 'sets') + '">' +
            '<input value="' + (ex.r || '10-12') + '" oninput="window.bpSet(' + di + ',' + ei + ',\'r\',this.value)" style="width:64px;text-align:center" title="' + window.L('عدات', 'reps') + '">' +
            '<button class="btn tiny ghost" data-act="bpDelEx" data-v="' + di + ':' + ei + '">✕</button></div>';
        }).join('') : '<div class="tiny dim2" style="padding:8px 0">' + window.L('مفيش تمارين لسه', 'No exercises yet') + '</div>') +
        '<button class="btn tiny" style="margin-top:8px" data-act="bpAddEx" data-v="' + di + '">+ ' + window.L('ضيف تمرين', 'Add exercise') + '</button>' +
        '</div>';
    }).join('');

    h += '<div class="row" style="gap:8px;margin-top:12px">' +
      '<button class="btn" data-act="bpAddDay">+ ' + window.L('ضيف يوم', 'Add day') + '</button>' +
      '<button class="btn primary" style="flex:1" data-act="bpSave">' + window.L('احفظ برنامجي', 'Save my program') + '</button></div>';
    window.sheet(h);
  };

  window.builderList = function () {
    var q = (window.__bpQ || '').trim().toLowerCase();
    var m = window.__bpMuscle || null;
    var list = window.EX.filter(function (e) {
      if (m && e.m !== m) return false;
      if (!q) return true;
      return window.arNorm(e.ar + ' ' + e.en).indexOf(window.arNorm(q)) >= 0;
    }).slice(0, 40);
    if (!list.length) return '<div class="tiny dim2" style="padding:10px">' + window.L('مفيش نتايج', 'Nothing found') + '</div>';
    return list.map(function (e) {
      return '<div class="exrow" data-act="bpPick" data-v="' + e.id + '">' + window.muscleBadge(e.m) +
        '<div style="flex:1"><div class="exname">' + window.exName(e) + '</div>' +
        '<div class="exmeta">' + window.muscleName(e.m) + '</div></div><span class="dim2">+</span></div>';
    }).join('');
  };
  window.builderFilter = function (v) {
    window.__bpQ = v;
    var el = document.getElementById('bpList');
    if (el) el.innerHTML = window.builderList();
  };

  window.bpDayName = function (i, v) { window.__bp.d[i].n2 = v; window.__bp.d[i].n = v; };
  window.bpSet = function (di, ei, k, v) {
    if (k === 's') window.__bp.d[di].ex[ei].s = Math.max(1, Math.min(6, +v || 1));
    else window.__bp.d[di].ex[ei].r = v;
  };
  window.bpDelEx = function (v) { var p = String(v).split(':'); window.__bp.d[+p[0]].ex.splice(+p[1], 1); window.builderRender(); };
  window.bpDelDay = function (i) { if (window.__bp.d.length > 1) window.__bp.d.splice(i, 1); window.builderRender(); };
  window.bpUp = function (i) {
    if (i <= 0) return;
    var a = window.__bp.d;
    var t = a[i - 1]; a[i - 1] = a[i]; a[i] = t;
    window.builderRender();
  };
  window.bpAddDay = function () {
    var n = window.__bp.d.length;
    var names = ['اليوم أ', 'اليوم ب', 'اليوم ج', 'اليوم د', 'اليوم هـ', 'اليوم و'];
    window.__bp.d.push({ n: names[n] || ('يوم ' + (n + 1)), n2: names[n] || ('يوم ' + (n + 1)), ex: [] });
    window.builderRender();
  };
  window.bpAddEx = function (di) {
    window.__bpTarget = +di;
    window.__bpMode = 'pick';
    window.__bpQ = '';
    window.__bpMuscle = null;
    window.builderRender();
  };
  window.bpBack = function () { window.__bpMode = 'days'; window.builderRender(); };
  window.bpPick = function (id) {
    var day = window.__bp.d[window.__bpTarget || 0];
    if (day) {
      var e = window.EXBY[id];
      day.ex.push({ x: id, s: 2, r: '10-12', m: e ? e.m : 'full' });
    }
    window.__bpMode = 'days';
    window.builderRender();
  };
  window.bpSave = function () {
    var bp = window.__bp;
    bp.t = bp.t || 'برنامجي';
    // تأكد إن كل التمارين موجودة في المكتبة
    window.S.myProgram = bp;
    window.S.programId = 'personal';
    window.S.dayIdx = 0;
    window.save();
    if (window.touch) window.touch('program', 'mine');
    window.closeSheet();
    window.toast(window.L('اتحفظ برنامجك', 'Your program is saved'));
    window.render();
  };
})();
