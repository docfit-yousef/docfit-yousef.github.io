/* ===== تصوير الأكل: صورة → تحليل → قايمة قابلة للتعديل ===== */
(function () {
  'use strict';

  var P = { items: [], busy: false, err: null, img: null };

  window.photoKey = function () { return (window.S.geminiKey || '').trim(); };
  window.photoHasKey = function () { return !!window.photoKey(); };

  /* ---------- إعدادات المفتاح ---------- */
  window.photoKeySheet = function () {
    var has = window.photoHasKey();
    var h = '<div class="row between"><h3>' + window.L('مفتاح Gemini', 'Gemini API key') + '</h3>' +
      '<button class="iconbtn ghost" data-act="closeSheet">✕</button></div>' +
      '<div class="tiny muted" style="margin:4px 0 10px">' +
      window.L('تحليل صورة الأكل بيستخدم Gemini. حط مفتاحك الخاص — بيتخزن على جهازك بس، ومش بيتبعت لأي سيرفر بتاعنا.',
        'Photo analysis uses Gemini. Paste your own key — it stays on this device only, never on our server.') + '</div>' +
      (has ? '<div class="card tight" style="margin-bottom:8px"><b>' + window.L('المفتاح محفوظ ✓', 'Key saved ✓') + '</b></div>' : '') +
      '<input id="gKey" dir="ltr" placeholder="AIza..." value="' + (window.photoKey() ? window.photoKey().slice(0, 6) + '…' : '') + '" style="text-align:center">' +
      '<button class="btn primary big" style="margin-top:10px" data-act="photoKeySave">' + window.L('احفظ المفتاح', 'Save key') + '</button>' +
      (has ? '<button class="btn big ghost" style="margin-top:8px" data-act="photoKeyClear">' + window.L('امسح المفتاح', 'Remove key') + '</button>' : '') +
      '<div class="tiny dim2" style="margin-top:10px">' +
      window.L('تجيب المفتاح من aistudio.google.com ← Get API key (مجاني للاستخدام العادي).', 'Get one at aistudio.google.com → Get API key (free for normal use).') + '</div>';
    window.sheet(h);
    var inp = document.getElementById('gKey');
    if (inp && has) { inp.value = ''; inp.placeholder = window.L('اكتب مفتاح جديد لو عايز تغيّره', 'Type a new key to replace it'); }
  };

  window.photoKeySave = function () {
    var v = ((document.getElementById('gKey') || {}).value || '').trim();
    if (v.length < 20) { window.toast(window.L('المفتاح شكله مش كامل', 'That key looks incomplete'), 'bad'); return; }
    window.S.geminiKey = v;
    window.save();
    window.closeSheet();
    window.toast(window.L('المفتاح اتحفظ على جهازك', 'Key saved on your device'));
  };
  window.photoKeyClear = function () {
    window.S.geminiKey = '';
    window.save();
    window.closeSheet();
    window.toast(window.L('المفتاح اتمسح', 'Key removed'));
  };

  /* ---------- تصغير الصورة قبل الإرسال ---------- */
  function fileToJpeg(file) {
    return new Promise(function (resolve, reject) {
      var fr = new FileReader();
      fr.onload = function () {
        var img = new Image();
        img.onload = function () {
          var max = 1024;
          var w = img.width, h = img.height;
          var sc = Math.min(1, max / Math.max(w, h));
          var c = document.createElement('canvas');
          c.width = Math.round(w * sc); c.height = Math.round(h * sc);
          var ctx = c.getContext('2d');
          ctx.drawImage(img, 0, 0, c.width, c.height);
          var data = c.toDataURL('image/jpeg', 0.82).split(',')[1];
          resolve({ b64: data, preview: c.toDataURL('image/jpeg', 0.6) });
        };
        img.onerror = function () { reject(new Error('img')); };
        img.src = fr.result;
      };
      fr.onerror = function () { reject(new Error('read')); };
      fr.readAsDataURL(file);
    });
  }

  var PROMPT = [
    'أنت خبير تغذية مصرية. حلّل صورة الطبق وارجع JSON فقط.',
    'لكل مكوّن ظاهر: الاسم بالمصري (زي: محشي كرنب، فول مدمس، عيش بلدي، فراخ مشوية، رز أبيض، سلطة خضرا، طعمية، كبدة، حمام، فريك، ورق عنب، مكرونة بشاميل، جبنة قريش).',
    'قدّر الجرامات الواقعية للحصة اللي في الصورة (وزن الأكل نفسه من غير عضم أو أطباق).',
    'لكل مكوّن: grams (رقم), kcal, protein, carbs, fat (كلهم لكل الحصة بالجرامات دي مش لكل ١٠٠ جم).',
    'لو مش متأكد من مكوّن، حطه في items وقيمة confidence أقل من 0.5.',
    'لو مفيش أكل في الصورة ارجع {"items": [], "note": "no_food"}.',
    'الشكل: {"items":[{"name":"","name_en":"","grams":0,"kcal":0,"protein":0,"carbs":0,"fat":0,"confidence":0.0}],"note":""}'
  ].join('\n');

  function callGemini(b64) {
    var key = window.photoKey();
    var url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + encodeURIComponent(key);
    var body = {
      contents: [{ parts: [{ text: PROMPT }, { inline_data: { mime_type: 'image/jpeg', data: b64 } }] }],
      generationConfig: { temperature: 0.2, responseMimeType: 'application/json' }
    };
    return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) {
        return r.text().then(function (t) {
          if (!r.ok) {
            var msg = 'http_' + r.status;
            try { var j = JSON.parse(t); if (j.error && j.error.message) msg = j.error.message; } catch (e) { }
            throw new Error(msg);
          }
          var j2 = JSON.parse(t);
          var txt = (((j2.candidates || [])[0] || {}).content || {}).parts.map(function (p) { return p.text || ''; }).join('');
          txt = String(txt || '').replace(/^```(json)?/i, '').replace(/```$/, '').trim();
          return JSON.parse(txt);
        });
      });
  }

  /* مطابقة اسم الصنف بمكتبة الأكل عندنا */
  function matchFood(name) {
    if (!name) return null;
    var n = window.arNorm(name);
    var best = null;
    Object.keys(window.FOODDBIDX).forEach(function (k) {
      var f = window.FOODDBIDX[k];
      var a = window.arNorm(f.ar), e = String(f.en || '').toLowerCase();
      var score = 0;
      if (a === n || e === n) score = 3;
      else if (a.indexOf(n) === 0 || n.indexOf(a) === 0) score = 2;
      else if (n.indexOf(a) > -1 || a.indexOf(n) > -1) score = 1;
      if (score > (best ? best.score : 0)) best = { k: k, f: f, score: score };
    });
    return best && best.score >= 1 ? best.f : null;
  }

  function normalise(res) {
    var out = [];
    ((res && res.items) || []).forEach(function (it) {
      var g = Math.max(1, Math.round(+it.grams || 0));
      var m = matchFood(it.name);
      var per, kcal, p, c, f, src;
      if (m) {
        per = { p: m.p, c: m.c, f: m.f };
        var k2 = g / 100;
        p = Math.round(per.p * k2 * 10) / 10;
        c = Math.round(per.c * k2 * 10) / 10;
        f = Math.round(per.f * k2 * 10) / 10;
        kcal = Math.round(p * 4 + c * 4 + f * 9);
        src = 'lib';
      } else {
        p = Math.round((+it.protein || 0) * 10) / 10;
        c = Math.round((+it.carbs || 0) * 10) / 10;
        f = Math.round((+it.fat || 0) * 10) / 10;
        kcal = Math.round(+it.kcal || (p * 4 + c * 4 + f * 9));
        src = 'ai';
        per = { p: Math.round(p / g * 1000) / 10, c: Math.round(c / g * 1000) / 10, f: Math.round(f / g * 1000) / 10 };
      }
      out.push({
        name: it.name || (m ? m.ar : '?'), nameEn: it.name_en || (m ? m.en : ''),
        k: m ? m.k : null, g: g, per: per, p: p, c: c, f: f, kcal: kcal,
        src: src, conf: typeof it.confidence === 'number' ? it.confidence : null
      });
    });
    return out;
  }

  /* ---------- الشاشة ---------- */
  window.photoPick = function () {
    if (!window.photoHasKey()) { window.photoKeySheet(); return; }
    var inp = document.getElementById('photoFile');
    if (inp) inp.click();
  };

  window.photoOnFile = function (el) {
    var file = el && el.files && el.files[0];
    if (!file) return;
    P.busy = true; P.err = null; P.items = []; P.img = null;
    paint();
    if (!navigator.onLine) {
      P.busy = false;
      P.err = window.L('مفيش نت — تحليل الصور محتاج إنترنت. باقي التطبيق شغال عادي.',
        'No internet — photo analysis needs a connection. The rest of the app works offline.');
      paint(); return;
    }
    fileToJpeg(file).then(function (res) {
      P.img = res.preview;
      paint();
      return callGemini(res.b64);
    }).then(function (j) {
      P.busy = false;
      P.items = normalise(j);
      if (!P.items.length) {
        P.err = window.L('مشفتش أكل واضح في الصورة. جرّب صورة أقرب ومن غير فلاش.',
          'I could not see clear food in that photo. Try a closer shot without flash.');
      }
      paint();
    }).catch(function (e) {
      P.busy = false;
      var m = String((e && e.message) || '');
      if (/Failed to fetch|NetworkError|network/i.test(m)) P.err = window.L('مش قادر أوصل لجوجل — اتأكد من النت وجرّب تاني.', 'Could not reach Google — check your connection and retry.');
      else if (/API key|400|403|permission|invalid/i.test(m)) P.err = window.L('المفتاح مش شغال أو منتهي. راجع المفتاح في الإعدادات.', 'The API key is not valid. Check it in settings.');
      else if (/quota|429/i.test(m)) P.err = window.L('وصلت لحد الاستخدام المسموح للمفتاح دلوقتي — جرّب بعد شوية.', 'Key quota reached — try again later.');
      else P.err = window.L('حصلت مشكلة في التحليل: ', 'Analysis failed: ') + m.slice(0, 80);
      paint();
    });
    el.value = '';
  };

  window.photoEditGrams = function (i, v) {
    var it = P.items[i];
    if (!it) return;
    var g = +v;
    if (!(g > 0)) return;
    it.g = Math.round(g);
    var k2 = it.g / 100;
    it.p = Math.round(it.per.p * k2 * 10) / 10;
    it.c = Math.round(it.per.c * k2 * 10) / 10;
    it.f = Math.round(it.per.f * k2 * 10) / 10;
    it.kcal = Math.round(it.p * 4 + it.c * 4 + it.f * 9);
    paint();
  };
  window.photoDel = function (i) { P.items.splice(i, 1); paint(); };
  window.photoAddRow = function () { P.items.push({ name: '', nameEn: '', k: null, g: 100, per: { p: 0, c: 0, f: 0 }, p: 0, c: 0, f: 0, kcal: 0, src: 'manual', conf: null }); paint(); };
  window.photoRetry = function () { P.err = null; P.items = []; paint(); };

  window.photoConfirm = function () {
    if (!P.items.length) return;
    P.items.forEach(function (it) {
      window.logAdd(it.k || null, it.g, {
        ar: it.name, en: it.nameEn || it.name,
        p: it.per.p, c: it.per.c, f: it.per.f
      });
    });
    var n = P.items.length;
    P.items = []; P.img = null; P.err = null;
    window.closeSheet();
    window.toast(window.L('اتضاف ' + n + ' مكوّن للسجل ✓', n + ' items added to your log ✓'));
    window.render();
  };

  function paint() {
    var h = '<div class="row between"><h3>' + window.L('صورة الأكل', 'Food photo') + '</h3>' +
      '<button class="iconbtn ghost" data-act="closeSheet">✕</button></div>';

    if (P.busy) {
      h += '<div class="card tight center" style="padding:26px 14px">' +
        '<div class="spinner" style="margin:0 auto 10px"></div>' +
        '<b>' + window.L('بحلّل الصورة…', 'Reading the plate…') + '</b>' +
        '<div class="tiny dim2" style="margin-top:4px">' + window.L('ثواني بس.', 'A few seconds.') + '</div></div>';
      window.sheet(h); return;
    }

    if (P.err) {
      h += '<div class="card tight" style="border-color:#5a2a2a;background:rgba(255,107,107,.08)">' +
        '<b style="color:var(--red)">' + window.L('مش عارف أكمّل', 'Could not finish') + '</b>' +
        '<div class="tiny" style="margin-top:6px">' + P.err + '</div>' +
        '<div class="row" style="gap:8px;margin-top:10px">' +
        '<button class="btn tiny primary" data-act="photoRetry">' + window.L('جرّب تاني', 'Try again') + '</button>' +
        '<button class="btn tiny ghost" data-act="photoKeySheet">' + window.L('الإعدادات', 'Settings') + '</button></div></div>';
      window.sheet(h); return;
    }

    if (!P.items.length) {
      h += '<div class="card tight center" style="padding:20px 14px">' +
        '<div style="font-size:34px">📷</div>' +
        '<div class="tiny dim2" style="margin:8px 0 12px">' + window.L('صوّر الطبق وهيطلعلك المكوّنات والجرامات والسعرات — وتعدّلهم قبل ما يتسجلوا.',
          'Shoot the plate and you get items, grams and calories — edit before anything is saved.') + '</div>' +
        '<button class="btn primary big" data-act="photoPick">' + window.L('افتح الكاميرا', 'Open camera') + '</button>' +
        '<div class="tiny dim2" style="margin-top:8px">' + window.L('أو ', 'or ') +
        '<span data-act="photoPick" style="color:var(--acc);text-decoration:underline">' + window.L('اختار صورة من المعرض', 'pick from gallery') + '</span></div></div>';
      window.sheet(h); return;
    }

    var tot = P.items.reduce(function (a, x) { return { kcal: a.kcal + x.kcal, p: a.p + x.p, c: a.c + x.c, f: a.f + x.f }; }, { kcal: 0, p: 0, c: 0, f: 0 });
    h += (P.img ? '<img src="' + P.img + '" style="width:100%;border-radius:14px;margin-bottom:10px">' : '');
    h += '<div class="tiny dim2" style="margin-bottom:8px">' + window.L('راجع الجرامات — أي حاجة مش متأكد منها معلّمة. مفيش حاجة اتسجلت لسه.',
      'Check the grams — anything uncertain is marked. Nothing is saved yet.') + '</div>';
    h += '<div class="card tight" style="padding:8px 10px">' + P.items.map(function (it, i) {
      var warn = (it.src === 'ai') ? ' <span class="tiny" style="color:var(--gold)">' + window.L('تقدير', 'estimate') + '</span>' : '';
      var lowc = (it.conf != null && it.conf < 0.5) ? ' <span class="tiny" style="color:var(--gold)">؟</span>' : '';
      return '<div style="padding:8px 0;border-bottom:1px solid rgba(255,255,255,.06)">' +
        '<div class="row between"><b style="font-size:13px">' + it.name + warn + lowc + '</b>' +
        '<button class="iconbtn ghost" data-act="photoDel" data-i="' + i + '">✕</button></div>' +
        '<div class="row between" style="margin-top:6px;gap:8px">' +
        '<input type="number" inputmode="numeric" value="' + it.g + '" onchange="photoEditGrams(' + i + ',this.value)" style="width:82px;text-align:center">' +
        '<span class="tiny dim2">' + window.L('جم', 'g') + '</span>' +
        '<span class="tiny" style="margin-inline-start:auto">' + Math.round(it.kcal) + ' ' + window.L('كالوري', 'kcal') + '</span></div>' +
        '<div class="tiny dim2" style="margin-top:4px">' + window.L('بروتين ', 'P ') + it.p + ' · ' + window.L('كارب ', 'C ') + it.c + ' · ' + window.L('دهون ', 'F ') + it.f + '</div>' +
        '</div>';
    }).join('') + '</div>';
    h += '<div class="card tight" style="margin-top:8px"><div class="row between"><b>' + window.L('المجموع', 'Total') + '</b>' +
      '<b>' + Math.round(tot.kcal) + ' ' + window.L('كالوري', 'kcal') + '</b></div>' +
      '<div class="tiny dim2" style="margin-top:4px">' + window.L('بروتين ', 'P ') + Math.round(tot.p) + ' · ' + window.L('كارب ', 'C ') + Math.round(tot.c) + ' · ' + window.L('دهون ', 'F ') + Math.round(tot.f) + '</div></div>';
    h += '<button class="btn primary big" style="margin-top:12px" data-act="photoConfirm">' + window.L('أكّد وسجّل', 'Confirm and log') + '</button>' +
      '<div class="row" style="gap:8px;margin-top:8px">' +
      '<button class="btn tiny ghost" style="flex:1" data-act="photoPick">' + window.L('صورة تانية', 'Another photo') + '</button>' +
      '<button class="btn tiny ghost" style="flex:1" data-act="photoAddRow">' + window.L('+ مكوّن', '+ Item') + '</button></div>';
    window.sheet(h);
  }

  window.photoSheet = function () { P.err = null; P.items = []; P.img = null; paint(); };
})();
