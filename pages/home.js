(() => {
  const B = [...document.querySelectorAll('.how-t button')];
  B.forEach(
    b =>
      (b.onclick = () => {
        const t = b.parentNode;
        t.scrollTo({ left: b.offsetLeft - t.offsetLeft - 16, behavior: 'smooth' });
        B.forEach(x => {
          const on = x === b;
          x.setAttribute('aria-pressed', on);
          document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
        });
      }),
  );
})();
stForm.onsubmit = e => {
  e.preventDefault();
  const t = stTel.value.replace(/\D/g, '').length >= 10,
    n = stNum.value.trim();
  stRes.textContent =
    !t && !n
      ? 'Введите телефон и номер заказа.'
      : !t
        ? 'Проверьте телефон: нужен тот, что указали при заказе.'
        : !n
          ? 'Введите номер заказа из письма о заказе.'
          : '';
  if (!t || !n) return;
  try {
    sessionStorage.setItem('copy-status', JSON.stringify({ t: stTel.value, n, r: 1 }));
  } catch (e) {}
  location.href = 'status-zakaza/';
};

(() => {
  const C = window.COPY_CATALOG,
    g = document.getElementById('catG'),
    t = document.getElementById('catT');
  if (!C) return;
  const e = x => x.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const allS = G => {
    const n = new Set(G.flatMap(x => x[2].map(y => y[1]))).size,
       a =
        n % 10,
      b = n % 100;
    return n
      ? `Все ${n} ${a === 1 && b !== 11 ? 'услуга' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'услуги' : 'услуг'}`
      : 'Весь раздел';
  };
  const R = Math.min(...C.items.map(x => x[2].length));
  const CH = '<svg class="ch" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    KI = window.KICO || {},
    sec = u => (/^gifts\//.test(C.url(u)) ? C.url(u) : `catalog/${u.split('/').filter(Boolean).pop()}/`);
  g.innerHTML = C.items
    .map(
      ([n, u, G, k], i) =>
        `<div><a class="cat-h" href="${sec(u)}">${KI[k] ? `<svg class="ki" viewBox="0 0 24 24" aria-hidden="true">${KI[k]}</svg>` : ''}<span>${e(n).replace(/(\S+)$/, '<span class="nw">$1' + CH + '</span>')}</span></a>${G.slice(
          0,
          R,
        )
          .map(([gn, gu]) => `<a href="${C.url(gu)}">${e(gn)}</a>`)
          .join(
            '',
          )}<a class="more lnk lnk-b" href="${sec(u)}">${allS(G)}<span class="lnk-e"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></span></a></div>`,
    )
    .join('');
  const chev =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  t.innerHTML = C.items
    .map(
      ([n, u, G], i) =>
        `<div class="cat-x${i ? '' : ' open'}"><button type="button" aria-expanded="${!i}" aria-controls="catX${i}"><span>${e(n)}</span>${chev}</button><div class="cat-xp" id="catX${i}"${i ? ' hidden' : ''}>${G.slice(
          0,
          R,
        )
          .map(([gn, gu]) => `<a href="${C.url(gu)}">${e(gn)}</a>`)
          .join(
            '',
          )}<a class="more lnk" href="catalog/${u.split('/').filter(Boolean).pop()}/">${allS(G)}<svg class="ico" aria-hidden="true"><use href="#chr"/></svg></a></div></div>`,
    )
    .join('');
  const X = [...t.children],
    set = (x, on) => {
      x.classList.toggle('open', on);
      x.querySelector('.cat-xp').hidden = !on;
      x.querySelector('button').setAttribute('aria-expanded', on);
    };
  const hdrB = () => {
    const h = document.querySelector('.hdr');
    return h ? Math.max(0, h.getBoundingClientRect().bottom) : 0;
  };
  X.forEach(
    x =>
      (x.onclick = ev => {
        if (ev.target.closest('a')) return;
        const open = !x.classList.contains('open'),
          y0 = x.getBoundingClientRect().top;
        const go = () => {
          X.forEach(y => set(y, y === x && open));
          const d = x.getBoundingClientRect().top - y0;
          if (d) window.scrollBy(0, d);
        };
        const fit = () => {
          if (!open) return;
          const r = x.getBoundingClientRect(),
            over = r.bottom - (innerHeight - 16),
            room = r.top - hdrB() - 16;
          if (over > 0 && room > 0) window.scrollBy({ top: Math.min(over, room), behavior: 'smooth' });
        };
        if (document.startViewTransition && !matchMedia('(prefers-reduced-motion:reduce)').matches)
          document.startViewTransition(go).finished.then(fit, fit);
        else {
          go();
          fit();
        }
      }),
  );
})();
