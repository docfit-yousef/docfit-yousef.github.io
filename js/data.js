/* ===== تمرين — البيانات الأساسية ===== */
window.EX = (window.EXROWS || []).map(function (r) {
  return {
    id: r[0], en: r[1], ar: r[2], m: r[3], eq: r[4], lvl: r[5],
    cueAr: r[6], cueEn: r[7], misAr: r[8], misEn: r[9]
  };
});
window.EXBY = {};
window.EX.forEach(function (e) { window.EXBY[e.id] = e; });

window.MUSCLES = [
  { k: 'chest', ar: 'صدر', en: 'Chest', em: '🫀' },
  { k: 'back', ar: 'ظهر', en: 'Back', em: '🔙' },
  { k: 'shoulders', ar: 'كتف', en: 'Shoulders', em: '🙆' },
  { k: 'biceps', ar: 'بايسبس', en: 'Biceps', em: '💪' },
  { k: 'triceps', ar: 'ترايسبس', en: 'Triceps', em: '🦾' },
  { k: 'quads', ar: 'فخذ أمامي', en: 'Quads', em: '🦵' },
  { k: 'hams', ar: 'فخذ خلفي', en: 'Hamstrings', em: '🦿' },
  { k: 'glutes', ar: 'مؤخرة', en: 'Glutes', em: '🍑' },
  { k: 'calves', ar: 'سمانة', en: 'Calves', em: '🦶' },
  { k: 'abs', ar: 'بطن', en: 'Core', em: '🧱' },
  { k: 'forearms', ar: 'ساعد', en: 'Forearms', em: '✊' },
  { k: 'full', ar: 'جسم كامل', en: 'Full body', em: '🔥' },
  { k: 'cardio', ar: 'كارديو', en: 'Cardio', em: '🏃' }
];
window.MUSCLE = {};
window.MUSCLES.forEach(function (m) { window.MUSCLE[m.k] = m; });

window.EQUIPS = [
  { k: 'barbell', ar: 'بار', en: 'Barbell', em: '🏋️' },
  { k: 'dumbbell', ar: 'دمبل', en: 'Dumbbell', em: '🏋️' },
  { k: 'machine', ar: 'جهاز', en: 'Machine', em: '⚙️' },
  { k: 'cable', ar: 'كابل', en: 'Cable', em: '🔗' },
  { k: 'bodyweight', ar: 'وزن الجسم', en: 'Bodyweight', em: '🤸' },
  { k: 'kettlebell', ar: 'كيتل بيل', en: 'Kettlebell', em: '🔔' },
  { k: 'bands', ar: 'استك', en: 'Bands', em: '🎗️' },
  { k: 'other', ar: 'أدوات', en: 'Other', em: '🧰' }
];
window.EQUIP = {};
window.EQUIPS.forEach(function (e) { window.EQUIP[e.k] = e; });

/* ===== التسخين ===== */
window.WARMUP = {
  general: [
    { ar: '٥ دقايق مشي سريع أو عجلة، لحد ما تحس جسمك سخن', en: '5 minutes brisk walk or bike until you feel warm' },
    { ar: '١٠ لفات كتف للخلف و١٠ لقدام', en: '10 shoulder circles back, 10 forward' },
    { ar: '١٠ لفات وسط (هولا هوب) لكل ناحية', en: '10 torso twists each side' },
    { ar: '١٠ قرفصاء بوزن الجسم', en: '10 bodyweight squats' },
    { ar: '١٠ مرات رفع ركبة لكل رجل', en: '10 knee raises each leg' },
    { ar: '١٠ فتح صدر بالاستك أو الحيطة', en: '10 chest openers with a band or wall' }
  ],
  byMuscle: {
    chest: [
      { ar: '٢ × ١٠ بوش أب خفيف', en: '2 x 10 easy push-ups' },
      { ar: 'لفات كتف بالاستك ١٥ مرة', en: '15 band pull-aparts' }
    ],
    back: [
      { ar: '١٠ تعليق على البار ١٠ ثواني', en: '10 second bar hang' },
      { ar: '١٥ فتح بالاستك', en: '15 band pull-aparts' }
    ],
    shoulders: [
      { ar: '١٥ رفرفة خفيفة بدمبل صغير', en: '15 light lateral raises' },
      { ar: '١٠ لفات كوع بدراع مفرود', en: '10 arm circles with straight arms' }
    ],
    quads: [
      { ar: '١٥ قرفصاء بوزن الجسم', en: '15 bodyweight squats' },
      { ar: '١٠ لانجز لكل رجل', en: '10 lunges each leg' }
    ],
    hams: [
      { ar: '١٠ جسر مؤخرة', en: '10 glute bridges' },
      { ar: '١٠ رومانيان بوزن خفيف', en: '10 light Romanian deadlifts' }
    ],
    glutes: [
      { ar: '١٥ جسر مؤخرة', en: '15 glute bridges' },
      { ar: '١٠ خطوات قرفصاء سومو', en: '10 sumo squats' }
    ],
    biceps: [{ ar: '١٥ بايسبس بوزن خفيف جدًا', en: '15 very light curls' }],
    triceps: [{ ar: '١٥ تمديد ترايسبس خفيف', en: '15 light triceps extensions' }],
    abs: [{ ar: '١٠ كرانش + ٢٠ ثانية بلانك', en: '10 crunches + 20 second plank' }],
    calves: [{ ar: '٢٠ رفع سمانة بوزن الجسم', en: '20 bodyweight calf raises' }],
    forearms: [{ ar: '١٥ قبضة بالاستك', en: '15 band grip squeezes' }],
    full: [{ ar: '٣ دقايق نطة حبل أو مشي سريع', en: '3 minutes jump rope or fast walk' }],
    cardio: [{ ar: '٣ دقايق مشي هادي', en: '3 minutes easy walk' }]
  }
};

