/* ===== خريطة التشريح: العضلة → أجزاؤها → التمارين ===== */
(function () {
  'use strict';

  window.ANATOMY = {
    chest: [
      { k: 'upper', ar: 'صدر علوي', en: 'Upper chest',
        ex: ['incline-bench', 'incline-db', 'low-cable-fly', 'landmine-press-chest'] },
      { k: 'mid', ar: 'صدر متوسط', en: 'Mid chest',
        ex: ['bench-press', 'dumbbell-bench', 'smith-bench', 'machine-press', 'pushup', 'floor-press', 'db-fly', 'cable-fly', 'pec-deck'] },
      { k: 'lower', ar: 'صدر سفلي', en: 'Lower chest',
        ex: ['decline-bench', 'dips-chest', 'high-cable-fly', 'decline-pushup'] }
    ],
    back: [
      { k: 'lats', ar: 'لاتس (عرض)', en: 'Lats (width)',
        ex: ['lat-pulldown', 'close-grip-pulldown', 'pullup', 'chinup', 'assisted-pullup', 'straight-arm-pulldown', 'pullover-lat'] },
      { k: 'mid', ar: 'ضهر وسط وسماكة (رومبويد)', en: 'Mid-back thickness',
        ex: ['barbell-row', 'pendlay-row', 'tbar-row', 'db-row', 'chest-supported-row', 'seated-cable-row', 'machine-row', 'meadow-row', 'inverted-row'] },
      { k: 'upper', ar: 'ضهر علوي وترابيس', en: 'Upper back / traps',
        ex: ['face-pull', 'shrug-barbell', 'shrug-db', 'shrug-cable', 'rear-delt-fly-db', 'reverse-pec-deck', 'upright-row'] },
      { k: 'lower', ar: 'ضهر سفلي (قطنية)', en: 'Lower back',
        ex: ['deadlift', 'sumo-deadlift', 'rack-pull', 'good-morning', 'back-extension', 'romanian-deadlift'] }
    ],
    shoulders: [
      { k: 'front', ar: 'كتف أمامي', en: 'Front delts',
        ex: ['ohp', 'seated-bb-press', 'db-shoulder-press', 'arnold-press', 'machine-shoulder-press', 'front-raise', 'plate-front-raise', 'landmine-press'] },
      { k: 'side', ar: 'كتف جانبي', en: 'Side delts',
        ex: ['lateral-raise-db', 'lateral-raise-cable', 'lateral-raise-machine', 'lean-away-lateral', 'y-raise', 'lu-raise'] },
      { k: 'rear', ar: 'كتف خلفي', en: 'Rear delts',
        ex: ['rear-delt-fly-db', 'reverse-pec-deck', 'face-pull'] }
    ],
    triceps: [
      { k: 'long', ar: 'الرأس الطويل', en: 'Long head',
        ex: ['overhead-triceps-ext', 'db-overhead-ext', 'overhead-rope-ext', 'skull-crusher', 'katana-ext'] },
      { k: 'lateral', ar: 'الرأس الجانبي', en: 'Lateral head',
        ex: ['triceps-pushdown', 'rope-pushdown', 'single-arm-pushdown', 'kickback-db'] },
      { k: 'medial', ar: 'الرأس الإنسي', en: 'Medial head',
        ex: ['close-grip-bench', 'dips-triceps', 'bench-dip', 'diamond-pushup', 'jm-press'] }
    ],
    biceps: [
      { k: 'long', ar: 'الرأس الطويل', en: 'Long head',
        ex: ['incline-db-curl', 'preacher-curl', 'spider-curl', 'drag-curl', 'bayesian-curl'] },
      { k: 'short', ar: 'الرأس القصير', en: 'Short head',
        ex: ['bb-curl', 'ez-curl', 'cable-curl', 'concentration-curl', 'zottman-curl'] },
      { k: 'brachialis', ar: 'العضلة العضدية (هامر)', en: 'Brachialis',
        ex: ['hammer-curl', 'cross-body-hammer', 'reverse-curl'] }
    ],
    quads: [
      { k: 'squat', ar: 'قرفصاء (الجزء الأساسي)', en: 'Squat pattern',
        ex: ['back-squat', 'front-squat', 'hack-squat', 'leg-press', 'smith-squat', 'pendulum-squat', 'goblet-squat', 'zercher-squat', 'box-squat'] },
      { k: 'lunge', ar: 'رجل واحدة (لانجز)', en: 'Single-leg',
        ex: ['bulgarian-split', 'walking-lunge', 'reverse-lunge', 'step-up', 'jump-lunge', 'single-leg-press'] },
      { k: 'extension', ar: 'عزل (تمديد أرجل)', en: 'Isolation',
        ex: ['leg-extension', 'sissy-squat'] }
    ],
    hams: [
      { k: 'hinge', ar: 'مرجحة (RDL/ستيف)', en: 'Hinge',
        ex: ['romanian-deadlift', 'stiff-leg-dl', 'db-rdl', 'single-leg-rdl', 'good-morning'] },
      { k: 'curl', ar: 'ثني الركبة (كيرل)', en: 'Knee flexion',
        ex: ['leg-curl-lying', 'leg-curl-seated', 'nordic-curl', 'glute-ham-raise'] }
    ],
    glutes: [
      { k: 'thrust', ar: 'دفع (هيب ثرست)', en: 'Thrust',
        ex: ['hip-thrust', 'hip-thrust-machine', 'glute-bridge', 'single-leg-bridge', 'frog-pump'] },
      { k: 'stretch', ar: 'شد (سكوات/RDL)', en: 'Stretch',
        ex: ['sumo-squat', 'db-sumo-dl', 'romanian-deadlift', 'cable-pull-through', 'reverse-hyper'] },
      { k: 'abduct', ar: 'إبعاد (خلفي جانبي)', en: 'Abduction',
        ex: ['hip-abduction', 'cable-kickback', 'donkey-kick', 'cable-hip-extension'] }
    ],
    calves: [
      { k: 'stand', ar: 'سمانة واقف (معدلة)', en: 'Standing calf',
        ex: ['standing-calf-raise', 'smith-calf', 'donkey-calf-raise', 'db-calf-raise'] },
      { k: 'seated', ar: 'سمانة قاعد (سوليس)', en: 'Seated calf',
        ex: ['seated-calf-raise', 'calf-press', 'single-leg-calf'] }
    ],
    abs: [
      { k: 'flexion', ar: 'ثني (كرانش)', en: 'Flexion',
        ex: ['cable-crunch', 'crunch', 'situp', 'reverse-crunch', 'decline-situp', 'bicycle-crunch'] },
      { k: 'raise', ar: 'رفع أرجل', en: 'Leg raise',
        ex: ['hanging-leg-raise', 'hanging-knee-raise', 'l-sit', 'v-up', 'dragon-flag', 'ab-wheel'] },
      { k: 'anti', ar: 'ثبات (بلانك/مضاد دوران)', en: 'Anti-movement',
        ex: ['plank', 'side-plank', 'hollow-hold', 'pallof-press', 'dead-bug'] }
    ]
  };

  /* كل التمارين اللي تغطي جزء معيّن */
  window.partExercises = function (muscle, part) {
    var m = window.ANATOMY[muscle];
    if (!m) return [];
    var p = m.filter(function (x) { return x.k === part; })[0];
    if (!p) return [];
    return p.ex.map(function (id) { return window.EXBY[id]; }).filter(Boolean);
  };

  /* لو التمرين مش في القوايم، نستنتج الجزء من اسمه */
  var NAME_RULES = [
    ['chest', 'upper', /incline|مايل|عالي/i],
    ['chest', 'lower', /decline|dip|سفلي|مائل لتحت/i],
    ['chest', 'mid', /bench|press|push-?up|fly|crossover|pec|بنش|ضغط|فراشة/i],
    ['back', 'lats', /pulldown|pull-?up|chin-?up|lat |سحب عالي|عقلة|لاتس/i],
    ['back', 'lower', /deadlift|good morning|hyper|ديدليفت|رفعة قطرية/i],
    ['back', 'upper', /shrug|face pull|rear delt|ترابيس|فيس بول/i],
    ['back', 'mid', /row|بارو|تجديف/i],
    ['shoulders', 'rear', /rear|reverse pec|خلفي/i],
    ['shoulders', 'side', /lateral|side raise|رفرفة جانبية|جانبي/i],
    ['shoulders', 'front', /front raise|overhead press|military|shoulder press|برس كتف|أمامي/i],
    ['triceps', 'long', /overhead|skull|french|فوق الرأس/i],
    ['triceps', 'medial', /close-?grip|dip|قبضة ضيقة/i],
    ['triceps', 'lateral', /pushdown|kickback|ترايسبس|بوش داون/i],
    ['biceps', 'long', /incline|preacher|spider|مايل|بريتشر/i],
    ['biceps', 'brachialis', /hammer|reverse curl|هامر/i],
    ['biceps', 'short', /curl|بايسبس|باي/i],
    ['quads', 'lunge', /lunge|split squat|step-?up|لانجز|بلغاري/i],
    ['quads', 'extension', /leg extension|تمديد/i],
    ['quads', 'squat', /squat|leg press|hack|سكوات|قرفصاء|ليج برس/i],
    ['hams', 'curl', /leg curl|nordic|كيرل|ثني/i],
    ['hams', 'hinge', /rdl|romanian|stiff|مرجحة|روماني/i],
    ['glutes', 'thrust', /thrust|bridge|kickback|abduction|جسر|دفع/i],
    ['calves', 'seated', /seated|قاعد/i],
    ['calves', 'stand', /calf|سمانة/i],
    ['abs', 'raise', /leg raise|knee raise|رفع أرجل/i],
    ['abs', 'anti', /plank|hold|بلانك/i],
    ['abs', 'flexion', /crunch|sit-?up|كرانش|بطن/i]
  ];

  /* الجزء اللي التمرين بيغطيه (بالـ id أو بالاسم) */
  window.partsOfExercise = function (exIdOrName) {
    var out = [];
    var ex = window.EXBY[exIdOrName];
    var name = ex ? (ex.en + ' ' + ex.ar) : String(exIdOrName || '');
    Object.keys(window.ANATOMY).forEach(function (m) {
      window.ANATOMY[m].forEach(function (p) {
        if (p.ex.indexOf(exIdOrName) >= 0 && out.indexOf(m + ':' + p.k) < 0) out.push(m + ':' + p.k);
      });
    });
    if (!out.length) {
      NAME_RULES.forEach(function (r) {
        if (r[2].test(name)) {
          var key = r[0] + ':' + r[1];
          if (out.indexOf(key) < 0) out.push(key);
        }
      });
    }
    return out;
  };

  /* تغطية الأسبوع: كل جزء اتغطى ولا لأ، وبأنهي تمرين */
  window.anatomyCoverage = function (program) {
    var p = program || window.getProgram();
    if (!p || !p.plan) return null;
    var seen = {};
    var unknown = 0;
    p.plan.forEach(function (day) {
      (day.ex || []).forEach(function (it) {
        var ref = it.x;
        if (!window.EXBY[ref] && it.n) ref = it.n;
        var parts = window.partsOfExercise(ref);
        if (!parts.length) unknown++;
        parts.forEach(function (key) { if (!seen[key]) seen[key] = it.x; });
      });
    });
    window.__unknownEx = unknown;
    var out = {};
    Object.keys(window.ANATOMY).forEach(function (m) {
      out[m] = window.ANATOMY[m].map(function (part) {
        var key = m + ':' + part.k;
        return { k: part.k, ar: part.ar, en: part.en, ex: seen[key] || null, state: seen[key] ? 'covered' : 'missing' };
      });
    });
    return out;
  };

  /* الأجزاء اللي لسه مش مغطاة */
  window.missingParts = function (program) {
    var cov = window.anatomyCoverage(program);
    if (!cov) return [];
    var out = [];
    Object.keys(cov).forEach(function (m) {
      cov[m].forEach(function (part) {
        if (!part.ex) out.push({ m: m, part: part.k, ar: part.ar, en: part.en });
      });
    });
    return out;
  };
})();
