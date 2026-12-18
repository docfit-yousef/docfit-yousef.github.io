/* ===== تنبيهات: تذكير تمرين + مياه ===== */
(function () {
  'use strict';

  window.S.notif = window.S.notif || { on: false, workoutAt: '18:00', water: true, waterEvery: 2, lastWorkout: null, lastWater: 0 };

  window.notifState = function () {
    if (!('Notification' in window)) return 'unsupported';
    return Notification.permission;
  };

  window.notifEnable = function () {
    if (!('Notification' in window)) { window.toast(window.L('المتصفح ده مش بيدعم التنبيهات', 'This browser does not support notifications'), 'bad'); return; }
    Notification.requestPermission().then(function (p) {
      if (p === 'granted') {
        window.S.notif.on = true;
        window.save();
        window.toast(window.L('التنبيهات اتفتحت', 'Notifications on'));
        window.notifTick();
      } else {
        window.toast(window.L('لازم تسمح بالتنبيهات من إعدادات المتصفح', 'Allow notifications in browser settings'), 'bad');
      }
      if (window.notifSheet) window.notifSheet();
    });
  };

  function fire(title, body, tag) {
    try {
      if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
        navigator.serviceWorker.ready.then(function (reg) {
          reg.showNotification(title, { body: body, tag: tag, icon: '/favicon-180.png', badge: '/favicon-180.png' });
        });
      } else {
        new Notification(title, { body: body, tag: tag });
      }
    } catch (e) {}
  }

  window.notifTick = function () {
    var n = window.S.notif || {};
    if (!n.on || window.notifState() !== 'granted') return;
    var now = new Date();
    var today = window.dayKey ? window.dayKey() : now.toISOString().slice(0, 10);

    // تذكير التمرين
    if (n.workoutAt) {
      var parts = String(n.workoutAt).split(':');
      var target = new Date(now);
      target.setHours(+parts[0] || 18, +parts[1] || 0, 0, 0);
      if (now >= target && n.lastWorkout !== today) {
        var didToday = (window.S.sessions || []).some(function (s) { return (s.date || '').slice(0, 10) === today; });
        if (!didToday) {
          fire(window.L('وقت التمرين 💪', 'Workout time 💪'),
               window.L('لسه مسجلتش تمرين النهاردة — يلا بينا.', 'No workout logged today — let us go.'),
               'workout');
        }
        n.lastWorkout = today;
        window.save();
      }
    }

    // تذكير المياه
    if (n.water) {
      var every = (+n.waterEvery || 2) * 3600 * 1000;
      if (Date.now() - (+n.lastWater || 0) > every) {
        fire(window.L('اشرب مية 💧', 'Drink water 💧'),
             window.L('كوباية مية دلوقتي؟', 'A glass of water now?'), 'water');
        n.lastWater = Date.now();
        window.save();
      }
    }
  };

  /* ---------- جدولة دقيقة للتذكيرات ---------- */
  window.S.rem = window.S.rem || null;
  function remDefaults() {
    var meals = [{ id: 'breakfast', ar: 'الفطار', en: 'Breakfast', t: '08:00', on: true },
                 { id: 'lunch', ar: 'الغدا', en: 'Lunch', t: '14:00', on: true },
                 { id: 'snack', ar: 'السناك', en: 'Snack', t: '17:30', on: true },
                 { id: 'dinner', ar: 'العشا', en: 'Dinner', t: '21:00', on: true }];
    return { on: false, meals: meals, workout: { t: '18:00', on: true }, days: [0, 1, 3, 5] };
  }
  window.remGet = function () {
    if (!window.S.rem) { window.S.rem = remDefaults(); }
    var d = remDefaults();
    if (!window.S.rem.meals || !window.S.rem.meals.length) window.S.rem.meals = d.meals;
    if (!window.S.rem.workout) window.S.rem.workout = d.workout;
    if (!window.S.rem.days) window.S.rem.days = d.days;
    return window.S.rem;
  };

  var timers = [];
  function clearTimers() { timers.forEach(function (t) { clearTimeout(t); }); timers = []; }

  function nextAt(hhmm, dayFilter) {
    var p = String(hhmm || '08:00').split(':');
    var now = new Date();
    var d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), +p[0] || 0, +p[1] || 0, 0, 0);
    if (d.getTime() <= now.getTime()) d = new Date(d.getTime() + 864e5);
    if (dayFilter && dayFilter.length) {
      var guard = 0;
      while (dayFilter.indexOf(d.getDay()) < 0 && guard++ < 8) d = new Date(d.getTime() + 864e5);
    }
    return d;
  }

  window.remSchedule = function () {
    clearTimers();
    var r = window.remGet();
    if (!r.on || window.notifState() !== 'granted') return;
    var HORIZON = 26 * 3600 * 1000;
    (r.meals || []).forEach(function (m) {
      if (!m.on) return;
      var at = nextAt(m.t);
      var ms = at.getTime() - Date.now();
      if (ms > 0 && ms < HORIZON) {
        timers.push(setTimeout(function () {
          fire(window.L('وقت ' + m.ar + ' 🍽️', m.en + ' time 🍽️'),
               window.L('سجّل أكلك عشان تعرف انت فين من هدفك.', 'Log your meal to stay on target.'), 'meal-' + m.id);
          window.remSchedule();
        }, ms));
      }
    });
    if (r.workout && r.workout.on) {
      var at = nextAt(r.workout.t, r.days);
      var ms2 = at.getTime() - Date.now();
      if (ms2 > 0 && ms2 < HORIZON) {
        timers.push(setTimeout(function () {
          fire(window.L('وقت التمرين 💪', 'Workout time 💪'),
               window.L('النهاردة يوم تمرين — يلا بينا.', 'Today is a training day — let us go.'), 'workout');
          window.remSchedule();
        }, ms2));
      }
    }
  };

  window.notifTimeLabel = function (t) {
    var p = String(t || '18:00').split(':');
    var h = +p[0], m = +p[1] || 0;
    var ap = h < 12 ? window.L('ص', 'AM') : window.L('م', 'PM');
    var h12 = h % 12 || 12;
    return h12 + ':' + String(m).padStart(2, '0') + ' ' + ap;
  };

  window.notifWaterLabel = function (h) {
    var map = { 1: window.L('كل ساعة', 'every hour'), 2: window.L('كل ساعتين', 'every 2 hours'),
                3: window.L('كل ٣ ساعات', 'every 3 hours'), 4: window.L('كل ٤ ساعات', 'every 4 hours') };
    return map[h] || (window.L('كل ', 'every ') + h + window.L(' ساعات', ' hours'));
  };

  window.ntTime = function (v) { window.S.notif.workoutAt = v; window.save(); window.notifSheet(); };
  window.ntWater = function (v) { window.S.notif.waterEvery = +v; window.save(); window.notifSheet(); };

  window.remToggle = function () {
    var r = window.remGet();
    r.on = !r.on;
    window.save();
    window.remSchedule();
    window.notifSheet();
  };
  window.remSetMeal = function (id, val) {
    var r = window.remGet();
    r.meals.forEach(function (m) { if (m.id === id) m.t = val; });
    window.save(); window.remSchedule(); window.notifSheet();
  };
  window.remToggleMeal = function (id) {
    var r = window.remGet();
    r.meals.forEach(function (m) { if (m.id === id) m.on = !m.on; });
    window.save(); window.remSchedule(); window.notifSheet();
  };
  window.remSetWorkout = function (val) {
    var r = window.remGet(); r.workout.t = val; window.save(); window.remSchedule(); window.notifSheet();
  };
  window.remTest = function () {
    if (window.notifState() !== 'granted') { window.toast(window.L('اسمح بالتنبيهات الأول', 'Allow notifications first'), 'bad'); return; }
    fire(window.L('تجربة تنبيه ✅', 'Test notification ✅'), window.L('لو شفت ده يبقى التنبيهات شغالة.', 'If you see this, notifications work.'), 'test');
    window.toast(window.L('بعتنا تنبيه تجريبي', 'Test notification sent'));
  };

  window.notifSheet = function () {
    var perm0 = window.notifState();
    var r = window.remGet();
    var L = window.L;
    var h = '<div class="row between"><h3>' + L('التنبيهات', 'Reminders') + '</h3>' +
      '<button class="iconbtn ghost" data-act="closeSheet">✕</button></div>';
    if (perm0 !== 'granted') {
      h += '<div class="card tight" style="margin-bottom:10px"><b>' + L('لازم تسمح بالتنبيهات مرة واحدة', 'Allow notifications once') + '</b>' +
        '<div class="tiny dim2" style="margin:4px 0 8px">' + L('هيسألك المتصفح مرة واحدة بس.', 'The browser asks once.') + '</div>' +
        '<button class="btn primary" data-act="notifEnable">' + L('اسمح بالتنبيهات', 'Allow notifications') + '</button></div>';
    }
    h += '<div class="card tight">' +
      '<div class="row between"><span>' + L('التذكيرات شغالة', 'Reminders on') + '</span>' +
      '<button class="btn tiny ' + (r.on ? 'primary' : 'ghost') + '" data-act="remToggle">' + (r.on ? L('شغالة ✓', 'On ✓') : L('مقفولة', 'Off')) + '</button></div>' +
      (perm0 === 'granted' ? '<button class="btn tiny ghost" style="margin-top:8px" data-act="remTest">' + L('جرّب تنبيه دلوقتي', 'Send a test now') + '</button>' : '') +
      '</div>';
    h += '<div class="card tight" style="margin-top:10px"><b>' + L('مواعيد الأكل', 'Meal times') + '</b>' +
      r.meals.map(function (m) {
        return '<div class="row between" style="margin-top:8px;gap:8px">' +
          '<button class="chip' + (m.on ? ' on' : '') + '" data-act="remToggleMeal" data-id="' + m.id + '">' + (window.S.lang === 'en' ? m.en : m.ar) + '</button>' +
          '<input type="time" value="' + m.t + '" onchange="remSetMeal(\'' + m.id + '\',this.value)" style="width:120px;text-align:center">' +
          '</div>';
      }).join('') + '</div>';
    h += '<div class="card tight" style="margin-top:10px"><b>' + L('موعد التمرين', 'Workout time') + '</b>' +
      '<div class="row between" style="margin-top:8px"><span class="tiny dim2">' + L('أيام التمرين', 'Training days') + '</span>' +
      '<input type="time" value="' + r.workout.t + '" onchange="remSetWorkout(this.value)" style="width:120px;text-align:center"></div>' +
      '<div class="tiny dim2" style="margin-top:6px">' + L('بيتنبه في أيام تمرينك بس (اللي في برنامجك).', 'Fires only on your training days.') + '</div></div>';
    h += '<div class="tiny dim2" style="margin-top:12px">' +
      L('بصراحة: التنبيه بيوصل والتطبيق مفتوح أو في الخلفية. لو قفلته خالص (سحبت التطبيق من قايمة التطبيقات) مش هيوصل — ده قيد المتصفح نفسه، والحل الوحيد ليه إشعارات سيرفر (محتاجة موافقتك).',
        'Honest limit: reminders arrive while the app is open or in the background. If it is fully closed they will not fire — that is a browser limit; only server push fixes it (needs your approval).') +
      '</div>';
    window.sheet(h);
  };

  window.notifSheetOld = function () {
    var n = window.S.notif;
    var perm = window.notifState();
    var h = '<h3>' + window.L('التنبيهات', 'Notifications') + '</h3>' +
      '<div class="tiny muted" style="margin:4px 0 10px">' +
      window.L('تذكير بالتمرين وتذكير بالمياه. لازم تسمح للمتصفح الأول.', 'Workout and water reminders. The browser must allow them first.') + '</div>' +
      (perm === 'granted'
        ? '<div class="card tight"><b>' + window.L('التنبيهات مفتوحة ✓', 'Notifications allowed ✓') + '</b></div>'
        : '<button class="btn primary big" data-act="notifEnable">' + window.L('اسمح بالتنبيهات', 'Allow notifications') + '</button>') +
      '<div class="card tight" style="margin-top:10px">' +
      '<div class="kv"><span>' + window.L('وقت تذكير التمرين', 'Workout reminder time') + '</span>' +
      '<b id="ntTimeLbl">' + window.notifTimeLabel(n.workoutAt) + '</b></div>' +
      '<div class="pill-row">' + ['06:00', '12:00', '16:00', '18:00', '20:00'].map(function (t) {
        return '<button class="chip' + ((n.workoutAt || '18:00') === t ? ' on' : '') + '" data-act="ntTime" data-v="' + t + '">' + window.notifTimeLabel(t) + '</button>';
      }).join('') + '</div>' +
      '<div class="kv" style="margin-top:10px"><span>' + window.L('تذكير المياه', 'Water reminder') + '</span>' +
      '<b id="ntWaterLbl">' + window.notifWaterLabel(n.waterEvery) + '</b></div>' +
      '<div class="pill-row">' + [1, 2, 3, 4].map(function (h) {
        return '<button class="chip' + ((n.waterEvery || 2) === h ? ' on' : '') + '" data-act="ntWater" data-v="' + h + '">' + window.notifWaterLabel(h) + '</button>';
      }).join('') + '</div>' +
      '<div class="tiny dim2" style="margin-top:6px">' + window.L('بيشتغل والتطبيق مفتوح أو متثبت على الشاشة.', 'Works while the app is open or installed.') + '</div></div>';
    window.sheet(h);
  };

  // جدولة عند الإقلاع
  setTimeout(function () { try { window.remSchedule(); } catch (e) { } }, 1500);

  // فحص كل ٥ دقايق والتطبيق شغال
  setInterval(function () { try { window.notifTick(); } catch (e) {} }, 5 * 60 * 1000);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) {
      try { window.notifTick(); } catch (e) {}
      try { window.remSchedule(); } catch (e) {}
    }
  });
})();
