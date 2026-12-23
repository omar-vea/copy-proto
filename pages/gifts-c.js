
const { G, E, N, sv, card, stock, price, baseOf, BASE, mats } = Gifts,
  $ = id => document.getElementById(id);
const path =
  location.pathname
    .replace(/\/index\.html$/, '/')
    .split('/gifts/catalog/')[1]
    ?.replace(/\/$/, '') || 'promo-odezhda/futbolki';
const [sec, sub] = path.split('/'),
  SC = G.secs[sec] || G.secs['promo-odezhda'],
  GR = sub && G.groups[path];
const title = GR ? GR.t : SC.t,
  total = GR ? GR.n : SC.n;
document.title = title + ' с логотипом — сувениры COPY.RU';
$('crumbs').innerHTML = [
  '<a href="home.html">Главная</a>',
  '<a href="gifts/">Сувениры</a>',
  GR ? `<a href="gifts/catalog/${sec}/">${E(SC.t)}</a>` : '',
  `<span>${E(title)}</span>`,
]
  .filter(Boolean)
  .join('<span>/</span>');
$('h1').textContent = title;
$('cnt').textContent =
  N(total) +
  ' ' +
  (total % 10 === 1 && total % 100 !== 11
    ? 'товар'
    : [2, 3, 4].includes(total % 10) && ![12, 13, 14].includes(total % 100)
      ? 'товара'
      : 'товаров');
$('q').placeholder = 'Название или артикул';
$('subs').innerHTML =
  `<a href="gifts/catalog/${sec}/"${GR ? '' : ' aria-current="page"'}>Все <small>${N(SC.n)}</small></a>` +
  SC.subs
    .map(
      ([t, n, g]) =>
        `<a href="gifts/catalog/${g || sec}/"${g && g === path ? ' aria-current="page"' : ''}${g ? '' : ' data-todo="группа появится с выгрузкой поставщиков"'}>${E(t)} <small>${N(n)}</small></a>`,
    )
    .join('');
$('subs').querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
{
  const g = $('subs'),
    f = () => {
      g.toggleAttribute('data-fl', g.scrollLeft > 2);
      g.toggleAttribute('data-fr', g.scrollLeft + g.clientWidth < g.scrollWidth - 2);
    };
  g.addEventListener('scroll', f, { passive: true });
  addEventListener('resize', f);
  f();
}

const ITEMS = (GR || SC).items.filter(k => G.items[k]),
  V = k => G.fam[G.items[k].fam] || [k];
const vals = f => {
  const m = new Map();
  ITEMS.forEach(k =>
    V(k).forEach(v =>
      []
        .concat(f(G.items[v]))
        .filter(Boolean)
        .forEach(x => m.set(x, 0)),
    ),
  );
  return [...m.keys()];
};
const GROUPS = [
  [
    'col',
    'Цвет',
    BASE.map(b => b[0]).filter(c => vals(it => baseOf(it.c)).includes(c)),
    (it, s) => s.has(baseOf(it.c)),
  ],
  ['sup', 'Поставщик', vals(it => it.sup), (it, s) => s.has(it.sup)],
  ['mat', 'Материал', vals(mats).sort(), (it, s) => mats(it).some(m => s.has(m))],
  ['br', 'Бренд', vals(it => it.br).sort((a, b) => a.localeCompare(b)), (it, s) => s.has(it.br)],
  ['pr', 'Вид нанесения', (GR || SC).pr, () => true],
];
const SW = [
  ['stock', 'Только в наличии', it => stock(it) > 0],
  ['sale', 'Акции и уценка', it => !!it.mk],
];
const fresh = () => ({
  q: '',
  lo: '',
  hi: '',
  sort: 'stock',
  ...Object.fromEntries(GROUPS.map(g => [g[0], new Set()])),
  ...Object.fromEntries(SW.map(s => [s[0], false])),
});
let S = fresh();
{
  const p = new URLSearchParams(location.search);
  GROUPS.forEach(([id]) =>
    p
      .get(id)
      ?.split('~')
      .forEach(v => S[id].add(v)),
  );
  ['q', 'lo', 'hi', 'sort'].forEach(k => p.get(k) && (S[k] = p.get(k)));
  SW.forEach(([id]) => (S[id] = p.get(id) === '1'));
}
const save = () => {
  const p = new URLSearchParams();
  ['q', 'lo', 'hi'].forEach(k => S[k] && p.set(k, S[k]));
  if (S.sort !== 'stock') p.set('sort', S.sort);
  GROUPS.forEach(([id]) => S[id].size && p.set(id, [...S[id]].join('~')));
  SW.forEach(([id]) => S[id] && p.set(id, 1));
  history.replaceState(null, '', location.pathname + (p + '' ? '?' + p : ''));
};
const nz = t => t.toLowerCase().replace(/ё/g, 'е'),
  qws = q => nz(q).split(/\s+/).filter(Boolean),
  hitQ = (it, w) => {
    const t = nz(it.n + ' ' + it.c + ' ' + it.art);
    return w.every(x => t.includes(x));
  };
