/* ===== حساب السعرات والماكروز + نظام غذائي مصري ===== */
window.FOODS = {
  protein: [
    { k: 'eggs', ar: 'بيض', en: 'Eggs', p: 13, c: 1, f: 11, max: 200 },
    { k: 'chicken', ar: 'فراخ مشوية', en: 'Grilled chicken', p: 31, c: 0, f: 3.6, max: 220 },
    { k: 'tuna', ar: 'تونة في الماء', en: 'Tuna in water', p: 23, c: 1, f: 1, max: 180 },
    { k: 'cottage', ar: 'جبنة قريش', en: 'Cottage cheese', p: 11, c: 3.4, f: 4, max: 250 },
    { k: 'lentils', ar: 'عدس مطبوخ', en: 'Cooked lentils', p: 9, c: 20, f: 0.4, max: 250 },
    { k: 'fava', ar: 'فول مدمس', en: 'Fava beans', p: 7.6, c: 19, f: 0.5, max: 250 },
    { k: 'liver', ar: 'كبدة', en: 'Liver', p: 20, c: 4, f: 4, max: 180 },
    { k: 'sardines', ar: 'سردين', en: 'Sardines', p: 24, c: 0, f: 11, max: 150 },
    { k: 'beef', ar: 'لحمة مفرومة (كفتة)', en: 'Minced beef (kofta)', p: 26, c: 0, f: 10, max: 200 },
    { k: 'fish', ar: 'سمك مشوي', en: 'Grilled fish', p: 23, c: 0, f: 4, max: 220 },
    { k: 'yogurt', ar: 'زبادي', en: 'Yogurt', p: 5, c: 5, f: 3, max: 250 }
  ],
  carb: [
    { k: 'rice', ar: 'رز مطبوخ', en: 'Cooked rice', p: 2.7, c: 28, f: 0.3, max: 350 },
    { k: 'bread', ar: 'عيش بلدي', en: 'Baladi bread', p: 8.5, c: 50, f: 1.5, max: 200 },
    { k: 'pasta', ar: 'مكرونة مطبوخة', en: 'Cooked pasta', p: 5, c: 30, f: 1, max: 300 },
    { k: 'potato', ar: 'بطاطس مسلوقة', en: 'Boiled potato', p: 2, c: 17, f: 0.1, max: 300 },
    { k: 'oats', ar: 'شوفان', en: 'Oats', p: 13, c: 60, f: 7, max: 100 },
    { k: 'banana', ar: 'موز', en: 'Banana', p: 1, c: 23, f: 0.3, max: 150 },
    { k: 'dates', ar: 'تمر', en: 'Dates', p: 2.5, c: 75, f: 0.4, max: 80 }
  ],
  fat: [
    { k: 'oil', ar: 'زيت نباتي', en: 'Vegetable oil', p: 0, c: 0, f: 100, max: 25 },
    { k: 'peanuts', ar: 'فول سوداني', en: 'Peanuts', p: 26, c: 16, f: 49, max: 20 },
    { k: 'olive', ar: 'زيت زيتون', en: 'Olive oil', p: 0, c: 0, f: 100, max: 25 }
  ]
};
window.FOODBY = {};
['protein', 'carb', 'fat'].forEach(function (role) {
  window.FOODS[role].forEach(function (f) { window.FOODBY[f.k] = f; });
});

window.BUDGETS = [
  { k: 'low', ar: 'اقتصادي (أقل من ١٠٠ جنيه في اليوم)', en: 'Budget (under 100 EGP a day)' },
  { k: 'mid', ar: 'متوسط (١٠٠-٢٠٠ جنيه)', en: 'Mid (100-200 EGP)' },
  { k: 'high', ar: 'مريح (أكتر من ٢٠٠ جنيه)', en: 'Comfortable (200+ EGP)' }
];

