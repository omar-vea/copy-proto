
window.goals = [];
window.goal = (n, p) => {
  goals.push([n, p || {}]);
  try {
    window.ym && ym(91635741, 'reachGoal', n, p);
  } catch (e) {}
};
document.addEventListener(
  'click',
  e => {
    const a = e.target.closest('[data-goal],a[href]');
    if (!a) return;
    if (a.dataset.goal) return goal(a.dataset.goal);
    const h = a.getAttribute('href') || '',
      t = h + ' ' + (a.getAttribute('aria-label') || a.textContent);
    if (/fast-order/.test(h)) goal('fast_order_button_clicked');
    else if (/apps\.apple|play\.google|rustore|appgallery/.test(h))
      goal('app_store_click', { store: (h.match(/apple|google|rustore|appgallery/) || [''])[0] });
    else {
      const m = t.match(/t\.me|telegram|wa\.me|whatsapp|max\.ru|\bMAX\b|vk\.me/i);
      if (m)
        goal('msgr_click', {
          app: /t\.me|telegram/i.test(m[0])
            ? 'telegram'
            : /wa\.me|whatsapp/i.test(m[0])
              ? 'whatsapp'
              : /max/i.test(m[0])
                ? 'max'
                : 'vk',
        });
    }
  },
  true,
);
(() => {
  const SVC = {
    copy: {
      tab: 'Печать',
      tag: '',
      search: 'Услуга, сувенир, статья или № заказа',
       nav: [
        ['Копицентры', 'contacts/', 'map'],
        ['Статус заказа', 'status-zakaza/', 'box'],
      ],
      icons: ['user', 'cart'],
      cta: '',
    },
    ai: {
      tab: 'ИИ-Дизайн',
      tag: 'AI',
      nav: [
        ['Стикерпак', 'https://ai.copy.ru/services/sticker'],
        ['3D-стикеры', 'https://ai.copy.ru/services/sticker-3d'],
        ['Футболка', 'https://ai.copy.ru/services/tshirt'],
        ['Кружка', 'https://ai.copy.ru/services/mug'],
        ['Реставрация', 'https://ai.copy.ru/services/restoration'],
      ],
      icons: ['user'],
      cta: 'Попробовать бесплатно',
      ctaH: '#uslugi',
    },
    gifts: {
      cat: 1,
      tab: 'Сувениры',
      tag: 'ПОДАРКИ',
      search: 'Поиск по каталогу',
      nav: [['Новинки'], ['Виды нанесения'], ['Портфолио']],
      icons: ['heart', 'user', 'cart'],
      cta: 'Оформить заявку',
    },
    pro: {
      tab: 'Дизайнерам',
      tag: 'PRO',
      nav: [['Требования к макетам'], ['Оплата и доставка'], ['Контакты']],
      icons: ['user'],
      cta: 'Рассчитать',
    },
    b2b: {
      tab: 'Бизнесу',
      tag: 'B2B',
      nav: [['Преимущества'], ['Калькулятор'], ['Скидки'], ['С кем работаем']],
      icons: [],
      cta: 'Стать B2B-клиентом',
    },
    api: { tab: 'Разработчикам', tag: 'API', nav: [['Документация']], icons: ['user'], cta: 'Оформить заявку' },
    ailp: {
      tab: 'ИИ-Дизайн',
      tag: 'ИИ-Дизайн',
      nav: [
        ['Услуги', '#uslugi'],
        ['Как это работает', '#how'],
        ['Отзывы', '#otzyvy'],
      ],
      icons: [],
      lact: ['Войти', 'https://ai.copy.ru/cabinet/orders', 'user'],
      cta: 'Попробовать бесплатно',
      ctaH: '#uslugi',
      lp: true,
    } ,
    fr: {
      tab: 'Франшиза',
      tag: 'Франшиза',
      nav: [
        ['Условия', '#usl'],
        ['Что входит', '#sost'],
        ['Города', '#goroda'],
      ],
      icons: [],
      cta: '',
      lp: true,
      tel: ['+7 495 156-10-00', '+74951561000'],
    },
  };
  const SURL = {
    copy: 'home.html',
    ai: 'https://ai.copy.ru/',
    gifts: 'gifts/',
    pro: 'https://copy.ru/pro/',
    b2b: 'https://copy.ru/b2b/',
    api: 'https://bridge.copy.ru/',
    fr: 'franchise/',
  };
  const CITIES = [
    ['Москва', 26 ],
    ['Екатеринбург', 2],
    ['Нижний Новгород', 2],
    ['Сочи', 2],
    ['Тюмень', 1],
    ['Ярославль', 1],
  ];

  const I = {
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    crown:
      '<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>',
    store:
      '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    qr: '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
    img: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
    box: '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/><path d="m7.5 4.27 9 5.15"/>',
    user: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
    heart:
      '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    menu: '<path class="k1" d="M4 6h16M4 12h16M4 18h16"/><path class="k2" d="M18 6 6 18M6 6l12 12"/>',
    burger:
      '<path class="kt" d="M4 6h16"/><path class="km" d="M4 12h16"/><path class="kbt" d="M4 18h16"/>' ,
    chev: '<path d="m9 18 6-6-6-6"/>',
    back: '<path d="m15 18-6-6 6-6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    flame:
      '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/>',
    truck:
      '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    bld: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    map: '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
    phone:
      '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-2.93 1.41-1.41m11.32-11.32 1.41-1.41M2 12h2m16 0h2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41"/>',
  };
  const LBL = { search: 'Поиск', user: 'Войти', cart: 'Корзина', heart: 'Избранное', menu: 'Меню' };
  const ico = (n, c = 'ico') =>
    `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
  const HREF = { user: 'lk.html', cart: 'cart.html' };
  const iconLink = n =>
    `<a href="${HREF[n] || '#'}"${n === 'user' ? ' class="u"' : n === 'cart' ? ' class="h-cart"' : ''}>${ico(n)}<span class="lbl">${LBL[n]}</span></a>`;
  const mBtn = (n, id) =>
    `<button class="m" id="${id}" type="button">${ico(n)}<span class="lbl">${LBL[n]}</span></button>`;

  const me = document.currentScript,
    k = me.dataset.svc || 'copy',
    s = SVC[k];
  me.insertAdjacentHTML(
    'beforebegin',
    `<div class="eco"><div class="wrap">
  <div class="l dk"><div class="lp">
  <button class="cty dk" id="ecoBtn" type="button" aria-label="Экосистема COPY.RU: ${SVC[k].tab}" aria-haspopup="dialog" aria-expanded="false">${SVC[k].tab}${ico('down', 'chev')}</button>
  </div><div class="lp">
    <button class="cty dk" id="buyBtn" type="button" aria-haspopup="dialog" aria-expanded="false">Покупателям${ico('down', 'chev')}</button>
    <button class="cty dk" id="coBtn" type="button" aria-haspopup="dialog" aria-expanded="false">О компании${ico('down', 'chev')}</button>
    <button class="cty dk thm" type="button" role="switch" aria-checked="false"><i class="tgl tgl-sm tgl-ic"><b><svg viewBox="0 0 24 24" aria-hidden="true"><mask id="thmM"><rect width="24" height="24" fill="#fff"/><circle class="mc" cx="19" cy="6" r="8" fill="#000"/></mask><circle class="core" cx="12" cy="12" r="9" fill="currentColor" mask="url(#thmM)"/><g class="rays" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M12 5V2.5M12 19v2.5M18.06 8.5l2.17-1.25M5.94 8.5 3.77 7.25M5.94 15.5l-2.17 1.25M18.06 15.5l2.17 1.25"/></g></svg></b></i><span>Тёмная тема</span></button>
  </div></div>
  <div class="r">
    <button class="cty" id="cityBtn" type="button" aria-haspopup="dialog" aria-expanded="false">${ico('pin', '')}<span data-city>Москва</span>${ico('down', 'chev')}</button>
    <a class="elogo" href="home.html" aria-label="COPY.RU"><svg class="wm" viewBox="69 0 480 196" aria-hidden="true"><use href="#wm" width="618" height="196"/></svg></a>
    <a class="cty tel" data-ct="tel" href="tel:+74951561000">+7 495 156-10-00</a>
    <a class="cty dk" data-ct="mail" href="mailto:zakaz@copy.ru"><span data-ct="mail-t">zakaz@copy.ru</span></a>
    <span class="cty dk ims"><a href="#" data-todo="бот Telegram" aria-label="Telegram"><img src="icons/telegram.svg" alt="" width="18" height="18"></a><a href="#" data-todo="WhatsApp" aria-label="WhatsApp, продукт Meta" data-tip="WhatsApp принадлежит компании Meta, признанной в России экстремистской организацией; её деятельность в России запрещена."><img src="icons/whatsapp.svg" alt="" width="18" height="18"><sup class="meta-s" aria-hidden="true">*</sup></a><a href="#" data-todo="чат MAX" aria-label="MAX"><img src="icons/max-flat.svg?v=2" alt="" width="18" height="18"></a></span>
    <button class="cty" id="msgBtn" type="button" aria-haspopup="dialog" aria-expanded="false">${ico('phone', 'ph')}${ico('chat', 'ch')}<span class="lbl">Связаться</span>${ico('down', 'chev')}</button>
  </div>
</div></div>
<header class="hdr${s.lp ? ' lp' : ''}"><div class="wrap">
  <a class="logo" href="home.html" aria-label="${s.lp ? 'COPY.RU, на главную' : 'COPY.RU' + (s.tag ? ' ' + s.tag : '')}">${s.lp ? ico('back') : ''}<svg class="wm" viewBox="69 0 480 196"><use href="#wm" width="618" height="196"/></svg>${s.tag && !s.lp ? `<span class="tag">${s.tag}</span>` : ''}</a>
  ${s.lp ? `<span class="ltitle">${s.tag}</span>` : ''}
  ${s.search ? `<button class="btn btn-p btn-sm" id="catBtn" type="button" aria-haspopup="dialog" aria-expanded="false">${ico('burger', 'kb')}Каталог</button><form class="search" role="search" action="search/">${ico('search')}<input type="search" name="q" placeholder="${s.search}" aria-label="Поиск по сайту" autocomplete="off" enterkeyhint="search"><button class="clr" type="reset" aria-label="Очистить">${ico('x', '')}</button></form><button class="scl" type="button">Отмена</button>` : ''}
  <nav class="links">${s.nav.map(([t, h, i]) => `<a href="${h || '#'}">${i ? ico(i) : ''}${t}</a>`).join('')}</nav>
  <div class="hicons">${s.search ? mBtn('search', 'sBtn') : ''}${s.icons.map(iconLink).join('')}${mBtn('menu', 'mnBtn')}</div>
  ${k === 'copy' ? `<a class="btn btn-g btn-sm qfo" href="fast-order.html">${ico('zap', 'ico')}Оформить заявку</a>` : ''}
  ${s.tel ? `<a class="ltel" data-ct="tel" href="tel:${s.tel[1]}" aria-label="Позвонить ${s.tel[0]}">${ico('phone')}<span class="n">${s.tel[0]}</span><span class="c">Позвонить</span></a>` : ''}
  ${s.lact ? `<a class="ltel" href="${s.lact[1]}">${ico(s.lact[2])}<span class="n">${s.lact[0]}</span><span class="c">${s.lact[0]}</span></a>` : ''}
  ${s.cta ? `<a class="btn btn-p btn-sm cta" href="${s.ctaH || '#'}">${s.cta}</a>` : ''}
</div></header>`,
  );

  const sf = document.querySelector('.hdr .search');
  if (sf) sf.onreset = () => setTimeout(() => sf.q.focus());

  const paintBar = () => {
    const c = getComputedStyle(document.body).backgroundColor;
    document.querySelectorAll('meta[name=theme-color]').forEach(m => {
      m.content = c;
      m.removeAttribute('media');
    });
  };
  window.copyTheme = m => {
    const r = document.documentElement;
    try {
      const L = localStorage;
      if (m === 'auto') {
        L.removeItem('copy-theme');
        L.removeItem('copy-theme-sys');
      } else {
        L.setItem('copy-theme', m);
        L.setItem('copy-theme-sys', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      }
    } catch (e) {}
    if (m === 'auto') delete r.dataset.theme;
    else r.dataset.theme = m;
    dispatchEvent(new Event('copy:theme'));
    if (!matchMedia('(hover:none)').matches) return;
    {
      const hm = document.querySelector('.hdr.mopen');
      if (hm)
        try {
          sessionStorage.setItem('copy-menu', hm.dataset.y || '0');
        } catch (e) {}
    }
    setTimeout(() => location.reload(), 300);
  };
  paintBar();
  new MutationObserver(paintBar).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paintBar);

  const veil = document.createElement('div');
  veil.className = 'cveil';
  veil.hidden = true;
  document.body.append(veil);
  let shown = null;
  function dropdown(btn, id, label, html, focusSel) {
    const pop = document.createElement('div');
    pop.className = 'cpop';
    pop.id = id;
    pop.hidden = true;
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', label);
    pop.innerHTML = html;
    btn.after(pop);
    btn.setAttribute('aria-controls', id);
    const d = {
      pop,
      btn,
      open(v, mouse) {
        if (v && shown && shown !== d) shown.open(false);
        const mob = matchMedia('(max-width:980px)').matches;
        pop.hidden = !v;
        veil.hidden = !v || (mob && 'anchor' in pop.dataset);
        btn.setAttribute('aria-expanded', v);
        shown = v ? d : null;
        if (!v) return;
        pop.style.left = pop.style.top = pop.style.minWidth = '';
        pop.classList.remove('rt');
        if (!matchMedia('(max-width:980px)').matches) {
          const r = btn.parentElement.getBoundingClientRect(),
            b = btn.getBoundingClientRect(),
            bl = b.left - r.left;
          pop.style.minWidth = b.width + 'px';
          pop.style.top = Math.max(b.bottom, r.bottom - 2) - r.top - 1 + 'px';
          const rt = bl + pop.offsetWidth > r.width;
          pop.classList.toggle('rt', rt);
          pop.style.left = Math.max(0, rt ? bl + b.width - pop.offsetWidth : bl) + 'px';
        }
        else if ('anchor' in pop.dataset) d.place();
        (pop.querySelector(focusSel) || pop.querySelector('a,button')).focus({ focusVisible: !mouse });
      },
    };
    {
      const bs = () =>
        ['cityBtn', 'msgBtn']
          .map(i => document.getElementById(i))
          .filter(Boolean)
          .map(x => x.getBoundingClientRect());
      d.place = () => {
        const r = bs(),
          L = Math.min(...r.map(x => x.left)),
          R = Math.max(...r.map(x => x.right)),
          B = Math.max(...r.map(x => x.bottom));
        pop.style.setProperty('--pt', B + 4 + 'px');
        pop.style.setProperty('--pr', document.documentElement.clientWidth - R + 'px');
        pop.style.setProperty('--pw', R - L + 'px');
      };
      let q = 0;
      addEventListener(
        'scroll',
        () => {
          if (!pop.hidden && 'anchor' in pop.dataset && !q)
            q = requestAnimationFrame(() => {
              q = 0;
              d.place();
            });
        },
        { passive: true },
      );
    }
    btn.onclick = e => d.open(pop.hidden, e.detail > 0);
    return d;
  }
  veil.onclick = () => shown && shown.open(false);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && shown) {
      const b = shown.btn;
      shown.open(false);
      b.focus();
    }
  });
  document.addEventListener('click', e => {
    if (shown && !shown.pop.contains(e.target) && !shown.btn.contains(e.target)) shown.open(false);
  });

  const KICO = {
    printer:
      '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/> <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/> <rect x="6" y="14" width="12" height="8" rx="1"/>',
    image:
      '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/> <circle cx="9" cy="9" r="2"/> <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    'id-card':
      '<path d="M16 10h2"/> <path d="M16 14h2"/> <path d="M6.17 15a3 3 0 0 1 5.66 0"/> <circle cx="9" cy="11" r="2"/> <rect x="2" y="5" width="20" height="14" rx="2"/>',
    presentation: '<path d="M2 3h20"/> <path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/> <path d="m7 21 5-5 5 5"/>',
    'book-open':
      '<path d="M12 7v14"/> <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    'pen-tool':
      '<path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"/> <path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"/> <path d="m2.3 2.3 7.286 7.286"/> <circle cx="11" cy="11" r="2"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/> <path d="M12 8v13"/> <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/> <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
    tags: '<path d="m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19"/> <path d="M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.29 18.29a2.426 2.426 0 0 0 3.42 0l3.58-3.58a2.426 2.426 0 0 0 0-3.42z"/> <circle cx="6.5" cy="9.5" r=".5" fill="currentColor"/>',
    layers:
      '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/> <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/> <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    laptop:
      '<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/>',
  };
  window.KICO = KICO;
  const needCat = cb => {
    if (window.COPY_CATALOG) return cb();
    const sc = document.createElement('script');
    sc.src = new URL('catalog-data.js?v=4', me.src).href;
    sc.onload = cb;
    document.head.append(sc);
  };
  const kBtn = document.getElementById('catBtn');
  if (kBtn) {
    const kp = document.createElement('div');
    kp.className = 'kpop';
    kp.id = 'catPop';
    kp.hidden = true;
    kp.setAttribute('role', 'dialog');
    kp.setAttribute('aria-label', 'Каталог');
    kp.innerHTML = '<div class="wrap"><ul class="kside"></ul><div class="kmain"></div></div>';
    document.querySelector('.hdr').append(kp);
    kBtn.setAttribute('aria-controls', 'catPop');
    const side = kp.querySelector('.kside'),
      main = kp.querySelector('.kmain'),
      MORE = 5;
    let C = null,
      act = -1,
      tm;
    const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const url = h => C.url(h);
    const pick = i => {
      if (i === act) return;
      act = i;
      side.querySelectorAll('a').forEach((a, j) => a.setAttribute('aria-current', j === i));
      const [t, h, g] = C.items[i];
      main.innerHTML =
        `<h2 class="khead"><a href="${url(h)}">${esc(t).replace(/(\S+)$/, '<span class="nw">$1<svg class="ch" viewBox="0 0 24 24" aria-hidden="true">' + I.chev + '</svg></span>')}</a></h2><div class="kcols">` +
        g
          .map(
            ([gt, gh, it]) =>
              `<div class="kg"><a class="kh" href="${url(gh)}">${esc(gt)}</a>${
                it.length
                  ? '<ul>' +
                    it
                      .slice(0, MORE)
                      .map(([n, u]) => `<li><a href="${url(u)}">${esc(n)}</a></li>`)
                      .join('') +
                    (it.length > MORE
                      ? `<li><a class="kmore lnk lnk-sm" href="${url(gh)}">Ещё <span class="lnk-e">${it.length - MORE}<svg viewBox="0 0 24 24" aria-hidden="true">${I.chev}</svg></span></a></li>`
                      : '') +
                    '</ul>'
                  : ''
              }</div>`,
          )
          .join('') +
        '</div>';
      main.scrollTop = 0;
    };
    const build = () => {
      side.innerHTML = C.items
        .map(
          ([t, h, , k]) =>
            `<li><a href="${url(h)}">${KICO[k] ? `<svg viewBox="0 0 24 24" aria-hidden="true">${KICO[k]}</svg>` : ''}${esc(t)}</a></li>`,
        )
        .join('');
      const L = [...side.querySelectorAll('a')];
      L.forEach((a, i) => {
        a.onmouseenter = () => {
          clearTimeout(tm);
          tm = setTimeout(() => pick(i), act < 0 ? 0 : 90);
        };
        a.onmouseleave = () => clearTimeout(tm);
        a.onfocus = () => pick(i);
        a.onclick = e => {
          if (wide() && i !== act) {
            e.preventDefault();
            pick(i);
          }
        };
        a.onkeydown = e => {
          const k = e.key;
          if (k === 'ArrowDown' || k === 'ArrowUp') {
            e.preventDefault();
            L[(i + (k === 'ArrowDown' ? 1 : L.length - 1)) % L.length].focus();
          } else if ((k === 'ArrowRight' || (k === 'Tab' && !e.shiftKey)) && wide()) {
            e.preventDefault();
            main.querySelector('a').focus();
          }
        };
      });
      main.onkeydown = e => {
        if (e.key === 'ArrowLeft' || (e.key === 'Tab' && e.shiftKey && e.target === main.querySelector('a'))) {
          e.preventDefault();
          L[act].focus();
        }
      };
      pick(0);
    };
    const hdr = document.querySelector('.hdr'),
      vtop = () => (veil.style.top = hdr.getBoundingClientRect().bottom + 'px');
    const wide = () => !matchMedia('(max-width:980px)').matches;
    const go = mouse => {
      if (!C) C = window.COPY_CATALOG;
      if (!side.firstChild) build();
      (side.querySelector('[aria-current="true"]') || side.querySelector('a')).focus({ focusVisible: !mouse });
    };
    const cat = {
      pop: kp,
      btn: kBtn,
      open(v, mouse) {
        if (v && shown && shown !== cat) shown.open(false);
        kp.hidden = veil.hidden = !v;
        veil.classList.toggle('k', v);
        hdr.classList.toggle('kopen', v);
        kBtn.setAttribute('aria-expanded', v);
        shown = v ? cat : null;
        if (!v) {
          veil.style.top = '';
          removeEventListener('scroll', vtop);
          return;
        }
        vtop();
        addEventListener('scroll', vtop, { passive: true });
        needCat(() => shown === cat && go(mouse));
      },
    };
    kBtn.onclick = e => cat.open(kp.hidden, e.detail > 0);
    kp.addEventListener('focusout', e => {
      if (shown === cat && e.relatedTarget && !kp.contains(e.relatedTarget) && e.relatedTarget !== kBtn)
        cat.open(false);
    });
  }

  const cBtn = document.getElementById('cityBtn'),
    nameEl = cBtn.querySelector('[data-city]');
  let cur = 'Москва';
  try {
    const c = localStorage.getItem('copy-city') || sessionStorage.getItem('copy-city-guess');
    if (CITIES.some(x => x[0] === c)) cur = c;
  } catch (e) {}
  const city = dropdown(
    cBtn,
    'cityPop',
    'Выбор города',
    '<h3>Ваш город</h3><ul>' +
      CITIES.map(([c]) => `<li><button type="button" data-c="${c}">${c}</button></li>`).join('') +
      '</ul>',
    '[aria-current="true"]',
  );
  city.pop.dataset.anchor = '';
  const SHORT = { 'Нижний Новгород': 'Н. Новгород' };
  const paint = () => {
    nameEl.innerHTML = SHORT[cur]
      ? `<span class="full">${cur}</span><span class="short" aria-hidden="true">${SHORT[cur]}</span>`
      : cur;
    city.pop.querySelectorAll('button').forEach(b => b.setAttribute('aria-current', b.dataset.c === cur));
  };
  const ecoFit = () => {
    const e = cBtn.closest('.eco'),
      l = e && e.querySelector('.elogo');
    if (!l) return;
    e.classList.remove('tight');
    if (l.offsetWidth && cBtn.getBoundingClientRect().left - l.getBoundingClientRect().right < 12)
      e.classList.add('tight');
  };
  addEventListener('resize', ecoFit);
  document.addEventListener('copy:city', ecoFit);
  paint();
  ecoFit();
  document.fonts?.ready.then(ecoFit);
  document.addEventListener('copy:city-set', e => {
    const c = e.detail?.c;
    if (!CITIES.some(x => x[0] === c) || c === cur) return;
    cur = c;
    if (e.detail.save) {
      try {
        localStorage.setItem('copy-city', cur);
      } catch (e) {}
    }
    paint();
    document.dispatchEvent(new CustomEvent('copy:city', { detail: cur }));
  });
  city.pop.onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    cur = b.dataset.c;
    try {
      localStorage.setItem('copy-city', cur);
    } catch (e) {}
    paint();
    city.open(false);
    cBtn.focus();
    document.dispatchEvent(new CustomEvent('copy:city', { detail: cur }));
  };
  {
    let ask = false;
    try {
      ask = !localStorage.getItem('copy-city') && !sessionStorage.getItem('copy-city-q');
    } catch (e) {}
    if (ask)
      setTimeout(() => {
        if (!cBtn.offsetParent || shown) return;
        const q = document.createElement('div');
        q.className = 'cq';
        q.setAttribute('role', 'dialog');
        q.setAttribute('aria-label', 'Ваш город');
        q.innerHTML = `<p>Ваш город — <b>${cur}</b>?</p><div><button type="button" class="btn btn-p btn-sm" data-y>Да</button><button type="button" class="btn btn-g btn-sm" data-n>Другой город</button></div>`;
        document.body.append(q);
        cBtn.classList.add('hl');
        const put = () => {
          const b = cBtn.getBoundingClientRect();
          if (b.bottom < 0) return close();
          q.style.top = b.bottom + 8 + 'px';
          const w = q.offsetWidth,
            l = Math.min(Math.max(b.left, 12), innerWidth - w - 12);
          q.style.left = l + 'px';
          q.style.setProperty('--ax', b.left + b.width / 2 - l + 'px');
        };
        const close = () => {
          q.remove();
          cBtn.classList.remove('hl');
          try {
            sessionStorage.setItem('copy-city-q', '1');
          } catch (e) {}
          removeEventListener('scroll', onS, true);
          document.removeEventListener('pointerdown', onD, true);
        };
        const onS = () => {
            if (scrollY > 40) close();
            else put();
          },
          onD = e => {
            if (!q.contains(e.target) && !cBtn.contains(e.target)) close();
          };
        q.querySelector('[data-y]').onclick = () => {
          try {
            localStorage.setItem('copy-city', cur);
          } catch (e) {}
          close();
        };
        q.querySelector('[data-n]').onclick = () => {
          close();
          setTimeout(() => city.open(true));
        };
        cBtn.addEventListener('click', close, { once: true });
        put();
        requestAnimationFrame(() => q.classList.add('on'));
        addEventListener('scroll', onS, { passive: true, capture: true });
        addEventListener('resize', put);
        document.addEventListener('pointerdown', onD, true);
      }, 700);
  }

  const MSG = `<li class="mfast"><a href="fast-order.html">${ico('zap', 'mi')}Оформить заявку<span>перезвоним</span></a></li>
  <li class="mcall"><a data-ct="tel" href="tel:+74951561000">${ico('phone', 'mi')}Позвонить<span data-ct="tel-t">+7 495 156-10-00</span></a></li>
  <li><a data-ct="mail" href="mailto:zakaz@copy.ru">${ico('mail', 'mi')}Почта<span data-ct="mail-t">zakaz@copy.ru</span></a></li>
  <li><a href="#" data-todo="бот Telegram"><img src="icons/telegram.svg" alt="" width="20" height="20">Telegram<span>откроется чат</span></a></li>
  <li><a href="#" data-todo="WhatsApp" aria-label="WhatsApp, продукт Meta, откроется чат" data-tip="WhatsApp принадлежит компании Meta, признанной в России экстремистской организацией; её деятельность в России запрещена."><img src="icons/whatsapp.svg" alt="" width="20" height="20">WhatsApp*<span>откроется чат</span></a></li>
  <li><a href="#" data-todo="чат MAX"><img src="icons/max-flat.svg?v=2" alt="" width="20" height="20">MAX<span>откроется чат</span></a></li>`;
  const msg = dropdown(
    document.getElementById('msgBtn'),
    'msgPop',
    'Связаться',
    `<h3>Связаться · <span data-ct="city">Москва</span></h3><ul>${MSG}</ul>`,
  );
  msg.pop.dataset.anchor = '';
  
  const CT = {
    Москва: ['+7 495 156-10-00', 'zakaz@copy.ru'],
    Екатеринбург: ['+7 343 300-90-81', '343@copy.ru'],
    'Нижний Новгород': ['+7 831 218-00-01', '152@copy.ru'],
    Сочи: ['+7 862 277-70-01', '210@copy.ru'],
    Тюмень: ['+7 3452 21-59-83', '172@copy.ru'],
    Ярославль: ['+7 4852 60-80-41', '485@copy.ru'],
  };
  const ctPaint = () => {
    const ok = !!CT[cur],
      [t, m] = CT[cur] || ['номер уточняем', 'почту уточняем'];
    document.querySelectorAll('[data-ct="tel"]').forEach(a => {
      a.href = ok ? 'tel:' + t.replace(/[^+\d]/g, '') : '#';
      if (a.classList.contains('tel')) a.textContent = t;
    });
    document.querySelectorAll('[data-ct="tel-t"]').forEach(e => (e.textContent = t));
    document.querySelectorAll('[data-ct="mail"]').forEach(a => (a.href = ok ? 'mailto:' + m : '#'));
    document.querySelectorAll('[data-ct="mail-t"]').forEach(e => (e.textContent = m));
    document.querySelectorAll('[data-ct="city"]').forEach(e => (e.textContent = cur));
  };
  ctPaint();
  document.addEventListener('DOMContentLoaded', ctPaint);
  document.addEventListener('copy:city', ctPaint);

  const sBtn = document.getElementById('sBtn');
  if (sBtn) {
    const h = document.querySelector('.hdr'),
      f = h.querySelector('.search'),
      sc = h.querySelector('.scl');
    const res = document.createElement('div');
    res.className = 'hsr';
    res.id = 'hsr';
    res.addEventListener('click', e => {
      const a = e.target.closest('a[href]');
      if (a) goal('search_click', { q: f.q.value.trim(), to: a.getAttribute('href') });
    });
     res.setAttribute('role', 'region');
    res.setAttribute('aria-label', 'Результаты поиска');
    h.append(res);
    f.q.setAttribute('aria-controls', 'hsr');
    const esc = t => t.replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
    const norm = t =>
      t
        .toLowerCase()
        .replace(/ё/g, 'е')
        .replace(/[^a-zа-я0-9]+/g, ' ')
        .trim();
    let IX = null;
    const index = () => {
      const C = window.COPY_CATALOG,
        F = window.COPY_FULL || { groups: {}, extra: {} },
        seen = new Set(),
        a = [];
      const add = (t, u, k, w) => {
        const n = norm(t);
        if (seen.has(n)) return;
        seen.add(n);
        a.push({ t, u: C.url(u), p: u, k, w: n.split(' ') });
      };
      C.items.forEach(([t, u, g]) => {
        add(t, u, 'Раздел');
        g.forEach(([gt, gu, it]) => {
          const all = F.groups[gu]?.length ? F.groups[gu] : it;
          add(gt, gu, all.length ? 'Раздел' : '');
          all.forEach(([st, su]) => add(st, su, ''));
        });
      });
      Object.values(F.extra || {}).forEach(l => l.forEach(([st, su]) => add(st, su, '')));
      const GX = window.COPY_GIFTS;
      if (GX)
        [...GX.secs, ...GX.groups].forEach(([t, u]) => {
          const n = norm(t);
          if (seen.has(n)) return;
          seen.add(n);
          a.push({ t, u, p: '', k: 'Сувениры', w: n.split(' ') });
        });
      return a;
    };
    const gifts = q => {
      const G = window.COPY_GIFTS;
      if (!G) return [];
      const qw = norm(q).split(' ').filter(Boolean);
      if (!qw.length) return [];
      return G.items
        .map(([t, u, p, from, st, img, nc, art]) => {
          const w = norm(t + ' ' + art).split(' ');
          let s = 0;
          for (const x of qw) {
            const b = Math.max(0, ...w.map(y => wsc(x, y)));
            if (!b) return null;
            s += b;
          }
          return { t, u, p, from, st, img, nc, s: s + Math.log10(1 + st) / 20 };
        })
        .filter(Boolean)
        .sort((a, b) => b.s - a.s);
    };
    const load = (src, ok, cb) => {
      if (ok()) return cb();
      const sc = document.createElement('script');
      sc.src = new URL(src, me.src).href;
      sc.onload = cb;
      sc.onerror = cb;
      document.head.append(sc);
    };
    const needAll = cb =>
      needCat(() =>
        load(
          'data/catalog-full.js?v=2',
          () => window.COPY_FULL,
          () =>
            load(
              'data/blog.js?v=7',
              () => window.COPY_BLOG,
              () =>
                load(
                  'post.js?v=16',
                  () => window.COPY_RICON,
                  () =>
                    load(
                      'data/copycenters.js?v=6',
                      () => window.CC,
                      () => load('data/gifts-ix.js?v=3', () => window.COPY_GIFTS, cb),
                    ),
                ),
            ),
        ),
      );
    const ed1 = (a, b) => {
      if (a === b) return true;
      if (Math.abs(a.length - b.length) > 1) return false;
      let i = 0,
        j = 0,
        d = 0;
      while (i < a.length && j < b.length) {
        if (a[i] === b[j]) {
          i++;
          j++;
          continue;
        }
        if (++d > 1) return false;
        if (a.length > b.length) i++;
        else if (b.length > a.length) j++;
        else if (a[i + 1] === b[j] && a[i] === b[j + 1]) {
          i += 2;
          j += 2;
        } else {
          i++;
          j++;
        }
      }
      return d + (a.length - i) + (b.length - j) <= 1;
    };
    const wsc = (q, w) => {
      if (w === q) return 3;
      if (w.startsWith(q)) return 2;
      if (q.length >= 4) {
        const st = q.slice(0, q.length > 5 ? -2 : -1);
        if (w.startsWith(st)) return 1.5 + (q.length >= 5 && ed1(q, w) ? 0.4 : 0);
         if (
          q.length >= 5 &&
          (ed1(q, w.slice(0, q.length)) || ed1(q, w))
        )
          return 1;
      }
      return 0;
    };
    const STOP = new Set(['на', 'в', 'для', 'и', 'с', 'по', 'из', 'печать', 'распечатать', 'заказать', 'сделать']);
    const find = (q, all) => {
      const qw = norm(q).split(' ').filter(Boolean);
      if (!qw.length) return [];
      return IX.map(x => {
        let s = 0,
          hit = 0;
        for (const w of qw) {
          const b = Math.max(0, ...x.w.map(v => wsc(w, v)));
          if (!b) {
            if (all) return null;
            continue;
          }
          if (all || !STOP.has(w)) hit++;
          s += b;
        }
        if (!hit) return null;
        if (x.w[0].startsWith(qw[0])) s += 1;
        if (x.k) s += 0.5;
        return { ...x, s: s - x.w.length * 0.05 };
      })
        .filter(Boolean)
        .sort((a, b) => b.s - a.s);
    };
    const EN = "qwertyuiop[]asdfghjkl;'zxcvbnm,.`",
      RU = 'йцукенгшщзхъфывапролджэячсмитьбюё';
    const swap = q =>
      [...q.toLowerCase()]
        .map(c => {
          const i = EN.indexOf(c);
          return i < 0 ? c : RU[i];
        })
        .join('');
    const ORDER = /^№?\s*\d{6,}(-\d{1,2}-\d{2})?$/;
    const row = (u, t, o = {}) =>
      `<li><a href="${u}"${o.c ? ` class="${o.c}"` : ''}>${o.i ? ico(o.i) : ''}<b>${t}</b>${o.m ? `<span>${o.m}</span>` : ''}</a></li>`;
    const list = a => `<ul>${a.join('')}</ul>`;
    const chips = () => {
      const a = [...h.querySelectorAll('.qlinks a')].filter(x => !x.querySelector('svg'));
      return (
        '<h3>Часто ищут</h3><div class="sch">' +
        a.map(x => `<button type="button" data-q="${esc(x.textContent)}">${x.textContent}</button>`).join('') +
        '</div>'
      );
    };
    const all = q =>
      `<li><a class="hall" href="search/?s=${encodeURIComponent(q)}"><span class="lnk">Все <span class="lnk-e">результаты<svg viewBox="0 0 24 24" aria-hidden="true">${I.chev}</svg></span></span></a></li>`;
    const fast = q =>
      list([
        row('fast-order.html?q=' + encodeURIComponent(q), 'Оформить заявку', {
          c: 'mfast',
          i: 'zap',
          m: 'опишите, посчитаем',
        }),
      ]);
    const posts = q => {
      const B = window.COPY_BLOG;
      if (!B) return [];
      const qw = norm(q)
        .split(' ')
        .filter(w => w.length > 1);
      if (!qw.length) return [];
      return B.blog
        .map(([t, u, c, d, m, v, x]) => {
          const w = norm(t + ' ' + (c || '')).split(' ');
          let s = 0;
          for (const x of qw) {
            const b = Math.max(0, ...w.map(y => wsc(x, y)));
            if (!b) return null;
            s += b;
          }
          return { t, u, c, m, v, x, s: s + Math.log10(1 + v) / 10 };
        })
        .filter(Boolean)
        .sort((a, b) => b.s - a.s);
    };
    const ccs = q => {
      const L = window.CC,
        cq = norm(q);
      if (!L || cq.length < 4) return [];
      const qw = cq.split(' ');
      return L.map(p => {
        const w = norm(p.n + ' ' + p.a + ' ' + p.c).split(' ');
        let s = 0;
        for (const x of qw) {
          const b = Math.max(0, ...w.map(y => wsc(x, y)));
          if (b < 1.5) return null;
          s += b;
        }
        return { p, s };
      })
        .filter(Boolean)
        .sort((a, b) => b.s - a.s)
        .slice(0, 3)
        .map(({ p }) => ({
          u: 'copycenter/' + p.url.split('/').filter(Boolean).pop() + '/',
          t: 'Копицентр «' + p.n + '»',
          i: 'map',
          m: p.a,
        }));
    };
    const model = q => {
      const top = [];
      if (ORDER.test(q))
        top.push({
          u: 'status-zakaza/?order=' + encodeURIComponent(q.replace(/\D+/g, m => (m === '-' ? '-' : ''))),
          t: 'Статус заказа',
          i: 'box',
          m: q.replace(/^№?\s*/, '№ '),
        });
      const cq = norm(q),
        city = cq.length >= 3 && CITIES.find(([c]) => norm(c).startsWith(cq));
      if (city || /^(копи|адрес|где )/.test(cq))
        top.push({
          u: 'contacts/',
          t: 'Копицентры',
          i: 'map',
          m: (city || CITIES.find(x => x[0] === cur) || [cur])[0],
        });
      else if (!ORDER.test(q)) top.push(...ccs(q));
      let r = find(q, true),
        fix = '';
      if (!r.length && /[a-z\[\];',.`]/i.test(q)) {
        const sq = swap(q),
          sr = find(sq, true);
        if (sr.length) {
          r = sr;
          fix = sq;
        }
      }
      const ps = posts(fix || q);
      const gs = gifts(fix || q);
      return {
        top,
        r,
        fix,
        cats: r.filter(x => x.k),
        svc: r.filter(x => !x.k),
        posts: ps,
        gifts: gs,
        rel: r.length || top.length || ps.length || gs.length ? [] : find(q, false).slice(0, 4),
      };
    };
    window.copySearch = (q, cb) =>
      needAll(() => {
        IX = IX || index();
        cb(model(q));
      });
    const render = () => {
      const q = f.q.value.trim();
      if (q.length < 2) {
        res.innerHTML = chips();
        return;
      }
      if (!IX) {
        needAll(() => {
          IX = index();
          render();
        });
        return;
      }
      const { top: t0, cats, svc, fix, rel, posts: ps, gifts: gs } = model(q),
        top = t0.map(x => row(x.u, x.t, { i: x.i, m: esc(x.m) })),
        qq = fix || q;
      const T = x => row(x.u, esc(x.t), { m: /(^|\/)gifts\//.test(x.u) ? 'Сувениры' : x.k || 'Услуга', c: 'htype' }),
        feed = [...cats.slice(0, 2), ...svc.slice(0, 5)].map(T).concat(
          gs
            .slice(0, 3)
            .map(
              g =>
                `<li><a class="htype hgift" href="${g.u}"><img src="${g.img}" alt="" width="32" height="32" loading="lazy"><b>${esc(g.t)}</b><span>${g.from ? 'от ' : ''}${g.p.toLocaleString('ru-RU')}&nbsp;₽</span></a></li>`,
            ),
          ps.slice(0, 3).map(p => row(p.u, esc(p.t), { m: 'Статья', c: 'htype' })),
        );
      if (feed.length) {
        res.innerHTML =
          (top.length ? list(top) : '') +
          (fix ? `<p class="hfix">Показаны результаты по «${esc(fix)}»</p>` : '') +
          list(feed) +
          list([all(qq)]);
        return;
      }
      if (top.length) {
        res.innerHTML = list(top);
        return;
      }
      if (q.length > 2 && goal.z !== q) {
        goal.z = q;
        goal('search_zero', { q });
      }
      res.innerHTML =
        `<p class="hfix">По запросу «${esc(q)}» ничего не нашли</p>` +
        fast(q) +
        (rel.length ? '<h3>Похожее</h3>' + list(rel.map(x => row(x.u, esc(x.t), { m: x.k }))) : '') +
        chips();
    };
    f.addEventListener('reset', () => setTimeout(render));
    f.querySelector('.clr').addEventListener('pointerdown', e => e.preventDefault());
    document.addEventListener(
      'touchmove',
      e => {
        if (!h.classList.contains('sopen') || f.contains(e.target)) return;
        if (!res.contains(e.target) || res.scrollHeight <= res.clientHeight) e.preventDefault();
      },
      { passive: false },
    );
    f.onsubmit = e => {
      e.preventDefault();
      const q = f.q.value.trim();
      if (!q) return;
      const a = res.querySelector('a');
      location.href = ORDER.test(q) && a ? a.href : 'search/?s=' + encodeURIComponent(q);
    };
    const sb = () => {
      if (h.classList.contains('sopen'))
        h.style.setProperty('--sb', Math.round(f.getBoundingClientRect().bottom) + 'px');
    };
    [window.visualViewport, window].forEach(
      t => t && ['scroll', 'resize'].forEach(e => t.addEventListener(e, sb, { passive: true })),
    );
    h.addEventListener('transitionend', sb);
    const so = v => {
      if (v) render();
      h.classList.toggle('sopen', v);
      if (v) sb();
       setPh();
      sBtn.setAttribute('aria-expanded', v);
      if (v) f.q.focus();
      else f.q.blur();
    };
    sBtn.setAttribute('aria-expanded', false);
    sBtn.onclick = () => so(true);
    sc.onclick = () => so(false);
    const mq = matchMedia('(max-width:980px)'),
      mq320 = matchMedia('(max-width:359px)'),
      ph = f.q.placeholder,
      setPh = () =>
        (f.q.placeholder = mq320.matches
          ? 'Поиск'
          : mq.matches
            ? h.classList.contains('sopen')
              ? innerWidth < 386
                ? 'Услуга, сувенир, № заказа'
                : 'Услуга, сувенир или № заказа'
              : 'Поиск по сайту'
            : ph); 
    setPh();
    mq.addEventListener('change', setPh);
    mq320.addEventListener('change', setPh);
    const place = () => {
      const a = f.getBoundingClientRect(),
        b = h.getBoundingClientRect();
      res.style.setProperty('--sl', a.left - b.left + 'px');
      res.style.setProperty('--st', a.bottom - b.top + 6 + 'px');
      res.style.setProperty('--sw', a.width + 'px');
    };
    const drop = v => {
      if (v) {
        render();
        place();
      }
      h.classList.toggle('sdrop', v);
    };
    const toS = () => {
      if (mq.matches) {
        if (!h.classList.contains('sopen')) so(true);
      } else drop(true);
    };
    f.q.addEventListener('focus', toS);
    f.onclick = toS;
    res.addEventListener('click', e => {
      const b = e.target.closest('.sch [data-q]');
      if (!b) return;
      f.q.value = b.dataset.q;
      if (!mq.matches) f.q.focus();
      render();
    });
    f.q.addEventListener('input', () => {
      if (!mq.matches && !h.classList.contains('sdrop')) drop(true);
      else render();
    });
    addEventListener('resize', () => {
      if (h.classList.contains('sdrop')) place();
    });
    document.addEventListener('pointerdown', e => {
      if (!mq.matches && !f.contains(e.target) && !res.contains(e.target)) drop(false);
    });
    h.addEventListener('focusout', () =>
      setTimeout(() => {
        if (!mq.matches && !f.contains(document.activeElement) && !res.contains(document.activeElement)) drop(false);
      }),
    );
    h.addEventListener('keydown', e => {
      if (!f.contains(e.target) && !res.contains(e.target)) return;
      if (e.key === 'Escape') {
        if (mq.matches) so(false);
        else {
          drop(false);
          f.q.blur();
        }
        return;
      }
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      const L = [...res.querySelectorAll('a')],
        i = L.indexOf(document.activeElement);
      if (!L.length) return;
      e.preventDefault();
      const n = e.key === 'ArrowDown' ? i + 1 : i - 1;
      (n < 0 ? f.q : L[Math.min(n, L.length - 1)]).focus();
    });
  }
  document.addEventListener('DOMContentLoaded', () => {
    const p = new URLSearchParams(location.search),
      o = p.get('order'),
      q = p.get('q'),
      sn = document.getElementById('stNum'),
      fw = document.getElementById('foWhat');
    if (o && sn) sn.value = o;
    if (q && fw && !fw.value) fw.value = q;
  });

  {
    const TOP = {
      copy: [
        ['Плакаты', '/catalog/pechat-plakatov/'],
        ['Листовки', '/catalog/pechat-listovok/'],
        ['Фотопечать', '/catalog/pechat-fotografij/'],
        ['Кружки', '/catalog/pechat-na-kruzhkah/'],
        ['Визитки', '/catalog/pechat-vizitok/'],
        ['Чертежи', '/catalog/pechat-proektnoj-dokumentaczii/'],
      ],
    };
    const h = document.querySelector('.hdr'),
      ql = document.createElement('nav');
    ql.className = 'qlinks ny-on';
     ql.setAttribute(
      'aria-label',
      'Быстрые ссылки',
    );
    const ic = d =>
      `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const PG = {
      copy: [
        ['Требования к макетам', 'technical-requirements/', 'file'],
        ['Портфолио', 'portfolio/', 'img'],
      ],
    };
    ql.innerHTML =
      [...s.nav, ...(PG[k] || [])]
        .map(
          ([t, hr, i]) =>
            `<a href="${hr || '#'}">${i ? ic(I[i]) : ''}${i === 'map' ? `<span data-cc>${t}</span>` : t}</a>`,
        )
        .join('') +
      (TOP[k] || [])
        .map(
          ([t, u]) =>
            `<a href="${window.COPY_CATALOG?.url ? window.COPY_CATALOG.url(u) : u === '/catalog/pechat-vizitok/' ? 'vizitki.html' : 'catalog/' + u.split('/')[2] + '/'}">${t}</a>`,
        )
        .join('');
    h.append(ql);
    const ccW = n => {
      const a = n % 10,
        b = n % 100;
      return a === 1 && b !== 11 ? 'копицентр' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'копицентра' : 'копицентров';
    };
    const cc = () =>
      ql.querySelectorAll('[data-cc]').forEach(e => {
        const n = (CITIES.find(x => x[0] === cur) || [])[1];
        e.textContent = n ? n + ' ' + ccW(n) : 'Копицентры';
      });
    cc();
    document.addEventListener('copy:city', cc);
    const Y = () => Math.min(Math.max(scrollY, 0), document.documentElement.scrollHeight - innerHeight);
    const D = 48;
    let y0 = Y(),
      d = 0,
      t;
    const put = v => {
      d = v;
      h.style.setProperty('--qy', d);
      h.classList.toggle('qhide', d >= D);
    };
    addEventListener(
      'scroll',
      () => {
        const y = Y(),
          dy = y - y0;
        y0 = y;
        if (!dy) return;
        h.classList.remove('qsnap');
        const n = Math.min(D, Math.max(0, d + (dy > 0 && y <= 120 ? 0 : dy)));
        if (n !== d) put(n);
        clearTimeout(t);
        t = setTimeout(() => {
          if (d > 0 && d < D) {
            h.classList.add('qsnap');
            put(y <= 120 || d < D / 2 ? 0 : D);
          }
        }, 150);
      },
      { passive: true },
    );
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href="#"]');
    if (a) e.preventDefault();
  });
  {
    const sk = () => {
      const m = document.querySelector('main');
      if (!m || document.querySelector('.skip')) return;
      m.id ||= 'main';
      const a = document.createElement('a');
      a.className = 'skip';
      a.href = '#' + m.id;
      a.textContent = 'Перейти к содержимому';
      a.onclick = e => {
        e.preventDefault();
        m.tabIndex = -1;
        m.focus({ preventScroll: true });
        m.scrollIntoView();
      };
      document.body.prepend(a);
    };
    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', sk) : sk();
  }
  {
    const pb = document.createElement('div');
    pb.className = 'pblur';
    pb.setAttribute('aria-hidden', 'true');
    pb.innerHTML = '<i></i>'.repeat(5);
    document.body.prepend(pb);
    const hh = document.querySelector('.hdr'),
      ql = hh.querySelector('.qlinks');
    let last = '';
    const set = () => {
      const b = hh.getBoundingClientRect().bottom - (hh.classList.contains('qhide') && ql ? ql.offsetHeight : 0),
        v = Math.max(0, Math.round(b)) + 'px';
      if (v !== last) {
        last = v;
        document.documentElement.style.setProperty('--hb', v);
      }
    };
    let pt = -1;
    const top = e => {
      const v = Math.max(0, Math.min(40, Math.round(scrollY)));
      if (v !== pt) {
        pt = v;
        document.documentElement.style.setProperty('--pt', v + 'px');
      }
      if (scrollY < 60 || (e && e.type === 'scrollend')) set();
    };
     top();
    ['scroll', 'scrollend'].forEach(e =>
      addEventListener(e, top, { passive: true }),
    );  
    set();
    new ResizeObserver(set).observe(hh);
    new MutationObserver(set).observe(hh, { attributes: true, attributeFilter: ['class'] });
    
    const fix = () =>
      setTimeout(() => {
        last = '';
        set();
        top();
        pb.style.display = 'none';
        void pb.offsetHeight;
        pb.style.display = '';
      }, 350);
    let vh = visualViewport?.height || 0;
    visualViewport?.addEventListener('resize', () => {
      const v = visualViewport.height;
      if (v > vh + 80) fix();
      vh = v;
    });
    addEventListener('focusout', e => {
      if (e.target.matches?.('input,textarea,select')) fix();
    });
  }

  const mn = document.getElementById('mnBtn');
  if (mn) {
    const h = document.querySelector('.hdr'),
      mp = document.createElement('nav');
    mp.className = 'mpop';
    mp.id = 'mPop';
    mp.hidden = true;
    mp.setAttribute('aria-label', 'Меню');
    document.body.append(mp);
    mn.setAttribute('aria-controls', 'mPop');
    mn.setAttribute('aria-expanded', false);
    mn.insertAdjacentHTML('beforeend', '<i class="mbadge" aria-hidden="true"></i>');
    const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;'),
      B = 'https://copy.ru';
    const svg = (d, c = '') =>
      `<svg class="ico${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const go = (t, inner, ico) =>
      `<li><button type="button" data-go="${t}">${ico ? svg(ico) : ''}${inner}${svg(I.chev, ' ch')}</button></li>`;
    const lnk = (href, inner, ico, cur) =>
      `<li><a href="${href}"${cur ? ' aria-current="page"' : ''}>${ico ? svg(ico) : ''}${inner}</a></li>`;
    const DOM = {
      copy: 'copy.ru',
      ai: 'ai.copy.ru',
      gifts: 'copy.ru/gifts',
      pro: 'copy.ru/pro',
      b2b: 'copy.ru/b2b',
      api: 'bridge.copy.ru',
    };
    const DESC = {
      copy: 'копицентры и типография',
      ai: 'стикерпаки, футболки, кружки',
      gifts: 'с логотипом компании',
      pro: 'калькулятор и требования',
      b2b: 'для компаний',
      api: 'API и интеграции',
    };
    const BUY = [
      ['Требования к макетам', 'technical-requirements/', I.file],
      ['Оплата и доставка', 'payment-delivery/', I.truck] ,
      ['Портфолио', 'portfolio/', I.img],
      [
        'Генератор QR-кодов',
        'qr/',
        I.qr,
      ] ,
      ['Клуб привилегий', 'club/', I.crown],
    ];
    const EXT = '<svg class="ext" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>',
      NT = s => s.replace('<a ', '<a target="_blank" rel="noopener" ');
    const MORE = [
      [
        '',
        [
          ['О нас', 'about/'] ,
          ['Вакансии', 'vakansii/'] ,
          ['Скидки и акции', 'skidki-i-akczii/'],
          ['Новости', 'news/'],
          ['Блог', 'blog/'],
          ['Мобильные приложения', 'app/'] ,
          ['Арендодателям', 'landlord/'] ,
          [
            'Франшиза',
            'franchise/',
            0,
            1,
          ] ,
        ],
      ],
    ];
    const TOP = [
      ['Плакаты', 'pechat-plakatov'],
      ['Листовки', 'pechat-listovok'],
      ['Фото', 'pechat-fotografij'],
      ['Кружки', 'pechat-na-kruzhkah'],
      ['Визитки', 'pechat-vizitok'],
      ['Проектная документация', 'pechat-proektnoj-dokumentaczii'],
      ['Наклейки', 'pechat-nakleek'],
      ['Футболки', 'pechat-na-futbolkah'],
    ];
    const isDark = () =>
      (document.documentElement.dataset.theme ||
        (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
    const hd = (t, href, go, bt) =>
      `<button class="mbk" type="button" data-go="${go}">${svg(I.back)}${esc(bt)}</button><div class="mh"><h2>${href ? `<a href="${href}">${esc(t).replace(/(\S+)$/, '<span class="nw">$1' + svg(I.chev, ' ch') + '</span>')}</a>` : esc(t)}</h2></div>`;
    const views = {
      root: () => {
        const C = window.COPY_CATALOG;
        return (
          `<div class="mtop2"><b>${svg(I.flame)}Топ</b>${TOP.map(([t, u]) => `<a href="${C.url('/catalog/' + u + '/')}">${t}</a>`).join('')}</div><ul class="mcat">${C.items.map(([t, , , k], i) => go('s' + i, esc(t), KICO[k])).join('')}</ul>` +
          `<a class="btn btn-g mfast" href="fast-order.html">${svg(I.zap)}Оформить заявку</a>`  +
          `<ul class="mgrp">${s.nav.map(([t, hr, ic]) => lnk(hr || '#', t, I[ic])).join('')}${BUY.map(([t, u, ic, x]) => (x ? NT : String)(lnk(u[0] === '/' ? B + u : u, x ? t + EXT : t, ic))).join('')}${go('svc', 'Экосистема', I.grid)}</ul>` +
          `<ul>${go('co', 'О компании', I.bld)}<li><button type="button" role="switch" aria-checked="${isDark()}" data-theme>${svg(I.moon)}Тёмная тема<i class="tsw" aria-hidden="true"></i></button></li></ul>`
        );
      },
      co: () =>
        hd('О компании', '', 'root', 'Меню') +
        `<ul>${MORE.flatMap(([, l]) => l)
          .map(([t, u, , x]) => (x ? NT : String)(lnk(u[0] === '/' ? B + u : u, x ? t + EXT : t)))
          .join('')}</ul>`,
      svc: () =>
        hd('Экосистема', '', 'root', 'Меню') +
        `<ul>${Object.keys(SVC)
          .filter(o => !SVC[o].lp && !SVC[o].cat)
          .map(
            o =>
              `<li><a class="msvc" href="${SURL[o]}"${o === k ? ' aria-current="page"' : ''}><b>${SVC[o].tab}<small>${DESC[o]}</small></b><span>${DOM[o]}</span><i class="mchk">${o === k ? svg(I.check) : ''}</i></a></li>`,
          )
          .join('')}</ul>`,
      sec: i => {
        const C = window.COPY_CATALOG,
          [t, hr, g] = C.items[i];
        return (
          hd(t, C.url(hr), 'root', 'Меню') +
          '<ul>' +
          g.map(([gt, gh, it], j) => (it.length ? go(`g${i}_${j}`, esc(gt)) : lnk(C.url(gh), esc(gt)))).join('') +
          '</ul>'
        );
      },
      grp: (i, j) => {
        const C = window.COPY_CATALOG,
          [t, , g] = C.items[i],
          [gt, gh, it] = g[j];
        return hd(gt, C.url(gh), 's' + i, t) + '<ul>' + it.map(([n, u]) => lnk(C.url(u), esc(n))).join('') + '</ul>';
      },
    };
    
    {
      const cn = () => {
        let n = 0;
        try {
          n = (JSON.parse(localStorage.getItem('copy-cart')) || []).length;
        } catch (e) {}
        document.querySelectorAll('.h-cart').forEach(a => {
          let b = a.querySelector('.h-cn');
          a.setAttribute('aria-label', n ? `Корзина, позиций: ${n}` : 'Корзина');
          if (!n) {
            b && b.remove();
            return;
          }
          if (!b) {
            b = document.createElement('b');
            b.className = 'h-cn';
            b.setAttribute('aria-hidden', 'true');
            a.append(b);
          }
          b.textContent = n > 9 ? '9+' : n;
        });
      };
      cn();
      addEventListener('copy:cart', cn);
      addEventListener('storage', e => {
        if (e.key === 'copy-cart' || e.key === null) cn();
      });
    }
    
    {
      const um = () => {
        let m = null;
        try {
          m = JSON.parse(localStorage.getItem('copy-me'));
        } catch (e) {}
        document.querySelectorAll('.hicons a.u, a.u').forEach(a => {
          const l = a.querySelector('.lbl');
          if (l) l.textContent = m ? 'Кабинет' : 'Войти';
          a.setAttribute('aria-label', m ? 'Личный кабинет' : 'Войти');
        });
      };
      um();
      addEventListener('copy:me', um);
      addEventListener('storage', e => {
        if (e.key === 'copy-me' || e.key === null) um();
      });
    }
    {
      const hh = document.querySelector('.hdr');
      let st;
      const f = () => {
        const v = hh.getBoundingClientRect().top <= 0.5 && scrollY > 0;
        if (v !== st) {
          st = v;
          hh.classList.toggle('stk', v);
        }
      };
      f();
      addEventListener('scroll', f, { passive: true });
    }
    {
      const lg = document.querySelector('.hdr .logo'),
        l = document.querySelector('.eco .l');
      if (lg && l) {
        const c = lg.cloneNode(true);
        c.classList.replace('logo', 'dlogo');
        c.classList.add('cty');
        c.removeAttribute('id');
        (l.querySelector('.lp') || l).prepend(c);
      }
    }
    {
      const L = (u, t, ico, sub, cur) =>
          `<li><a href="${u}"${cur ? ' aria-current="page"' : ''}>${ico ? svg(ico, ' mi') : ''}${t}${sub ? `<span>${sub}</span>` : ''}</a></li>`,
        U = u => (u[0] === '/' ? B + u : u);
      const eb = document.getElementById('ecoBtn'),
        bb = document.getElementById('buyBtn'),
        cb = document.getElementById('coBtn');
      if (eb)
        dropdown(
          eb,
          'ecoPop',
          'Экосистема',
          `<ul>${Object.keys(SVC)
            .filter(o => !SVC[o].lp && !SVC[o].cat)
            .map(o => L(SURL[o], SVC[o].tab, '', DOM[o], o === k))
            .join('')}</ul>`,
        );
      if (bb)
        dropdown(
          bb,
          'buyPop',
          'Покупателям',
          `<ul>${L('status-zakaza/', 'Статус заказа', I.box)}${BUY.map(([t, u, ic, x]) => (x ? NT : String)(L(U(u), x ? t + EXT : t, ic))).join('')}</ul>`,
        );
      if (cb)
        dropdown(
          cb,
          'coPop',
          'О компании',
          `<ul>${MORE.flatMap(([, l]) => l)
            .map(([t, u, , x]) => (x ? NT : String)(L(U(u), x ? t + EXT : t)))
            .join('')}</ul>`,
        );
    }
    const show = (v, kb) => {
      mp.innerHTML = /^s\d+$/.test(v)
        ? views.sec(+v.slice(1))
        : /^g\d+_\d+$/.test(v)
          ? views.grp(...v.slice(1).split('_').map(Number))
          : views[v]();
      scrollTo(0, 0);
      const f = mp.querySelector('[aria-current="true"]') || mp.querySelector('a,button');
      f && f.focus({ focusVisible: kb });
    };
    let y = 0;
    const open = (v, kb) => {
      if (v && shown) shown.open(false);
      if (v) h.dataset.y = y = scrollY;
      h.classList.toggle('mopen', v);
      mp.hidden = !v;
      scrollTo(0, v ? 0 : y);
      mn.setAttribute('aria-expanded', v);
      if (v) needCat(() => !mp.hidden && show('root', kb));
      else mn.focus();
    };
    mn.onclick = e => open(mp.hidden, !e.detail);
    addEventListener('scroll', () => h.classList.toggle('mscr', !mp.hidden && scrollY > 0), { passive: true });
    try {
      const fy = sessionStorage.getItem('copy-menu');
      if (fy !== null) {
        sessionStorage.removeItem('copy-menu');
        open(true, false);
        h.dataset.y = y = +fy || 0;
        const end = () =>
          mp.childElementCount ? scrollTo(0, document.documentElement.scrollHeight) : setTimeout(end, 50);
        end();
      }
    } catch (e) {}
    mp.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      const kb = !e.detail;
      if (b.dataset.go) return show(b.dataset.go, kb);
      if (b.hasAttribute('data-theme')) {
        const m = isDark() ? 'light' : 'dark';
        copyTheme(m === (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') ? 'auto' : m);
        b.setAttribute('aria-checked', isDark());
      }
    };
    mp.addEventListener('keydown', e => {
      if (e.key === 'Escape') open(false);
    });
    matchMedia('(max-width:980px)').addEventListener('change', q => {
      if (!q.matches && !mp.hidden) open(false);
    });
  }
  {
    const fInit = () => {
      const ft = document.querySelector('footer');
      if (!ft) return;
      const R = document.documentElement;
      let q = 0;
      const upd = () => {
        q = 0;
        const fr = ft.getBoundingClientRect(),
          t = fr.top,
          hb =
            parseFloat(getComputedStyle(R).getPropertyValue('--hb')) ||
            document.querySelector('.hdr')?.getBoundingClientRect().bottom ||
            0;
        const typing = document.activeElement?.matches('input:not([type=checkbox],[type=radio]),textarea,select');
        R.classList.toggle('at-foot', (t < hb || fr.bottom <= innerHeight + 1) && !typing);
        R.classList.toggle('scrl', scrollY > 0 && !typing);
      };
      addEventListener(
        'scroll',
        () => {
          if (!q) q = requestAnimationFrame(upd);
        },
        { passive: true },
      );
      addEventListener('resize', upd);
      addEventListener('focusin', upd);
      addEventListener('focusout', () => setTimeout(upd));
      upd();
    };
    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fInit) : fInit();
  }

  function onReady(f) {
    document.readyState === 'loading' ? addEventListener('DOMContentLoaded', f) : f();
  }
  
  
  window.PROMOS = [
    {
      id: 'ny-calendars',
      pages: ['*'],
      cities: ['*'],
      href: 'catalog/pechat-kalendarej/',
      icon: 'gift',
      bar: 'Календари 2027 с логотипом',
      h: 'Календари и подарки <br>с&nbsp;логотипом',
      p: 'Квартальные, настольные, перекидные. Корпоративные наборы для команды и&nbsp;клиентов.',
      img: 'img/promo-calendars.webp?v=2',
    },
  ];
  window.promoNow = (() => {
    const here =
      (/\/(index\.html|home\.html)?$/.test(location.pathname) ? 'home ' : '') + location.pathname + location.search;
    let city = 'Москва';
    try {
      city = localStorage.getItem('copy-city') || sessionStorage.getItem('copy-city-guess') || city;
    } catch (e) {}
    const now = Date.now(),
      score = b => {
        if ((b.from && Date.parse(b.from) > now) || (b.to && now >= Date.parse(b.to))) return -9;
        const pg = b.pages.includes('*') ? 0 : b.pages.some(x => here.includes(x)) ? 2 : -9,
          ct = b.cities.includes('*') ? 0 : b.cities.includes(city) ? 1 : -9;
        return pg + ct;
      };
    const best = PROMOS.map((b, i) => [score(b), -i, b])
      .filter(x => x[0] >= 0)
      .sort((x, y) => y[0] - x[0] || y[1] - x[1])[0];
    return best ? best[2] : null;
  })();
  const PICO = {
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>',
  };
  if (promoNow && (document.querySelector('script[data-svc]')?.dataset.svc || 'copy') === 'copy') {
    const P =
        promoNow ,
      t = document.createElement('template');
    t.innerHTML = `<div class="pbar" id="pbar" data-id="${P.id}" hidden>
  <a href="${P.href}">${(PICO[P.icon] || '').replace('<svg ', '<svg class="pbar-i" ')}<span>${P.bar}</span><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></a>
  <button type="button" aria-label="Закрыть"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
</div>`;
    document.querySelector('.eco').before(t.content.firstElementChild);
    (() => {
      const b = document.getElementById('pbar'),
        k = 'pbar:' + b.dataset.id;
      let off = false;
      try {
        if (/[?&]promo\b/.test(location.search)) localStorage.removeItem(k);
        off = localStorage.getItem(k) === '1';
      } catch (e) {}
      b.hidden = off; 
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.setProperty('--mx', e.clientX - r.left + 'px');
        b.style.setProperty('--my', e.clientY - r.top + 'px');
      }); 
      
      if (matchMedia('(prefers-reduced-motion:no-preference)').matches) {
        const cv = document.createElement('canvas');
        cv.className = 'pbar-fx';
        cv.setAttribute('aria-hidden', 'true');
        b.prepend(cv);
        const x = cv.getContext('2d'),
          dpr = Math.min(2, devicePixelRatio || 1);
        let W = 0,
          H = 0,
          mx = -999,
          my = -999,
          hot = 0,
          vis = true,
          raf = 0;
        const fit = () => {
          W = b.clientWidth;
          H = b.clientHeight;
          cv.width = W * dpr;
          cv.height = H * dpr;
          x.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        fit();
        addEventListener('resize', fit, { passive: true });
        const worms = [
          ['#5FD3FF', 0.0, 1],
          ['#FF5FCB', 2.1, -1],
          ['#FFE35F', 4.2, 1],
          ['#C9B7FE', 1.1, -1],
        ].map(([c, p, d]) => ({ c, p, d, tr: [] }));
        b.addEventListener('pointermove', e => {
          const r = b.getBoundingClientRect();
          mx = e.clientX - r.left;
          my = e.clientY - r.top;
        });
        b.addEventListener('pointerleave', () => {
          mx = my = -999;
        });
        new IntersectionObserver(([e]) => {
          vis = e.isIntersecting;
          if (vis && !raf) raf = requestAnimationFrame(f);
        }).observe(b);
        const f = t => {
          raf = 0;
          if (!vis || b.hidden || 'lite' in document.documentElement.dataset) return;
          t /= 1000;
          hot += ((mx > -999 ? 1 : 0) - hot) * 0.08;
          x.clearRect(0, 0, W, H);
          for (const w of worms) {
            const sp = 0.06 + 0.02 * (w.p % 3) * 0.01,
              u = (((t * sp * w.d + w.p / 6) % 1) + 1) % 1,
              px = u * (W + 200) - 100,
              py = H / 2 + Math.sin(t * 1.3 + w.p) * H * 0.32 + Math.sin(px / 90 + w.p) * 6;
            w.tr.push([px, py]);
            if (w.tr.length > 46) w.tr.shift();
            if (w.tr.length > 1 && Math.abs(w.tr.at(-1)[0] - w.tr.at(-2)[0]) > 50) w.tr = [[px, py]];
            x.lineCap = x.lineJoin = 'round';
            for (let i = 1; i < w.tr.length; i++) {
              const k = i / w.tr.length;
              x.strokeStyle = w.c;
              x.globalAlpha = 0.55 * k;
              x.lineWidth = 2 + 9 * k;
              x.beginPath();
              x.moveTo(...w.tr[i - 1]);
              x.lineTo(...w.tr[i]);
              x.stroke();
            }
          }
          x.globalAlpha = 1;
          const g = 8;
          for (let yy = g / 2; yy < H; yy += g)
            for (let xx = ((yy / g) | 0) % 2 ? g : g / 2; xx < W; xx += g) {
              let r = 0.6 + 0.55 * (1 + Math.sin(xx / 70 - t * 1.6 + Math.sin(yy / 9 + t) * 0.8)) * 0.5;
              const d = Math.hypot(xx - mx, yy - my);
              if (d < 120) r += 2.4 * hot * (1 - d / 120) ** 2;
              x.fillStyle = `rgba(255,255,255,${0.1 + 0.25 * Math.min(1, (r - 0.6) / 2)})`;
              x.beginPath();
              x.arc(xx, yy, r, 0, 6.283);
              x.fill();
            }
          raf = requestAnimationFrame(f);
        };
        raf = requestAnimationFrame(f);
      }
      b.querySelector('button').onclick = () => {
        b.hidden = true;
        try {
          localStorage.setItem(k, '1');
        } catch (e) {}
      };
    })();
  }
  
  document.documentElement.dataset.ny = 'both';
  
  onReady(() => {
    const l = document.querySelector('.eco .elogo'),
      ps = [...document.querySelectorAll('#wm path')];
    if (!l || ps.length < 6) return;
    const d = i => ps[i].getAttribute('d'),
      S = 0.78,
      cx = 100,
      cy = 112,
      r = 96,
      rx = cx + r + 22;
    l.insertAdjacentHTML(
      'beforeend',
      `<svg class="wm-ny" viewBox="0 -14 ${Math.round(rx + (549 - 227) * S + 4)} 222" aria-hidden="true">
<defs><radialGradient id="nyBallV" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#B192FB"/><stop offset=".55" stop-color="#7334CF"/><stop offset="1" stop-color="#491889"/></radialGradient>
<linearGradient id="nyThr" gradientUnits="userSpaceOnUse" x1="0" y1="-48" x2="0" y2="2"><stop offset="0" stop-color="currentColor" stop-opacity="0"/><stop offset=".75" stop-color="currentColor" stop-opacity=".45"/></linearGradient>
<linearGradient id="nyCap" x1="0" x2="1"><stop offset="0" stop-color="#8b8b90"/><stop offset=".45" stop-color="#e2e2e6"/><stop offset="1" stop-color="#7d7d82"/></linearGradient></defs>
<path d="M${cx} -48V2" stroke="url(#nyThr)" stroke-width="6"/>
<circle cx="${cx}" cy="4" r="7" fill="none" stroke="url(#nyCap)" stroke-width="4"/>
<rect x="${cx - 16}" y="9" width="32" height="12" rx="3" fill="url(#nyCap)"/>
<g class="ny-ball"><circle class="ball" cx="${cx}" cy="${cy}" r="${r}"/>
<ellipse cx="${cx - 52}" cy="${cy - 56}" rx="17" ry="8" transform="rotate(-40 ${cx - 52} ${cy - 56})" fill="#fff" opacity=".4"/>
<path d="${d(5)}" fill="#fff" transform="translate(${cx} ${cy}) scale(${S}) translate(-139 -98.5)"/></g>
<g fill="currentColor" transform="translate(${rx} ${cy}) scale(${S}) translate(-227 -98.5)">${[0, 1, 2, 3, 4].map(i => `<path d="${d(i)}"/>`).join('')}</g></svg>`,
    );
    l.classList.add('ny-logo'); 
  });
  
  onReady(() => {
    const q = document.querySelector('.qlinks'),
      hd = document.querySelector('.hdr');
    if (!q || !hd) return;
    q.classList.add('ny-on');
    const F = document.createElement('div');
    F.className = 'ny-g';
    F.setAttribute('aria-hidden', 'true');
    hd.append(F);
    const C = ['c', 'm', 'y', 'k'];
    let mk = null;
    const holes = () => {
      if (!mk) return;
      const o = F.getBoundingClientRect(),
        r = parseFloat(getComputedStyle(q.querySelector('a')).borderRadius) || 8;
      mk.innerHTML =
        '<rect width="100%" height="100%" fill="#fff"/>' +
        [...q.querySelectorAll('a')]
          .map(a => {
            const b = a.getBoundingClientRect();
            return b.right < o.left || b.left > o.right
              ? ''
              : `<rect x="${(b.left - o.left).toFixed(1)}" y="${(b.top - o.top).toFixed(1)}" width="${b.width.toFixed(1)}" height="${b.height.toFixed(1)}" rx="${r}"/>`;
          })
          .join('');
    };
    const draw = () => {
      let z = 20261231;
      const R = () => (z = (z * 1664525 + 1013904223) >>> 0) / 4294967296;
      const W = hd.clientWidth,
        H = q.offsetHeight;
      F.style.top = q.offsetTop + 'px';
      F.style.height = H + 'px';
      
      const qa = q.querySelector('a')?.getBoundingClientRect(),
        qr = q.getBoundingClientRect(),
        pt = qa ? qa.top - qr.top : 8,
        pb = qa ? qa.bottom - qr.top : 40;
      const TX = [...q.querySelectorAll('a')].flatMap(a => {
        const w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT),
          o = [];
        let n;
        while ((n = w.nextNode()))
          if (n.data.trim()) {
            const g = document.createRange();
            g.selectNodeContents(n);
            const z = g.getBoundingClientRect();
            o.push([z.left - qr.left, z.top - qr.top, z.right - qr.left, z.bottom - qr.top]);
          }
        return o;
      }); 
      const T = [];
      let x = -10;
      while (x < W + 80) {
        const P =
          54 + R() * 76; 
        T.push({
          x,
          P,
          f: 0.28 + R() * 0.47,
          y0: pt - 1 - R() * 3,
          y1: pb + 1 + R() * 3,
          h1: 0.08 + R() * 0.5,
          h2: 0.08 + R() * 0.5,
        });
        x += P;
      } 
      let fr = '',
        bk = '',
        b = '',
        k = 0;
      const bulb = (px, py, L, ang) => {
        const cl = C[k++ % 4];
        L = Math.max(0, Math.min(L, H - 13 - py));
        return `<g class="${cl}" transform="translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${ang.toFixed(0)})">${L > 2 ? `<path class="w" d="M0 0q${(R() - 0.5) * 3} ${L / 2} 0 ${L.toFixed(1)}"/>` : ''}<g transform="translate(0 ${L.toFixed(1)})"><circle class="glow" cy="8" r="7.5"/><rect class="cap" x="-2" y="-.5" width="4" height="3.2" rx="1"/><ellipse class="bulb" cy="7.4" rx="3.4" ry="4.8"/></g></g>`;
      };
      T.forEach((t, i) => {
        const n = T[i + 1] || { x: t.x + t.P, y0: t.y0 },
          ex = t.x + t.P * t.f,
          dx = ex - t.x;
        
        const c1x = t.x + dx * t.h1,
          c1y = t.y0,
          c2x = ex - dx * t.h2,
          c2y =
            t.y1; 
        fr += `M${t.x.toFixed(1)} ${t.y0.toFixed(1)}C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${ex.toFixed(1)} ${t.y1.toFixed(1)}`;
        
        bk += `M${ex.toFixed(1)} ${t.y1.toFixed(1)}C${(ex + 4).toFixed(1)} ${t.y1.toFixed(1)} ${(n.x - 4).toFixed(1)} ${n.y0.toFixed(1)} ${n.x.toFixed(1)} ${n.y0.toFixed(1)}`;
        
        
        const at = u => {
          const v = 1 - u;
          return [
            v * v * v * t.x + 3 * v * v * u * c1x + 3 * v * u * u * c2x + u * u * u * ex,
            v * v * v * t.y0 + 3 * v * v * u * c1y + 3 * v * u * u * c2y + u * u * u * t.y1,
          ];
        };
        const r = R();
        if (r < 0.42) b += bulb(ex, t.y1, R() * 8, (R() - 0.5) * 30);
        else if (r < 0.62) b += bulb(t.x, t.y0, R() * 2, 180 + (R() - 0.5) * 50);
        else if (r < 0.9) {
          for (let a = 0; a < 4; a++) {
            const [px, py] = at(0.25 + R() * 0.5);
            if (!TX.some(z => px > z[0] - 6 && px < z[2] + 6 && py + 12 > z[1] && py < z[3])) {
              b += bulb(px, py, R() * 4, (R() - 0.5) * 50);
              break;
            }
          }
        }
      });
      F.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs><mask id="nyM" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"></mask></defs><path class="w bk" d="${bk}" mask="url(#nyM)"/><path class="w" d="${fr}"/>${b}</svg>`;
      mk = F.querySelector('#nyM');
      holes();
    };
    draw();
    addEventListener('resize', draw);
    let raf = 0;
    q.addEventListener(
      'scroll',
      () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(holes);
      },
      { passive: true },
    );
  });
})();

window.COPY_FMAX = 200 * 1048576;
window.COPY_FILES = (i, ul) => {
  const a = [...i.files],
    ok = a.filter(f => f.size <= COPY_FMAX);
  if (ok.length < a.length) {
    const d = new DataTransfer();
    ok.forEach(f => d.items.add(f));
    i.files = d.files;
  }
  ul.innerHTML = a
    .map(
      f =>
        `<li${f.size > COPY_FMAX ? ' class="err"' : ''}>${f.name.replace(/[<&]/g, '')} · ${(f.size / 1048576).toFixed(1).replace('.', ',')} МБ${f.size > COPY_FMAX ? ', не прикрепили: можно до 200 МБ' : ''}</li>`,
    )
    .join('');
};
window.COPY_FMSG = (i, e) => {
  if (!i || !e) return;
  if (e.dataset.t == null) e.dataset.t = e.textContent;
  const v = i.value.trim(),
    d = v.replace(/\D/g, '');
  e.textContent =
    i.type === 'tel' && d.length > 1
      ? 'В номере не хватает цифр'
      : i.type === 'email' && v
        ? 'Проверьте почту, например name@mail.ru'
        : e.dataset.t;
};
{
  const PC = () => matchMedia('(min-width:981px) and (hover:hover) and (pointer:fine)').matches,
    SEL = 'a[href^="tel:"],a[href^="mailto:"],[data-tip]';
  let tip, cur;
  const show = (a, ok) => {
    if (!tip) {
      tip = document.createElement('div');
      tip.className = 'tip';
      tip.setAttribute('role', 'status');
      document.body.append(tip);
    }
    tip.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span>' +
      (a.dataset.tip || (ok ? 'Скопировано' : 'Скопировать')) +
      '</span>';
    tip.classList.toggle('ok', ok);
    const rg = document.createRange(),
      tw = document.createTreeWalker(a, NodeFilter.SHOW_TEXT),
      r = { left: 1 / 0, right: -1 / 0, bottom: -1 / 0 };
    while (tw.nextNode())
      if (tw.currentNode.data.trim()) {
        rg.selectNodeContents(tw.currentNode);
        const q = rg.getBoundingClientRect();
        if (!q.width) continue;
        r.left = q.left;
        r.right = q.right;
        r.bottom = q.bottom;
        break;
      }
    if (r.right < r.left) {
      const q = a.getBoundingClientRect();
      r.left = q.left;
      r.right = q.right;
      r.bottom = q.bottom;
    }
    if (r.bottom <= 0 || r.right <= r.left || r.bottom > innerHeight) {
      tip.classList.remove('on');
      cur = null;
      return;
    }
    const w = tip.offsetWidth / 2 + 8;
    tip.style.left = Math.min(Math.max((r.left + r.right) / 2, w), innerWidth - w) + 'px';
    tip.style.top = r.bottom + 6 + 'px';
    cur = a;
    requestAnimationFrame(() => tip.classList.add('on'));
  };
  const hide = a => {
    if (tip && cur === a) {
      tip.classList.remove('on');
      cur = null;
    }
  };
  document.addEventListener('mouseover', e => {
    const a = e.target.closest(SEL);
    if (a && a !== cur && PC()) show(a, false);
  });
  document.addEventListener('mouseout', e => {
    const a = e.target.closest(SEL);
    if (a && !a.contains(e.relatedTarget)) hide(a);
  });
  document.addEventListener('focusin', e => {
    const a = e.target.closest(SEL);
    if (a && PC() && a.matches(':focus-visible')) show(a, false);
  });
  document.addEventListener('focusout', e => {
    const a = e.target.closest(SEL);
    if (a) hide(a);
  });
  addEventListener('scroll', () => cur && hide(cur), { passive: true, capture: true });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="tel:"],a[href^="mailto:"]');
    if (!a || !PC()) return;
    e.preventDefault();
    const v = decodeURIComponent(
        a
          .getAttribute('href')
          .replace(/^(tel|mailto):/, '')
          .split('?')[0],
      ),
      t = a.href.startsWith('tel:')
        ? a.textContent
            .trim()
            .match(/\+?[\d\s()-]{7,}/)?.[0]
            .trim() || v
        : v;
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject())
      .catch(() => {
        const i = document.createElement('textarea');
        i.value = t;
        document.body.append(i);
        i.select();
        document.execCommand('copy');
        i.remove();
      })
      .finally(() => show(a, true));
  });
}

