{
  const $ = i => document.getElementById(i),
    E = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const NEWS = /\/news\//.test(location.pathname),
    AK = /\/skidki-i-akczii\//.test(location.pathname),
    ARH = AK && /\/arhiv\//.test(location.pathname),
    N = NEWS ? 12 : 20,
    CH =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
  const TOP = [
    'Вопросы и ответы',
    'Цены и заказ',
    'Для бизнеса',
    'Технологии печати',
    'Материалы',
    'Подготовка макета',
  ];
  const p = new URLSearchParams(location.search);
  let cat = p.get('c') || '',
    pg0 = Math.max(1, +p.get('page') || 1),
    n = 1;
  const sq = NEWS || AK ? '' : (p.get('s') || '').trim().slice(0, 120);
  let SR = null;
  if (NEWS) {
    document.title = 'Новости, акции, специальные предложения | Copy.ru';
    $('h1').textContent = $('crT').textContent = 'Новости';
    $('nav').setAttribute('aria-label', 'Блог и новости');
    cat = '';
  } else if (AK) {
    $('nav').setAttribute('aria-label', 'Скидки и акции');
    cat = '';
  } else if (cat && !TOP.includes(cat)) cat = '';
  const go = AK
      ? [
          ['', 'Действующие акции', 'skidki-i-akczii/'],
          ['arhiv', 'Архив акций', 'skidki-i-akczii/arhiv/'],
        ]
      : [
          ['', 'Все статьи', 'blog/'],
          ...TOP.map(c => [c, c, 'blog/?c=' + encodeURIComponent(c)]),
          ['news', 'Новости', 'news/'],
        ],
    cur = () => (NEWS ? 'news' : ARH ? 'arhiv' : cat);
  const nav = () => {
    $('nav').innerHTML = go
      .map(
        ([k, t, u]) =>
          `<a href="${u}" data-k="${E(k)}"${k === 'news' ? ' class="bl-nw"' : ''}${k === cur() ? ' aria-current="page"' : ''}>${COPY_RICON(AK || k === 'news' ? t : k)}${t}</a>`,
      )
      .join('');
    const N = $('nav'),
      A = N.querySelector('[aria-current]');
    A && N.scrollTo({ left: A.offsetLeft - N.firstElementChild.offsetLeft - 48 });
  };
  const to = k => {
    if (NEWS || k === 'news') {
      location.href = new URL(go.find(x => x[0] === k)[2], document.baseURI).href;
      return;
    }
    cat = k;
    pg0 = 1;
    n = 1;
    nav();
    draw();
  };
  $('nav').onclick = e => {
    const a = e.target.closest('a');
    if (!a || NEWS || AK || a.dataset.k === 'news' || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const k = a.dataset.k;
    to(k);
    $('nav').querySelector(`[data-k="${k}"]`).focus({ preventScroll: true });
    if (scrollY > $('h1').offsetTop) $('h1').scrollIntoView();
  };
  nav();
  const items = () =>
    AK
      ? COPY_AK.filter(a => COPY_AK_END(a) === ARH)
      : NEWS
        ? COPY_BLOG.news
        : (SR || COPY_BLOG.blog).filter(b => !cat || b[2] === cat);
  const NB = AK
    ? ''
    : `<h2 class="bl-h"><a class="sh-link" href="news/">Новости${CH}</a></h2><ul>${COPY_BLOG.news
        .slice(0, 3)
        .map(
          ([t, u, d]) =>
            `<li><a href="${E(u)}"><time>${E(d.replace(' ' + new Date().getFullYear(), ''))}</time><span>${E(t)}</span></a></li>`,
        )
        .join('')}</ul>`;
  const first = () => !NEWS && !AK && !cat && !sq && pg0 === 1;
  const row = AK
    ? a =>
        COPY_POST(
          {
            t: a.t,
            u: a.u,
            c: ARH ? 'Архив акций' : 'Действующие акции',
            d: COPY_AK_T(a),
            x: a.x,
            img: a.img,
            ak: 1,
            end: ARH,
          },
          { h: 'h2' },
        )
    : NEWS
      ? ([t, u, d, img, x]) => COPY_POST({ t, u, c: 'Новости', d, x, img }, { h: 'h2' })
      : ([t, u, c, d, m, v, x, img]) => COPY_POST({ t, u, c, d, m, v, x, img }, { h: 'h2' });
  const q = k => {
    const s = new URLSearchParams();
    if (sq) s.set('s', sq);
    if (cat) s.set('c', cat);
    if (k > 1) s.set('page', k);
    const x = s.toString();
    return location.pathname + (x ? '?' + x : '');
  };
  const PG = COPY_PAGER($('pg'), {
    url: q,
    go: k => {
      pg0 = k;
      n = 1;
      draw();
      $('h1').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    },
  });
  const draw = () => {
    const L = items(),
      P = Math.max(1, Math.ceil(L.length / N));
    pg0 = Math.min(pg0, P);
    const last = Math.min(P, pg0 + n - 1);
    $('list').className = 'bl-l';
    const f = first();
    $('news').hidden = !f;
    if (f) $('news').innerHTML = NB;
    const R = L.slice((pg0 - 1) * N, last * N).map(row),
      ad = window.COPY_ADV?.();
    if (ad && R.length) R.splice(4, 0, `<aside class="adv-in" aria-label="Реклама Copy.ru">${ad}</aside>`);
    $('list').innerHTML =
      R.join('') ||
      (AK
        ? `<p>${ARH ? 'В архиве пока пусто' : 'Сейчас акций нет. Прошлые предложения в <a class="lnk" href="skidki-i-akczii/arhiv/"><span class="lnk-e">архиве</span></a>'}</p>`
        : '');
    $('moreB').hidden = last >= P;
    $('more').hidden = P < 2;
    PG.set(P, pg0, last);
    history.replaceState(null, '', q(pg0));
  };
  $('moreB').onclick = () => {
    n++;
    draw();
  };
  if (sq && window.copySearch)
    copySearch(sq, m => {
      const by = new Map(COPY_BLOG.blog.map(b => [b[1], b]));
      SR = m.posts.map(x => by.get(x.u)).filter(Boolean);
      const n = SR.length,
        w =
          n % 10 === 1 && n % 100 !== 11
            ? 'статья'
            : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)
              ? 'статьи'
              : 'статей';
      $('blQ').innerHTML =
        `По запросу «${E(sq)}»: ${n ? n + ' ' + w : 'статей нет'} · <a class="lnk" href="blog/"><span class="lnk-e">Все статьи</span></a>`;
      $('blQ').hidden = false;
      draw();
    });
  else draw();
}
