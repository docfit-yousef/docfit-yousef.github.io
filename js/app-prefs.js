/* ===== أسئلة تخصيص الخطة (خطوة بخطوة) ===== */
(function () {
  'use strict';
  var CATS = [
    { k: 'protein', ar: 'بروتين', en: 'Protein' },
    { k: 'carb', ar: 'نشويات', en: 'Carbs' },
    { k: 'fat', ar: 'دهون', en: 'Fats' },
    { k: 'veg', ar: 'خضار', en: 'Vegetables' },
    { k: 'fruit', ar: 'فاكهة', en: 'Fruit' }
  ];
  var ALLERGIES = [
    ['milk', 'لبن ومنتجات الألبان', 'Dairy'], ['eggs', 'بيض', 'Eggs'], ['fish_grill', 'سمك', 'Fish'],
    ['shrimp', 'جمبري', 'Shrimp'], ['peanuts', 'فول سوداني', 'Peanuts'], ['almond', 'مكسرات', 'Nuts'],
    ['lentils', 'بقوليات', 'Legumes']
  ];
  var WEAK = [['chest', 'صدر', 'Chest'], ['back', 'ضهر', 'Back'], ['shoulders', 'كتف', 'Shoulders'], ['arms', 'دراع', 'Arms'], ['legs', 'رجل', 'Legs']];

  var HIDDEN_FOODS = ['molokhia_chicken','beans_white','milk','tea_milk','coffee_milk','honey','almond','cashew','pistachio','hazelnut',
    'feteer','koshary','shawarma','burger','pizza','baladi_cheese_sand','biscuit','cornflakes','sausage'];

  window.prefsStart = function () {
    var p = window.S.prefs || {};
    window.__pf = {
      step: 0,
      goal: p.goal || (window.S.profile && window.S.profile.goal) || 'maintain',
      gender: (window.S.profile && window.S.profile.gender) || 'male',
      weight: (window.S.profile && window.S.profile.weight) || '',
      height: (window.S.profile && window.S.profile.height) || '',
      age: (window.S.profile && window.S.profile.age) || '',
      activity: (window.S.profile && window.S.profile.activity) || 'mod',
      meals: p.meals || 4,
      budget: p.budget || 'mid',
      liked: Object.assign({}, p.liked || {}),
      disliked: Object.assign({}, p.disliked || {}),
      allergies: (p.allergies || []).slice(),
      cook: p.cook || 'home',
      weak: (p.weak || []).slice(),
      trainGoal: p.trainGoal || 'muscle',
      custom: (p.custom || []).slice()
    };
    window.prefsRender();
  };

  function chip(label, on, act, val) {
    return '<button class="chip' + (on ? ' on' : '') + '" data-act="' + act + '" data-v="' + val + '">' + label + '</button>';
  }

  window.prefsRender = function () {
    var d = window.__pf;
    var L = window.L;
    var total = 5;
    var body = '';
    var bar = '<div class="steps">' + [0, 1, 2, 3, 4].map(function (i) {
      return '<i class="' + (i <= d.step ? 'on' : '') + '"></i>';
    }).join('') + '</div>';

    if (d.step === 0) {
      body = '<h3>' + L('هدفك إيه؟', 'Your goal?') + '</h3>' +
        '<div class="optlist">' +
        [['cut', L('تنشيف', 'Cut'), '🔥'], ['maintain', L('ثبات', 'Maintain'), '⚖️'], ['bulk', L('تضخيم', 'Bulk'), '💪']].map(function (g) {
          return '<button class="opt' + (d.goal === g[0] ? ' on' : '') + '" data-act="prefGoal" data-v="' + g[0] + '"><span class="em">' + g[2] + '</span>' + g[1] + '</button>';
        }).join('') + '</div>' +
        '<div class="row" style="margin-top:14px;gap:8px">' +
        '<input id="pfW" type="number" inputmode="decimal" placeholder="' + L('الوزن (كجم)', 'Weight (kg)') + '" value="' + d.weight + '">' +
        '<input id="pfH" type="number" inputmode="numeric" placeholder="' + L('الطول (سم)', 'Height (cm)') + '" value="' + d.height + '">' +
        '<input id="pfA" type="number" inputmode="numeric" placeholder="' + L('السن', 'Age') + '" value="' + d.age + '"></div>' +
        '<div class="pill-row" style="margin-top:12px">' +
        [['male', L('ذكر', 'Male')], ['female', L('أنثى', 'Female')]].map(function (g) { return chip(g[1], d.gender === g[0], 'prefGender', g[0]); }).join('') + '</div>' +
        '<div class="pill-row" style="margin-top:8px">' +
        window.ACTIVITY.map(function (a) { return chip(L(a.ar, a.en), d.activity === a.k, 'prefActivity', a.k); }).join('') + '</div>';
    } else if (d.step === 1) {
      body = '<h3>' + L('كام وجبة تحب في اليوم؟', 'How many meals a day?') + '</h3>' +
        '<div class="pill-row" style="margin-top:10px">' +
        [3, 4, 5, 6].map(function (n) { return chip(n + ' ' + L('وجبات', 'meals'), d.meals === n, 'prefMeals', n); }).join('') + '</div>' +
        '<h3 style="margin-top:20px">' + L('ميزانية الأكل', 'Food budget') + '</h3>' +
        '<div class="pill-row" style="margin-top:10px">' +
        window.BUDGETS.map(function (b) { return chip(L(b.ar, b.en), d.budget === b.k, 'prefBudget', b.k); }).join('') + '</div>';
    } else if (d.step === 2) {
      body = '<h3>' + L('اختار الأكل اللي بتحبه', 'Pick what you like') + '</h3>' +
        '<div class="tiny muted" style="margin:6px 0 10px">' + L('دوسة = بحبها، دوسة تانية = مش بحبها، تالتة = رجّعها.', 'One tap = like, second = dislike, third = reset.') + '</div>' +
        CATS.map(function (c) {
          var items = window.FOODDB.filter(function (f) { return window.FOOD_VISIBLE(f); }).filter(function (r) { return (window.FOODCAT[r[0]] || '') === c.k; });
          if (!items.length) return '';
          return '<div class="sec-title" style="margin:14px 0 6px"><h2>' + L(c.ar, c.en) + '</h2></div><div class="pill-row">' +
            items.map(function (r) {
              var k = r[0];
              var state = d.disliked[k] ? 2 : (d.liked[k] ? 1 : 0);
              return '<button class="chip' + (state === 1 ? ' on' : '') + '" style="' + (state === 2 ? 'opacity:.45;text-decoration:line-through' : '') + '" data-act="prefFood" data-v="' + k + '">' + L(r[1], r[2]) + '</button>';
            }).join('') + '</div>';
        }).join('') +
        (d.custom.length ? '<div class="pill-row" style="margin-top:12px">' + d.custom.map(function (c, i) {
          return '<span class="chip acc">' + c + ' <b data-act="prefDelCustom" data-v="' + i + '" style="margin-inline-start:6px">✕</b></span>';
        }).join('') + '</div>' : '') +
        '<button class="btn big ghost" style="margin-top:14px" data-act="prefAddCustom">+ ' + L('أضف أكلة من عندك', 'Add your own food') + '</button>';
    } else if (d.step === 3) {
      body = '<h3>' + L('في حاجة بتتحسس منها؟', 'Any allergies?') + '</h3>' +
        '<div class="pill-row" style="margin-top:10px">' +
        ALLERGIES.map(function (a) { return chip(L(a[1], a[2]), d.allergies.indexOf(a[0]) >= 0, 'prefAllergy', a[0]); }).join('') + '</div>' +
        '<h3 style="margin-top:22px">' + L('بتطبخ ولا بتاكل بره؟', 'Do you cook or eat out?') + '</h3>' +
        '<div class="pill-row" style="margin-top:10px">' +
        [['home', L('بطبخ في البيت', 'I cook at home')], ['out', L('أكل من بره', 'Mostly eating out')], ['mix', L('الاتنين', 'Both')]].map(function (c) {
          return chip(c[1], d.cook === c[0], 'prefCook', c[0]);
        }).join('') + '</div>';
    } else {
      body = '<h3>' + L('نقط ضعفك في التمرين؟', 'Weak points?') + '</h3>' +
        '<div class="pill-row" style="margin-top:10px">' +
        WEAK.map(function (w) { return chip(L(w[1], w[2]), d.weak.indexOf(w[0]) >= 0, 'prefWeak', w[0]); }).join('') + '</div>' +
        '<h3 style="margin-top:22px">' + L('هدفك في التمرين', 'Training goal') + '</h3>' +
        '<div class="pill-row" style="margin-top:10px">' +
        [['muscle', L('عضل', 'Muscle')], ['strength', L('قوة', 'Strength')], ['cut', L('تنشيف', 'Cutting')]].map(function (g) {
          return chip(g[1], d.trainGoal === g[0], 'prefTrainGoal', g[0]);
        }).join('') + '</div>';
    }

    window.sheet(bar + body +
      '<div class="row" style="margin-top:20px;gap:10px">' +
      (d.step > 0 ? '<button class="btn ghost" style="flex:1" data-act="prefBack">' + L('رجوع', 'Back') + '</button>' : '') +
      '<button class="btn primary" style="flex:2" data-act="prefNext">' + (d.step === total - 1 ? L('اعمل خطتي', 'Build my plan') : L('التالي', 'Next')) + '</button>' +
      '</div>');
  };

  window.prefsNext = function () {
    var d = window.__pf;
    if (d.step === 0) {
      var w = +(document.getElementById('pfW').value || 0);
      var h = +(document.getElementById('pfH').value || 0);
      var a = +(document.getElementById('pfA').value || 0);
      if (!(w > 30) || !(h > 100) || !(a > 10)) { window.toast(window.L('اكتب وزنك وطولك وسنك', 'Enter weight, height and age'), 'bad'); return; }
      d.weight = w; d.height = h; d.age = a;
    }
    if (d.step < 4) { d.step++; window.prefsRender(); return; }
    window.S.profile = Object.assign({}, window.S.profile || {}, {
      weight: d.weight, height: d.height, age: d.age, gender: d.gender,
      activity: d.activity, goal: d.goal, meals: d.meals, budget: d.budget
    });
    window.S.gender = d.gender;
    window.S.prefs = {
      goal: d.goal, meals: d.meals, budget: d.budget, liked: d.liked, disliked: d.disliked,
      allergies: d.allergies, cook: d.cook, weak: d.weak, trainGoal: d.trainGoal, custom: d.custom
    };
    window.S.onboarded = true;
    window.save();
    if (window.touch) window.touch('profile', 'me');
    window.closeSheet();
    window.toast(window.L('خطتك جاهزة', 'Your plan is ready'));
    window.go('food');
  };
})();
