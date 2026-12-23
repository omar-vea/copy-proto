{
  const g = document.querySelector('.fmt-sw'),
    bs = [...g.querySelectorAll('button')],
    f = document.querySelector('.fmts');
  g.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    g.dataset.i = f.dataset.i = bs.indexOf(b);
    bs.forEach(x => x.setAttribute('aria-checked', x === b));
  });
}

{
  if (matchMedia('(prefers-reduced-motion:no-preference)').matches && 'IntersectionObserver' in window) {
    const one = matchMedia('(max-width:1100px)').matches;
    const sel = [
      'main~section h2',
      one ? '.fmt-sw,.fmts' : '.fmt',
      '.terms .fmt-n',
      '.terms .ct',
      '.etp .ct',
      '.cl>div',
      '.cl figure',
      '.etp-l li',
      '.fnd figure',
      '.pts li',
      '.geo-m',
      '.press li',
      '.go-g>div',
      '.go-ph',
    ].join(',');
    const io = new IntersectionObserver(
      es => {
        let k = 0;
        es.forEach(e => {
          if (!e.isIntersecting) return;
          const t = e.target;
          t.style.transitionDelay = Math.min(k++, 6) * 70 + 'ms';
          t.classList.add('in');
          io.unobserve(t);
          t.addEventListener('transitionend', () => (t.style.transitionDelay = ''), { once: true });
        });
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    document.querySelectorAll(sel).forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight) return;
      el.classList.add('rv');
      io.observe(el);
    });
  }
}
{
  const goal = t => {
    const h = document.querySelector('.hdr');
    return (
      t.getBoundingClientRect().top +
      scrollY +
      (parseFloat(getComputedStyle(t).paddingTop) || 0) -
      (h ? h.getBoundingClientRect().height : 0) -
      24
    );
  };
  let run = 0;
  const stop = () => (run = 0);
  ['wheel', 'touchstart', 'keydown'].forEach(ev => addEventListener(ev, stop, { passive: true }));
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href*="#"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const id = a.hash.slice(1),
      t = id && document.getElementById(id);
    if (!t) return;
    e.preventDefault();
    try {
      history.pushState(null, '', location.pathname + location.search + '#' + id);
    } catch (_) {}
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
      scrollTo(0, goal(t));
      return;
    }
    const y0 = scrollY,
      dist = Math.abs(goal(t) - y0),
      dur = Math.min(900, Math.max(500, dist * 0.15)),
      t0 = performance.now(),
      me = ++run;
    const ease = x => 1 - Math.pow(1 - x, 4);
    const step = now => {
      if (run !== me) return;
      const k = Math.min(1, (now - t0) / dur);
      scrollTo(0, y0 + (goal(t) - y0) * ease(k));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}


(() => {
  const h = document.querySelector('.fr-hero');
  if (!h || !matchMedia('(min-width:981px)').matches) return;
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const cv = document.createElement('canvas');
  cv.className = 'fr-fx';
  cv.setAttribute('aria-hidden', 'true');
  h.prepend(cv);
  const x = cv.getContext('2d'),
    S = 18,
    R = 280;
  let w,
    ht,
    dpr,
    on = true,
    mx = -1e4,
    my = -1e4,
    gx = 0,
    gy = 0,
    last = 0,
    t0 = performance.now();
  const col = () => {
    const cs = getComputedStyle(document.documentElement);
    return { ink: cs.getPropertyValue('--ink').trim() || '#222', v: cs.getPropertyValue('--v').trim() || '#7334CF' };
  };
  let c = col();
  new MutationObserver(() => (c = col())).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = h.clientWidth;
    ht = h.clientHeight;
    cv.width = w * dpr;
    cv.height = ht * dpr;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size();
  addEventListener('resize', size);
  h.addEventListener('pointermove', e => {
    const r = h.getBoundingClientRect();
    mx = e.clientX - r.left;
    my = e.clientY - r.top;
    last = performance.now();
  });
  h.addEventListener('pointerleave', () => {
    last = 0;
  });
  const L = [
    ['#00AEEF', -1.2, -0.6],
    ['#EC008C', 1.1, -0.4],
    ['#FFD200', 0.1, 1.2],
  ];
  function frame(now) {
    if (!on) return;
    const t = (now - t0) / 1000;
    const idle = now - last > 1500,
      ax = w * (0.5 + 0.32 * Math.sin(t * 0.23)),
      ay = ht * (0.5 + 0.3 * Math.sin(t * 0.31 + 1));
    const tx = idle ? ax : mx,
      ty = idle ? ay : my;
    gx += (tx - gx) * 0.06;
    gy += (ty - gy) * 0.06;
    x.clearRect(0, 0, w, ht);
    const pass = (fill, dx, dy, k, base) => {
      x.fillStyle = fill;
      x.beginPath();
      for (let yy = S / 2; yy < ht; yy += S)
        for (let xx = S / 2; xx < w; xx += S) {
          const d = Math.hypot(xx - gx, yy - gy),
            f = d < R ? (1 - d / R) ** 1.6 : 0;
          const r = base ? (0.9 + 0.35 * Math.sin(t * 1.1 - (xx + yy) * 0.012)) * (1 - f * 0.6) : f * 6.5 * k;
          if (r < 0.25) continue;
          x.moveTo(xx + dx * f + r, yy + dy * f);
          x.arc(xx + dx * f, yy + dy * f, r, 0, 6.283);
        }
      x.fill();
    };
    x.globalAlpha = 0.16;
    pass(c.ink, 0, 0, 1, true);
    x.globalAlpha = 0.22;
    x.globalCompositeOperation = 'multiply';
    for (const [k, dx, dy] of L) pass(k, dx * 5, dy * 5, 0.8, false);
    x.globalCompositeOperation = 'source-over';
    x.globalAlpha = 0.3;
    pass(c.v, 0, 0, 1, false);
    if (!still) requestAnimationFrame(frame);
  }
  new IntersectionObserver(([e]) => {
    const was = on;
    on = e.isIntersecting;
    if (on && !was) requestAnimationFrame(frame);
  }).observe(h);
  requestAnimationFrame(frame);
})();

document.addEventListener('form:sent', () => {
  goal('franchise_sent');
  goal('B24_FORM_73_END');
});