const fit = (st, k, skip) => {
  const w = qws(st.q);
  return V(k).find(v => {
    const it = G.items[v];
    if (w.length && !hitQ(it, w)) return false;
    const p = price(it);
    if ((st.lo && p < +st.lo) || (st.hi && p > +st.hi)) return false;
    for (const [id, , , ok] of GROUPS) if (id !== skip && st[id].size && !ok(it, st[id])) return false;
    for (const [id, , ok] of SW) if (st[id] && !ok(it)) return false;
    return true;
  });
};
const sorted = st => {
  const r = ITEMS.map(k => fit(st, k)).filter(Boolean);
  return st.sort === 'cheap'
    ? r.sort((a, b) => price(G.items[a]) - price(G.items[b]))
    : st.sort === 'dear'
      ? r.sort((a, b) => price(G.items[b]) - price(G.items[a]))
      : r.sort((a, b) => stock(G.items[b]) - stock(G.items[a]));
};
const nSel = st =>
  GROUPS.reduce((a, [id]) => a + st[id].size, 0) + SW.filter(([id]) => st[id]).length + (st.lo || st.hi ? 1 : 0);
const X = sv('<path d="M6 6l12 12M18 6 6 18"/>');
const MORE = 8,
  open_ = new Set();
const fHtml =
  st => `<div class="cf-g"><div class="cf-l">Цена за штуку, ₽</div><div class="gx-pr"><label><span>от</span><input inputmode="numeric" data-k="lo" value="${E(st.lo)}" placeholder="${N(Math.min(...ITEMS.map(k => price(G.items[k]))))}" aria-label="Цена от"></label><label><span>до</span><input inputmode="numeric" data-k="hi" value="${E(st.hi)}" placeholder="${N(Math.max(...ITEMS.map(k => price(G.items[k]))))}" aria-label="Цена до"></label></div></div>
  <div class="cf-g">${SW.map(([id, t]) => `<button type="button" class="cf-sw" role="switch" aria-checked="${st[id]}" data-sw="${id}"><span>${t}</span><i></i></button>`).join('')}</div>
  ${GROUPS.filter(g => g[2].length > 1)
    .map(([id, t, vs]) => {
      const all = open_.has(id) || id === 'col' || vs.length <= MORE + 2 ,
        sh = all ? vs : vs.slice(0, MORE);
      return `<div class="cf-g"><div class="cf-l">${t}</div><div class="how-t" role="group" aria-label="${t}">${sh
        .map(v => {
          const n = ITEMS.filter(k => fit({ ...st, [id]: new Set([v]) }, k, null)).length;
          const b = id === 'col' ? BASE.find(x => x[0] === v) : null;
          return `<button type="button" aria-pressed="${st[id].has(v)}" data-g="${id}" data-v="${E(v)}"${n || st[id].has(v) || id === 'pr' ? '' : ' disabled'}>${b ? `<span class="gx-cl"><i style="--a:${b[1]}"></i></span>` : ''}${E(v)}${id === 'pr' ? '' : ` <small>${n}</small>`}</button>`;
        })
        .join(
          '',
        )}${all ? '' : `<button type="button" class="gx-more" data-more="${id}">Ещё ${vs.length - MORE}</button>`}</div></div>`;
    })
    .join('')}`;