window.ACTIVITY = [
  { k: 'sed', ar: 'قاعد معظم اليوم (شغل/مذاكرة)', en: 'Sedentary (desk/study)', m: 1.2 },
  { k: 'light', ar: 'نشاط خفيف (مشي بسيط + تمرين ١-٣ أيام)', en: 'Light (some walking + 1-3 workouts)', m: 1.375 },
  { k: 'mod', ar: 'نشاط متوسط (تمرين ٣-٥ أيام)', en: 'Moderate (3-5 workouts)', m: 1.55 },
  { k: 'high', ar: 'نشاط عالي (تمرين ٦-٧ أيام)', en: 'High (6-7 workouts)', m: 1.725 },
  { k: 'vhigh', ar: 'نشاط عالي جدًا (شغل بدني + تمرين)', en: 'Very high (physical job + training)', m: 1.9 }
];

window.GOALS = [
  { k: 'cut', ar: 'تنشيف (أقل دهون)', en: 'Cut (lose fat)', d: -0.18, p: 2.2 },
  { k: 'maintain', ar: 'ثبات (نفس الوزن)', en: 'Maintain', d: 0, p: 2.0 },
  { k: 'bulk', ar: 'تضخيم (أكبر حجم)', en: 'Bulk (gain size)', d: 0.12, p: 1.9 }
];

window.calcTargets = function (pr) {
  if (!pr || !pr.weight || !pr.height || !pr.age) return null;
  var w = +pr.weight, h = +pr.height, a = +pr.age;
  var bmr = 10 * w + 6.25 * h - 5 * a + (pr.gender === 'female' ? -161 : 5);
  var act = (window.ACTIVITY.filter(function (x) { return x.k === pr.activity; })[0] || window.ACTIVITY[2]).m;
  var tdee = bmr * act;
  var goal = window.GOALS.filter(function (g) { return g.k === pr.goal; })[0] || window.GOALS[1];
  var kcal = tdee * (1 + goal.d);
  var floor = Math.max(bmr * 1.1, 1200);
  if (kcal < floor) kcal = floor;
  kcal = Math.round(kcal / 10) * 10;
  var protein = Math.round(goal.p * w);
  var fat = Math.round(Math.max(0.6, Math.min(1.0, pr.goal === 'cut' ? 0.8 : 0.9)) * w);
  var carbs = Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4));
  var water = Math.ceil((w * 0.04) * 2) / 2;        // ٤٠ مل لكل كيلو، مقرّبة لأقرب نص لتر
  var waterTraining = water + 0.5;                   // + نص لتر في يوم التمرين
  return {
    bmr: Math.round(bmr), tdee: Math.round(tdee), kcal: kcal,
    protein: protein, carbs: carbs, fat: fat, water: water, waterTraining: waterTraining,
    perKgProtein: goal.p, goal: goal.k
  };
};

/* ===== ترتيب الأكل حسب الميزانية ===== */
var ORDERS = {
  low: {
    protein: ['eggs', 'lentils', 'fava', 'tuna', 'cottage', 'sardines', 'liver', 'chicken'],
    carb: ['bread', 'rice', 'pasta', 'potato', 'banana', 'oats'],
    fat: ['oil', 'olive', 'peanuts']
  },
  mid: {
    protein: ['eggs', 'chicken', 'tuna', 'cottage', 'lentils', 'fava', 'liver'],
    carb: ['rice', 'bread', 'pasta', 'potato', 'oats', 'banana'],
    fat: ['oil', 'olive', 'peanuts']
  },
  high: {
    protein: ['chicken', 'eggs', 'tuna', 'cottage', 'liver', 'lentils', 'fava'],
    carb: ['rice', 'bread', 'pasta', 'potato', 'oats', 'banana'],
    fat: ['olive', 'oil', 'peanuts']
  }
};
var BREAKFAST = {
  protein: ['eggs', 'fava', 'cottage', 'tuna'],
  carb: ['bread', 'oats', 'banana', 'rice'],
  fat: ['oil', 'peanuts', 'olive']
};

