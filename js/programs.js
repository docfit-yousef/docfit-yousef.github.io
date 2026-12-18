/* ===== ١٣ برنامج جاهز ===== */
window.PROGRAMS = [
{
  id: 'full3', ar: 'جسم كامل ٣ أيام', en: 'Full Body 3x', level: 1, days: 3, goal: 'muscle', equip: 'gym',
  descAr: 'أحسن بداية لو لسه بتبدأ أو راجع بعد غياب. كل يوم بيشتغل على الجسم كله بـ٣ تمارين أساسية.',
  descEn: 'The best start if you are new or coming back. Every session hits the whole body with three main lifts.',
  plan: [
    { ar: 'اليوم أ', en: 'Day A', ex: [
      { x: 'back-squat', s: 3, r: '8-10' }, { x: 'bench-press', s: 3, r: '8-10' },
      { x: 'barbell-row', s: 3, r: '8-10' }, { x: 'lateral-raise-db', s: 3, r: '12-15' },
      { x: 'plank', s: 3, r: '30-45ث' }] },
    { ar: 'اليوم ب', en: 'Day B', ex: [
      { x: 'romanian-deadlift', s: 3, r: '8-10' }, { x: 'ohp', s: 3, r: '8-10' },
      { x: 'lat-pulldown', s: 3, r: '10-12' }, { x: 'leg-press', s: 3, r: '12-15' },
      { x: 'db-curl', s: 2, r: '12-15' }] },
    { ar: 'اليوم ج', en: 'Day C', ex: [
      { x: 'goblet-squat', s: 3, r: '10-12' }, { x: 'incline-db', s: 3, r: '8-12' },
      { x: 'seated-cable-row', s: 3, r: '10-12' }, { x: 'romanian-deadlift', s: 2, r: '10-12' },
      { x: 'hanging-knee-raise', s: 3, r: '10-15' }] }
  ]
},
{
  id: 'upper-lower4', ar: 'علوي / سفلي ٤ أيام', en: 'Upper Lower 4x', level: 2, days: 4, goal: 'muscle', equip: 'gym',
  descAr: 'تقسيمة كلاسيكية بتدي كل مجموعة عضلية يومين في الأسبوع، من غير ما تقعد في الجيم ساعات.',
  descEn: 'A classic split giving every muscle group two sessions a week without long gym days.',
  plan: [
    { ar: 'علوي أ', en: 'Upper A', ex: [
      { x: 'bench-press', s: 4, r: '6-8' }, { x: 'barbell-row', s: 4, r: '6-8' },
      { x: 'db-shoulder-press', s: 3, r: '8-10' }, { x: 'lat-pulldown', s: 3, r: '10-12' },
      { x: 'ez-curl', s: 3, r: '10-12' }, { x: 'rope-pushdown', s: 3, r: '12-15' }] },
    { ar: 'سفلي أ', en: 'Lower A', ex: [
      { x: 'back-squat', s: 4, r: '6-8' }, { x: 'romanian-deadlift', s: 3, r: '8-10' },
      { x: 'leg-press', s: 3, r: '10-12' }, { x: 'leg-curl-seated', s: 3, r: '12-15' },
      { x: 'standing-calf-raise', s: 4, r: '12-15' }, { x: 'cable-crunch', s: 3, r: '12-15' }] },
    { ar: 'علوي ب', en: 'Upper B', ex: [
      { x: 'incline-bench', s: 4, r: '8-10' }, { x: 'chest-supported-row', s: 4, r: '8-12' },
      { x: 'lateral-raise-db', s: 4, r: '12-15' }, { x: 'close-grip-pulldown', s: 3, r: '10-12' },
      { x: 'hammer-curl', s: 3, r: '10-12' }, { x: 'overhead-triceps-ext', s: 3, r: '12-15' }] },
    { ar: 'سفلي ب', en: 'Lower B', ex: [
      { x: 'front-squat', s: 4, r: '6-8' }, { x: 'hip-thrust', s: 3, r: '8-10' },
      { x: 'bulgarian-split', s: 3, r: '10-12' }, { x: 'leg-curl-lying', s: 3, r: '12-15' },
      { x: 'seated-calf-raise', s: 4, r: '15-20' }, { x: 'hanging-leg-raise', s: 3, r: '10-12' }] }
  ]
},
{
  id: 'ppl3', ar: 'دفع / سحب / أرجل ٣ أيام', en: 'Push Pull Legs 3x', level: 2, days: 3, goal: 'muscle', equip: 'gym',
  descAr: 'تلات أيام بس، كل يوم مجموعة حركات متقاربة، وبتدي نتيجة كويسة لو بتحب تقسم بشكل واضح.',
  descEn: 'Three days only, each one a clear movement pattern. Good progress with an obvious structure.',
  plan: [
    { ar: 'دفع', en: 'Push', ex: [
      { x: 'bench-press', s: 4, r: '6-8' }, { x: 'incline-db', s: 3, r: '8-12' },
      { x: 'seated-bb-press', s: 3, r: '8-10' }, { x: 'lateral-raise-cable', s: 3, r: '12-15' },
      { x: 'rope-pushdown', s: 3, r: '12-15' }, { x: 'overhead-rope-ext', s: 2, r: '12-15' }] },
    { ar: 'سحب', en: 'Pull', ex: [
      { x: 'pullup', s: 4, r: '6-10' }, { x: 'barbell-row', s: 4, r: '6-8' },
      { x: 'seated-cable-row', s: 3, r: '10-12' }, { x: 'face-pull', s: 3, r: '15-20' },
      { x: 'bb-curl', s: 3, r: '8-12' }, { x: 'shrug-db', s: 2, r: '12-15' }] },
    { ar: 'أرجل', en: 'Legs', ex: [
      { x: 'back-squat', s: 4, r: '6-8' }, { x: 'romanian-deadlift', s: 3, r: '8-10' },
      { x: 'leg-press', s: 3, r: '10-12' }, { x: 'leg-curl-seated', s: 3, r: '12-15' },
      { x: 'standing-calf-raise', s: 4, r: '12-15' }, { x: 'cable-crunch', s: 3, r: '12-15' }] }
  ]
},
{
  id: 'ppl6', ar: 'دفع / سحب / أرجل ×٢ (٦ أيام)', en: 'PPL 6 days', level: 3, days: 6, goal: 'muscle', equip: 'gym',
  descAr: 'لما يكون عندك وقت وطاقة، كل مجموعة عضلية مرتين في الأسبوع بحجم تدريب عالي.',
  descEn: 'For when you have the time and energy: every muscle twice a week with high volume.',
  plan: [
    { ar: 'دفع أ (قوة)', en: 'Push A (power)', ex: [
      { x: 'bench-press', s: 4, r: '5-6' }, { x: 'ohp', s: 3, r: '6-8' },
      { x: 'incline-db', s: 3, r: '8-10' }, { x: 'lateral-raise-db', s: 4, r: '12-15' },
      { x: 'skull-crusher', s: 3, r: '10-12' }] },
    { ar: 'سحب أ (قوة)', en: 'Pull A (power)', ex: [
      { x: 'deadlift', s: 3, r: '4-6' }, { x: 'pullup', s: 4, r: '6-8' },
      { x: 'barbell-row', s: 3, r: '6-8' }, { x: 'face-pull', s: 3, r: '15-20' },
      { x: 'hammer-curl', s: 3, r: '10-12' }] },
    { ar: 'أرجل أ (قوة)', en: 'Legs A (power)', ex: [
      { x: 'back-squat', s: 4, r: '5-6' }, { x: 'romanian-deadlift', s: 3, r: '6-8' },
      { x: 'leg-press', s: 3, r: '10-12' }, { x: 'standing-calf-raise', s: 4, r: '12-15' }] },
    { ar: 'دفع ب (حجم)', en: 'Push B (volume)', ex: [
      { x: 'incline-bench', s: 4, r: '8-10' }, { x: 'machine-shoulder-press', s: 3, r: '10-12' },
      { x: 'cable-fly', s: 3, r: '12-15' }, { x: 'lateral-raise-cable', s: 4, r: '15-20' },
      { x: 'rope-pushdown', s: 3, r: '12-15' }, { x: 'dips-triceps', s: 2, r: '8-12' }] },
    { ar: 'سحب ب (حجم)', en: 'Pull B (volume)', ex: [
      { x: 'lat-pulldown', s: 4, r: '10-12' }, { x: 'chest-supported-row', s: 4, r: '10-12' },
      { x: 'straight-arm-pulldown', s: 3, r: '12-15' }, { x: 'reverse-pec-deck', s: 3, r: '15-20' },
      { x: 'incline-db-curl', s: 3, r: '10-12' }] },
    { ar: 'أرجل ب (حجم)', en: 'Legs B (volume)', ex: [
      { x: 'hack-squat', s: 4, r: '8-10' }, { x: 'hip-thrust', s: 3, r: '10-12' },
      { x: 'leg-curl-lying', s: 3, r: '12-15' }, { x: 'leg-extension', s: 3, r: '12-15' },
      { x: 'seated-calf-raise', s: 4, r: '15-20' }, { x: 'hanging-leg-raise', s: 3, r: '10-12' }] }
  ]
},
{
  id: 'bro5', ar: 'برو سبليت ٥ أيام', en: 'Bro Split 5x', level: 2, days: 5, goal: 'muscle', equip: 'gym',
  descAr: 'يوم لكل عضلة. بيخليك تحس إنك شغلت العضلة صح، ومريح لو بتحب تركز على حاجة واحدة.',
  descEn: 'One muscle a day. Great if you like focusing on a single group per session.',
  plan: [
    { ar: 'صدر', en: 'Chest', ex: [
      { x: 'bench-press', s: 4, r: '6-8' }, { x: 'incline-db', s: 4, r: '8-10' },
      { x: 'pec-deck', s: 3, r: '12-15' }, { x: 'high-cable-fly', s: 3, r: '15-20' },
      { x: 'dips-chest', s: 3, r: '8-12' }] },
    { ar: 'ظهر', en: 'Back', ex: [
      { x: 'pullup', s: 4, r: '6-10' }, { x: 'tbar-row', s: 4, r: '8-10' },
      { x: 'seated-cable-row', s: 3, r: '10-12' }, { x: 'straight-arm-pulldown', s: 3, r: '12-15' },
      { x: 'shrug-barbell', s: 3, r: '12-15' }] },
    { ar: 'أرجل', en: 'Legs', ex: [
      { x: 'back-squat', s: 4, r: '6-8' }, { x: 'leg-press', s: 4, r: '10-12' },
      { x: 'romanian-deadlift', s: 3, r: '8-10' }, { x: 'leg-curl-seated', s: 3, r: '12-15' },
      { x: 'standing-calf-raise', s: 5, r: '12-15' }] },
    { ar: 'كتف', en: 'Shoulders', ex: [
      { x: 'ohp', s: 4, r: '6-8' }, { x: 'lateral-raise-db', s: 4, r: '12-15' },
      { x: 'rear-delt-fly-db', s: 4, r: '15-20' }, { x: 'front-raise', s: 3, r: '12-15' },
      { x: 'shrug-db', s: 3, r: '15-20' }] },
    { ar: 'دراعات', en: 'Arms', ex: [
      { x: 'bb-curl', s: 4, r: '8-10' }, { x: 'close-grip-bench', s: 4, r: '8-10' },
      { x: 'hammer-curl', s: 3, r: '10-12' }, { x: 'rope-pushdown', s: 3, r: '12-15' },
      { x: 'preacher-curl', s: 3, r: '12-15' }, { x: 'overhead-triceps-ext', s: 3, r: '12-15' }] }
  ]
},
{
  id: 'strong5x5', ar: 'قوة ٥×٥', en: 'Strength 5x5', level: 1, days: 3, goal: 'strength', equip: 'gym',
  descAr: 'برنامج قوة بسيط: ٥ سيت × ٥ عدات على الحركات الأساسية، وتزوّد الوزن كل مرة تنجح.',
  descEn: 'A simple strength plan: 5 sets of 5 on the main lifts, adding weight each time you complete them.',
  plan: [
    { ar: 'يوم أ', en: 'Day A', ex: [
      { x: 'back-squat', s: 5, r: '5' }, { x: 'bench-press', s: 5, r: '5' },
      { x: 'barbell-row', s: 5, r: '5' }, { x: 'plank', s: 3, r: '45ث' }] },
    { ar: 'يوم ب', en: 'Day B', ex: [
      { x: 'back-squat', s: 5, r: '5' }, { x: 'ohp', s: 5, r: '5' },
      { x: 'deadlift', s: 1, r: '5' }, { x: 'hanging-knee-raise', s: 3, r: '10-15' }] },
    { ar: 'يوم ج', en: 'Day C', ex: [
      { x: 'back-squat', s: 5, r: '5' }, { x: 'bench-press', s: 5, r: '5' },
      { x: 'barbell-row', s: 5, r: '5' }, { x: 'face-pull', s: 3, r: '15-20' }] }
  ]
},
{
  id: 'phul4', ar: 'قوة + تضخيم ٤ أيام', en: 'Power Hypertrophy 4x', level: 3, days: 4, goal: 'muscle', equip: 'gym',
  descAr: 'يومين قوة بأوزان تقيلة ويومين تضخيم بعدات أكتر. بيجمع بين القوة والحجم.',
  descEn: 'Two heavy power days and two higher-rep hypertrophy days. Builds strength and size together.',
  plan: [
    { ar: 'علوي قوة', en: 'Upper Power', ex: [
      { x: 'bench-press', s: 4, r: '3-5' }, { x: 'barbell-row', s: 4, r: '3-5' },
      { x: 'ohp', s: 3, r: '5-8' }, { x: 'pullup', s: 3, r: '6-8' },
      { x: 'bb-curl', s: 2, r: '8-10' }, { x: 'close-grip-bench', s: 2, r: '8-10' }] },
    { ar: 'سفلي قوة', en: 'Lower Power', ex: [
      { x: 'back-squat', s: 4, r: '3-5' }, { x: 'deadlift', s: 3, r: '3-5' },
      { x: 'leg-press', s: 3, r: '8-10' }, { x: 'standing-calf-raise', s: 4, r: '10-12' }] },
    { ar: 'علوي تضخيم', en: 'Upper Hypertrophy', ex: [
      { x: 'incline-bench', s: 4, r: '8-12' }, { x: 'seated-cable-row', s: 4, r: '8-12' },
      { x: 'lateral-raise-db', s: 4, r: '12-15' }, { x: 'lat-pulldown', s: 3, r: '10-12' },
      { x: 'incline-db-curl', s: 3, r: '10-12' }, { x: 'rope-pushdown', s: 3, r: '12-15' }] },
    { ar: 'سفلي تضخيم', en: 'Lower Hypertrophy', ex: [
      { x: 'front-squat', s: 4, r: '8-10' }, { x: 'romanian-deadlift', s: 3, r: '8-12' },
      { x: 'leg-extension', s: 3, r: '12-15' }, { x: 'leg-curl-lying', s: 3, r: '12-15' },
      { x: 'seated-calf-raise', s: 4, r: '15-20' }, { x: 'cable-crunch', s: 3, r: '12-15' }] }
  ]
},
{
  id: 'arnold6', ar: 'تقسيمة أرنولد ٦ أيام', en: 'Arnold Split 6x', level: 3, days: 6, goal: 'muscle', equip: 'gym',
  descAr: 'صدر وضهر مع بعض، كتف ودراعات مع بعض، وأرجل لوحدها. حجم تدريب عالي ومحتاج نوم وأكل كويس.',
  descEn: 'Chest with back, shoulders with arms, legs alone. High volume, needs good sleep and food.',
  plan: [
    { ar: 'صدر وضهر أ', en: 'Chest & Back A', ex: [
      { x: 'bench-press', s: 4, r: '6-8' }, { x: 'pullup', s: 4, r: '6-10' },
      { x: 'incline-db', s: 3, r: '8-12' }, { x: 'barbell-row', s: 3, r: '8-10' },
      { x: 'db-fly', s: 3, r: '12-15' }, { x: 'straight-arm-pulldown', s: 3, r: '12-15' }] },
    { ar: 'كتف ودراعات أ', en: 'Shoulders & Arms A', ex: [
      { x: 'ohp', s: 4, r: '6-8' }, { x: 'lateral-raise-db', s: 4, r: '12-15' },
      { x: 'bb-curl', s: 3, r: '8-10' }, { x: 'skull-crusher', s: 3, r: '10-12' },
      { x: 'reverse-pec-deck', s: 3, r: '15-20' }] },
    { ar: 'أرجل', en: 'Legs', ex: [
      { x: 'back-squat', s: 4, r: '6-8' }, { x: 'leg-press', s: 3, r: '10-12' },
      { x: 'romanian-deadlift', s: 3, r: '8-10' }, { x: 'leg-curl-seated', s: 3, r: '12-15' },
      { x: 'standing-calf-raise', s: 4, r: '12-15' }] },
    { ar: 'صدر وضهر ب', en: 'Chest & Back B', ex: [
      { x: 'incline-bench', s: 4, r: '8-10' }, { x: 'tbar-row', s: 4, r: '8-10' },
      { x: 'cable-fly', s: 3, r: '12-15' }, { x: 'close-grip-pulldown', s: 3, r: '10-12' },
      { x: 'dips-chest', s: 3, r: '8-12' }, { x: 'shrug-barbell', s: 3, r: '12-15' }] },
    { ar: 'كتف ودراعات ب', en: 'Shoulders & Arms B', ex: [
      { x: 'seated-bb-press', s: 4, r: '8-10' }, { x: 'lateral-raise-cable', s: 4, r: '12-15' },
      { x: 'hammer-curl', s: 3, r: '10-12' }, { x: 'rope-pushdown', s: 3, r: '12-15' },
      { x: 'front-raise', s: 3, r: '12-15' }] },
    { ar: 'أرجل ب', en: 'Legs B', ex: [
      { x: 'front-squat', s: 4, r: '8-10' }, { x: 'hip-thrust', s: 3, r: '10-12' },
      { x: 'bulgarian-split', s: 3, r: '10-12' }, { x: 'seated-calf-raise', s: 4, r: '15-20' },
      { x: 'hanging-leg-raise', s: 3, r: '10-12' }] }
  ]
},
{
  id: 'home-db', ar: 'بيت بـدمبل ٣ أيام', en: 'Home Dumbbell 3x', level: 1, days: 3, goal: 'muscle', equip: 'dumbbell',
  descAr: 'دمبلين وبنش (أو كرسي) وبس. مفيش أعذار لو مش ناوي تنزل الجيم.',
  descEn: 'Two dumbbells and a bench (or a chair). No excuses when you cannot get to a gym.',
  plan: [
    { ar: 'يوم أ', en: 'Day A', ex: [
      { x: 'dumbbell-bench', s: 4, r: '8-12' }, { x: 'db-row', s: 4, r: '10-12' },
      { x: 'db-shoulder-press', s: 3, r: '10-12' }, { x: 'db-curl', s: 3, r: '12-15' },
      { x: 'plank', s: 3, r: '30-45ث' }] },
    { ar: 'يوم ب', en: 'Day B', ex: [
      { x: 'goblet-squat', s: 4, r: '10-12' }, { x: 'db-rdl', s: 4, r: '10-12' },
      { x: 'reverse-lunge', s: 3, r: '10-12' }, { x: 'single-leg-calf', s: 3, r: '15-20' },
      { x: 'dead-bug', s: 3, r: '10-12' }] },
    { ar: 'يوم ج', en: 'Day C', ex: [
      { x: 'incline-db', s: 4, r: '8-12' }, { x: 'chest-supported-row', s: 4, r: '10-12' },
      { x: 'lateral-raise-db', s: 3, r: '12-15' }, { x: 'overhead-triceps-ext', s: 3, r: '12-15' },
      { x: 'hammer-curl', s: 3, r: '12-15' }] }
  ]
},
{
  id: 'bodyweight', ar: 'وزن الجسم ٣ أيام', en: 'Bodyweight 3x', level: 1, days: 3, goal: 'muscle', equip: 'bodyweight',
  descAr: 'من غير أي حديد. بيشتغل بالعقل: كل أسبوع تحاول تعمل تكرارات أكتر أو نسخة أصعب من الحركة.',
  descEn: 'No weights at all. Progress by adding reps or moving to a harder variation each week.',
  plan: [
    { ar: 'يوم أ', en: 'Day A', ex: [
      { x: 'pushup', s: 4, r: '10-20' }, { x: 'inverted-row', s: 4, r: '8-12' },
      { x: 'pike-pushup', s: 3, r: '8-12' }, { x: 'diamond-pushup', s: 3, r: '8-12' },
      { x: 'plank', s: 3, r: '45ث' }] },
    { ar: 'يوم ب', en: 'Day B', ex: [
      { x: 'walking-lunge', s: 4, r: '12-20' }, { x: 'glute-bridge', s: 4, r: '15-20' },
      { x: 'single-leg-calf', s: 3, r: '15-20' }, { x: 'wall-sit', s: 3, r: '45ث' },
      { x: 'hollow-hold', s: 3, r: '30ث' }] },
    { ar: 'يوم ج', en: 'Day C', ex: [
      { x: 'pullup', s: 4, r: '4-10' }, { x: 'decline-pushup', s: 4, r: '10-15' },
      { x: 'mountain-climber', s: 3, r: '30ث' }, { x: 'bear-crawl', s: 3, r: '30ث' },
      { x: 'hanging-knee-raise', s: 3, r: '10-15' }] }
  ]
},
{
  id: 'glutes4', ar: 'مؤخرة وأرجل ٤ أيام', en: 'Glutes & Legs 4x', level: 2, days: 4, goal: 'glutes', equip: 'gym',
  descAr: 'تركيز على الجزء السفلي: مؤخرة وفخذ ورا وقدام. مناسب لو ده أهم حاجة عندك.',
  descEn: 'Lower-body focus: glutes, hamstrings and quads. Built for a lower-body priority.',
  plan: [
    { ar: 'مؤخرة أ', en: 'Glutes A', ex: [
      { x: 'hip-thrust', s: 4, r: '8-12' }, { x: 'romanian-deadlift', s: 3, r: '8-10' },
      { x: 'bulgarian-split', s: 3, r: '10-12' }, { x: 'cable-kickback', s: 3, r: '15-20' },
      { x: 'hip-abduction', s: 3, r: '15-20' }] },
    { ar: 'أرجل أ', en: 'Legs A', ex: [
      { x: 'back-squat', s: 4, r: '6-8' }, { x: 'leg-press', s: 4, r: '10-12' },
      { x: 'leg-curl-seated', s: 3, r: '12-15' }, { x: 'standing-calf-raise', s: 4, r: '12-15' }] },
    { ar: 'مؤخرة ب', en: 'Glutes B', ex: [
      { x: 'sumo-squat', s: 4, r: '10-12' }, { x: 'single-leg-rdl', s: 3, r: '10-12' },
      { x: 'cable-pull-through', s: 3, r: '12-15' }, { x: 'hip-thrust-machine', s: 3, r: '12-15' },
      { x: 'frog-pump', s: 3, r: '20' }] },
    { ar: 'أرجل ب', en: 'Legs B', ex: [
      { x: 'hack-squat', s: 4, r: '8-10' }, { x: 'leg-extension', s: 3, r: '12-15' },
      { x: 'leg-curl-lying', s: 3, r: '12-15' }, { x: 'seated-calf-raise', s: 4, r: '15-20' }] }
  ]
},
{
  id: 'cut4', ar: 'تنشيف + كارديو ٤ أيام', en: 'Cut & Cardio 4x', level: 2, days: 4, goal: 'cut', equip: 'gym',
  descAr: 'لما تبقى عايز تنشف وتحافظ على عضلاتك: حديد زي ما هو، وكارديو زيادة في الآخر.',
  descEn: 'For fat loss while keeping muscle: keep lifting as usual and add cardio at the end.',
  plan: [
    { ar: 'علوي أ', en: 'Upper A', ex: [
      { x: 'bench-press', s: 4, r: '6-8' }, { x: 'barbell-row', s: 4, r: '8-10' },
      { x: 'lateral-raise-db', s: 3, r: '12-15' }, { x: 'incline-treadmill-walk', s: 1, r: '15د' }] },
    { ar: 'سفلي أ', en: 'Lower A', ex: [
      { x: 'back-squat', s: 4, r: '6-8' }, { x: 'romanian-deadlift', s: 3, r: '8-10' },
      { x: 'leg-press', s: 3, r: '12-15' }, { x: 'cycling', s: 1, r: '12د' }] },
    { ar: 'علوي ب', en: 'Upper B', ex: [
      { x: 'incline-db', s: 4, r: '8-10' }, { x: 'lat-pulldown', s: 4, r: '10-12' },
      { x: 'face-pull', s: 3, r: '15-20' }, { x: 'rowing-machine', s: 1, r: '10د' }] },
    { ar: 'سفلي ب', en: 'Lower B', ex: [
      { x: 'hip-thrust', s: 4, r: '10-12' }, { x: 'bulgarian-split', s: 3, r: '10-12' },
      { x: 'leg-curl-lying', s: 3, r: '12-15' }, { x: 'jump-rope', s: 1, r: '8د' }] }
  ]
},
{
  id: 'pushpull4', ar: 'دفع / سحب ٤ أيام', en: 'Push Pull 4x', level: 2, days: 4, goal: 'muscle', equip: 'gym',
  descAr: 'بديل للعلوي/السفلي: يومين دفع ويومين سحب، والرجل بتتقسم على الأيام دي.',
  descEn: 'An alternative to upper/lower: two push days, two pull days, with legs spread across them.',
  plan: [
    { ar: 'دفع أ', en: 'Push A', ex: [
      { x: 'bench-press', s: 4, r: '6-8' }, { x: 'seated-bb-press', s: 3, r: '8-10' },
      { x: 'lateral-raise-db', s: 4, r: '12-15' }, { x: 'leg-extension', s: 3, r: '12-15' },
      { x: 'rope-pushdown', s: 3, r: '12-15' }] },
    { ar: 'سحب أ', en: 'Pull A', ex: [
      { x: 'barbell-row', s: 4, r: '6-8' }, { x: 'pullup', s: 4, r: '6-10' },
      { x: 'face-pull', s: 3, r: '15-20' }, { x: 'leg-curl-seated', s: 3, r: '12-15' },
      { x: 'bb-curl', s: 3, r: '10-12' }] },
    { ar: 'دفع ب', en: 'Push B', ex: [
      { x: 'incline-bench', s: 4, r: '8-10' }, { x: 'machine-shoulder-press', s: 3, r: '10-12' },
      { x: 'cable-fly', s: 3, r: '12-15' }, { x: 'leg-press', s: 3, r: '12-15' },
      { x: 'overhead-triceps-ext', s: 3, r: '12-15' }] },
    { ar: 'سحب ب', en: 'Pull B', ex: [
      { x: 'lat-pulldown', s: 4, r: '10-12' }, { x: 'chest-supported-row', s: 4, r: '10-12' },
      { x: 'reverse-pec-deck', s: 3, r: '15-20' }, { x: 'romanian-deadlift', s: 3, r: '8-10' },
      { x: 'hammer-curl', s: 3, r: '12-15' }] }
  ]
}
];
