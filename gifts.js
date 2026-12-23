
(() => {
  const G = window.GIFTS,
    E = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]),
    N = n => Math.round(n).toLocaleString('ru-RU'),
    sv = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`,
    HEART =
      '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>';
  const url = k => `gifts/catalog/${G.items[k].g}/${k}/`;
  const stock = it => it.sz.reduce((a, r) => a + r[2], 0),
    way = it => it.sz.reduce((a, r) => a + r[3], 0);
  const price = it => Math.min(...it.sz.map(r => r[1])),
    pdiff = it => new Set(it.sz.map(r => r[1])).size > 1;
  const BASE = [
    ['Белый', '#FFFFFF', /бел/],
    ['Чёрный', '#1B1B1D', /черн|чёрн/],
    ['Серый', '#A9A9AB', /сер|антрацит|графит/],
    ['Синий', '#2457C5', /син|нэйви|нейви|лазурн/],
    ['Голубой', '#8EC5F0', /голуб/],
    ['Бирюзовый', '#1FA9A6', /бирюз|мент/],
    ['Зелёный', '#2E9E4F', /зел|лайм|папорот/],
    ['Жёлтый', '#F5D020', /желт|жёлт|песоч/],
    ['Оранжевый', '#F2701D', /оранж/],
    ['Красный', '#D22B2B', /красн|гранат/],
    ['Розовый', '#E77FA8', /роз|фукси/],
    ['Бордовый', '#7A1F2B', /бордо/],
    ['Прозрачный', '#E6E8EA', /прозрач/],
  ];
  const baseOf = c => {
    const f = (c || '').split('/')[0];
    const b = BASE.find(x => x[2].test(f));
    return b ? b[0] : '';
  };
  const mats = it => [
    ...new Set(
      it.mat
        .split(',')
        .map(m => m.replace(/\d+\s*%/, '').trim())
        .filter(Boolean),
    ),
  ];
  const fav = {
    get() {
      try {
        return new Set(JSON.parse(localStorage.getItem('copy-fav')) || []);
      } catch (e) {
        return new Set();
      }
    },
    tog(k) {
      const s = this.get(),
        m = JSON.parse(localStorage.getItem('copy-fav-s') || '{}');
      if (s.has(k)) {
        s.delete(k);
        delete m[k];
      } else {
        s.add(k);
        if (G.items[k]) m[k] = G.items[k].s;
      }
      localStorage.setItem('copy-fav', JSON.stringify([...s]));
      localStorage.setItem('copy-fav-s', JSON.stringify(m));
      return s.has(k);
    },
  };
  const dot = hx =>
    hx.length > 1
      ? `<i style="--a:${hx[0]};--b:${hx[1]}" class="two"></i>`
      : `<i style="--a:${hx[0] || '#B9B8B4'}"></i>`;
  const card = k => {
    const it = G.items[k],
      fam = G.fam[it.fam] || [k],
      s = stock(it),
      w = way(it),
      on = fav.get().has(k);
    const sw =
      fam.length > 1
        ? `<span class="gc-sw" aria-label="${fam.length} цвета">${fam
            .slice(0, 5)
            .map(x => `<span data-k="${x}"${x === k ? ' aria-current="true"' : ''}>${dot(G.items[x].hx)}</span>`)
            .join('')}${fam.length > 5 ? `<small>+${fam.length - 5}</small>` : ''}</span>`
        : '<span class="gc-sw" aria-hidden="true"></span>';
    return `<div class="gc"><a class="gc-a" href="${url(k)}"><span class="gc-ph"><img src="${E(it.gal[0])}" alt="" width="720" height="720" loading="lazy" decoding="async">${it.mk ? `<span class="badge b-v">${E(it.mk)}</span>` : ''}</span>${sw}
    <b class="gc-p">${pdiff(it) ? 'от ' : ''}${N(price(it))}&nbsp;₽</b><span class="gc-n">${E(it.n)}${it.c ? ', ' + E(it.c) : ''}</span><span class="gc-s">${s ? `В наличии ${N(s)} шт` : w ? `В пути ${N(w)} шт` : 'Под заказ'}</span></a>
    <button type="button" class="gc-fav" aria-pressed="${on}" aria-label="В избранное" data-fav="${k}">${sv(HEART)}</button></div>`;
  };
  document.addEventListener('mouseover', e => {
    const d = e.target.closest('.gc-sw [data-k]');
    if (!d || !matchMedia('(hover:hover)').matches) return;
    const c = d.closest('.gc'),
      k = d.dataset.k,
      it = G.items[k];
    c.querySelector('img').src = it.gal[0];
    c.querySelector('.gc-a').href = url(k);
    c.querySelector('.gc-fav').dataset.fav = k;
    const s = stock(it),
      w = way(it);
    c.querySelector('.gc-n').textContent = it.n + (it.c ? ', ' + it.c : '');
    c.querySelector('.gc-p').innerHTML = `${pdiff(it) ? 'от ' : ''}${N(price(it))}&nbsp;₽`;
    c.querySelector('.gc-s').textContent = s ? `В наличии ${N(s)} шт` : w ? `В пути ${N(w)} шт` : 'Под заказ';
    c.querySelectorAll('.gc-sw [data-k]').forEach(x => x.toggleAttribute('aria-current', x === d));
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-fav]');
    if (!b) return;
    e.preventDefault();
    b.setAttribute('aria-pressed', fav.tog(b.dataset.fav));
    b.classList.remove('tap');
    void b.offsetWidth;
    b.classList.add('tap');
  });
  window.Gifts = { G, E, N, sv, url, stock, way, price, pdiff, card, baseOf, BASE, mats, dot, fav };
})();

addEventListener(
  'keydown',
  e => {
    if (e.key === 'Tab') document.documentElement.setAttribute('data-kb', '');
  },
  true,
);
addEventListener('pointerdown', () => document.documentElement.removeAttribute('data-kb'), true);
