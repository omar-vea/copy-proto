{
  const f = document.querySelector('#goF form');
  const ok = b => {
    const i = b.querySelector('input,textarea');
    return i.type === 'checkbox'
      ? i.checked
      : i.type === 'email'
        ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value.trim())
        : i.type === 'tel'
          ? i.value.replace(/\D/g, '').length >= 10
          : i.value.trim().length > 1;
  };
  const check = b => {
    const good = ok(b);
    b.classList.toggle('bad', !good);
    {
      const er = f.querySelector(`.err[data-for="${b.dataset.req}"]`);
      er.hidden = good;
      if (!good && window.COPY_FMSG) COPY_FMSG(b.querySelector('input,textarea'), er);
    }
    return good;
  };
  const re = e => {
    const b = e.target.closest('[data-req]');
    if (b && b.classList.contains('bad')) check(b);
  };
  f.addEventListener('input', re);
  f.addEventListener('change', re);
  f.onsubmit = e => {
    e.preventDefault();
    const bad = [...f.querySelectorAll('[data-req]')].filter(b => !check(b));
    if (bad.length) {
      bad[0].querySelector('input,textarea').focus();
      return;
    }
    f.hidden = true;
    const d = document.getElementById('goOk');
    d.hidden = false;
    d.focus();
    document.dispatchEvent(new CustomEvent('form:sent', { detail: f }));
  };
}
