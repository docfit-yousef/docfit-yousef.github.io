/* ===== خطة أكل مبنية على اختيارات المستخدم ===== */



/* ===== الأنظمة التلاتة: تنشيف / ثبات / تضخيم ===== */
window.DIET_SYSTEMS = {
  cut: {
    ar: 'تنشيف', en: 'Cut',
    pPerKg: 2.2, fPerKg: 0.8, kcalFactor: -0.18,
    weights: { breakfast: 0.22, lunch: 0.30, dinner: 0.28, snack: 0.14 },
    preShare: 0.08, vegAll: true, snackKind: 'protein-fruit',
    carbCycle: { train: 1, rest: 0.82 },
    rules: {
      ar: ['ترتيب الوجبات مرن ما عدا وجبة قبل التمرين ووجبة بعده.',
           '٥ لتر مياه على مدار اليوم + ١.٥ لتر أثناء التمرين.',
           'ملح لحد ١٠ جم في اليوم، و١ جم في نص التمرين.',
           '٥ جم كرياتين بعد آخر وجبة يوم التمرين.',
           'ممنوع إضافة زبدة أو زيت أو سمنة في الطهي غير اللي مكتوب.',
           'التوابل والمشروبات الزيرو والخل والليمون مسموحين.',
           'لو الجوع شديد: ٢٠٠ جم خس أو خيار.',
           'يوم الراحة: نفس الأكل بس الكارب أقل والبطاطس بدل الرز.'],
      en: ['Meal order is flexible except the pre- and post-workout meals.',
           '5 L of water across the day plus 1.5 L during training.',
           'Up to 10 g salt a day, 1 g mid-workout.',
           '5 g creatine after the last meal on training days.',
           'No added butter, oil or ghee beyond what the plan lists.',
           'Spices, zero-cal sauces and drinks are fine.',
           'Very hungry? 200 g lettuce or cucumber.',
           'Rest day: same foods, fewer carbs, potato instead of rice.']
    },
    subs: [
      ['chicken_breast', ['beef_steak', 1.1], ['fish_grill', 1.2], ['liver', 1.0], ['shrimp', 1.2]],
      ['yogurt', ['milk', 2.5], ['cottage', 1.0]],
      ['rice', ['pasta', 1.0], ['potato', 1.0]],
      ['potato', ['oats', 0.25]],
      ['tomato', ['watermelon', 0.5]]
    ],
    note: { ar: 'بروتين عالي عشان تحافظ على العضل، وكارب أقل حوالين التمرين.', en: 'High protein to keep muscle; carbs mostly around training.' }
  },
  maintain: {
    ar: 'ثبات', en: 'Maintain',
    pPerKg: 2.0, fPerKg: 0.9, kcalFactor: 0,
    weights: { breakfast: 0.25, lunch: 0.32, dinner: 0.28, snack: 0.15 },
    preShare: 0.10, vegAll: false, snackKind: 'mixed',
    note: { ar: 'توزيع متوازن: بروتين ثابت كل يوم وكارب حسب نشاطك.', en: 'Balanced: steady protein, carbs by activity.' }
  },
  bulk: {
    ar: 'تضخيم', en: 'Bulk',
    pPerKg: 1.9, fPerKg: 1.0, kcalFactor: 0.12,
    weights: { breakfast: 0.24, lunch: 0.30, dinner: 0.28, snack: 0.18 },
    preShare: 0.13, vegAll: false, snackKind: 'carb-protein',
    note: { ar: 'سعرات أعلى وكارب أكتر حوالين التمرين عشان تبني.', en: 'More calories and carbs around training to build.' }
  }
};

window.DIET_PREFS = function () {
  var p = (window.S && window.S.prefs) || {};
  return {
    liked: p.liked || {},
    disliked: p.disliked || {},
    allergies: p.allergies || [],
    cook: p.cook || 'home',
    weak: p.weak || [],
    trainGoal: p.trainGoal || 'muscle',
    goal: p.goal || (window.S.profile && window.S.profile.goal) || 'maintain',
    meals: p.meals || (window.S.profile && window.S.profile.meals) || 4,
    budget: p.budget || (window.S.profile && window.S.profile.budget) || 'mid',
    preSize: (window.S.profile && window.S.profile.preSize !== undefined) ? window.S.profile.preSize : 1
  };
};

