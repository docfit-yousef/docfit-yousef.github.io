/* ===== عرض الأسبوع: العضلة × اليوم ===== */
(function () {
  'use strict';

  var ORDER = ['chest', 'back', 'shoulders', 'biceps', 'triceps', 'quads', 'hams', 'glutes', 'calves', 'abs'];

  function dayParts(day) {
    var out = {}; // muscle -> {parts:{k:sets}, sets:n}
    (day.ex || []).forEach(function (it) {
      var e = window.EXBY[it.x];
      if (!e) return;
      var parts = window.partsOfExercise(it.x);
      if (!out[e.m]) out[e.m] = { parts: {}, sets: 0 };
      out[e.m].sets += (it.s || 0);
      var mine = parts.filter(function (k) { return k.indexOf(e.m + ':') === 0; });
      if (!mine.length) mine = [e.m + ':basic'];
      mine.forEach(function (k) {
        var pk = k.split(':')[1];
        out[e.m].parts[pk] = (out[e.m].parts[pk] || 0) + (it.s || 0);
      });
    });
    return out;
  }

  window.weekMatrix = function (program) {
    var p = program || window.getProgram();
    if (!p || !p.plan) return null;
    var days = p.plan.map(function (d, i) {
      return { i: i, ar: d.ar, en: d.en, rest: !!d.rest, data: d.rest ? {} : dayParts(d) };
    });
    var totals = {};
    ORDER.forEach(function (m) { totals[m] = { sets: 0, days: [], parts: {} }; });
    days.forEach(function (d) {
      Object.keys(d.data).forEach(function (m) {
        if (!totals[m]) totals[m] = { sets: 0, days: [], parts: {} };
        totals[m].sets += d.data[m].sets;
        totals[m].days.push(d.i);
        Object.keys(d.data[m].parts).forEach(function (k) {
          totals[m].parts[k] = (totals[m].parts[k] || 0) + d.data[m].parts[k];
        });
      });
    });
    return { program: p, days: days, totals: totals };
  };

  function partName(m, k) {
    var list = (window.ANATOMY && window.ANATOMY[m]) || [];
    var p = list.filter(function (x) { return x.k === k; })[0];
    if (!p) return k === 'basic' ? (window.S.lang === 'en' ? 'general' : 'عام') : k;
    return window.S.lang === 'en' ? p.en : p.ar;
  }
  window.partName = partName;

  window.weekViewHTML = function () {
    var mx = window.weekMatrix();
    if (!mx) return '<div class="empty">' + window.L('لسه مفيش برنامج', 'No program yet') + '</div>';
    var en = window.S.lang === 'en';
    var dayLabels = mx.days.map(function (d, i) {
      return en ? ('D' + (i + 1)) : ('ي' + (i + 1));
    });

    var h = '<div class="card" style="padding:12px 12px 6px;overflow-x:auto">' +
      '<div class="row between" style="margin-bottom:10px"><b>' + window.L('أسبوعك كله في نظرة', 'Your week at a glance') + '</b>' +
      '<span class="tiny muted">' + window.L('الرقم = عدد المجموعات', 'number = sets') + '</span></div>' +
      '<table style="width:100%;border-collapse:separate;border-spacing:0 4px;font-size:11.5px">' +
      '<tr><th style="text-align:start;padding:2px 4px;font-size:10px;color:var(--dim-2)"></th>' +
      dayLabels.map(function (l) {
        return '<th style="text-align:center;padding:2px 4px;font-size:10.5px;color:var(--dim-2);font-weight:700">' + l + '</th>';
      }).join('') +
      '<th style="text-align:center;padding:2px 4px;font-size:10.5px;color:var(--dim-2);font-weight:700">' + window.L('الأسبوع', 'Week') + '</th></tr>';

    ORDER.forEach(function (m) {
      var t = mx.totals[m];
      if (!t || !t.sets) return;
      var mus = window.MUSCLE[m] || { ar: m, en: m };
      h += '<tr><td style="padding:6px 4px;font-weight:800;white-space:nowrap">' + (en ? mus.en : mus.ar) + '</td>';
      h += mx.days.map(function (d) {
        var cell = d.data[m];
        if (!cell) return '<td style="text-align:center;color:rgba(255,255,255,.12)">·</td>';
        var pk2 = Object.keys(cell.parts);
        var parts = pk2.slice(0, 2).map(function (k) { return partName(m, k); }).join(' + ') + (pk2.length > 2 ? ' +' : '');
        return '<td style="text-align:center;padding:5px 3px;border-radius:8px;background:rgba(198,255,61,.10);vertical-align:top">' +
          '<b style="color:var(--acc);font-size:12px">' + cell.sets + '</b>' +
          '<div style="font-size:9px;color:var(--dim-2);line-height:1.25;margin-top:1px">' + parts + '</div></td>';
      }).join('');
      h += '<td style="text-align:center"><b style="font-size:12.5px">' + t.sets + '</b></td></tr>';
    });
    h += '</table>';

    // ملخص: كل عضلة كام مجموعة وعلى كام يوم
    var spread = ORDER.filter(function (m) { return mx.totals[m] && mx.totals[m].sets; }).map(function (m) {
      var t = mx.totals[m];
      var mus = window.MUSCLE[m] || { ar: m, en: m };
      var onDays = t.days.map(function (i) { return dayLabels[i]; }).join('، ');
      return '<div class="mi" style="padding:6px 0"><span style="font-size:12px">' + (en ? mus.en : mus.ar) + '</span>' +
        '<b style="font-size:12px;color:' + (t.days.length > 1 ? 'var(--acc)' : 'var(--gold)') + '">' + t.sets + ' ' + window.L('مجموعة', 'sets') + ' · ' + window.L('أيام ', 'days ') + onDays + '</b></div>';
    }).join('');
    h += '<div class="tiny dim2" style="margin-top:8px">' + window.L('الأخضر = العضلة متغطية في أكتر من يوم بزوايا مختلفة. الأصفر = يوم واحد بس.', 'Green = trained on more than one day with different angles. Yellow = only one day.') + '</div>';
    h += '</div>';

    h += '<div class="card tight" style="margin-top:10px"><b>' + window.L('ملخص الأسبوع', 'Week summary') + '</b>' +
      '<div style="margin-top:6px">' + spread + '</div></div>';
    return h;
  };
})();