var LABELS = {
  3: [{ ar: 'فطار', en: 'Breakfast' }, { ar: 'غدا', en: 'Lunch' }, { ar: 'عشا', en: 'Dinner' }],
  4: [{ ar: 'فطار', en: 'Breakfast' }, { ar: 'غدا', en: 'Lunch' }, { ar: 'عشا', en: 'Dinner' }, { ar: 'سناك', en: 'Snack' }],
  5: [{ ar: 'فطار', en: 'Breakfast' }, { ar: 'سناك الصبح', en: 'Morning snack' }, { ar: 'غدا', en: 'Lunch' }, { ar: 'سناك العصر', en: 'Afternoon snack' }, { ar: 'عشا', en: 'Dinner' }],
  6: [{ ar: 'فطار', en: 'Breakfast' }, { ar: 'سناك الصبح', en: 'Morning snack' }, { ar: 'غدا', en: 'Lunch' }, { ar: 'سناك العصر', en: 'Afternoon snack' }, { ar: 'عشا', en: 'Dinner' }, { ar: 'سناك بالليل', en: 'Evening snack' }]
};
var SHARES = {
  3: [0.30, 0.36, 0.34],
  4: [0.26, 0.30, 0.29, 0.15],
  5: [0.22, 0.16, 0.28, 0.16, 0.18],
  6: [0.20, 0.13, 0.25, 0.14, 0.17, 0.11]
};

function r5(x) { return Math.max(0, Math.round(x / 5) * 5); }

/* يوزّع حاجة ماكرو واحدة على أكتر من أكل بحدود جرام واقعية */
function allocate(need, foods, key, capExtra, minG) {
  var out = [], left = need, used = {};
  var floor = minG || 20;
  for (var i = 0; i < foods.length && left > 1; i++) {
    var f = window.FOODBY[foods[i]];
    if (!f || !f[key] || used[f.k]) continue;
    var cap = f.max || 250;
    if (capExtra) cap = Math.min(cap, capExtra);
    var g = r5(Math.min(cap, left * 100 / f[key]));
    if (g < floor) continue;
    used[f.k] = 1;
    out.push({ f: f, g: g });
    left -= g * f[key] / 100;
  }
  return out;
}
var DENSE = {
  protein: ['chicken', 'tuna', 'eggs', 'cottage', 'liver', 'sardines', 'lentils', 'fava'],
  carb: ['bread', 'rice', 'pasta', 'banana', 'potato', 'oats'],
  carbB: ['oats', 'banana', 'bread', 'rice', 'pasta', 'potato'],
  fat: ['oil', 'peanuts', 'olive']
};
function orderFor(role, i, budget, n) {
  var base = ((ORDERS[budget] || ORDERS.mid)[role] || []).slice();
  var oatsOK = (i === 0) || (i === 1 && n >= 5);
  if (role === 'carb' && i === 0) base = ['bread', 'oats', 'banana'];
  if (role === 'carb' && !oatsOK) base = base.filter(function (k) { return k !== 'oats'; });
  if (role === 'protein' && i === 0) base = ['eggs', 'fava', 'cottage', 'tuna'].concat(base.filter(function (k) { return ['eggs', 'fava', 'cottage', 'tuna'].indexOf(k) < 0; }));
  if (!base.length) base = DENSE[role].slice();
  var first = (i === 0)
    ? (role === 'protein' ? 'eggs' : role === 'carb' ? 'bread' : 'olive')
    : rotate(base, i)[0];
  if (base.indexOf(first) < 0) first = base[0];
  var pool = (role === 'carb' && i === 0) ? DENSE.carbB.slice() : DENSE[role].slice();
  if (role === 'carb' && !oatsOK) pool = pool.filter(function (k) { return k !== 'oats'; });
  var key = role === 'fat' ? 'f' : (role === 'protein' ? 'p' : 'c');
  var rest = pool.filter(function (k) { return k !== first && base.indexOf(k) > -1; })
    .sort(function (a, b) { return window.FOODBY[b][key] - window.FOODBY[a][key]; });
  var extra = pool.filter(function (k) { return k !== first && base.indexOf(k) < 0; })
    .sort(function (a, b) { return window.FOODBY[b][key] - window.FOODBY[a][key]; });
  return [first].concat(rest, extra);
}
function rotate(list, off) {
  var o = ((off % list.length) + list.length) % list.length;
  return list.slice(o).concat(list.slice(0, o));
}
function sumRole(items, key) {
  return items.reduce(function (a, it) { return a + it.g * it.f[key] / 100; }, 0);
}
function macroOf(items) {
  return {
    p: sumRole(items, 'p'), c: sumRole(items, 'c'), f: sumRole(items, 'f')
  };
}

