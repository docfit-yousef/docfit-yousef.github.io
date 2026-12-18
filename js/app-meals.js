/* ===== محرر نظام الأكل: المستخدم يبني وجباته بنفسه ===== */
(function () {
  'use strict';

  var MD = { meal: 0, q: '', mode: 'list' };
  window.MD = MD;

  function data() {
    if (!window.S.myDiet) window.S.myDiet = { meals: [] };
    if (!window.S.myDiet.meals) window.S.myDiet.meals = [];
    return window.S.myDiet;
  }
  window.myDiet = data;

  function food(k) { return window.FOODDBIDX[k]; }
  function grams(it) { return +it.g || 0; }
  function itemKcal(it) {
    var f = food(it.k);
    if (!f) return 0;
    return Math.round((f.p * 4 + f.c * 4 + f.f * 9) * grams(it) / 100);
  }
  function itemMacro(it, key) {
    var f = food(it.k);
    if (!f) return 0;
    return (f[key] || 0) * grams(it) / 100;
  }
  function mealTotals(m) {
    var t = { p: 0, c: 0, f: 0, kcal: 0 };
    (m.items || []).forEach(function (it) {
      t.p += itemMacro(it, 'p'); t.c += itemMacro(it, 'c'); t.f += itemMacro(it, 'f');
      t.kcal += itemKcal(it);
    });
    return { p: Math.round(t.p), c: Math.round(t.c), f: Math.round(t.f), kcal: t.kcal };
  }
  function dayTotals() {
    var t = { p: 0, c: 0, f: 0, kcal: 0 };
    data().meals.forEach(function (m) {
      var mt = mealTotals(m);
      t.p += mt.p; t.c += mt.c; t.f += mt.f; t.kcal += mt.kcal;
    });
    return t;
  }

  /* ---------- الشاشة ---------- */
  window.myMealsSheet = function () {
    MD.mode = 'list';
    render();
  };

  function render() {
    var d = data();
    var t = window.targets ? window.targets() : null;
    var day = dayTotals();
    var h = '<h3 style="margin-bottom:6px">' + window.L('نظام أكلي', 'My meal plan') + '</h3>';

    if (t) {
      var diff = day.kcal - t.kcal;
      h += '<div class="card tight" style="margin:8px 0"><div class="row between">' +
        '<span class="tiny muted">' + window.L('مجموع اليوم', 'Day total') + '</span>' +
        '<b>' + window.fmt(day.kcal) + ' / ' + window.fmt(t.kcal) + '</b></div>' +
        '<div class="tiny" style="margin-top:4px;color:' + (Math.abs(diff) <= t.kcal * 0.02 ? 'var(--acc)' : '#ffb3b3') + '">' +
        (Math.abs(diff) <= t.kcal * 0.02
          ? window.L('مطابق لهدفك (±' + Math.abs(diff) + ' كالوري)', 'Matches your target (±' + Math.abs(diff) + ' kcal)')
          : window.L((diff > 0 ? 'زيادة ' : 'ناقص ') + Math.abs(diff) + ' كالوري', (diff > 0 ? 'Over by ' : 'Under by ') + Math.abs(diff) + ' kcal')) + '</div>' +
        '<div class="pill-row" style="margin-top:6px"><span class="chip">P ' + day.p + '/' + t.protein + '</span>' +
        '<span class="chip">C ' + day.c + '/' + t.carbs + '</span><span class="chip">F ' + day.f + '/' + t.fat + '</span></div></div>';
    }

    if (!d.meals.length) {
      h += '<div class="empty">' + window.L('لسه مفيش وجبات. ابدأ بوجبة جديدة أو خد الخطة المقترحة وعدّل عليها.', 'No meals yet. Add one, or start from the suggested plan.') + '</div>' +
        '<div class="row" style="gap:8px;margin-top:10px">' +
        '<button class="btn primary" style="flex:1" data-act="mdAddMeal">' + window.L('+ وجبة', '+ Meal') + '</button>' +
        '<button class="btn ghost" style="flex:1" data-act="mdFromPlan">' + window.L('من الخطة المقترحة', 'From suggested plan') + '</button></div>';
      window.sheet(h);
      return;
    }

    var ORD3 = { 'فطار': 0, 'قبل التمرين': 1, 'غدا': 2, 'سناك': 3, 'عشا': 4 };
    var canonical = d.meals.every(function (m) { return ORD3[m.n] !== undefined; });
    var view = canonical
      ? d.meals.map(function (m, i) { return { m: m, i: i }; }).sort(function (a, b) { return ORD3[a.m.n] - ORD3[b.m.n]; })
      : d.meals.map(function (m, i) { return { m: m, i: i }; });
    view.forEach(function (pair, vi) {
      var m = pair.m, mi = pair.i;
      var mt = mealTotals(m);
      h += '<div class="card tight" style="margin-bottom:8px"><div class="row between">' +
        '<b>' + (m.n || window.L('وجبة ' + (mi + 1), 'Meal ' + (mi + 1))) + '</b>' +
        '<span class="tiny muted">' + mt.kcal + ' ' + window.L('كالوري', 'kcal') + ' · ' + mt.p + 'P · ' + mt.c + 'C · ' + mt.f + 'F</span></div>';
      (m.items || []).forEach(function (it, ii) {
        var f = food(it.k);
        if (!f) return;
        h += '<div class="mi"><span>' + (window.S.lang === 'en' ? f.en : f.ar) + '</span>' +
          '<span class="row" style="gap:6px;align-items:center">' +
          '<button class="chip" data-act="mdG" data-m="' + mi + '" data-i="' + ii + '" data-d="-10">−</button>' +
          '<b style="min-width:64px;text-align:center">' + grams(it) + ' ' + window.L('جم', 'g') + '</b>' +
          '<button class="chip" data-act="mdG" data-m="' + mi + '" data-i="' + ii + '" data-d="10">+</button>' +
          '<button class="chip ghost" data-act="mdDel" data-m="' + mi + '" data-i="' + ii + '">✕</button>' +
          '</span></div>';
      });
      h += '<div class="row" style="gap:6px;margin-top:8px">' +
        '<button class="chip" data-act="mdAddItem" data-m="' + mi + '">' + window.L('+ مكوّن', '+ Food') + '</button>' +
        '<button class="chip" data-act="mdDelMeal" data-m="' + mi + '">' + window.L('امسح الوجبة', 'Delete meal') + '</button></div></div>';
    });

    h += '<div class="row" style="gap:8px;margin-top:10px">' +
      '<button class="btn primary" style="flex:1" data-act="mdAddMeal">' + window.L('+ وجبة', '+ Meal') + '</button>' +
      '<button class="btn ghost" style="flex:1" data-act="mdFromPlan">' + window.L('من الخطة المقترحة', 'From plan') + '</button></div>';
    window.sheet(h);
  }
  window.mdRender = render;

  /* ---------- اختيار المكوّن ---------- */
  function picker(mi) {
    MD.mode = 'pick'; MD.meal = mi; MD.q = '';
    paintPicker();
  }
  function paintPicker() {
    var q = (MD.q || '').trim();
    var list = window.foodSearch(q);
    var h = '<div class="row between"><h3>' + window.L('ضيف مكوّن', 'Add food') + '</h3>' +
      '<button class="chip" data-act="mdBack">‹</button></div>' +
      '<input id="mdSearch" value="' + (MD.q || '').replace(/"/g, '&quot;') + '" placeholder="' + window.L('دوّر على أكل', 'Search food') + '" style="margin:8px 0">' +
      '<div style="max-height:52vh;overflow:auto">' + list.map(function (f) {
        return '<div class="exrow" data-act="mdPick" data-k="' + f[0] + '"><div style="flex:1">' +
          '<div class="exname">' + (window.S.lang === 'en' ? f[2] : f[1]) + '</div>' +
          '<div class="exmeta">' + Math.round(f[3] * 4 + f[4] * 4 + f[5] * 9) + ' ' + window.L('كالوري / ١٠٠ جم', 'kcal / 100g') + '</div></div>' +
          '<span class="dim2">›</span></div>';
      }).join('') + '</div>';
    window.sheet(h);
    var inp = document.getElementById('mdSearch');
    if (inp) {
      inp.addEventListener('input', function () {
        MD.q = this.value;
        paintPicker();
        var again = document.getElementById('mdSearch');
        if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
      });
    }
  }

  /* ---------- أفعال ---------- */
  window.mdAct = function (act, el) {
    var d = data();
    var mi = +el.getAttribute('data-m');
    var ii = +el.getAttribute('data-i');
    switch (act) {
      case 'mdAddMeal':
        d.meals.push({ n: '', items: [] });
        window.save(); render(); break;
      case 'mdDelMeal':
        d.meals.splice(mi, 1);
        window.save(); render(); break;
      case 'mdAddItem':
        picker(mi); break;
      case 'mdBack':
        render(); break;
      case 'mdPick':
        var k = el.getAttribute('data-k');
        var f = food(k);
        if (f && d.meals[MD.meal]) {
          d.meals[MD.meal].items.push({ k: k, g: f.porG || 100 });
          window.save();
          if (window.touch) window.touch('diet', 'my');
        }
        render(); break;
      case 'mdG':
        var it = (d.meals[mi].items || [])[ii];
        if (it) {
          it.g = Math.max(5, Math.min(600, (+it.g || 0) + (+el.getAttribute('data-d'))));
          window.save();
        }
        render(); break;
      case 'mdDel':
        d.meals[mi].items.splice(ii, 1);
        window.save(); render(); break;
      case 'mdFromPlan':
        var t = window.targets ? window.targets() : null;
        if (!t || !window.buildDietFromPrefs) { window.toast(window.L('كمّل بياناتك الأول', 'Finish your profile first'), 'bad'); return; }
        var plan = window.buildDietFromPrefs(t, Object.assign({}, window.S.prefs || {}, {
          weight: (window.S.profile || {}).weight, goal: (window.S.profile || {}).goal, meals: (window.S.prefs && window.S.prefs.meals) || 4
        }), window.S.dayType || 'train');
        var ORD = { 'فطار': 0, 'قبل التمرين': 1, 'غدا': 2, 'سناك': 3, 'عشا': 4 };
        plan.meals.sort(function (a, b) { return (ORD[a.label.ar] || 9) - (ORD[b.label.ar] || 9); });
        d.meals = plan.meals.map(function (m) {
          return {
            n: m.label.ar,
            items: m.items.map(function (x) { return { k: x.f.k, g: x.g }; })
          };
        });
        window.save(); render();
        window.toast(window.L('نزلت الخطة — عدّل زي ما تحب', 'Plan loaded — edit away'));
        break;
      case 'mdClose':
        window.closeSheet(); break;
    }
  };

  /* زر في شاشة الأكل */
  window.myMealsButton = function () {
    return '<button class="chip" data-act="myMeals">' + window.L('نظامي أنا', 'My own plan') + '</button>';
  };
})();
