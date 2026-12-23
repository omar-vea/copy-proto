{
  const GR = COPY_PF_FILTERS,
    $ = id => document.getElementById(id),
    L = $('pfL'),
    C = [...L.children],
    M = $('pfMore'),
    P = +L.dataset.first,
    E = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]),
    NM = Object.fromEntries(GR.map(([id, , v]) => [id, new Map(v)])),
    pl = n =>
      n +
      ' ' +
      (n % 10 === 1 && n % 100 !== 11
        ? 'работа'
        : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100)
          ? 'работы'
          : 'работ'),
    sv = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`,
    X = sv('<path d="M6 6l12 12M18 6 6 18"/>');
  const nz = t => t.toLowerCase().replace(/ё/g, 'е'),
    stem = w => (w.length > 6 ? w.slice(0, -2) : w.length > 4 ? w.slice(0, -1) : w),
    words = q =>
      nz(q)
        .split(/[\s,+]+/)
        .filter(w => w.length > 1)
        .map(stem);
  const D = C.map(c => {
    const t = {};
    GR.forEach(([id]) => (t[id] = c.dataset[id].split(' ').filter(Boolean)));
    return {
      c,
      t,
      s: nz(
        c.querySelector('b').textContent + ' ' + GR.map(([id]) => t[id].map(v => NM[id].get(v)).join(' ')).join(' '),
      ),
    };
  });
  const fresh = () => ({ q: '', ...Object.fromEntries(GR.map(g => [g[0], new Set()])) });
  const Q = new URLSearchParams(location.search);
  let S = fresh(),
    p = Math.max(1, +Q.get('page') || 1),
    n = history.state?.n || 1;
  S.q = (Q.get('q') || '').trim();
  GR.forEach(([id]) => (Q.get(id) || '').split(',').forEach(v => NM[id].has(v) && S[id].add(v)));
  const fit = (st, d, skip) =>
    GR.every(([id]) => id === skip || !st[id].size || d.t[id].some(v => st[id].has(v))) &&
    words(st.q).every(w => d.s.includes(w));
  const url = k => {
    const a = GR.filter(([id]) => S[id].size).map(([id]) => id + '=' + [...S[id]].join(','));
    if (S.q) a.push('q=' + encodeURIComponent(S.q));
    if (k > 1) a.push('page=' + k);
    return location.pathname + (a.length ? '?' + a.join('&') : '');
  };

  const ALL = { product: 'Все продукты', tech: 'Все техпроцессы', material: 'Все материалы' },
    OKI = sv('<path d="M20 6 9 17l-5-5"/>'),
    rows = id => {
      const m = D.filter(d => fit(S, d, id)),
        r = (v, t, on, c = '') => `<button type="button"${c} aria-pressed="${on}" data-v="${v}">${OKI}${E(t)}</button>`;
      const rest = GR.find(g => g[0] === id)[2].filter(([v]) => !S[id].has(v) && m.some(d => d.t[id].includes(v)));
      return (
        r('', ALL[id], !S[id].size) +
        [...S[id]].map(v => r(v, NM[id].get(v), true)).join('') +
        rest.map(([v, t], i) => r(v, t, false, !i && S[id].size ? ' class="gx-gap"' : '')).join('')
      );
    },
    DD = [...document.querySelectorAll('.gx-dd')],
    change = () => {
      p = 1;
      n = 1;
      show();
    };
  const pick = (box, id, e, done) => {
    const b = e.target.closest('[data-v]');
    if (!b) return;
    const v = b.dataset.v,
      s = S[id];
    v ? (s.has(v) ? s.delete(v) : s.add(v)) : s.clear();
    change();
    box
      .querySelectorAll('[data-v]')
      .forEach(x => x.setAttribute('aria-pressed', x.dataset.v ? s.has(x.dataset.v) : !s.size));
    done?.(v);
  };
  let cur = null;
  const shut = f => {
    if (!cur) return;
    const b = cur.firstElementChild;
    cur.lastElementChild.hidden = true;
    b.setAttribute('aria-expanded', false);
    cur = null;
    f && b.focus({ preventScroll: true });
  };
  DD.forEach(d => {
    const id = d.dataset.g,
      b = d.firstElementChild,
      L2 = d.lastElementChild;
    b.onclick = () => {
      const was = cur === d;
      shut();
      if (was) return;
      if (matchMedia('(max-width:980px)').matches) {
        const LS = Sheet.open(
            GR.find(g => g[0] === id)[1],
            `<div class="gx-sl">${rows(id)}</div><div class="gx-fb"><button type="button" class="btn btn-p" data-ok></button></div>`,
          ),
          ok = LS.querySelector('[data-ok]'),
          cap = () => (ok.textContent = 'Показать ' + pl(D.filter(d => fit(S, d)).length)),
          box = LS.querySelector('.gx-sl');
        cap();
        ok.onclick = () => Sheet.shut();
        box.onclick = e => pick(box, id, e, cap);
        return;
      }
      L2.innerHTML = rows(id);
      L2.hidden = false;
      L2.scrollTop = 0;
      b.setAttribute('aria-expanded', true);
      cur = d;
    };
    L2.onclick = e => pick(L2, id, e, v => v || shut(true));
    d.children[1].onclick = () => {
      S[id].clear();
      change();
      if (cur === d) {
        L2.innerHTML = rows(id);
        L2.scrollTop = 0;
      }
      b.focus({ preventScroll: true, focusVisible: false });
    };
    d.onkeydown = e => {
      if (cur !== d) return;
      if (!/^Arrow(Down|Up)$/.test(e.key)) return;
      e.preventDefault();
      const l = [...L2.children],
        i = l.indexOf(document.activeElement);
      l[i < 0 ? 0 : (i + (e.key === 'ArrowDown' ? 1 : l.length - 1)) % l.length].focus();
    };
    d.addEventListener('focusout', e => {
      if (cur === d && e.relatedTarget && !d.contains(e.relatedTarget)) shut();
    });
  });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') shut(true);
  });
  document.addEventListener('pointerdown', e => {
    if (cur && !cur.contains(e.target)) shut();
  });
  matchMedia('(max-width:980px)').addEventListener('change', () => shut());
  const MORE = 8,
    open_ = new Set();
  const fHtml = st =>
    GR.map(([id, t, vs]) => {
      const m = D.filter(d => fit(st, d, id)),
        l = vs
          .map(([v, nm]) => [v, nm, m.filter(d => d.t[id].includes(v)).length])
          .filter(([v, , k]) => k || st[id].has(v));
      if (!l.length) return '';
      const all = open_.has(id) || l.length <= MORE + 2,
        sh = all ? l : l.filter(([v], i) => i < MORE || st[id].has(v));
      return `<div class="cf-g"><div class="cf-l">${t}</div><div class="how-t" role="group" aria-label="${t}">${sh.map(([v, nm, k]) => `<button type="button" aria-pressed="${st[id].has(v)}" data-g="${id}" data-v="${v}">${E(nm)} <small>${k}</small></button>`).join('')}${all ? '' : `<button type="button" class="gx-more" data-more="${id}">Ещё ${l.length - sh.length}</button>`}</div></div>`;
    }).join('');
  const bind = (root, st, live) =>
    (root.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      const key = b.dataset.more ? '' : `[data-g="${b.dataset.g}"][data-v="${b.dataset.v}"]`;
      if (b.dataset.more) open_.add(b.dataset.more);
      else {
        const s = st[b.dataset.g],
          v = b.dataset.v;
        s.has(v) ? s.delete(v) : s.add(v);
      }
      live();
      key && root.querySelector(key)?.focus({ preventScroll: true });
    });
  $('fBtn').onclick = () => {
    const T = { ...S, ...Object.fromEntries(GR.map(([id]) => [id, new Set(S[id])])) };
    const LS = Sheet.open(
      'Фильтры',
      '<div class="gx-f"></div><div class="gx-fb"><button type="button" class="btn btn-g" data-rs>Сбросить</button><button type="button" class="btn btn-p" data-ok></button></div>',
    );
    const paint = () => {
      const y = LS.scrollTop,
        k = D.filter(d => fit(T, d)).length,
        b = LS.querySelector('[data-ok]');
      LS.querySelector('.gx-f').innerHTML = fHtml(T);
      b.textContent = k ? 'Показать ' + pl(k) : 'Ничего не нашлось';
      b.disabled = !k;
      LS.scrollTop = y;
    };
    paint();
    bind(LS.querySelector('.gx-f'), T, paint);
    LS.querySelector('[data-rs]').onclick = () => {
      GR.forEach(([id]) => T[id].clear());
      paint();
    };
    LS.querySelector('[data-ok]').onclick = () => {
      GR.forEach(([id]) => {
        S[id].clear();
        T[id].forEach(v => S[id].add(v));
      });
      Sheet.shut();
      change();
      $('pfLay').scrollIntoView({ block: 'start' });
    };
  };
  let qt;
  const qc = () => ($('qClr').hidden = !$('q').value);
  $('q').value = S.q;
  qc();
  $('q').oninput = e => {
    qc();
    clearTimeout(qt);
    qt = setTimeout(() => {
      S.q = e.target.value.trim();
      change();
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
  $('noneR').onclick = () => {
    clearTimeout(qt);
    S.q = $('q').value = '';
    qc();
    GR.forEach(([id]) => S[id].clear());
    change();
  };
  const SH = $('share'),
    shT = ok => {
      SH.innerHTML =
        (ok
          ? OKI
          : sv(
              '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
            )) + (ok ? '<span>Скопировано</span>' : '<span>Скопировать<i> подборку</i></span>');
      SH.setAttribute('aria-label', ok ? 'Ссылка скопирована' : 'Скопировать подборку: ссылка на выбранные работы');
    };
  shT();
  let st;
  SH.onclick = async () => {
    const u = location.origin + url(1);
    let ok = true;
    try {
      await navigator.clipboard.writeText(u);
    } catch (e) {
      const a = document.createElement('textarea');
      a.value = u;
      a.style.cssText = 'position:fixed;opacity:0';
      document.body.append(a);
      a.select();
      ok = document.execCommand('copy');
      a.remove();
      SH.focus({ preventScroll: true });
    }
    if (!ok) return;
    if (!SH.style.width) SH.style.width = SH.offsetWidth + 'px';
    shT(true);
    clearTimeout(st);
    st = setTimeout(() => {
      shT();
      SH.style.width = '';
    }, 1600);
  };
  const PG = COPY_PAGER($('pfPn'), {
    url,
    go: k => {
      p = k;
      n = 1;
      show();
      $('pfLay').scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth',
      });
      C.find(c => !c.hidden)?.focus({ preventScroll: true });
    },
  });
  const label = () =>
    DD.forEach(d => {
      const id = d.dataset.g,
        nm = GR.find(g => g[0] === id)[1],
        b = d.firstElementChild,
        s = b.querySelector('span'),
        l = [...S[id]].map(v => NM[id].get(v));
      b.toggleAttribute('data-on', !!l.length);
      d.children[1].hidden = !l.length;
      b.setAttribute('aria-label', l.length ? nm + ': ' + l.join(', ') : nm);
      let k = l.length;
      do {
        s.textContent = l.slice(0, k).join(', ') || nm;
        b.querySelector('b')?.remove();
        if (k < l.length) s.insertAdjacentHTML('afterend', `<b>+${l.length - k}</b>`);
      } while (s.scrollWidth > s.clientWidth && --k > 0);
    });
  addEventListener('resize', label);
  document.fonts?.ready.then(label);
  const show = () => {
    const m = D.filter(d => fit(S, d)).map(d => d.c),
      t = Math.ceil(m.length / P);
    if (p > t) p = t || 1;
    C.forEach(c => (c.hidden = true));
    m.slice((p - 1) * P, (p - 1 + n) * P).forEach(c => (c.hidden = false));
    M.hidden = m.length <= (p - 1 + n) * P;
    M.parentNode.hidden = t < 2;
    PG.set(t, p, p + n - 1);
    $('pfCnt').textContent = pl(m.length);
    $('none').hidden = !!m.length;
    label();
    {
      const k = GR.reduce((a, [id]) => a + S[id].size, 0),
        b = $('fBtn').querySelector('b');
      b.hidden = !k;
      b.textContent = k;
      $('fBtn').setAttribute('aria-label', k ? 'Фильтры, выбрано ' + k : 'Фильтры');
    }
    history.replaceState({ n }, '', url(p));
    lay();
  };
  let K = 0;
  const cols = () => (matchMedia('(min-width:981px)').matches ? 3 : 2),
    lay = () => {
      K = cols();
      const cs = Array.from({ length: K }, () => {
        const d = document.createElement('div');
        d.className = 'pf-c';
        return d;
      });
      L.replaceChildren(...cs);
      L.classList.add('ms');
      const hs = cs.map(() => 0);
      C.forEach(c => {
        if (c.hidden) {
          cs[K - 1].append(c);
          return;
        }
        const m = c.querySelector('img'),
          i = hs.indexOf(Math.min(...hs));
        hs[i] += m.height / m.width + 0.25;
        cs[i].append(c);
      });
    };
  addEventListener('resize', () => {
    if (cols() !== K) lay();
  });
  M.addEventListener('click', () => {
    const f = C.filter(c => !c.hidden).length;
    n++;
    show();
    C.filter(c => !c.hidden)[f]?.focus({ preventScroll: true });
  });
  show();
}
