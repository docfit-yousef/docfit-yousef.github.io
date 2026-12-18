/* ===== التمرين ===== */
(function () {
  'use strict';

  /* ---------- session ---------- */
  /* آخر وزن وعدات لكل تمرين — عشان التسجيل يبقى بضغطة */
  window.lastSetFor = function (exId) {
    var out = null;
    (window.S.sessions || []).slice().reverse().forEach(function (ss) {
      if (out) return;
      (ss.entries || []).forEach(function (e) {
        if (!out && e.x === exId && e.sets && e.sets.length) {
          var top = e.sets.slice().sort(function (a, b) { return (b.w || 0) - (a.w || 0); })[0];
          out = { w: top.w, r: top.r };
        }
      });
    });
    return out;
  };

  /* سِتات تسخين محسوبة من وزن الشغل */
  window.warmupSetsFor = function (exId) {
    var last = window.lastSetFor(exId);
    var w = last ? last.w : (window.prefill(exId, 0).w || 0);
    if (!w || w < 20) return [];
    var bar = window.S.bar || 20;
    var round = function (x) { return Math.max(bar, Math.round(x / 2.5) * 2.5); };
    return [
      { pct: 40, w: round(w * 0.4), r: 5 },
      { pct: 60, w: round(w * 0.6), r: 3 },
      { pct: 80, w: round(w * 0.8), r: 1 }
    ];
  };

  window.startSession = function (day, programName) {
    var entries = (day ? window.dayExList(day) : []).map(function (it) {
      var last = window.lastSetFor(it.x);
      return { x: it.x, target: { s: it.s || 3, r: it.r || '8-12', rir: it.rir || null }, sets: [], ss: !!it.ss, note: it.note || null,
               last: last || null };
    });
    var dl = window.deloadStatus ? window.deloadStatus() : null;
    if (dl && dl.due) {
      entries.forEach(function (en) { en.target.s = Math.max(1, Math.round((en.target.s || 2) / 2)); });
    }
    window.S.active = {
      id: 's' + Date.now(),
      deload: !!(dl && dl.due),
      date: new Date().toISOString(),
      name: day ? { ar: day.ar, en: day.en } : { ar: 'تمرين حر', en: 'Free workout' },
      program: programName || null,
      entries: entries,
      startedAt: Date.now()
    };
    window.save();
    window.go('workout');
  };

  function ensureActive() {
    if (!window.S.active) {
      var d = window.todayDay();
      window.startSession(d, window.getProgram() ? (window.S.lang === 'en' ? window.getProgram().en : window.getProgram().ar) : null);
    }
    return window.S.active;
  }

  window.prefill = function (exId, idx) {
    var last = window.lastEntry(exId);
    if (last && last.sets.length) {
      var s = last.sets[Math.min(idx, last.sets.length - 1)];
      return { w: s.w, r: s.r };
    }
    // مفيش سجل قبل كده: الوزن من اقتراح البرنامج، والعدات من أول مدى الهدف
    var e = window.EXBY[exId];
    var tgt = null;
    var a = window.S.active;
    if (a) {
      (a.entries || []).forEach(function (en) { if (en.x === exId) tgt = en.target; });
    }
    var repLo = 10;
    if (tgt && tgt.r) {
      var m = String(tgt.r).match(/\d+/);
      if (m) repLo = +m[0];
    }
    var sug = window.nextWeight ? window.nextWeight(exId, repLo) : null;
    var w = sug && sug.w ? sug.w : 0;
    if (e && e.eq === 'bodyweight') return { w: 0, r: repLo };
    return { w: w, r: repLo };
  };

  /* ---------- rest timer ---------- */
  var restInt = null, restLeft = 0, restOn = false;
  window.syncRestBar = function (tab) {
    var bar = document.getElementById('restbar');
    if (!bar) return;
    /* المؤقت بيفضل ظاهر وشغال مهما بدّل تبويبات جوه التطبيق */
    if (restOn) { bar.classList.remove('hidden'); document.body.classList.add('resting'); }
    else { bar.classList.add('hidden'); document.body.classList.remove('resting'); }
  };
  window.startRest = function (sec) {
    var bar = document.getElementById('restbar');
    restLeft = sec || window.S.rest || 90;
    restOn = true;
    window.syncRestBar(window.TAB);
    paintRest();
    clearInterval(restInt);
    restInt = setInterval(function () {
      restLeft--;
      if (restLeft <= 0) {
        clearInterval(restInt);
        restOn = false;
        bar.classList.add('hidden');
        document.body.classList.remove('resting');
        if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
        restBeep();
        window.toast(window.L('خلصت الراحة، يلا السيت اللي بعده', 'Rest over, next set'), 'warn');
      } else paintRest();
    }, 1000);
  };
  window.restPresets = function () {
    var opts = [30, 60, 90, 120, 180];
    var cur = window.S.rest || 90;
    var h = '<h3>' + window.L('مدة الراحة', 'Rest length') + '</h3>' +
      '<div class="pill-row">' + opts.map(function (v) {
        return '<button class="chip' + (v === cur ? ' on' : '') + '" data-act="setRest" data-v="' + v + '">' + v + window.L(' ث', 's') + '</button>';
      }).join('') + '</div>' +
      '<div class="tiny dim2" style="margin-top:10px">' + window.L('بيبدأ تلقائي لما تعلّم على السيت، وبيفضل شغال لو بدّلت تبويب.', 'Starts when you tick a set and keeps running if you switch tabs.') + '</div>';
    window.sheet(h);
  };

  function paintRest() {
    window.__restLeft = restLeft;
    var m = Math.floor(restLeft / 60), s = restLeft % 60;
    document.getElementById('restTime').textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    document.getElementById('restLabel').textContent = window.L('راحة', 'Rest');
  }
  function restBeep() {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      var ctx = new Ctx();
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = 880;
      g.gain.value = 0.001;
      o.connect(g); g.connect(ctx.destination);
      o.start();
      g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      o.stop(ctx.currentTime + 0.52);
      setTimeout(function () { try { ctx.close(); } catch (e) { } }, 900);
    } catch (e) { }
  }
  window.restBeep = restBeep;

  window.stopRest = function () {
    restOn = false;
    clearInterval(restInt);
    var b = document.getElementById('restbar');
    if (b) b.classList.add('hidden');
    document.body.classList.remove('resting');
  };

  /* ---------- logging a set ---------- */
  window.logSet = function (ei, w, r, rpe) {
    var a = window.S.active;
    if (!a) return;
    var entry = a.entries[ei];
    var pr = window.checkPR(entry.x, w, r);
    entry.sets.push({ w: w, r: r, rpe: rpe || null, t: Date.now(), pr: pr.kinds });
    window.commitPR(entry.x, w, r);
    window.save();
    if (window.touch) window.touch('session', a.id);
    if (pr.isPR) {
      var name = window.exName(window.EXBY[entry.x]);
      var txt = pr.kinds.indexOf('w') > -1
        ? window.L('رقم جديد في ' + name + ': ' + window.fmtW(w) + ' × ' + r, 'New PR on ' + name + ': ' + window.fmtW(w) + ' x ' + r)
        : window.L('رقم جديد في ' + name + ': ' + r + ' عدات بـ' + window.fmtW(w), 'New PR on ' + name + ': ' + r + ' reps at ' + window.fmtW(w));
      window.toast('🏆 ' + txt);
    }
    if (!entry.ss) window.startRest(window.S.rest);
    window.render();
  };

  window.removeSet = function (ei, si) {
    var a = window.S.active;
    if (!a) return;
    a.entries[ei].sets.splice(si, 1);
    window.save();
    if (window.touch) window.touch('session', a.id);
    window.render();
  };

  window.addEntry = function (exId) {
    var a = ensureActive();
    a.entries.push({ x: exId, target: { s: 3, r: '8-12' }, sets: [], ss: false });
    window.save();
    window.closeSheet();
    window.render();
  };

  /* ---------- finish ---------- */
  window.finishSession = function () {
    var a = window.S.active;
    if (!a) return;
    var done = a.entries.filter(function (e) { return e.sets.length; });
    if (!done.length) {
      window.toast(window.L('لسه مسجلتش أي سيت', 'No sets logged yet'), 'bad');
      return;
    }
    a.entries = done;
    a.volume = window.sessionVolume(a);
    a.sets = done.reduce(function (n, e) { return n + e.sets.length; }, 0);
    a.prs = done.reduce(function (n, e) { return n + e.sets.filter(function (s) { return s.pr && s.pr.length; }).length; }, 0);
    a.dur = Math.round((Date.now() - a.startedAt) / 60000);
    window.S.sessions.push(a);
    if (window.touch) window.touch('session', a.id);
    window.S.active = null;
    window.nextDay();
    window.save();
    window.stopRest();
    showSummary(a);
    window.render();
  };

  function showSummary(s) {
    var muscles = {};
    s.entries.forEach(function (e) {
      var ex = window.EXBY[e.x];
      if (ex) muscles[ex.m] = (muscles[ex.m] || 0) + 1;
    });
    var ms = Object.keys(muscles).sort(function (a, b) { return muscles[b] - muscles[a]; }).slice(0, 3);
    var stretches = ms.map(function (m) { return window.STRETCH[m]; }).filter(Boolean);
    var cardio = window.CARDIO_IDEAS[Math.floor(Math.random() * window.CARDIO_IDEAS.length)];
    var html = '' +
      '<h3>' + window.L('خلصت التمرين 💪', 'Workout done 💪') + '</h3>' +
      '<div class="grid3" style="margin:10px 0 14px">' +
      '<div class="stat"><b>' + window.fmt(s.volume) + '</b><span>' + window.L('حجم التمرين (كجم)', 'Volume (kg)') + '</span></div>' +
      '<div class="stat"><b>' + s.sets + '</b><span>' + window.L('سيت', 'Sets') + '</span></div>' +
      '<div class="stat"><b>' + (s.dur || 0) + '</b><span>' + window.L('دقيقة', 'Minutes') + '</span></div>' +
      '</div>' +
      (s.prs ? '<div class="card tight" style="border-color:#4a3a16;background:rgba(255,194,71,.08)"><b>🏆 ' +
        window.L('كسرت أرقام جديدة: ' + s.prs, s.prs + ' new personal records') + '</b></div>' : '') +
      '<div class="sec-title"><h2>' + window.L('إطالات بعد التمرين', 'Post-workout stretches') + '</h2></div>' +
      '<ul class="clean">' + stretches.map(function (x) { return '<li>' + (window.S.lang === 'en' ? x.en : x.ar) + '</li>'; }).join('') + '</ul>' +
      '<div class="sec-title"><h2>' + window.L('كارديو مقترح', 'Suggested cardio') + '</h2></div>' +
      '<div class="card tight">' + (window.S.lang === 'en' ? cardio.en : cardio.ar) + '</div>' +
      '<button class="btn primary big" style="margin-top:14px" data-act="closeSheet">' + window.L('تمام', 'Done') + '</button>';
    window.sheet(html);
  }

  /* ---------- view ---------- */
  window.APP.views.workout = function () {
    var a = window.S.active;
    var p = window.getProgram();
    if (!a) {
      var day = window.todayDay();
      var h = '';
      if (!p) {
        h += '<div class="card"><h2>' + window.L('مفيش برنامج متظبط', 'No program set') + '</h2>' +
          '<p class="muted tiny">' + window.L('اختار برنامج من تبويب البرامج، أو ابدأ تمرين حر وسجّل اللي انت عايزه.', 'Pick a program in the Programs tab, or start a free workout.') + '</p>' +
          '<div class="row" style="margin-top:10px"><button class="btn primary" data-act="goPrograms">' + window.L('البرامج', 'Programs') + '</button>' +
          '<button class="btn" data-act="startFree">' + window.L('تمرين حر', 'Free workout') + '</button></div></div>';
      } else if (day.rest) {
        h += '<div class="hero"><div class="tiny muted">' + (window.S.lang === 'en' ? p.en : p.ar) + '</div>' +
          '<h1>' + window.L('يوم راحة', 'Rest day') + '</h1>' +
          '<div class="tiny muted">' + window.L('مفيش تمرين النهاردة في برنامجك. مشي خفيف أو إطالات لو حابب.', 'No session today in your plan. A light walk or some stretching if you like.') + '</div>' +
          '</div>' +
          '<div class="row" style="gap:8px"><button class="btn primary big" style="flex:1" data-act="nextDayBtn">' + window.L('اليوم اللي بعده', 'Next day') + '</button></div>';
        return h;
      } else {
        var dlb = window.deloadStatus ? window.deloadStatus() : null;
        if (dlb && dlb.due) {
          h += '<div class="card tight" style="margin-bottom:10px;border-color:#4a3d1a">' +
            '<b style="color:var(--gold)">' + window.L('أسبوع ديلود', 'Deload week') + '</b>' +
            '<div class="tiny dim2" style="margin-top:3px">' + window.L('بقالك ' + dlb.weeks + ' أسابيع تمرين متواصل. النهاردة الحجم اتنصّف تلقائيًا — نفس التمارين بمجموعات أقل، والوزن زي ما هو. ليه؟ عشان الجسم يرجع أقوى.', 'You are ' + dlb.weeks + ' weeks in without a break. Today volume is halved automatically — same exercises, fewer sets, same weight. Why? So you come back stronger.') + '</div></div>';
        }
        h += '<div class="hero"><div class="row between"><div><h1>' + (window.S.lang === 'en' ? day.en : day.ar) + '</h1>' +
          '<div class="muted tiny">' + (window.S.lang === 'en' ? p.en : p.ar) + ' · ' + window.L('اليوم ' + ((window.S.dayIdx % p.plan.length) + 1) + ' من ' + p.plan.length, 'Day ' + ((window.S.dayIdx % p.plan.length) + 1) + ' of ' + p.plan.length) + '</div>' +
          '</div>' +
          '<div class="tag acc">' + day.ex.length + ' ' + window.L('تمرين', 'exercises') + '</div></div></div>';
        var dlist = window.dayExList(day);
        h += '<div class="card">' + dlist.map(function (it, i) {
          var e = window.EXBY[it.x];
          if (!e) return '';
          var sug = window.nextWeight ? window.nextWeight(e.id, +it.r || 8) : null;
          var wu = (i === 0 && window.warmupSetsFor) ? window.warmupSetsFor(e.id) : [];
          var wuHtml = wu.length ? '<div class="tiny" style="margin-top:3px;color:var(--dim-2)">' + window.L('تسخين: ', 'Warm-up: ') +
            wu.map(function (x) { return window.L(x.w + ' كجم × ' + x.r, x.w + ' kg × ' + x.r); }).join(' · ') + '</div>' : '';
          return '<div class="exrow" data-act="exInfo" data-id="' + e.id + '">' +
            '<span class="exfig">' + window.exVisual(e, 42, 'thumb') + '</span>' +
            '<div style="flex:1"><div class="exname">' + window.exName(e) + '</div>' +
            '<div class="exmeta">' + window.muscleName(e.m) + ' · ' + it.s + ' × ' + it.r + (it.rir ? ' · RIR ' + it.rir : '') + '</div>' + wuHtml +
            (window.partsOfExercise && window.partName ? (function () {
              var ps = window.partsOfExercise(e.id).map(function (k) { return window.partName(e.m, k.split(':')[1]); }).join(' + ');
              return ps ? '<div class="tiny dim2" style="margin-top:2px">' + window.L('بيستهدف: ', 'Targets: ') + ps + '</div>' : '';
            })() : '') +
            (sug ? '<div class="tiny" style="margin-top:3px;color:' + (sug.up ? 'var(--acc)' : 'var(--dim-2)') + '">' +
              (sug.up ? window.L('اقتراح: ' + sug.w + ' كجم', 'Suggested: ' + sug.w + ' kg') : window.L('كمّل على ' + sug.w + ' كجم', 'Stay at ' + sug.w + ' kg')) +
              ' — ' + window.L(sug.why.ar, sug.why.en) + '</div>' : '') +
            '</div>' +
            '<span class="dim2">›</span></div>';
        }).join('') + '</div>';
        h += '<div class="row" style="margin-bottom:12px">' +
          '<button class="btn primary big" data-act="startDay" style="flex:1">' + window.L('ابدأ التمرين', 'Start workout') + '</button>' +
          '<button class="btn" data-act="nextDayBtn" title="' + window.L('بدّل اليوم', 'Switch day') + '">↻</button></div>' +
          '<div class="row" style="gap:8px;margin-bottom:12px">' +
          '<button class="btn tiny ghost" style="flex:1" data-act="dayEdit">' + window.L('تعديل اليوم (بدّل / شيل / أضف)', 'Edit day (swap / remove / add)') + '</button></div>';
        var muscles = {};
        day.ex.forEach(function (it) { var e = window.EXBY[it.x]; if (e) muscles[e.m] = 1; });
        var drills = window.WARMUP.general.slice(0, 3).concat(
          Object.keys(muscles).map(function (m) { return (window.WARMUP.byMuscle[m] || [])[0]; }).filter(Boolean)
        ).slice(0, 5);
        h += '<div class="card tight"><div class="row between"><b>' + window.L('تسخين قبل ما تبدأ', 'Warm-up first') + '</b>' +
          '<span class="tiny muted">' + window.L('٥-٧ دقايق', '5-7 min') + '</span></div>' +
          '<ul class="clean">' + drills.map(function (w) {
            return '<li>' + (window.S.lang === 'en' ? w.en : w.ar) + '</li>';
          }).join('') + '</ul>' +
          '<div class="tiny dim2" style="margin-top:10px">' + window.L('وبعد التمرين: ', 'After training: ') +
          (window.S.lang === 'en' ? window.CARDIO_IDEAS[0].en : window.CARDIO_IDEAS[0].ar) + '</div></div>';
      }
      return h;
    }

    /* active session */
    var el = Math.round((Date.now() - a.startedAt) / 60000);
    var vol = window.sessionVolume(a);
    var setsN = a.entries.reduce(function (n, e) { return n + e.sets.length; }, 0);
    var out = '<div class="card tight"><div class="row between">' +
      '<div><b>' + (window.S.lang === 'en' ? a.name.en : a.name.ar) + '</b>' +
      '<div class="tiny muted">' + (a.program || '') + '</div></div>' +
      '<div class="row" style="gap:14px"><div class="center"><b class="mono">' + el + '</b><div class="tiny dim2">' + window.L('دقيقة', 'min') + '</div></div>' +
      '<div class="center"><b class="mono">' + window.fmt(vol) + '</b><div class="tiny dim2">' + window.L('حجم', 'vol') + '</div></div>' +
      '<div class="center"><b class="mono">' + setsN + '</b><div class="tiny dim2">' + window.L('سيت', 'sets') + '</div></div></div></div></div>';

    var mus = {};
    a.entries.forEach(function (en) { var ex = window.EXBY[en.x]; if (ex) mus[ex.m] = 1; });
    var warm = window.WARMUP.general.slice(0, 3).concat(
      Object.keys(mus).map(function (m) { return (window.WARMUP.byMuscle[m] || [])[0]; }).filter(Boolean)
    ).slice(0, 5);
    out += '<details class="card tight" style="padding:12px 14px"><summary style="cursor:pointer;font-weight:700;font-size:13.5px">' +
      window.L('تسخين سريع قبل السيتات', 'Quick warm-up') + '</summary><ul class="clean">' +
      warm.map(function (w) { return '<li>' + (window.S.lang === 'en' ? w.en : w.ar) + '</li>'; }).join('') +
      '</ul></details>';

    a.entries.forEach(function (entry, ei) {
      var e = window.EXBY[entry.x];
      if (!e) return;
      var last = window.lastEntry(entry.x);
      var doneN = entry.sets.length;
      var total = Math.max(entry.target.s, doneN);
      var rows = '';
      for (var i = 0; i < Math.min(total, doneN + 1); i++) {
        var st = entry.sets[i];
        if (st) {
          var prMark = (st.pr && st.pr.length) ? ' 🏆' : '';
          rows += '<div class="setrow done' + (window.S.advanced ? ' adv' : '') + '">' +
            '<div class="n">' + (i + 1) + prMark + '</div>' +
            '<input value="' + window.fmt(st.w, st.w % 1 ? 1 : 0) + '" readonly>' +
            '<input value="' + st.r + '" readonly>' +
            (window.S.advanced ? '<input value="' + (st.rpe || '—') + '" readonly>' : '') +
            '<button class="ok" data-act="delSet" data-ei="' + ei + '" data-si="' + i + '">✓</button></div>';
        } else if (i === doneN) {
          var pf = window.prefill(entry.x, i);
          rows += '<div class="setrow' + (window.S.advanced ? ' adv' : '') + '" data-row="' + ei + '-' + i + '">' +
            '<div class="n">' + (i + 1) + '</div>' +
            '<input type="number" inputmode="decimal" step="0.5" class="iw" value="' + (pf.w || '') + '" placeholder="' + window.L('الوزن', 'kg') + '">' +
            '<input type="number" inputmode="numeric" class="ir" value="' + (pf.r || '') + '" placeholder="' + window.L('عدات', 'reps') + '">' +
            (window.S.advanced ? '<input type="number" inputmode="numeric" class="irpe" min="5" max="10" step="0.5" placeholder="RPE">' : '') +
            '<button class="ok" data-act="logSet" data-ei="' + ei + '">✓</button></div>';
        }
      }
      var prBadge = '';
      if (window.S.prs[entry.x]) {
        var pv = window.S.prs[entry.x];
        prBadge = '<span class="pr-badge">' + window.L('أحسن', 'PR') + ' ' + window.fmt(pv.w, pv.w % 1 ? 1 : 0) + ' × ' + pv.r +
          (pv.e1rm ? ' · ~' + window.fmt(pv.e1rm, 1) : '') + '</span>';
      }
      out += '<div class="card">' +
        '<div class="row between" style="margin-bottom:6px">' +
        '<div class="row" data-act="exInfo" data-id="' + e.id + '" style="gap:8px">' +
        window.muscleBadge(e.m, 34) +
        '<div><div class="exname">' + window.exName(e) + '</div>' +
        '<div class="exmeta">' + window.muscleName(e.m) + (entry.target && entry.target.rir ? ' · RIR ' + entry.target.rir : '') + (entry.ss ? ' · ' + window.L('سوبرست', 'superset') : '') + (entry.note ? ' · ' + entry.note : '') + '</div></div></div>' +
        '<div class="row" style="gap:6px">' + prBadge +
        '<button class="iconbtn ghost" data-act="entryMenu" data-ei="' + ei + '">⋯</button></div></div>' +
        '<div class="sethead' + (window.S.advanced ? ' adv' : '') + '"><span>' + window.L('سيت', 'Set') + '</span><span>' + window.L('الوزن (كجم)', 'Weight (kg)') + '</span><span>' + window.L('عدات', 'Reps') + '</span>' + (window.S.advanced ? '<span>RPE</span>' : '') + '<span></span></div>' +
        rows +
        (doneN === 0 && last ? '<div class="tiny dim2" style="margin-top:2px">' + window.L('آخر مرة: ', 'Last time: ') +
          last.sets.map(function (s) { return window.fmt(s.w, s.w % 1 ? 1 : 0) + '×' + s.r; }).join(' · ') + '</div>' : '') +
        '<div class="row" style="margin-top:10px;gap:8px">' +
        '<button class="btn tiny ghost" data-act="addSet" data-ei="' + ei + '">+ ' + window.L('سيت زيادة', 'Add set') + '</button>' +
        (window.S.advanced ? '<button class="btn tiny ghost" data-act="ramp" data-ei="' + ei + '">' + window.L('سيتات إحماء', 'Warm-up sets') + '</button>' +
          '<button class="btn tiny ghost" data-act="plate" data-w="' + (entry.sets.length ? entry.sets[entry.sets.length - 1].w : '') + '">' + window.L('حاسبة الطارات', 'Plates') + '</button>' : '') +
        '</div></div>';
    });

    out += '<div class="row" style="gap:8px;margin-top:6px">' +
      '<button class="btn" data-act="addEx" style="flex:1">+ ' + window.L('زوّد تمرين', 'Add exercise') + '</button>' +
      '<button class="btn primary" data-act="finish" style="flex:1">' + window.L('خلّصت التمرين', 'Finish') + '</button></div>';
    out += '<div class="tiny dim2 center" style="margin-top:12px">' + window.L('لو سبت التطبيق، تمرينك محفوظ وانت راجع.', 'Your session is saved if you leave the app.') + '</div>';
    return out;
  };

  /* ---------- تفاصيل تمرينة قديمة ---------- */
  window.sessionSheet = function (id) {
    var s0 = (window.S.sessions || []).filter(function (x) { return x.id === id; })[0];
    if (!s0) return;
    var vol = window.sessionVolume(s0);
    var h = '<div class="row between"><h3>' + (s0.name ? (window.S.lang === 'en' ? s0.name.en : s0.name.ar) : window.L('تمرينة', 'Session')) + '</h3>' +
      '<button class="iconbtn ghost" data-act="closeSheet">✕</button></div>' +
      '<div class="tiny dim2" style="margin-bottom:10px">' + window.dateLbl(s0.date) +
      ' · ' + window.fmt(vol) + ' ' + window.L('كجم حجم', 'kg volume') + ' · ' + (s0.sets || 0) + ' ' + window.L('سيت', 'sets') +
      (s0.dur ? ' · ' + s0.dur + ' ' + window.L('دقيقة', 'min') : '') + '</div>';
    (s0.entries || []).forEach(function (en) {
      var e = window.EXBY[en.x];
      h += '<div class="card tight" style="margin-bottom:8px">' +
        '<div class="exname">' + (e ? window.exName(e) : en.x) + '</div>' +
        '<div class="tiny dim2" style="margin-top:4px">' + (en.sets || []).map(function (st) {
          return window.fmt(st.w, st.w % 1 ? 1 : 0) + '×' + st.r + ((st.pr && st.pr.length) ? ' 🏆' : '');
        }).join(' · ') + '</div></div>';
    });
    h += '<button class="btn primary big" style="margin-top:10px" data-act="closeSheet">' + window.L('تمام', 'Done') + '</button>';
    window.sheet(h);
  };

  /* ---------- menu for one exercise ---------- */
  window.entryMenu = function (ei) {
    var a = window.S.active;
    var entry = a.entries[ei];
    var html = '<h3>' + window.exName(window.EXBY[entry.x]) + '</h3>' +
      '<div class="optlist">' +
      '<button class="opt" data-act="toggleSS" data-ei="' + ei + '"><span class="em">🔗</span>' +
      (entry.ss ? window.L('شيل السوبرست', 'Remove superset') : window.L('اعمله سوبرست مع اللي بعده', 'Superset with next')) + '</button>' +
      '<button class="opt" data-act="replaceSession" data-ei="' + ei + '"><span class="em">🔄</span>' + window.L('بدّله بتمرين تاني', 'Replace with another') + '</button>' +
      '<button class="opt" data-act="moveUp" data-ei="' + ei + '"><span class="em">⬆️</span>' + window.L('طلّعه لفوق', 'Move up') + '</button>' +
      '<button class="opt" data-act="delEntry" data-ei="' + ei + '"><span class="em">🗑️</span>' + window.L('شيل التمرين', 'Remove exercise') + '</button>' +
      '</div>';
    window.sheet(html);
  };

  window.rampSheet = function (ei) {
    var entry = window.S.active.entries[ei];
    var last = entry.sets.length ? entry.sets[entry.sets.length - 1] : null;
    var w = last ? last.w : (window.prefill(entry.x, 0).w || 0);
    var r = last ? last.r : 10;
    var sets = window.rampSets(w, r);
    var html = '<h3>' + window.L('سيتات الإحماء', 'Warm-up sets') + '</h3>' +
      '<p class="tiny muted">' + window.L('على أساس ' + window.fmtW(w) + ' × ' + r, 'Based on ' + window.fmtW(w) + ' x ' + r) + '</p>' +
      sets.map(function (s, i) {
        return '<div class="kv"><span>' + window.L('سيت إحماء ' + (i + 1), 'Warm-up ' + (i + 1)) + '</span><b>' +
          window.fmtW(s.w) + ' × ' + s.reps + '</b></div>';
      }).join('') +
      '<p class="tiny dim2" style="margin-top:10px">' + window.L('اعملهم بوزن خفيف وراحة دقيقة بينهم قبل السيتات التقيلة.', 'Keep them light with about a minute between them.') + '</p>' +
      '<button class="btn primary big" style="margin-top:12px" data-act="closeSheet">' + window.L('تمام', 'Got it') + '</button>';
    window.sheet(html);
  };
})();
