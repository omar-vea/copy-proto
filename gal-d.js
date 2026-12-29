(() => {
  if (!matchMedia('(min-width:981px)').matches) return;
  const g = document.querySelector('.prod .gal'),
    sl = g && g.querySelector('.slides');
  if (!sl) return;
  (g.dataset.more || '')
    .split(/\s+/)
    .filter(Boolean)
    .forEach((u, i) =>
      sl.insertAdjacentHTML(
        'beforeend',
        `<img class="ph" src="${u}" alt="${(document.querySelector('h1') || {}).textContent || ''}, фото ${i + 2}" width="972" height="540" loading="lazy" decoding="async">`,
      ),
    );
  const th = document.createElement('div');
  th.className = 'gal-th';
  th.setAttribute('role', 'group');
  th.setAttribute('aria-label', 'Фото');
  g.querySelector('.stage').after(th);
  const at = () => Math.round(sl.scrollLeft / (sl.clientWidth || 1));
  const CH = d =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const ctl = document.createElement('div');
  ctl.className = 'gal-ctl';
  ctl.innerHTML = `<button type="button" data-d="-1" aria-label="Предыдущее фото">${CH('m15 18-6-6 6-6')}</button><span class="gal-n" aria-live="polite"></span><button type="button" data-d="1" aria-label="Следующее фото">${CH('m9 18 6-6-6-6')}</button>`;
  g.querySelector('.stage').append(ctl);
  const N = () => [...sl.children].filter(x => x.matches('img,.gal-v')).length;
  ctl.addEventListener('click', e => {
    const b = e.target.closest('[data-d]');
    if (!b) return;
    const n = N();
    sl.scrollTo({ left: ((((at() + +b.dataset.d) % n) + n) % n) * sl.clientWidth, behavior: 'smooth' });
  });
  const build = () => {
    const I = [...sl.children].filter(x => x.matches('img,.gal-v'));
    if (I.length < 2) {
      th.hidden = true;
      ctl.hidden = true;
      g.classList.remove('has-th');
      return;
    }
    ctl.hidden = false;
    th.hidden = false;
    g.classList.add('has-th');
    th.innerHTML = I.map(
      (im, i) =>
        im.matches('.gal-v')
          ? `<button type="button" class="gal-tv" data-i="${i}" aria-label="Видео"><img src="${im.querySelector('img').src}" alt="" loading="lazy"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button>`
          : `<button type="button" data-i="${i}" aria-label="Фото ${i + 1}"><img src="${im.currentSrc || im.src}" alt="" loading="lazy"></button>`,
    ).join('');
    mark.a = -1;
    mark();
    fit();
  };
  const mark = () => {
    const a = at();
    [...th.children].forEach((b, i) => b.toggleAttribute('aria-current', i === a));
    ctl.classList.toggle('on-v', !!sl.children[a]?.querySelector('video'));
    ctl.querySelector('.gal-n').textContent = `${a + 1} / ${N()}`;
    const b = th.children[a];
    if (b && a !== mark.a) {
      mark.a = a;
      const l = b.offsetLeft - th.offsetLeft;
      if (l < th.scrollLeft || l + b.offsetWidth > th.scrollLeft + th.clientWidth)
        th.scrollTo({ left: l - (th.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
    }
  };
  const fit = () => {
    const I = [...sl.children].filter(x => x.matches('img,.gal-v'));
    th.querySelectorAll('img').forEach((m, i) => I[i] && (m.dataset.fit = getComputedStyle(I[i].querySelector('img') || I[i]).objectFit));
  };
  th.addEventListener('click', e => {
    const b = e.target.closest('[data-i]');
    if (!b) return;
    sl.scrollTo({ left: b.dataset.i * sl.clientWidth, behavior: 'smooth' });
    sl.querySelector(`.gal-v:nth-child(${+b.dataset.i + 1}) > button`)?.click();
  });
  sl.addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true });
  new MutationObserver(() => {
    clearTimeout(build.t);
    build.t = setTimeout(build, 60);
  }).observe(sl, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
  build();
  const RX = /-(\d+)x(\d+)\.[a-z]+(\?|$)/i,
    ar = i => {
      const m = (i.getAttribute('src') || '').match(RX);
      return m ? m[1] / m[2] : i.naturalWidth ? i.naturalWidth / i.naturalHeight : 0;
    };
  const wide = () => {
    const I = [...sl.querySelectorAll('img')].filter(i => i.getAttribute('src'));
    const A = I.map(ar);
    if (!I.length || !A[0]) return;
    g.toggleAttribute('data-wide', A[0] >= 1.4);
    I.forEach((i, k) => i.toggleAttribute('data-nar', !!A[k] && A[k] < 1.4));
    fit();
  };
  sl.addEventListener('load', wide, true);
  wide();
  if (window.pfOpen) {
    g.classList.add('zm');
    sl.addEventListener('click', e => {
      const im = e.target.closest('.slides > img');
      if (!im || (!im.currentSrc && !im.src)) return;
      const I = [...sl.querySelectorAll(':scope > img')].filter(x => x.getAttribute('src'));
      window.pfOpen(
        I.map(x => x.currentSrc || x.src),
        (document.querySelector('.prod h1') || document.querySelector('h1') || {}).textContent?.trim() || 'Фото',
        Math.max(0, I.indexOf(im)),
        '',
        null,
        true,
      );
    });
  }
  const buy = document.getElementById('buy'),
    pr = document.getElementById('price'),
    cta = document.getElementById('cta');
  if (!buy || !pr || !cta) return;
  const s = document.createElement('div');
  s.className = 'gal-buy';
  s.innerHTML =
    '<div><b class="gb-p"></b><span class="gb-r"></span></div><button class="btn btn-p btn-sm" type="button"></button>';
  const dk = document.createElement('div');
  dk.className = 'gb-dock';
  dk.append(s);
  buy.before(dk);
  const P = s.querySelector('.gb-p'),
    R = s.querySelector('.gb-r'),
    B = s.querySelector('button'),
    old = document.getElementById('old'),
    rd = document.getElementById('readyAt'),
    per = document.getElementById('per');
  const sync = () => {
    P.textContent = pr.textContent.trim();
    R.textContent = per && /\s·\s/.test(per.textContent) ? 'за ' + per.textContent.split(/\s·\s/)[0].trim() : '';
     B.textContent =
      cta.textContent.trim();
    B.disabled = cta.matches('[aria-disabled="true"],.disabled');
    s.hidden = !pr.textContent.trim();
  };
  B.onclick = () => cta.click();
  sync();
  new MutationObserver(sync).observe(buy, { subtree: true, childList: true, characterData: true, attributes: true });
  new IntersectionObserver(([e]) => s.classList.toggle('off', e.isIntersecting), {
    rootMargin: '0px 0px 120px 0px',
  }).observe(buy);
})();