var BLOCKED_BY_SYSTEM = {
  cut: ['baladi', 'fino', 'toast', 'baladi_cheese_sand', 'shawarma', 'burger', 'pizza', 'feteer']
};
var HARD_BAN = ['molokhia_chicken', 'beans_white', 'beans_dry', 'milk', 'tea_milk', 'coffee_milk', 'honey', 'almond', 'cashew', 'pistachio', 'hazelnut', 'seeds',
  'feteer', 'koshary', 'shawarma', 'burger', 'pizza', 'baladi_cheese_sand', 'biscuit', 'cornflakes', 'sausage'];

/* سقف الجرام لكل فئة في الوجبة الواحدة */
var CAT_MAX_G = { protein: 200, carb: 250, veg: 200, fruit: 200, fat: 15, legume: 150, dairy: 200 };

var CAP_SCALE = 1;
function capOf(k) {
  var cat = window.FOODCAT[k] || 'other';
  var base = 200;
  if (k === 'fava' || k === 'lentils' || k === 'chickpeas' || k === 'beans_white') return Math.round(150 * CAP_SCALE);
  if (cat === 'protein') return Math.round(200 * CAP_SCALE);
  if (cat === 'carb') return Math.round(250 * CAP_SCALE);
  if (cat === 'veg') return Math.round(200 * CAP_SCALE);
  if (cat === 'fat') return Math.round(15 * CAP_SCALE);
  if (cat === 'fruit') return Math.round(200 * CAP_SCALE);
  return base;
}
function capOfOld(k) {
  var cat = window.FOODCAT[k] || 'other';
  if (k === 'fava' || k === 'lentils' || k === 'chickpeas' || k === 'beans_white') return 150;
  if (cat === 'protein') return 200;
  if (cat === 'carb') return 250;
  if (cat === 'veg') return 200;
  if (cat === 'fat') return 15;
  if (cat === 'fruit') return 200;
  return 200;
}

function allowed(f, prefs) {
  if (HARD_BAN.indexOf(f.k) >= 0) return false;
  var blocked = BLOCKED_BY_SYSTEM[prefs.goal || 'maintain'] || [];
  if (blocked.indexOf(f.k) >= 0) return false;
  var k = f.k;
  if (prefs.disliked[k]) return false;
  if ((prefs.allergies || []).indexOf(k) >= 0) return false;
  var cat = window.FOODCAT[k] || 'other';
  if (cat === 'drink') return false;
  return true;
}
var SLOT_POOLS = {
  breakfast: {
    protein: ['eggs','fava','cottage','white_cheese'],
    carb: ['potato','baladi','fino','toast','oats'],
    fat: ['oil','ghee','olive_oil','olives','peanuts','pumpkin_seeds']
  },
  lunch: {
    protein: ['chicken_breast','beef_kofta','beef_steak','fish_grill','liver','lentils','chickpeas','tuna_can','sardine','shrimp','hamam'],
    carb: ['rice','pasta','potato','baladi','fino','oats'],
    fat: ['oil','olive_oil','ghee','olives','peanuts']
  },
  dinner: {
    protein: ['tuna_can','cottage','sardine','liver','chicken_breast','beef_kofta','fish_grill','shrimp','lentils','chickpeas'],
    carb: ['potato','rice','pasta','baladi','fino','toast'],
    fat: ['olive_oil','oil','ghee','olives','peanuts']
  },
  snack: {
    protein: ['yogurt','cottage','tuna_can','protein_shake','white_cheese'],
    carb: ['banana','apple','orange','dates','toast','baladi','grapes','guava'],
    fat: ['peanuts','pumpkin_seeds','olives']
  }
};
function poolFor(slot, cat, prefs) {
  var ids = (SLOT_POOLS[slot] || {})[cat] || [];
  return ids.map(function (k) { return window.FOODDBIDX[k]; })
            .filter(function (f) { return f && allowed(f, prefs); });
}
function poolBy(cat, prefs) {
  return window.FOODDB
    .map(function (r) { return window.FOODDBIDX[r[0]]; })
    .filter(function (f) { return (window.FOODCAT[f.k] || 'other') === cat && allowed(f, prefs); });
}
function pickFrom(list, prefs, used) {
  if (!list.length) return null;
  var liked = list.filter(function (f) { return prefs.liked[f.k]; });
  var base = liked.length ? liked : list;
  for (var i = 0; i < base.length; i++) {
    var cand = base[(i + Math.floor(Math.random() * base.length)) % base.length];
    if (!used[cand.k]) { used[cand.k] = 1; return cand; }
  }
  return base[0];
}

