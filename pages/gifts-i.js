const { G, E, N, sv, url, card, stock, price } = Gifts,
  $ = id => document.getElementById(id);
let K = location.pathname
  .replace(/\/index\.html$/, '/')
  .replace(/\/$/, '')
  .split('/')
  .pop();
if (!G.items[K]) K = Object.keys(G.items)[0];
const OK = '<svg class="cf-ok" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
const PRINT = g => {
  const cup = /krujki/.test(g),
    wear = /^promo-odezhda/.test(g) || /teplye-podarki/.test(g),
    pr = (G.groups[g] || G.secs[g.split('/')[0]]).pr || [];
  return [
    [
      'how',
      'Вид нанесения',
      (pr.length ? pr : ['Тампопечать', 'УФ-печать', 'Лазерная гравировка'])
        .slice(0, 6)
        .map((t, i) => [t, [60, 90, 45, 55, 70, 80][i]]),
    ],
    [
      'where',
      'Место',
      cup
        ? [
            ['Одна сторона', 0],
            ['Две стороны', 40],
            ['По кругу', 70],
          ]
        : wear
          ? [
              ['Грудь', 0],
              ['Спина', 0],
              ['Грудь и спина', 120],
              ['Рукав', 0],
            ]
          : [
              ['Одна сторона', 0],
              ['Две стороны', 40],
            ],
    ],
    [
      'size',
      'Размер нанесения',
      cup
        ? [
            ['До 8×8 см', 0],
            ['До 20×8 см', 30],
          ]
        : wear
          ? [
              ['До 10×10 см', 0],
              ['До А4', 60],
              ['До А3', 140],
            ]
          : [
              ['До 5×5 см', 0],
              ['До 10×10 см', 35],
            ],
    ],
  ];
};
let mode = 'none',
  Q = {},
  P = {};
