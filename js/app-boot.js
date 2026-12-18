/* ===== الأحداث + الإعدادات + التشغيل ===== */
(function () {
  'use strict';

  function ic(kind) {
    var paths = {
      user: '<circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5"/>',
      edit: '<path d="M4 20h4l10-10-4-4L4 16z"/><path d="M14 6l4 4"/>',
      calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7.5h7M8.5 12h2m3 0h2M8.5 16h2m3 0h2"/>',
      down: '<path d="M12 4v11"/><path d="m7.5 11 4.5 4.5L16.5 11"/><path d="M5 20h14"/>',
      up: '<path d="M12 20V9"/><path d="m7.5 13 4.5-4.5L16.5 13"/><path d="M5 4h14"/>',
      trash: '<path d="M5 7h14"/><path d="M9.5 7V5h5v2"/><path d="M7 7l1 13h8l1-13"/>',
      bell: '<path d="M18 16H6c1.2-1.4 1.5-3 1.5-5a4.5 4.5 0 0 1 9 0c0 2 .3 3.6 1.5 5z"/><path d="M10 19a2 2 0 0 0 4 0"/>'
    };
    return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="color:var(--dim)">' + (paths[kind] || '') + '</svg>';
  }
  window.settingsIcon = ic;

  function closestAct(el) {
    while (el && el !== document.body) {
      if (el.getAttribute && el.getAttribute('data-act')) return el;
      el = el.parentElement;
    }
    return null;
  }

  /* ---------- settings ---------- */
  window.openSettings = function () {
    var S = window.S;
    var h = '<div class="row between"><h3>' + window.L('الإعدادات', 'Settings') + '</h3>' +
      '<button class="iconbtn ghost" data-act="closeSheet">✕</button></div>' +
      '<div class="kv"><span>' + window.L('اللغة', 'Language') + '</span>' +
      '<button class="chip on" data-act="toggleLang">' + (S.lang === 'ar' ? 'العربية' : 'English') + '</button></div>' +
      '<div class="kv"><span>' + window.L('النوع (لحساب السعرات)', 'Gender (for calories)') + '</span>' +
      '<button class="chip" data-act="toggleGender">' + (S.gender === 'male' ? window.L('ذكر', 'Male') : window.L('أنثى', 'Female')) + '</button></div>' +
      '<div class="kv"><span>' + window.L('الوحدة', 'Units') + '</span>' +
      '<button class="chip" data-act="toggleUnits">' + (S.units === 'kg' ? window.L('كجم', 'kg') : 'lb') + '</button></div>' +
      '<div class="kv"><span>' + window.L('راحة بين السيتات', 'Rest between sets') + '</span>' +
      '<div class="row" style="gap:6px"><button class="chip" data-act="restMinus">−</button>' +
      '<b class="mono">' + S.rest + window.L('ث', 's') + '</b><button class="chip" data-act="restPlus">+</button></div></div>' +
      '<div class="kv"><span>' + window.L('وضع المتقدمين (RPE / سيتات إحماء)', 'Advanced mode (RPE / warm-ups)') + '</span>' +
      '<button class="chip' + (S.advanced ? ' on' : '') + '" data-act="toggleAdv">' + (S.advanced ? 'ON' : 'OFF') + '</button></div>' +
      '<div class="kv"><span>' + window.L('وزن البار', 'Bar weight') + '</span>' +
      '<div class="row" style="gap:6px"><button class="chip" data-act="barMinus">−</button><b class="mono">' + S.bar + '</b><button class="chip" data-act="barPlus">+</button></div></div>' +
      '<div class="optlist" style="margin-top:14px">' +
      '<button class="opt" data-act="account">' + ic('user') + window.L('الحساب والمزامنة', 'Account and sync') + '</button>' +
      '<button class="opt" data-act="editProfile">' + ic('edit') + window.L('عدّل بياناتك وأهدافك', 'Edit your details and goals') + '</button>' +
      '<button class="opt" data-act="plate">' + ic('calc') + window.L('حاسبة الطارات', 'Plate calculator') + '</button>' +
      '<button class="opt" data-act="notifSheet">' + ic('bell') + window.L('التنبيهات (تمرين ومياه)', 'Notifications (workout & water)') + '</button>' +
      '<button class="opt" data-act="exportData">' + ic('down') + window.L('نسخة احتياطية (صدّر كل بياناتك)', 'Backup (export all data)') + '</button>' +
      '<button class="opt" data-act="resetLogsSheet" style="color:#ffb3b3">' + ic('down') + window.L('تصفير السجلات', 'Reset my logs') + '</button>' +
      '<button class="opt" data-act="nameSheet">' + ic('user') + window.L('اسمك في ملفات الـ PDF', 'Name on your PDFs') + '</button>' +
      '<a class="opt" href="export.html?t=diet&print=1" target="_blank">' + ic('down') + window.L('حمّل نظام الغذاء PDF', 'Diet plan PDF') + '</a>' +
      '<a class="opt" href="export.html?t=workout&print=1" target="_blank">' + ic('down') + window.L('حمّل برنامج التمرين PDF', 'Workout plan PDF') + '</a>' +
      '<button class="opt" data-act="passSheet">' + ic('edit') + window.L('تغيير الباسورد', 'Change password') + '</button>' +
      '<a class="opt" href="privacy.html" target="_blank">' + ic('user') + window.L('الخصوصية', 'Privacy') + '</a>' +
      '<a class="opt" href="terms.html" target="_blank">' + ic('edit') + window.L('الشروط', 'Terms') + '</a>' +
      '<button class="opt" data-act="importData">' + ic('up') + window.L('استرجاع من نسخة احتياطية', 'Restore from a backup') + '</button>' +
      '<button class="opt" data-act="restorePrev">' + ic('up') + window.L('رجّع النسخة اللي قبل آخر استيراد', 'Undo last import') + '</button>' +
      '<button class="opt" data-act="resetData" style="color:var(--red)">' + ic('trash') + window.L('مسح كل البيانات', 'Clear all data') + '</button>' +
      '</div>' +
      '<div class="card tight" style="margin-top:14px"><b>' + window.L('خصوصيتك', 'Your privacy') + '</b>' +
      '<div class="tiny muted" style="margin-top:4px">' + window.L('كل بياناتك (تمارينك وأرقامك ووزنك) متخزنة على جهازك انت بس. مفيش حساب، مفيش سيرفر، ومحدش تاني بيشوفها.', 'All your data (workouts, records, weight) stays on your device. No account, no server, and nobody else can see it.') + '</div></div>' +
      '<div class="foot">Doc Fit · v1.0 · ' + window.L('إعداد', 'Built by') + ': <b>Dr/Youssef Osama</b></div>';
    window.sheet(h);
  };

  /* ---------- plate calculator ---------- */
  window.plateSheet = function (prefillW) {
    var S = window.S;
    var h = '<div class="row between"><h3>' + window.L('حاسبة الطارات', 'Plate calculator') + '</h3>' +
      '<button class="iconbtn ghost" data-act="closeSheet">✕</button></div>' +
      '<div class="row" style="gap:8px;margin-top:10px">' +
      '<label class="tiny muted" style="flex:1">' + window.L('الوزن المطلوب', 'Target weight') +
      '<input id="pcW" type="number" inputmode="decimal" step="2.5" value="' + (prefillW || '') + '"></label>' +
      '<label class="tiny muted" style="width:110px">' + window.L('البار', 'Bar') +
      '<input id="pcBar" type="number" inputmode="decimal" step="5" value="' + S.bar + '"></label></div>' +
      '<div id="pcOut" style="margin-top:12px"></div>' +
      '<div class="sep"></div><div class="tiny muted">' + window.L('الطارات المتاحة (كجم)', 'Available plates (kg)') + '</div>' +
      '<div class="pill-row" id="pcPlates">' + S.plates.map(function (p, i) {
        return '<button class="chip" data-act="plateToggle" data-i="' + i + '">' + p + '</button>';
      }).join('') + '</div>' +
      '<button class="btn primary big" style="margin-top:14px" data-act="calcPlates">' + window.L('احسب', 'Calculate') + '</button>';
    window.sheet(h);
    if (prefillW) window.calcPlates();
  };

  window.calcPlates = function () {
    var w = +document.getElementById('pcW').value;
    var bar = +document.getElementById('pcBar').value || 20;
    var r = window.plateMath(w, bar, window.S.plates);
    var out = document.getElementById('pcOut');
    if (!w || w <= bar) {
      out.innerHTML = '<div class="tiny muted">' + window.L('الوزن لازم يبقى أكبر من البار', 'The target must be above the bar weight') + '</div>';
      return;
    }
    var per = r.plates;
    out.innerHTML = '<div class="tiny muted">' + window.L('كل ناحية', 'Per side') + '</div>' +
      '<div class="plate">' + (per.length ? per.map(function (p) {
        return '<div class="p" style="height:' + (26 + p * 1.6) + 'px">' + p + '</div>';
      }).join('') : '<span class="tiny muted">' + window.L('بار بس', 'bar only') + '</span>') + '</div>' +
      (r.left > 0.001 ? '<div class="tiny" style="color:var(--gold)">' + window.L('فاضل ' + r.left + ' كجم مش هتقدر تعملها بالطارات دي', 'Left over: ' + r.left + ' kg you cannot load with these plates') + '</div>' : '') +
      '<div class="kv"><span>' + window.L('المجموع', 'Total') + '</span><b>' + window.fmt(bar + per.reduce(function (a, b) { return a + b; }, 0) * 2, 1) + ' ' + window.L('كجم', 'kg') + '</b></div>';
  };

  /* ---------- data export / import ---------- */
  window.exportData = function () {
    try {
      var payload = { app: 'docfit', kind: 'backup', at: new Date().toISOString(), data: window.S };
      var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'docfit-backup-' + window.dayKey() + '.json';
      document.body.appendChild(a); a.click(); a.remove();
      window.toast(window.L('الملف اتنزل', 'Backup downloaded'));
    } catch (e) { window.toast(window.L('مش قادر أصدّر', 'Export failed'), 'bad'); }
  };

  window.importConfirm = function () {
    var d = window.__pendingImport;
    if (!d) return;
    try {
      localStorage.setItem('docfit.prev', JSON.stringify(window.S));
      window.S = d;
      window.save();
      window.__pendingImport = null;
      window.closeSheet();
      window.toast(window.L('البيانات رجعت ✓', 'Data imported ✓'));
      window.render();
    } catch (e) { window.toast(window.L('مش قادر أستورد', 'Import failed'), 'bad'); }
  };
  window.restorePrev = function () {
    try {
      var p = localStorage.getItem('docfit.prev');
      if (!p) { window.toast(window.L('مفيش نسخة سابقة', 'No previous copy'), 'bad'); return; }
      window.S = JSON.parse(p);
      window.save(); window.closeSheet();
      window.toast(window.L('رجعت النسخة اللي قبل الاستيراد', 'Restored the pre-import copy'));
      window.render();
    } catch (e) { window.toast(window.L('مش قادر', 'Failed'), 'bad'); }
  };

  window.importData = function () {
    var inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'application/json,.json';
    inp.onchange = function () {
      var f = inp.files[0];
      if (!f) return;
      var fr = new FileReader();
      fr.onload = function () {
        try {
          var o = JSON.parse(fr.result);
          if (!o || typeof o !== 'object' || !o.v) throw new Error('bad');
          window.S = o;
          window.save();
          window.closeSheet();
          window.toast(window.L('البيانات رجعت', 'Data imported'));
          window.render();
        } catch (e) { window.toast(window.L('الملف مش سليم', 'That file is not valid'), 'bad'); }
      };
      fr.readAsText(f);
    };
    inp.click();
  };

  /* ---------- click handling ---------- */
  document.addEventListener('click', function (ev) {
    var el = closestAct(ev.target);
    if (!el) return;
    var act = el.getAttribute('data-act');
    var S = window.S;
    switch (act) {
      case 'closeSheet': window.closeSheet(); break;
      case 'bodySheet': window.bodySheet(); break;
      case 'notifSheet': window.notifSheet(); break;
      case 'remToggle': window.remToggle(); break;
      case 'remTest': window.remTest(); break;
      case 'remToggleMeal': window.remToggleMeal(act.getAttribute('data-id')); break;
      case 'myMeals': window.myMealsSheet(); break;
      case 'passSheet': window.passSheet(); break;
      case 'nameSheet': window.nameSheet(); break;
      case 'inviteSheet': window.inviteSheet(); break;
      case 'inviteRedeem': window.inviteRedeem(); break;
      case 'resetLogsSheet': window.resetLogsSheet(); break;
      case 'resetLogsYes': window.resetLogs(); break;
      case 'mdAddMeal': case 'mdDelMeal': case 'mdAddItem': case 'mdBack':
      case 'mdPick': case 'mdG': case 'mdDel': case 'mdFromPlan': case 'mdClose':
        window.mdAct(act, el); break;
      case 'nameSave': window.nameSave(); break;
      case 'passSave': window.passSave(); break;
      case 'ntTime': window.ntTime(el.getAttribute('data-v')); break;
      case 'ntWater': window.ntWater(el.getAttribute('data-v')); break;
      case 'notifEnable': window.notifEnable(); break;
      case 'bodyLog': window.bodyLog(); break;
      case 'builderStart': window.builderStart(); break;
      case 'bpAddDay': window.bpAddDay(); break;
      case 'bpAddEx': window.bpAddEx(el.getAttribute('data-v')); break;
      case 'bpPick': window.bpPick(el.getAttribute('data-v')); break;
      case 'bpBack': window.bpBack(); break;
      case 'bpDelEx': window.bpDelEx(el.getAttribute('data-v')); break;
      case 'bpDelDay': window.bpDelDay(+el.getAttribute('data-v')); break;
      case 'bpUp': window.bpUp(+el.getAttribute('data-v')); break;
      case 'bpSave': window.bpSave(); break;
      case 'bpMuscle': window.__bpMuscle = (window.__bpMuscle === el.getAttribute('data-v') ? null : el.getAttribute('data-v')); window.builderRender(); break;
      case 'goPrograms': window.go('programs'); break;
      case 'goWorkout': window.go('workout'); break;
      case 'goFood': window.go('food'); break;
      case 'startDay': window.startSession(window.todayDay(), window.getProgram() ? (S.lang === 'en' ? window.getProgram().en : window.getProgram().ar) : null); break;
      case 'startFree': window.startSession(null, null); break;
      case 'nextDayBtn': window.nextDay(); window.render(); break;
      case 'exInfo': window.exInfo(el.getAttribute('data-id')); break;
      case 'logSet': {
        var row = el.closest('.setrow');
        var w = +row.querySelector('.iw').value;
        var r = +row.querySelector('.ir').value;
        var rpeEl = row.querySelector('.irpe');
        var rpe = rpeEl && rpeEl.value ? +rpeEl.value : null;
        if (!r) { window.toast(window.L('اكتب عدد العدات', 'Enter the reps'), 'bad'); break; }
        window.logSet(+el.getAttribute('data-ei'), w || 0, r, rpe);
        break;
      }
      case 'delSet': window.removeSet(+el.getAttribute('data-ei'), +el.getAttribute('data-si')); break;
      case 'addSet': {
        var a = S.active, ei = +el.getAttribute('data-ei');
        if (a) { a.entries[ei].target.s = a.entries[ei].sets.length + 1; window.save(); window.render(); }
        break;
      }
      case 'entryMenu': window.entryMenu(+el.getAttribute('data-ei')); break;
      case 'ramp': window.rampSheet(+el.getAttribute('data-ei')); break;
      case 'plate': window.plateSheet(+el.getAttribute('data-w') || null); break;
      case 'addEx': window.PICK = { mode: 'session', i: null }; window.pickExercise(); break;
      case 'newCustom': window.openCustomForm(window.PICK && window.PICK.mode === 'session' ? 'session' : (window.PICK && window.PICK.mode === 'replace' ? 'replace' : 'day')); break;
      case 'saveCustom': window.saveCustom(el.getAttribute('data-cb')); break;
      case 'dayEdit': window.dayEditSheet(); break;
      case 'addToDayBtn': window.PICK = { mode: 'day', i: null }; window.pickExercise(); break;
      case 'replaceInDay': window.__replaceIdx = +el.getAttribute('data-i'); window.PICK = { mode: 'replace', i: +el.getAttribute('data-i') }; window.pickExercise(); break;
      case 'delFromDay': window.delFromDay(+el.getAttribute('data-i')); break;
      case 'replaceSession': {
        window.PICK = { mode: 'sessionReplace', i: +el.getAttribute('data-ei') };
        window.pickExercise(); break;
      }
      case 'pickEx': {
        var pid = el.getAttribute('data-id');
        var pm = (window.PICK && window.PICK.mode) || 'session';
        if (pm === 'day') window.addToDay(pid);
        else if (pm === 'replace') window.replaceInDay(window.PICK.i, pid);
        else if (pm === 'sessionReplace') window.replaceInSession(window.PICK.i, pid);
        else window.addEntry(pid);
        break;
      }
      case 'addToSession': window.addEntry(el.getAttribute('data-id')); break;
      case 'finish': window.finishSession(); break;
      case 'sessionSheet': window.sessionSheet(act.getAttribute('data-id')); break;
      case 'pickProgressEx': window.pickProgressEx(act.getAttribute('data-id')); break;
      case 'toggleSS': {
        var en = S.active.entries[+el.getAttribute('data-ei')];
        en.ss = !en.ss; window.save(); window.closeSheet(); window.render(); break;
      }
      case 'moveUp': {
        var i = +el.getAttribute('data-ei');
        if (i > 0) { var arr = S.active.entries; var t = arr[i]; arr[i] = arr[i - 1]; arr[i - 1] = t; window.save(); }
        window.closeSheet(); window.render(); break;
      }
      case 'delEntry': {
        S.active.entries.splice(+el.getAttribute('data-ei'), 1);
        window.save(); window.closeSheet(); window.render(); break;
      }
      case 'libM': window.LIB.m = el.getAttribute('data-v'); window.render(); break;
      case 'libEq': {
        var idx = ['all'].concat(window.EQUIPS.map(function (x) { return x.k; })).indexOf(window.LIB.eq);
        var arr2 = ['all'].concat(window.EQUIPS.map(function (x) { return x.k; }));
        window.LIB.eq = arr2[(idx + 1) % arr2.length];
        window.render(); break;
      }
      case 'startQuiz': window.startQuiz(); break;
      case 'setBudget':
        if (window.S.profile) { window.S.profile.budget = el.getAttribute('data-v'); window.save(); if (window.touch) window.touch('profile', 'me'); window.render(); }
        break;
      case 'addPart':
        window.addMissingParts([el.getAttribute('data-v')]);
        break;
      case 'addAllMissing':
        window.addMissingParts(null);
        break;
      case 'genDays':
        window.S.prefs = window.S.prefs || {};
        window.S.prefs.days = +el.getAttribute('data-v');
        window.save(); window.render();
        break;
      case 'genMake': {
        var pf = window.S.prefs || {};
        var pr = window.generateProgram({
          days: pf.days || 4,
          weak: pf.weak || [],
          block: window.currentBlock ? window.currentBlock() : 0
        });
        window.S.genProgram = pr;
        window.S.programId = 'gen';
        window.S.dayIdx = 0;
        window.save();
        if (window.touch) window.touch('profile', 'me');
        window.toast(window.L('برنامجك جاهز', 'Your program is ready'));
        window.render();
        break;
      }
      case 'genUse':
        if (window.S.genProgram) {
          window.S.programId = 'gen';
          window.S.dayIdx = 0;
          window.save();
          window.toast(window.L('اتفعّل', 'Activated'));
          window.go('workout');
        }
        break;
      case 'gateSubmit': window.gateSubmit(); break;
      case 'gateMode': window.__gateMode = el.getAttribute('data-v'); window.__gateErr = null; window.render(); break;
      case 'gateMagic': window.__gateMode = null; window.__gateSent = true; window.__gateEmail = (document.getElementById('gateEmail')||{}).value || ''; window.gateSend(); break;
      case 'gateSend': window.gateSend(); break;
      case 'gateResend': window.__gateSent = false; window.render(); setTimeout(window.gateSend, 60); break;
      case 'gateRestart': window.__gateSent = false; window.render(); break;
      case 'prefs': window.prefsStart(); break;
      case 'prefNext': window.prefsNext(); break;
      case 'prefBack': if (window.__pf && window.__pf.step > 0) { window.__pf.step--; window.prefsRender(); } break;
      case 'prefGoal': window.__pf.goal = el.getAttribute('data-v'); window.prefsRender(); break;
      case 'prefGender': window.__pf.gender = el.getAttribute('data-v'); window.prefsRender(); break;
      case 'prefActivity': window.__pf.activity = el.getAttribute('data-v'); window.prefsRender(); break;
      case 'prefMeals': window.__pf.meals = +el.getAttribute('data-v'); window.prefsRender(); break;
      case 'prefBudget': window.__pf.budget = el.getAttribute('data-v'); window.prefsRender(); break;
      case 'prefFood': {
        var pfk = el.getAttribute('data-v');
        var pst = window.__pf.disliked[pfk] ? 2 : (window.__pf.liked[pfk] ? 1 : 0);
        if (pst === 0) { window.__pf.liked[pfk] = 1; }
        else if (pst === 1) { delete window.__pf.liked[pfk]; window.__pf.disliked[pfk] = 1; }
        else { delete window.__pf.disliked[pfk]; }
        window.prefsRender();
        break;
      }
      case 'prefAllergy': {
        var pak = el.getAttribute('data-v');
        var pai = window.__pf.allergies.indexOf(pak);
        if (pai >= 0) window.__pf.allergies.splice(pai, 1); else window.__pf.allergies.push(pak);
        window.prefsRender();
        break;
      }
      case 'prefCook': window.__pf.cook = el.getAttribute('data-v'); window.prefsRender(); break;
      case 'prefWeak': {
        var pwk = el.getAttribute('data-v');
        var pwi = window.__pf.weak.indexOf(pwk);
        if (pwi >= 0) window.__pf.weak.splice(pwi, 1); else window.__pf.weak.push(pwk);
        window.prefsRender();
        break;
      }
      case 'prefTrainGoal': window.__pf.trainGoal = el.getAttribute('data-v'); window.prefsRender(); break;
      case 'prefAddCustom': {
        var pnm = window.prompt(window.L('اسم الأكلة اللي بتحبها', 'Your food name'));
        if (pnm) { window.__pf.custom.push(pnm.trim()); window.prefsRender(); }
        break;
      }
      case 'prefDelCustom': window.__pf.custom.splice(+el.getAttribute('data-v'), 1); window.prefsRender(); break;
      case 'setDayType':
        window.S.dayType = el.getAttribute('data-v');
        window.save();
        window.render();
        break;
      case 'openFoodSearch': window.openFoodSearch(''); break;
      case 'photoSheet': window.photoSheet(); break;
      case 'photoPick': window.photoPick(); break;
      case 'photoConfirm': window.photoConfirm(); break;
      case 'photoRetry': window.photoRetry(); break;
      case 'photoAddRow': window.photoAddRow(); break;
      case 'photoDel': window.photoDel(+act.getAttribute('data-i')); break;
      case 'photoKeySheet': window.photoKeySheet(); break;
      case 'photoKeySave': window.photoKeySave(); break;
      case 'photoKeyClear': window.photoKeyClear(); break;
      case 'foodPick': window.foodQtySheet(el.getAttribute('data-v')); break;
      case 'foodAdd': {
        var fk = el.getAttribute('data-v');
        var gi = document.getElementById('foodG');
        var grams = el.getAttribute('data-g') ? +el.getAttribute('data-g') : (gi ? +gi.value : 100);
        if (grams > 0) { window.logAdd(fk, grams); window.toast(window.L('اتضاف', 'Added')); }
        window.closeSheet(); window.render();
        break;
      }
      case 'foodCustom': window.foodCustomSheet(); break;
      case 'foodAddCustom': {
        var nm = (document.getElementById('cuName').value || '').trim();
        var kc = +document.getElementById('cuKcal').value || 0;
        var pr = +document.getElementById('cuP').value || 0;
        var gg = +document.getElementById('cuG').value || 0;
        if (!nm || !(gg > 0) || !(kc > 0)) { window.toast(window.L('اكتب الاسم والكالوري والكمية', 'Enter name, kcal and grams'), 'bad'); break; }
        var rest = Math.max(0, kc - pr * 4);
        window.logAdd(null, gg, { ar: nm, en: nm, p: pr, c: rest / 2 / 4, f: rest / 2 / 9 });
        window.closeSheet(); window.render(); window.toast(window.L('اتضاف', 'Added'));
        break;
      }
      case 'logDel': window.logDel(el.getAttribute('data-v')); window.render(); break;
      case 'setPre':
        if (window.S.profile) { window.S.profile.preSize = +el.getAttribute('data-v'); window.save(); if (window.touch) window.touch('profile', 'me'); window.render(); }
        break;
      case 'setMeals':
        if (window.S.profile) { window.S.profile.meals = +el.getAttribute('data-v'); window.save(); if (window.touch) window.touch('profile', 'me'); window.render(); }
        break;
      case 'editProfile': window.closeSheet(); window.startQuiz(S.profile); break;
      case 'openProfile': window.openProfile(); break;
      case 'pickPhoto': window.pickPhoto(); break;
      case 'removePhoto': window.removePhoto(); break;
      case 'makeCard': window.makeCard(); break;
      case 'shareCard': window.shareCard(); break;
      case 'downloadCard': window.downloadCard(); break;
      case 'qzSet': window.qzSet(el.getAttribute('data-k'), el.getAttribute('data-v')); break;
      case 'qzNext': window.qzNext(); break;
      case 'qzBack': window.QZ.step = Math.max(0, window.QZ.step - 1); window.paintQuiz(); break;
      case 'quizDone': window.closeSheet(); window.go('home'); break;
      case 'account': window.accountSheet(); break;
      case 'authSend': window.authSend(); break;
      case 'authVerify': window.authVerify(); break;
      case 'signOut': window.signOut(); break;
      case 'syncNow': window.syncNow(); break;
      case 'myProgram': window.myProgramSheet(); break;
      case 'doImport': window.doImport(); break;
      case 'importFile': window.importPersonalFile(); break;
      case 'usePersonal': window.usePersonal(); break;
      case 'removePersonal': window.removePersonal(); break;
      case 'progInfo': window.progInfo(el.getAttribute('data-id')); break;
      case 'useProgram': window.useProgram(el.getAttribute('data-id')); break;
      case 'useDay': window.useDay(el.getAttribute('data-id'), el.getAttribute('data-di')); break;
      case 'toggleLang': window.setLang(S.lang === 'ar' ? 'en' : 'ar'); break;
      case 'toggleGender': S.gender = S.gender === 'male' ? 'female' : 'male'; if (S.profile) S.profile.gender = S.gender; window.save(); window.openSettings(); break;
      case 'toggleUnits': S.units = S.units === 'kg' ? 'lb' : 'kg'; window.save(); window.openSettings(); break;
      case 'toggleAdv': S.advanced = !S.advanced; window.save(); window.openSettings(); break;
      case 'setRest': S.rest = +act.getAttribute('data-v'); window.save(); window.closeSheet(); if (window.startRest) window.startRest(S.rest); break;
      case 'restMinus': S.rest = Math.max(15, S.rest - 15); window.save(); window.openSettings(); break;
      case 'restPlus': S.rest = Math.min(600, S.rest + 15); window.save(); window.openSettings(); break;
      case 'barMinus': S.bar = Math.max(0, S.bar - 2.5); window.save(); window.openSettings(); break;
      case 'barPlus': S.bar = S.bar + 2.5; window.save(); window.openSettings(); break;
      case 'exportData': window.exportData(); break;
      case 'importData': window.importData(); break;
      case 'importConfirm': window.importConfirm(); break;
      case 'restorePrev': window.restorePrev(); break;
      case 'resetData':
        if (confirm(window.L('هتمسح كل التمارين والأرقام. متأكد؟', 'This clears every workout and record. Are you sure?'))) {
          localStorage.removeItem('docfit.v1');
          location.reload();
        }
        break;
      case 'calcPlates': window.calcPlates(); break;
      case 'plateToggle': {
        var i2 = +el.getAttribute('data-i');
        var pl = S.plates.slice();
        pl.splice(i2, 1);
        S.plates = pl; window.save(); window.plateSheet(+document.getElementById('pcW').value || null); break;
      }
      case 'installApp': if (window.__deferredPrompt) { window.__deferredPrompt.prompt(); } break;
    }
  });

  document.getElementById('sheet').addEventListener('click', function (ev) {
    if (ev.target === this) window.closeSheet();
  });

  /* ---------- language ---------- */
  window.setLang = function (l) {
    window.S.lang = l;
    window.save();
    window.applyLang();
    window.openSettings();
    window.render();
  };
  window.applyLang = function () {
    var ar = window.S.lang === 'ar';
    document.documentElement.lang = ar ? 'ar' : 'en';
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    document.getElementById('langBtn').textContent = ar ? 'EN' : 'ع';
    document.getElementById('brandName').textContent = 'Doc Fit';
    var labels = ar ? ['الرئيسية', 'تمرين', 'التمارين', 'أكلي', 'برامج', 'تطوري']
      : ['Home', 'Workout', 'Library', 'Food', 'Programs', 'Progress'];
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (b, i) {
      var t = b.querySelector('.tl'); if (t) t.textContent = labels[i];
    });
    var rp = document.getElementById('restPlus'), rs = document.getElementById('restSkip'), rl = document.getElementById('restLabel');
    if (rp) rp.textContent = ar ? '+30ث' : '+30s';
    if (rs) rs.textContent = ar ? 'تخطّي' : 'Skip';
    if (rl) rl.textContent = ar ? 'راحة' : 'Rest';
  };

  /* ---------- rest bar ---------- */
  document.getElementById('restPlus').addEventListener('click', function () { window.startRest((window.__restLeft || 30) + 30); });
  document.getElementById('restSkip').addEventListener('click', function () { window.stopRest(); });

  /* ---------- top buttons ---------- */
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t && t.getAttribute && t.getAttribute('data-logid')) {
      window.logSetGrams(t.getAttribute('data-logid'), +t.value);
      window.render();
    }
  });
  document.getElementById('gearBtn').addEventListener('click', function () { window.openSettings(); });
  var rp = document.getElementById('restPreset');
  if (rp) rp.addEventListener('click', function () { window.restPresets(); });
  var sd = document.getElementById('syncDot');
  if (sd) sd.addEventListener('click', function () { window.accountSheet(); });
  document.getElementById('langBtn').addEventListener('click', function () {
    window.S.lang = window.S.lang === 'ar' ? 'en' : 'ar';
    window.save(); window.applyLang(); window.render();
  });
  Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (b) {
    b.addEventListener('click', function () { window.go(b.getAttribute('data-tab')); });
  });

  /* ---------- install ---------- */
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    window.__deferredPrompt = e;
    document.getElementById('installBtn').classList.remove('hidden');
  });
  document.getElementById('installBtn').addEventListener('click', function () {
    if (window.__deferredPrompt) window.__deferredPrompt.prompt();
    else window.toast(window.L('من قائمة المتصفح: إضافة إلى الشاشة الرئيسية', 'From the browser menu: Add to Home Screen'));
  });

  /* ---------- boot ---------- */
  window.PICK = { mode: 'session', i: null };
  window.hydrateCustom();
  if (window.autoImportFromHash) window.autoImportFromHash();
  window.applyLang();
  window.go('home');
  try { if (window.refreshLogValues) window.refreshLogValues(); } catch (e) { }
  try { if (window.migrateHamam) window.migrateHamam(); } catch (e) { }
  /* ---------- لينك دعوة ---------- */
  function bootInvite() {
    var code = window.inviteFromUrl && window.inviteFromUrl();
    if (!code) return;
    if (window.loggedIn && window.loggedIn()) {
      window.rpc('redeem_invite', { p_code: code }, window.AUTH.token).then(function (r) {
        var out = String((r && r.body) || '').replace(/"/g, '').trim();
        window.toast(out === 'ok' ? window.L('تمام — بقيت مشرف', 'Done — you are an admin now')
          : window.L('الكود غلط أو انتهى أو اتستخدم', 'Wrong, expired or already used code'), out === 'ok' ? 'good' : 'bad');
      }).catch(function () { });
    } else {
      window.S.pendingInvite = code;
      if (window.save) window.save();
      setTimeout(function () { window.inviteSheet(code); }, 700);
    }
    try { history.replaceState(null, '', location.pathname); } catch (e) { }
  }

  bootInvite();
  var sd = document.getElementById('syncDot');
  if (sd) sd.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); if (window.syncTap) window.syncTap(); });
  if (!navigator.onLine && window.syncState) window.syncState('offline');

  if (!window.S.onboarded) setTimeout(function () {
    if (window.backendReady && window.backendReady() && window.loggedIn && !window.loggedIn()) return;
    window.startQuiz();
  }, 700);
  if (window.pickSessionFromHash && window.pickSessionFromHash()) {
    window.toast(window.L('دخلت على حسابك', 'Signed in'));
  }
  if (window.loggedIn && window.loggedIn()) { window.syncState(navigator.onLine ? 'idle' : 'offline'); setTimeout(function () { window.syncNow(true); }, 1200); }
  else if (window.syncState) window.syncState('idle');

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { });
    });
  }
})();