function mealMacros(items) {
  var t = { p: 0, c: 0, f: 0 };
  items.forEach(function (it) {
    var k = it.g / 100;
    t.p += it.f.p * k; t.c += it.f.c * k; t.f += it.f.f * k;
  });
  return t;
}
function kcalOf(items) {
  var m = mealMacros(items);
  return m.p * 4 + m.c * 4 + m.f * 9;
}

/* يبني وجبة: بروتين + كارب + دهن (+ خضار) بحيث تقرب من نصيبها من الماكروز */
function buildMeal(slot, share, prefs, used, veg) {
  var prots = poolFor(slot, 'protein', prefs);
  var carbs = poolFor(slot, 'carb', prefs);
  var fats = poolFor(slot, 'fat', prefs);
  var items = [];
  var P = pickFrom(prots, prefs, used);
  var C = pickFrom(carbs, prefs, used);
  var F = pickFrom(fats, prefs, used);
  if (!P || !C) return null;
  // الكارب: يغطي أغلب الكارب المطلوب
  var gC = Math.max(30, Math.min(capOf(C.k), Math.round(share.c * 0.75 * 100 / (C.c || 20))));
  items.push({ f: C, g: gC, role: 'c' });
  // البروتين: يكمل الباقي
  var needP = Math.max(0, share.p - (C.p * gC / 100));
  var gP = Math.max(60, Math.min(capOf(P.k), Math.round(needP * 100 / (P.p || 20))));
  items.push({ f: P, g: gP, role: 'p' });
  // الدهن
  if (F) {
    var fromC = C.f * gC / 100, fromP = P.f * gP / 100;
    var needF = Math.max(0, share.f - fromC - fromP);
    var gF = Math.round(needF * 100 / (F.f || 50));
    if (gF >= 5) items.push({ f: F, g: Math.min(capOf(F.k), gF), role: 'f' });
  }
  if (veg) {
    var vegIds = slot === 'breakfast' ? ['tomato', 'cucumber']
      : ['tomato', 'cucumber', 'lettuce', 'salad_green', 'okra', 'green_beans', 'zucchini', 'eggplant'];
    var vpool = vegIds.map(function (k) { return window.FOODDBIDX[k]; }).filter(function (f) { return f && allowed(f, prefs); });
    if (!vpool.length) vpool = poolBy('veg', prefs);
    var V = pickFrom(vpool, prefs, used);
    if (V) items.push({ f: V, g: 150, role: 'v' });
  }
  // ضبط السعرات بزيادة/تقليل الكارب
  var target = share.p * 4 + share.c * 4 + share.f * 9;
  for (var i = 0; i < 24; i++) {
    var diff = target - kcalOf(items);
    if (Math.abs(diff) < 40) break;
    var carb = items.filter(function (x) { return x.role === 'c'; })[0];
    if (!carb) break;
    var step = diff > 0 ? 10 : -10;
    var ng = carb.g + step;
    if (ng < 30 || ng > (carb.f.max || 250)) break;
    carb.g = ng;
  }
  return items;
}

