
(() => {
  const d = document.getElementById('pfD');
  if (!d || !d.showModal) return;
  const s = document.getElementById('pfS'),
    n = document.getElementById('pfN');
  let k = 0,
    N = 0;
  const prep = (P, t, pg) => {
    d.dataset.tone = t || 'l';
    delete d.dataset.ar;
    {
      const im = new Image();
      im.onload = () => {
        const r = im.naturalWidth / im.naturalHeight,
          A = ['67', '75', '80', '100', '125', '133', '150', '178'];
        d.dataset.ar = A.reduce((b, x) =>
          Math.abs(Math.log((r * 100) / x)) < Math.abs(Math.log((r * 100) / b)) ? x : b,
        );
      };
      im.src = P[0];
    }
     s.insertAdjacentHTML(
      'afterbegin',
      `<img class="pf-mir" src="${P[0]}" alt="" aria-hidden="true">`,
    );
    s.insertAdjacentHTML('beforeend', `<img class="pf-mir pf-mir-b" src="${P.at(-1)}" alt="" aria-hidden="true">`);
    const l = document.getElementById('pfPg');
    l.hidden = !pg;
    if (pg) l.href = pg;
    requestAnimationFrame(() => {
      d.style.setProperty('--pf-hd', d.querySelector('.pf-hd').offsetHeight + 'px');
      d.style.setProperty('--pf-bt', d.querySelector('.pf-bot').offsetHeight + 'px');
      d.querySelector('.pf-w').scrollTop = 0;
    });
  };
  const st = () => {
      const v = [...s.children].filter(e => e.offsetWidth);
      return v.length > 1 ? v[1].offsetLeft - v[0].offsetLeft : s.clientWidth;
    },
    at = () => Math.round(s.scrollLeft / st()),
    upd = () => {
      if (n.childElementCount !== N)
        n.innerHTML =
          N > 1
            ? Array.from(
                { length: N },
                (_, i) => `<button type="button" data-i="${i}" aria-label="Фото ${i + 1}"></button>`,
              ).join('')
            : '';
      [...n.children].forEach((b, i) => b.toggleAttribute('aria-current', i === at()));
    };
  s.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true });
  document.querySelectorAll('.pf-i').forEach(a =>
    a.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
       e.preventDefault();
      const ph = a.dataset.ph.split(' ');
      N = ph.length;
      s.innerHTML = ph
        .map((u, i) => `<img src="${u}" alt="${a.querySelector('b').textContent}, фото ${i + 1}" decoding="async">`)
        .join('');
      document.getElementById('pfT').textContent = a.querySelector('b').textContent;
      document.getElementById('pfK').textContent = a.querySelector('span').textContent;
      document.getElementById('pfGo').href =
        'fast-order.html?need=' +
        encodeURIComponent(
          (nd =>
            (nd || 'Как в портфолио') +
            ': ' +
            a.querySelector('b').textContent +
            (nd ? ' (' + a.querySelector('span').textContent.toLowerCase() + ')' : '') +
            '. Тираж: ')(a.closest('[data-need]')?.dataset.need),
        );
      document.getElementById('pfK').hidden = true;
      prep(ph, a.dataset.tt, a.getAttribute('href'));
      d.querySelectorAll('.pf-a').forEach(b => (b.hidden = N < 2));
      d.showModal();
      d.focus({ preventScroll: true });
      s.scrollLeft = 0;
      upd();
      fit();
      window.pfMeta && window.pfMeta(a.getAttribute('href'));
    }),
  );
  window.pfOpen = (ph, t, i = 0, txt = '', act = null, only = false) => {
    N = ph.length;
    d.classList.toggle('pf-only', only);
     s.innerHTML = ph
      .map((u, j) => `<img src="${u}" alt="${t}, фото ${j + 1}" decoding="async">`)
      .join('');
    document.getElementById('pfT').textContent = t;
    const K = document.getElementById('pfK');
    K.textContent = txt;
    K.hidden = !txt;
    if (act) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn btn-p';
      b.id = 'pfGo';
      b.textContent = act.t;
      b.onclick = () => {
        shut();
        act.go();
      };
      document.getElementById('pfGo').replaceWith(b);
    } else document.getElementById('pfGo').hidden = true;
    prep(ph, 'l');
    d.querySelectorAll('.pf-a').forEach(b => (b.hidden = N < 2));
    d.showModal();
    d.focus({ preventScroll: true });
    s.scrollLeft = 0;
    upd();
    fit();
    window.pfMeta && window.pfMeta(null);
    setTimeout(() => {
      s.scrollLeft = i * st();
      upd();
    }, 60);
  };
  const W = d.querySelector('.pf-w'),
    fit = () => requestAnimationFrame(() => W && W.classList.toggle('pf-scr', W.scrollHeight > W.clientHeight + 1));
  s.addEventListener('load', fit, true);
  const go = document.getElementById('pfGo'),
    goH = go.outerHTML;
  document.addEventListener('calc:zoom', e => {
    const z = e.detail;
    N = z.src ? 1 : 0;
    s.innerHTML = z.src ? `<img src="${z.src}" alt="${z.title}" decoding="async">` : '';
    d.classList.toggle('pf-tx', !z.src);
    d.classList.toggle('pf-cz', !!z.src); 
    document.getElementById('pfT').textContent = z.title;
    document.getElementById('pfK').textContent = z.text;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn btn-p';
    b.id = 'pfGo';
    b.textContent = 'Выбрать';
    b.onclick = () => {
      z.pick();
      shut();
    };
    b.hidden = !z.pick;
    document.getElementById('pfGo').replaceWith(b);
    document.getElementById('pfK').hidden = !z.text;
    if (z.src) prep([z.src], 'l');
    else {
      delete d.dataset.tone;
      document.getElementById('pfPg').hidden = true;
    }
     d.querySelectorAll(
      '.pf-a',
    ).forEach(b => (b.hidden = true));
    d.showModal();
    d.focus({ preventScroll: true });
    upd();
  });
  d.addEventListener('close', () => {
    d.classList.remove('pf-cz', 'pf-tx', 'pf-only');
    const g = document.getElementById('pfGo');
    if (g.tagName === 'BUTTON') g.outerHTML = goH;
    else g.hidden = false;
  });
  const shut = () => {
    if (d.classList.contains('out')) return;
    d.classList.add('out');
    const end = () => {
      d.classList.remove('out');
      d.close();
    };
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return end();
    const f = e => {
      if (e.target !== d) return;
      d.removeEventListener('animationend', f);
      end();
    };
    d.addEventListener('animationend', f);
    setTimeout(() => {
      if (d.classList.contains('out')) {
        d.removeEventListener('animationend', f);
        end();
      }
    }, 400);
  };
  const lgo = k => {
    if (N < 2) return;
    s.scrollTo({ left: ((((at() + k) % N) + N) % N) * st(), behavior: 'smooth' });
  };
  d.addEventListener('cancel', e => {
    e.preventDefault();
    shut();
  });
  n.addEventListener('click', e => {
    const b = e.target.closest('[data-i]');
    if (b) s.scrollTo({ left: b.dataset.i * st(), behavior: 'smooth' });
  });
  d.addEventListener('click', e => {
    if (e.target === d || e.target.closest('[data-x]')) return shut();
    const b = e.target.closest('.pf-a');
    if (b) lgo(+b.dataset.d);
  });
  d.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      lgo(e.key === 'ArrowRight' ? 1 : -1);
    }
  });
})();

