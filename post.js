
(() => {
  const E = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'),
    S = (d, l) =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${l ? `role="img" aria-label="${l}"` : 'aria-hidden="true"'}>${d}</svg>`,
    CH = S('<path d="m9 18 6-6-6-6"/>'),
    RI = {
      'Вопросы и ответы':
        '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
      'Цены и заказ':
        '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
      'Для бизнеса':
        '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
      Материалы:
        '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m2 12 8.58 3.91a2 2 0 0 0 1.65 0L21 12"/><path d="m2 17 8.58 3.91a2 2 0 0 0 1.65 0L21 17"/>',
      'Технологии печати':
        '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
      'Подготовка макета':
        '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/>',
      'Действующие акции': '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9h.01M15 15h.01"/>',
      'Архив акций':
        '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',
      Новости: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    },
    RD = '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
    pl = n =>
      n % 10 === 1 && n % 100 !== 11
        ? 'просмотр'
        : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)
          ? 'просмотра'
          : 'просмотров',
    ok = (window.COPY_RUBOK = c => !!c && c !== 'Без категории' && c !== 'Все');
  const META = (window.COPY_META = (m, v) =>
    (m
      ? `<span class="mi">${S('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>', 'Время чтения')}${m} мин</span>`
      : '') +
    (v
      ? `<span class="mi" title="${v} ${pl(v)}">${S('<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>', 'Просмотры')}${v.toLocaleString('ru-RU')}</span>`
      : ''));
  window.COPY_RICON = c => S(RI[c] || RD);
  window.COPY_POST = (p, o = {}) => {
    const h = o.h || 'h3';
    let i = p.t.lastIndexOf(' ') + 1;
    {
      const j = p.t.lastIndexOf(' ', i - 2) + 1;
      if (/^[а-яёa-z]{1,3}$/i.test(p.t.slice(j, i - 1))) i = j;
    } 
    const r = ok(p.c) ? p.c : 'Другое';
    return `<a class="post${p.ak ? ` post-ak${p.end ? ' post-end' : ''}` : ''}" href="${E(p.u)}"><span class="post-i" title="${E(r)}">${S(RI[p.c] || RD, E(r))}</span><span class="post-b">${p.end ? '<span class="badge b-no">Акция завершена</span>' : ''}<${h}>${E(p.t.slice(0, i))}<span class="tl-nw">${E(p.t.slice(i))}${CH}</span></${h}>${p.x ? `<span class="x">${E(p.x)}</span>` : ''}<span class="k">${p.d ? `<span class="mi">${S('<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>', 'Дата')}${E(p.d)}</span>` : ''}${META(p.m, p.v)}</span></span>${p.img ? `<img class="post-p" src="${E(/^(https?:|img\/)/.test(p.img) ? p.img : 'https://copy.ru/wp-content/uploads/' + p.img)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : ''}</a>`;
  };
})();
