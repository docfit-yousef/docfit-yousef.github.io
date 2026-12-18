/* ===== المزامنة: أوفلاين أول، والسيرفر لما يبقى فيه نت ===== */
(function () {
  'use strict';

  window.S.times = window.S.times || {};
  window.S.deleted = window.S.deleted || [];
  window.S.sync = window.S.sync || { lastPull: 0, pushed: {}, last: null, state: 'idle' };

  window.touch = function (kind, id) {
    window.S.times[kind + ':' + id] = Date.now();
    window.save();
  };

  function key(kind, id) { return kind + ':' + id; }

  /* ---------- تحويل الحالة لصفوف ---------- */
  window.localRows = function () {
    var rows = [];
    var now = Date.now();
    var p = window.S.profile;
    rows.push({
      kind: 'profile', id: 'me',
      data: {
        profile: p,
        settings: {
          lang: window.S.lang, gender: window.S.gender, units: window.S.units,
          rest: window.S.rest, advanced: window.S.advanced, plates: window.S.plates, bar: window.S.bar
        },
        onboarded: !!window.S.onboarded, caption: window.S.caption || null
      },
      updated_at: window.S.times['profile:me'] || now
    });
    (window.S.sessions || []).forEach(function (s) {
      rows.push({ kind: 'session', id: s.id, data: s, updated_at: window.S.times[key('session', s.id)] || new Date(s.date).getTime() });
    });
    Object.keys(window.S.prs || {}).forEach(function (ex) {
      var pr = window.S.prs[ex];
      rows.push({ kind: 'pr', id: ex, data: pr, updated_at: window.S.times[key('pr', ex)] || (pr.date ? new Date(pr.date).getTime() : now) });
    });
    if (window.S.myProgram) {
      rows.push({ kind: 'program', id: 'mine', data: window.S.myProgram, updated_at: window.S.times['program:mine'] || now });
    }
    Object.keys(window.S.foodLog || {}).forEach(function (day) {
      rows.push({ kind: 'foodlog', id: day, data: window.S.foodLog[day], updated_at: window.S.times['foodlog:' + day] || now });
    });
    (window.S.customEx || []).forEach(function (c) {
      rows.push({ kind: 'exercise', id: c.id, data: c, updated_at: window.S.times[key('exercise', c.id)] || now });
    });
    return rows;
  };

  function api(path) { return window.DF_BACKEND.url.replace(/\/$/, '') + path; }
  function hdrs() {
    return {
      'apikey': window.DF_BACKEND.key,
      'Authorization': 'Bearer ' + (window.AUTH ? window.AUTH.token : window.DF_BACKEND.key),
      'Content-Type': 'application/json'
    };
  }

  window.heartbeat = function () {
    if (!window.backendReady() || !window.loggedIn()) return;
    fetch(api('/rest/v1/rpc/record_activity'), {
      method: 'POST',
      headers: hdrs(),
      body: JSON.stringify({ workouts: (window.S.sessions || []).length, email: window.AUTH.email })
    }).catch(function () {});
  };

  window.syncLabel = function () {
    var st = (window.S.sync && window.S.sync.state) || 'idle';
    if (navigator.onLine === false) st = 'offline';
    return st === 'syncing' ? window.L('بيزامن…', 'Syncing…')
      : st === 'ok' ? window.L('متزامن', 'Synced')
      : st === 'offline' ? window.L('من غير نت — بيتحفظ على الجهاز', 'Offline — saved on device')
      : st === 'error' ? window.L('فشل — دوس للمحاولة', 'Failed — tap to retry')
      : window.L('جاهز', 'Ready');
  };
  window.syncTap = function () {
    if (window.syncNow) window.syncNow();
    setTimeout(function () { window.toast(window.syncLabel()); }, 700);
  };
  window.addEventListener('online', function () { if (window.syncNow) window.syncNow(); });
  window.addEventListener('offline', function () { window.syncState('offline'); });

  window.syncState = function (st) {
    window.S.sync.state = st;
    var el = document.getElementById('syncDot');
    if (el) {
      el.textContent = st === 'syncing' ? '⟳' : st === 'ok' ? '☁' : st === 'offline' ? '⌁' : st === 'error' ? '!' : '☁';
      el.style.color = st === 'error' ? 'var(--red)' : st === 'ok' ? 'var(--acc)' : 'var(--dim)';
      el.title = window.syncLabel ? window.syncLabel() : st;
    }
    window.save();
  };

  /* ---------- تصفير السجلات (تمرين/أكل/قياسات/أرقام) ---------- */
  window.resetLogsSheet = function () {
    window.sheet('<h3>' + window.L('تصفير السجلات', 'Reset logs') + '</h3>' +
      '<div class="tiny muted" style="margin:6px 0 10px">' +
      window.L('هيتشال: سجل التمارين، سجل الأكل اليومي، القياسات، والأرقام القياسية. هيفضل زي ما هو: اسمك ورقمك وباسوردك، هدفك ووزنك وسعراتك، وبرنامجك وبرنامج أكلك.',
        'This clears: workout history, daily food log, body measurements and personal records. Kept: your name, number and password, your goal, weight and calories, and your programs.') +
      '</div>' +
      '<button class="btn primary big" data-act="resetLogsYes">' + window.L('أيوه، صفّر السجلات', 'Yes, reset my logs') + '</button>' +
      '<button class="btn big ghost" style="margin-top:8px" data-act="closeSheet">' + window.L('إلغاء', 'Cancel') + '</button>');
  };

  window.resetLogs = function () {
    var S = window.S;
    S.sessions = [];
    S.prs = {};
    S.foodLog = {};
    S.body = [];
    S.active = null;
    S.dayIdx = 0;
    S.times = S.times || {};
    Object.keys(S.times).forEach(function (k) {
      if (/^(session|pr|foodlog|body):/.test(k)) delete S.times[k];
    });
    S.deleted = [];
    window.save();
    var done = function () {
      window.closeSheet();
      window.render();
      window.toast(window.L('السجلات اتصفرت', 'Logs cleared'));
    };
    if (window.AUTH && window.AUTH.uid && window.DF_BACKEND) {
      var url = window.DF_BACKEND.url.replace(/\/$/, '') + '/rest/v1/user_data?user_id=eq.' + encodeURIComponent(window.AUTH.uid) +
        '&kind=in.(session,pr,foodlog,body)';
      fetch(url, { method: 'DELETE', headers: hdrs(), }).then(function () { done(); }).catch(function () { done(); });
    } else {
      done();
    }
  };

  /* ---------- الدفع ---------- */
  function pushRows(rows) {
    if (!rows.length) return Promise.resolve(0);
    var body = rows.map(function (r) {
      return { user_id: window.AUTH.uid, kind: r.kind, id: r.id, data: r.data, updated_at: new Date(r.updated_at).toISOString(), deleted: false };
    });
    return fetch(api('/rest/v1/user_data?on_conflict=user_id,kind,id'), {
      method: 'POST',
      headers: Object.assign(hdrs(), { 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
      body: JSON.stringify(body)
    }).then(function (r) {
      if (!r.ok) return r.text().then(function (t) { throw new Error(t || 'push-failed'); });
      rows.forEach(function (x) { window.S.sync.pushed[x.kind + ':' + x.id] = x.updated_at; });
      return rows.length;
    });
  }

  /* ---------- السحب ---------- */
  function pullRows() {
    var since = new Date(window.S.sync.lastPull || 0).toISOString();
    var q = '/rest/v1/user_data?select=kind,id,data,updated_at,deleted&updated_at=gt.' + encodeURIComponent(since) + '&order=updated_at.asc&limit=1000';
    return fetch(api(q), { headers: hdrs() }).then(function (r) {
      if (!r.ok) return r.text().then(function (t) { throw new Error(t || 'pull-failed'); });
      return r.json();
    });
  }

  function applyRemote(list) {
    var applied = 0;
    list.forEach(function (row) {
      var k = row.kind + ':' + row.id;
      var remoteTs = new Date(row.updated_at).getTime();
      var localTs = window.S.times[k] || 0;
      if (remoteTs <= localTs) return;
      applied++;
      if (row.deleted) {
        if (row.kind === 'session') window.S.sessions = (window.S.sessions || []).filter(function (s) { return s.id !== row.id; });
        if (row.kind === 'pr') delete window.S.prs[row.id];
        if (row.kind === 'exercise') window.S.customEx = (window.S.customEx || []).filter(function (c) { return c.id !== row.id; });
        if (row.kind === 'program') window.S.myProgram = null;
        return;
      }
      if (row.kind === 'profile') {
        var d = row.data || {};
        if (d.profile) window.S.profile = d.profile;
        if (d.settings) {
          window.S.lang = d.settings.lang || window.S.lang;
          window.S.gender = d.settings.gender || window.S.gender;
          window.S.units = d.settings.units || window.S.units;
          window.S.rest = d.settings.rest || window.S.rest;
          window.S.advanced = !!d.settings.advanced;
          if (d.settings.plates) window.S.plates = d.settings.plates;
          if (d.settings.bar) window.S.bar = d.settings.bar;
        }
        window.S.onboarded = !!d.onboarded;
      } else if (row.kind === 'session') {
        var arr = window.S.sessions || [];
        var idx = -1;
        arr.forEach(function (s, i) { if (s.id === row.id) idx = i; });
        if (idx >= 0) arr[idx] = row.data; else arr.push(row.data);
        window.S.sessions = arr;
      } else if (row.kind === 'pr') {
        window.S.prs[row.id] = row.data;
      } else if (row.kind === 'program') {
        window.S.myProgram = row.data;
        if (window.registerPersonal) window.registerPersonal(row.data);
      } else if (row.kind === 'foodlog') {
        window.S.foodLog = window.S.foodLog || {};
        window.S.foodLog[row.id] = row.data || [];
      } else if (row.kind === 'exercise') {
        window.S.customEx = window.S.customEx || [];
        if (!window.S.customEx.some(function (c) { return c.id === row.id; })) window.S.customEx.push(row.data);
      }
      window.S.times[k] = remoteTs;
    });
    return applied;
  }

  /* ---------- المزامنة ---------- */
  var running = false;
  window.syncNow = function (silent) {
    if (!window.backendReady() || !window.loggedIn() || running) return Promise.resolve(false);
    if (!navigator.onLine) { window.syncState('offline'); return Promise.resolve(false); }
    running = true;
    window.syncState('syncing');
    window.heartbeat();
    var all = window.localRows();
    var toPush = all.filter(function (r) { return (window.S.times[r.kind + ':' + r.id] || r.updated_at) > (window.S.sync.pushed[r.kind + ':' + r.id] || 0); });
    return pushRows(toPush)
      .then(function () { return pullRows(); })
      .then(function (list) {
        var applied = applyRemote(list);
        window.S.sync.lastPull = Date.now();
        window.S.sync.last = Date.now();
        window.save();
        window.syncState('ok');
        if (applied && !silent) window.render();
        if (!silent) window.toast(window.L('اتزامن', 'Synced'));
        running = false;
        return true;
      })
      .catch(function (e) {
        running = false;
        window.syncState('error');
        if (!silent) window.toast(window.L('المزامنة فشلت، هنحاول تاني', 'Sync failed, will retry'), 'bad');
        return false;
      });
  };

  /* ---------- تلقائي ---------- */
  window.addEventListener('online', function () { window.syncNow(true); });
  window.addEventListener('offline', function () { window.syncState('offline'); });
  setInterval(function () {
    if (window.loggedIn() && navigator.onLine) window.syncNow(true);
  }, 60000);

  window.pendingChanges = function () {
    return window.localRows().filter(function (r) {
      return (window.S.times[r.kind + ':' + r.id] || r.updated_at) > (window.S.sync.pushed[r.kind + ':' + r.id] || 0);
    }).length;
  };
})();
