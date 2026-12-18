/* ===== برنامجي الشخصي (استيراد خاص، على الجهاز بس) ===== */
(function () {
  'use strict';

  function b64encode(str) {
    var bytes = new TextEncoder().encode(str);
    var bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64decode(str) {
    var s = str.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    var bin = atob(s);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function slug(name) {
    var s = String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return 'p-' + (s || Math.random().toString(36).slice(2, 8));
  }

  var MK = { ch: 'chest', bk: 'back', sh: 'shoulders', bi: 'biceps', tr: 'triceps', qd: 'quads', hm: 'hams', gl: 'glutes', cv: 'calves', ab: 'abs', fa: 'forearms', fu: 'full', cd: 'cardio' };
  var EK = { bb: 'barbell', db: 'dumbbell', mc: 'machine', cb: 'cable', bw: 'bodyweight', kb: 'kettlebell', bd: 'bands', ot: 'other' };

  function norm(raw) {
    if (!raw) return null;
    if (raw.v === 4 && raw.x && raw.d) {
      return {
        v: 4, t: raw.t, c: raw.c,
        d: raw.d.map(function (day, di) {
          var name = day[0], rest = !!day[1], list = day[2] || [];
          return {
            n: name, n2: window.L('يوم ' + (di + 1), 'Day ' + (di + 1)), rest: rest,
            ex: list.map(function (e) {
              var x = raw.x[e[0]] || [];
              return {
                x: x[0], m: MK[x[1]] || 'full', e: EK[x[2]] || 'machine',
                ref: null, s: e[1], r: e[2], rir: e[3] || null, ss: !!e[4], note: e[5] || null
              };
            })
          };
        })
      };
    }
    if (raw.v === 2 && raw.x && raw.d) {
      return {
        v: 2, t: raw.t, c: raw.c,
        d: raw.d.map(function (day) {
          return {
            n: day.n, n2: day.n2, rest: !!day.rest,
            ex: (day.ex || []).map(function (e) {
              var x = raw.x[e[0]] || [];
              return { x: x[0], m: x[1], e: x[2], ref: x[3] || null, s: e[1], r: e[2], rir: e[3], ss: !!e[4], note: e[5] || null };
            })
          };
        })
      };
    }
    if (raw.d) return raw;
    return null;
  }

  /* يحوّل بيانات البرنامج لبرنامج جوه التطبيق + يسجّل تمارينه */
  window.registerPersonal = function (payload) {
    payload = norm(payload);
    if (!payload || !payload.d || !payload.d.length) return false;
    window.S.myProgram = payload;
    window.S.customEx = window.S.customEx || [];
    payload.d.forEach(function (day) {
      (day.ex || []).forEach(function (ex) {
        if (ex.id && window.EXBY[ex.id]) return;
        var existing = window.EX.find(function (e) { return e.personal && e.en === ex.x; });
        var id = existing ? existing.id : slug(ex.x);
        ex.id = id;
        if (!window.EXBY[id]) {
          var e = {
            id: id, ar: ex.x, en: ex.x, m: ex.m || 'full', eq: ex.e || 'machine', lvl: 2,
            cueAr: 'تمرين من برنامجك الشخصي (' + (payload.c || '') + ').',
            cueEn: 'From your personal plan (' + (payload.c || '') + ').',
            misAr: '—', misEn: '—', ref: ex.ref || null, personal: true
          };
          window.EX.push(e);
          window.EXBY[id] = e;
        }
        if (!window.S.customEx.some(function (c) { return c.id === id; })) {
          window.S.customEx.push({ id: id, name: ex.x, m: ex.m || 'full', eq: ex.e || 'machine', ref: ex.ref || null, personal: true });
        }
      });
    });
    window.S.programId = 'personal';
    window.S.dayIdx = 0;
    window.save();
    if (window.touch) window.touch('program', 'mine');
    return true;
  };

  window.personalProgram = function () {
    var p = window.S.myProgram;
    if (!p) return null;
    return {
      id: 'personal',
      ar: 'برنامج د. يوسف أسامة',
      en: "Dr Youssef Osama's program",
      level: 2, days: p.d.length, goal: 'muscle', equip: 'gym',
      coach: '',   // مفيش أسماء جوه الأنظمة
      descAr: 'إعداد: Dr/Youssef Osama — برنامجك الشخصي، ظاهر في حسابك بس',
      descEn: 'By Dr/Youssef Osama — your personal plan, visible only in your account',
      plan: p.d.map(function (day) {
        return {
          ar: day.n2 || day.n, en: day.n, rest: !!day.rest,
          ex: (day.ex || []).map(function (ex) {
            return {
              x: ex.id || slug(ex.x), s: ex.s, r: ex.r,
              rir: ex.rir || null, note: ex.note || null, ss: !!ex.ss
            };
          })
        };
      })
    };
  };

  /* ===== استيراد ===== */
  window.importFromText = function (text) {
    var raw = (text || '').trim();
    if (!raw) return false;
    if (/^https?:\/\//i.test(raw) || raw.indexOf('#') > -1) {
      var m = raw.match(/[#&?]p=([A-Za-z0-9\-_]+)/);
      if (m) raw = m[1];
    }
    var obj = null;
    try { obj = JSON.parse(raw); } catch (e) { }
    if (!obj) {
      try { obj = JSON.parse(b64decode(raw)); } catch (e) { }
    }
    if (!obj) {
      try { obj = JSON.parse(decodeURIComponent(escape(b64decode(raw)))); } catch (e) { }
    }
    obj = norm(obj);
    if (!obj || !obj.d) return false;
    return window.registerPersonal(obj);
  };

  window.myProgramSheet = function () {
    var p = window.S.myProgram;
    if (p) {
      var total = p.d.reduce(function (a, d) { return a + (d.ex ? d.ex.length : 0); }, 0);
      var h = '<div class="row between"><h3>' + window.L('برنامجي', 'My program') + '</h3>' +
        '<button class="iconbtn ghost" data-act="closeSheet">✕</button></div>' +
        '<div class="card hl tight" style="margin-top:10px"><b>' + p.t + '</b>' +
        '<div class="tiny muted" style="margin-top:2px">' + p.c + '</div>' +
        '<div class="tiny dim2" style="margin-top:6px">' + p.d.length + ' ' + window.L('يوم', 'days') + ' · ' + total + ' ' + window.L('تمرين', 'exercises') + '</div></div>' +
        p.d.map(function (day) {
          return '<div class="kv"><span>' + (day.n2 ? day.n2 + ' · ' : '') + day.n + '</span>' +
            '<b class="tiny">' + (day.rest ? window.L('راحة', 'Rest') : (day.ex || []).length + ' ' + window.L('تمرين', 'ex')) + '</b></div>';
        }).join('') +
        '<div class="row" style="gap:8px;margin-top:14px">' +
        '<button class="btn primary" style="flex:1" data-act="usePersonal">' + window.L('شغّله', 'Use it') + '</button>' +
        '<button class="btn danger" data-act="removePersonal">' + window.L('امسح', 'Remove') + '</button></div>' +
        '<div class="tiny dim2" style="margin-top:10px">' + window.L('البرنامج ده على جهازك انت بس. مش موجود في التطبيق ولا بيتشارك مع حد.', 'This plan lives on your device only. It is not in the app and is never shared.') + '</div>';
      window.sheet(h);
      return;
    }
    window.sheet(
      '<div class="row between"><h3>' + window.L('برنامجي', 'My program') + '</h3>' +
      '<button class="iconbtn ghost" data-act="closeSheet">✕</button></div>' +
      '<div class="tiny muted" style="margin-top:8px">' + window.L('الصق اللينك أو الكود اللي وصلك، أو استورد ملف من جهازك. البرنامج بيتحفظ على جهازك انت بس.', 'Paste the link or code you were sent, or import a file from your device. It is stored on your device only.') + '</div>' +
      '<textarea id="impText" rows="3" placeholder="https://… أو كود" style="margin-top:10px"></textarea>' +
      '<button class="btn primary big" style="margin-top:10px" data-act="doImport">' + window.L('استورد', 'Import') + '</button>' +
      '<button class="btn big" style="margin-top:8px" data-act="importFile">' + window.L('استورد ملف .json', 'Import a .json file') + '</button>' +
      '<div class="tiny dim2" style="margin-top:12px">' + window.L('مفيش أي حاجة بتترفع على سيرفر.', 'Nothing is uploaded to a server.') + '</div>'
    );
  };

  window.doImport = function () {
    var el = document.getElementById('impText');
    if (!el) return;
    if (window.importFromText(el.value)) {
      window.closeSheet();
      window.toast(window.L('برنامجك اتحمّل على جهازك', 'Your plan is loaded on your device'));
      window.go('programs');
    } else {
      window.toast(window.L('الكود أو الملف مش مظبوط', 'That code or file did not work'), 'bad');
    }
  };

  window.importPersonalFile = function () {
    var inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = 'application/json,.json,.txt';
    inp.onchange = function () {
      var f = inp.files[0];
      if (!f) return;
      var fr = new FileReader();
      fr.onload = function () {
        if (window.importFromText(fr.result)) {
          window.closeSheet();
          window.toast(window.L('برنامجك اتحمّل على جهازك', 'Your plan is loaded on your device'));
          window.go('programs');
        } else {
          window.toast(window.L('الملف مش مظبوط', 'That file did not work'), 'bad');
        }
      };
      fr.readAsText(f);
    };
    inp.click();
  };

  window.removePersonal = function () {
    window.S.myProgram = null;
    if (window.touch) window.touch('program', 'mine');
    if (window.S.programId === 'personal') {
      window.S.programId = window.PROGRAMS[0].id;
      window.S.dayIdx = 0;
    }
    window.save();
    window.closeSheet();
    window.toast(window.L('اتمسح من جهازك', 'Removed from your device'));
    window.render();
  };

  window.usePersonal = function () {
    window.S.programId = 'personal';
    window.S.dayIdx = 0;
    window.save();
    window.closeSheet();
    window.go('workout');
  };

  /* استيراد تلقائي من اللينك اللي فيه #p=... */
  window.autoImportFromHash = function () {
    var m = (location.hash || '').match(/[#&]p=([A-Za-z0-9\-_]+)/);
    if (!m) return false;
    var ok = window.importFromText(m[1]);
    if (ok) {
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; }
      setTimeout(function () { window.toast(window.L('برنامجك الشخصي اتحمّل', 'Your personal plan is loaded')); }, 600);
    }
    return ok;
  };

  window.addEventListener('hashchange', function () {
    if (/[#&]p=/.test(location.hash)) window.autoImportFromHash();
  });
})();
