/* ===== رسومات التمارين: شكل جسم بيوضّح العضلة المستهدفة + اتجاه الحركة + الأدوات ===== */
(function () {
  'use strict';

  /* مناطق الجسم على الرسم (إحداثيات في مربع 100×160) */
  var ZONES = {
    chest:    { front: 'M34,44 q16,-7 32,0 q2,12 -2,20 q-14,7 -28,0 q-4,-8 -2,-20 z' },
    back:     { back:  'M32,42 q18,-8 36,0 q3,26 -3,44 q-15,6 -30,0 q-6,-18 -3,-44 z' },
    shoulders:{ front: 'M24,42 q8,-6 12,0 q-1,10 -6,12 q-6,-2 -6,-12 z M64,42 q8,-6 12,0 q0,10 -6,12 q-5,-2 -6,-12 z' },
    biceps:   { front: 'M22,56 q7,-3 9,4 q1,10 -3,14 q-6,-2 -7,-10 z M69,56 q7,-3 9,4 q1,10 -3,14 q-6,-2 -7,-10 z' },
    triceps:  { back:  'M22,56 q7,-3 9,4 q1,10 -3,14 q-6,-2 -7,-10 z M69,56 q7,-3 9,4 q1,10 -3,14 q-6,-2 -7,-10 z' },
    forearms: { front: 'M19,74 q6,-2 8,4 q0,10 -3,14 q-6,-2 -6,-9 z M73,74 q6,-2 8,4 q0,10 -3,14 q-6,-2 -6,-9 z' },
    abs:      { front: 'M38,66 q12,-3 24,0 q2,18 -2,26 q-10,4 -20,0 q-4,-8 -2,-26 z' },
    quads:    { front: 'M36,96 q12,-4 14,4 q2,22 -3,32 q-9,3 -12,-4 q-3,-16 1,-32 z M50,96 q12,-4 14,4 q2,22 -3,32 q-9,3 -12,-4 q-3,-16 1,-32 z' },
    hams:     { back:  'M36,96 q12,-4 14,4 q2,22 -3,32 q-9,3 -12,-4 q-3,-16 1,-32 z M50,96 q12,-4 14,4 q2,22 -3,32 q-9,3 -12,-4 q-3,-16 1,-32 z' },
    glutes:   { back:  'M36,86 q14,-4 28,0 q3,12 -4,14 q-10,3 -20,0 q-7,-3 -4,-14 z' },
    calves:   { back:  'M37,132 q10,-2 11,4 q1,12 -2,18 q-8,2 -10,-4 q-2,-10 1,-18 z M52,132 q10,-2 11,4 q1,12 -2,18 q-8,2 -10,-4 q-2,-10 1,-18 z' },
    full:     { front: 'M32,42 q18,-8 36,0 q4,30 0,46 q-18,8 -36,0 q-4,-16 0,-46 z M34,96 q12,-4 13,4 q2,22 -2,32 q-8,3 -11,-4 q-3,-16 0,-32 z M53,96 q12,-4 13,4 q2,22 -2,32 q-8,3 -11,-4 q-3,-16 0,-32 z' },
    cardio:   { front: 'M40,40 q10,-6 20,0 q2,20 0,34 q-10,5 -20,0 q-2,-14 0,-34 z M34,96 q12,-4 13,4 q2,22 -2,32 q-8,3 -11,-4 q-3,-16 0,-32 z M53,96 q12,-4 13,4 q2,22 -2,32 q-8,3 -11,-4 q-3,-16 0,-32 z' }
  };

  var VIEWS = { back: ['back', 'glutes', 'hams', 'triceps', 'calves'], front: ['chest', 'shoulders', 'biceps', 'forearms', 'abs', 'quads'] };

  /* اتجاه الحركة من اسم التمرين */
  var PATTERNS = [
    [/press|push|dip|extension/i, 'push'],
    [/pull|row|pulldown|curl|face pull|shrug/i, 'pull'],
    [/squat|lunge|leg press|step/i, 'squat'],
    [/deadlift|rdl|hinge|good morning|hyperextension/i, 'hinge'],
    [/raise|fly|flye|lateral|front raise/i, 'raise'],
    [/crunch|sit-?up|plank|leg raise|hollow|ab wheel|russian/i, 'core'],
    [/run|bike|row(ing)? machine|jump|rope|treadmill|elliptical|burpee|mountain/i, 'cardio']
  ];

  function patternOf(ex) {
    var n = (ex && ex.en) || '';
    for (var i = 0; i < PATTERNS.length; i++) {
      if (PATTERNS[i][0].test(n)) return PATTERNS[i][1];
    }
    return 'hold';
  }

  /* سهم الحركة */
  function arrow(p) {
    var base = '<defs><marker id="ah" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">' +
      '<path d="M0,0 L6,3 L0,6 z" fill="currentColor"/></marker></defs>';
    var paths = {
      push:    'M20,80 q-6,-16 6,-26',
      pull:    'M80,80 q6,-16 -6,-26',
      squat:   'M50,120 v-22 m0,0 l-7,7 m7,-7 l7,7',
      hinge:   'M62,72 q16,6 6,20',
      raise:   'M22,96 q-4,-18 8,-26',
      core:    'M50,104 q0,-10 0,-18 m0,0 l-7,6 m7,-6 l7,6',
      cardio:  'M30,70 q20,-12 40,0 m-8,-4 l8,4 l-6,6',
      hold:    'M50,60 v16 m0,0 l-6,-6 m6,6 l6,-6'
    };
    return base + '<path d="' + (paths[p] || paths.hold) + '" fill="none" stroke="currentColor" stroke-width="2.6" ' +
      'stroke-linecap="round" marker-end="url(#ah)" opacity=".85"/>';
  }

  /* أيقونة الأداة */
  function equip(eq) {
    switch (eq) {
      case 'barbell': return '<g stroke="currentColor" stroke-width="2.4" fill="none"><path d="M14,150 h72"/><path d="M22,144 v12"/><path d="M30,146 v8"/><path d="M70,146 v8"/><path d="M78,144 v12"/></g>';
      case 'dumbbell': return '<g stroke="currentColor" stroke-width="2.4" fill="none"><path d="M34,150 h32"/><path d="M30,144 v12"/><path d="M38,146 v8"/><path d="M62,146 v8"/><path d="M70,144 v12"/></g>';
      case 'machine': return '<g stroke="currentColor" stroke-width="2.2" fill="none"><rect x="30" y="140" width="40" height="14" rx="3"/><path d="M40,140 v-10 h20 v10"/></g>';
      case 'cable': return '<g stroke="currentColor" stroke-width="2.2" fill="none"><circle cx="34" cy="146" r="5"/><path d="M39,146 h22"/><circle cx="66" cy="146" r="3"/></g>';
      case 'bodyweight': return '<g stroke="currentColor" stroke-width="2.2" fill="none"><circle cx="50" cy="145" r="6"/><path d="M50,151 v4"/></g>';
      case 'kettlebell': return '<g stroke="currentColor" stroke-width="2.2" fill="none"><path d="M44,150 q6,-12 12,0 z"/><path d="M46,141 q4,-6 8,0"/></g>';
      case 'bands': return '<g stroke="currentColor" stroke-width="2.2" fill="none"><path d="M32,150 q18,-12 36,0"/><path d="M32,150 q18,6 36,0" opacity=".6"/></g>';
      default: return '<g stroke="currentColor" stroke-width="2.2" fill="none"><circle cx="50" cy="147" r="5"/></g>';
    }
  }

  /* الرسم الكامل */
  window.exFigure = function (ex, size) {
    if (!ex) return '';
    var muscle = ex.m || ex.muscle || 'full';
    var side = VIEWS.back.indexOf(muscle) >= 0 ? 'back' : 'front';
    var zone = ZONES[muscle] || ZONES.full;
    var shape = zone[side] || zone.front || zone.back;
    var p = patternOf(ex);
    var s = size || 96;
    var tone = '#c3c8d2';
    var svg =
      '<svg viewBox="0 0 100 160" width="' + s + '" height="' + Math.round(s * 1.6) + '" class="fig" aria-hidden="true">' +
      '<g fill="none" stroke="' + tone + '" stroke-width="2.6" stroke-linecap="round" opacity=".8">' +
      '<circle cx="50" cy="24" r="11"/>' +
      '<path d="M50,35 v45"/>' +
      '<path d="M50,46 l-22,14 M50,46 l22,14"/>' +
      '<path d="M28,60 l-6,26 M72,60 l6,26"/>' +
      '<path d="M50,80 l-14,34 M50,80 l14,34"/>' +
      '<path d="M36,114 l-2,30 M64,114 l2,30"/>' +
      '</g>' +
      '<path d="' + shape + '" fill="rgba(214,255,63,.55)" stroke="#d6ff3f" stroke-width="2.2"/>' +
      '<g style="color:#d6ff3f">' + arrow(p) + '</g>' +
      '<g style="color:#9aa0ab">' + equip(ex.eq || ex.e) + '</g>' +
      '</svg>';
    return svg;
  };

  /* صورة حقيقية لو موجودة (public domain من free-exercise-db)، وإلا الرسمة */
  window.exPhoto = function (ex) {
    if (!ex || !window.EX_PHOTOS || !window.EX_PHOTOS[ex.id]) return '';
    return 'img/ex/' + ex.id + '.jpg';
  };

  window.exVisual = function (ex, size, cls) {
    var src = window.exPhoto(ex);
    if (src) {
      return '<img class="exphoto ' + (cls || '') + '" src="' + src + '" alt="" loading="lazy" width="' + size + '" height="' + size + '" ' +
        'onerror="this.style.display=\'none\';this.nextElementSibling&&(this.nextElementSibling.style.display=\'\')">' +
        '<span style="display:none">' + window.exFigure(ex, size) + '</span>';
    }
    return window.exFigure(ex, size);
  };

  window.exFigurePattern = patternOf;
})();