/* ===== أطباق مصرية واقعية ===== */
var PLATES = {
  low: {
    breakfast: [
      { t: { ar: 'فول وبيض', en: 'Fava and eggs' }, p: ['fava', 'eggs'], c: 'bread', f: 'oil' },
      { t: { ar: 'بيض وبطاطس', en: 'Eggs and potato' }, p: ['eggs'], c: 'potato', f: 'oil' },
      { t: { ar: 'قريش وعيش', en: 'Cottage cheese and bread' }, p: ['cottage'], c: 'bread', f: 'peanuts' }
    ],
    lunch: [
      { t: { ar: 'عدس ورز وسلطة', en: 'Lentils, rice and salad' }, p: ['lentils'], c: 'rice', f: 'oil' },
      { t: { ar: 'مكرونة بالعدس', en: 'Pasta with lentils' }, p: ['lentils'], c: 'pasta', f: 'oil' },
      { t: { ar: 'فراخ ورز وخضار', en: 'Chicken, rice and veg' }, p: ['chicken'], c: 'rice', f: 'oil' }
    ],
    dinner: [
      { t: { ar: 'تونة وعيش وسلطة', en: 'Tuna, bread and salad' }, p: ['tuna'], c: 'bread', f: 'olive' },
      { t: { ar: 'قريش وعيش وخضار', en: 'Cottage cheese, bread and veg' }, p: ['cottage'], c: 'bread', f: 'oil' },
      { t: { ar: 'كبدة وعيش وسلطة', en: 'Liver, bread and salad' }, p: ['liver'], c: 'bread', f: 'oil' }
    ],
    snack: [
      { t: { ar: 'زبادي وشوفان وموز', en: 'Yogurt, oats and banana' }, p: ['yogurt'], c: 'oats', f: 'peanuts' },
      { t: { ar: 'قريش وعيش', en: 'Cottage cheese and bread' }, p: ['cottage'], c: 'bread', f: null },
      { t: { ar: 'بيض وبطاطس', en: 'Eggs and potato' }, p: ['eggs'], c: 'potato', f: 'oil' },
      { t: { ar: 'تونة وعيش', en: 'Tuna and bread' }, p: ['tuna'], c: 'bread', f: null }
    ]
  },
  mid: {
    breakfast: [
      { t: { ar: 'فول وبيض وعيش', en: 'Fava, eggs and bread' }, p: ['fava', 'eggs'], c: 'bread', f: 'oil' },
      { t: { ar: 'بيض وقريش وعيش', en: 'Eggs, cottage cheese and bread' }, p: ['eggs', 'cottage'], c: 'bread', f: 'oil' },
      { t: { ar: 'شوفان وموز وزبادي', en: 'Oats, banana and yogurt' }, p: ['cottage', 'yogurt'], c: 'oats', f: 'peanuts' }
    ],
    lunch: [
      { t: { ar: 'فراخ ورز وسلطة', en: 'Chicken, rice and salad' }, p: ['chicken'], c: 'rice', f: 'oil' },
      { t: { ar: 'كفتة وعيش وخضار', en: 'Kofta, bread and veg' }, p: ['beef'], c: 'bread', f: 'olive' },
      { t: { ar: 'مكرونة بفراخ', en: 'Pasta with chicken' }, p: ['chicken'], c: 'pasta', f: 'oil' }
    ],
    dinner: [
      { t: { ar: 'تونة وعيش وسلطة خضرا', en: 'Tuna, bread and green salad' }, p: ['tuna'], c: 'bread', f: 'olive' },
      { t: { ar: 'قريش وعيش وخضار', en: 'Cottage cheese, bread and veg' }, p: ['cottage'], c: 'bread', f: 'oil' },
      { t: { ar: 'كبدة وعيش وسلطة', en: 'Liver, bread and salad' }, p: ['liver'], c: 'bread', f: 'olive' }
    ],
    snack: [
      { t: { ar: 'قريش وموز', en: 'Cottage cheese and banana' }, p: ['cottage'], c: 'banana', f: 'peanuts' },
      { t: { ar: 'زبادي وشوفان', en: 'Yogurt and oats' }, p: ['yogurt'], c: 'oats', f: 'peanuts' },
      { t: { ar: 'بيض وعيش', en: 'Eggs and bread' }, p: ['eggs'], c: 'bread', f: 'oil' }
    ]
  },
  high: {
    breakfast: [
      { t: { ar: 'بيض وشوفان وموز', en: 'Eggs, oats and banana' }, p: ['eggs'], c: 'oats', f: 'peanuts' },
      { t: { ar: 'بيض وقريش وعيش', en: 'Eggs, cottage cheese and bread' }, p: ['eggs', 'cottage'], c: 'bread', f: 'oil' },
      { t: { ar: 'فول وبيض وبطاطس', en: 'Fava, eggs and potato' }, p: ['fava', 'eggs'], c: 'potato', f: 'oil' }
    ],
    lunch: [
      { t: { ar: 'فراخ ورز وسلطة', en: 'Chicken, rice and salad' }, p: ['chicken'], c: 'rice', f: 'oil' },
      { t: { ar: 'لحمة مفرومة ومكرونة', en: 'Beef and pasta' }, p: ['beef'], c: 'pasta', f: 'olive' },
      { t: { ar: 'سمك وبطاطس وسلطة', en: 'Fish, potato and salad' }, p: ['fish'], c: 'potato', f: 'olive' }
    ],
    dinner: [
      { t: { ar: 'تونة وعيش وسلطة', en: 'Tuna, bread and salad' }, p: ['tuna'], c: 'bread', f: 'olive' },
      { t: { ar: 'فراخ ومكرونة', en: 'Chicken and pasta' }, p: ['chicken'], c: 'pasta', f: 'oil' },
      { t: { ar: 'كبدة وعيش وسلطة', en: 'Liver, bread and salad' }, p: ['liver'], c: 'bread', f: 'olive' }
    ],
    snack: [
      { t: { ar: 'قريش وعيش', en: 'Cottage cheese and bread' }, p: ['cottage'], c: 'bread', f: 'olive' },
      { t: { ar: 'زبادي وموز', en: 'Yogurt and banana' }, p: ['yogurt'], c: 'banana', f: 'peanuts' },
      { t: { ar: 'شوفان وموز', en: 'Oats and banana' }, p: ['cottage'], c: 'oats', f: 'peanuts' }
    ]
  }
};
var SLOTS = {
  3: ['breakfast', 'lunch', 'dinner'],
  4: ['breakfast', 'lunch', 'dinner', 'snack'],
  5: ['breakfast', 'snack', 'lunch', 'snack', 'dinner'],
  6: ['breakfast', 'snack', 'lunch', 'snack', 'dinner', 'snack']
};

