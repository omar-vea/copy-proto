{
  const a = window.COPY_ADV?.(),
    A = document.querySelector('.ar'),
    H = A.querySelectorAll(':scope>h2'),
    x = `<aside class="adv-in" aria-label="Реклама Copy.ru">${a}</aside>`;
  if (a) H.length > 3 ? H[H.length >> 1].insertAdjacentHTML('beforebegin', x) : A.insertAdjacentHTML('beforeend', x);
}
{
  const E = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]),
    CH =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
  if (window.COPY_AK) {
    const s = location.pathname
        .replace(/index\.html$/, '')
        .split('/')
        .filter(Boolean)
        .pop(),
      a = COPY_AK.find(x => x.u.endsWith('/' + s + '/')),
      M = document.getElementById('meta'),
      end = COPY_AK_END(a);
    M.querySelector('span').lastChild.textContent = COPY_AK_T(a);
    if (end) M.insertAdjacentHTML('afterbegin', '<span class="badge b-no">Акция завершена</span>');
    const L = COPY_AK.filter(x => x !== a && !COPY_AK_END(x)).slice(0, 3);
    if (L.length)
      document.getElementById('moreL').innerHTML = L.map(x =>
        COPY_POST({ t: x.t, u: x.u, c: 'Действующие акции', d: COPY_AK_T(x), x: x.x }),
      ).join('');
    else document.getElementById('more').remove();
  } else {
    const me = location.pathname.split('/').filter(Boolean).pop(),
      c = document.getElementById('more').dataset.c,
      NW = /\/news\//.test(location.pathname),
      all = NW ? COPY_BLOG.news : COPY_BLOG.blog,
      self = NW ? null : all.find(b => b[1].includes(me));
    if (self) {
      const M = document.getElementById('meta');
      M.insertAdjacentHTML('beforeend', COPY_META(self[4], self[5]));
      M.querySelector('a').insertAdjacentHTML('afterbegin', COPY_RICON(self[2]));
    }
    const L = all.filter(b => (NW || b[2] === c) && !b[1].includes(me)).slice(0, 3);
    if (!L.length) document.getElementById('more').remove();
    else
      document.getElementById('moreL').innerHTML = NW
        ? L.map(([t, u, d, , x]) => COPY_POST({ t, u, c: 'Новости', d, x })).join('')
        : L.map(([t, u, c, , m, v, x]) => COPY_POST({ t, u, c, m, v, x })).join('');
  }
}
