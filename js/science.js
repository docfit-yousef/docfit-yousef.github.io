/* ===== الأساس العلمي: حجم تدريب، RIR، تقدم، ألياف، بروتين ===== */
(function () {
  'use strict';

  var RULES = [
    ['vertical-pull', /pull-?up|chin-?up|pulldown|lat pull/i],
    ['horizontal-pull', /row|face pull|rear delt/i],
    ['vertical-push', /overhead press|military|shoulder press|arnold press|push press|handstand/i],
    ['horizontal-push', /bench|push-?up|dip|fly|chest press/i],
    ['squat', /squat|leg press|hack|lunge|split squat|step-?up|pistol/i],
    ['hinge', /deadlift|rdl|romanian|hip thrust|good morning|hyperextension|swing|pull-?through/i],
    ['isolation', /curl|extension|raise|pushdown|kickback|shrug|calf|crunch|plank|fly|pec deck|pullover|ab/i]
  ];
  window.patternOf = function (ex) {
    if (!ex) return 'isolation';
    var s = (ex.en || '') + ' ' + (ex.id || '');
    for (var i = 0; i < RULES.length; i++) if (RULES[i][1].test(s)) return RULES[i][0];
    return 'isolation';
  };

  var SECONDARY = {
    'horizontal-push': { triceps: 0.5, shoulders: 0.5 },
    'vertical-push': { triceps: 0.5, shoulders: 0.5 },
    'horizontal-pull': { biceps: 0.5, shoulders: 0.3 },
    'vertical-pull': { biceps: 0.5 },
    'squat': { glutes: 0.5, hams: 0.3 },
    'hinge': { glutes: 0.5, back: 0.5 },
    'isolation': {}
  };

  window.VOLUME_TARGET = {
    chest: [10, 20], back: [12, 20], shoulders: [8, 16], biceps: [6, 14], triceps: [6, 14],
    quads: [10, 18], hams: [8, 16], glutes: [6, 14], calves: [6, 14], abs: [6, 16],
    forearms: [4, 10], full: [0, 0], cardio: [0, 0]
  };

  function lastWeekSessions() {
    var now = Date.now(), week = 7 * 864e5;
    return (window.S.sessions || []).filter(function (s) {
      return now - new Date(s.date).getTime() <= week;
    });
  }

  window.weeklySets = function () {
    var out = {};
    Object.keys(window.VOLUME_TARGET).forEach(function (k) { out[k] = 0; });
    lastWeekSessions().forEach(function (s) {
      (s.entries || []).forEach(function (e) {
        var ex = window.EXBY[e.x];
        if (!ex) return;
        var n = (e.sets || []).length;
        if (!n) return;
        var pat = window.patternOf(ex);
        var m = ex.m;
        if (out[m] !== undefined) out[m] += n;
        var sec = SECONDARY[pat] || {};
        Object.keys(sec).forEach(function (k2) {
          if (out[k2] !== undefined) out[k2] += n * sec[k2];
        });
      });
    });
    Object.keys(out).forEach(function (k) { out[k] = Math.round(out[k] * 10) / 10; });
    return out;
  };

  window.volumeStatus = function (muscle) {
    var v = window.weeklySets()[muscle] || 0;
    var t = window.VOLUME_TARGET[muscle] || [0, 0];
    if (!t[1]) return { v: v, state: 'na' };
    var state = v < t[0] ? 'low' : (v <= t[1] ? 'ok' : 'high');
    return { v: v, min: t[0], max: t[1], state: state };
  };

  window.nextWeight = function (exId, targetReps) {
    var ex = window.EXBY[exId];
    if (!ex) return null;
    var last = null;
    (window.S.sessions || []).slice().reverse().forEach(function (s) {
      if (last) return;
      (s.entries || []).forEach(function (e) {
        if (!last && e.x === exId && e.sets && e.sets.length) last = e.sets;
      });
    });
    if (!last) return null;
    var reps = targetReps || 8;
    var top = last[0];
    var allHit = last.every(function (x) { return (x.r || 0) >= reps; });
    var nearFail = last.every(function (x) { return !x.rpe || x.rpe <= 9; });
    var pat = window.patternOf(ex);
    var inc = pat === 'isolation' ? 1.25 : (/squat|hinge/.test(pat) ? 5 : 2.5);
    if (allHit && nearFail) {
      return { w: Math.round((top.w + inc) * 2) / 2, inc: inc, up: true, last: top,
        why: { ar: 'خلصت ' + last.length + ' سِتات × ' + reps + ' عدّة أو أكتر وأنت مش عند الفشل، فالزيادة الجاية ' + inc + ' كجم.',
               en: 'You hit ' + last.length + ' sets of ' + reps + '+ without going to failure, so add ' + inc + ' kg.' } };
    }
    return { w: top.w, inc: 0, up: false, last: top,
      why: { ar: 'لسه محتاج توصل ' + reps + ' عدّات في كل السِتات قبل ما نزوّد الوزن.',
             en: 'Hit ' + reps + ' reps on every set before adding weight.' } };
  };

  window.deloadStatus = function () {
    var ss = (window.S.sessions || []).slice().sort(function (a, b) { return new Date(a.date) - new Date(b.date); });
    if (!ss.length) return { weeks: 0, due: false };
    var weeks = Math.floor((Date.now() - new Date(ss[0].date).getTime()) / (7 * 864e5));
    return { weeks: weeks, due: weeks >= 6 };
  };

  var FIBER = { protein: 0, carb: 2, veg: 2.5, fruit: 2, fat: 3, drink: 0 };
  window.fiberOf = function (key, grams) {
    var cat = (window.FOODCAT && window.FOODCAT[key]) || 'carb';
    return Math.round((FIBER[cat] || 0) * grams / 100 * 10) / 10;
  };
  window.dietScience = function (t, diet, profile) {
    if (!t) return null;
    var w = +(profile && profile.weight) || 0;
    var pMin = Math.round(1.6 * w), pMax = Math.round(2.2 * w);
    var perMeal = (diet && diet.meals) ? diet.meals.filter(function (m) { return !m.pre; }).map(function (m) { return m.macros.p; }) : [];
    var fiber = 0;
    if (diet && diet.meals) {
      diet.meals.forEach(function (m) {
        (m.items || []).forEach(function (it) {
          var k = it.f ? it.f.k : (it.k || '');
          fiber += window.fiberOf(k, it.g);
        });
      });
    }
    var goal = (profile && profile.goal) || 'maintain';
    var rate = goal === 'cut' ? [0.5, 1.0] : goal === 'bulk' ? [0.25, 0.5] : [0, 0.25];
    return {
      proteinRange: [pMin, pMax],
      proteinOk: t.protein >= pMin && t.protein <= pMax + 10,
      perMeal: perMeal,
      perMealOk: perMeal.length ? perMeal.every(function (p) { return p >= 20 && p <= 45; }) : true,
      fiber: Math.round(fiber),
      fiberOk: fiber >= 25,
      weeklyRate: rate,
      weeklyKg: [Math.round(w * rate[0] / 100 * 10) / 10, Math.round(w * rate[1] / 100 * 10) / 10]
    };
  };
})();