function kcalOf(items) {
  var m = macroOf(items);
  return m.p * 4 + m.c * 4 + m.f * 9;
}

function plateItems(plate, mp, mc, mf) {
  var cf = window.FOODBY[plate.c];
  var ff = window.FOODBY[plate.f];
  var items = [];
  var gc = 0, gf = 0;
  for (var pass = 0; pass < 3; pass++) {
    var carbFromOthers = 0, protFromOthers = 0, fatFromOthers = 0;
    items = [];
    // كارب واحد
    gc = cf ? r5(Math.min(cf.max, mc * 100 / cf.c)) : 0;
    if (cf && gc >= 50) items.push({ f: cf, g: gc, role: 'c' });
    var fromCarb = { p: gc * cf.p / 100, c: gc * cf.c / 100, f: gc * cf.f / 100 };
    // دهن واحد
    var needF = Math.max(0, mf - fromCarb.f);
    gf = ff ? r5(Math.min(30, needF * 100 / ff.f)) : 0;
    if (ff && gf >= 8) items.push({ f: ff, g: gf, role: 'f' });
    var fromFat = ff ? { p: gf * ff.p / 100, c: gf * ff.c / 100, f: gf * ff.f / 100 } : { p: 0, c: 0, f: 0 };
    // بروتين (1-2 أصناف) — لازم يبقى فيه بروتين في الطبق
    var needP = Math.max(0, mp - fromCarb.p - fromFat.p);
    var n = plate.p.length;
    var added = 0;
    plate.p.forEach(function (k, i) {
      var f = window.FOODBY[k];
      if (!f) return;
      var share = n === 1 ? 1 : (i === 0 ? 0.6 : 0.4);
      var g = r5(Math.min(f.max, needP * share * 100 / f.p));
      if (i === 0 && g < 60) g = Math.min(f.max, 60);
      if (g >= (i === 0 ? 60 : 40)) { items.push({ f: f, g: g, role: 'p' }); added++; }
    });
    if (!added) {
      var f0 = window.FOODBY[plate.p[0]];
      if (f0) items.push({ f: f0, g: Math.min(f0.max, 60), role: 'p' });
    }
  }
  return items;
}

