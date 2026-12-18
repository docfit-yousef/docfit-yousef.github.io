/* ===== أكلي: السعرات والماكروز والنظام ===== */
(function () {
  'use strict';

  window.targets = function () { return window.calcTargets(window.S.profile); };

  window.APP.views.food = function () {
    var t = window.targets();
    var p = window.S.profile;
    if (!t) {
      return '<div class="card"><h2>' + window.L('نحتاج طولك ووزنك وهدفك', 'We need your height, weight and goal') + '</h2>' +
        '<p class="muted tiny">' + window.L('جاوب على الأسئلة السريعة وهحسبلك سعراتك وماكروزك وأعملك نظام أكل على مقاسك.', 'Answer a few quick questions and I will work out your calories, macros and a diet plan.') + '</p>' +
        '<button class="btn primary big" style="margin-top:12px" data-act="startQuiz">' + window.L('يلا نبدأ', 'Let us start') + '</button></div>';
    }
    var goalName = { cut: window.L('تنشيف', 'Cut'), maintain: window.L('ثبات', 'Maintain'), bulk: window.L('تضخيم', 'Bulk') }[p.goal] || '—';
    var actName = (window.ACTIVITY.filter(function (a) { return a.k === p.activity; })[0] || window.ACTIVITY[2]);
    var diet = (window.buildDietFromPrefs)
      ? window.buildDietFromPrefs(t, Object.assign({}, window.S.prefs || {}, {
          weight: p.weight, goal: p.goal, meals: (window.S.prefs && window.S.prefs.meals) || 4
        }), window.S.dayType)
      : window.buildDiet(p, t);

    var h = '<div class="hero">' +
      '<div class="row between"><span class="tiny muted">' + window.L('هدفك اليومي', 'Daily target') + '</span>' +
      '<span class="row" style="gap:6px"><button class="chip" data-act="myMeals">' + window.L('نظامي أنا', 'My own plan') + '</button>' +
      '<button class="chip" data-act="editProfile">' + window.L('تعديل', 'Edit') + '</button></span></div>' +
      '<div class="row" style="align-items:flex-end;gap:8px;margin-top:2px">' +
      '<h1 style="font-size:34px;letter-spacing:-1px">' + window.fmt(t.kcal) + '</h1>' +
      '<span class="tiny muted" style="padding-bottom:7px">' + window.L('كالوري في اليوم', 'kcal a day') + '</span></div>' +
      '<div class="pill-row" style="margin-top:4px"><span class="chip">' + goalName + '</span>' +
      '<span class="chip">' + window.fmt(p.weight) + ' ' + window.L('كجم', 'kg') + '</span>' +
      '<span class="chip">' + window.fmt(p.height) + ' ' + window.L('سم', 'cm') + '</span></div></div>';

    h += '<div class="grid3" style="margin-bottom:12px">' +
      '<div class="stat"><b>' + t.protein + '<small>' + window.L('جم', 'g') + '</small></b><span>' + window.L('بروتين', 'Protein') + '</span></div>' +
      '<div class="stat"><b>' + t.carbs + '<small>' + window.L('جم', 'g') + '</small></b><span>' + window.L('كارب', 'Carbs') + '</span></div>' +
      '<div class="stat"><b>' + t.fat + '<small>' + window.L('جم', 'g') + '</small></b><span>' + window.L('دهون', 'Fat') + '</span></div>' +
      '</div>';

    h += '<div class="sec-title"><h2>' + window.L('من وين الأرقام دي', 'Where the numbers come from') + '</h2></div>' +
      '<div class="card tight">' +
      '<div class="kv"><span>' + window.L('سعراتك الأساسية (BMR)', 'BMR') + '</span><b>' + window.fmt(t.bmr) + '</b></div>' +
      '<div class="kv"><span>' + window.L('الحرق اليومي (TDEE)', 'Daily burn (TDEE)') + '</span><b>' + window.fmt(t.tdee) + '</b></div>' +
      '<div class="kv"><span>' + window.L('مستوى النشاط', 'Activity') + '</span><b class="tiny">' + (window.S.lang === 'en' ? actName.en : actName.ar) + '</b></div>' +
      '<div class="kv"><span>' + window.L('بروتين لكل كيلو', 'Protein per kg') + '</span><b>' + window.fmt(t.perKgProtein, 1) + ' ' + window.L('جم', 'g') + '</b></div>' +
      '<div class="kv"><span>' + window.L('مياه في اليوم العادي', 'Water on a normal day') + '</span><b>' + window.fmt(t.water, 1) + ' ' + window.L('لتر', 'L') + '</b></div>' +
      '<div class="kv"><span>' + window.L('مياه في يوم التمرين', 'Water on a training day') + '</span><b style="color:var(--acc)">' + window.fmt(t.waterTraining, 1) + ' ' + window.L('لتر', 'L') + '</b></div>' +
      '</div>';

    h += window.renderFoodLog(t);
    if (diet.system) {
      h += '<div class="card tight" style="margin-bottom:10px">' +
        '<div class="row between"><b>' + window.L('نظام ', 'System: ') + window.L(diet.system.ar, diet.system.en) + '</b>' +
        '<button class="chip acc" data-act="prefs">' + window.L('عدّل تفضيلاتك', 'Edit preferences') + '</button></div>' +
        '<div class="tiny muted" style="margin-top:6px">' + window.L(diet.system.note.ar, diet.system.note.en) + '</div>' +
        (diet.system.carbCycle ? '<div class="pill-row" style="margin-top:10px">' +
          [['train', window.L('يوم تمرين', 'Training day')], ['rest', window.L('يوم راحة', 'Rest day')]].map(function (o) {
            return '<button class="chip' + ((window.S.dayType || 'train') === o[0] ? ' on' : '') + '" data-act="setDayType" data-v="' + o[0] + '">' + o[1] + '</button>';
          }).join('') + '</div>' : '') +
        '</div>';
    }
    h += '<div class="sec-title"><h2>' + window.L('نظام أكل مقترح · ' + diet.n + ' وجبات', 'Suggested plan · ' + diet.n + ' meals') + '</h2></div>' +
      '<div class="filters wrap" style="margin-bottom:6px">' + [3, 4, 5, 6].map(function (n) {
        return '<button class="chip' + (diet.n === n ? ' on' : '') + '" data-act="setMeals" data-v="' + n + '">' + n + ' ' + window.L('وجبات', 'meals') + '</button>';
      }).join('') + '</div>' +
      (diet.bumped ? '<div class="tiny" style="color:var(--gold);margin-bottom:8px">' + window.L('العدد اللي اخترته قليل على سعراتك، فزودنا وجبة عشان الخطة تظبط من غير كميات كبيرة في طبق واحد.', 'Your chosen meal count was too low for your calories, so one meal was added instead of oversized portions.') + '</div>' : '') +
      '<div class="filters wrap" style="margin-bottom:10px">' + window.BUDGETS.map(function (b) {
        return '<button class="chip' + ((p.budget || 'mid') === b.k ? ' on' : '') + '" data-act="setBudget" data-v="' + b.k + '">' + (window.S.lang === 'en' ? b.en : b.ar) + '</button>';
      }).join('') + '</div>';
    diet.meals.forEach(function (m) {
      h += '<div class="card tight" style="margin-bottom:10px">' +
        '<div class="row between"><b>' + (window.S.lang === 'en' ? m.label.en : m.label.ar) +
        (m.plate ? ' <span class="muted" style="font-weight:600">— ' + (window.S.lang === 'en' ? m.plate.t.en : m.plate.t.ar) + '</span>' : '') + '</b>' +
        '<span class="tag acc">' + window.fmt(m.kcal) + ' ' + window.L('كالوري', 'kcal') + '</span></div>' +
        '<div style="margin-top:8px">' + m.items.map(function (it) {
          var nm = it.name ? (window.S.lang === 'en' ? it.name.en : it.name.ar)
                           : (it.f ? (window.S.lang === 'en' ? it.f.en : it.f.ar) : '');
          return '<div class="mi"><span>' + nm + '</span><b>' + it.g + ' ' + window.L('جم', 'g') + '</b></div>';
        }).join('') +
        (m.veg ? '<div class="mi"><span>' + window.L('خضار / سلطة', 'Vegetables / salad') + '</span><b class="muted">' + window.L('زي ما تحب', 'as you like') + '</b></div>' : '') +
        (m.pre ? '<div class="pill-row" style="margin-top:8px">' + [[0, window.L('بدون', 'Off')], [0.7, window.L('صغير', 'Small')], [1, window.L('عادي', 'Normal')], [1.3, window.L('كبير', 'Big')]].map(function (o) {
          return '<button class="chip' + (((p.preSize === undefined ? 1 : p.preSize) === o[0]) ? ' on' : '') + '" data-act="setPre" data-v="' + o[0] + '">' + o[1] + '</button>';
        }).join('') + '</div>' : '') +
        '</div>' +
        '<div class="pill-row"><span class="chip">' + window.L('بروتين', 'P') + ' ' + m.macros.p + '</span>' +
        '<span class="chip">' + window.L('كارب', 'C') + ' ' + m.macros.c + '</span>' +
        '<span class="chip">' + window.L('دهون', 'F') + ' ' + m.macros.f + '</span></div>' +
        '</div>';
    });

    h += '<div class="card tight" style="margin-bottom:10px"><div class="row between"><b>' + window.L('مجموع الخطة', 'Plan total') + '</b>' +
      '<span class="tiny muted">' + window.fmt(diet.total.kcal) + ' ' + window.L('كالوري', 'kcal') + ' · ' + diet.total.p + 'P · ' + diet.total.c + 'C · ' + diet.total.f + 'F</span></div>' +
      (function () {
        var diff = Math.abs(diet.total.kcal - t.kcal);
        var pct = t.kcal ? diff / t.kcal : 0;
        if (pct <= 0.02) {
          return '<div class="tiny dim2" style="margin-top:6px">' + window.L('خطتك مطابقة لهدفك (±' + diff + ' كالوري).', 'Your plan matches your target (within ' + diff + ' kcal).') + '</div></div>';
        }
        return '<div class="tiny dim2" style="margin-top:6px">' + window.L('الفرق ' + diff + ' كالوري (' + Math.round(pct * 100) + '٪) — بنظبطه.', diff + ' kcal off (' + Math.round(pct * 100) + '%) — we are tuning it.') + '</div></div>';
      })();

    if (diet.rules) {
      h += '<div class="card tight" style="margin-bottom:10px"><b>' + window.L('قواعد النظام', 'System rules') + '</b><ul class="clean">' +
        (window.S.lang === 'en' ? diet.rules.en : diet.rules.ar).map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul></div>';
    }
    if (diet.subs) {
      h += '<div class="card tight" style="margin-bottom:10px"><b>' + window.L('بدائل مسموحة', 'Allowed swaps') + '</b>' +
        diet.subs.map(function (row) {
          var base = window.FOODDBIDX[row[0]];
          if (!base) return '';
          return '<div class="mi"><span>' + (window.S.lang === 'en' ? base.en : base.ar) + ' ١٠٠ جم</span><b class="muted">' +
            row.slice(1).map(function (x) {
              var f = window.FOODDBIDX[x[0]];
              return f ? (window.S.lang === 'en' ? f.en : f.ar) + ' ' + Math.round(100 * x[1]) + ' جم' : '';
            }).filter(Boolean).join(' · ') + '</b></div>';
        }).join('') + '</div>';
    }
    if (window.dietScience) {
      var sci = window.dietScience(t, diet, p);
      if (sci) {
        h += '<div class="card tight" style="margin-bottom:10px"><b>' + window.L('الأساس العلمي', 'The science') + '</b>' +
          '<div class="kv"><span>' + window.L('بروتين في المدى (١.٦–٢.٢ جم/كجم)', 'Protein in range (1.6-2.2 g/kg)') + '</span><b style="color:' + (sci.proteinOk ? 'var(--acc)' : 'var(--gold)') + '">' + t.protein + ' / ' + sci.proteinRange[0] + '–' + sci.proteinRange[1] + ' ' + window.L('جم', 'g') + '</b></div>' +
          '<div class="kv"><span>' + window.L('بروتين كل وجبة (٢٠–٤٠ جم)', 'Protein per meal (20-40 g)') + '</span><b>' + sci.perMeal.join(' · ') + '</b></div>' +
          '<div class="kv"><span>' + window.L('ألياف في اليوم (٢٥ جم+)', 'Fibre a day (25 g+)') + '</span><b style="color:' + (sci.fiberOk ? 'var(--acc)' : 'var(--gold)') + '">' + sci.fiber + ' ' + window.L('جم', 'g') + '</b></div>' +
          '<div class="kv"><span>' + window.L('التغيير الأسبوعي المستهدف', 'Weekly change target') + '</span><b>' + sci.weeklyKg[0] + '–' + sci.weeklyKg[1] + ' ' + window.L('كجم/أسبوع', 'kg/week') + '</b></div>' +
          '<div class="tiny dim2" style="margin-top:8px">' + window.L('ليه؟ البروتين في المدى ده بيحافظ على العضل وبيبني، والألياف بتساعد الشبع والهضم، ومعدل التغيير ده هو اللي بيقلل خسارة العضل أو زيادة الدهون.', 'Why? Protein in this range preserves and builds muscle, fibre helps fullness and digestion, and this rate of change minimises muscle loss or fat gain.') + '</div></div>';
      }
    }
    h += '<div class="card tight"><b>' + window.L('قواعد بتفرق', 'Rules that matter') + '</b><ul class="clean">' +
      '<li>' + window.L('البروتين هو أهم رقم: خليه كل يوم زي ما هو مكتوب فوق.', 'Protein is the number that matters most: hit it every day.') + '</li>' +
      '<li>' + window.L('الوزن اللي بتشيله في التمرين أهم من أي تفصيلة في الأكل.', 'The weight on the bar matters more than diet details.') + '</li>' +
      '<li>' + window.L('لو وزنك وقف أسبوعين، زوّد أو قلّل ٢٠٠ كالوري بالتدريج.', 'If weight stalls for two weeks, add or cut 200 kcal gradually.') + '</li>' +
      '<li>' + window.L('نام ٧-٨ ساعات، الأكل لوحده مش هيبني حاجة.', 'Sleep 7-8 hours; food alone will not build anything.') + '</li>' +
      '</ul></div>';
    h += '<div class="tiny dim2 center" style="margin-top:10px">' + window.L('الأرقام تقديرية وبتتظبط على وزنك كل أسبوعين.', 'These numbers are estimates; adjust them every two weeks against your weight.') + '</div>';
    return h;
  };
})();