const ED = (() => {
  const e = new URLSearchParams(location.search).get('e');
  if (!e) return '';
  try {
    const o = JSON.parse(e);
    Q = o.q || {};
    mode = o.m === 'print' ? 'print' : 'none';
    P = o.p || {};
    return e;
  } catch (_) {
    return '';
  }
})();
const edOf = x => x.gift && x.edit && x.edit.includes('?e=') && decodeURIComponent(x.edit.split('?e=')[1]) === ED;
const rub = n => N(n) + '&nbsp;₽';
function render() {
  const it = G.items[K],
    fam = G.fam[it.fam] || [K],
    g = it.g,
    [sec] = g.split('/'),
    SC = G.secs[sec],
    GR = G.groups[g];
  document.title = it.n + (it.c ? ', ' + it.c : '') + ' — сувениры COPY.RU';
  $('crumbs').innerHTML = [
    '<a href="home.html">Главная</a>',
    '<a href="gifts/">Сувениры</a>',
    `<a href="gifts/catalog/${sec}/">${E(SC.t)}</a>`,
    GR ? `<a href="gifts/catalog/${g}/">${E(GR.t)}</a>` : '',
  ]
    .filter(Boolean)
    .join('<span>/</span>');
  $('h1').textContent = it.n;
  $('art').textContent = it.art;
  const fv = Gifts.G && JSON.parse(localStorage.getItem('copy-fav') || '[]').includes(K);
  const thOn = fam.some(k => (G.items[k]?.gal.length || 0) > 1);
  $('gal').classList.toggle('gx-g1', !thOn);
  $('gal').innerHTML =
    `<div class="gx-sls" id="sls">${it.gal.map((u, i) => `<div class="gx-sl"><img src="${E(u)}" alt="${i ? '' : E(it.n)}" ${i ? 'loading="lazy"' : ''} decoding="async"></div>`).join('')}</div>
    ${it.gal.length > 1 ? `<div class="dots" id="gd">${it.gal.map((_, i) => `<button type="button" aria-label="Фото ${i + 1}"${i ? '' : ' aria-current="true"'}></button>`).join('')}</div>` : ''}${thOn ? `<div class="gx-th" id="th">${it.gal.map((u, i) => `<button type="button" aria-label="Фото ${i + 1}"${i ? '' : ' aria-current="true"'}><img src="${E(u)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
    <button type="button" class="gx-fav" aria-pressed="${fv}" aria-label="В избранное" data-fav="${K}">${sv('<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>')}</button>`;
  const sl = $('sls'),
    go = i => sl.scrollTo({ left: i * sl.clientWidth + i * 8, behavior: 'smooth' });
  sl.onscroll = () => {
    const i = Math.round(sl.scrollLeft / (sl.clientWidth + 8));
    document
      .querySelectorAll('#gd button,#th button')
      .forEach(b => b.toggleAttribute('aria-current', [...b.parentElement.children].indexOf(b) === i));
  };
  document
    .querySelectorAll('#gd button,#th button')
    .forEach(b => (b.onclick = () => go([...b.parentElement.children].indexOf(b))));
  const th = $('th');
  if (th) {
    const f = () => th.toggleAttribute('data-fb', th.scrollTop + th.clientHeight < th.scrollHeight - 2);
    th.onscroll = f;
    requestAnimationFrame(f);
  }
  const pd = new Set(it.sz.map(r => r[1])).size > 1;
  $('pp').innerHTML = `${pd ? '<small>от</small>' : ''}${rub(price(it))}<small>за&nbsp;шт</small>`;
  draw();
  desc();
  const sim = [...new Set([...(GR ? GR.items : []), ...SC.items])]
    .filter(k => G.items[k] && G.items[k].fam !== it.fam)
    .sort((a, b) => stock(G.items[b]) - stock(G.items[a]))
    .slice(0, 10);
  $('sim').innerHTML = sim.map(card).join('');
  fade();
}
function fade() {
  const g = $('sim'),
    f = () => {
      g.toggleAttribute('data-fl', g.scrollLeft > 2);
      g.toggleAttribute('data-fr', g.scrollLeft + g.clientWidth < g.scrollWidth - 2);
    };
  g.onscroll = f;
  f();
}
addEventListener('resize', () => fade());
function draw() {
  const it = G.items[K],
    fam = G.fam[it.fam] || [K],
    one = it.sz.length === 1;
  const pf = PRINT(it.g);
  pf.forEach(([id, , vs]) => {
    if (!(id in P)) P[id] = vs[0][0];
  });
  const cnt = it.sz.reduce((a, r) => a + (Q[r[0]] || 0), 0),
    goods = it.sz.reduce((a, r) => a + (Q[r[0]] || 0) * r[1], 0);
  const pu = pf.reduce((a, [id, , vs]) => a + (vs.find(v => v[0] === P[id]) || vs[0])[1], 0),
    prn = mode === 'print' ? pu * cnt : 0,
    tot = goods + prn;
  const row = r => {
    const [s, p, f, w] = r,
      mx = f + w,
      q = Q[s] || 0;
    return `<div class="gx-szr${one ? ' one' : ''}${mx ? '' : ' off'}">${one ? '' : `<b>${E(s)}</b>`}<span>${pd ? `<em>${rub(p)}</em>` : ''}${f ? `${N(f)}&nbsp;шт в&nbsp;наличии` : w ? `${N(w)}&nbsp;шт в&nbsp;пути` : 'нет в&nbsp;наличии'}</span>
      <div class="cf-num"><button type="button" data-dec="${E(s)}" aria-label="Меньше${one ? '' : ', ' + E(s)}"${q ? '' : ' disabled'}>−</button><label><input type="number" inputmode="numeric" data-n="${E(s)}" value="${q}" min="0" max="${mx}" aria-label="Количество${one ? '' : ', размер ' + E(s)}"${mx ? '' : ' disabled'}></label><button type="button" data-inc="${E(s)}" aria-label="Больше${one ? '' : ', ' + E(s)}"${q >= mx ? ' disabled' : ''}>+</button></div></div>`;
  };
  const pd = new Set(it.sz.map(r => r[1])).size > 1;
  $('opts').innerHTML =
    `<div class="cf-g"><div class="cf-seg" data-n="2" data-i="${mode === 'print' ? 1 : 0}" role="radiogroup" aria-label="Нанесение"><i class="cf-th" aria-hidden="true"></i><button type="button" role="radio" aria-checked="${mode === 'none'}" data-mode="none">Без нанесения</button><button type="button" role="radio" aria-checked="${mode === 'print'}" data-mode="print">С нанесением</button></div></div>
    ${fam.length > 1 ? `<div class="cf-g"><div class="cf-l"><span class="cf-lt">Цвет: <i>${E(it.c)}</i></span><span>${fam.length}</span></div><nav class="gx-cl" aria-label="Цвет">${fam.map(k => `<a href="${url(k)}" data-k="${k}" title="${E(G.items[k].c)}"${k === K ? ' aria-current="true"' : ''}><img src="${E(G.items[k].gal[0])}" alt="${E(G.items[k].c || G.items[k].n)}"></a>`).join('')}</nav></div>` : ''}
    <div class="cf-g"><div class="cf-l">${one ? 'Количество' : 'Размеры и количество'}<span>${cnt ? N(cnt) + '&nbsp;шт' : ''}</span></div><div class="gx-sz">${it.sz.map(row).join('')}</div></div>
    ${mode === 'print' ? pf.map(([id, t, vs]) => `<div class="cf-g cf-in"><div class="cf-l">${t}</div><div class="cf-tiles" data-n="${vs.length}" role="radiogroup" aria-label="${t}">${vs.map(([v, a]) => `<button type="button" class="cf-o" role="radio" aria-checked="${P[id] === v}" data-p="${id}" data-v="${E(v)}"><span><b class="cf-t">${E(v)}</b>${a ? `<small class="m">+${a}&nbsp;₽/шт</small>` : ''}</span>${OK}</button>`).join('')}</div></div>`).join('') : ''}`;
  const MIN = G.min[it.sup] || G.minDef,
    inCart = (Cart.get() || [])
      .filter(x => x.gift && x.gift.sup === it.sup && !(ED && edOf(x)))
      .reduce((a, x) => a + x.pr, 0),
    need = Math.max(0, MIN - inCart - tot);
  $('sum').innerHTML = cnt
    ? `<ul class="up-req"><li><span>Товары, ${N(cnt)}&nbsp;шт</span><b>${rub(goods)}</b></li>${mode === 'print' ? `<li><span>Нанесение, ${N(cnt)}&nbsp;шт</span><b>${rub(prn)}</b></li>` : ''}<li><span>Итого</span><b>${rub(tot)}</b></li></ul>
    ${need ? `<p class="gx-mn warn">Товары каталога ${E(it.sup)} заказывают от&nbsp;${rub(MIN)}${inCart ? ' вместе с корзиной' : ''}. Не&nbsp;хватает ${rub(need)}</p>` : ''}
    <button type="button" class="btn btn-p" id="cta">${mode === 'print' ? 'Загрузить макет' : ED ? 'Сохранить в корзине' : 'В корзину'}</button>`
    : `<p class="gx-mn">${one ? 'Укажите количество' : 'Укажите, сколько штук каждого размера'}. Товары каталога ${E(it.sup)} заказывают от&nbsp;${rub(MIN)}</p><button type="button" class="btn btn-p" id="cta">${mode === 'print' ? 'Загрузить макет' : ED ? 'Сохранить в корзине' : 'В корзину'}</button>`;
  $('cta').addEventListener('click', () => {
    if (cnt) return buy(cnt, goods, prn, tot, pf);
    const z = document.querySelector('.gx-sz'),
      h = document.querySelector('.gx-mn');
    z.scrollIntoView({ behavior: 'smooth', block: 'center' });
    h.classList.remove('ping');
    void h.offsetWidth;
    h.classList.add('ping');
    setTimeout(
      () => (z.querySelector('[data-inc]:not(:disabled)') || z.querySelector('input'))?.focus({ preventScroll: true }),
      400,
    );
  });
}
function buy(cnt, goods, prn, tot, pf) {
  const it = G.items[K],
    sz = it.sz
      .filter(r => Q[r[0]])
      .map(r => (it.sz.length > 1 ? `${r[0]} — ${Q[r[0]]}` : ''))
      .filter(Boolean)
      .join(', ');
  const f = [
    ...(it.c ? [['Цвет', it.c]] : []),
    ...(sz ? [['Размеры', sz]] : []),
    ['Количество', N(cnt) + ' шт'],
    ...(mode === 'print' ? pf.map(([id, t]) => [t, P[id]]) : [['Нанесение', 'без нанесения']]),
  ];
  const x = {
    img: it.gal[0],
    n: it.n + (it.c ? ', ' + it.c : ''),
    p: [it.c, sz || '', N(cnt) + ' шт'].filter(Boolean).join(' · '),
    f,
    pr: Math.round(tot),
    old: 0,
    mk: 'none',
    print: mode === 'print' ? 1 : 0,
    edit: url(K) + '?e=' + encodeURIComponent(JSON.stringify({ q: Q, m: mode, p: mode === 'print' ? P : {} })),
    acc: it.n.toLowerCase(),
    sec: 'Сувениры',
    gift: { k: K, art: it.art, sup: it.sup, min: G.min[it.sup] || G.minDef },
  }; 
  const added = y => {
    if (ED) {
      const a = (Cart.get() || []).filter(z => !edOf(z));
      Cart.set(a);
    }
    Cart.add(y);
    Sheet.open(
      ED ? 'Изменили в корзине' : 'Добавили в корзину',
      `<div class="up up-add"><div class="up-it"><img src="${E(y.img)}" alt="" width="56" height="56"><div class="up-ih"><b>${E(y.n)}</b><span>${N(y.pr)} ₽</span></div></div><ul class="up-req">${f.map(([k, v]) => `<li><span>${E(k)}</span><b>${E(v)}</b></li>`).join('')}</ul>
    <div class="btns"><a class="btn btn-p" href="cart.html#checkout">Оформить заказ</a><button type="button" class="btn btn-g" data-more>Продолжить покупки</button></div></div>`,
    ).querySelector('[data-more]').onclick = () => Sheet.shut(() => window.cartTip && cartTip());
  };
  if (mode !== 'print') return added(x);
  Upl.open({
    n: x.n,
    w: 0,
    h: 0,
    done: u => added({ ...x, mk: u.warn ? 'chk' : 'ok' }),
    later: () => added({ ...x, mk: 'wait' }),
  });
}
function desc() {
  const it = G.items[K],
    SHOW_SUP = true;
  const rows = [
    [SHOW_SUP && 'Каталог', it.sup],
    ['Артикул', it.art],
    ['Цвет', it.c],
    ['Размеры', it.sz.length > 1 ? it.sz.map(r => r[0]).join(', ') : it.dim],
    ['Материал', it.mat],
    ['Бренд', it.br],
    ['Вес, г', it.wt],
    ['Упаковка, см', it.pk],
  ].filter(([k, v]) => k && v);
  const F = it.f;
  $('tabs').innerHTML =
    `<button type="button" aria-pressed="true" data-t="d">Описание</button>${F.length ? `<button type="button" aria-pressed="false" data-t="f">Файлы <small>${F.length}</small></button>` : ''}`;
  $('pd').innerHTML =
    `<div class="gx-ds"><ul class="up-req">${rows.map(([k, v]) => `<li><span>${E(k)}</span><b>${E(v)}</b></li>`).join('')}</ul><div class="gx-dt">${it.d || ''}</div></div>`;
  const DL = sv('<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>'),
    FI = sv('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>');
  $('pf').innerHTML = F.length
    ? `<div class="gx-fl"><p>Разместите логотип в шаблоне и загрузите макет при заказе с нанесением. CDR открывается в CorelDRAW, PDF — в любой программе.</p>${F.map(([t, x, u]) => `<a href="${E(u)}" download>${FI}<span><b>${E(t)}</b><small>${E(x)}</small></span>${DL}</a>`).join('')}</div>`
    : '';
  $('pf').hidden = true;
  $('pd').hidden = false;
}
document.addEventListener('click', e => {
  const t = e.target;
  const m = t.closest('[data-mode]');
  if (m && m.dataset.mode !== mode) {
    mode = m.dataset.mode;
    draw();
    return;
  }
  const c = t.closest('.gx-cl a');
  if (c) {
    e.preventDefault();
    if (c.dataset.k === K) return;
    K = c.dataset.k;
    Q = {};
    render();
    try {
      history.replaceState(null, '', new URL(c.getAttribute('href'), document.baseURI).pathname);
    } catch (_) {}
     return;
  }
  const d = t.closest('[data-dec],[data-inc]');
  if (d && d.closest('#opts')) {
    const s = d.dataset.dec ?? d.dataset.inc,
      r = G.items[K].sz.find(x => x[0] === s);
    Q[s] = Math.max(0, Math.min(r[2] + r[3], (Q[s] || 0) + (d.dataset.inc != null ? 1 : -1)));
    draw();
    return;
  }
  const p = t.closest('[data-p]');
  if (p) {
    P[p.dataset.p] = p.dataset.v;
    draw();
    return;
  }
  const tb = t.closest('#tabs button');
  if (tb) {
    $('tabs')
      .querySelectorAll('button')
      .forEach(b => b.setAttribute('aria-pressed', b === tb));
    $('pd').hidden = tb.dataset.t !== 'd';
    $('pf').hidden = tb.dataset.t !== 'f';
  }
});
document.addEventListener('change', e => {
  const i = e.target.closest('#opts [data-n]');
  if (!i) return;
  const s = i.dataset.n,
    r = G.items[K].sz.find(x => x[0] === s);
  Q[s] = Math.max(0, Math.min(r[2] + r[3], +i.value || 0));
  draw();
});
{
  const b = $('copy'),
    ic = b.innerHTML,
    OK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  let t;
  b.onclick = () => {
    const v = G.items[K].art,
      old = () => {
        const i = document.createElement('textarea');
        i.value = v;
        i.setAttribute('readonly', '');
        i.style.cssText = 'position:fixed;opacity:0';
        document.body.append(i);
        i.select();
        document.execCommand('copy');
        i.remove();
      };
    (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).catch(old).finally(() => {
      b.innerHTML = OK;
      b.classList.add('ok');
      b.setAttribute('aria-label', 'Артикул скопирован');
      clearTimeout(t);
      t = setTimeout(() => {
        b.innerHTML = ic;
        b.classList.remove('ok');
        b.setAttribute('aria-label', 'Скопировать артикул');
      }, 1600);
    });
  };
}
render();
