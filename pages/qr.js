{
  const $ = id => document.getElementById(id),
    box = $('qBox'),
    st = $('qSt'),
    tiles = $('qrT');
  let t = 'url',
    logo = null,
    svg = '';
  qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
  const esc = s => s.replace(/([\;,:"])/g, '\\$1'),
    v = id => $(id).value.trim();
  const ical = s => (s ? s.replace(/[-:]/g, '') + '00' : '');
  const build = {
    url: () => {
      let u = v('qUrl');
      if (!u) return '';
      if (!/^[a-z][a-z0-9+.-]*:/i.test(u)) u = 'https://' + u;
      return u;
    },
    text: () => v('qText'),
    wifi: () => {
      const s = v('qSsid');
      if (!s) return '';
      const e = $('qEnc').value;
      return `WIFI:T:${e};S:${esc(s)};${e === 'nopass' ? '' : 'P:' + esc($('qPass').value) + ';'};`;
    },
    vcard: () => {
      const f = v('qFn'),
        l = v('qLn');
      if (!f && !l && !v('qTel') && !v('qMail')) return '';
      return [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N:${l};${f};;;`,
        `FN:${(f + ' ' + l).trim()}`,
        v('qOrg') && `ORG:${v('qOrg')}`,
        v('qTitle') && `TITLE:${v('qTitle')}`,
        v('qTel') && `TEL;TYPE=CELL:${v('qTel')}`,
        v('qMail') && `EMAIL:${v('qMail')}`,
        v('qSite') && `URL:${v('qSite')}`,
        'END:VCARD',
      ]
        .filter(Boolean)
        .join('\n');
    },
    event: () => {
      const n = v('qEv'),
        s = v('qStart');
      if (!n || !s) return '';
      return [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'BEGIN:VEVENT',
        `SUMMARY:${n}`,
        `DTSTART:${ical(s)}`,
        v('qEnd') && `DTEND:${ical(v('qEnd'))}`,
        v('qLoc') && `LOCATION:${v('qLoc')}`,
        'END:VEVENT',
        'END:VCALENDAR',
      ]
        .filter(Boolean)
        .join('\n');
    },
    geo: () => {
      const n = i => {
          const s = v(i).replace(',', '.');
          return /^-?\d+(\.\d+)?$/.test(s) ? +s : NaN;
        },
        a = n('qLat'),
        o = n('qLon');
      return Math.abs(a) <= 90 && Math.abs(o) <= 180 ? `geo:${a},${o}` : '';
    },
  };
  const hint = {
    url: 'Введите ссылку, и код появится здесь',
    text: 'Напишите текст, и код появится здесь',
    wifi: 'Введите название сети',
    vcard: 'Заполните имя, телефон или почту',
    event: 'Нужны название и начало',
    geo: 'Введите широту и долготу',
  };
  $('qLat').addEventListener('paste', e => {
    const m = (e.clipboardData.getData('text') || '').match(/(-?\d+\.\d+)[\s,;]+(-?\d+\.\d+)/);
    if (!m) return;
    e.preventDefault();
    $('qLat').value = m[1];
    $('qLon').value = m[2];
    draw();
  });
  const sh = $('qSh'),
    shT = h => (sh.innerHTML = h);
  let short = '';
  const shOff = () => {
    short = '';
    shT('<span>Сократить ссылку</span>');
  };
  sh.onclick = () => {
    const u = build.url();
    if (!u) return $('qUrl').focus();
    if (!short) {
      let h = 0;
      for (const c of u) h = (h * 31 + c.charCodeAt(0)) >>> 0;
      short = 'copy.ru/s/' + h.toString(36).slice(0, 5);
      return shT(
        `<svg class="bi" viewBox="0 0 24 24" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/></svg><span>Скопировать ${short}</span>`,
      );
    }
    navigator.clipboard?.writeText('https://' + short);
    shT('<span>Скопировано</span>');
    setTimeout(
      () =>
        short &&
        shT(
          `<svg class="bi" viewBox="0 0 24 24" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/></svg><span>Скопировать ${short}</span>`,
        ),
      1800,
    );
  };
  $('qUrl').addEventListener('input', shOff);
  const lum = h => {
    const n = parseInt(h.slice(1), 16),
      c = [n >> 16, (n >> 8) & 255, n & 255].map(x => {
        x /= 255;
        return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
      });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  function draw() {
    const data = build[t](),
      fg = $('qFg').value,
      tr = $('qTr').checked,
      bg = tr ? 'none' : $('qBg').value;
    $('qBg').closest('.qr-col').classList.toggle('tr', tr);
    $('qTrB').setAttribute('aria-pressed', tr);
    const L1 = lum(fg),
      L2 = tr ? 1 : lum($('qBg').value);
    $('qWarn').hidden = !(L1 > L2 || (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05) < 3);
    const empty = !data;
    box.classList.toggle('empty', empty);
    $('qPng').disabled = $('qSvg').disabled = empty;
    let q;
    try {
      q = qrcode(0, logo ? 'H' : 'M');
      q.addData(empty ? 'https://copy.ru' : data);
      q.make();
    } catch (e) {
      st.textContent = 'Слишком много данных для одного кода. Сократите текст.';
      box.classList.add('empty');
      $('qPng').disabled = $('qSvg').disabled = true;
      return;
    }
    const n = q.getModuleCount(),
      m = 4,
      S = n + m * 2;
    let d = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c + m} ${r + m}h1v1h-1z`;
    let lg = '';
    if (logo && !empty) {
      const k = Math.round(n * 0.22),
        o = (S - k) / 2,
        p = 0.6;
      lg = `<rect x="${o - p}" y="${o - p}" width="${k + p * 2}" height="${k + p * 2}" rx="1" fill="${tr ? '#fff' : bg}"/><image href="${logo}" x="${o}" y="${o}" width="${k}" height="${k}" preserveAspectRatio="xMidYMid meet"/>`;
    }
    svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" shape-rendering="crispEdges">${bg === 'none' ? '' : `<rect width="${S}" height="${S}" fill="${bg}"/>`}<path d="${d}" fill="${fg}"/>${lg}</svg>`;
    box.innerHTML = svg;
    st.textContent = empty
      ? hint[t]
      : t === 'url'
        ? data.replace(/^https?:\/\//, '')
        : 'Код готов. Проверьте камерой телефона';
  }
  tiles.addEventListener('click', e => {
    const b = e.target.closest('.cf-o');
    if (!b) return;
    t = b.dataset.t;
    tiles.querySelectorAll('.cf-o').forEach(x => x.setAttribute('aria-checked', x === b));
    document.querySelectorAll('.qr-f').forEach(f => (f.hidden = f.dataset.t !== t));
    draw();
  });
  document.querySelector('.qr-g').addEventListener('input', draw);
  document.querySelector('.qr-g').addEventListener('change', e => {
    if (e.target.id !== 'qLogo') draw();
  });
  $('qTrB').onclick = () => {
    $('qTr').checked = !$('qTr').checked;
    draw();
  };
  $('qBg').addEventListener('click', () => {
    if ($('qTr').checked) {
      $('qTr').checked = false;
      draw();
    }
  });
  $('qLogo').addEventListener('change', e => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      logo = r.result;
      $('qLogoN').textContent = f.name;
      $('qLogoX').hidden = false;
      draw();
    };
    r.readAsDataURL(f);
  });
  $('qLogoX').onclick = () => {
    logo = null;
    $('qLogo').value = '';
    $('qLogoN').textContent = 'Логотип в центре';
    $('qLogoX').hidden = true;
    draw();
  };
  const save = (href, name) => {
    const a = document.createElement('a');
    a.href = href;
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
  };
  $('qSvg').onclick = () => {
    const u = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    save(u, 'qr-code.svg');
    setTimeout(() => URL.revokeObjectURL(u), 1000);
  };
  $('qPng').onclick = () => {
    const img = new Image(),
      c = document.createElement('canvas');
    c.width = c.height = 1024;
    img.onload = () => {
      const x = c.getContext('2d');
      x.imageSmoothingEnabled = false;
      x.drawImage(img, 0, 0, 1024, 1024);
      save(c.toDataURL('image/png'), 'qr-code.png');
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };
  draw();
}
