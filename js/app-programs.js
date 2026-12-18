/* ===== البرامج + الأسئلة ===== */
(function () {
  'use strict';

  window.suggestProgram = function (pr) {
    if (!pr) return null;
    var goal = pr.goal === 'cut' ? 'cut' : (pr.goal === 'bulk' ? 'muscle' : 'muscle');
    var equip = pr.equip === 'bodyweight' ? 'bodyweight' : (pr.equip === 'dumbbell' ? 'dumbbell' : 'gym');
    var best = null, bestScore = -99;
    window.PROGRAMS.forEach(function (p) {
      var sc = 0;
      if (p.equip === equip) sc += 6; else if (equip === 'dumbbell' && p.equip === 'gym') sc += 0; else sc -= 4;
      if (p.goal === goal) sc += 4;
      sc += Math.max(-3, 3 - Math.abs(p.days - (pr.days || 3)));
      sc += Math.max(-2, 2 - Math.abs(p.level - (pr.level || 1)) * 1.5);
      if (sc > bestScore) { bestScore = sc; best = p; }
    });
    return best;
  };

  /* ---------- quiz ---------- */
  window.QZ = { step: 0, data: null };
  window.startQuiz = function (prefill) {
    window.QZ.step = 0;
    window.QZ.data = prefill || {
      goal: (window.S.profile && window.S.profile.goal) || 'bulk',
      level: (window.S.profile && window.S.profile.level) || 1,
      days: (window.S.profile && window.S.profile.days) || 4,
      equip: (window.S.profile && window.S.profile.equip) || 'gym',
      age: (window.S.profile && window.S.profile.age) || '',
      height: (window.S.profile && window.S.profile.height) || '',
      weight: (window.S.profile && window.S.profile.weight) || '',
      gender: window.S.gender || 'male',
      activity: (window.S.profile && window.S.profile.activity) || 'mod',
      meals: (window.S.profile && window.S.profile.meals) || 4,
      budget: (window.S.profile && window.S.profile.budget) || 'mid'
    };
    window.paintQuiz();
  };

  window.paintQuiz = function () {
    var d = window.QZ.data, st = window.QZ.step;
    var steps = 7;
    var h = '<div class="steps">' + Array.apply(null, Array(steps)).map(function (_, i) {
      return '<i class="' + (i <= st ? 'on' : '') + '"></i>';
    }).join('') + '</div>';

    if (st === 0) {
      h += '<h3>' + window.L('هدفك إيه دلوقتي؟', 'What is your goal right now?') + '</h3><div class="optlist">' +
        window.GOALS.map(function (g) {
          return '<button class="opt' + (d.goal === g.k ? ' on' : '') + '" data-act="qzSet" data-k="goal" data-v="' + g.k + '">' +
            '<span class="em">' + (g.k === 'cut' ? '🔥' : g.k === 'bulk' ? '💪' : '⚖️') + '</span>' + (window.S.lang === 'en' ? g.en : g.ar) + '</button>';
        }).join('') + '</div>';
    } else if (st === 1) {
      h += '<h3>' + window.L('مستواك في الحديد؟', 'Your training level?') + '</h3><div class="optlist">' +
        [[1, window.L('مبتدئ (أقل من سنة)', 'Beginner (under a year)')],
        [2, window.L('متوسط (سنة لـ٣)', 'Intermediate (1-3 years)')],
        [3, window.L('متقدم (٣ سنين أو أكتر)', 'Advanced (3+ years)')]].map(function (o) {
          return '<button class="opt' + (d.level === o[0] ? ' on' : '') + '" data-act="qzSet" data-k="level" data-v="' + o[0] + '">' + o[1] + '</button>';
        }).join('') + '</div>';
    } else if (st === 2) {
      h += '<h3>' + window.L('تقدر تنزل الجيم كام يوم في الأسبوع؟', 'How many days a week can you train?') + '</h3><div class="optlist">' +
        [2, 3, 4, 5, 6].map(function (n) {
          return '<button class="opt' + (d.days === n ? ' on' : '') + '" data-act="qzSet" data-k="days" data-v="' + n + '">' +
            n + ' ' + window.L('أيام', 'days') + '</button>';
        }).join('') + '</div>';
    } else if (st === 3) {
      h += '<h3>' + window.L('بتتمرن بإيه؟', 'What equipment do you have?') + '</h3><div class="optlist">' +
        [['gym', window.L('جيم كامل (أجهزة وبارات)', 'Full gym')],
        ['dumbbell', window.L('دمبل في البيت', 'Dumbbells at home')],
        ['bodyweight', window.L('وزن الجسم بس', 'Bodyweight only')]].map(function (o) {
          return '<button class="opt' + (d.equip === o[0] ? ' on' : '') + '" data-act="qzSet" data-k="equip" data-v="' + o[0] + '">' + o[1] + '</button>';
        }).join('') + '</div>';
    } else if (st === 4) {
      h += '<h3>' + window.L('عايز كام وجبة في اليوم؟', 'How many meals a day?') + '</h3>' +
        '<div class="optlist">' + [3, 4, 5, 6].map(function (n) {
          return '<button class="opt' + (d.meals === n ? ' on' : '') + '" data-act="qzSet" data-k="meals" data-v="' + n + '">' +
            n + ' ' + window.L('وجبات', 'meals') + '</button>';
        }).join('') + '</div>';
    } else if (st === 5) {
      h += '<h3>' + window.L('ميزانيتك للأكل في اليوم؟', 'Your food budget a day?') + '</h3>' +
        '<div class="optlist">' + window.BUDGETS.map(function (b) {
          return '<button class="opt' + (d.budget === b.k ? ' on' : '') + '" data-act="qzSet" data-k="budget" data-v="' + b.k + '">' +
            '<span class="em">' + (b.k === 'low' ? '💸' : b.k === 'mid' ? '🧾' : '🍽️') + '</span>' + (window.S.lang === 'en' ? b.en : b.ar) + '</button>';
        }).join('') + '</div>' +
        '<div class="tiny dim2" style="margin-top:10px">' + window.L('على أساسها هختار أكل مصري متوفر ورخيص.', 'This decides which everyday Egyptian foods the plan uses.') + '</div>';
    } else if (st === 6) {
      h += '<h3>' + window.L('آخر حاجة: أرقامك', 'Last step: your numbers') + '</h3>' +
        '<div class="grid2" style="margin-top:10px">' +
        '<label class="tiny muted">' + window.L('العمر', 'Age') + '<input type="number" inputmode="numeric" id="qzAge" value="' + d.age + '" placeholder="19"></label>' +
        '<label class="tiny muted">' + window.L('الطول (سم)', 'Height (cm)') + '<input type="number" inputmode="numeric" id="qzHeight" value="' + d.height + '" placeholder="179"></label>' +
        '<label class="tiny muted">' + window.L('الوزن (كجم)', 'Weight (kg)') + '<input type="number" inputmode="decimal" id="qzWeight" value="' + d.weight + '" placeholder="72"></label>' +
        '<label class="tiny muted">' + window.L('النوع', 'Gender') + '<select id="qzGender"><option value="male"' + (d.gender === 'male' ? ' selected' : '') + '>' + window.L('ذكر', 'Male') + '</option><option value="female"' + (d.gender === 'female' ? ' selected' : '') + '>' + window.L('أنثى', 'Female') + '</option></select></label>' +
        '</div>' +
        '<label class="tiny muted" style="display:block;margin-top:10px">' + window.L('نشاطك في اليوم', 'Daily activity') +
        '<select id="qzAct" style="margin-top:4px">' + window.ACTIVITY.map(function (a) {
          return '<option value="' + a.k + '"' + (d.activity === a.k ? ' selected' : '') + '>' + (window.S.lang === 'en' ? a.en : a.ar) + '</option>';
        }).join('') + '</select></label>';
    }

    h += '<div class="row" style="gap:8px;margin-top:16px">' +
      (st > 0 ? '<button class="btn" data-act="qzBack">' + window.L('رجوع', 'Back') + '</button>' : '') +
      '<button class="btn primary" style="flex:1" data-act="qzNext">' + (st === steps - 1 ? window.L('طلعلي نظامي', 'Show my plan') : window.L('التالي', 'Next')) + '</button></div>';
    window.sheet(h);
  };

  window.qzSet = function (k, v) {
    var d = window.QZ.data;
    if (k === 'level' || k === 'days' || k === 'meals') v = +v;
    d[k] = v;
    if (k === 'equip' || k === 'goal' || k === 'level' || k === 'days' || k === 'meals' || k === 'budget') {
      window.QZ.step = Math.min(6, window.QZ.step + 1);
    }
    window.paintQuiz();
  };

  window.qzNext = function () {
    var d = window.QZ.data;
    if (window.QZ.step < 6) { window.QZ.step++; window.paintQuiz(); return; }
    var age = +document.getElementById('qzAge').value;
    var height = +document.getElementById('qzHeight').value;
    var weight = +document.getElementById('qzWeight').value;
    d.age = age; d.height = height; d.weight = weight;
    d.gender = document.getElementById('qzGender').value;
    d.activity = document.getElementById('qzAct').value;
    if (!age || !height || !weight) {
      window.toast(window.L('اكتب العمر والطول والوزن', 'Fill in age, height and weight'), 'bad');
      return;
    }
    window.S.profile = d;
    window.S.gender = d.gender;
    window.S.onboarded = true;
    if (window.touch) window.touch('profile', 'me');
    var p = window.suggestProgram(d);
    if (p) { window.S.programId = p.id; window.S.dayIdx = 0; }
    window.save();
    window.qzResult(p);
  };

  window.qzResult = function (p) {
    var t = window.targets();
    var d = window.QZ.data;
    var goalName = { cut: window.L('تنشيف', 'cut'), maintain: window.L('ثبات', 'maintain'), bulk: window.L('تضخيم', 'bulk') }[d.goal];
    var h = '<h3>' + window.L('تمام يا دوك، ده اللي على مقاسك', 'All set, here is your plan') + '</h3>' +
      '<div class="card hl tight" style="margin-top:10px">' +
      '<div class="row between"><b>' + window.L('سعراتك اليومية', 'Daily calories') + '</b><b class="acc">' + window.fmt(t.kcal) + '</b></div>' +
      '<div class="kv"><span>' + window.L('بروتين', 'Protein') + '</span><b>' + t.protein + ' ' + window.L('جم', 'g') + '</b></div>' +
      '<div class="kv"><span>' + window.L('كارب', 'Carbs') + '</span><b>' + t.carbs + ' ' + window.L('جم', 'g') + '</b></div>' +
      '<div class="kv"><span>' + window.L('دهون', 'Fat') + '</span><b>' + t.fat + ' ' + window.L('جم', 'g') + '</b></div>' +
      '<div class="tiny dim2" style="margin-top:6px">' + goalName + ' · ' + window.fmt(d.weight) + ' ' + window.L('كجم', 'kg') + ' · ' + (d.meals || 4) + ' ' + window.L('وجبات', 'meals') + ' · ' + ((window.BUDGETS.filter(function (b) { return b.k === d.budget; })[0] || window.BUDGETS[1]).ar) + '</div>' +
      '</div>' +
      (p ? '<div class="card tight"><div class="row between"><b>' + window.L('برنامج التمرين', 'Training program') + '</b><span class="tag acc">' + p.days + ' ' + window.L('أيام', 'days') + '</span></div>' +
        '<div style="margin-top:4px">' + (window.S.lang === 'en' ? p.en : p.ar) + '</div>' +
        '<div class="tiny muted" style="margin-top:4px">' + (window.S.lang === 'en' ? p.descEn : p.descAr) + '</div></div>' : '') +
      '<button class="btn primary big" style="margin-top:12px" data-act="quizDone">' + window.L('يلا بينا', 'Let us go') + '</button>';
    window.sheet(h);
  };

  /* ---------- programs view ---------- */
  window.addMissingParts = function (muscles) {
    var prog = window.getProgram();
    if (!prog) return;
    var missing = (window.missingParts ? window.missingParts() : []).filter(function (mp) {
      return !muscles || muscles.indexOf(mp.m) >= 0;
    });
    if (!missing.length) return;
    var plan = prog.plan;
    var dayIdx = 0;
    var added = 0;
    missing.forEach(function (mp) {
      var cands = (window.partExercises ? window.partExercises(mp.m, mp.part) : []);
      var ex = cands[0];
      if (!ex) return;
      // حطها في أول يوم فيه نفس العضلة، أو أول يوم مش راحة
      var target = -1;
      plan.forEach(function (d, i) {
        if (target >= 0 || d.rest) return;
        if ((d.ex || []).some(function (it) { var e = window.EXBY[it.x]; return e && e.m === mp.m; })) target = i;
      });
      if (target < 0) {
        plan.forEach(function (d, i) { if (target < 0 && !d.rest) target = i; });
      }
      if (target < 0) return;
      plan[target].ex.push({ x: ex.id, s: 2, r: '10-12', rir: 1, ss: 0, note: window.L('تغطية ' + mp.ar, 'covers ' + mp.en) });
      added++;
    });
    if (window.S.programId === 'personal' && window.S.myProgram) {
      window.S.myProgram.plan = plan;
    }
    window.save();
    if (window.touch) window.touch('profile', 'me');
    window.toast(window.L('اتضاف ' + added + ' تمرين', added + ' exercises added'));
    window.render();
  };

  window.APP.views.programs = function () {
    var cur = window.getProgram();
    var mp = window.S.myProgram;
    var h = '<div class="card' + (mp ? ' hl' : '') + '" data-act="myProgram">' +
      '<div class="row between"><div><div class="tiny muted">' + window.L('برنامجي', 'My program') + '</div>' +
      '<b>' + (mp ? mp.t : window.L('استورد برنامجك الشخصي', 'Import your personal plan')) + '</b>' +
      '<div class="tiny dim2" style="margin-top:2px">' + (mp ? mp.c + ' · ' + mp.d.length + ' ' + window.L('يوم', 'days') : window.L('لينك أو كود أو ملف — بيتحفظ على جهازك بس', 'Link, code or file — stored on your device only')) + '</div></div>' +
      '<span class="acc">›</span></div></div>';
    if (cur && cur.id !== 'personal') {
      h += '<div class="card hl"><div class="row between"><div>' +
        '<div class="tiny muted">' + window.L('برنامجك الحالي', 'Current program') + '</div>' +
        '<h2>' + (window.S.lang === 'en' ? cur.en : cur.ar) + '</h2></div>' +
        '<span class="tag acc">' + cur.days + ' ' + window.L('أيام', 'days') + '</span></div>' +
        '<div class="tiny muted" style="margin-top:6px">' + (window.S.lang === 'en' ? cur.descEn : cur.descAr) + '</div></div>';
    } else {
      h += '<div class="card"><b>' + window.L('لسه مختارتش برنامج', 'No program picked yet') + '</b>' +
        '<div class="tiny muted">' + window.L('اختار من تحت، أو جاوب الأسئلة السريعة وأنا أرشحلك واحد.', 'Pick one below, or answer the quick questions and I will suggest one.') + '</div>' +
        '<button class="btn primary" style="margin-top:10px" data-act="startQuiz">' + window.L('رشّحلي برنامج', 'Suggest a program') + '</button></div>';
    }
    if (window.generateProgram) {
      var gen = window.S.genProgram;
      h += '<div class="card hl" style="margin-bottom:14px">' +
        '<div class="row between"><div><b>' + window.L('برنامج مقترح لك', 'A program for you') + '</b>' +
        '<div class="tiny muted" style="margin-top:4px">' + window.L('مبني على نقط ضعفك، وبيتغير كل ٥ أسابيع بزوايا مختلفة.', 'Built around your weak points, rotated every 5 weeks with different angles.') + '</div></div>' +
        '<span class="tag acc">' + (gen ? window.L('البلوك ', 'Block ') + (gen.block + 1) : window.L('جديد', 'New')) + '</span></div>' +
        '<div class="pill-row" style="margin-top:10px">' +
        [3, 4, 5].map(function (n) {
          return '<button class="chip' + ((window.S.prefs && window.S.prefs.days === n) ? ' on' : '') + '" data-act="genDays" data-v="' + n + '">' + n + ' ' + window.L('أيام', 'days') + '</button>';
        }).join('') + '</div>' +
        '<div class="row" style="margin-top:12px;gap:8px">' +
        '<button class="btn primary" style="flex:1" data-act="genMake">' + window.L(gen ? 'اعمل برنامج جديد' : 'اعمل برنامجي', gen ? 'Regenerate' : 'Build my program') + '</button>' +
        (gen ? '<button class="btn" data-act="genUse">' + window.L('استخدمه', 'Use it') + '</button>' : '') +
        '</div></div>';
    }
    h += '<div class="card tight" style="margin-bottom:10px"><div class="row between"><div><b>' + window.L('برنامجك انت', 'Your own program') + '</b>' +
      '<div class="tiny muted" style="margin-top:3px">' + window.L('ضيف أيام وتمارين من المكتبة وظبط المجموعات والعدات.', 'Add days and exercises from the library, set your own sets and reps.') + '</div></div>' +
      '<button class="btn tiny primary" data-act="builderStart">' + window.L('ابنيه', 'Build it') + '</button></div></div>';
    if (window.weekViewHTML && window.getProgram()) h += window.weekViewHTML();
    if (window.anatomyCoverage && window.getProgram()) {
      var cov = window.anatomyCoverage();
      var missing = window.missingParts ? window.missingParts() : [];
      h += '<div class="sec-title"><h2>' + window.L('تغطية العضلات', 'Muscle coverage') + '</h2>' +
        '<span class="tag ' + (missing.length ? '' : 'acc') + '">' + (missing.length ? window.L(missing.length + ' ناقص', missing.length + ' missing') : window.L('كامل', 'Complete')) + '</span></div>' +
        '<div class="card" style="padding:10px 14px">' +
        Object.keys(cov).map(function (m) {
          var mus = window.MUSCLE[m] || { ar: m, en: m };
          var parts = cov[m];
          var done = parts.filter(function (x) { return x.ex; }).length;
          var miss = parts.filter(function (x) { return !x.ex; });
          return '<div class="row between" style="padding:8px 0;border-bottom:1px solid rgba(255,255,255,.05)">' +
            '<div style="flex:1"><span style="font-size:13px;font-weight:800">' + (window.S.lang === 'en' ? mus.en : mus.ar) + '</span>' +
            '<span class="tiny dim2" style="margin-inline-start:8px">' + done + '/' + parts.length + '</span>' +
            (miss.length ? '<div class="tiny" style="color:var(--gold);margin-top:2px">' + miss.map(function (x) { return (window.S.lang === 'en' ? x.en : x.ar); }).join(' · ') + '</div>' : '') +
            '</div>' +
            (miss.length ? '<button class="btn tiny" data-act="addPart" data-v="' + m + '">+ ' + window.L('ضيف', 'Add') + '</button>'
                         : '<span class="tag acc">✓</span>') +
            '</div>';
        }).join('') +
        '<div class="row between" style="margin-top:10px">' +
        '<div class="tiny dim2">' + window.L('كل جزء عضلي لازم يتغطى مرة في الأسبوع على الأقل.', 'Every region should be hit at least once a week.') + '</div>' +
        (missing.length ? '<button class="btn tiny primary" data-act="addAllMissing">' + window.L('ضيف كل الناقص', 'Add all missing') + '</button>' : '') +
        '</div></div>';
    }
    h += '<div class="sec-title"><h2>' + window.L('١٣ برنامج جاهز', '13 ready programs') + '</h2>' +
      '<button class="chip" data-act="startQuiz">' + window.L('أسئلة سريعة', 'Quick quiz') + '</button></div>';
    h += window.PROGRAMS.map(function (p) {
      var on = window.S.programId === p.id;
      return '<div class="card tight" style="margin-bottom:10px' + (on ? ';border-color:#3a4a20' : '') + '" data-act="progInfo" data-id="' + p.id + '">' +
        '<div class="row between"><b>' + (window.S.lang === 'en' ? p.en : p.ar) + '</b>' +
        (on ? '<span class="tag acc">' + window.L('شغال', 'Active') + '</span>' : '<span class="tag">' + p.days + ' ' + window.L('أيام', 'days') + '</span>') + '</div>' +
        '<div class="tiny muted" style="margin-top:4px">' + (window.S.lang === 'en' ? p.descEn : p.descAr) + '</div>' +
        '<div class="pill-row"><span class="chip">' + window.L(['مبتدئ', 'متوسط', 'متقدم'][p.level - 1], ['Beginner', 'Intermediate', 'Advanced'][p.level - 1]) + '</span>' +
        '<span class="chip">' + ({ muscle: window.L('تضخيم', 'Muscle'), strength: window.L('قوة', 'Strength'), cut: window.L('تنشيف', 'Cut'), glutes: window.L('سفلي', 'Lower') }[p.goal] || p.goal) + '</span>' +
        '<span class="chip">' + window.equipName(p.equip === 'gym' ? 'machine' : p.equip) + '</span></div></div>';
    }).join('');
    return h;
  };

  window.progInfo = function (id) {
    var raw = window.PROGRAMS.filter(function (x) { return x.id === id; })[0];
    if (!raw) return;
    var p = window.normalizeProgram ? window.normalizeProgram(raw) : raw;
    var h = '<div class="row between"><h3>' + (window.S.lang === 'en' ? p.en : p.ar) + '</h3><span class="tag acc">' + p.days + '</span></div>' +
      '<div class="tiny muted">' + (window.S.lang === 'en' ? p.descEn : p.descAr) + '</div>' +
      p.plan.map(function (day, di) {
        return '<div class="card tight" style="margin-top:10px"><div class="row between"><b>' + (window.S.lang === 'en' ? day.en : day.ar) + '</b>' +
          '<span class="tiny dim2">' + day.ex.length + ' ' + window.L('تمرين', 'ex') + '</span></div>' +
          '<div style="margin-top:6px">' + day.ex.map(function (it) {
            var e = window.EXBY[it.x];
            return '<div class="kv" style="padding:5px 0"><span>' + (e ? window.exName(e) : it.x) + '</span><b class="tiny">' + it.s + ' × ' + it.r + '</b></div>';
          }).join('') + '</div>' +
          '<button class="btn tiny" style="margin-top:8px" data-act="useDay" data-id="' + p.id + '" data-di="' + di + '">' + window.L('ابدأ باليوم ده', 'Start with this day') + '</button></div>';
      }).join('') +
      '<button class="btn primary big" style="margin-top:14px" data-act="useProgram" data-id="' + p.id + '">' + window.L('اختار البرنامج ده', 'Use this program') + '</button>';
    window.sheet(h);
  };

  window.useProgram = function (id) {
    window.S.programId = id;
    window.S.dayIdx = 0;
    window.S.programStart = new Date().toISOString();
    window.save();
    window.closeSheet();
    window.toast(window.L('تمام، البرنامج اتظبط', 'Program set'));
    window.render();
  };
  window.useDay = function (id, di) {
    window.S.programId = id;
    window.S.dayIdx = +di;
    window.S.programStart = window.S.programStart || new Date().toISOString();
    window.save();
    window.closeSheet();
    window.go('workout');
  };
})();
