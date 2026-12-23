
(() => {
  const fmt = d => {
    d = d.slice(0, 10);
    let s = '+7';
    if (d) s += ' ' + d.slice(0, 3);
    if (d.length > 3) s += ' ' + d.slice(3, 6);
    if (d.length > 6) s += '-' + d.slice(6, 8);
    if (d.length > 8) s += '-' + d.slice(8);
    return s;
  };
  const digits = v => {
    let d = v.replace(/\D/g, '');
    if (/^\s*\+\s*7/.test(v)) d = d.slice(1);
    if (d.length === 11 && /^[78]/.test(d)) d = d.slice(1);
    return d.slice(0, 10);
  };
  const put = (i, s, n) => {
    i.value = s;
    let p = s.length;
    if (n != null) {
      p = 3;
      let k = 0;
      for (let j = 3; j < s.length && k < n; j++) {
        if (/\d/.test(s[j])) k++;
        p = j + 1;
      }
    }
    if (document.activeElement === i) i.setSelectionRange(p, p);
  };
  const phone = i => {
    i.addEventListener('beforeinput', e => {
      if (e.inputType !== 'deleteContentBackward' || i.selectionStart !== i.selectionEnd) return;
      const s = i.value,
        c = i.selectionStart;
      if (c <= 3 || /\d/.test(s[c - 1])) return;
      e.preventDefault();
      let j = c - 1;
      while (j > 2 && !/\d/.test(s[j])) j--;
      if (j <= 2) return;
      const n = s.slice(3, j).replace(/\D/g, '').length,
        d = s.slice(3).replace(/\D/g, '');
      const nd = d.slice(0, n) + d.slice(n + 1);
      put(i, nd ? fmt(nd) : '+7 ', n);
      i.dispatchEvent(new Event('input', { bubbles: true }));
    });
    i.addEventListener('input', () => {
      const c = i.selectionStart ?? i.value.length;
      let d = digits(i.value),
        n = digits(i.value.slice(0, c)).length;
      if (i.dataset.m === '+7 ' && /^[78]$/.test(d)) {
        d = '';
        n = 0;
      }
      put(i, d ? fmt(d) : document.activeElement === i ? '+7 ' : '', Math.min(n, d.length));
      i.dataset.m = i.value;
    });
    i.addEventListener('focus', () => {
      if (!i.value) {
        i.value = '+7 ';
        i.dataset.m = '+7 ';
        put(i, i.value);
      }
    });
    i.addEventListener('blur', () => {
      if (!digits(i.value)) i.value = '';
    });
    if (i.value) i.value = fmt(digits(i.value));
  };
  const only = i => {
    const max = +i.getAttribute('maxlength') || 20;
    i.removeAttribute('maxlength');
    i.addEventListener('input', () => {
      const c = i.selectionStart ?? i.value.length,
        n = i.value.slice(0, c).replace(/\D/g, '').length,
        d = i.value.replace(/\D/g, '').slice(0, max);
      if (d !== i.value) {
        i.value = d;
        const p = Math.min(n, d.length);
        if (document.activeElement === i) i.setSelectionRange(p, p);
      }
    });
    i.value = i.value.replace(/\D/g, '').slice(0, max);
  };
  const ofmt = v => {
    const d = v.replace(/\D/g, '').slice(0, 12),
      L = d.length > 10 ? d.length - 4 : 6;
    return (
      d.slice(0, L) + (d.length > L ? '-' + d.slice(L, L + 2) : '') + (d.length > L + 2 ? '-' + d.slice(L + 2) : '')
    );
  };
  const order = i => {
    i.removeAttribute('maxlength');
    const put = (v, n) => {
      i.value = v;
      let p = 0,
        k = 0;
      while (p < v.length && k < n) {
        if (/\d/.test(v[p])) k++;
        p++;
      }
      if (document.activeElement === i) i.setSelectionRange(p, p);
    };
    i.addEventListener('beforeinput', e => {
      if (e.inputType !== 'deleteContentBackward' || i.selectionStart !== i.selectionEnd) return;
      const c = i.selectionStart;
      if (!c || i.value[c - 1] !== '-') return;
      e.preventDefault();
      const n = i.value.slice(0, c).replace(/\D/g, '').length,
        d = i.value.replace(/\D/g, '');
      if (!n) return;
      put(ofmt(d.slice(0, n - 1) + d.slice(n)), n - 1);
      i.dispatchEvent(new Event('input', { bubbles: true }));
    });
    i.addEventListener('input', () => {
      const c = i.selectionStart ?? i.value.length,
        n = i.value.slice(0, c).replace(/\D/g, '').length,
        v = ofmt(i.value);
      if (v !== i.value) put(v, n);
    });
    i.value = ofmt(i.value);
  };
  const filt = f => i => {
    const run = () => {
      const c = i.selectionStart ?? i.value.length,
        v = f(i.value);
      if (v === i.value) return;
      const n = f(i.value.slice(0, c)).length;
      i.value = v;
      if (document.activeElement === i) i.setSelectionRange(n, n);
    };
    i.addEventListener('input', run);
    if (i.value) i.value = f(i.value);
  };
  const M = {
    phone,
    order,
    name: filt(v =>
      v
        .replace(/[^\p{L}\s'’.\-]/gu, '')
        .replace(/\s{2,}/g, ' ')
        .replace(/^\s+/, ''),
    ),
    decimal: filt(v => {
      v = v.replace(/\./g, ',').replace(/[^\d,]/g, '');
      const k = v.indexOf(',');
      return k < 0 ? v : v.slice(0, k + 1) + v.slice(k + 1).replace(/,/g, '');
    }),
    tg: filt(v => {
      const b = v
        .replace(/^\s*(https?:\/\/)?(t\.me\/)?/i, '')
        .replace(/[^A-Za-z0-9_]/g, '')
        .slice(0, 32);
      return b ? '@' + b : v.startsWith('@') ? '@' : '';
    }),
    code: filt(v => v.toUpperCase().replace(/[^A-Z0-9]/g, '')),
  };
  const AUTO =
    'input:not([data-mask]):is([autocomplete~="name"],[autocomplete~="given-name"],[autocomplete~="family-name"],[autocomplete~="additional-name"],[autocomplete~="address-level2"])';
  const init = (r = document) => {
    r.querySelectorAll(AUTO).forEach(i => (i.dataset.mask = 'name'));
    r.querySelectorAll('input[data-mask]:not([data-mi])').forEach(i => {
      i.dataset.mi = 1;
      if (i.dataset.mask !== 'off') (M[i.dataset.mask] || only)(i);
    });
  };
  document.addEventListener('focusin', e => {
    if (e.target.matches?.('input')) init(e.target.parentElement || document);
  });
  window.COPY_MASK = {
    init,
    raw: i =>
      i.dataset.mask === 'phone' ? digits(i.value) : i.dataset.mask === 'order' ? i.value : i.value.replace(/\D/g, ''),
    phone: fmt,
  };
  init();
})();
