/* ===== مولد برامج: تنويع زوايا + أوزان حرة أولًا + تدوير كل ٥ أسابيع ===== */
(function () {
  'use strict';

  /* تصنيف التمرين لزاوية/نمط */
  var TAGS = [
    ['chest', 'incline', /incline/i], ['chest', 'decline', /decline/i],
    ['chest', 'fly', /fly|crossover|pec deck|pullover/i],
    ['chest', 'press', /bench|press|push-?up|dip/i],
    ['shoulders', 'rear', /rear|face pull|reverse pec/i],
    ['shoulders', 'lateral', /lateral|side raise|y raise|lu raise/i],
    ['shoulders', 'front', /front raise|plate front/i],
    ['shoulders', 'press', /press|handstand|pike/i],
    ['back', 'vertical', /pulldown|pull-?up|chin-?up|pullover/i],
    ['back', 'hinge', /deadlift|rack pull|good morning/i],
    ['back', 'row', /row|face pull/i],
    ['biceps', 'hammer', /hammer|reverse curl/i],
    ['biceps', 'incline', /incline|preacher|spider|concentration/i],
    ['biceps', 'curl', /curl/i],
    ['triceps', 'overhead', /overhead|french|skull/i],
    ['triceps', 'pushdown', /pushdown|kickback/i],
    ['triceps', 'close', /close-?grip|dip|bench/i],
    ['quads', 'squat', /squat|hack|leg press|pendulum/i],
    ['quads', 'lunge', /lunge|split squat|step-?up/i],
    ['quads', 'extension', /extension|sissy|wall sit/i],
    ['hams', 'hinge', /deadlift|rdl|good morning/i],
    ['hams', 'curl', /curl|nordic|glute-?ham/i],
    ['glutes', 'thrust', /thrust|bridge|kickback|abduction/i],
    ['glutes', 'hinge', /deadlift|rdl|squat|lunge/i],
    ['calves', 'stand', /standing|calf raise/i],
    ['calves', 'seated', /seated/i],
    ['abs', 'crunch', /crunch|sit-?up|roll/i],
    ['abs', 'raise', /leg raise|knee raise|hanging/i],
    ['abs', 'plank', /plank|hold/i]
  ];
  window.tagsOf = function (ex) {
    if (!ex) return [];
    var s = (ex.en || '') + ' ' + (ex.id || '');
    var out = [];
    TAGS.forEach(function (t) {
      if (t[0] === ex.m && t[2].test(s)) out.push(t[1]);
    });
    if (!out.length) out.push('basic');
    return out;
  };

  var FREE = { barbell: 3, dumbbell: 3, bodyweight: 2, machine: 1, cable: 1, kettlebell: 2, bands: 0, other: 0 };

  function pick(list, block, used, preferFree) {
    var pool = list.filter(function (e) { return !used[e.id]; });
    if (!pool.length) pool = list;
    pool.sort(function (a, b) {
      var fa = preferFree ? (FREE[a.eq] || 0) : 0;
      var fb = preferFree ? (FREE[b.eq] || 0) : 0;
      if (fb !== fa) return fb - fa;
      return a.id < b.id ? -1 : 1;
    });
    return pool[block % pool.length];
  }

  function byMuscleTag(m, tag) {
    return window.EX.filter(function (e) {
      return e.m === m && window.tagsOf(e).indexOf(tag) >= 0;
    });
  }
  function byMuscle(m) {
    return window.EX.filter(function (e) { return e.m === m; });
  }

  /* قوالب الأيام: كل عنصر {m, tag, sets, reps, rir, main} */
  var TEMPLATES = {
    push: [
      { m: 'chest', tag: 'press', sets: 2, reps: '6-8', rir: 2, main: true },
      { m: 'chest', tag: 'fly', sets: 2, reps: '12-15', rir: 1 },
      { m: 'shoulders', tag: 'rear', sets: 2, reps: '15-20', rir: 1 },
      { m: 'chest', tag: 'incline', sets: 2, reps: '8-10', rir: 2, main: true },
      { m: 'shoulders', tag: 'press', sets: 2, reps: '8-10', rir: 2, main: true },
      { m: 'shoulders', tag: 'lateral', sets: 2, reps: '12-15', rir: 1 },
      { m: 'triceps', tag: 'pushdown', sets: 2, reps: '10-12', rir: 1 },
      { m: 'triceps', tag: 'overhead', sets: 2, reps: '10-12', rir: 1 },
      { m: 'abs', tag: 'anti', sets: 2, reps: '30-45ث', rir: 1 }
    ],
    pull: [
      { m: 'back', tag: 'vertical', sets: 2, reps: '8-10', rir: 2, main: true },
      { m: 'back', tag: 'row', sets: 2, reps: '10-12', rir: 2 },
      { m: 'back', tag: 'row', sets: 2, reps: '8-10', rir: 2, main: true },
      { m: 'back', tag: 'hinge', sets: 2, reps: '6-8', rir: 2, main: true },
      { m: 'shoulders', tag: 'rear', sets: 2, reps: '15-20', rir: 1 },
      { m: 'biceps', tag: 'curl', sets: 2, reps: '10-12', rir: 1 },
      { m: 'biceps', tag: 'hammer', sets: 2, reps: '12-15', rir: 1 },
      { m: 'hams', tag: 'curl', sets: 2, reps: '12-15', rir: 1 },
      { m: 'calves', tag: 'seated', sets: 2, reps: '15-20', rir: 1 }
    ],
    legs: [
      { m: 'quads', tag: 'squat', sets: 2, reps: '6-8', rir: 2, main: true },
      { m: 'quads', tag: 'extension', sets: 2, reps: '12-15', rir: 1 },
      { m: 'hams', tag: 'hinge', sets: 2, reps: '8-10', rir: 2, main: true },
      { m: 'quads', tag: 'lunge', sets: 2, reps: '10-12', rir: 2, main: true },
      { m: 'hams', tag: 'curl', sets: 2, reps: '12-15', rir: 1 },
      { m: 'calves', tag: 'stand', sets: 2, reps: '12-15', rir: 1 },
      { m: 'abs', tag: 'crunch', sets: 2, reps: '12-15', rir: 1 }
    ],
    upper: [
      { m: 'chest', tag: 'press', sets: 2, reps: '8-10', rir: 2, main: true },
      { m: 'back', tag: 'row', sets: 2, reps: '8-10', rir: 2, main: true },
      { m: 'shoulders', tag: 'press', sets: 2, reps: '10-12', rir: 2, main: true },
      { m: 'back', tag: 'vertical', sets: 2, reps: '10-12', rir: 2, main: true },
      { m: 'biceps', tag: 'curl', sets: 2, reps: '12-15', rir: 1 },
      { m: 'triceps', tag: 'pushdown', sets: 2, reps: '12-15', rir: 1 }
    ],
    lower: [
      { m: 'quads', tag: 'squat', sets: 2, reps: '8-10', rir: 2, main: true },
      { m: 'hams', tag: 'hinge', sets: 2, reps: '8-10', rir: 2, main: true },
      { m: 'glutes', tag: 'thrust', sets: 2, reps: '10-12', rir: 2, main: true },
      { m: 'quads', tag: 'extension', sets: 2, reps: '12-15', rir: 1 },
      { m: 'calves', tag: 'stand', sets: 2, reps: '12-15', rir: 1 },
      { m: 'abs', tag: 'raise', sets: 2, reps: '12-15', rir: 1 }
    ]
  };

  var SPLITS = {
    2: ['upper', 'lower'],
    3: ['push', 'pull', 'legs'],
    4: ['upper', 'lower', 'upper', 'lower'],
    5: ['push', 'pull', 'legs', 'upper', 'lower'],
    6: ['push', 'pull', 'legs', 'push', 'pull', 'legs']
  };
  var NAMES = {
    push: { ar: 'دفع', en: 'Push' }, pull: { ar: 'سحب', en: 'Pull' }, legs: { ar: 'رجل', en: 'Legs' },
    upper: { ar: 'جسم علوي', en: 'Upper' }, lower: { ar: 'جسم سفلي', en: 'Lower' }
  };

  /* يبني برنامج أسبوعي */
  window.generateProgram = function (opts) {
    opts = opts || {};
    var days = Math.max(2, Math.min(6, opts.days || 4));
    var weak = opts.weak || [];
    var block = opts.block || 0;      // رقم البلوك (كل ٥ أسابيع يتغير)
    var split = SPLITS[days] || SPLITS[4];
    var used = {};
    var plan = [];

    split.forEach(function (type, di) {
      var slots = TEMPLATES[type].map(function (x) { return Object.assign({}, x); });
      // نقط الضعف: تمرين إضافي + سِت زيادة
      weak.forEach(function (w) {
        if (type === 'legs' && (w === 'legs')) return;
        var has = slots.some(function (s) { return s.m === w; });
        if (has) {
          slots.forEach(function (s) { if (s.m === w && s.sets < 3) s.sets += 1; });
        } else if (w === 'back' && (type === 'pull' || type === 'upper')) {
          slots.push({ m: 'back', tag: 'row', sets: 2, reps: '12-15', rir: 1, weak: true });
        } else if (['chest', 'shoulders'].indexOf(w) >= 0 && (type === 'push' || type === 'upper')) {
          slots.push({ m: w, tag: 'basic', sets: 2, reps: '12-15', rir: 1, weak: true });
        } else if (w === 'arms' && (type === 'pull' || type === 'upper')) {
          slots.push({ m: 'biceps', tag: 'curl', sets: 2, reps: '12-15', rir: 1, weak: true });
        } else if (w === 'legs' && (type === 'legs' || type === 'lower')) {
          slots.push({ m: 'quads', tag: 'extension', sets: 2, reps: '12-15', rir: 1, weak: true });
        }
      });

      var ex = [];
      slots.forEach(function (s) {
        var list = s.tag === 'basic' ? byMuscle(s.m) : byMuscleTag(s.m, s.tag);
        if (!list.length) list = byMuscle(s.m);
        if (!list.length) return;
        var chosen = pick(list, block + ex.length, used, !!s.main);
        used[chosen.id] = 1;
        ex.push({ x: chosen.id, s: s.sets, r: s.reps, rir: s.rir, ss: 0, note: s.weak ? 'نقطة ضعف' : '' });
      });
      plan.push({ ar: NAMES[type].ar, en: NAMES[type].en, ex: ex });
    });

    // ضمان تغطية كل جزء تشريحي في الأسبوع
    var prog = { plan: plan };
    var missing = window.missingParts ? window.missingParts(prog) : [];
    var DAY_FOR = {
      chest: ['push', 'upper'], shoulders: ['push', 'upper'], triceps: ['push', 'upper'],
      back: ['pull', 'upper'], biceps: ['pull', 'upper'],
      quads: ['legs', 'lower'], hams: ['legs', 'lower'], glutes: ['legs', 'lower'],
      calves: ['legs', 'lower'], abs: ['legs', 'lower']
    };
    missing.forEach(function (mp, idx) {
      var wants = DAY_FOR[mp.m] || ['upper'];
      var di2 = -1;
      for (var i2 = 0; i2 < split.length && di2 < 0; i2++) {
        if (wants.indexOf(split[i2]) >= 0) di2 = i2;
      }
      if (di2 < 0) di2 = 0;
      var cands = window.partExercises(mp.m, mp.part).filter(function (e) { return !used[e.id]; });
      if (!cands.length) return;
      var chosen2 = pick(cands, block + idx, used, false);
      used[chosen2.id] = 1;
      plan[di2].ex.push({ x: chosen2.id, s: 2, r: '10-12', rir: 1, ss: 0, note: 'تغطية ' + mp.ar });
    });

    return {
      id: 'gen-' + block,
      ar: 'برنامج مقترح',
      en: 'Suggested program',
      days: days,
      block: block,
      plan: plan,
      note: { ar: 'بيتغير كل ٥ أسابيع تلقائيًا — نفس العضلة بزوايا مختلفة.', en: 'Rotates every 5 weeks with different angles.' }
    };
  };

  window.currentBlock = function () {
    var ss = (window.S.sessions || []).slice().sort(function (a, b) { return new Date(a.date) - new Date(b.date); });
    if (!ss.length) return 0;
    return Math.floor((Date.now() - new Date(ss[0].date).getTime()) / (5 * 7 * 864e5));
  };
})();
