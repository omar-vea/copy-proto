
(() => {
  const F = window.COPY_FULL || { groups: {}, seo: {}, img: {} },
    C0 = window.COPY_CATALOG,
    C = {
      ...C0,
      items: C0.items.map(r => [
        r[0],
        r[1],
        r[2].map(g => [g[0], g[1], F.groups[g[1]]?.length ? F.groups[g[1]] : g[2], ...g.slice(3)]),
        ...r.slice(3),
      ]),
    },
    IMG = Object.assign({}, F.img, window.COPY_IMG),
    B = C.base,
    q = new URLSearchParams(location.search);
  const slug = u => u.split('/').filter(Boolean).pop(),
    esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const CHEV =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
  const prod = u => window.COPY_CATALOG.url(u);
  const PG = new Set([
    '/catalog/broshyurovka/',
    '/catalog/fotopechat-onlajn/',
    '/catalog/interernaya-pechat-onlajn-zakaz/',
    '/catalog/kopirovanie-dokumentov/',
    '/catalog/laminirovanie-dokumentov/',
    '/catalog/listovaya-pechat-onlajn/',
    '/catalog/listovaya-poligrafiya/',
    '/catalog/naklejki-onlajn/',
    '/catalog/odezhda-i-tekstil-onlajn/',
    '/catalog/pechat-dokumentov/',
    '/catalog/pechat-foto-na-dokumenty/',
    '/catalog/pechat-fotografij/',
    '/catalog/pechat-fotokalendarej/',
    '/catalog/pechat-fotoknig/',
    '/catalog/pechat-kalendarej/',
    '/catalog/pechat-nakleek/',
    '/catalog/pechat-proektnoj-dokumentaczii/',
    '/catalog/pechat-vizitok/',
    '/catalog/pechati-i-shtampy-onlajn/',
    '/catalog/reklamnye-konstrukczii/',
    '/catalog/skanirovanie-dokumentov/',
    '/catalog/stikerpaki/',
    '/catalog/suveniry-onlajn/',
    '/catalog/tverdyj-pereplet/',
  ]);
  const gUrl = g => (g[2].length && !PG.has(g[1]) ? 'catalog/' + slug(g[1]) + '/' : prod(g[1])),
    rUrl = r => 'catalog/' + slug(r[1]) + '/';
  const tile = (name, href, img) =>
    `<a href="${href}"><b>${esc(name)}</b>${img ? `<img class="ob-w" src="${img.startsWith('/') ? B + img : img}" alt="" width="300" height="146" loading="lazy" decoding="async">` : '<svg class="ob-co" viewBox="69 33.6 141 128.8" aria-hidden="true"><use href="#wm" width="618" height="196"/></svg>'}</a>`;
  const word = (n, a, b, c) => {
    n = Math.abs(n) % 100;
    const k = n % 10;
    return n > 10 && n < 20 ? c : k > 1 && k < 5 ? b : k === 1 ? a : c;
  };
  let R = null,
    G = null;
  const key = q.get('r') || q.get('g') || (location.pathname.match(/\/catalog\/([^/]+)\/?$/) || [])[1];
  R = C.items.find(r => slug(r[1]) === key) || null;
  if (!R)
    for (const r of C.items)
      for (const g of r[2])
        if (!G && g[2].length && slug(g[1]) === key) {
          R = r;
          G = g;
        }
  if (G && PG.has(G[1])) {
    location.replace(prod(G[1]));
    return;
  }
  if (!R) {
    location.replace('home.html#cat');
    return;
  }
  const cr = [['Главная', 'home.html']];
  if (R) cr.push([R[0], rUrl(R)]);
  if (G) cr.push([G[0]]);
  
  {
    const trail = [...cr.slice(1).map(([n, h]) => [n, h || location.pathname + location.search])];
    trail[trail.length - 1][1] = location.pathname + location.search;
    document.addEventListener(
      'click',
      e => {
        const a = e.target.closest('main a[href]');
        if (!a || a.origin !== location.origin) return;
        try {
          sessionStorage.setItem('copy-trail', JSON.stringify({ to: a.pathname, trail }));
        } catch (_) {}
      },
      true,
    );
  }
  const last = cr.pop();
  document.getElementById('crumbs').innerHTML =
    cr.map(([n, h]) => `<a href="${h}">${esc(n)}</a><span>/</span>`).join('') + `<span>${esc(last[0])}</span>`;
  const title = G ? G[0] : R[0];
  document.getElementById('catH').textContent = title;
  document.title = title + ' — COPY.RU';
  const LEAD = {
    'copy-center': 'Печать и копирование документов, сканирование, ламинирование, брошюровка и твёрдый переплёт.',
    photopechat: 'Фото любого размера, фото на документы, фотокниги, фотокалендари и сувениры с вашими снимками.',
    'operativnaya-poligrafiya': 'Визитки, листовки, буклеты, открытки и наклейки.',
    'shirokoformatnaya-pechat': 'Плакаты, баннеры, интерьерная и наружная печать, чертежи больших форматов.',
    typographia: 'Большие тиражи: каталоги, журналы, календари, коробки, упаковка, этикетки, папки.',
    'graficheskij-dizajn':
      'Дизайн визиток, листовок, каталогов, баннеров, упаковки и фирменного стиля. Подготовим макет к печати.',
    'korporativnye-suveniry': 'Одежда, посуда, ручки, сумки, ежедневники и подарочные наборы с вашим логотипом.',
    'tematicheskaya-poligrafiya': 'Меню, приглашения, бейджи, наклейки для маркетплейсов и открытки к праздникам.',
    'poligraficheskie-tehnologii': 'Способы печати и отделки: ламинация, тиснение, лак, брошюровка и переплёт.',
    'online-typographia':
      'Листовки, наклейки, стикерпаки, фото, сувениры и печати. Заказ на сайте, без визита в копицентр.',
  };
  const lead = !G && R && LEAD[slug(R[1])];
  if (lead) {
    const l = document.getElementById('catL');
    l.textContent = lead;
    l.hidden = false;
  }
  const top = document.getElementById('catTop');
  if (G) {
    top.innerHTML = G[2].map(s => tile(s[0], prod(s[1]), IMG[s[1]])).join('');
    top.hidden = false;
    top.classList.toggle('no-ob', !G[2].some(s => IMG[s[1]]));
  } else {
    const isB = g => g[2].length;
    const seen = new Set(),
      uniq = a =>
        a.filter(x => {
          const k = prod(x[1]);
          return !seen.has(k) && seen.add(k);
        });
    const pgs = R[2]
        .filter(isB)
        .map(g => [g[0], g[1], uniq(g[2])])
        .filter(g => g[2].length),
      solo = R[2].filter(g => !g[2].length),
      ext = uniq(F.extra[slug(R[1])] || []),
       grp =
        R[2].filter(g => g[2].length && !isB(g)),
      VC = 6;
    if (solo.length === 1 && pgs.length) {
      ext.unshift([solo[0][0], solo[0][1]]);
      solo.length = 0;
    }
    const GAL = { '/catalog/pechat-vizitok/': 'img/vizitki.webp?v=1' };
    const gim = g => GAL[g[1]] || IMG[g[1]] || IMG[g[2][0][1]],
      allIm = pgs.every(gim);
    const card = g => {
      const im = allIm && gim(g),
        n = g[2].length,
        cut = n > VC + 1 ? VC - 1 : n;
      return `<div class="cat-p"><h2 class="cat-pm"><a href="${gUrl(g)}">${esc(g[0])
        .replace(/ (\S{1,3}) (?=\S+$)/, ' $1\u00a0')
        .replace(
          /(\S+)$/,
          '<span class="nw">$1' +
            (im ? `<img src="${im.startsWith('/') ? B + im : im}" alt="" loading="lazy" decoding="async">` : '') +
            CHEV +
            '</span>',
        )}</a></h2><ul class="cat-pl">${g[2].map((x, i) => `<li${i >= cut ? ' hidden' : ''}><a href="${prod(x[1])}">${esc(x[0])}</a></li>`).join('')}${n > cut ? `<li><button type="button">Ещё ${n - cut}</button></li>` : ''}</ul></div>`;
    };
    if (pgs.length || ext.length) {
      const pe = document.getElementById('catPg');
      pe.innerHTML =
        pgs.map(card).join('') +
        (ext.length
          ? `<div class="cat-p"><h2 class="cat-pm">Ещё услуги</h2><ul class="cat-pl">${ext.map(([n, u]) => `<li><a href="${prod(u)}">${esc(n)}</a></li>`).join('')}</ul></div>`
          : '');
      pe.hidden = false;
      pe.addEventListener('click', e => {
        const b = e.target.closest('.cat-pl button');
        if (!b) return;
        const u = b.closest('ul'),
          f = u.querySelector('li[hidden] a');
        u.querySelectorAll('li[hidden]').forEach(l => (l.hidden = false));
        b.parentElement.remove();
        f && f.focus({ preventScroll: true });
      });
    }
    if (solo.length) {
      top.innerHTML = solo.map(g => tile(g[0], prod(g[1]), IMG[g[1]])).join('');
      top.hidden = false;
    }
  }
  const SEO = {
    'operativnaya-poligrafiya': `<h2 class="seo-h">Особенности услуги оперативной полиграфии в Copy.ru</h2><p>Широкий спектр продукции. Во-первых, мы предлагаем разнообразные виды продукции, которые могут быть напечатаны в рамках оперативной полиграфии. Это могут быть визитные карточки, буклеты, пресс-релизы, упаковки, плакаты, меню и многое другое.</p><details class="seo-more"><summary>Подробнее</summary><p>Скорость выполнения заказа. Во-вторых, оперативная полиграфия предполагает максимально быстрые сроки выполнения. Так, заказы могут быть готовы всего за несколько часов или дней, в зависимости от сложности и объема печати. Это особенно актуально для компаний, которым срочно нужны рекламные материалы.</p><p>Качество печати. Кроме того, мы используем современное оборудование и технологии печати. Это позволяет добиться высокого качества изображений и текста.</p><p>Индивидуальный подход. Наши специалисты предоставляют помощь в выборе материалов и вариантов исполнения, учитывая специфические нужды каждого клиента.</p><p>Конкурентные цены. Мы предлагаем доступные цены на услуги оперативной полиграфии, делая акцент на соотношении цены и качества. Поэтому печать полиграфической продукции в нашем копицентре может быть выгодна малым бизнесам и индивидуальным предприятиям.</p><p>Доставка и самовывоз. Заказы могут быть доставлены по указанному адресу. Это обеспечивает гибкость сервиса для наших клиентов и позволяет выбирать наиболее удобный способ получения печатной продукции.</p><p>Дополнительные услуги. Кроме того, мы предлагаем сопутствующие услуги, такие как дизайн полиграфической продукции, создание логотипов, а также услуги по брендированию.</p></details>`,
  };
  const seo = !G && R && SEO[slug(R[1])];
  if (seo) {
    document.getElementById('seoT').innerHTML = seo;
    document.getElementById('seo').hidden = false;
  }
  const also = !G && R && (F.seo[slug(R[1])] || []);
  if (also.length) {
    const t = document.getElementById('seoT');
    t.insertAdjacentHTML(
      'beforeend',
      `<p class="seo-also">Ещё по теме: ${also.map(([n, u]) => `<a href="${prod(u)}">${esc(n)}</a>`).join(', ')}</p>`,
    );
    document.getElementById('seo').hidden = false;
  }
})();
