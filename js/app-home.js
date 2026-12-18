/* ===== الرئيسية + التطور ===== */
(function () {
  'use strict';

  function greeting() {
    var h = new Date().getHours();
    var nm = ((window.S.profile && window.S.profile.name) || '').trim().split(' ')[0];
    var who = nm ? (' ' + nm) : window.L(' يا دوك', ', Doc');
    if (h < 12) return window.L('صباح الخير' + who, 'Good morning' + who);
    if (h < 17) return window.L('نهارك سعيد' + who, 'Good afternoon' + who);
    return window.L('مساء الخير' + who, 'Good evening' + who);
  }

  window.APP.views.home = function () {
    var p = window.getProgram();
    var day = window.todayDay();
    var t = window.targets();
    var active = window.S.active;
    var wv = window.weekVolume(window.weekStart());
    var wkSessions = window.S.sessions.filter(function (s) { return new Date(s.date) >= window.weekStart(); });
    var prCount = Object.keys(window.S.prs).length;
    var h = '';

    h += '<div class="hero"><div class="tiny muted">' + greeting() + '</div>';
    if (active) {
      h += '<h1>' + window.L('عندك تمرين مفتوح', 'You have a session open') + '</h1>' +
        '<div class="tiny muted" style="margin-bottom:10px">' + (window.S.lang === 'en' ? active.name.en : active.name.ar) + '</div>' +
        '<button class="btn primary big" data-act="goWorkout">' + window.L('كمّل تمرينك', 'Continue workout') + '</button>';
    } else if (p && day) {
      h += '<h1>' + (window.S.lang === 'en' ? day.en : day.ar) + '</h1>' +
        '<div class="tiny muted">' + (window.S.lang === 'en' ? p.en : p.ar) + ' · ' + day.ex.length + ' ' + window.L('تمرين', 'exercises') + '</div>' +
        '<div class="row" style="gap:8px;margin-top:12px">' +
        '<button class="btn primary big" data-act="startDay" style="flex:1">' + window.L('ابدأ التمرين', 'Start workout') + '</button>' +
        '<button class="btn" data-act="goWorkout">' + window.L('تفاصيل', 'Details') + '</button></div>';
    } else {
      h += '<h1>' + window.L('يلا نبدأ', 'Let us start') + '</h1>' +
        '<div class="tiny muted" style="margin-bottom:10px">' + window.L('جاوب أسئلة سريعة وأنا أظبطلك برنامج وأكل على مقاسك.', 'Answer a few quick questions and I will set your training and food.') + '</div>' +
        '<button class="btn primary big" data-act="startQuiz">' + window.L('ابدأ', 'Start') + '</button>';
    }
    h += '</div>';

    /* nutrition summary */
    if (t) {
      h += '<div class="card tight" data-act="goFood" style="margin-top:12px">' +
        '<div class="row between"><b>' + window.L('أكلك النهاردة', 'Today\'s food') + '</b><span class="tiny muted">›</span></div>' +
        '<div class="grid4" style="margin-top:10px">' +
        '<div><b style="font-size:19px">' + window.fmt(t.kcal) + '</b><div class="tiny dim2">' + window.L('كالوري', 'kcal') + '</div></div>' +
        '<div><b style="font-size:19px">' + t.protein + '</b><div class="tiny dim2">' + window.L('بروتين', 'protein') + '</div></div>' +
        '<div><b style="font-size:19px">' + t.carbs + '</b><div class="tiny dim2">' + window.L('كارب', 'carbs') + '</div></div>' +
        '<div><b style="font-size:19px">' + t.fat + '</b><div class="tiny dim2">' + window.L('دهون', 'fat') + '</div></div>' +
        '</div></div>';
    } else {
      h += '<div class="card tight" style="margin-top:12px" data-act="startQuiz">' +
        '<div class="row between"><b>' + window.L('احسب سعراتك', 'Work out your calories') + '</b><span class="tiny muted">›</span></div>' +
        '<div class="tiny muted">' + window.L('محتاج طولك ووزنك وهدفك عشان أعملك نظام أكل.', 'I need your height, weight and goal to build your diet.') + '</div></div>';
    }

    /* stats */
    h += '<div class="sec-title"><h2>' + window.L('الأسبوع ده', 'This week') + '</h2></div>' +
      '<div class="grid3">' +
      '<div class="stat"><b>' + window.fmt(wv) + '</b><span>' + window.L('حجم (كجم)', 'Volume (kg)') + '</span></div>' +
      '<div class="stat"><b>' + wkSessions.length + '</b><span>' + window.L('تمرينة', 'Sessions') + '</span></div>' +
      '<div class="stat"><b>' + prCount + '</b><span>' + window.L('أرقام قياسية', 'Records') + '</span></div>' +
      '</div>';

    /* recent PRs */
    var prs = Object.keys(window.S.prs).map(function (k) { return { id: k, pr: window.S.prs[k] }; })
      .filter(function (x) { return window.S.prs[x.id].date; })
      .sort(function (a, b) { return new Date(b.pr.date) - new Date(a.pr.date); }).slice(0, 3);
    if (prs.length) {
      h += '<div class="sec-title"><h2>' + window.L('آخر أرقامك', 'Latest records') + '</h2></div>' +
        '<div class="card tight">' + prs.map(function (x) {
          var e = window.EXBY[x.id];
          return '<div class="kv"><span>' + (e ? window.exName(e) : x.id) + '</span><b>' +
            window.fmt(x.pr.w, x.pr.w % 1 ? 1 : 0) + ' × ' + x.pr.r + '</b></div>';
        }).join('') + '</div>';
    }

    if (!window.S.sessions.length && !active) {
      h += '<div class="card tight" style="margin-top:12px"><div class="row between"><b>' + window.L('أول تمرينة', 'First session') + '</b></div>' +
        '<div class="tiny muted">' + window.L('سجّل أول سيت وهتلاقي هنا حجم تمرينك وتطورك أسبوع بأسبوع.', 'Log your first set and your weekly volume and progress show up here.') + '</div></div>';
    }

    h += '<div class="foot">' + window.L('إعداد', 'Built by') + ': <b>Dr/Youssef Osama</b><br>' +
      (window.backendReady && window.backendReady()
        ? (window.loggedIn && window.loggedIn()
          ? window.L('بياناتك متزامنة على حسابك — ' + (window.AUTH ? window.AUTH.email : ''), 'Your data syncs to your account — ' + (window.AUTH ? window.AUTH.email : ''))
          : window.L('بياناتك على جهازك، وسجّل دخولك عشان تتزامن على أي جهاز.', 'Your data is on this device; sign in to sync it across devices.'))
        : window.L('بياناتك على جهازك بس، مفيش حساب ولا سيرفر.', 'Your data lives on your device only. No account, no server.')) + '</div>';
    return h;
  };

  /* ===== progress ===== */
  /* ---------- تطور كل تمرين ---------- */
  window.exHistory = function (exId) {
    var out = [];
    (window.S.sessions || []).forEach(function (s) {
      var en = (s.entries || []).filter(function (x) { return x.x === exId; })[0];
      if (!en || !en.sets || !en.sets.length) return;
      var best = en.sets.reduce(function (a, b) { return (b.w || 0) > (a.w || 0) ? b : a; });
      var e1 = 0;
      en.sets.forEach(function (st) {
        if (st.w > 0 && st.r > 0) {
          var v = st.w * (1 + st.r / 30);
          if (v > e1) e1 = v;
        }
      });
      out.push({
        date: s.date, sid: s.id,
        w: best.w, r: best.r,
        e1: Math.round(e1 * 10) / 10,
        vol: en.sets.reduce(function (n, st) { return n + (st.w || 0) * (st.r || 0); }, 0)
      });
    });
    return out;
  };

  window.progressExList = function () {
    var count = {};
    (window.S.sessions || []).forEach(function (s) {
      (s.entries || []).forEach(function (e) { if (e.sets && e.sets.length) count[e.x] = (count[e.x] || 0) + 1; });
    });
    return Object.keys(count).sort(function (a, b) { return count[b] - count[a]; });
  };

  function lineChart(points, w, h) {
    if (points.length < 1) return '';
    var vals = points.map(function (p) { return p.v; });
    var maxV = Math.max.apply(null, vals) || 1;
    var minV = Math.min.apply(null, vals);
    if (maxV === minV) { maxV = maxV + 1; minV = Math.max(0, minV - 1); }
    var span = maxV - minV;
    var padL = 34, padR = 8, padT = 12, padB = 26;
    var iw = w - padL - padR, ih = h - padT - padB;
    var pts = points.map(function (p, i) {
      var x = padL + (points.length === 1 ? iw / 2 : iw * i / (points.length - 1));
      var y = padT + ih - ih * ((p.v - minV) / span);
      return { x: x, y: y, p: p };
    });
    var d = pts.map(function (q) { return q.x.toFixed(1) + ',' + q.y.toFixed(1); }).join(' ');
    var area = padL + ',' + (padT + ih) + ' ' + d + ' ' + (padL + iw) + ',' + (padT + ih);
    var ticks = [maxV, (maxV + minV) / 2, minV];
    var grid = ticks.map(function (t) {
      var y = padT + ih - ih * ((t - minV) / span);
      return '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (padL + iw) + '" y2="' + y.toFixed(1) + '" stroke="rgba(255,255,255,.07)" stroke-width="1"/>' +
        '<text x="' + (padL - 6) + '" y="' + (y + 3).toFixed(1) + '" text-anchor="end" font-size="9" fill="#8b8b8b">' + Math.round(t) + '</text>';
    }).join('');
    var labels = pts.map(function (q, i) {
      var show = points.length <= 6 || i % Math.ceil(points.length / 6) === 0 || i === points.length - 1;
      if (!show) return '';
      var dt = new Date(q.p.date);
      return '<text x="' + q.x.toFixed(1) + '" y="' + (h - 8) + '" text-anchor="middle" font-size="9" fill="#8b8b8b">' +
        dt.getDate() + '/' + (dt.getMonth() + 1) + '</text>';
    }).join('');
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;height:' + h + 'px;display:block">' +
      grid +
      '<polygon points="' + area + '" fill="rgba(198,255,61,.08)"/>' +
      '<polyline points="' + d + '" fill="none" stroke="var(--acc)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>' +
      pts.map(function (q) { return '<circle cx="' + q.x.toFixed(1) + '" cy="' + q.y.toFixed(1) + '" r="2.6" fill="var(--acc)"/>'; }).join('') +
      labels +
      '</svg>';
  }

  window.pickProgressEx = function (id) {
    window.S.progressEx = id;
    window.save();
    window.render();
  };

  window.APP.views.progress = function () {
    var weeks = [];
    var ws = window.weekStart();
    for (var i = 7; i >= 0; i--) {
      var start = new Date(ws.getTime() - i * 7 * 864e5);
      weeks.push({ start: start, v: window.weekVolume(start) });
    }
    var max = Math.max.apply(null, weeks.map(function (w) { return w.v; })) || 1;
    var totalSessions = window.S.sessions.length;
    var totalVol = window.S.sessions.reduce(function (a, s) { return a + window.sessionVolume(s); }, 0);
    var prs = Object.keys(window.S.prs).map(function (k) { return { id: k, pr: window.S.prs[k] }; })
      .filter(function (x) { return x.pr.w || x.pr.e1rm; })
      .sort(function (a, b) { return (b.pr.e1rm || 0) - (a.pr.e1rm || 0); });

    var h = '<div class="card tight" style="margin-bottom:12px"><div class="row between"><b>' + window.L('قياسات جسمك', 'Body measurements') + '</b>' +
      '<button class="btn tiny primary" data-act="bodySheet">' + window.L('سجّل / شوف الرسم', 'Log / chart') + '</button></div>' +
      (window.S.body && window.S.body.length ? '<div class="tiny dim2" style="margin-top:4px">' + window.L('آخر تسجيل: ', 'Last: ') + window.dateLbl(window.S.body[window.S.body.length - 1].date) + '</div>' : '') +
      '</div>';
    h += '<div class="grid3" style="margin-bottom:12px">' +
      '<div class="stat"><b>' + totalSessions + '</b><span>' + window.L('تمرينة', 'Sessions') + '</span></div>' +
      '<div class="stat"><b>' + window.fmt(totalVol) + '</b><span>' + window.L('إجمالي الحجم', 'Total volume') + '</span></div>' +
      '<div class="stat"><b>' + prs.length + '</b><span>' + window.L('أرقام', 'Records') + '</span></div></div>';

    if (window.weeklySets) {
      var vol = window.weeklySets();
      var rows = Object.keys(window.VOLUME_TARGET).filter(function (k) {
        return window.VOLUME_TARGET[k][1] > 0;
      }).map(function (k) {
        var st = window.volumeStatus(k);
        return { k: k, st: st };
      });
      var dl = window.deloadStatus ? window.deloadStatus() : null;
      h += '<div class="card" style="margin-bottom:12px"><div class="row between"><b>' + window.L('سِتات كل عضلة في الأسبوع', 'Weekly sets per muscle') + '</b>' +
        '<span class="tiny muted">' + window.L('الهدف ١٠–٢٠', 'target 10-20') + '</span></div>' +
        '<div style="margin-top:10px">' + rows.map(function (r) {
          var m = window.MUSCLE[r.k] || { ar: r.k, en: r.k };
          var pct = Math.min(100, Math.round(r.st.v / r.st.max * 100));
          var col = r.st.state === 'low' ? 'var(--gold)' : r.st.state === 'high' ? 'var(--red)' : 'var(--acc)';
          return '<div style="margin-bottom:9px"><div class="row between" style="font-size:12.5px">' +
            '<span>' + (window.S.lang === 'en' ? m.en : m.ar) + '</span>' +
            '<b style="color:' + col + '">' + r.st.v + ' / ' + r.st.min + '–' + r.st.max + '</b></div>' +
            '<div style="height:6px;border-radius:99px;background:rgba(255,255,255,.07);margin-top:4px"><i style="display:block;height:6px;border-radius:99px;width:' + pct + '%;background:' + col + '"></i></div></div>';
        }).join('') + '</div>' +
        '<div class="tiny dim2" style="margin-top:6px">' + window.L('ليه؟ لأن ١٠–٢٠ سِت أسبوعيًا لكل مجموعة هو المدى اللي الدراسات بتلاقي فيه أفضل نمو، وبنبدأ من الأقل ونزوّد.', 'Why? 10-20 weekly sets per muscle is the range research finds best for growth, so we start low and add.') + '</div>' +
        (function () {
          var tips = rows.filter(function (r) { return r.st.state !== 'na'; }).map(function (r) {
            var m = window.MUSCLE[r.k] || { ar: r.k, en: r.k };
            var nm = window.S.lang === 'en' ? m.en : m.ar;
            if (r.st.state === 'high') return window.L(nm + ': زيادة — شيل تمرين واحد الأسبوع الجاي', nm + ': over — drop one exercise next week');
            if (r.st.state === 'low' && r.st.v > 0) return window.L(nm + ': أقل من المدى — زوّد تمرين', nm + ': below range — add one exercise');
            return null;
          }).filter(Boolean);
          if (!tips.length) return '';
          return '<div class="tiny" style="margin-top:8px;color:var(--dim)">' + tips.slice(0, 4).join(' · ') + '</div>';
        })() +
        (dl && dl.due ? '<div class="tiny" style="margin-top:8px;color:var(--gold)">' + window.L('بقالك ' + dl.weeks + ' أسابيع تمرين متواصل — خد أسبوع ديلود بنص الحجم عشان ترجع أقوى.', 'You are ' + dl.weeks + ' weeks in without a break; take a deload week at half the volume.') + '</div>' : '') +
        '</div>';
    }
    h += '<div class="card"><div class="row between"><b>' + window.L('حجم التمرين كل أسبوع', 'Weekly volume') + '</b>' +
      '<span class="tiny muted">' + window.L('آخر ٨ أسابيع', 'last 8 weeks') + '</span></div>' +
      '<div class="chart">' + weeks.map(function (w) {
        var pct = Math.round(w.v / max * 100);
        return '<div class="col"><div class="b" style="height:' + Math.max(3, pct) + '%;' + (w.v ? '' : 'background:rgba(255,255,255,.07)') + '"></div>' +
          '<div class="lbl">' + (window.S.lang === 'en' ? (w.start.getMonth() + 1) + '/' + w.start.getDate() : w.start.getDate() + '/' + (w.start.getMonth() + 1)) + '</div></div>';
      }).join('') + '</div>' +
      '<div class="tiny dim2" style="margin-top:8px">' + window.L('الحجم = الوزن × العدات لكل سيت. لو الأرقام بتطلع، انت بتتقدم.', 'Volume = weight x reps for every set. If the bars climb, you are progressing.') + '</div></div>';

    /* ---------- تطور كل تمرين ---------- */
    var exList = window.progressExList();
    if (exList.length) {
      var sel = window.S.progressEx && exList.indexOf(window.S.progressEx) > -1 ? window.S.progressEx : exList[0];
      var hist = window.exHistory(sel);
      var selEx = window.EXBY[sel];
      var lastW = hist.length ? hist[hist.length - 1].w : 0;
      var firstW = hist.length ? hist[0].w : 0;
      var delta = lastW - firstW;
      h += '<div class="sec-title"><h2>' + window.L('تطور التمرين', 'Exercise progress') + '</h2></div>' +
        '<div class="card">' +
        '<div class="row" style="gap:6px;overflow:auto;padding-bottom:6px">' + exList.slice(0, 8).map(function (id) {
          var e = window.EXBY[id];
          var on = id === sel;
          return '<button class="chip" data-act="pickProgressEx" data-id="' + id + '" style="white-space:nowrap;' +
            (on ? 'background:var(--acc);color:#0b0b0b;border-color:var(--acc)' : '') + '">' + (e ? window.exName(e) : id) + '</button>';
        }).join('') + '</div>' +
        '<div class="row between" style="margin-top:10px"><b>' + (selEx ? window.exName(selEx) : sel) + '</b>' +
        '<span class="tiny" style="color:' + (delta > 0 ? 'var(--acc)' : 'var(--dim-2)') + '">' +
        (hist.length > 1 ? (delta > 0 ? '+' : '') + window.fmt(delta, delta % 1 ? 1 : 0) + ' ' + window.L('كجم من أول مرة', 'kg since first') : '') + '</span></div>' +
        '<div style="margin-top:8px">' + lineChart(hist.map(function (p) { return { v: p.e1, date: p.date }; }), 320, 130) + '</div>' +
        '<div class="tiny dim2">' + window.L('الخط = تقدير أقصى وزن (1RM) لكل تمرينة. أعلى نقطة: ', 'Line = estimated 1RM per session. Best: ') +
        window.fmt(Math.max.apply(null, hist.map(function (p) { return p.e1; })), 1) + ' ' + window.L('كجم', 'kg') + '</div>' +
        '<div class="row between" style="margin-top:12px"><b class="tiny">' + window.L('الوزن الأقصى في كل تمرينة', 'Top set per session') + '</b></div>' +
        '<div class="tiny" style="margin-top:4px">' + hist.slice(-6).map(function (p) {
          return '<span class="dim2">' + window.dateLbl(p.date) + ':</span> <b>' + window.fmt(p.w, p.w % 1 ? 1 : 0) + '×' + p.r + '</b>';
        }).join(' &nbsp;·&nbsp; ') + '</div>' +
        '</div>';
    }

    /* ---------- حجم كل تمرينة ---------- */
    var sess = (window.S.sessions || []).slice(-10).reverse();  /* الأحدث على اليمين زي رسم الخط */
    if (sess.length) {
      var vols = sess.map(function (s) { return window.sessionVolume(s); });
      var maxSv = Math.max.apply(null, vols) || 1;
      h += '<div class="card"><div class="row between"><b>' + window.L('حجم كل تمرينة', 'Volume per session') + '</b>' +
        '<span class="tiny muted">' + window.L('آخر ١٠', 'last 10') + '</span></div>' +
        '<div class="chart" style="margin-top:10px;height:150px">' + sess.map(function (s) {
          var v = window.sessionVolume(s);
          var pct = Math.max(3, Math.round(v / maxSv * 100));
          return '<div class="col" data-act="sessionSheet" data-id="' + s.id + '">' +
            '<div class="tiny" style="color:var(--dim);font-size:9.5px">' + window.fmt(v) + '</div>' +
            '<div class="b" style="height:' + pct + '%"></div>' +
            '<div class="lbl">' + new Date(s.date).getDate() + '/' + (new Date(s.date).getMonth() + 1) + '</div></div>';
        }).join('') + '</div>' +
        '<div class="tiny dim2" style="margin-top:8px">' + window.L('دوس على أي عمود تشوف تفاصيل التمرينة.', 'Tap a bar to see that session.') + '</div></div>';
    }

    if (prs.length) {
      h += '<div class="sec-title"><h2>' + window.L('أرقامك القياسية', 'Your records') + '</h2></div>' +
        '<div class="card" style="padding:4px 14px">' + prs.map(function (x) {
          var e = window.EXBY[x.id];
          return '<div class="exrow" data-act="exInfo" data-id="' + x.id + '">' +
            window.muscleBadge(e ? e.m : 'full') +
            '<div style="flex:1"><div class="exname">' + (e ? window.exName(e) : x.id) + '</div>' +
            '<div class="exmeta">' + window.L('تقدير أقصى وزن', 'Estimated 1RM') + ': ' + window.fmt(x.pr.e1rm, 1) + ' · ' + window.L('أحسن سيت', 'best set') + ': ' + window.fmt(x.pr.w, x.pr.w % 1 ? 1 : 0) + '×' + x.pr.r + '</div></div>' +
            '<span class="dim2">›</span></div>';
        }).join('') + '</div>';
    } else {
      h += '<div class="empty">' + window.L('لسه مفيش أرقام. أول ما تسجّل سيتات، أرقامك هتظهر هنا.', 'No records yet. Log some sets and they show up here.') + '</div>';
    }

    if (window.S.sessions.length) {
      h += '<div class="sec-title"><h2>' + window.L('آخر التمرينات', 'Recent sessions') + '</h2></div>' +
        '<div class="card" style="padding:4px 14px">' +
        window.S.sessions.slice().reverse().slice(0, 12).map(function (s) {
          var v = window.sessionVolume(s);
          return '<div class="exrow" data-act="sessionSheet" data-id="' + s.id + '"><div class="thumb">📅</div>' +
            '<div style="flex:1"><div class="exname">' + (s.name ? (window.S.lang === 'en' ? s.name.en : s.name.ar) : (s.day || '')) + '</div>' +
            '<div class="exmeta">' + window.dateLbl(s.date) + ' · ' + s.entries.length + ' ' + window.L('تمرين', 'ex') + ' · ' + window.fmt(v) + ' ' + window.L('كجم', 'kg') + '</div></div></div>';
        }).join('') + '</div>';
    }
    return h;
  };
})();