/* ===== الإطالات بعد التمرين ===== */
window.STRETCH = {
  chest: { ar: 'إطالة الصدر على إطار الباب، ٣٠ ثانية لكل ناحية', en: 'Doorway chest stretch, 30s each side' },
  back: { ar: 'إطالة اللات على البار، ٣٠ ثانية لكل ناحية', en: 'Lat stretch on the bar, 30s each side' },
  shoulders: { ar: 'إطالة الكتف الخلفي بالدراع على الصدر، ٣٠ ثانية', en: 'Cross-body shoulder stretch, 30s each side' },
  biceps: { ar: 'إطالة البايسبس على الحيطة، ٢٠ ثانية لكل دراع', en: 'Wall biceps stretch, 20s each arm' },
  triceps: { ar: 'إطالة الترايسبس ورا الراس، ٢٠ ثانية لكل دراع', en: 'Overhead triceps stretch, 20s each arm' },
  quads: { ar: 'إطالة الفخذ الأمامي واقف، ٣٠ ثانية لكل رجل', en: 'Standing quad stretch, 30s each leg' },
  hams: { ar: 'إطالة الفخذ الخلفي وأنت قاعد، ٣٠ ثانية لكل رجل', en: 'Seated hamstring stretch, 30s each leg' },
  glutes: { ar: 'إطالة المؤخرة وأنت نايم، ٣٠ ثانية لكل ناحية', en: 'Lying glute stretch, 30s each side' },
  calves: { ar: 'إطالة السمانة على الحيطة، ٣٠ ثانية لكل رجل', en: 'Wall calf stretch, 30s each leg' },
  abs: { ar: 'إطالة البطن (كوبرا) ٢٠ ثانية', en: 'Cobra stretch, 20s' },
  forearms: { ar: 'إطالة الساعد على الحيطة، ٢٠ ثانية لكل دراع', en: 'Wall forearm stretch, 20s each arm' },
  full: { ar: 'تنفس عميق وإطالة عامة ٣ دقايق', en: '3 minutes of deep breathing and light stretching' },
  cardio: { ar: 'مشي هادي ٣ دقايق لحد ما نبضك يهدى', en: '3 minutes easy walking to cool down' }
};

window.CARDIO_IDEAS = [
  { ar: '١٠ دقايق مشي على تريدميل بميل ١٠% في الآخر', en: '10 minutes incline treadmill walk at the end' },
  { ar: '٨ دقايق عجلة ثابتة بشدة متوسطة', en: '8 minutes moderate stationary bike' },
  { ar: '٥ دقايق نطة حبل (٣٠ ثانية شغل / ٣٠ راحة)', en: '5 minutes jump rope (30s on / 30s off)' },
  { ar: '٦ دقايق جهاز تجديف بشدة متوسطة', en: '6 minutes moderate rowing' },
  { ar: '١٢ دقيقة مشي سريع بعد التمرين', en: '12 minutes brisk walking after training' }
];

/* ===== حسابات ===== */
window.oneRM = function (w, r) {
  if (!w || !r) return 0;
  return Math.round(w * (1 + r / 30) * 10) / 10;
};

window.plateMath = function (target, bar, plates) {
  var perSide = (target - bar) / 2;
  if (!(perSide > 0)) return { plates: [], left: 0 };
  var out = [];
  var left = perSide;
  plates.slice().sort(function (a, b) { return b - a; }).forEach(function (p) {
    while (left >= p - 0.001) { out.push(p); left -= p; }
  });
  return { plates: out, left: Math.round(left * 100) / 100 };
};

window.rampSets = function (workWeight, workReps) {
  if (!workWeight || workWeight <= 0) return [];
  var w = workWeight;
  return [
    { pct: 40, reps: Math.max(5, Math.round(workReps + 4)), w: Math.round(w * 0.4 * 2) / 2 },
    { pct: 60, reps: Math.max(3, Math.round(workReps + 2)), w: Math.round(w * 0.6 * 2) / 2 },
    { pct: 80, reps: Math.max(1, Math.round(workReps - 1)), w: Math.round(w * 0.8 * 2) / 2 }
  ];
};