{
  const fade = el => {
    if (!el) return;
    const top = el.scrollTop > 1,
      more = el.scrollTop + el.clientHeight < el.scrollHeight - 1;
    el.style.setProperty('--ft', top ? '32px' : '0px');
    el.style.setProperty('--fb', more ? '48px' : '0px');
  };
  const all = () => document.querySelectorAll('.kpop .kside,.kpop .kmain').forEach(fade);
  document.addEventListener(
    'scroll',
    e => {
      const t = e.target;
      if (t.classList && t.matches('.kside,.kmain')) fade(t);
    },
    true,
  );
  const kp = document.getElementById('catPop');
  if (kp) {
    new MutationObserver(() => requestAnimationFrame(all)).observe(kp, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['hidden'],
    });
    addEventListener('resize', all, { passive: true });
  }
}


(() => {
  const b = document.querySelector('.eco .thm');
  if (!b) return;
  const dk = () =>
    (document.documentElement.dataset.theme ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  const up = () => {
    b.setAttribute('aria-checked', dk());
  };
  up();
  b.onclick = () => {
    const m = dk() ? 'light' : 'dark';
    copyTheme(m === (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') ? 'auto' : m);
    up();
  };
  addEventListener('copy:theme', up);
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', up);
})();


(() => {
  const cut = s => {
    const d = s.querySelector(':scope>details.seo-more');
    if (!d || s.classList.contains('seo-cut')) return;
    d.querySelector(':scope>summary')?.remove();
    const b = document.createElement('div');
    b.className = 'seo-b';
    const h = s.querySelector(':scope>.seo-h');
    for (let n = h ? h.nextSibling : s.firstChild, x; n; n = x) {
      x = n.nextSibling;
      if (n === d) {
        b.append(...d.childNodes);
        d.remove();
      } else b.append(n);
    }
    b.insertAdjacentHTML('beforeend', '<div class="seo-gl" aria-hidden="true"><i></i><i></i><i></i><i></i></div>');
    const t = document.createElement('button');
    t.type = 'button';
    t.className = 'seo-t';
    t.setAttribute('aria-expanded', 'false');
    t.textContent = 'Подробнее';
    s.append(b, t);
    s.classList.add('seo-cut');
    let M = 240;
    const fit = () => {
      if (s.classList.contains('open')) return;
      const L =
        innerWidth >= 981 && s.parentElement.classList.contains('seo2') && s.parentElement.querySelector('.seo-also-t');
      M = L ? Math.max(160, Math.round(L.getBoundingClientRect().bottom - b.getBoundingClientRect().top)) : 240;
      const all = b.scrollHeight <= M + 48;
      s.classList.toggle('seo-all', all);
      b.style.maxHeight = all ? 'none' : M + 'px';
    };
    t.onclick = () => {
      const o = !s.classList.contains('open');
      b.style.maxHeight = b.scrollHeight + 'px';
      if (o) {
        s.classList.add('open');
        b.addEventListener(
          'transitionend',
          () => {
            if (s.classList.contains('open')) b.style.maxHeight = 'none';
          },
          { once: true },
        );
      } else {
        b.offsetHeight;
        s.classList.remove('open');
        b.style.maxHeight = M + 'px';
        const r = s.getBoundingClientRect();
        if (r.top < 0) scrollBy({ top: r.top - 120, behavior: 'smooth' });
      }
      t.textContent = o ? 'Свернуть' : 'Подробнее';
      t.setAttribute('aria-expanded', o);
    };
    fit();
    addEventListener('resize', fit);
    addEventListener('load', fit);
    document.fonts?.ready.then(fit);
  };
  const go = () => document.querySelectorAll('.seo').forEach(cut);
  window.seoCut = go;
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', go) : go();
})();
(() => {
  let n = 0;
  const box = i => i.closest('.ff,[data-req]'),
    err = b =>
      b.querySelector('.err') ||
      (b.dataset.req && b.closest('form')?.querySelector(`.err[data-for="${b.dataset.req}"]`)),
    link = i => {
      const b = box(i),
        e = b && err(b);
      if (!e) return;
      if (!e.id) e.id = 'fe' + ++n;
      const d = (i.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
      if (!d.includes(e.id)) i.setAttribute('aria-describedby', d.concat(e.id).join(' '));
    },
    field = b => b.querySelector('input:not([type=hidden]),textarea,select');
  document.addEventListener('focusin', e => {
    if (e.target.matches?.('input,textarea,select')) link(e.target);
  });
  new MutationObserver(ms =>
    ms.forEach(m => {
      const b = m.target;
      if (!b.classList?.contains('ff') && !b.hasAttribute?.('data-req')) return;
      const i = field(b);
      if (!i) return;
      link(i);
      b.classList.contains('bad') ? i.setAttribute('aria-invalid', 'true') : i.removeAttribute('aria-invalid');
    }),
  ).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['class'] });
})();
if (location.protocol === 'file:')
  document.addEventListener(
    'click',
    e => {
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a || e.defaultPrevented) return;
      const u = new URL(a.getAttribute('href'), document.baseURI);
      if (u.protocol === 'file:' && u.pathname.endsWith('/')) {
        u.pathname += 'index.html';
        a.href = u.href;
      }
    },
    true,
  );

{
  const ed = el => {
    const m = el.scrollWidth > el.clientWidth + 2;
    el.toggleAttribute('data-fl', m && el.scrollLeft > 2);
    el.toggleAttribute('data-fr', m && el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  };
  const all = () => document.querySelectorAll('.how-t').forEach(ed);
  document.addEventListener(
    'scroll',
    e => {
      const t = e.target;
      if (t.classList && t.classList.contains('how-t')) ed(t);
    },
    { capture: true, passive: true },
  );
  addEventListener('resize', all, { passive: true });
  addEventListener('load', all);
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', all) : all();
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(all);
    document.addEventListener('DOMContentLoaded', () =>
      document.querySelectorAll('.how-t').forEach(e => ro.observe(e)),
    );
  }
}
