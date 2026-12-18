/* ===== تمارين المستخدم + تعديل اليوم ===== */
(function () {
  'use strict';

  window.hydrateCustom = function () {
    (window.S.customEx || []).forEach(function (c) {
      if (window.EXBY[c.id]) return;
      var e = {
        id: c.id, ar: c.name, en: c.name, m: c.m, eq: c.eq, lvl: 2,
        cueAr: c.personal ? 'تمرين من برنامجك الشخصي.' : 'تمرين ضفته بنفسك. سجّل فيه عادي زي أي تمرين تاني.',
        cueEn: c.personal ? 'From your personal plan.' : 'A custom exercise you added. Log it like any other.',
        misAr: 'خد بالك من الأداء الصح وانت مش متأكد من الحركة.',
        misEn: 'Be careful with form on a movement you are unsure about.',
        ref: c.ref || null, personal: !!c.personal,
        custom: true
      };
      window.EX.push(e);
      window.EXBY[e.id] = e;
    });
  };

  window.dayExList = function (day) {
    var p = window.getProgram();
    if (!p || !day) return [];
    var di = window.S.dayIdx % p.plan.length;
    var ov = window.S.overrides[p.id] && window.S.overrides[p.id][di];
    return ov || day.ex;
  };

  window.saveDayList = function (list) {
    var p = window.getProgram();
    if (!p) return;
    var di = window.S.dayIdx % p.plan.length;
    window.S.overrides[p.id] = window.S.overrides[p.id] || {};
    window.S.overrides[p.id][di] = list;
    window.save();
  };

  window.createCustom = function (name, m, eq) {
    name = (name || '').trim();
    if (!name) return null;
    var id = 'c' + Date.now();
    window.S.customEx = window.S.customEx || [];
    window.S.customEx.push({ id: id, name: name, m: m, eq: eq });
    var e = {
      id: id, ar: name, en: name, m: m, eq: eq, lvl: 2,
      cueAr: 'تمرين ضفته بنفسك. سجّل فيه عادي زي أي تمرين تاني.',
      cueEn: 'A custom exercise you added. Log it like any other.',
      misAr: 'خد بالك من الأداء الصح وانت مش متأكد من الحركة.',
      misEn: 'Be careful with form on a movement you are unsure about.',
      custom: true
    };
    window.EX.push(e);
    window.EXBY[id] = e;
    window.save();
    if (window.touch) window.touch('exercise', id);
    return id;
  };

  /* ---------- form ---------- */
  window.openCustomForm = function (cbName) {
    var mOpts = window.MUSCLES.map(function (m) {
      return '<option value="' + m.k + '">' + (window.S.lang === 'en' ? m.en : m.ar) + '</option>';
    }).join('');
    var eOpts = window.EQUIPS.map(function (q) {
      return '<option value="' + q.k + '">' + (window.S.lang === 'en' ? q.en : q.ar) + '</option>';
    }).join('');
    var h = '<div class="row between"><h3>' + window.L('تمرين من عندك', 'Your own exercise') + '</h3>' +
      '<button class="iconbtn ghost" data-act="closeSheet">✕</button></div>' +
      '<div style="margin-top:12px">' +
      '<label class="tiny muted">' + window.L('اسم التمرين (عربي أو إنجليزي)', 'Exercise name') +
      '<input id="cName" placeholder="' + window.L('مثال: بنش دمبل على الكابل', 'e.g. Cable dumbbell press') + '" style="margin-top:5px"></label>' +
      '<label class="tiny muted" style="display:block;margin-top:10px">' + window.L('العضلة', 'Muscle') +
      '<select id="cMus" style="margin-top:5px">' + mOpts + '</select></label>' +
      '<label class="tiny muted" style="display:block;margin-top:10px">' + window.L('الجهاز', 'Equipment') +
      '<select id="cEq" style="margin-top:5px">' + eOpts + '</select></label>' +
      '</div>' +
      '<button class="btn primary big" style="margin-top:16px" data-act="saveCustom" data-cb="' + (cbName || '') + '">' +
      window.L('ضيفه', 'Add it') + '</button>' +
      '<div class="tiny dim2" style="margin-top:10px">' + window.L('هيتحفظ في مكتبتك ويتسجل فيه سيت عادي.', 'It is saved to your library and logs sets like any exercise.') + '</div>';
    window.sheet(h);
    setTimeout(function () { var el = document.getElementById('cName'); if (el) el.focus(); }, 120);
  };

  window.saveCustom = function (cb) {
    var name = document.getElementById('cName').value;
    var m = document.getElementById('cMus').value;
    var eq = document.getElementById('cEq').value;
    if (!name.trim()) { window.toast(window.L('اكتب اسم التمرين', 'Type the exercise name'), 'bad'); return; }
    var id = window.createCustom(name, m, eq);
    window.closeSheet();
    window.toast(window.L('اتضاف لمكتبتك', 'Added to your library'));
    if (cb === 'session') window.addEntry(id);
    else if (cb === 'day') window.addToDay(id);
    else if (cb === 'replace') window.replaceInDay(window.__replaceIdx, id);
    else window.render();
  };

  /* ---------- edit a program day ---------- */
  window.dayEditSheet = function () {
    var day = window.todayDay();
    if (!day) return;
    var list = window.dayExList(day);
    var h = '<div class="row between"><h3>' + window.L('تعديل اليوم', 'Edit this day') + '</h3>' +
      '<button class="iconbtn ghost" data-act="closeSheet">✕</button></div>' +
      '<div class="tiny muted">' + window.L('بدّل أو شيل أي تمرين وحط اللي انت عايزه.', 'Swap or remove anything and put your own.') + '</div>' +
      '<div style="margin-top:12px">' + list.map(function (it, i) {
        var e = window.EXBY[it.x];
        return '<div class="kv"><span>' + (e ? window.exName(e) : it.x) + '</span>' +
          '<span class="row" style="gap:6px">' +
          '<button class="btn tiny ghost" data-act="replaceInDay" data-i="' + i + '">' + window.L('بدّل', 'Swap') + '</button>' +
          '<button class="btn tiny ghost" data-act="delFromDay" data-i="' + i + '" style="color:var(--red)">' + window.L('شيل', 'Remove') + '</button>' +
          '</span></div>';
      }).join('') + '</div>' +
      '<button class="btn big" style="margin-top:14px" data-act="addToDayBtn">+ ' + window.L('أضف تمرين', 'Add exercise') + '</button>' +
      '<button class="btn primary big" style="margin-top:8px" data-act="closeSheet">' + window.L('خلصت', 'Done') + '</button>';
    window.sheet(h);
  };

  window.addToDay = function (exId) {
    var day = window.todayDay();
    if (!day) return;
    var list = window.dayExList(day).slice();
    list.push({ x: exId, s: 3, r: '8-12' });
    window.saveDayList(list);
    window.closeSheet();
    window.render();
    window.toast(window.L('اتضاف لليوم', 'Added to the day'));
  };

  window.replaceInDay = function (i, exId) {
    var day = window.todayDay();
    if (!day) return;
    var list = window.dayExList(day).slice();
    var old = list[i] || {};
    list[i] = { x: exId, s: old.s || 3, r: old.r || '8-12' };
    window.saveDayList(list);
    window.closeSheet();
    window.render();
    window.toast(window.L('اتبدّل', 'Swapped'));
  };

  window.delFromDay = function (i) {
    var day = window.todayDay();
    if (!day) return;
    var list = window.dayExList(day).slice();
    list.splice(i, 1);
    window.saveDayList(list);
    window.dayEditSheet();
    window.render();
  };

  /* replace inside a running session */
  window.replaceInSession = function (ei, exId) {
    var a = window.S.active;
    if (!a) return;
    var entry = a.entries[ei];
    a.entries[ei] = { x: exId, target: entry.target, sets: [], ss: entry.ss };
    window.save();
    window.closeSheet();
    window.render();
  };
})();
