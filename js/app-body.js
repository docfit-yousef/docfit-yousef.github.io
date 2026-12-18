/* ===== قياسات الجسم + الوزن ===== */
(function () {
  'use strict';
  window.S.body = window.S.body || [];

  window.bodyLog = function () {
    var w = document.getElementById('bodyW'), wa = document.getElementById('bodyWa'), ch = document.getElementById('bodyC'), ar = document.getElementById('bodyA');
    var rec = {
      date: new Date().toISOString(),
      weight: w && w.value ? +w.value : null,
      waist: wa && wa.value ? +wa.value : null,
      chest: ch && ch.value ? +ch.value : null,
      arm: ar && ar.value ? +ar.value : null
    };
    if (!rec.weight && !rec.waist && !rec.chest && !rec.arm) { window.toast(window.L('اكتب رقم واحد على الأقل', 'Enter at least one number'), 'bad'); return; }
    window.S.body.push(rec);
    if (rec.weight) {
      window.S.profile = window.S.profile || {};
      window.S.profile.weight = rec.weight;
    }
    window.save();
    if (window.touch) window.touch('profile', 'me');
    window.toast(window.L('اتسجل', 'Logged'));
    window.bodySheet();
  };

  window.bodyChart = function (key, label) {
    var rows = (window.S.body || []).filter(function (r) { return r[key]; });
    if (rows.length < 2) return '';
    var vals = rows.map(function (r) { return r[key]; });
    var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
    var span = (max - min) || 1;
    var pts = rows.map(function (r, i) {
      var x = rows.length === 1 ? 0 : (i / (rows.length - 1)) * 100;
      var y = 100 - ((r[key] - min) / span) * 84 - 8;
      return x.toFixed(1) + ',' + y.toFixed(1);
    }).join(' ');
    var last = vals[vals.length - 1], first = vals[0];
    var diff = Math.round((last - first) * 10) / 10;
    return '<div style="margin-bottom:14px"><div class="row between" style="font-size:12.5px">' +
      '<b>' + label + '</b><b style="color:' + (diff === 0 ? 'var(--dim)' : diff > 0 ? 'var(--acc)' : 'var(--gold)') + '">' +
      last + (diff ? ' (' + (diff > 0 ? '+' : '') + diff + ')' : '') + '</b></div>' +
      '<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="width:100%;height:64px;margin-top:4px">' +
      '<polyline points="' + pts + '" fill="none" stroke="var(--acc)" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>' +
      '<div class="row between tiny dim2"><span>' + window.dateLbl(rows[0].date) + '</span><span>' + window.dateLbl(rows[rows.length - 1].date) + '</span></div></div>';
  };

  window.bodySheet = function () {
    var last = (window.S.body || []).slice(-1)[0] || {};
    var h = '<h3>' + window.L('قياسات جسمك', 'Body measurements') + '</h3>' +
      '<div class="tiny muted" style="margin:4px 0 10px">' + window.L('سجّل وزنك وقياساتك كل أسبوع — الأرقام بتتحول لرسم بياني.', 'Log weight and measurements weekly — the numbers become a chart.') + '</div>' +
      '<div class="row" style="gap:8px">' +
      '<input id="bodyW" type="number" step="0.1" placeholder="' + window.L('الوزن', 'Weight') + '" value="' + (last.weight || '') + '">' +
      '<input id="bodyWa" type="number" step="0.1" placeholder="' + window.L('الخصر', 'Waist') + '">' +
      '</div><div class="row" style="gap:8px;margin-top:8px">' +
      '<input id="bodyC" type="number" step="0.1" placeholder="' + window.L('الصدر', 'Chest') + '">' +
      '<input id="bodyA" type="number" step="0.1" placeholder="' + window.L('الذراع', 'Arm') + '">' +
      '</div>' +
      '<button class="btn primary big" style="margin-top:10px" data-act="bodyLog">' + window.L('سجّل النهاردة', 'Log today') + '</button>' +
      window.bodyChart('weight', window.L('الوزن (كجم)', 'Weight (kg)')) +
      window.bodyChart('waist', window.L('الخصر (سم)', 'Waist (cm)')) +
      window.bodyChart('chest', window.L('الصدر (سم)', 'Chest (cm)')) +
      window.bodyChart('arm', window.L('الذراع (سم)', 'Arm (cm)'));
    window.sheet(h);
  };
})();