{
  const d = document.getElementById('pfD');
  if (d) {
    const M = document.createElement('div');
    M.className = 'pf-meta';
    M.hidden = true;
    d.insertBefore(M, d.querySelector('.pf-bot'));
    const C = {};
    
    const clampM = (window.pfClamp = () => {
      if (M.hidden || !M.dataset.full) return;
      M.innerHTML = M.dataset.full;
      requestAnimationFrame(() => {
        const pb = parseFloat(getComputedStyle(M).paddingBottom),
          lim = M.clientHeight - pb;
        let P = [...M.querySelectorAll('p')];
        if (!P.length) return;
        const lh = parseFloat(getComputedStyle(P[0]).lineHeight);
        while (P.length > 1 && P.at(-1).offsetTop + lh > lim) P.pop().remove();
        const l = P.at(-1);
        if (l.offsetTop + l.offsetHeight <= lim) return;
        const n = Math.floor((lim - l.offsetTop) / lh);
        if (n < 1) l.remove();
        else
          l.style.cssText = `display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:${n};overflow:hidden`;
      });
    });
    d.addEventListener('load', () => setTimeout(clampM, 50), true);
    addEventListener('resize', clampM, { passive: true });
    window.pfMeta = async h => {
      M.hidden = true;
      M.innerHTML = '';
      if (!h || !matchMedia('(min-width:981px)').matches) return;
      try {
        const html = (C[h] ??= await (await fetch(h)).text()),
          doc = new DOMParser().parseFromString(html, 'text/html'),
          base = new URL(h, location.href);
        const sv = [...doc.querySelectorAll('.pc-m a')]
          .map(
            x =>
              `<a class="pf-svc lnk lnk-sm" href="${new URL(x.getAttribute('href'), base).href}">${x.textContent.trim()}<span class="lnk-e"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></span></a>`,
          )
          .join(' ');
        const ps = [...doc.querySelectorAll('.pc-d p')]
          .filter(p => !/заказ|менеджер|почт|@|ссылке/i.test(p.textContent) && p.textContent.trim())
          .slice(0, 2)
          .map(p => '<p>' + p.innerHTML.replace(/<a [^>]*>|<\/a>/g, '') + '</p>')
          .join('');
        if (!sv && !ps) return;
        M.dataset.full = (sv ? '<div>' + sv + '</div>' : '') + ps;
        M.hidden = false;
        clampM();
      } catch (e) {}
    };
  }
}
document.addEventListener('calc:zoom', () => window.pfMeta && window.pfMeta(null));

{
  const d = document.getElementById('pfD');
  if (d && matchMedia('(min-width:981px)').matches) {
    const w = d.querySelector('.pf-w'),
      n = document.getElementById('pfN'),
      p = d.querySelector('.pf-prev'),
      x = d.querySelector('.pf-next');
    if (w && n && p && x) {
      const g = document.createElement('div');
      g.className = 'pf-ctl';
      g.append(p, n, x);
      w.append(g);
    }
  }
}
