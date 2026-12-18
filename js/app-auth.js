/* ===== الحساب: إيميل + كود ٦ أرقام (بدون باسورد) ===== */
(function () {
  'use strict';

  /* إعدادات الخدمة — بتتحط لما المشروع يبقى جاهز */
  window.DF_BACKEND = window.DF_BACKEND || { url: '', key: '' };
  window.backendReady = function () {
    return !!(window.DF_BACKEND && window.DF_BACKEND.url && window.DF_BACKEND.key);
  };

  function api(path) { return window.DF_BACKEND.url.replace(/\/$/, '') + path; }
  function hdr(auth) {
    var h = { 'apikey': window.DF_BACKEND.key, 'Content-Type': 'application/json' };
    if (auth) h['Authorization'] = 'Bearer ' + auth;
    return h;
  }

  window.AUTH = window.S.auth || null;
  window.saveAuth = function () {
    window.S.auth = window.AUTH;
    window.save();
  };
  window.loggedIn = function () { return !!(window.AUTH && window.AUTH.token && (window.AUTH.email || window.AUTH.uid)); };

  /* ---------- الإيميل أو رقم التليفون ---------- */
  window.normalizeId = function (raw) {
    var v = String(raw || '').trim();
    if (v.indexOf('@') > 0) return { email: v.toLowerCase(), display: v.toLowerCase(), kind: 'email' };
    var digits = v.replace(/[^0-9]/g, '');
    if (digits.length < 8) return null;
    if (digits.indexOf('00') === 0) digits = digits.slice(2);
    if (digits.indexOf('20') === 0) digits = digits;
    else if (digits.charAt(0) === '0') digits = '20' + digits.slice(1);
    else if (digits.charAt(0) === '1') digits = '20' + digits;
    if (digits.length !== 12) return { error: 'phone' };   // 20 + ١٠ أرقام
    return { email: digits + '@docfit.local', display: '+' + digits, kind: 'phone' };
  };

  window.signUpAccount = function (email, password, display) {
    if (!window.backendReady()) return Promise.reject(new Error('no-backend'));
    return fetch(api('/auth/v1/signup'), {
      method: 'POST', headers: hdr(),
      body: JSON.stringify({ email: email, password: password, data: { display: display } })
    }).then(function (r) {
      return r.json().then(function (j) {
        if (!r.ok) throw new Error((j && (j.msg || j.error_description || j.message)) || 'signup-failed');
        if (!j.access_token) return window.signInPassword(email, password);
        window.AUTH = { email: email, token: j.access_token, refresh: j.refresh_token, uid: (j.user && j.user.id) || null, at: Date.now() };
        window.saveAuth();
        return window.AUTH;
      });
    });
  };

  /* ---------- دخول بالباسورد ---------- */
  window.signInPassword = function (email, password) {
    if (!window.backendReady()) return Promise.reject(new Error('no-backend'));
    return fetch(api('/auth/v1/token?grant_type=password'), {
      method: 'POST', headers: hdr(),
      body: JSON.stringify({ email: email, password: password })
    }).then(function (r) {
      return r.json().then(function (j) {
        if (!r.ok || !j.access_token) throw new Error((j && (j.error_description || j.msg)) || 'bad-login');
        return j;
      });
    }).then(function (j) {
      window.AUTH = { email: email, token: j.access_token, refresh: j.refresh_token, uid: (j.user && j.user.id) || null, at: Date.now() };
      window.saveAuth();
      return window.AUTH;
    });
  };

  window.rpc = function (fn, args, token) {
    if (!window.backendReady()) return Promise.reject(new Error('no-backend'));
    return fetch(api('/rest/v1/rpc/' + fn), {
      method: 'POST', headers: hdr(token || (window.AUTH && window.AUTH.token) || null),
      body: JSON.stringify(args || {})
    }).then(function (r) { return r.text().then(function (t) { return { ok: r.ok, body: t }; }); });
  };

  /* أول مرة: اعمل حساب وباسورد (من غير إيميل تأكيد) */
  window.createAccount = function (email, password, owner) {
    var fn = owner ? 'owner_claim' : 'app_signup';
    return window.rpc(fn, { p_email: email, p_password: password }).then(function (res) {
      var out = (res.body || '').replace(/"/g, '');
      if (out !== 'ok') throw new Error(out || 'failed');
      return window.signInPassword(email, password);
    });
  };

  window.changePassword = function (oldP, newP) {
    return window.rpc('change_password', { p_old: oldP, p_new: newP }).then(function (r) {
      var out = (r.body || '').replace(/"/g, '').trim();
      if (out === 'ok') return true;
      if (out === 'bad_old') throw new Error('bad_old');
      if (out === 'weak') throw new Error('weak');
      throw new Error(out || 'failed');
    });
  };

  window.passSheet = function () {
    var h = '<h3>' + window.L('تغيير الباسورد', 'Change password') + '</h3>' +
      '<div class="tiny muted" style="margin:4px 0 10px">' + window.L('اكتب الباسورد القديم والجديد.', 'Enter your old and new password.') + '</div>' +
      '<input id="pwOld" type="password" placeholder="' + window.L('الباسورد القديم', 'Old password') + '">' +
      '<input id="pwNew" type="password" placeholder="' + window.L('الباسورد الجديد (٦ حروف+)', 'New password (6+)') + '" style="margin-top:8px">' +
      '<input id="pwNew2" type="password" placeholder="' + window.L('الجديد تاني', 'New password again') + '" style="margin-top:8px">' +
      '<button class="btn primary big" style="margin-top:10px" data-act="passSave">' + window.L('احفظ', 'Save') + '</button>';
    window.sheet(h);
  };

  window.passSave = function () {
    var o = (document.getElementById('pwOld') || {}).value || '';
    var n = (document.getElementById('pwNew') || {}).value || '';
    var n2 = (document.getElementById('pwNew2') || {}).value || '';
    if (n.length < 6) { window.toast(window.L('الباسورد الجديد ٦ حروف على الأقل', 'New password needs 6+ characters'), 'bad'); return; }
    if (n !== n2) { window.toast(window.L('الجديد مش زي بعضه', 'New passwords do not match'), 'bad'); return; }
    window.changePassword(o, n).then(function () {
      window.closeSheet();
      window.toast(window.L('الباسورد اتغير', 'Password changed'));
    }).catch(function (e) {
      window.toast(e.message === 'bad_old' ? window.L('الباسورد القديم غلط', 'Old password is wrong') : window.L('مش قادر أغيره دلوقتي', 'Could not change it'), 'bad');
    });
  };

  /* ---------- إرسال الكود ---------- */
  window.sendOtp = function (email) {
    if (!window.backendReady()) return Promise.reject(new Error('no-backend'));
    return fetch(api('/auth/v1/otp'), {
      method: 'POST',
      headers: hdr(),
      body: JSON.stringify({ email: email, create_user: true })
    }).then(function (r) {
      if (!r.ok) return r.text().then(function (t) { throw new Error(t || 'otp-failed'); });
      return true;
    });
  };

  /* ---------- التحقق من الكود ---------- */
  window.verifyOtp = function (email, token) {
    if (!window.backendReady()) return Promise.reject(new Error('no-backend'));
    return fetch(api('/auth/v1/verify'), {
      method: 'POST',
      headers: hdr(),
      body: JSON.stringify({ type: 'email', email: email, token: token })
    }).then(function (r) {
      if (!r.ok) return r.text().then(function (t) { throw new Error(t || 'verify-failed'); });
      return r.json();
    }).then(function (j) {
      window.AUTH = {
        email: email,
        token: j.access_token,
        refresh: j.refresh_token,
        uid: (j.user && j.user.id) || null,
        at: Date.now()
      };
      window.saveAuth();
      return window.AUTH;
    });
  };

  window.signOut = function () {
    window.AUTH = null;
    window.saveAuth();
    if (window.S.sync) { window.S.sync = { last: null }; window.save(); }
    window.toast(window.L('اتسجلت خروج', 'Signed out'));
    window.render();
  };

  /* ---------- لو رجع من لينك الإيميل (بديل للكود) ---------- */
  window.pickSessionFromHash = function () {
    var h = location.hash || '';
    if (!/access_token=/.test(h)) return false;
    var p = {};
    h.replace(/^#/, '').split('&').forEach(function (kv) {
      var i = kv.indexOf('=');
      if (i > 0) p[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1));
    });
    if (!p.access_token) return false;
    var j = {};
    try {
      var b = p.access_token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      j = JSON.parse(decodeURIComponent(escape(atob(b + '==='.slice((b.length + 3) % 4)))));
    } catch (e) {}
    window.AUTH = {
      email: p.email || j.email || (window.AUTH && window.AUTH.email) || '',
      token: p.access_token,
      refresh: p.refresh_token || null,
      uid: p.user_id || j.sub || null,
      at: Date.now()
    };
    window.saveAuth();
    history.replaceState(null, '', location.pathname + location.search);
    return true;
  };

  /* ---------- شاشة الدخول الإجباري ---------- */
  window.renderGate = function () {
    var L = window.L;
    var mode = window.__gateMode || 'in';
    var busy = window.__gateBusy;
    var err = window.__gateErr ? '<div class="tiny" style="color:var(--red);text-align:center;margin-top:10px">' + window.__gateErr + '</div>' : '';
    var up = mode === 'up';
    return '<div style="min-height:100vh;display:flex;flex-direction:column;justify-content:center;padding:26px 22px">' +
      '<div class="brand" style="justify-content:center;margin-bottom:16px"><span class="logo">' +
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19v-5"/><path d="M10 19v-9"/><path d="M16 19V7"/><path d="M14 5h5v5"/></svg></span>' +
      '<span style="font-size:20px">Doc Fit</span></div>' +
      '<h1 style="text-align:center;font-size:23px">' + (up ? L('اعمل حسابك', 'Create your account') : L('ادخل لحسابك', 'Sign in')) + '</h1>' +
      '<div class="tiny muted center" style="margin:8px 0 14px">' + L('الإيميل أو رقم تليفونك + باسورد. بياناتك بتتحفظ على حسابك وتفضل معاك.', 'Your email or phone number plus a password. Your data stays on your account.') + '</div>' +
      (up ? '<input id="gateName" type="text" autocomplete="name" placeholder="' + L('اسمك', 'Your name') + '" style="text-align:center;margin-bottom:10px">' : '') +
      '<input id="gateId" type="text" inputmode="email" autocomplete="username" placeholder="' + L('الإيميل أو رقم التليفون', 'Email or phone number') + '" style="text-align:center">' +
      '<input id="gatePass" type="password" autocomplete="' + (up ? 'new-password' : 'current-password') + '" placeholder="' + L('الباسورد', 'Password') + '" style="text-align:center;margin-top:10px">' +
      (up ? '<input id="gatePass2" type="password" autocomplete="new-password" placeholder="' + L('اكتب الباسورد تاني', 'Confirm password') + '" style="text-align:center;margin-top:10px">' : '') +
      '<button class="btn primary big" style="margin-top:14px" data-act="gateSubmit">' + (busy ? '...' : (up ? L('إنشاء حساب', 'Create account') : L('دخول', 'Sign in'))) + '</button>' +
      '<button class="btn big ghost" style="margin-top:10px" data-act="gateMode" data-v="' + (up ? 'in' : 'up') + '">' +
        (up ? L('عندي حساب — دخول', 'I already have an account') : L('أول مرة؟ اعمل حساب', 'First time? Create an account')) + '</button>' + err +
      '<div class="foot" style="margin-top:22px">' + L('إعداد: Dr/Youssef Osama', 'Made by Dr/Youssef Osama') + '<br>' +
      L('الباسورد ٦ حروف على الأقل.', 'Password must be 6+ characters.') + '</div></div>';
  };

  window.gateSendCode = function () {
    var e = ((document.getElementById('gateEmail') || {}).value || '').trim();
    window.__gateErr = null;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) { window.__gateErr = window.L('اكتب إيميل صحيح', 'Enter a valid email'); window.render(); return; }
    window.__gateEmail = e;
    window.__gateBusy = true; window.render();
    window.sendOtp(e).then(function () {
      window.__gateBusy = false; window.__gateMode = 'verify'; window.render();
    }).catch(function () {
      window.__gateBusy = false;
      window.__gateErr = window.L('مش قادر أبعت الكود دلوقتي — جرّب الباسورد', 'Could not send the code — try the password instead');
      window.render();
    });
  };

  window.gateVerify = function () {
    var c = ((document.getElementById('gateCode') || {}).value || '').replace(/\D/g, '');
    window.__gateErr = null;
    if (c.length < 6) { window.__gateErr = window.L('الكود ٦ أرقام', 'The code is 6 digits'); window.render(); return; }
    window.__gateBusy = true; window.render();
    window.verifyOtp(window.__gateEmail, c).then(function () {
      window.__gateBusy = false; window.__gateMode = null; window.__gateErr = null;
      window.render();
      if (window.syncNow) window.syncNow();
    }).catch(function () {
      window.__gateBusy = false;
      window.__gateErr = window.L('الكود غلط أو انتهى — اطلب واحد جديد', 'Wrong or expired code — request a new one');
      window.render();
    });
  };

  window.gateSubmit = function () {
    var idv = ((document.getElementById('gateId') || {}).value || '').trim();
    var p = ((document.getElementById('gatePass') || {}).value || '');
    var p2 = ((document.getElementById('gatePass2') || {}).value || '');
    var up = window.__gateMode === 'up';
    var L = window.L;
    window.__gateErr = null;
    var nm = ((document.getElementById('gateName') || {}).value || '').trim();
    var norm = window.normalizeId(idv);
    if (up && nm.length < 2) {
      window.__gateErr = L('اكتب اسمك', 'Enter your name');
      window.render();
      return;
    }
    if (!norm) { window.__gateErr = L('اكتب إيميل صحيح أو رقم تليفون', 'Enter a valid email or phone number'); window.render(); return; }
    if (norm.error === 'phone') { window.__gateErr = L('رقم التليفون لازم ١١ رقم زي 01012345678', 'Phone must be 11 digits, e.g. 01012345678'); window.render(); return; }
    if (p.length < 6) { window.__gateErr = L('الباسورد ٦ حروف على الأقل', 'Password must be 6+ characters'); window.render(); return; }
    if (up && p !== p2) { window.__gateErr = L('الباسوردين مش زي بعض', 'Passwords do not match'); window.render(); return; }
    window.__gateBusy = true; window.render();
    var job = up
      ? window.signUpAccount(norm.email, p, nm || norm.display).then(function (a) {
          window.S.profile = window.S.profile || {};
          window.S.profile.name = nm || norm.display;
          if (window.save) window.save();
          return window.rpc('claim_admin', {}, a.token).catch(function () { return null; }).then(function () { return a; });
        })
      : window.signInPassword(norm.email, p);
    job.then(function () {
      window.__gateBusy = false; window.__gateMode = null; window.__gateErr = null;
      window.rpc('note_login', {}, window.AUTH.token).catch(function () { });
      if (window.S && window.S.pendingInvite) {
        var pc = window.S.pendingInvite;
        window.S.pendingInvite = null; if (window.save) window.save();
        window.rpc('redeem_invite', { p_code: pc }, window.AUTH.token).then(function (r) {
          var out = String((r && r.body) || '').replace(/"/g, '').trim();
          window.toast(out === 'ok' ? L('تمام — بقيت مشرف', 'Done — you are an admin now')
            : L('الكود غلط أو انتهى أو اتستخدم', 'Wrong, expired or already used code'), out === 'ok' ? 'good' : 'bad');
        }).catch(function () { });
      }
      window.render();
      if (window.syncNow) window.syncNow();
    }).catch(function (err) {
      window.__gateBusy = false;
      var m = String((err && err.message) || '');
      if (/already|registered|exists/i.test(m)) window.__gateErr = L('الرقم/الإيميل ده مستخدم قبل كده — جرّب تدخل', 'That email/number is already registered — try signing in');
      else if (/invalid|bad-login|credentials/i.test(m)) window.__gateErr = L('الباسورد غلط', 'Wrong password');
      else if (/weak|short/i.test(m)) window.__gateErr = L('الباسورد قصير', 'Password too short');
      else window.__gateErr = L('مش قادر أدخل دلوقتي — جرّب تاني', 'Could not sign in — try again');
      window.render();
    });
  };

  window.inviteSheet = function (prefill) {
    window.sheet('<h3>' + window.L('كود الدعوة', 'Invite code') + '</h3>' +
      '<div class="tiny muted" style="margin:6px 0 10px">' + window.L('الكود اللي وصلك من صاحب التطبيق.', 'The code you received from the app owner.') + '</div>' +
      '<input id="inviteIn" value="' + (prefill || '') + '" placeholder="DFP-XXXX" dir="ltr" style="text-align:center;font-family:monospace;font-size:20px">' +
      '<button class="btn primary big" style="margin-top:10px" data-act="inviteRedeem">' + window.L('تفعيل الكود', 'Activate') + '</button>');
  };

  /* لينك دعوة: /?invite=DFP-XXXX */
  window.inviteFromUrl = function () {
    try {
      var m = /[?&]invite=([A-Za-z0-9\-]+)/.exec(location.search || '');
      if (!m) return null;
      var code = decodeURIComponent(m[1]).toUpperCase();
      if (!/^DFP-[A-Z0-9]{4}$/.test(code)) return null;
      return code;
    } catch (e) { return null; }
  };

  window.inviteRedeem = function () {
    var code = ((document.getElementById('inviteIn') || {}).value || '').trim();
    if (!code) { window.toast(window.L('اكتب الكود', 'Enter the code'), 'bad'); return; }
    if (!window.loggedIn()) { window.toast(window.L('اعمل حسابك الأول وبعدين فعّل الكود', 'Create your account first, then activate the code'), 'bad'); return; }
    window.rpc('redeem_invite', { p_code: code }, window.AUTH.token).then(function (r) {
      var out = (r.body || '').replace(/"/g, '').trim();
      if (out === 'ok') {
        window.closeSheet();
        window.toast(window.L('تمام — بقيت مشرف', 'Done — you are an admin now'));
      } else if (out === 'invalid') {
        window.toast(window.L('الكود غلط أو انتهى أو اتستخدم', 'Wrong, expired or already used code'), 'bad');
      } else {
        window.toast(window.L('مش قادر أفعّل الكود', 'Could not activate the code'), 'bad');
      }
    }).catch(function () { window.toast(window.L('مش قادر أفعّل الكود', 'Could not activate the code'), 'bad'); });
  };

  window.accountSheet = function () {
    if (!window.backendReady()) {
      window.sheet('<div class="row between"><h3>' + window.L('الحساب والمزامنة', 'Account and sync') + '</h3>' +
        '<button class="iconbtn ghost" data-act="closeSheet">✕</button></div>' +
        '<div class="card tight" style="margin-top:10px"><b>' + window.L('لسه مش متفعل', 'Not switched on yet') + '</b>' +
        '<div class="tiny muted" style="margin-top:4px">' + window.L('المزامنة محتاجة سيرفر. التطبيق شغال عادي على جهازك دلوقتي، وأول ما السيرفر يتظبط هتقدر تسجل بإيميلك وتلاقي كل بياناتك على أي جهاز.', 'Sync needs a server. The app works on this device for now; once the server is set up you can sign in with your email and get your data on any device.') + '</div></div>' +
        '<div class="tiny dim2" style="margin-top:10px">' + window.L('كل بياناتك الحالية على جهازك وهتترفع لحسابك أول ما تدخل.', 'Everything you have now stays on this device and uploads to your account when you sign in.') + '</div>');
      return;
    }
    if (window.loggedIn()) {
      window.sheet('<div class="row between"><h3>' + window.L('الحساب', 'Account') + '</h3>' +
        '<button class="iconbtn ghost" data-act="closeSheet">✕</button></div>' +
        '<div class="card tight" style="margin-top:10px"><b>' + window.AUTH.email + '</b>' +
        '<div class="tiny muted" style="margin-top:4px">' + window.L('بياناتك بتتزامن على حسابك ده.', 'Your data syncs to this account.') + '</div>' +
        '<div class="tiny dim2" style="margin-top:6px">' + (window.S.sync && window.S.sync.last ? window.L('آخر مزامنة: ', 'Last sync: ') + window.dateLbl(new Date(window.S.sync.last).toISOString()) : window.L('لسه مزامنتش', 'Not synced yet')) + '</div></div>' +
        '<button class="btn big" style="margin-top:10px" data-act="syncNow">' + window.L('زامن دلوقتي', 'Sync now') + '</button>' +
        '<button class="btn big danger" style="margin-top:8px" data-act="signOut">' + window.L('تسجيل خروج', 'Sign out') + '</button>');
      return;
    }
    window.sheet('<div class="row between"><h3>' + window.L('تسجيل الدخول', 'Sign in') + '</h3>' +
      '<button class="iconbtn ghost" data-act="closeSheet">✕</button></div>' +
      '<div class="tiny muted" style="margin-top:8px">' + window.L('اكتب إيميلك وهنبعتلك كود ٦ أرقام. مفيش باسورد.', 'Enter your email and we will send a 6-digit code. No password.') + '</div>' +
      '<input id="authEmail" type="email" inputmode="email" placeholder="you@example.com" style="margin-top:10px">' +
      '<button class="btn primary big" style="margin-top:10px" data-act="authSend">' + window.L('ابعت الكود', 'Send code') + '</button>' +
      '<div class="tiny dim2" style="margin-top:12px">' + window.L('بإيميلك بس، ومفيش أي كلمة سر تتخزن في التطبيق.', 'Email only; no password is stored in the app.') + '</div>');
  };

  window.authSend = function () {
    var el = document.getElementById('authEmail');
    var email = (el && el.value || '').trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      window.toast(window.L('اكتب إيميل صحيح', 'Enter a valid email'), 'bad');
      return;
    }
    window.__authEmail = email;
    window.sheet('<h3>' + window.L('بيبعت…', 'Sending…') + '</h3>');
    window.sendOtp(email).then(function () {
      window.authCodeSheet(email);
    }).catch(function (e) {
      window.toast(window.L('مش قادر أبعت الكود دلوقتي', 'Could not send the code'), 'bad');
      window.accountSheet();
    });
  };

  window.authCodeSheet = function (email) {
    window.sheet('<div class="row between"><h3>' + window.L('اكتب الكود', 'Enter the code') + '</h3>' +
      '<button class="iconbtn ghost" data-act="closeSheet">✕</button></div>' +
      '<div class="tiny muted" style="margin-top:8px">' + window.L('بعتنا كود ٦ أرقام على ', 'We sent a 6-digit code to ') + '<b>' + email + '</b></div>' +
      '<input id="authCode" type="tel" inputmode="numeric" maxlength="6" placeholder="••••••" style="margin-top:10px;text-align:center;letter-spacing:8px;font-size:22px;font-weight:800">' +
      '<button class="btn primary big" style="margin-top:10px" data-act="authVerify">' + window.L('دخول', 'Sign in') + '</button>' +
      '<button class="btn big ghost" style="margin-top:8px" data-act="authSend">' + window.L('ابعته تاني', 'Resend') + '</button>');
    setTimeout(function () {
      var c = document.getElementById('authCode');
      if (c) {
        c.focus();
        c.addEventListener('input', function () {
          if (this.value.replace(/\D/g, '').length === 6) window.authVerify();
        });
      }
    }, 150);
  };

  window.authVerify = function () {
    var el = document.getElementById('authCode');
    var code = (el && el.value || '').replace(/\D/g, '');
    if (code.length !== 6) { window.toast(window.L('الكود ٦ أرقام', 'The code is 6 digits'), 'bad'); return; }
    window.verifyOtp(window.__authEmail || '', code).then(function () {
      window.closeSheet();
      window.toast(window.L('دخلت على حسابك', 'Signed in'));
      if (window.syncNow) window.syncNow(true);
      window.render();
    }).catch(function () {
      window.toast(window.L('الكود مش صح أو انتهى', 'Code is wrong or expired'), 'bad');
    });
  };
})();