function addRole(items, role, need, key) {
  items.forEach(function (it) {
    if (need <= 1 || it.role !== role) return;
    var dens = it.f[key] / 100;
    if (!dens) return;
    var room = (it.f.max || 250) - it.g;
    if (room <= 0) return;
    var want = Math.min(room, r5(need / dens));
    if (want >= 5) { it.g += want; need -= want * dens; }
  });
  return need;
}
function totalsOf(meals) {
  return meals.reduce(function (a, m) {
    var x = macroOf(m.items);
    m.macros = x;
    return { p: a.p + x.p, c: a.c + x.c, f: a.f + x.f };
  }, { p: 0, c: 0, f: 0 });
}

window.buildDiet = function (pr, t) {
  if (!t) return null;
  var wanted = pr && pr.meals ? +pr.meals : 0;
  var n0 = (wanted >= 3 && wanted <= 6) ? wanted : (t.kcal < 2200 ? 3 : (t.kcal < 2700 ? 4 : 5));
  var budget = (pr && pr.budget) || 'mid';
  var pool = PLATES[budget] || PLATES.mid;

  // وجبة قبل التمرين: موز وتمر — بتتظبط على سعراتها وبتتخصم من باقي الخطة
  var preSize = (pr && pr.preSize !== undefined && pr.preSize !== null) ? +pr.preSize : 1;
  var pre = null, tp = t.protein, tc = t.carbs, tf = t.fat, tk = t.kcal;
  if (preSize > 0) {
    var preKcal = Math.round(Math.min(340, Math.max(140, t.kcal * 0.11)) * preSize);
    var preC = preKcal * 0.9 / 4;
    var ban = window.FOODBY.banana, dat = window.FOODBY.dates;
    var gb = Math.min(ban.max, r5(preC * 0.45 * 100 / ban.c));
    var gd = Math.min(dat.max, r5(preC * 0.55 * 100 / dat.c));
    var preItems = [];
    if (gb >= 20) preItems.push({ f: ban, g: gb, role: 'pre' });
    if (gd >= 10) preItems.push({ f: dat, g: gd, role: 'pre' });
    if (preItems.length) {
      var pm = macroOf(preItems);
      pre = {
        items: preItems, pre: true, veg: false,
        label: { ar: 'قبل التمرين', en: 'Pre-workout' },
        plate: { t: { ar: 'موز وتمر', en: 'Banana and dates' } }
      };
      tk -= pm.p * 4 + pm.c * 4 + pm.f * 9;
      tp -= pm.p; tc -= pm.c; tf -= pm.f;
    }
  }
  var t2 = { protein: Math.max(0, tp), carbs: Math.max(0, tc), fat: Math.max(0, tf), kcal: Math.max(0, tk) };

  function build(n) {
    var slots = SLOTS[n], labels = LABELS[n], shares = SHARES[n];
    var used = { breakfast: 0, lunch: 0, dinner: 0, snack: 0 };
    var meals = [];
    var seenTitles = {};
    slots.forEach(function (slot, i) {
      var list = pool[slot];
      var plate = null;
      for (var k = 0; k < list.length; k++) {
        var cand = list[(used[slot] + k) % list.length];
        if (!seenTitles[cand.t.ar]) { plate = cand; used[slot] += k; break; }
      }
      if (!plate) plate = list[used[slot] % list.length];
      seenTitles[plate.t.ar] = true;
      used[slot]++;
      var mp = t2.protein * shares[i], mc = t2.carbs * shares[i], mf = t2.fat * shares[i];
      meals.push({
        plate: plate, items: plateItems(plate, mp, mc, mf), label: labels[i],
        veg: (slot === 'lunch' || slot === 'dinner')
      });
    });

    for (var step = 0; step < 40; step++) {
      var now = meals.reduce(function (a, m) { return a + kcalOf(m.items); }, 0);
      var diff = t2.kcal - now;
      if (Math.abs(diff) < 45) break;
      var done = false;
      for (var j = 0; j < meals.length && !done; j++) {
        var carb = meals[j].items.filter(function (i) { return i.role === 'c'; })[0];
        if (!carb) continue;
        if (diff > 0 && carb.g + 10 <= carb.f.max) { carb.g += 10; done = true; }
        else if (diff < 0 && carb.g - 10 >= 50) { carb.g -= 10; done = true; }
      }
      if (!done) break;
    }

    if (pre) {
      var preCopy = {
        pre: true, veg: false, label: pre.label, plate: pre.plate,
        items: pre.items.map(function (x) { return { f: x.f, g: x.g, role: 'pre' }; })
      };
      meals.splice(Math.min(1, meals.length), 0, preCopy);
    }
    var tot = { p: 0, c: 0, f: 0, kcal: 0 };
    meals.forEach(function (meal) {
      var m = macroOf(meal.items);
      var kcal = Math.round(m.p * 4 + m.c * 4 + m.f * 9);
      tot.p += m.p; tot.c += m.c; tot.f += m.f; tot.kcal += kcal;
      meal.kcal = kcal;
      meal.items = meal.items.map(function (it) {
        return { name: { ar: it.f.ar, en: it.f.en }, g: it.g, k: it.f.k };
      });
      meal.macros = { p: Math.round(m.p), c: Math.round(m.c), f: Math.round(m.f) };
    });
    return { meals: meals, n: n, budget: budget, total: { p: Math.round(tot.p), c: Math.round(tot.c), f: Math.round(tot.f), kcal: Math.round(tot.kcal) } };
  }

  var out = build(n0);
  var bumped = false;
  while (out.total.kcal < t.kcal * 0.93 && out.n < 6) {
    out = build(out.n + 1);
    bumped = true;
  }
  out.bumped = bumped;
  out.wanted = n0;
  return out;
};
