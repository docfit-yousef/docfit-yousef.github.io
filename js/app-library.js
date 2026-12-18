/* ===== مكتبة التمارين ===== */
(function () {
  'use strict';
  window.LIB = { q: '', m: 'all', eq: 'all' };

  window.APP.views.library = function () {
    var list = window.EX.filter(function (e) {
      if (window.LIB.m !== 'all' && e.m !== window.LIB.m) return false;
      if (window.LIB.eq !== 'all' && e.eq !== window.LIB.eq) return false;
      if (window.LIB.q) {
        var q = window.LIB.q.toLowerCase();
        if (window.arNorm(e.ar + ' ' + e.en).indexOf(window.arNorm(q)) === -1) return false;
      }
      return true;
    });
    var h = '<div class="search"><span class="ic">🔍</span>' +
      '<input id="libSearch" value="' + window.LIB.q.replace(/"/g, '&quot;') + '" placeholder="' +
      window.L('دوّر على تمرين بالعربي أو الإنجليزي', 'Search exercises in Arabic or English') + '"></div>';
    h += '<div class="filters">' +
      '<button class="chip' + (window.LIB.m === 'all' ? ' on' : '') + '" data-act="libM" data-v="all">' + window.L('الكل', 'All') + '</button>' +
      window.MUSCLES.map(function (m) {
        return '<button class="chip' + (window.LIB.m === m.k ? ' on' : '') + '" data-act="libM" data-v="' + m.k + '">' + (window.S.lang === 'en' ? m.en : m.ar) + '</button>';
      }).join('') + '</div>';
    h += '<div class="row between" style="margin:2px 0 8px"><span class="tiny muted">' + list.length + ' ' + window.L('تمرين', 'exercises') + '</span>' +
      '<button class="chip" data-act="libEq">' + (window.LIB.eq === 'all' ? window.L('كل الأدوات', 'All equipment') : window.equipName(window.LIB.eq)) + '</button></div>';
    h += '<div class="card" style="padding:4px 14px">' + (list.length ? list.map(function (e) {
      return '<div class="exrow" data-act="exInfo" data-id="' + e.id + '">' +
        '<span class="exfig">' + window.exVisual(e, 42, 'thumb') + '</span>' +
        '<div style="flex:1"><div class="exname">' + window.exName(e) + '</div>' +
        '<div class="exmeta">' + window.muscleName(e.m) + ' · ' + window.equipName(e.eq) + ' · ' + window.L(['مبتدئ', 'متوسط', 'متقدم'][e.lvl - 1], ['Beginner', 'Intermediate', 'Advanced'][e.lvl - 1]) + '</div></div>' +
        '<span class="dim2">›</span></div>';
    }).join('') : '<div class="empty">' + window.L('مفيش تمرين بالاسم ده', 'No exercise matches that') + '</div>') + '</div>';
    return h;
  };

  window.APP.after = function (tab) {
    if (tab === 'library') {
      var inp = document.getElementById('libSearch');
      if (inp) {
        inp.addEventListener('input', function () {
          window.LIB.q = this.value;
          var scroll = window.scrollY;
          window.render();
          var again = document.getElementById('libSearch');
          if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
          window.scrollTo(0, scroll);
        });
      }
    }
  };

  /* تاريخ التمرين: آخر ٨ مرات + أحسن رقم بتاريخه */
  window.exHistoryHTML = function (id) {
    var rows = [];
    (window.S.sessions || []).slice().reverse().forEach(function (ss) {
      (ss.entries || []).forEach(function (e) {
        if (e.x !== id || !e.sets || !e.sets.length) return;
        if (rows.length >= 8) return;
        var best = e.sets.slice().sort(function (a, b) { return (b.w || 0) - (a.w || 0); })[0];
        var vol = e.sets.reduce(function (a, s) { return a + (s.w || 0) * (s.r || 0); }, 0);
        rows.push({ date: ss.date, best: best, sets: e.sets.length, vol: vol });
      });
    });
    if (!rows.length) return '';
    var maxV = Math.max.apply(null, rows.map(function (r) { return r.vol; })) || 1;
    var pr = window.S.prs[id];
    var h = '<div class="sec-title"><h2>' + window.L('تاريخك في التمرين ده', 'Your history') + '</h2></div>';
    if (pr && pr.w) {
      h += '<div class="tiny" style="color:var(--acc);margin-bottom:6px">' + window.L('أحسن رقم', 'Best') + ': ' +
        window.fmt(pr.w, pr.w % 1 ? 1 : 0) + ' × ' + pr.r + (pr.date ? ' · ' + window.dateLbl(pr.date) : '') + '</div>';
    }
    h += rows.map(function (r) {
      var pct = Math.max(6, Math.round(r.vol / maxV * 100));
      return '<div style="margin-bottom:7px"><div class="row between" style="font-size:12px">' +
        '<span>' + window.dateLbl(r.date) + '</span>' +
        '<b>' + window.fmt(r.best.w, r.best.w % 1 ? 1 : 0) + ' × ' + r.best.r + ' · ' + r.sets + ' ' + window.L('سِت', 'sets') + '</b></div>' +
        '<div style="height:5px;border-radius:99px;background:rgba(255,255,255,.07);margin-top:3px"><i style="display:block;height:5px;border-radius:99px;width:' + pct + '%;background:var(--acc)"></i></div></div>';
    }).join('');
    return h;
  };

  window.exInfo = function (id) {
    var e = window.EXBY[id];
    if (!e) return;
    var pr = window.S.prs[id];
    var refEx = e.ref ? window.EXBY[e.ref] : null;
    var cueAr = refEx ? refEx.cueAr : e.cueAr, cueEn = refEx ? refEx.cueEn : e.cueEn;
    var misAr = refEx ? refEx.misAr : e.misAr, misEn = refEx ? refEx.misEn : e.misEn;
    var last = window.lastEntry(id);
    var inSession = window.S.active && window.S.active.entries.some(function (x) { return x.x === id; });
    var html = '<div class="exfig-hero">' + (window.exPhoto(e) ? window.exVisual(e, 240, 'hero') : window.exFigure(e, 84)) + '</div>' +
      '<div class="row between"><h3>' + window.exName(e) + '</h3>' +
      '<span class="tag">' + window.muscleName(e.m) + '</span></div>' +
      '<div class="pill-row"><span class="chip">' + window.equipName(e.eq) + '</span>' +
      '<span class="chip">' + window.L(['مبتدئ', 'متوسط', 'متقدم'][e.lvl - 1], ['Beginner', 'Intermediate', 'Advanced'][e.lvl - 1]) + '</span>' +
      (pr ? '<span class="chip acc">' + window.L('أحسن رقم', 'PR') + ': ' + window.fmt(pr.w, pr.w % 1 ? 1 : 0) + ' × ' + pr.r + '</span>' : '') + '</div>' +
      '<div class="sec-title"><h2>' + window.L('طريقة الأداء', 'How to do it') + '</h2></div>' +
      '<p style="margin:0;font-size:14px">' + (window.S.lang === 'en' ? cueEn : cueAr) + '</p>' +
      '<div class="sec-title"><h2>' + window.L('أخطاء شائعة', 'Common mistakes') + '</h2></div>' +
      '<p style="margin:0;font-size:14px;color:#ffb3b3">' + (window.S.lang === 'en' ? misEn : misAr) + '</p>' +
      (last ? '<div class="sep"></div><div class="tiny muted">' + window.L('آخر مرة', 'Last time') + ': ' +
        last.sets.map(function (s) { return window.fmt(s.w, s.w % 1 ? 1 : 0) + '×' + s.r; }).join(' · ') + '</div>' : '') +
      window.exHistoryHTML(id) +
      '<div class="row" style="gap:8px;margin-top:14px">' +
      '<button class="btn primary" style="flex:1" data-act="addToSession" data-id="' + id + '">' +
      (inSession ? window.L('موجود في تمرينك', 'Already in session') : window.L('زوّده للتمرين', 'Add to workout')) + '</button>' +
      '<button class="btn" data-act="closeSheet">' + window.L('قفل', 'Close') + '</button></div>';
    window.sheet(html);
  };

  /* picker for adding an exercise mid-session */
  window.pickExercise = function () {
    var h = '<h3>' + window.L('اختار تمرين', 'Pick an exercise') + '</h3>' +
      '<button class="btn" style="width:100%;margin-top:10px;border-color:rgba(200,242,78,.4)" data-act="newCustom">+ ' +
      window.L('أضف تمرين من عندك', 'Add your own exercise') + '</button>' +
      '<div class="search" style="margin-top:10px"><span class="ic">🔍</span>' +
      '<input id="pickSearch" placeholder="' + window.L('دوّر بالاسم', 'Search by name') + '"></div>' +
      '<div id="pickList" style="max-height:52vh;overflow:auto">' + pickRows('') + '</div>';
    window.sheet(h);
    var inp = document.getElementById('pickSearch');
    inp.addEventListener('input', function () {
      document.getElementById('pickList').innerHTML = pickRows(this.value);
    });
  };
  function pickRows(q) {
    q = (q || '').toLowerCase();
    var nq = window.arNorm(q);
    var list = window.EX.filter(function (e) { return !nq || window.arNorm(e.ar + ' ' + e.en).indexOf(nq) > -1; }).slice(0, 60);
    return list.map(function (e) {
      return '<div class="exrow" data-act="pickEx" data-id="' + e.id + '">' +
        window.muscleBadge(e.m) +
        '<div style="flex:1"><div class="exname">' + window.exName(e) + '</div>' +
        '<div class="exmeta">' + window.muscleName(e.m) + ' · ' + window.equipName(e.eq) + '</div></div>' +
        '<span class="acc">+</span></div>';
    }).join('');
  }
})();
