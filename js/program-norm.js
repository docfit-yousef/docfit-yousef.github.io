/* ===== تطبيع البرامج: أقصى ٣ مجموعات للتمرين + توزيع الحجم على زوايا ===== */
(function () {
  'use strict';

  var MAX_SETS = 2;
  var MAX_EX_PER_DAY = 8;
  function dayCap(planLen) { return planLen <= 3 ? 10 : 8; }

  function weeklySetsOf(plan) {
    var out = {};
    (plan || []).forEach(function (day) {
      (day.ex || []).forEach(function (it) {
        var e = window.EXBY[it.x];
        if (!e) return;
        out[e.m] = (out[e.m] || 0) + (it.s || 0);
      });
    });
    return out;
  }

  function usedParts(plan) {
    var used = {};
    (plan || []).forEach(function (day) {
      (day.ex || []).forEach(function (it) {
        (window.partsOfExercise ? window.partsOfExercise(it.x) : []).forEach(function (k) { used[k] = 1; });
      });
    });
    return used;
  }

  function pickExtra(muscle, plan, usedIds, usedPartsMap) {
    var parts = (window.ANATOMY && window.ANATOMY[muscle]) || [];
    for (var i = 0; i < parts.length; i++) {
      var key = muscle + ':' + parts[i].k;
      if (usedPartsMap[key]) continue;
      var cands = parts[i].ex.map(function (id) { return window.EXBY[id]; })
        .filter(function (e) { return e && !usedIds[e.id]; });
      if (cands.length) return cands[0];
    }
    // لو كل الأجزاء متغطية، هات أي تمرين تاني لنفس العضلة
    var any = window.EX.filter(function (e) { return e.m === muscle && !usedIds[e.id]; });
    return any[0] || null;
  }

  /* بيرجع نسخة مطبّعة: كل تمرين ٢-٣ مجموعات، والحجم موزّع على تمرينين/تلاتة */
  window.normalizeProgram = function (p) {
    if (!p || !p.plan || p.__norm) return p;
    var usedIds = {};
    var plan = p.plan.map(function (day) {
      return {
        ar: day.ar, en: day.en, rest: day.rest,
        ex: (day.ex || []).map(function (it) {
          usedIds[it.x] = 1;
          return { x: it.x, s: Math.min(MAX_SETS, it.s || 2), r: it.r, rir: it.rir, ss: it.ss || 0, note: it.note || '' };
        })
      };
    });

    // لو عضلة حجمها الأسبوعي أقل من ١٠ سِتات، ضيف تمرين بزاوية تانية
    var wk = weeklySetsOf(plan);
    Object.keys(wk).forEach(function (m) {
      if (!window.VOLUME_TARGET || !window.VOLUME_TARGET[m] || !window.VOLUME_TARGET[m][0]) return;
      var need = window.VOLUME_TARGET[m][0];
      if (wk[m] >= need) return;
      // نضيف تمارين بزوايا مختلفة لحد ما نوصل للمدى
      for (var guard = 0; guard < 6 && wk[m] < need; guard++) {
        var usedP = usedParts(plan);
        var extra = pickExtra(m, plan, usedIds, usedP);
        if (!extra) break;
        usedIds[extra.id] = 1;
        var target = -1;
        plan.forEach(function (d, i) {
          if (target >= 0) return;
          if ((d.ex || []).some(function (it) { var e = window.EXBY[it.x]; return e && e.m === m; })) target = i;
        });
        if (target < 0) target = 0;
        if (plan[target].rest) break;
        // لو اليوم مليان، دور على يوم تاني لنفس العضلة
        if (plan[target].ex.length >= dayCap(plan.length)) {
          var alt = -1;
          plan.forEach(function (d, i) {
            if (alt >= 0 || d.rest || i === target) return;
            if ((d.ex || []).some(function (it) { var e = window.EXBY[it.x]; return e && e.m === m; })) alt = i;
          });
          if (alt >= 0 && plan[alt].ex.length < dayCap(plan.length)) target = alt;
          else break;
        }
        plan[target].ex.push({ x: extra.id, s: 2, r: '10-12', rir: 1, ss: 0, note: '' });
        wk[m] += 2;
      }
    });

    // قص الأيام الطويلة: شيل التمارين الزيادة اللي مش أساسية والأجزاء بتاعتها متغطية في يوم تاني
    plan.forEach(function (d) {
      while (d.ex.length > dayCap(plan.length)) {
        var idx = -1;
        for (var i = d.ex.length - 1; i >= 0; i--) {
          var it = d.ex[i];
          if (it.main) continue;
          var parts = window.partsOfExercise(it.x);
          var coveredElsewhere = parts.every(function (key) {
            return plan.some(function (d2) {
              return d2 !== d && (d2.ex || []).some(function (it2) {
                return window.partsOfExercise(it2.x).indexOf(key) >= 0;
              });
            });
          });
          if (coveredElsewhere) { idx = i; break; }
        }
        if (idx < 0) break;
        d.ex.splice(idx, 1);
      }
    });

    return Object.assign({}, p, { plan: plan, __norm: true });
  };
})();
