/* ===== سجّل أكلك: بحث + جرامات/حصص + صورة ===== */
(function () {
  'use strict';
  window.S.foodLog = window.S.foodLog || {};

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  window.logDay = function (key) {
    key = key || todayKey();
    if (!window.S.foodLog[key]) window.S.foodLog[key] = [];
    return window.S.foodLog[key];
  };
  window.logTotals = function (key) {
    var t = { kcal: 0, p: 0, c: 0, f: 0 };
    window.logDay(key).forEach(function (e) {
      t.kcal += e.kcal; t.p += e.p; t.c += e.c; t.f += e.f;
    });
    return { kcal: Math.round(t.kcal), p: Math.round(t.p), c: Math.round(t.c), f: Math.round(t.f) };
  };
  function saveLog() {
    window.save();
    if (window.touch) window.touch('foodlog', todayKey());
  }
  function recalc(e) {
    var per = e.per; // قيم لكل ١٠٠ جم
    var k = e.g / 100;
    e.p = Math.round(per.p * k * 10) / 10;
    e.c = Math.round(per.c * k * 10) / 10;
    e.f = Math.round(per.f * k * 10) / 10;
    e.kcal = Math.round(e.p * 4 + e.c * 4 + e.f * 9);
    return e;
  }
  window.logAdd = function (k, grams, custom) {
    var list = window.logDay();
    var e;
    if (custom) {
      e = { id: 'e' + Date.now(), nameAr: custom.ar, nameEn: custom.en || custom.ar, g: grams, per: { p: custom.p, c: custom.c, f: custom.f } };
    } else {
      var f = window.FOODDBIDX[k];
      if (!f) return;
      e = { id: 'e' + Date.now(), k: k, nameAr: f.ar, nameEn: f.en, g: grams, per: { p: f.p, c: f.c, f: f.f } };
    }
    list.push(recalc(e));
    saveLog();
    return e;
  };
  /* تحديث قيم السجل لما قاعدة الأكل تتصلح (نفس المكوّن بجرامه) */
  window.refreshLogValues = function () {
    if (!window.FOODDB_VER || window.S.foodVer === window.FOODDB_VER) return;
    var changed = 0;
    Object.keys(window.S.foodLog || {}).forEach(function (day) {
      (window.S.foodLog[day] || []).forEach(function (e) {
        if (!e.k || !window.FOODDBIDX[e.k]) return;
        var f = window.FOODDBIDX[e.k];
        if (f.p !== e.per.p || f.c !== e.per.c || f.f !== e.per.f) {
          e.per = { p: f.p, c: f.c, f: f.f };
          recalc(e);
          changed++;
        }
      });
    });
    window.S.foodVer = window.FOODDB_VER;
    if (changed) { window.save(); if (window.touch) window.touch('foodlog', todayKey()); }
  };

  /* تصحيح مرة واحدة: حمام كان متسجل بوزن الفردة بالعضم → يتحول للحمام الصافي ١٧٠ جم */
  window.migrateHamam = function () {
    if (window.S.hamamFix === 'v1') return;
    var changed = 0;
    Object.keys(window.S.foodLog || {}).forEach(function (day) {
      (window.S.foodLog[day] || []).forEach(function (e) {
        if (e.k !== 'hamam' || !(e.g >= 190)) return;
        e.g = 170;
        e.per = { p: 23.9, c: 0, f: 13 };
        e.nameAr = 'فردة حمام كبيرة (١٧٠ جم لحمة)';
        e.nameEn = 'Large pigeon - edible meat';
        recalc(e);
        changed++;
      });
    });
    window.S.hamamFix = 'v1';
    if (changed) { window.save(); if (window.touch) window.touch('foodlog', todayKey()); }
  };

  window.logSetGrams = function (id, grams) {
    var e = window.logDay().filter(function (x) { return x.id === id; })[0];
    if (!e || !(grams > 0)) return;
    e.g = grams;
    recalc(e);
    saveLog();
  };
  window.logDel = function (id) {
    var key = todayKey();
    window.S.foodLog[key] = window.logDay(key).filter(function (x) { return x.id !== id; });
    saveLog();
  };

  /* ---------- شاشة السجل ---------- */
  window.renderFoodLog = function (t) {
    var tot = window.logTotals();
    var left = t.kcal - tot.kcal;
    var h = '<div class="sec-title"><h2>' + window.L('سجّل أكلك', 'Log your food') + '</h2>' +
      '<div class="row" style="gap:6px">' +
      '<button class="chip acc" data-act="openFoodSearch">+ ' + window.L('أضف أكل', 'Add food') + '</button>' +
      '<button class="chip" data-act="photoSheet">📷 ' + window.L('صوّر', 'Photo') + '</button></div></div>' +
      '<input id="photoFile" type="file" accept="image/*" capture="environment" style="display:none" onchange="photoOnFile(this)">';

    h += '<div class="card tight" style="margin-bottom:10px">' +
      '<div class="row between"><b>' + window.L('مجموع النهاردة', "Today's total") + '</b>' +
      '<span class="tag ' + (left >= 0 ? 'acc' : '') + '" style="' + (left < 0 ? 'color:var(--red);background:rgba(255,107,107,.12)' : '') + '">' +
      window.fmt(tot.kcal) + ' / ' + window.fmt(t.kcal) + ' ' + window.L('كالوري', 'kcal') + '</span></div>' +
      '<div class="grid3" style="margin-top:12px">' +
      '<div><b>' + tot.p + '</b><span class="tiny dim2">' + window.L('بروتين', 'P') + '</span></div>' +
      '<div><b>' + tot.c + '</b><span class="tiny dim2">' + window.L('كارب', 'C') + '</span></div>' +
      '<div><b>' + tot.f + '</b><span class="tiny dim2">' + window.L('دهون', 'F') + '</span></div></div>' +
      '<div class="tiny" style="margin-top:10px;color:' + (left >= 0 ? 'var(--acc)' : 'var(--red)') + '">' +
      (left >= 0 ? window.L('فاضل لك ', 'Left: ') + window.fmt(left) + window.L(' كالوري', ' kcal')
                 : window.L('زودت ', 'Over by ') + window.fmt(-left) + window.L(' كالوري', ' kcal')) + '</div></div>';

    var list = window.logDay();
    if (!list.length) {
      h += '<div class="card tight"><div class="empty">' + window.L('لسه مسجلتش أكل النهاردة. اضغط «أضف أكل».', 'Nothing logged today. Tap “Add food”.') + '</div></div>';
    } else {
      h += '<div class="card tight">' + list.map(function (e) {
        return '<div class="exrow">' +
          '<div style="flex:1"><div class="exname">' + (window.S.lang === 'en' ? e.nameEn : e.nameAr) + '</div>' +
          '<div class="exmeta">' + window.fmt(e.kcal) + ' ' + window.L('كالوري', 'kcal') + ' · ' + e.p + 'P ' + e.c + 'C ' + e.f + 'F</div></div>' +
          '<input type="number" inputmode="numeric" value="' + e.g + '" style="width:78px;text-align:center;padding:9px 6px;font-weight:800" data-logid="' + e.id + '">' +
          '<span class="tiny dim2">' + window.L('جم', 'g') + '</span>' +
          '<button class="iconbtn ghost" data-act="logDel" data-v="' + e.id + '" style="width:34px;height:34px">✕</button>' +
          '</div>';
      }).join('') + '</div>';
    }
    return h;
  };

  /* ---------- شيت البحث ---------- */
  window.openFoodSearch = function (q) {
    q = q || '';
    var res = window.foodSearch(q);
    var body = '<div class="row between"><h3>' + window.L('أضف أكل', 'Add food') + '</h3>' +
      '<button class="iconbtn ghost" data-act="closeSheet">✕</button></div>' +
      '<div class="search" style="margin-top:10px"><span class="ic">⌕</span>' +
      '<input id="foodQ" placeholder="' + window.L('دوّر على أكل…', 'Search food…') + '" value="' + q.replace(/"/g, '&quot;') + '"></div>' +
      '<div style="max-height:52vh;overflow:auto">' + (res.length ? res.map(function (f) {
        return '<div class="exrow" data-act="foodPick" data-v="' + f.k + '">' +
          '<div class="thumb" style="width:38px;height:38px;border-radius:12px;font-size:12px">' + f.porG + '</div>' +
          '<div style="flex:1"><div class="exname">' + (window.S.lang === 'en' ? f.en : f.ar) + '</div>' +
          '<div class="exmeta">' + Math.round(f.p * 4 + f.c * 4 + f.f * 9) + ' ' + window.L('كالوري', 'kcal') + ' / ١٠٠ جم</div></div>' +
          '<span class="tag">' + f.por + '</span></div>';
      }).join('') : '<div class="empty">' + window.L('مفيش نتايج لـ «' + q + '»', 'No results for «' + q + '»') +
        '<div class="tiny dim2" style="margin-top:8px">' + window.L('جرّب كلمة أقصر، أو اكتب الأكل بنفسك من الزرار تحت.', 'Try a shorter word, or add it manually below.') + '</div></div>') + '</div>' +
      '<button class="btn big ghost" style="margin-top:12px" data-act="foodCustom">' + window.L('مش موجود؟ اكتبه بنفسك', 'Not there? Add it manually') + '</button>';
    window.sheet(body);
    var inp = document.getElementById('foodQ');
    if (inp) {
      inp.addEventListener('input', function () {
        var v = this.value;
        clearTimeout(window.__fqT);
        window.__fqT = setTimeout(function () { window.openFoodSearch(v); }, 220);
      });
      if (!q) inp.focus();
    }
  };

  window.foodQtySheet = function (k) {
    var f = window.FOODDBIDX[k];
    if (!f) return;
    var per = { p: f.p, c: f.c, f: f.f };
    var kcal100 = Math.round(per.p * 4 + per.c * 4 + per.f * 9);
    window.sheet('<div class="row between"><h3>' + (window.S.lang === 'en' ? f.en : f.ar) + '</h3>' +
      '<button class="iconbtn ghost" data-act="closeSheet">✕</button></div>' +
      '<div class="tiny muted" style="margin-top:6px">' + kcal100 + ' ' + window.L('كالوري لكل ١٠٠ جم', 'kcal per 100 g') + '</div>' +
      '<div class="pill-row" style="margin-top:12px">' +
      [0.5, 1, 1.5, 2].map(function (m) {
        var g = Math.round(f.porG * m);
        return '<button class="chip" data-act="foodAdd" data-v="' + k + '" data-g="' + g + '">' + (m === 1 ? f.por : m + '× ' + f.por) + ' (' + g + ')</button>';
      }).join('') + '</div>' +
      '<div class="row" style="margin-top:14px"><input id="foodG" type="number" inputmode="numeric" value="' + f.porG + '" style="text-align:center;font-weight:800;font-size:18px"><span class="tiny dim2">' + window.L('جم', 'g') + '</span></div>' +
      '<button class="btn primary big" style="margin-top:12px" data-act="foodAdd" data-v="' + k + '">' + window.L('أضف لليوم', 'Add to today') + '</button>');
  };

  window.foodCustomSheet = function () {
    window.sheet('<div class="row between"><h3>' + window.L('أكل مش موجود', 'Custom food') + '</h3>' +
      '<button class="iconbtn ghost" data-act="closeSheet">✕</button></div>' +
      '<input id="cuName" placeholder="' + window.L('اسم الأكل', 'Food name') + '" style="margin-top:10px">' +
      '<div class="row" style="margin-top:10px"><input id="cuKcal" type="number" inputmode="numeric" placeholder="' + window.L('كالوري / ١٠٠ جم', 'kcal per 100 g') + '"></div>' +
      '<div class="row" style="margin-top:10px"><input id="cuP" type="number" inputmode="numeric" placeholder="' + window.L('بروتين / ١٠٠ جم', 'Protein per 100 g') + '"></div>' +
      '<input id="cuG" type="number" inputmode="numeric" value="100" style="margin-top:10px" placeholder="' + window.L('الكمية بالجرام', 'Grams') + '">' +
      '<button class="btn primary big" style="margin-top:12px" data-act="foodAddCustom">' + window.L('أضف لليوم', 'Add to today') + '</button>' +
      '<div class="tiny dim2" style="margin-top:10px">' + window.L('لو مكتوب الكالوري والبروتين بس، بنقسّم الباقي بين الكارب والدهون بالتساوي.', 'If you enter kcal and protein only, the rest is split between carbs and fat.') + '</div>');
  };
})();