window.buildDietFromPrefs = function (t, prefsIn, dayType) {
  if (!t) return null;
  var prefs = Object.assign({ liked: {}, disliked: {}, allergies: [] }, window.DIET_PREFS ? window.DIET_PREFS() : {}, prefsIn || {});
  prefs.liked = prefs.liked || {};
  prefs.disliked = prefs.disliked || {};
  prefs.allergies = prefs.allergies || [];
  var sys0 = window.DIET_SYSTEMS[prefs.goal || 'maintain'] || window.DIET_SYSTEMS.maintain;
  var trainDay = dayType !== 'rest';
  if (sys0.carbCycle) {
    var cf = trainDay ? sys0.carbCycle.train : sys0.carbCycle.rest;
    var c2 = Math.round(t.carbs * cf);
    t = { protein: t.protein, carbs: c2, fat: t.fat, kcal: Math.round(t.protein * 4 + c2 * 4 + t.fat * 9),
          bmr: t.bmr, tdee: t.tdee, water: t.water, waterTraining: t.waterTraining, perKgProtein: t.perKgProtein, goal: t.goal };
  }
  var n = Math.max(3, Math.min(6, +prefs.meals || 4));
  var used = {};
  var shares = [];
  var sys = window.DIET_SYSTEMS[(prefs.goal || (window.S.profile && window.S.profile.goal) || 'maintain')] || window.DIET_SYSTEMS.maintain;
  var baseW = sys.weights;
  var slotOrder = {
    3: ['breakfast', 'lunch', 'dinner'],
    4: ['breakfast', 'lunch', 'snack', 'dinner'],
    5: ['breakfast', 'snack', 'lunch', 'snack', 'dinner'],
    6: ['breakfast', 'snack', 'lunch', 'snack', 'dinner', 'snack']
  }[n];

  // قبل التمرين
  var pre = null, tp = t.protein, tc = t.carbs, tf = t.fat, tk = t.kcal;
  if (prefs.preSize > 0) {
    var b = window.FOODDBIDX.banana, d = window.FOODDBIDX.dates;
    var preKcal = Math.round(Math.min(340, Math.max(140, t.kcal * (sys.preShare || 0.10))) * prefs.preSize);
    var preC = preKcal * 0.9 / 4;
    var items0 = [];
    if (b) items0.push({ f: b, g: Math.min(b.max || 150, Math.round(preC * 0.45 * 100 / b.c)), role: 'pre' });
    if (d) items0.push({ f: d, g: Math.min(d.max || 80, Math.round(preC * 0.55 * 100 / d.c)), role: 'pre' });
    if (items0.length) {
      var pm = mealMacros(items0);
      pre = { items: items0, label: { ar: 'قبل التمرين', en: 'Pre-workout' }, pre: true, veg: false };
      tk -= pm.p * 4 + pm.c * 4 + pm.f * 9; tp -= pm.p; tc -= pm.c; tf -= pm.f;
    }
  }

  CAP_SCALE = (prefs.meals || 4) <= 3 ? 1.25 : 1;
  var labels = {
    breakfast: { ar: 'فطار', en: 'Breakfast' },
    lunch: { ar: 'غدا', en: 'Lunch' },
    dinner: { ar: 'عشا', en: 'Dinner' },
    snack: { ar: 'سناك', en: 'Snack' }
  };
  var totals = { p: 0, c: 0, f: 0 };
  var meals = [];
  var wSum = slotOrder.reduce(function (a, sl) { return a + baseW[sl]; }, 0);
  slotOrder.forEach(function (slot) {
    var w = baseW[slot] / wSum;
    var share = { p: tp * w, c: tc * w, f: tf * w };
    totals.p += share.p; totals.c += share.c; totals.f += share.f;
    var items = buildMeal(slot, share, prefs, used, slot === 'lunch' || slot === 'dinner' || (sys.vegAll && slot === 'breakfast'));
    if (items) {
      meals.push({
        items: items, label: labels[slot],
        veg: slot === 'lunch' || slot === 'dinner',
        kcal: Math.round(kcalOf(items)),
        macros: (function () { var m = mealMacros(items); return { p: Math.round(m.p), c: Math.round(m.c), f: Math.round(m.f) }; })()
      });
    }
  });
  if (pre) {
    pre.kcal = Math.round(kcalOf(pre.items));
    var pmm = mealMacros(pre.items);
    pre.macros = { p: Math.round(pmm.p), c: Math.round(pmm.c), f: Math.round(pmm.f) };
    meals.splice(Math.min(1, meals.length), 0, pre);
  }
  // البروتين أول: نرفع البروتين لحد الهدف قبل ما نظبط السعرات
  for (var pp = 0; pp < 40; pp++) {
    var nowP = meals.reduce(function (a, m) { return a + mealMacros(m.items).p; }, 0);
    if (nowP >= tp - 8) break;
    var grew = false;
    for (var mi2 = 0; mi2 < meals.length && !grew; mi2++) {
      var pit = meals[mi2].items.filter(function (x) { return x.role === 'p'; })[0];
      if (!pit) continue;
      var capP = Math.min(capOf(pit.f.k), pit.f.max || 250);
      if (pit.g + 10 <= capP) { pit.g += 10; grew = true; }
    }
    if (!grew) break;
  }

  // ضبط أخير: نلف على الوجبات لحد ما السعرات تقرب من الهدف
  for (var pass = 0; pass < 60; pass++) {
    var nowK = meals.reduce(function (a, m) { return a + kcalOf(m.items); }, 0);
    var gap = tk - nowK;
    if (Math.abs(gap) <= 45) break;
    var step = gap > 0 ? 10 : -10;
    var moved = false;
    var order = ['c', 'p', 'f'];
    for (var oi = 0; oi < order.length && !moved; oi++) {
      for (var mi = 0; mi < meals.length && !moved; mi++) {
        var it = meals[mi].items.filter(function (x) { return x.role === order[oi]; })[0];
        if (!it) continue;
        var cap = Math.min(capOf(it.f.k), it.f.max || 250);
        var ng = it.g + step;
        if (ng < 25 || ng > cap) continue;
        it.g = ng;
        moved = true;
      }
    }
    if (!moved) break;
  }
  // لو لسه فيه فرق سعرات بعد السقوف، ضيف صنف إضافي بدل ما نزوّد كمية فوق السقف
  var guard2 = 0;
  while (guard2++ < 40) {
    var cur = meals.reduce(function (a, m) { return a + kcalOf(m.items); }, 0);
    var gap2 = tk - cur;
    if (gap2 < 40) break;
    var curP0 = meals.reduce(function (a, m) { return a + mealMacros(m.items).p; }, 0);
    var curC0 = meals.reduce(function (a, m) { return a + mealMacros(m.items).c; }, 0);
    var wants0 = (curP0 < tp - 8) ? ['p', 'c'] : (curC0 < tc - 15 ? ['c', 'p'] : ['c', 'f']);
    var slots = meals.filter(function (m) { return !m.pre && (m.__tops || 0) < 3; });
    if (!slots.length) break;
    var target2 = slots[guard2 % slots.length];
    var extra = null;
    var wants = wants0;
    for (var wi = 0; wi < wants.length && !extra; wi++) {
      var role = wants[wi];
      var pool = poolBy(role === 'p' ? 'protein' : 'carb', prefs)
        .filter(function (f) { return !target2.items.some(function (x) { return x.f.k === f.k; }); });
      if (!pool.length) pool = poolBy(role === 'p' ? 'protein' : 'carb', prefs);
      if (pool.length) extra = { f: pool[0], role: role };
    }
    if (!extra) break;
    var k100 = (extra.f.p || 0) * 4 + (extra.f.c || 0) * 4 + (extra.f.f || 0) * 9;
    if (k100 < 30) k100 = 100;
    var grams = Math.round(Math.min(capOf(extra.f.k), (gap2 * 0.9) * 100 / k100));
    grams = Math.max(40, grams);
    target2.items.push({ f: extra.f, g: grams, role: extra.role, added: true });
    target2.__tops = (target2.__tops || 0) + 1;
  }

  // معايرة: البروتين على هدفه، والكارب يقفل السعرات (٣ دورات متناوبة)
  (function () {
    function roleItems(role) {
      var out = [];
      meals.forEach(function (m) { m.items.forEach(function (x) { if (x.role === role) out.push(x); }); });
      return out;
    }
    function totalK() { return meals.reduce(function (a, m) { return a + kcalOf(m.items); }, 0); }
    function pTotal() { return roleItems('p').reduce(function (a, x) { return a + (x.f.p || 0) * x.g / 100; }, 0); }
    function fTotal() { return roleItems('f').reduce(function (a, x) { return a + (x.f.f || 0) * x.g / 100; }, 0); }

    var wKg = (prefs.weight || (window.S.profile && window.S.profile.weight) || 0);
    var pTarget = wKg ? Math.min(Math.max(tp, 1.6 * wKg), 2.2 * wKg) : tp;
    var fTarget = wKg ? Math.min(Math.max(tf, 0.8 * wKg), 1.05 * wKg) : tf;

    var carbItems = roleItems('c').map(function (x) { return { x: x, base: x.g }; });
    function applyCarbs(mult) {
      carbItems.forEach(function (o) {
        o.x.g = Math.max(25, Math.min(capOf(o.x.f.k), Math.round(o.base * mult)));
      });
    }

    function calibrate() {
    for (var round = 0; round < 4; round++) {
      // ١) سعرات: بحث ثنائي على الكارب
      var lo = 0.05, hi = 4, mid = 1;
      for (var b = 0; b < 24; b++) {
        mid = (lo + hi) / 2;
        applyCarbs(mid);
        var kM = totalK();
        if (Math.abs(kM - tk) <= Math.max(10, tk * 0.006)) break;
        if (kM > tk) hi = mid; else lo = mid;
      }
      applyCarbs(mid);

      // ٢) بروتين: اضبط صنف البروتين على الفرق بين الهدف والبروتين الجاي من باقي الأصناف
      var pFromOthers = meals.reduce(function (a, m) {
        return a + m.items.reduce(function (b2, x) {
          return b2 + (x.role === 'p' ? 0 : (x.f.p || 0) * x.g / 100);
        }, 0);
      }, 0);
      var needFromProteinFoods = pTarget - pFromOthers;
      var pItems = roleItems('p');
      var pCur = pItems.reduce(function (a, x) { return a + (x.f.p || 0) * x.g / 100; }, 0);
      if (pItems.length && pCur > 0.5 && needFromProteinFoods > 0) {
        var fP = needFromProteinFoods / pCur;
        pItems.forEach(function (x) {
          x.g = Math.max(25, Math.min(capOf(x.f.k), Math.round(x.g * fP)));
        });
      }

      // ٣) دهون: اضبط صنف الدهون على هدف الدهون
      var fItems = roleItems('f');
      var fCur = fTotal();
      if (fItems.length && fCur > 0.5) {
        var fF = fTarget / fCur;
        fItems.forEach(function (x) {
          x.g = Math.max(2, Math.min(capOf(x.f.k), Math.round(x.g * fF)));
        });
      }

      if (Math.abs(totalK() - tk) <= tk * 0.012 && Math.abs(pTotal() - pTarget) <= 4 && Math.abs(fTotal() - fTarget) <= 4) break;
    }
    }
    calibrate();
    // لو الدهون أعلى من الهدف، شيل صنف الدهون الأصغر وأعد المعايرة
    for (var rm = 0; rm < 7; rm++) {
      if (fTotal() <= fTarget + 4) break;
      var fItemsAll = roleItems('f');
      if (!fItemsAll.length) break;
      var smallest = fItemsAll[0];
      fItemsAll.forEach(function (x) { if ((x.f.f || 0) * x.g < (smallest.f.f || 0) * smallest.g) smallest = x; });
      meals.forEach(function (m) {
        var idx = m.items.indexOf(smallest);
        if (idx >= 0) m.items.splice(idx, 1);
      });
      calibrate();
    }
    // شيل أي مكوّن كارب طلع أقل من ٥٠ جم (أرقام غريبة زي ٢٥ جم بطاطس)
    for (var tiny = 0; tiny < 4; tiny++) {
      var small = null;
      meals.forEach(function (m) {
        m.items.forEach(function (x) {
          if ((x.role === 'c' || x.role === 'p') && x.g < 50 && m.items.length > 2) small = small || { m: m, x: x };
        });
      });
      if (!small) break;
      var ix = small.m.items.indexOf(small.x);
      if (ix >= 0) small.m.items.splice(ix, 1);
      calibrate();
    }

    // لو الكارب وقف عند السقف والسعرات ناقصة، ضيف صنف كارب تاني في أقل وجبة
    for (var add2 = 0; add2 < 4; add2++) {
      if (Math.abs(totalK() - tk) <= tk * 0.015) break;
      if (totalK() > tk) break;
      var lowMeal = meals.filter(function (m) { return !m.pre; }).sort(function (a, b) { return a.kcal - b.kcal; })[0];
      var cFood2 = poolBy('carb', prefs).filter(function (f) {
        return !lowMeal.items.some(function (x) { return x.f.k === f.k; });
      })[0] || poolBy('carb', prefs)[0];
      if (!cFood2) break;
      lowMeal.items.push({ f: cFood2, g: 120, role: 'c' });
      carbItems.push({ x: lowMeal.items[lowMeal.items.length - 1], base: 120 });
      lowMeal.kcal = Math.round(kcalOf(lowMeal.items));
      calibrate();
    }
  })();

  var ORDER = { 'فطار': 0, 'قبل التمرين': 1, 'غدا': 2, 'سناك': 3, 'عشا': 4 };
  meals.sort(function (a, b) { return (ORDER[a.label.ar] || 9) - (ORDER[b.label.ar] || 9); });

  // قص نهائي للسقوف وحساب الماكروز من المكوّنات نفسها
  meals.forEach(function (m) {
    m.items.forEach(function (it) { it.g = Math.max(0, Math.min(it.g, capOf(it.f.k))); });
    m.kcal = Math.round(kcalOf(m.items));
    var mm2 = mealMacros(m.items);
    m.macros = { p: Math.round(mm2.p), c: Math.round(mm2.c), f: Math.round(mm2.f) };
  });
  var sum = { p: 0, c: 0, f: 0, kcal: 0 };
  meals.forEach(function (m) { sum.p += m.macros.p; sum.c += m.macros.c; sum.f += m.macros.f; sum.kcal += m.kcal; });
  return { meals: meals, n: n, total: sum, target: t.kcal, diff: sum.kcal - t.kcal, fromPrefs: true, system: sys, dayType: trainDay ? 'train' : 'rest', rules: sys.rules || null, subs: sys.subs || null };
};
