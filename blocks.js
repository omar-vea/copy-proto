
(() => {
  
  const pb = window.promoNow,
    CHV =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
  window.COPY_ADV = () =>
    pb
      ? `<a class="adv" href="${pb.href}"><img src="${pb.img}" width="820" height="650" alt="" loading="lazy" decoding="async"><span><b>${pb.h.replace(/<br>/g, '').replace(/([^\s;>]+)$/, '<span class="tl-nw">$1' + CHV + '</span>')}</b><small>${pb.p}</small></span></a>`
      : '';
  const G = {
    promo: pb
      ? `
  <div class="promo">
    <div class="ht" data-ht="corner" data-color="#7334CF" data-op=".55" data-step="12"></div>
    <div class="l">
      <h3><a class="sh-link" href="${pb.href}">${pb.h.replace(/([^\s;>]+)$/, '<span class="tl-nw">$1' + CHV + '</span>')}</a></h3>
      <p>${pb.p}</p>
    </div>
    <div class="r"><img src="${pb.img}" width="820" height="650" alt="" loading="lazy" decoding="async"></div>
  </div>
`
      : '',
    eco: `
  <div class="sh"><div><h2 class="h-eco">Больше, чем копицентр</h2></div></div>
  <nav class="eco-t v-bento" aria-label="Сервисы COPY.RU">
    <a class="tl tl-w" href="catalog/suveniry/"><b>Фото или рисунок <span class="tl-nw">в&nbsp;любимые&nbsp;вещи<svg class="tl-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></span></b><span class="tl-s">ИИ сделает из него макет для печати</span><span class="badge b-ok b-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg>Макет 0 ₽</span><span class="tl-ba"><img src="img/eco-ai.webp?v=8" width="570" height="450" alt="Рисунок ребёнка и футболка с этим рисунком" loading="lazy" decoding="async"></span></a>
    <div class="eco-r"><a class="tl" href="gifts/"><b>Сувениры и мерч с&nbsp;вашим <span class="tl-nw">логотипом<svg class="tl-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></span></b><span class="tl-s">Для команды и&nbsp;клиентов</span><span class="tl-v"><img src="img/eco-gifts.webp?v=5" width="480" height="480" alt="" loading="lazy" decoding="async"></span></a>
    <a class="tl tl-api" href="#"><b>Интеграции <span class="tl-nw">и&nbsp;API<svg class="tl-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></span></b><span class="tl-s">Печать для своего сайта</span><span class="tl-v"><img src="img/eco-api.webp?v=4" width="480" height="480" alt="" loading="lazy" decoding="async"></span></a>
    <a class="tl" href="#"><b>Для <span class="tl-nw">бизнеса<svg class="tl-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></span></b><span class="tl-s">Договор и НДС</span><span class="badge b-ok">До −15%</span><span class="tl-v"><img src="img/eco-b2b.webp?v=2" width="480" height="480" alt="" loading="lazy" decoding="async"></span></a>
    <a class="tl" href="#"><b>PRO-<span class="tl-nw">калькулятор<svg class="tl-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></span></b><span class="tl-s">Для агентств и&nbsp;дизайнеров</span><span class="tl-v"><img src="img/eco-pro.webp?v=3" width="480" height="480" alt="" loading="lazy" decoding="async"></span></a></div>
    <a class="tl tl-club" href="club/"><b>Клуб <span class="tl-nw">привилегий<svg class="tl-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></span></b><span class="tl-s">Бонусами до&nbsp;15% заказа в&nbsp;копицентре</span><span class="badge b-ok">1&nbsp;000 бонусов за&nbsp;регистрацию</span><span class="tl-v"><img src="img/club.webp?v=2" width="480" height="480" alt="" loading="lazy" decoding="async"></span></a>
  </nav>
`,
  };
  const CH =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    E = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  {
    const S = [...document.querySelectorAll('section[data-posts]')],
      draw = () =>
        S.forEach(x => {
          const k = x.dataset.posts || location.pathname.split('/').filter(Boolean).pop(),
            L = (window.COPY_POSTS || {})[k];
          if (!L || !L.length) return x.remove();
          x.innerHTML = `<div class="wrap"><div class="sh"><div><h2><a class="sh-link" href="blog/">Статьи${CH}</a></h2></div></div><div class="blog">${L.map(([t, u, m, v, c, x]) => COPY_POST({ t, u, c, m, v, x })).join('')}</div></div>`;
        });
    if (S.length) {
      if (window.COPY_POSTS) draw();
      else {
        const B = (document.currentScript?.src || '').replace(/blocks\.js.*$/, ''),
          io = new IntersectionObserver(
            e => {
              if (!e.some(z => z.isIntersecting)) return;
              io.disconnect();
              const sc = document.createElement('script');
              sc.src = B + 'data/posts.js?v=6';
              sc.onload = draw;
              sc.onerror = () => S.forEach(x => x.remove());
              document.head.append(sc);
            },
            { rootMargin: '1000px 0px' },
          );
        S.forEach(x => io.observe(x));
      }
    }
  }
  document.querySelectorAll('[data-adv]').forEach(x => {
    x.innerHTML = COPY_ADV();
    pb || x.remove();
  });
  document.querySelectorAll('section[data-g]').forEach(x => {
    const h = G[x.dataset.g];
    if (!h) return x.remove();
    if (x.dataset.g === 'promo') x.id = 'promo';
    x.innerHTML = '<div class="wrap">' + h + '</div>';
  });
})();
function halftone(el) {
  const r = el.getBoundingClientRect(),
    w = Math.max(1, r.width),
    h = Math.max(1, r.height),
    step = +el.dataset.step || 14,
    mode = el.dataset.ht,
    col = el.dataset.color,
    op = el.dataset.op;
  let c = '';
  for (let y = step / 2; y < h + step; y += step)
    for (let x = step / 2; x < w + step; x += step) {
      let t;
      if (mode === 'lr') t = x / w;
      else if (mode === 'bottom') t = Math.pow(y / h, 1.6);
      else {
        const dx = (x - w) / w,
          dy = (y - h) / h;
        t = 1 - Math.min(1, Math.hypot(dx * 1.1, dy * 1.4));
      }
      t = Math.max(0, Math.min(1, t));
      const rad = step * 0.5 * Math.pow(t, 1.15);
      if (rad > 0.35) c += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad.toFixed(2)}"/>`;
    }
  el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><g fill="${col}" fill-opacity="${op}">${c}</g></svg>`;
}
window.draw = () => document.querySelectorAll('[data-ht]').forEach(halftone);
window.draw();
addEventListener('resize', () => {
  clearTimeout(window._t);
  window._t = setTimeout(window.draw, 150);
});

addEventListener('copy:theme', () => window.draw && draw());

window.copyTpl = (w, h) => {
  const n = document.getElementById('tplN');
  if (n) n.textContent = `${w} × ${h} мм, вылеты 3 мм и безопасная зона уже размечены`;
};
document.querySelectorAll('.deck').forEach(d => {
  const s = d.querySelector('.deck-s'),
    N = s.children.length,
    dots = d.querySelector('.deck-dots'),
    [pv, nx] = d.querySelectorAll('.deck-a button');
  dots.innerHTML = Array.from(
    { length: N },
    (_, i) => `<button type="button" aria-label="Слайд ${i + 1} из ${N}"></button>`,
  ).join('');
  const st = () => (N > 1 ? s.children[1].offsetLeft - s.children[0].offsetLeft : s.clientWidth),
    at = () => (s.scrollLeft >= s.scrollWidth - s.clientWidth - 2 ? N - 1 : Math.round(s.scrollLeft / st())),
    upd = () => {
      const k = at();
      [...dots.children].forEach((b, i) => b.toggleAttribute('aria-current', i === k));
      pv.disabled = nx.disabled = N < 2;
    },
    go = k => s.scrollTo({ left: (((k % N) + N) % N) * st(), behavior: 'smooth' });
  s.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true });
  dots.onclick = e => {
    const b = e.target.closest('button');
    if (b) go([...dots.children].indexOf(b));
  };
  pv.onclick = () => go(at() - 1);
  nx.onclick = () => go(at() + 1);
  upd();
});

(() => {
  const p = document.querySelector('#promo .promo');
  if (!p || !matchMedia('(prefers-reduced-motion:no-preference)').matches) return;
  const ph = () => W < 940,
    touch = matchMedia('(hover:none)').matches;
  let tt = 0; 
  const cv = document.createElement('canvas');
  cv.className = 'promo-fx';
  cv.setAttribute('aria-hidden', 'true');
  p.prepend(cv);
  p.classList.add('fx');
  const x = cv.getContext('2d'),
    dpr = Math.min(2, devicePixelRatio || 1);
  let G = 9,
    K = 1,
    R = 130,
    W = 0,
    H = 0,
    D = [],
    mx = -1e4,
    my = -1e4,
    hot = 0,
    vis = false,
    raf = 0,
    built = false;
  const C = [
      [95, 211, 255],
      [255, 95, 203],
      [255, 227, 95],
    ],
    lut = [...Array(96)].map((_, i) => {
      const u = (i / 96) * 3,
        k = u | 0,
        f = u - k,
        a = C[k % 3],
        b = C[(k + 1) % 3];
      return a.map((v, j) => Math.round(v + (b[j] - v) * f));
    });
  const build = () => {
    W = p.clientWidth;
    H = p.clientHeight;
    if (!W || !H) return;
    G = ph() ? 6 : 9;
    K = G / 9;
    R = ph() ? 90 : 130;
     cv.width = W * dpr;
    cv.height = H * dpr;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const o = document.createElement('canvas');
    o.width = W;
    o.height = H;
    const c = o.getContext('2d');
    const ff = getComputedStyle(p).fontFamily,
      nr = W < 1100,
      pr = p.getBoundingClientRect(),
      tx = [...p.querySelectorAll('.l h3,.l p')].map(e => {
        const g = document.createRange();
        g.selectNodeContents(e);
        return g.getBoundingClientRect();
      }),
      tR = Math.max(...tx.map(q => q.right)) - pr.left,
      tB = Math.max(...tx.map(q => q.bottom)) - pr.top,
      av = ph() ? W * 0.9 : W - (nr ? 40 : 300) - tR - 40;
    let fs = ph() ? Math.min(W * 0.34, (H - 18 - tB - 16) / 0.72) : H * 0.8;
    c.font = `800 ${fs}px ${ff}`;
    fs = Math.min(fs, (fs * av) / c.measureText('2027').width);
     c.font = `800 ${Math.round(fs)}px ${ff}`;
    c.textAlign = ph() ? 'left' : 'right';
    c.textBaseline = 'alphabetic';
    c.fillText(
      '2027',
      ph() ? W * 0.05 : W - (nr ? 40 : 300),
      ph() ? H - 18 : H * 0.5 + fs * 0.36,
    ); 
    const m = c.getImageData(0, 0, W, H).data,
      old = built;
    D = [];
    for (let y = G / 2; y < H; y += G)
      for (let xx = ((y / G) | 0) % 2 ? G : G / 2; xx < W; xx += G) {
        const a = m[((y | 0) * W + (xx | 0)) * 4 + 3] > 110;
        D.push({
          x: xx,
          y,
          a,
          ox: old ? 0 : (Math.random() - 0.5) * W * 0.5,
          oy: old ? 0 : (Math.random() - 0.5) * H * 1.6,
          vx: 0,
          vy: 0,
        });
      }
    built = true;
  };
  p.addEventListener('pointermove', e => {
    const r = p.getBoundingClientRect();
    mx = e.clientX - r.left;
    my = e.clientY - r.top;
    p.style.setProperty('--mx', mx + 'px');
    p.style.setProperty('--my', my + 'px');
    p.style.setProperty('--tx', (mx / W - 0.5).toFixed(3));
    p.style.setProperty('--ty', (my / H - 0.5).toFixed(3));
  });
  p.addEventListener(
    'touchstart',
    e => {
      const r = p.getBoundingClientRect(),
        q = e.touches[0];
      mx = q.clientX - r.left;
      my = q.clientY - r.top;
      tt = performance.now();
    },
    { passive: true },
  );
  p.addEventListener(
    'touchmove',
    e => {
      const r = p.getBoundingClientRect(),
        q = e.touches[0];
      mx = q.clientX - r.left;
      my = q.clientY - r.top;
      tt = performance.now();
    },
    { passive: true },
  );
  p.addEventListener('pointerleave', () => {
    mx = my = -1e4;
    p.style.setProperty('--tx', 0);
    p.style.setProperty('--ty', 0);
  });
  const f = ms => {
    raf = 0;
    if (!vis) return;
    const t = ms / 1000;
    if (touch && ms - tt > 1500) {
      mx = W * (0.55 + 0.38 * Math.sin(t * 0.45));
      my = H * (0.6 + 0.3 * Math.sin(t * 0.8 + 1));
    }
    hot += ((mx > -1e4 ? 1 : 0) - hot) * 0.07;
    x.clearRect(0, 0, W, H);
    x.globalCompositeOperation = 'lighter';
    for (const d of D) {
      let fx = -d.ox * 0.045,
        fy = -d.oy * 0.045;
      const dx = d.x + d.ox - mx,
        dy = d.y + d.oy - my,
        r2 = dx * dx + dy * dy;
      let near = 0;
      if (r2 < R * R) {
        const r = Math.sqrt(r2) || 1;
        near = 1 - r / R;
        const k = near * near * 9 * hot;
        fx += (dx / r) * k;
        fy += (dy / r) * k;
      }
      d.vx = (d.vx + fx) * 0.8;
      d.vy = (d.vy + fy) * 0.8;
      d.ox += d.vx;
      d.oy += d.vy;
      const X = d.x + d.ox,
        Y = d.y + d.oy,
        w = Math.sin(d.x / 80 - t * 1.4 + Math.sin(d.y / 11 + t * 0.7) * 0.9);
      if (d.a) {
        const rr = (2.5 + 0.7 * w) * K,
          q = lut[((((d.x / 14 + d.y / 30 + t * 9) % 96) + 96) % 96) | 0];
        if (near > 0 && hot > 0.05) {
          const s = near * 7 * hot,
            ux = dx / (Math.sqrt(r2) || 1),
            uy = dy / (Math.sqrt(r2) || 1);
          for (let i = 0; i < 3; i++) {
            const ang = i * 2.094 + t;
            x.fillStyle = `rgba(${C[i]},.85)`;
            x.beginPath();
            x.arc(X + (ux + Math.cos(ang) * 0.6) * s, Y + (uy + Math.sin(ang) * 0.6) * s, rr * 0.8, 0, 6.283);
            x.fill();
          }
        } else {
          x.fillStyle = `rgba(${q},.9)`;
          x.beginPath();
          x.arc(X, Y, rr, 0, 6.283);
          x.fill();
        }
      } else {
        const rr = (0.55 + 0.45 * (w + 1) * 0.5 + near * 2.2 * hot) * K;
        x.fillStyle = `rgba(255,255,255,${0.07 + 0.1 * (w + 1) * 0.5 + near * 0.45 * hot})`;
        x.beginPath();
        x.arc(X, Y, rr, 0, 6.283);
        x.fill();
      }
    }
    x.globalCompositeOperation = 'source-over';
    raf = requestAnimationFrame(f);
  };
  const go = () => {
    if (!built) build();
    if (vis && !raf) raf = requestAnimationFrame(f);
  };
  new IntersectionObserver(
    ([e]) => {
      vis = e.isIntersecting;
      if (vis) (document.fonts ? document.fonts.ready : Promise.resolve()).then(go);
    },
    { threshold: 0.15 },
  ).observe(p);
  let rt;
  addEventListener(
    'resize',
    () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        if (built) build();
      }, 150);
    },
    { passive: true },
  );
})();
