{
  const w = new URLSearchParams(location.search).get('need'),
    t = document.getElementById('foWhat');
  if (w && t && !t.value) {
    t.value = w;
  }
}

{
  const q = new URLSearchParams(location.search),
    svc = q.get('svc'),
    fr0 = q.get('from'),
    fr = /^\/[\w\/.-]*$/.test(fr0 || '') && !/^\/\//.test(fr0) ? fr0 : null,
     f = document.querySelector('#foForm form');
  if (svc && f) {
    const E = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    f.insertAdjacentHTML(
      'afterbegin',
      `<p class="notice fo-svc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span>Услуга <a href="${E((fr || '/catalog.html').replace(/^\//, ''))}">${E(svc)}</a> уже в заявке</span></p><input type="hidden" name="service" value="${E(svc)}"><input type="hidden" name="source" value="${E('Страница услуги → полная форма: ' + svc + ' (' + (fr || '') + ')')}">`,
    );
    let ph = '',
      ml = '';
    try {
      ({ ph, ml } = JSON.parse(sessionStorage.getItem('copy-fo') || '{}'));
      sessionStorage.removeItem('copy-fo');
    } catch (e) {}
    if (ph) document.getElementById('foPhone').value = ph;
    if (ml) document.getElementById('foMail').value = ml;
    const w = document.querySelector('[data-req="what"]');
    if (w) {
      w.removeAttribute('data-req');
      w.querySelector('label').textContent = 'Что нужно — если есть уточнения';
      document.getElementById('foWhat').placeholder = 'Формат, тираж, срок';
    }
  }
}
{
  const f = document.querySelector('#foForm form'),
    sel = document.getElementById('foCcIn'),
    ccRow = document.getElementById('foCcRow');
  const ccShow = p => {
    const E = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    ccRow.innerHTML =
      (p
        ? `<div><b>Копицентр ${E(p.n)}</b><span>${E(p.a)}</span></div>`
        : '<div><b>Выберите копицентр</b><span>Метро, адрес и часы работы</span></div>') +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
  };
  ccShow(null);
  ccRow.onclick = () =>
    Pick.open('cc', sel.value || null, p => {
      sel.value = p.id;
      ccShow(p);
      ccRow.focus();
    });
  const radio = n => f.elements[n].value;
  const sync = () => {
    const m = radio('methodofcommunication');
    document.getElementById('foTg').hidden = m !== 'Telegram';
    const d = radio('deliverytype');
    document.getElementById('foCc').hidden = d !== 'copycenter';
    document.getElementById('foAddr').hidden = d !== 'delivery';
  };
  f.addEventListener('change', sync);
  sync();
  try {
    const M = JSON.parse(localStorage.getItem('copy-me') || 'null');
    if (M) {
      if (M.tel && !f.phone.value) f.phone.value = M.tel;
      if (M.mail && !f.email.value) f.email.value = M.mail;
    }
  } catch (e) {}
  f.querySelectorAll('.cf-seg').forEach(g => {
    const I = [...g.querySelectorAll('input')];
    g.dataset.i = Math.max(
      0,
      I.findIndex(i => i.checked),
    );
    g.addEventListener('change', e => {
      const k = I.indexOf(e.target);
      if (k >= 0) g.dataset.i = k;
    });
  });
  const fl = document.getElementById('foFiles');
  f.fileattached.onchange = e => COPY_FILES(e.target, fl);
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
    const good = b.hidden || ok(b);
    b.classList.toggle('bad', !good);
    {
      const er = f.querySelector(`.err[data-for="${b.dataset.req}"]`);
      er.hidden = good;
      if (!good && window.COPY_FMSG) COPY_FMSG(b.querySelector('input,textarea'), er);
    }
    return good;
  };
  f.addEventListener('input', e => {
    const b = e.target.closest('[data-req]');
    if (b && b.classList.contains('bad')) check(b);
  });
  f.addEventListener('change', e => {
    const b = e.target.closest('[data-req]');
    if (b && b.classList.contains('bad')) check(b);
  });
  f.onsubmit = e => {
    e.preventDefault();
    goal('fast_order_submitted');
    const bad = [...f.querySelectorAll('[data-req]')].filter(b => !check(b));
    if (bad.length) {
      bad[0].querySelector('input,textarea').focus();
      return;
    }
    goal('fast_order_accepted');
    const m = radio('methodofcommunication');
    document.getElementById('foDoneT').textContent =
      (m === 'Телефон' ? 'Менеджер скоро перезвонит.' : `Менеджер скоро напишет в ${m}.`) +
      ` Цену и ссылку на оплату пришлём на ${f.email.value.trim()}.`;
    document.getElementById('foForm').hidden = true;
    const d = document.getElementById('foDone');
    d.hidden = false;
    scrollTo(0, 0);
    d.focus();
  };
}
