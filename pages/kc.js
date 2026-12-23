
(() => {
  const $ = id => document.getElementById(id),
    E = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const q = new URLSearchParams(location.search).get('kc'),
    sl = q || location.pathname.split('/').filter(Boolean).pop();
  const P = CC.find(p => (p.url || '').split('/').filter(Boolean).pop() === sl) || CC[0],
    X = (window.CCX || {})[P.id] || {},
    S = X.slots,
    C = window.COPY_CATALOG,
    IMG = window.COPY_IMG || {};
  const H = window.CCH,
    walk = P.w && P.w <= 20 ? P.w : 0,
    metro = P.c === 'Москва' && walk,
    mt = P.n.replace(' Express', '');

  $('crumbs').innerHTML = [
    '<a href="home.html">Главная</a>',
    '<a href="contacts/">Копицентры</a>',
    `<span>${E(P.n)}</span>`,
  ].join('<span>/</span>');
  try {
    if (!localStorage.getItem('copy-city') && P.c) {
      sessionStorage.setItem('copy-city-guess', P.c);
      document.dispatchEvent(new CustomEvent('copy:city-set', { detail: { c: P.c, save: false } }));
    }
  } catch (e) {}
  const IN = {
    Москва: 'в Москве',
    Екатеринбург: 'в Екатеринбурге',
    'Нижний Новгород': 'в Нижнем Новгороде',
    Сочи: 'в Сочи',
    Тюмень: 'в Тюмени',
    Ярославль: 'в Ярославле',
  };
  const twin = CC.filter(p => p.c === P.c && p.n === P.n).length > 1,
    street = (P.a || '').split(',')[0];
  const h1 = S
    ? S.offer.h
    : metro && mt === P.n
      ? 'Копицентр у метро ' + P.n
      : P.n === P.c
        ? 'Копицентр ' + (IN[P.c] || P.c) + (twin && street ? ', ' + street : '')
        : 'Копицентр ' + P.n;
  const ey = S ? S.offer.eyebrow : '';
  if (ey) $('ey').textContent = ey;
  else $('ey').remove();
  $('h1').textContent = h1;
  const name = h1;
  const geo = !S && !metro && P.c !== 'Москва' && !h1.includes(IN[P.c] || P.c) ? ' ' + (IN[P.c] || 'в ' + P.c) : '';
  document.title = h1.replace(/^Копицентр/, 'Копицентр и типография') + geo + ' — COPY.RU (Копи.Ру)';
  {
    const md =
      document.querySelector('meta[name=description]') ||
      document.head.appendChild(Object.assign(document.createElement('meta'), { name: 'description' }));
    md.content = `${h1.replace(/^Копицентр/, 'Копицентр COPY.RU')}${geo}: ${P.a || ''}. Печать, копирование, сканирование, полиграфия при вас`;
  }
  if (S && S.offer.p) $('lead').textContent = S.offer.p;
  else $('lead').remove();
  const fmt = H.fmt,
    same = P.h.every(x => JSON.stringify(x) === JSON.stringify(P.h[0])),
    h24 = x => x && x[0] === 0 && x[1] === 24;
  const sched = same
    ? h24(P.h[0])
      ? 'без выходных'
      : `Ежедневно ${fmt(P.h[0][0])}–${fmt(P.h[0][1])}`
    : (() => {
        const D = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
          v = x => (x ? (h24(x) ? 'круглосуточно' : fmt(x[0]) + '–' + fmt(x[1])) : 'выходной'),
          r = [];
        P.h.forEach((x, i) => {
          const l = r[r.length - 1];
          if (l && l.v === v(x)) l.b = i;
          else r.push({ a: i, b: i, v: v(x) });
        });
        return r.map(g => D[g.a] + (g.b > g.a ? '–' + D[g.b] : '') + ' ' + g.v).join(', ');
      })();
  $('bd').innerHTML = '<span class="badge"></span>';
  const paint = () => {
    const s = H.st(P),
      b = $('bd').firstChild;
    b.className = 'badge ' + (s.on ? 'b-ok' : 'b-no');
    b.textContent = s.t;
  };
  paint();
  setInterval(paint, 60000);
  $('ad').innerHTML = `${P.c !== 'Москва' && !(P.a || '').includes(P.c) ? E(P.c) + ', ' : ''}${
    E(P.a)
      .replace(/&quot;([^&]+)&quot;/g, '«$1»')
      .replace(/(^|[\s,])(ул|д|ш|пер|пл|корп|стр|пр|наб)\.\s?/g, '$1$2.&nbsp;')
      .replace(/(\d) (этаж)/g, '$1&nbsp;$2')
      .replace(/(^|[\s,])дом /g, '$1дом&nbsp;')
      .replace(/(^|[\s,])(ТЦ|ТРЦ|БЦ) /g, '$1$2&nbsp;') 
      .replace(/ -(\d)/g, '&nbsp;−$1')
      .replace(
        /, (?=[^,]*$)/,
        ',&nbsp;',
      ) 
  }<span class="kc-way">${metro ? `<span class="kc-mt"><i class="ln" data-c="${P.line}" aria-hidden="true"></i><span class="vh">Метро </span>${E(mt)}</span><span class="kc-wk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="пешком"><circle cx="13" cy="4" r="2" fill="currentColor" stroke="none"/><path d="M7 21l3-4M16 21l-2-4-3-3 1-6M6 12l2-3 4-1 3 3 3 1"/></svg>${walk} мин</span>` : walk ? `<span class="kc-wk">${walk} мин пешком</span>` : ''}</span>`;
  $('ad').querySelector('.kc-way:empty')?.remove();
  if (!P.a && !$('ad').textContent.trim()) $('ad').textContent = 'Маршрут на карте';
   $(
    'route',
  ).setAttribute('aria-label', 'Маршрут: ' + (P.a || P.n)); 
  $('route').href = `https://yandex.ru/maps/?rtext=~${P.ll.join(',')}&rtt=auto`;
  const M = X.msg || {},
    MK = { tg: '.m-tg', wa: '.m-wa', max: '.m-mx' };
  for (const k in MK) {
    const a = $('ms').querySelector(MK[k]);
    if (!a) continue;
    if (M[k]) {
      a.href = M[k];
      a.target = '_blank';
      a.rel = 'noopener';
      a.removeAttribute('data-todo');
    } else if (Object.keys(M).length) a.remove();
  }
  if ($('ms').children.length === 1) {
    const t = $('ms').querySelector('span');
    t.textContent = 'Написать в ' + t.textContent;
  }
  const IC = {
    t: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    m: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  };
  const R = X.reviews && X.reviews.rating ? X.reviews : null,
    rvH =
      X.reviews && X.reviews.org
        ? X.reviews.org
        : `https://yandex.ru/maps/?text=${encodeURIComponent('COPY.RU ' + P.c + ', ' + P.a)}`;
  IC.h = '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>';
  IC.r =
    '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>';
  const STAR =
    '<path d="M11.5 2.3a.6.6 0 0 1 1 0l2.8 5.7 6.3.9a.6.6 0 0 1 .3 1l-4.6 4.4 1.1 6.3a.6.6 0 0 1-.8.6L12 18.3l-5.6 2.9a.6.6 0 0 1-.8-.6l1.1-6.3L2.1 9.9a.6.6 0 0 1 .3-1l6.3-.9z"/>';
  const pl = (n, a, b, c) =>
    n % 10 === 1 && n % 100 !== 11 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? b : c;
  const stars = r =>
    `<span class="kc-sr" aria-hidden="true">${[1, 2, 3, 4, 5].map(i => `<svg viewBox="0 0 24 24"${i > Math.round(r) ? ' class="off"' : ''}>${STAR}</svg>`).join('')}</span>`;
  if (R)
    $('bd').insertAdjacentHTML(
      'beforeend',
      `<a class="badge b-mute b-ic kc-rb" href="${rvH}" target="_blank" rel="noopener" aria-label="Рейтинг ${R.rating.toFixed(1).replace('.', ',')}, ${R.count.toLocaleString('ru-RU')} ${pl(R.count, 'оценка', 'оценки', 'оценок')} на Яндекс Картах"><svg viewBox="0 0 24 24" aria-hidden="true">${STAR}</svg>${R.rating.toFixed(1).replace('.', ',')} · ${R.count.toLocaleString('ru-RU')} ${pl(R.count, 'оценка', 'оценки', 'оценок')}</a>`,
    );
  $('get').innerHTML = [
    !(same && h24(P.h[0])) && [IC.h, E(sched), ''],
    P.t && [
      IC.t,
      E(P.t),
      (x => (x ? `Добавочный ${x} наберётся сам` : 'Позвонить'))((String(P.tel).match(/,+(\d+)$/) || [])[1]),
      'tel:' + P.tel,
    ],
    P.m && [IC.m, E(P.m), '', 'mailto:' + P.m],
    !R && [IC.r, 'Отзывы', 'на Яндекс Картах', rvH],
  ]
    .filter(Boolean)
    .map(([i, b, s, h]) =>
      h
        ? `<a class="kc-tel" href="${E(h)}"${/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg><b>${b}</b>${s ? `<span>${s}</span>` : ''}</a>`
        : `<div><svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg><b>${b}</b>${s ? `<span>${s}</span>` : ''}</div>`,
    )
    .join('');
  {
    const g = $('get'),
      sh = document.querySelector('#ctr .sh'),
      inf = document.querySelector('#prod .info'),
      mq = matchMedia('(min-width:981px)');
    const put = () => (mq.matches ? inf.append(g) : sh.after(g));
    put();
    mq.addEventListener('change', put);
  }
  const G = X.ph || [],
    sd = $('slides'),
    gn = $('galN');
  if (!G.length) {
    document.querySelector('.gal').remove();
    $('prod').classList.add('nog');
  } else {
    sd.innerHTML = G.map(
      (u, i) =>
        `<img src="${u}" alt="${E(name)}, фото ${i + 1}" width="972" height="540" decoding="async"${i ? ' loading="lazy"' : ' fetchpriority="high"'}>`,
    ).join('');
    if (G.length > 1) {
      gn.innerHTML = G.map((_, i) => `<button type="button" data-i="${i}" aria-label="Фото ${i + 1}"></button>`).join(
        '',
      );
      const step = () => sd.children[1].offsetLeft - sd.children[0].offsetLeft,
        at = () =>
          sd.scrollLeft >= sd.scrollWidth - sd.clientWidth - 2 ? G.length - 1 : Math.round(sd.scrollLeft / step()),
        upd = () => [...gn.children].forEach((b, i) => b.toggleAttribute('aria-current', i === at()));
      sd.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true });
      upd();
      gn.addEventListener('click', e => {
        const b = e.target.closest('[data-i]');
        if (b) sd.scrollTo({ left: b.dataset.i * step(), behavior: 'smooth' });
      });
    } else gn.remove();
  }
  if (S) {
    $('local').hidden = false;
    const LIC = {
      headset:
        '<path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/><path d="M21 16v2a4 4 0 0 1-4 4h-5"/>',
      package:
        '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/><path d="m7.5 4.27 9 5.15"/>',
      layers:
        '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
      doc: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/>',
      printer:
        '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
      clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
      store:
        '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7M2 7h20"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M22 7v3a2 2 0 0 1-2 2 2.7 2.7 0 0 1-2-1 2.7 2.7 0 0 1-4 0 2.7 2.7 0 0 1-4 0 2.7 2.7 0 0 1-4 0 2 2 0 0 1-2-2V7"/>',
    };
    const ico = k =>
      LIC[k]
        ? `<span class="lc-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LIC[k]}</svg></span>`
        : '';
    if (S.perksH) {
      $('lcPh').textContent = S.perksH;
      $('lcPh').hidden = false;
    }
    $('lcP').innerHTML = (S.perks || [])
      .map(([b, t, k]) => `<li>${ico(k)}<div><b>${E(b)}</b><span>${E(t)}</span></div></li>`)
      .join('');
    $('rq').before($('ctr'));
    const tg = S.msg || M.tg || '#',
      r = [];
    if (S.b2b)
      r.push(
        `<div class="lc-c lc-dp"><h2>${E(S.b2b.h)}</h2>${S.b2b.hero ? `<p class="lc-hb"><span class="badge b-ok">${E(S.b2b.hero[0])} ${E(S.b2b.hero[1])}</span></p>` : ''}<p>${E(S.b2b.p)}</p><ul>${S.b2b.items.map(x => `<li>${E(x)}</li>`).join('')}</ul><div class="lc-bt"><div class="ct-l kc-ms lc-tg"><a href="${tg}" target="_blank" rel="noopener"><img src="icons/telegram.svg" alt="" width="20" height="20"><span>${E(S.b2b.cta)}</span></a></div></div></div>`,
      );
    if (S.lead) {
      $('lcQ').hidden = false;
      $('lcQ').innerHTML =
        `<p class="lc-ql"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>Гарантия управляющего</p><blockquote>${E(S.lead.quote)}</blockquote><div class="lc-qa"><svg class="lc-st" viewBox="0 0 120 120" aria-hidden="true"><defs><filter id="lcInk" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.4 1.55"/><feComposite in="SourceGraphic" operator="in" result="g"/><feTurbulence type="fractalNoise" baseFrequency=".05" seed="2"/><feDisplacementMap in="g" scale="2.2" xChannelSelector="R" yChannelSelector="G"/></filter><path id="lcArc" d="M60 60m-47 0a47 47 0 1 1 94 0a47 47 0 1 1-94 0"/></defs><g filter="url(#lcInk)" fill="none" stroke="currentColor"><circle cx="60" cy="60" r="57" stroke-width="3"/><circle cx="60" cy="60" r="39" stroke-width="1.4"/><text fill="currentColor" stroke="none" font-size="10.5" font-weight="700"><textPath href="#lcArc" textLength="292" lengthAdjust="spacing">COPY.RU · КОПИЦЕНТР · ${E((P.c || '').toUpperCase())} ·</textPath></text><path d="M30 50h60M30 72h60" stroke-width="1.2"/><text x="60" y="65.5" fill="currentColor" stroke="none" font-size="13" font-weight="800" text-anchor="middle" letter-spacing=".8">ГАРАНТИЯ</text></g></svg><div><b>${E(S.lead.name)}</b><span>${E(S.lead.role)}</span></div></div>`;
    }
    $('lcR').innerHTML = r.join('');
    const L = (a, c) => `<ul${c ? ` class="${c}"` : ''}>${a.map(x => `<li>${E(x)}</li>`).join('')}</ul>`,
      show = (id, h) => {
        $(id).innerHTML = h;
        $(id).hidden = false;
      };
    if (S.vs) {
      const CK = {
          yes: '<svg class="ok" viewBox="0 0 24 24" aria-label="Да"><path d="M20 6 9 17l-5-5"/></svg>',
          no: '<svg class="nx" viewBox="0 0 24 24" aria-label="Нет"><path d="M18 6 6 18M6 6l12 12"/></svg>',
        },
        cv = (x, o) => CK[x] || `<span class="${o ? 'w' : 'l'}">${E(x)}</span>`;
      show(
        'lcV',
        `<h2>${E(S.vs.h)}</h2><table class="lc-vt"><thead><tr><td></td>${S.vs.cols.map(c => `<th scope="col">${E(c)}</th>`).join('')}</tr></thead><tbody>${S.vs.items.map(([l, a, b]) => `<tr><th scope="row">${E(l)}</th><td>${cv(a, 0)}</td><td>${cv(b, 1)}</td></tr>`).join('')}</tbody></table>`,
      );
    }
    if (S.task)
      show(
        'lcT',
        `<div class="lc-c"><h2>${E(S.task.h)}</h2>${S.task.p ? `<p>${E(S.task.p)}</p>` : ''}<ul class="lc-ex" aria-label="Пример переписки">${S.task.day ? `<li class="day" aria-hidden="true">${E(S.task.day)}</li>` : ''}${S.task.ex
          .map(x => {
            const [w, m, tm, at] = Array.isArray(x) ? x : ['me', x];
            const we = w === 'we';
            return `<li class="${we ? 'we' : 'me'}">${we && S.task.we ? `<b class="who">${E(S.task.we)}</b>` : `<span class="vh">${we ? 'Менеджер' : 'Клиент'}: </span>`}${at && at.voice ? `<span class="vc" role="img" aria-label="Голосовое сообщение, ${E(at.voice)}"><span class="vc-p"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L8.5 4.64A1 1 0 0 0 7 5.5Z"/></svg></span><span><svg class="vc-w" viewBox="0 0 118 20" fill="currentColor" aria-hidden="true"><rect x="0" y="3" width="2" height="14" rx="1"/><rect x="4" y="6" width="2" height="8" rx="1"/><rect x="8" y="2" width="2" height="16" rx="1"/><rect x="12" y="8" width="2" height="4" rx="1"/><rect x="16" y="7" width="2" height="6" rx="1"/><rect x="20" y="7" width="2" height="6" rx="1"/><rect x="24" y="3" width="2" height="14" rx="1"/><rect x="28" y="8" width="2" height="4" rx="1"/><rect x="32" y="5" width="2" height="10" rx="1"/><rect x="36" y="8" width="2" height="4" rx="1"/><rect x="40" y="7" width="2" height="6" rx="1"/><rect x="44" y="2" width="2" height="16" rx="1"/><rect x="48" y="2" width="2" height="16" rx="1"/><rect x="52" y="7" width="2" height="6" rx="1"/><rect x="56" y="5" width="2" height="10" rx="1"/><rect x="60" y="7" width="2" height="6" rx="1"/><rect x="64" y="2" width="2" height="16" rx="1"/><rect x="68" y="8" width="2" height="4" rx="1"/><rect x="72" y="7" width="2" height="6" rx="1"/><rect x="76" y="5" width="2" height="10" rx="1"/><rect x="80" y="8" width="2" height="4" rx="1"/><rect x="84" y="2" width="2" height="16" rx="1"/><rect x="88" y="8" width="2" height="4" rx="1"/><rect x="92" y="5" width="2" height="10" rx="1"/><rect x="96" y="8" width="2" height="4" rx="1"/><rect x="100" y="6" width="2" height="8" rx="1"/><rect x="104" y="4" width="2" height="12" rx="1"/><rect x="108" y="2" width="2" height="16" rx="1"/><rect x="112" y="6" width="2" height="8" rx="1"/><rect x="116" y="7" width="2" height="6" rx="1"/></svg><small>${E(at.voice)}</small></span></span>` : ''}${at && at.pdf ? `<span class="att"><span class="att-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8"/></svg></span><span><b>${E(at.pdf)}</b><small>${E(at.meta)}</small></span></span>` : ''}${m ? `<span class="msg">${E(m)}</span>` : ''}${tm ? `<time>${E(tm)}${we ? '' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="прочитано"><path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/></svg>'}</time>` : ''}</li>`;
          })
          .join(
            '',
          )}</ul></div>${(S.task.steps || []).length ? `<ol class="stl">${S.task.steps.map(([b, t], i) => `<li><span class="num">${i + 1}</span><div><b>${E(b)}</b><span>${E(t)}</span></div></li>`).join('')}</ol>` : ''}<div class="lc-bt"><div class="ct-l kc-ms lc-tg"><a href="${tg}" target="_blank" rel="noopener"><img src="icons/telegram.svg" alt="" width="20" height="20"><span>${E(S.task.cta)}</span></a></div></div>`,
      );
    if (S.sos) {
      const so = S.sos,
        st = k => (/t\.me\//.test(tg) && k ? tg.split('?')[0] + '?start=' + k : tg);
      show(
        'lcS',
        `<div class="lc-sc${so.img ? ' lc-sc-i' : ''}">${so.img ? `<img class="lc-sg" src="${so.img}" alt="" width="480" height="1527" loading="lazy">` : ''}<div class="lc-sa"><div class="lc-sh"><h2>${
          E(so.h)
            .replace(/\bSOS\b/, '<span class="lc-red">SOS</span>')
            .replace(/\? /, '? <span class="lc-br">') + (/\? /.test(so.h) ? '</span>' : '')
        }</h2></div><span class="badge" id="sosSt"></span>${so.p ? `<p>${E(so.p)}</p>` : ''}</div><div class="lc-sz">${so.itemsH ? `<p class="lc-sl">${E(so.itemsH)}</p>` : ''}<ul class="lc-chips">${so.items.map(x => `<li class="badge b-mute">${E(Array.isArray(x) ? x[0] : x)}</li>`).join('')}</ul>${so.cta ? `<div class="ct-l kc-ms lc-tg"><a href="${st(so.start)}" target="_blank" rel="noopener"><img src="icons/telegram.svg" alt="" width="20" height="20"><span>${E(so.cta)}</span></a></div>` : ''}${so.save ? `<div class="ct-l kc-ms lc-tg lc-vc"><a href="#" id="sosVcf" download="copy-ru-sos.vcf"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/></svg><span>${E(so.save.cta)}</span></a></div>` : ''}</div></div>`,
      );
      {
        const b = $('sosSt'),
          pt = () => {
            const x = H.st(P);
            b.className = 'badge ' + (x.on ? 'b-ok' : 'b-no');
            b.textContent = x.t;
          };
        pt();
        setInterval(pt, 60000);
      }
      $('sosVcf')?.addEventListener('click', e => {
        e.preventDefault();
        const tel = (document.querySelector('.kc-tel[href^="tel:"]')?.getAttribute('href') || '').replace('tel:', ''),
          mail = (document.querySelector('#ctr a[href^="mailto:"]')?.getAttribute('href') || '').replace('mailto:', '');
        const v = [
          'BEGIN:VCARD',
          'VERSION:3.0',
          'FN:COPY.RU SOS · ' + (P.n || name),
          'ORG:COPY.RU',
          tel && 'TEL;TYPE=WORK,VOICE:' + tel,
          mail && 'EMAIL;TYPE=WORK:' + mail,
          /^https?:/.test(tg) && 'URL:' + tg,
          'ADR;TYPE=WORK:;;' + P.a.replace(/[,;]/g, '\\$&') + ';;;;',
          'NOTE:Срочная печать рядом с офисом',
          'END:VCARD',
        ]
          .filter(Boolean)
          .join('\r\n');
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([v], { type: 'text/vcard' }));
        a.download = 'copy-ru-sos.vcf';
        document.body.append(a);
        a.click();
        setTimeout(() => {
          URL.revokeObjectURL(a.href);
          a.remove();
        }, 1000);
      });
    }
  }
  const SV = X.svc || [
    '/catalog/pechat-dokumentov-a3-a4/',
    '/catalog/pechat-chertezhej/',
    '/catalog/pechat-i-pereplyot-diplomnyh-rabot/',
    '/catalog/pechat-vizitok/',
    '/catalog/pechat-bukletov/',
    '/catalog/pechat-listovok/',
    '/catalog/pechat-otkrytok/',
    '/catalog/pechat-nakleek/',
    '/catalog/stikerpaki/',
    '/catalog/pechat-fotografij/',
    '/catalog/pechat-na-kruzhkah/',
    '/catalog/pechat-na-futbolkah/',
  ];
  const inS = (r, u) => r[2].some(([, gu, L]) => gu === u || (L || []).some(x => (Array.isArray(x) ? x[1] : x) === u)),
    nm = u => {
      for (const r of C.items)
        for (const [gn, gu, L] of r[2]) {
          if (gu === u) return gn;
          for (const x of L || []) if (Array.isArray(x) && x[1] === u) return x[0];
        }
      return u;
    };
  const TB = [];
  SV.forEach(u => {
    const r = C.items.find(r => inS(r, u));
    if (!r) return;
    let t = TB.find(t => t.r === r);
    if (!t) TB.push((t = { r, u: [] }));
    t.u.push(u);
  });
  TB.sort((a, b) => b.u.length - a.u.length);
  const svcShow = i => {
    $('svcL').dataset.n = TB[i].u.length;
    $('svcL').innerHTML = TB[i].u
      .map(
        u =>
          `<a href="${C.url(u)}"><b>${E(nm(u))}</b>${IMG[u] ? `<img class="ob-img" src="${IMG[u].startsWith('/') ? 'https://copy.ru' + IMG[u] : IMG[u]}" alt="" width="144" height="144" loading="lazy">` : ''}</a>`,
      )
      .join('');
  };
  if (TB.length > 1) {
    $('svcT').innerHTML = TB.map((t, i) => `<button type="button" aria-pressed="${!i}">${E(t.r[0])}</button>`).join('');
    [...$('svcT').children].forEach(
      (b, i) =>
        (b.onclick = () => {
          const t = b.parentNode;
          t.scrollTo({ left: b.offsetLeft - t.offsetLeft - 16, behavior: 'smooth' });
          [...t.children].forEach(x => x.setAttribute('aria-pressed', x === b));
          svcShow(i);
        }),
    );
  } else $('svcT').remove();
  if (TB.length) svcShow(0);
  if (X.tour && G.length) {
    $('tour').href = X.tour;
    $('tour').hidden = false;
  }
  
  $('lk').innerHTML = [
    X.tour &&
      !G.length &&
      `<a class="lnk lnk-b" href="${X.tour}" target="_blank" rel="noopener">3D-тур по <span class="lnk-e">копицентру<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></span></a>`,
    `<a href="https://yandex.ru/maps/?text=${encodeURIComponent('COPY.RU ' + P.c + ', ' + P.a)}" target="_blank" rel="noopener" class="lnk lnk-b">Открыть в Яндекс <span class="lnk-e">Картах<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></span></a>`,
  ]
    .filter(Boolean)
    .join('');
  const seo = (X.seo || '').replace(/href="https:\/\/copy\.ru(\/catalog\/[^"]*)"/g, (m, u) => `href="${C.url(u)}"`);
  if (seo) {
    const [a, ...b] = seo.split(/(?=<h3>)/);
    $('seo').innerHTML =
      `<h2 class="seo-h">О копицентре</h2>` +
      a +
      (b.length ? `<details class="seo-more"><summary>Подробнее</summary>${b.join('')}</details>` : '');
  } else $('seoS').remove();
  if (X.reviews && X.reviews.sw) {
    const w = $('rvW');
    w.innerHTML = `<div class="sw-app" data-app="${X.reviews.sw}"></div>`;
    const sc = document.createElement('script');
    sc.src = 'https://res.smartwidgets.ru/app.js';
    sc.defer = true;
    document.body.append(sc);
    const take = () => {
      const it = [...w.querySelectorAll('.sw-review-item:not(.swiper-slide-duplicate)')];
      if (!it.length) return false;
      const t = x => (x?.textContent || '').trim(),
        rt = parseFloat(t(w.querySelector('.sw-reviews-rating rating')).replace(',', '.')),
        n = parseInt(t(w.querySelector('.sw-reviews-count-val')).replace(/\D/g, '')) || 0;
      const add = (w.querySelector('[data-form_link]')?.dataset.form_link || '').split('!!')[1];
      if (rt)
        $('rvS').innerHTML =
          `<b>${rt.toFixed(1).replace('.', ',')}</b>${stars(rt)}<span>${n.toLocaleString('ru-RU')} ${pl(n, 'оценка', 'оценки', 'оценок')} на&nbsp;Яндекс Картах</span>`;
      else $('rvS').remove();
      {
        const b = document.querySelector('.kc-rb');
        if (b && rt && n) {
          const v = rt.toFixed(1).replace('.', ','),
            c = `${n.toLocaleString('ru-RU')} ${pl(n, 'оценка', 'оценки', 'оценок')}`;
          b.lastChild.textContent = `${v} · ${c}`;
          b.setAttribute('aria-label', `Рейтинг ${v}, ${c} на Яндекс Картах`);
        }
      }
      $('rvL').innerHTML = it
        .slice(0, 6)
        .map(x => {
          const nmv = t(x.querySelector('.sw-review-item-user')),
            av = x.querySelector('.sw-avatar')?.src || '',
            st = +x.querySelector('.sw-review-item-stars')?.dataset.stars || 5;
          return `<li>${av && !/islands-200$/.test(av) ? `<img src="${av}" alt="" loading="lazy">` : `<span class="rv-a" aria-hidden="true">${E(nmv.slice(0, 1).toUpperCase())}</span>`}<b>${E(nmv)}</b><span class="rv-m">${stars(st)}${E(t(x.querySelector('.sw-review-item-date')))}</span><p>${E(t(x.querySelector('.sw-review-truncate-text')))}</p></li>`;
        })
        .join('');
      $('rvL')
        .querySelectorAll('li')
        .forEach(li => {
          const p = li.querySelector('p');
          requestAnimationFrame(() => {
            if (p.scrollHeight > p.clientHeight + 2) {
              const b = document.createElement('button');
              b.type = 'button';
              b.className = 'lnk lnk-b lnk-sm';
              b.textContent = 'Читать полностью';
              b.onclick = () => {
                li.classList.add('open');
                b.remove();
              };
              p.after(b);
            }
          });
        });
      if (add) $('rvAdd').href = add;
      else $('rvAdd').remove();
      $('rv').hidden = false;
      w.remove();
      return true;
    };
    const mo = new MutationObserver(() => {
      if (take()) mo.disconnect();
    });
    mo.observe(w, { subtree: true, childList: true });
    setTimeout(() => mo.disconnect(), 15000);
  } else $('rv').remove();
  if (X.req && X.req.length)
    $('rqL').innerHTML = X.req
      .map(
        ([k, v]) =>
          `<dt>${E(k.replace(/(Расчетный|Корреспондентский) счет/g, (m, a) => (a === 'Расчетный' ? 'Расчётный' : a) + ' счёт').replace('ОГРНИП /ОГРН', 'ОГРНИП / ОГРН'))}</dt><dd>${E(v)}</dd>`,
      )
      .join('');
  else $('rq').remove();
})();