const bind = (root, st, live) => {
  root.oninput = e => {
    const k = e.target.dataset.k;
    if (!k) return;
    st[k] = e.target.value.replace(/\D/g, '');
    e.target.value = st[k];
    live();
  };
  root.onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.more) {
      open_.add(b.dataset.more);
      live(true);
      return;
    }
    if (b.dataset.sw) {
      st[b.dataset.sw] = !st[b.dataset.sw];
      b.setAttribute('aria-checked', st[b.dataset.sw]);
      live();
      return;
    }
    if (b.dataset.g) {
      const s = st[b.dataset.g],
        v = b.dataset.v;
      s.has(v) ? s.delete(v) : s.add(v);
      live(true);
    }
  };
};
const side = $('fSide');
const drawSide = () => {
  side.innerHTML = fHtml(S);
};
bind(side, S, re => {
  draw();
  if (re) drawSide();
});
$('fBtn').onclick = () => {
  const D = { ...S, ...Object.fromEntries(GROUPS.map(([id]) => [id, new Set(S[id])])) };
  const paint = () => {
    const n = sorted(D).length;
    LS.querySelector('.gx-f').innerHTML = fHtml(D);
    LS.querySelector('[data-ok]').textContent = n
      ? `Показать ${N(n)} ${n % 10 === 1 && n % 100 !== 11 ? 'товар' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'товара' : 'товаров'}`
      : 'Ничего не нашлось';
    LS.querySelector('[data-ok]').disabled = !n;
  };
  const LS = Sheet.open(
    'Фильтры',
    '<div class="gx-f"></div><div class="gx-fb"><button type="button" class="btn btn-g" data-rs>Сбросить</button><button type="button" class="btn btn-p" data-ok></button></div>',
  );
  paint();
  bind(LS.querySelector('.gx-f'), D, () => {
    const y = LS.scrollTop;
    paint();
    LS.scrollTop = y;
  });
  LS.querySelector('[data-rs]').onclick = () => {
    Object.assign(D, fresh(), { q: S.q, sort: S.sort });
    paint();
  };
  LS.querySelector('[data-ok]').onclick = () => {
    Object.assign(S, D);
    Sheet.shut();
    draw();
    drawSide();
    $('list').scrollIntoView({ block: 'start' });
  };
};
const chips = () => {
  const c = [];
  if (S.lo || S.hi)
    c.push(['price', '', `${S.lo ? 'от ' + N(S.lo) : ''}${S.lo && S.hi ? ' ' : ''}${S.hi ? 'до ' + N(S.hi) : ''} ₽`]);
  SW.forEach(([id, t]) => S[id] && c.push([id, '', t]));
  GROUPS.forEach(([id]) => S[id].forEach(v => c.push([id, v, v])));
  $('on').innerHTML = c.length
    ? c
        .map(
          ([g, v, t]) =>
            `<button type="button" data-g="${g}" data-v="${E(v)}" aria-label="Убрать: ${E(t)}">${E(t)}${X}</button>`,
        )
        .join('') + (c.length > 1 ? '<button type="button" class="gx-rs" data-g="all">Сбросить всё</button>' : '')
    : '';
};
$('on').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  const g = b.dataset.g;
  if (g === 'all') Object.assign(S, fresh(), { q: S.q, sort: S.sort });
  else if (g === 'price') S.lo = S.hi = '';
  else if (SW.some(s => s[0] === g)) S[g] = false;
  else S[g].delete(b.dataset.v);
  draw();
  drawSide();
};
const SO = [
  ['stock', 'По наличию'],
  ['cheap', 'Подешевле'],
  ['dear', 'Подороже'],
];
const OKI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
const spOpen = v => {
  $('sort').hidden = !v;
  $('sortB').setAttribute('aria-expanded', v);
  if (v) {
    $('sort').innerHTML = SO.map(
      ([k, t]) =>
        `<li><button type="button" role="option" data-s="${k}" aria-selected="${S.sort === k}">${OKI}${t}</button></li>`,
    ).join('');
    $('sort').querySelector('[aria-selected="true"]').focus({ focusVisible: false });
  }
};
$('sortB').onclick = () => spOpen($('sort').hidden);
$('sort').onclick = e => {
  const b = e.target.closest('[data-s]');
  if (!b) return;
  S.sort = b.dataset.s;
  spOpen(false);
  $('sortB').focus({ focusVisible: false });
  draw();
};
$('sort').onkeydown = e => {
  const l = [...$('sort').querySelectorAll('button')],
    i = l.indexOf(document.activeElement);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    l[(i + (e.key === 'ArrowDown' ? 1 : l.length - 1)) % l.length].focus();
  }
  if (e.key === 'Escape') {
    spOpen(false);
    $('sortB').focus();
  }
};
document.addEventListener('pointerdown', e => {
  if (!$('sort').hidden && !e.target.closest('.gx-sort')) spOpen(false);
});
{
  const sd = document.querySelector('.gx-side'),
    f = () => {
      sd.toggleAttribute('data-ft', sd.scrollTop > 2);
      sd.toggleAttribute('data-fb', sd.scrollTop + sd.clientHeight < sd.scrollHeight - 2);
    };
  sd.addEventListener('scroll', f, { passive: true });
  addEventListener('resize', f);
  new ResizeObserver(f).observe(sd.firstElementChild);
  f();
}
let qt;
const qc = () => ($('qClr').hidden = !$('q').value);
$('q').value = S.q;
qc();
$('q').oninput = e => {
  qc();
  clearTimeout(qt);
  qt = setTimeout(() => {
    S.q = e.target.value.trim();
    draw();
    drawSide();
  }, 200);
};
$('q').onkeydown = e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    $('q').blur();
  }
};
$('qClr').addEventListener('pointerdown', e => e.preventDefault());
$('qClr').onclick = () => {
  $('q').value = '';
  $('q').dispatchEvent(new Event('input'));
  $('q').focus();
};
const PER = 24;
let pages = 1;
const PG = COPY_PAGER($('pg'), {
  url: k => '?page=' + k,
  go: () => {
    pages = 1;
    draw();
    $('h1').scrollIntoView();
  },
});
$('more').onclick = () => {
  pages++;
  draw();
};
function draw() {
  const r = sorted(S),
    n = nSel(S);
  save();
  chips();
  $('sortT').textContent = SO.find(s => s[0] === S.sort)[1];
  const b = $('fBtn').querySelector('b');
  b.hidden = !n;
  b.textContent = n;
  $('fBtn').setAttribute('aria-label', n ? `Фильтры, выбрано ${n}` : 'Фильтры');
  const filtered = n || S.q.trim();
  $('list').innerHTML = r.length
    ? Array.from({ length: filtered ? 1 : pages }, () => r.map(card).join('')).join('')
    : `<div class="gx-none"><b>Ничего не нашлось</b>${S.q.trim() ? 'Проверьте название или артикул' : 'Уберите часть фильтров'}</div>`;
  $('list').classList.toggle('gx-grid', !!r.length);
  const t = filtered ? 1 : Math.ceil(total / PER);
  $('more').parentElement.hidden = t < 2;
  if (t > 1) {
    PG.set(t, 1, pages);
    $('more').hidden = pages >= t;
  }
}
draw();
drawSide();
