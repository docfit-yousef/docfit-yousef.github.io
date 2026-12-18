/* ===== الصورة الشخصية + كارت التقدم ===== */
(function () {
  'use strict';

  window.avatarHTML = function (size) {
    var s = size || 44;
    var st = 'width:' + s + 'px;height:' + s + 'px;border-radius:50%;object-fit:cover;flex:none;border:1px solid rgba(255,255,255,.12)';
    if (window.S.photo) return '<img src="' + window.S.photo + '" style="' + st + '" alt="">';
    var letter = window.S.lang === 'en' ? 'Y' : 'ي';
    return '<div style="' + st + ';display:grid;place-items:center;background:rgba(200,242,78,.14);color:var(--acc);font-weight:800;font-size:' + Math.round(s * 0.38) + 'px">' + letter + '</div>';
  };

  function resize(file, max, cb) {
    var fr = new FileReader();
    fr.onload = function () {
      var img = new Image();
      img.onload = function () {
        var w = img.width, h = img.height;
        var scale = Math.min(1, max / Math.max(w, h));
        var cw = Math.round(w * scale), ch = Math.round(h * scale);
        var c = document.createElement('canvas');
        c.width = cw; c.height = ch;
        c.getContext('2d').drawImage(img, 0, 0, cw, ch);
        cb(c.toDataURL('image/jpeg', 0.82));
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  }

  window.pickPhoto = function () {
    var inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = 'image/*';
    inp.onchange = function () {
      var f = inp.files[0];
      if (!f) return;
      resize(f, 900, function (data) {
        try {
          window.S.photo = data;
          window.save();
          window.toast(window.L('اتحفظت صورتك', 'Photo saved'));
          window.openProfile();
          window.render();
        } catch (e) {
          window.toast(window.L('الصورة كبيرة أوي', 'That photo is too large'), 'bad');
        }
      });
    };
    inp.click();
  };

  window.removePhoto = function () {
    window.S.photo = null;
    window.save();
    window.openProfile();
    window.render();
  };

  window.openProfile = function () {
    var p = window.S.profile || {};
    var h = '<div class="row between"><h3>' + window.L('بروفايلي', 'My profile') + '</h3>' +
      '<button class="iconbtn ghost" data-act="closeSheet">✕</button></div>' +
      '<div class="row" style="gap:14px;margin:12px 0 4px">' + window.avatarHTML(76) +
      '<div><b style="font-size:16px">Dr/Youssef Osama</b>' +
      '<div class="tiny muted">' + (p.weight ? window.fmt(p.weight) + ' ' + window.L('كجم', 'kg') + ' · ' + window.fmt(p.height) + ' ' + window.L('سم', 'cm') : window.L('كمّل بياناتك من الإعدادات', 'Add your details in settings')) + '</div>' +
      '<div class="row" style="gap:8px;margin-top:8px">' +
      '<button class="btn tiny" data-act="pickPhoto">' + window.L('صورة', 'Photo') + '</button>' +
      (window.S.photo ? '<button class="btn tiny ghost" data-act="removePhoto">' + window.L('امسح', 'Remove') + '</button>' : '') +
      '</div></div></div>' +
      '<div class="sep"></div>' +
      '<div class="tiny muted">' + window.L('جملة تحبها تتحط على كارت تقدمك (زي اللي على التيشيرت)', 'A line you want on your progress card') + '</div>' +
      '<textarea id="capInput" rows="2" style="margin-top:6px" placeholder="' + window.L('مثال: أسبوع ورا أسبوع، مفيش رجوع', 'e.g. Week after week, no going back') + '">' + (window.S.caption || '') + '</textarea>' +
      '<div class="row" style="gap:8px;margin-top:12px">' +
      '<button class="btn primary" style="flex:1" data-act="makeCard">' + window.L('اعمل كارت التقدم', 'Make progress card') + '</button>' +
      '</div>' +
      '<div class="tiny dim2" style="margin-top:10px">' + window.L('صورتك وجملتك محفوظين على جهازك بس.', 'Your photo and line stay on your device only.') + '</div>';
    window.sheet(h);
  };

  window.saveCaption = function () {
    var el = document.getElementById('capInput');
    if (el) { window.S.caption = el.value; window.save(); }
  };

  /* ---------- progress card ---------- */
  function drawCard() {
    var W = 1080, H = 1350;
    var c = document.createElement('canvas');
    c.width = W; c.height = H;
    var x = c.getContext('2d');
    var ar = window.S.lang !== 'en';

    // background
    var g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#12151a');
    g.addColorStop(0.55, '#0b0d10');
    g.addColorStop(1, '#0a0c0e');
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    // accent glow
    var rg = x.createRadialGradient(W * 0.82, -60, 40, W * 0.82, -60, 760);
    rg.addColorStop(0, 'rgba(200,242,78,.22)');
    rg.addColorStop(1, 'rgba(200,242,78,0)');
    x.fillStyle = rg;
    x.fillRect(0, 0, W, H);

    // header
    x.fillStyle = '#c8f24e';
    x.beginPath();
    x.roundRect ? x.roundRect(72, 64, 46, 46, 13) : x.rect(72, 64, 46, 46);
    x.fill();
    x.fillStyle = '#0f1400';
    x.font = '800 26px -apple-system, "Segoe UI", Tahoma, Arial';
    x.textAlign = 'center';
    x.fillText('DF', 95, 96);
    x.textAlign = 'left';
    x.fillStyle = '#eef1f6';
    x.font = '800 30px -apple-system, "Segoe UI", Tahoma, Arial';
    x.fillText('Doc Fit', 136, 99);

    // photo
    var px = W / 2, py = 400, pr = 190;
    if (window.S.photo) {
      var img = new Image();
      img.src = window.S.photo;
      if (img.complete) {
        x.save();
        x.beginPath(); x.arc(px, py, pr, 0, Math.PI * 2); x.closePath(); x.clip();
        var sc = Math.max((pr * 2) / img.width, (pr * 2) / img.height);
        var dw = img.width * sc, dh = img.height * sc;
        x.drawImage(img, px - dw / 2, py - dh / 2, dw, dh);
        x.restore();
        x.beginPath(); x.arc(px, py, pr, 0, Math.PI * 2);
        x.lineWidth = 6; x.strokeStyle = 'rgba(200,242,78,.85)'; x.stroke();
      }
    } else {
      x.beginPath(); x.arc(px, py, pr, 0, Math.PI * 2);
      x.fillStyle = 'rgba(200,242,78,.12)'; x.fill();
      x.lineWidth = 6; x.strokeStyle = 'rgba(200,242,78,.5)'; x.stroke();
      x.fillStyle = '#c8f24e';
      x.font = '800 104px -apple-system, "Segoe UI", Tahoma, Arial';
      x.textAlign = 'center';
      x.fillText('DF', px, py + 36);
    }

    // name
    x.textAlign = 'center';
    x.fillStyle = '#f2f4f7';
    x.font = '800 52px -apple-system, "Segoe UI", Tahoma, Arial';
    x.fillText('Dr/Youssef Osama', px, 690);

    // caption (wrapped)
    var cap = (window.S.caption || '').trim();
    if (cap) {
      x.fillStyle = 'rgba(200,242,78,.92)';
      x.font = '600 34px -apple-system, "Segoe UI", Tahoma, Arial';
      var words = cap.split(/\s+/);
      var lines = [], line = '';
      var maxW = W - 200;
      for (var i = 0; i < words.length; i++) {
        var test = line ? line + ' ' + words[i] : words[i];
        if (x.measureText(test).width > maxW && line) { lines.push(line); line = words[i]; }
        else line = test;
      }
      if (line) lines.push(line);
      lines = lines.slice(0, 3);
      lines.forEach(function (ln, idx) { x.fillText(ln, px, 762 + idx * 48); });
    }

    // stats
    var wk = window.weekVolume(window.weekStart());
    var wkS = window.S.sessions.filter(function (s) { return new Date(s.date) >= window.weekStart(); }).length;
    var prs = Object.keys(window.S.prs).length;
    var y0 = 985;
    x.fillStyle = 'rgba(154,163,176,.75)';
    x.font = '700 20px -apple-system, "Segoe UI", Tahoma, Arial';
    x.fillText(window.L('الأسبوع ده', 'THIS WEEK'), px, y0 - 78);
    var cols = [
      { v: window.fmt(wk), l: window.L('حجم الأسبوع (كجم)', 'Week volume (kg)') },
      { v: String(wkS), l: window.L('تمرينات الأسبوع', 'Sessions this week') },
      { v: String(prs), l: window.L('أرقام قياسية', 'Personal records') }
    ];
    var cw = (W - 144) / 3;
    cols.forEach(function (col, i) {
      var cx = 72 + cw * i + cw / 2;
      x.fillStyle = '#f2f4f7';
      x.font = '800 46px -apple-system, "Segoe UI", Tahoma, Arial';
      x.fillText(col.v, cx, y0);
      x.fillStyle = 'rgba(154,163,176,.95)';
      x.font = '500 21px -apple-system, "Segoe UI", Tahoma, Arial';
      x.fillText(col.l, cx, y0 + 36);
    });
    // divider + footer
    x.strokeStyle = 'rgba(255,255,255,.08)';
    x.lineWidth = 1;
    x.beginPath(); x.moveTo(72, y0 + 70); x.lineTo(W - 72, y0 + 70); x.stroke();
    x.fillStyle = 'rgba(107,116,130,.95)';
    x.font = '600 22px -apple-system, "Segoe UI", Tahoma, Arial';
    x.fillText(window.L('إعداد: Dr/Youssef Osama', 'Built by Dr/Youssef Osama'), px, y0 + 120);
    return c;
  }

  window.makeCard = function () {
    window.saveCaption();
    var c = drawCard();
    var url = c.toDataURL('image/png');
    var h = '<div class="row between"><h3>' + window.L('كارت تقدمك', 'Your progress card') + '</h3>' +
      '<button class="iconbtn ghost" data-act="closeSheet">✕</button></div>' +
      '<img src="' + url + '" style="width:100%;border-radius:16px;margin-top:10px;border:1px solid var(--line)">' +
      '<div class="row" style="gap:8px;margin-top:12px">' +
      '<button class="btn primary" style="flex:1" data-act="shareCard">' + window.L('شارك', 'Share') + '</button>' +
      '<button class="btn" style="flex:1" data-act="downloadCard">' + window.L('نزّل', 'Download') + '</button></div>' +
      '<div class="tiny dim2" style="margin-top:8px">' + window.L('لو الشير مش شغال على جهازك، نزّل الصورة وارفعها في أي مكان.', 'If sharing is not available, download the image and post it anywhere.') + '</div>';
    window.__cardURL = url;
    window.sheet(h);
  };

  window.shareCard = function () {
    if (!window.__cardURL) return;
    try {
      var bin = atob(window.__cardURL.split(',')[1]);
      var arr = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      var file = new File([arr], 'docfit-progress.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: 'Doc Fit' }).catch(function () { });
        return;
      }
    } catch (e) { }
    window.downloadCard();
  };

  window.downloadCard = function () {
    if (!window.__cardURL) return;
    var a = document.createElement('a');
    a.href = window.__cardURL;
    a.download = 'docfit-progress-' + window.dayKey() + '.png';
    document.body.appendChild(a); a.click(); a.remove();
    window.toast(window.L('الصورة اتنزلت', 'Image downloaded'));
  };
})();

