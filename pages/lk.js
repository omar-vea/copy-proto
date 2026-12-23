{
  const $ = i => document.getElementById(i),
    R = n => Math.round(n).toLocaleString('ru-RU') + '\u00a0₽',
    sv = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`,
    OK = sv('<path d="M20 6 9 17l-5-5"/>'),
    UP = sv('<path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>'),
    AR = sv('<path d="m9 18 6-6-6-6"/>');
  const ST = {
    err: ['b-no', 'Ошибка в макете'],
    wait: ['b-warn', 'Ждём макет'],
    chk: ['b-soft', 'Проверяем макет'],
    pay: ['b-warn', 'Ждёт оплаты'],
    print: ['b-soft', 'Печатаем'],
    move: ['b-soft', 'Везём в копицентр'],
    pack: ['b-soft', 'Собираем'],
    ready: ['b-ok', 'Готов к выдаче'],
    done: ['b-mute', 'Выдан'],
    cancel: ['b-mute', 'Отменён'],
  };
  const PR = { err: 0, wait: 1, pay: 2, ready: 3, chk: 4, print: 4, move: 4, pack: 4, done: 9, cancel: 9 };
  const CAN = ['err', 'wait', 'chk', 'pay', 'pack'];
  const need = o => o.items.filter(x => x.print && (x.mk === 'wait' || x.mk === 'err'));
  const due = o => Math.max(0, Ord.sum(o).t - o.paid);
  const pend = o => !!o.rev && !o.rev.ok && !['done', 'cancel'].includes(o.st);
  const stL = o =>
    o.st === 'ready' && o.ship.k !== 'cc' ? ['b-ok', o.ship.k === 'sdek' ? 'В пути' : 'У курьера'] : ST[o.st];
  const topup = o => !pend(o) && o.paid && due(o) && !['cancel', 'pay', 'err', 'wait', 'chk'].includes(o.st);
  const lc = s => (s ? s[0].toLowerCase() + s.slice(1) : s);
  const what = o => {
    const k = o.items.length > 3 ? 2 : 3;
    return o.items.length > 1
      ? o.items
          .slice(0, k)
          .map((x, i) => (i ? lc(x.n) : x.n))
          .join(', ') + (o.items.length > k ? ` и&nbsp;ещё ${o.items.length - k}` : '')
      : o.items[0].n + ' · ' + (o.items[0].q ? o.items[0].q + ' шт' : (o.items[0].p.match(/\d[\d ]* шт/) || [''])[0]);
  };
  const E = s =>
    String(s ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const U = s => (/^(https?:\/\/|\.{0,2}\/|[\w-]+(\.html|\/))/.test(s || '') ? E(s) : '#');
  const BI = {
    doc: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    card: '<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>',
    repeat: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    key: '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5"/>',
    logout: '<path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>',
    login: '<path d="m10 17 5-5-5-5"/><path d="M15 12H3"/><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    userplus:
      '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
    trash:
      '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><path d="M10 11v6M14 11v6"/>',
    cx: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
    back: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    phone: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
    grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  };
  const IC = n => `<svg class="bi" viewBox="0 0 24 24" aria-hidden="true">${BI[n]}</svg>`;
  function stage(o) {
    const n = need(o),
      cc = o.ship.k === 'cc';
    return {
      err: [2, 'Нужен новый макет', `Что не&nbsp;так&nbsp;— написали у&nbsp;товара. Загрузите исправленный. ${CHK_T}`],
      wait: [
        2,
        n.length > 1 ? 'Ждём макеты' : 'Ждём макет: ' + lc(n[0]?.n || ''),
        `Загрузите до&nbsp;${ordTill(o)}, иначе заказ отменится. ${CHK_T}`,
      ],
      chk: [2, 'Проверяем макет', `${CHK_T}. Потом письмо со&nbsp;ссылкой на&nbsp;оплату`],
      pay: [
        3,
        'Макет проверен, ждём оплату',
        `Оплатите до&nbsp;${ordTill(o)}, иначе заказ отменится. После оплаты сразу передадим в&nbsp;печать`,
      ],
      print: [4, 'Печатаем', 'Пришлём письмо, когда заказ будет готов'],
      move: [4, 'Везём в&nbsp;копицентр', 'Пришлём письмо, когда заказ приедет и&nbsp;его можно будет забрать'],
      pack: [
        4,
        'Собираем заказ',
        cc ? 'Пришлём письмо, когда можно забирать' : 'Пришлём письмо, когда передадим в&nbsp;доставку',
      ],
      ready: [
        5,
        cc ? 'Готов, можно забирать' : 'Передали в&nbsp;доставку',
        cc
          ? `Назовите номер заказа в&nbsp;копицентре «${E(o.ship.t)}». Храним до&nbsp;${o.keep}`
          : o.ship.k === 'sdek'
            ? o.trk
              ? `Трек-номер ${E(o.trk)}. <a class="lnk" href="https://www.cdek.ru/ru/tracking/?order_id=${encodeURIComponent(o.trk)}" target="_blank" rel="noopener">Отследить посылку</a>`
              : 'Трек-номер появится здесь и&nbsp;придёт письмом'
            : 'Курьер позвонит за&nbsp;час до&nbsp;приезда',
      ],
      done: [6, 'Выдан', ''],
      cancel: [
        0,
        'Заказ отменён',
        o.paid
          ? `Возвращаем ${R(o.paid)} тем&nbsp;же способом, которым платили, в&nbsp;течение 10&nbsp;дней`
          : 'Оплаты не было, ничего не&nbsp;списали',
      ],
    }[o.st];
  }
  const prg = (n, t, s) =>
    `<div class="prg-b" aria-hidden="true">${[1, 2, 3, 4, 5].map(i => `<i${i < n ? ' class="ok"' : i === n ? ' class="now"' : ''}></i>`).join('')}</div><p class="prg-t"><span>${Math.min(n, 5)} из 5</span><b>${t}</b>${s}</p>`;
  function act(o, big) {
    const sm = big ? '' : ' btn-sm',
      n = need(o),
      up = big ? 'btn-p' : 'btn-g';
    if (pend(o))
      return `<button type="button" class="btn btn-p${sm}" data-rev="${o.n}">${IC('check')}${big ? 'Подтвердить стоимость' : 'Подтвердить'}</button>`;
    if (topup(o))
      return `<button type="button" class="btn btn-p${sm}" data-pay="${o.n}">${IC('card')}Доплатить${big ? ' ' + R(due(o)) : ''}</button>`;
    switch (o.st) {
      case 'err':
        return `<button type="button" class="btn ${up}${sm}" data-up="${o.n}">${IC('upload')}${big ? 'Загрузить новый макет' : 'Загрузить новый'}</button>`;
      case 'wait':
        return `<button type="button" class="btn ${up}${sm}" data-up="${o.n}">${IC('upload')}${n.length > 1 ? 'Загрузить макеты' : 'Загрузить макет'}</button>`;
      case 'pay':
        return `<button type="button" class="btn btn-p${sm}" data-pay="${o.n}">${IC('card')}Оплатить${big ? ' ' + R(due(o)) : ''}</button>`;
      case 'done':
      case 'cancel':
        return `<button type="button" class="btn ${big ? 'btn-p' : 'btn-g' + sm}" data-rep="${o.n}">${IC('repeat')}${big ? 'Повторить заказ' : 'Повторить'}</button>`;
      case 'chk':
        return big ? '' : `<span class="od-w">Проверяем в&nbsp;порядке очереди</span>`;
      case 'print':
        return big ? '' : `<span class="od-w">Пришлём письмо</span>`;
      case 'move':
        return big ? '' : `<span class="od-w">Пришлём письмо</span>`;
      case 'pack':
        return big ? '' : `<span class="od-w">Собираем</span>`;
      case 'ready':
        return big
          ? ''
          : `<span class="od-w">${o.ship.k === 'cc' ? E(o.ship.t) + ' · храним до&nbsp;' + o.keep : 'В&nbsp;доставке'}</span>`;
    }
  }

  function list() {
    const me = Ord.me(),
      a = Ord.mine(me.mail).sort(
        (x, y) =>
          (topup(x) || pend(x) ? 2 : PR[x.st]) - (topup(y) || pend(y) ? 2 : PR[y.st]) ||
          new Date(y.at) - new Date(x.at),
      );
    $('ol').hidden = !a.length;
    $('olE').hidden = !!a.length;
    const li = o =>
      `<li class="od"><div class="od-h"><span><a class="od-a" href="#o-${o.n}">${o.n}</a> <small>${Ord.day(o.at)}</small></span><span class="badge ${stL(o)[0]}">${stL(o)[1]}</span></div><p>${what(o)}</p>${pend(o) ? '<p class="od-msg">Стоимость изменилась</p>' : ''}${o.unread ? `<p class="od-msg">${o.unread > 1 ? 'Новые сообщения: ' + o.unread : 'Новое сообщение по заказу'}</p>` : ''}${o.st === 'err' ? `<p class="od-r">${E(o.why)}</p>` : ''}<div class="od-f"><b>${R(Ord.sum(o).t)}</b>${act(o)}</div></li>`;
    const end = o => o.st === 'done' || o.st === 'cancel',
      on = a.filter(o => !end(o)),
      off = a.filter(end);
    $('ol').innerHTML =
      on.map(li).join('') + (off.length ? `<li class="od-sec"><h2>Завершённые</h2></li>` + off.map(li).join('') : '');
  }
  const favKeys = () => {
    try {
      return JSON.parse(localStorage.getItem('copy-fav')) || [];
    } catch (e) {
      return [];
    }
  };
  const load = u =>
    new Promise(r => {
      const s = document.createElement('script');
      s.src = u;
      s.onload = s.onerror = r;
      document.head.append(s);
    });
  async function favs() {
    const ks = favKeys(),
      m = JSON.parse(localStorage.getItem('copy-fav-s') || '{}');
    if (!window.GIFTS) await load('data/gifts.js?v=9884de8e');
    await Promise.all(
      [...new Set(ks.map(k => m[k]).filter(Boolean))].map(s => load(`data/gifts/${s}.js?v=${GIFTS.vs?.[s] || 1}`)),
    );
    if (!window.Gifts) await load('gifts.js?v=6');
    const ok = ks.filter(k => GIFTS.items[k]).reverse();
    $('favL').innerHTML = ok.map(Gifts.card).join('');
    $('favL').hidden = !ok.length;
    $('favE').hidden = !!ok.length;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('#favL [data-fav]');
    if (b)
      setTimeout(() => {
        if (b.getAttribute('aria-pressed') === 'false') {
          b.closest('.gc').remove();
          if (!$('favL').children.length) {
            $('favL').hidden = true;
            $('favE').hidden = false;
          }
        }
      });
  });
  function head() {
    const me = Ord.me();
    $('meA').textContent = me.name || 'Профиль';
    $('olMe').innerHTML =
      `<div><b>${E(me.name || 'Профиль')}</b><span>${[me.mail, me.tel].filter(Boolean).map(E).join(' · ')}</span></div>${AR}`;
    const bn = (me.cps || []).length,
      bt = `<div><b>Скидки и&nbsp;купоны</b><span>${bn ? 'Активировано купонов: ' + bn : 'Ввести купон, посмотреть скидки'}</span></div>${AR}`;
    $('olBon').innerHTML =
      `<div><b>${bn ? 'Активировано купонов: ' + bn : 'Ввести купон'}</b><span>Действующие скидки и&nbsp;условия</span></div>${AR}`;
    $('meBon').innerHTML = bt;
    const fn = favKeys().length,
      ft = `<div><b>Избранное</b><span>${fn ? 'Сувениров: ' + fn : 'Отмеченные сердцем сувениры'}</span></div>${AR}`;
    $('olFav').innerHTML =
      `<div><b>${fn ? 'Сувениров: ' + fn : 'Пока пусто'}</b><span>Отмеченные сердцем товары</span></div>${AR}`;
    $('meFav').innerHTML = ft;
    const l = cos();
    $('olCo').innerHTML = l.length
      ? l
          .map(
            c =>
              `<button type="button" class="row tb-row" data-oco="${c.id}"><div><b>${E(c.n || 'Компания без названия')}</b><span>ИНН ${E(c.inn)}</span></div>${AR}</button>`,
          )
          .join('') + `<button type="button" class="tb lnk lnk-sm lkf-add" data-oco="">Добавить компанию</button>`
      : `<button type="button" class="row tb-row" data-oco=""><div><b>Добавить компанию</b><span>Для счёта, акта и&nbsp;УПД</span></div>${AR}</button>`;
    $('olCo')
      .querySelectorAll('[data-oco]')
      .forEach(b => (b.onclick = () => coEdit(l.find(c => String(c.id) === b.dataset.oco))));
  }
  const MO = [
      'января',
      'февраля',
      'марта',
      'апреля',
      'мая',
      'июня',
      'июля',
      'августа',
      'сентября',
      'октября',
      'ноября',
      'декабря',
    ],
    now = () => {
      const d = new Date();
      return `${d.getDate()} ${MO[d.getMonth()]}, ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
    };
  const FI = sv(
      '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
    ),
    EYE = sv(
      '<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>',
    ),
    DL = sv('<path d="M12 15V3"/><path d="m7 10 5 5 5-5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>'),
    CLIP = sv(
      '<path d="m16 6-8.41 8.59a2 2 0 0 0 2.83 2.83l8.49-8.48a4 4 0 0 0-5.66-5.66l-8.49 8.49a6 6 0 0 0 8.49 8.49l8.48-8.49"/>',
    );
  function files(o, off) {
    const add = !off && ['wait', 'err', 'chk', 'pay'].includes(o.st),
      P = o.items.filter(x => x.print && (add || x.files?.length));
    $('oFh').hidden = $('oF').hidden = !P.length;
    $('oF').innerHTML = o.items
      .map((x, i) => {
        if (!P.includes(x)) return '';
        const L = x.files || [];
        return `<div class="lkf">${P.length > 1 ? `<h3 class="lkf-h">${E(x.n)}</h3>` : ''}${L.length ? `<ul class="lkf-l">${L.map(f => `<li>${FI}<div><b>${E(f.nm)}</b><span>${[f.sz, E(f.by), f.at].filter(Boolean).join(' · ')}</span></div><a class="ib ib-s" href="#" data-todo="просмотр файла" aria-label="Открыть ${E(f.nm)}">${EYE}</a><a class="ib ib-s" href="#" data-todo="скачать файл" aria-label="Скачать ${E(f.nm)}">${DL}</a></li>`).join('')}</ul>` : '<p class="lkf-e">Файлов пока нет</p>'}${!add || ['wait', 'err'].includes(x.mk) ? '' : `<button type="button" class="tb lnk lnk-sm lkf-add" data-addf="${i}">Добавить файл</button>`}</div>`;
      })
      .join('');
    $('oF')
      .querySelectorAll('[data-addf]')
      .forEach(
        b =>
          (b.onclick = () => {
            const x = o.items[+b.dataset.addf];
            Upl.open({
              n: x.n,
              w: x.w || 90,
              h: x.h || 50,
              add: 1,
              done: r => {
                (x.files = x.files || []).push({ nm: r.name, sz: '', at: now(), by: 'Вы' });
                Ord.put(o);
                again();
                toast('Файл добавили');
              },
            });
          }),
      );
  }
  function chat(o) {
    o.unread = 0;
    Ord.put(o);
    again();
    const me = Ord.me() || {},
      li = m =>
        `<li class="${m.me ? 'me' : 'we'}">${m.me ? '' : `<span class="who">${E(m.who)}</span>`}${m.f ? `<a class="lkc-a" href="#" data-todo="файл из переписки">${FI}<b>${E(m.f)}</b></a>` : ''}${m.t ? `<span class="msg">${E(m.t)}</span>` : ''}<time>${m.at}</time></li>`;
    const L = Sheet.open(
      'Вопрос по заказу',
      `<div class="lkc"><p class="up-n">№ ${o.n}</p><ul class="lkc-l" id="chL">${(o.chat || []).map(li).join('') || '<li class="lkc-e">Напишите, что поменять или уточнить. Ответим в&nbsp;рабочее время, обычно в&nbsp;течение часа</li>'}</ul>
  <form class="lkc-w" novalidate><p class="lkc-fi" id="chFn" hidden></p><textarea id="chT" class="ym-disable-keys" rows="2" placeholder="Сообщение" aria-label="Сообщение"></textarea><input type="file" id="chF" hidden><div class="lkc-b"><button type="button" class="ib" id="chA" aria-label="Прикрепить файл">${CLIP}</button><button class="btn btn-p btn-sm">Отправить</button></div></form></div>`,
    );
    const ul = L.querySelector('#chL'),
      f = L.querySelector('#chF'),
      fn = L.querySelector('#chFn'),
      t = L.querySelector('#chT'),
      end = () => ul.lastElementChild?.scrollIntoView({ block: 'end' });
    end();
    L.querySelector('#chA').onclick = () => f.click();
    f.onchange = () => {
      fn.hidden = !f.files[0];
      fn.textContent = f.files[0] ? 'Файл: ' + f.files[0].name : '';
    };
    L.querySelector('form').onsubmit = e => {
      e.preventDefault();
      const v = t.value.trim(),
        nm = f.files[0]?.name;
      if (!v && !nm) return t.focus();
      const m = { me: 1, who: me.name || 'Вы', at: now(), t: v };
      if (nm) m.f = nm;
      (o.chat = o.chat || []).push(m);
      Ord.put(o);
      if (ul.querySelector('.lkc-e')) ul.innerHTML = '';
      ul.insertAdjacentHTML('beforeend', li(m));
      t.value = '';
      f.value = '';
      fn.hidden = true;
      end();
    };
  }
  const CP = {
    VIZITKI10: ['−10% на&nbsp;визитки', 'Купон VIZITKI10 · подставим в&nbsp;корзине сами', 'до 31 декабря'],
  };
  function bon() {
    const me = Ord.me(),
      my = (me.cps || []).filter(c => CP[c]),
      L = my
        .map(c => CP[c])
        .concat([
          ['−5% при заказе на&nbsp;сайте', 'Онлайн дешевле, чем в&nbsp;копицентре', 'бессрочно'],
          ['−10% студентам', 'В копицентре по&nbsp;студенческому билету', 'бессрочно'],
          ['Бонусы до&nbsp;15%', 'Клуб привилегий: копятся с&nbsp;заказов в&nbsp;копицентре', 'бессрочно'],
        ]);
    $('cpL').innerHTML = L.map(([a, b, c]) => `<li><b>${a}</b><span>${b}</span><small>${c}</small></li>`).join('');
  }
  $('cpGo').onclick = () => {
    const me = Ord.me(),
      c = $('cpC').value.trim().toUpperCase(),
      has = (me.cps || []).includes(c),
      e =
        c === ''
          ? 'Введите купон'
          : c === 'LETO2026'
            ? 'Купон закончился 31 августа'
            : !CP[c]
              ? 'Такого купона нет. Проверьте буквы и цифры'
              : has
                ? 'Этот купон уже активирован'
                : '';
    $('cpE').textContent = e;
    $('cpE').hidden = !e;
    $('cpF').classList.toggle('bad', !!e);
    if (e) return $('cpC').focus();
    Ord.setMe({ ...me, cps: (me.cps || []).concat(c) });
    $('cpC').value = '';
    bon();
    toast('Купон активирован: ' + CP[c][0].replace('&nbsp;', ' '));
  };
  $('cpC').addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      $('cpGo').click();
    }
  });
  function order(o) {
    const s = Ord.sum(o),
      [n, t, sub] = stage(o),
      b = ST[o.st];
    $('oN').innerHTML = '№&nbsp;' + o.n.replace(/-/g, '&#8209;');
     $('oSt').innerHTML = `Оформлен ${lc(Ord.day(o.at))}`;
    $('oPrg').hidden = !n;
    $('oPrg').innerHTML = n ? prg(n, t, sub) : '';
    if (!n && sub) {
      $('oPrg').hidden = false;
      $('oPrg').innerHTML = `<p class="prg-t"><b>${t}</b>${sub}</p>`;
    }
    const a = act(o, 1);
    $('oNeed').hidden = !a;
    $('oNeed').innerHTML = a;
    const off = o.st === 'cancel';
    $('oIt').innerHTML = o.items
      .map(
        (x, i) =>
          `<li class="ci"><img src="${U(x.img)}" alt="" width="56" height="56"><div class="ci-h"><b>${E(x.n)}</b><span>${R(x.pr * (x.q || 1))}</span></div>${x.f ? '' : `<p class="ci-p">${E(x.p)}${x.q ? ' · ' + x.q + ' шт' : ''}</p>`}${x.mk === 'err' && !off ? `<p class="ci-p ci-r">${E(o.why)}</p>` : ''}<div class="ci-a">${
            x.mk === 'ok'
              ? `<span class="ci-m ok">${OK}Макет проверен</span>`
              : x.mk === 'chk'
                ? `<span class="ci-m wt">${OK}Макет у&nbsp;менеджера</span>`
                : x.mk === 'design'
                  ? `<span class="ci-m wt">Макет делает дизайнер</span>`
                  : x.mk === 'none'
                    ? ''
                    : x.mk === 'paid'
                      ? `<span class="ci-m ok">${OK}Оплачена</span>`
                      : x.mk === 'cash'
                        ? `<span class="ci-m">Оплата при&nbsp;получении</span>`
                        : off
                          ? '<span class="ci-m">Без макета</span>'
                          : `<button type="button" class="tb ci-m wt" data-up="${o.n}" data-i="${i}">${UP}${x.mk === 'err' ? 'Загрузить новый' : 'Загрузить макет'}</button>`
          }</div>${
            x.f
              ? `<ul class="up-req ci-f">${x.f
                  .concat(x.q ? [['Количество', x.q + ' шт']] : [])
                  .map(([k, v]) => `<li><span>${E(k)}:</span> <b>${E(v)}</b></li>`)
                  .join('')}</ul>`
              : ''
          }</li>`,
      )
      .join('');
    const pd = o.paid,
      dl = s.t - pd;
    $('oTot').innerHTML =
      `<dl class="tot"><div><dt>Товары</dt><dd>${R(s.g)}</dd></div>${s.d ? `<div class="gd"><dt>Скидка</dt><dd>−${R(s.d)}</dd></div>` : ''}<div><dt>${o.ship.c ? 'Доставка' : 'Получение'}</dt><dd>${o.ship.c ? R(o.ship.c) : 'бесплатно'}</dd></div><div class="sum"><dt>Итого</dt><dd>${R(s.t)}</dd></div>${pd ? `<div><dt>${off ? 'Вернули' : 'Оплачено'}</dt><dd>${R(pd)}</dd></div>` : ''}${pd && !off && dl > 0 ? `<div${topup(o) ? ' class="lkd-due"><dt>К доплате' : `><dt>${pend(o) ? 'После вашего согласия' : 'После проверки макета'}`}</dt><dd>${R(dl)}</dd></div>` : ''}${pd && !off && dl < 0 ? `<div class="gd"><dt>Переплата</dt><dd>${R(-dl)}</dd></div>` : ''}</dl>${pd && !off && dl < 0 ? `<p class="lkd-n">Вернём ${R(-dl)} тем&nbsp;же способом, которым платили, в&nbsp;течение 10&nbsp;дней</p>` : ''}${!off || pd ? `<div class="btns"><button type="button" class="btn btn-g" data-docs="${o.n}">${IC('doc')}Документы</button></div>` : ''}`;
    files(o, off);
    $('oChatN').hidden = !o.unread;
    $('oChatN').textContent = o.unread || '';
    $('oChat').onclick = () => chat(o);
    const k = o.ship.k;
    $('oShH').textContent = k === 'cc' ? 'Где забрать' : k === 'sdek' ? 'Пункт выдачи' : 'Куда привезём';
    
    const cc = k === 'cc' && (window.CC || []).find(p => p.n === o.ship.t),
      mv = k === 'cc' && CAN.includes(o.st);
    $('oSh').innerHTML =
      `<div><b>${k === 'cc' ? 'Копицентр ' + E(o.ship.t) : k === 'sdek' ? E(o.ship.t) : 'Курьер'}</b><span>${E(o.ship.a)}${cc ? ' · ' + ccHrs(cc) : ''}</span></div>${k === 'cc' ? AR : ''}`;
    {
      const w = [
        o.who && ['Заберёт', o.who.name + (o.who.tel ? ', ' + o.who.tel : '')],
        o.note && ['Комментарий', o.note],
      ].filter(Boolean);
      $('oWho').hidden = !w.length;
      $('oWho').innerHTML = w.map(([k, v]) => `<li><span>${k}:</span> <b>${E(v)}</b></li>`).join('');
    }
    $('oSh').href = mv ? '#' : cc ? 'kc.html?kc=' + (cc.url || '').split('/').filter(Boolean).pop() : '#';
    $('oSh').toggleAttribute('aria-disabled', k !== 'cc');
    $('oSh').onclick = mv
      ? e => {
          e.preventDefault();
          Pick.open('cc', cc && cc.id, p => {
            if (p.n !== o.ship.t) {
              o.ship.t = p.n;
              o.ship.a = p.a;
              Ord.put(o);
              toast('Заберёте в копицентре ' + p.n);
            }
            again();
          });
        }
      : k === 'cc'
        ? null
        : e => e.preventDefault();
    const gone = o.st === 'cancel' || o.st === 'done';
    $('oShH').hidden = gone;
    $('oSh').hidden = gone;
    $('oCan').hidden = !CAN.includes(o.st);
    $('oCan').innerHTML =
      `<button type="button" class="btn btn-g" data-can="${o.n}">${IC('cx')}Отменить заказ</button>`;
  }

  function route() {
    let h = location.hash.slice(1);
    if (h === 'demo') {
      Ord.reset();
      Ord.setMe({
        name: 'Анна',
        tel: '+7 999 123-45-67',
        mail: 'anna@mail.ru',
        cos: [
          {
            id: 1,
            n: 'ООО «Северная кофейня»',
            inn: '7704567890',
            kpp: '770401001',
            a: 'г Москва, ул Остоженка, д 12, пом 3',
          },
          { id: 2, n: 'ИП Смирнова Анна Сергеевна', inn: '770412345678', kpp: '', a: 'г Москва' },
        ],
      });
      history.replaceState(null, '', location.pathname + location.search);
      h = '';
    }
    ['vLogin', 'vNew', 'vIn', 'vOrder', 'vOrders', 'vMe', 'vBon', 'vFav'].forEach(v => ($(v).hidden = true));
    const me = Ord.me();
    if (h === 'new' && !me && nwMail) {
      $('vNew').hidden = false;
      $('nwTo').textContent = nwMail;
      $('nwPd').checked = false;
      $('nwNews').checked = false;
    } else if (!me) {
      $('vLogin').hidden = false;
      lgSet(h === 'pw' ? 'pw' : 'code', 0);
    } else if (h.startsWith('o-') && Ord.get(h.slice(2))) {
      $('vOrder').hidden = false;
      order(Ord.get(h.slice(2)));
    } else if (h === 'me') {
      $('vIn').hidden = false;
      $('vMe').hidden = false;
      $('lkTop').hidden = true;
      prof();
    } else if (h === 'bonus') {
      $('vIn').hidden = false;
      $('vBon').hidden = false;
      $('lkTop').hidden = true;
      bon();
    } else if (h === 'fav') {
      $('vIn').hidden = false;
      $('vFav').hidden = false;
      $('lkTop').hidden = true;
      favs();
    } else {
      $('vIn').hidden = false;
      $('vOrders').hidden = false;
      $('lkTop').hidden = false;
      head();
      list();
    }
    const cr =
      h.startsWith('o-') && Ord.get(h.slice(2))
        ? 'Заказ №&nbsp;' + h.slice(2)
        : me && h === 'me'
          ? 'Профиль'
          : me && h === 'bonus'
            ? 'Скидки и купоны'
            : me && h === 'fav'
              ? 'Избранное'
              : '';
    $('lkCr').innerHTML =
      '<a href="home.html">Главная</a><span>/</span>' +
      (cr
        ? '<a href="#orders">Личный кабинет</a><span>/</span><span>' + cr + '</span>'
        : '<span>Личный кабинет</span>');
    scrollTo(0, 0);
  }
  const again = () => {
    const h = location.hash.slice(1);
    h.startsWith('o-') ? order(Ord.get(h.slice(2))) : list();
  };
  let tt;
  const toast = m => {
    const t = $('toast');
    t.querySelector('span').textContent = m;
    t.classList.add('on');
    clearTimeout(tt);
    tt = setTimeout(() => t.classList.remove('on'), 3000);
  };

  document.addEventListener('click', e => {
    const g = e.target.closest('[data-up],[data-rev],[data-pay],[data-rep],[data-can]');
    if (!g) return;
    e.preventDefault();
    const d = g.dataset;
    if (d.up) {
      const o = Ord.get(d.up),
        x = d.i != null ? o.items[+d.i] : need(o)[0];
      Upl.open({
        n: x.n,
        w: x.w || 90,
        h: x.h || 50,
        done: r => {
          (x.files = x.files || []).push({ nm: r.name, sz: '', at: now(), by: 'Вы' });
          x.mk = 'chk';
          if (!need(o).length) {
            o.st = 'chk';
            delete o.why;
          }
          Ord.put(o);
          again();
          toast(
            need(o).length
              ? 'Макет загрузили. Остался ещё один'
              : 'Макет загрузили. Менеджер проверит его в порядке очереди',
          );
        },
      });
    }
    if (d.rev) {
      const o = Ord.get(d.rev),
        t = Ord.sum(o).t,
        L = Sheet.open(
          'Новая стоимость',
          `<div class="up"><dl class="tot up-tot"><div><dt>Было</dt><dd>${R(o.rev.was)}</dd></div><div class="sum"><dt>Стало</dt><dd>${R(t)}</dd></div></dl><p class="up-n2">Причина: ${E(o.rev.why)}.${o.paid ? ` Доплата ${R(due(o))}, спишем её только после вашего согласия.` : ''}</p><div class="btns"><button type="button" class="btn btn-p" data-ok>${IC('check')}Согласен</button><button type="button" class="btn btn-g" data-ask>Написать менеджеру</button></div></div>`,
        );
      L.querySelector('[data-ok]').onclick = () =>
        Sheet.shut(() => {
          o.rev.ok = 1;
          Ord.put(o);
          again();
          toast('Новая стоимость подтверждена');
        });
      L.querySelector('[data-ask]').onclick = () => Sheet.shut(() => chat(o));
    }
    if (d.pay) {
      const o = Ord.get(d.pay);
      const dp = o.paid > 0,
        L = Sheet.open(
          dp ? 'Доплата по заказу' : 'Оплата заказа',
          `<div class="up"><dl class="tot up-tot"><div><dt>Заказ</dt><dd>№ ${o.n}</dd></div><div><dt>Состав</dt><dd>${what(o)}</dd></div><div class="sum"><dt>${dp ? 'К доплате' : 'К оплате'}</dt><dd>${R(due(o))}</dd></div></dl><div class="btns"><button type="button" class="btn btn-p" data-go>${IC('phone')}Оплатить через СБП</button><button type="button" class="btn btn-g" data-go>${IC('card')}Картой</button><a class="btn btn-g" href="mailto:zakaz@copy.ru?subject=${encodeURIComponent('Счёт на заказ ' + o.n)}&body=${encodeURIComponent('ИНН компании: ')}">${IC('doc')}Счёт на компанию</a></div></div>`,
        );
      L.querySelectorAll('[data-go]').forEach(
        b =>
          (b.onclick = () =>
            Sheet.shut(() => {
              o.paid += due(o);
              if (!dp) {
                o.st = o.items.some(x => x.print) ? 'print' : 'pack';
              }
              Ord.put(o);
              again();
              toast(dp ? 'Доплатили. Чек на почте' : 'Оплачено. Чек на почте');
            })),
      );
    }
    if (d.rep) {
      const o = Ord.get(d.rep);
      o.items.forEach(x => {
        const y = { ...x };
        delete y.old;
        if (y.print) {
          const ok = x.mk === 'ok' || x.mk === 'chk';
          y.mk = ok ? 'ok' : 'wait';
          if (ok) y.src = 'макет из заказа ' + o.n;
          y.edit = y.edit || 'catalog.html';
        } else delete y.mk;
        const c = Cart.get() || [];
        if (!c.some(z => z.n === y.n && z.p === y.p && z.src === y.src)) Cart.add(y);
      });
      location.href = 'cart.html?rep=' + encodeURIComponent(o.n);
    }
    if (d.can) {
      const o = Ord.get(d.can);
      const L = Sheet.open(
        'Отменить заказ?',
        `<div class="up"><p class="up-n">№ ${o.n} · ${what(o)}</p><p class="up-n2">${o.paid ? `Оплаченные ${R(o.paid)} вернём тем же способом, которым платили, в&nbsp;течение 10&nbsp;дней.` : 'Деньги не&nbsp;списывались.'}</p><div class="btns"><button type="button" class="btn btn-p" data-no>${IC('back')}Не&nbsp;отменять</button><button type="button" class="btn btn-g" data-yes>${IC('cx')}Отменить заказ</button></div></div>`,
      );
      L.querySelector('[data-no]').onclick = () => Sheet.shut();
      L.querySelector('[data-yes]').onclick = () =>
        Sheet.shut(() => {
          o.st = 'cancel';
          delete o.why;
          Ord.put(o);
          again();
          toast('Заказ отменён');
        });
    }
  });

  const okMail = v => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim());
  const lgTel = v => {
    if (/[^\d\s()+-]/.test(v)) return '';
    let d = v.replace(/\D/g, '');
    if (d.length === 10) d = '7' + d;
    return okTel(d) ? `+7 ${d.slice(1, 4)} ${d.slice(4, 7)}-${d.slice(7, 9)}-${d.slice(9)}` : '';
  };
  const TGI = `<svg class="bi so-tg" viewBox="0 0 24 24" aria-hidden="true"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>`,
    CH = { mail: 'Код из письма', tg: 'Код из Telegram', max: 'Код из MAX' };
  let lgCh = 'mail';
  const lgId = () => lgTel($('lgM').value) || $('lgM').value.trim().toLowerCase();
  const lgBtn = () => {
    if (lgStep || lgMode === 'pw') {
      $('lgMx').hidden = true;
      return;
    }
    const t = !!lgTel($('lgM').value);
    $('lgMx').hidden = !t;
    $('lgGo').innerHTML = t ? TGI + '<span>Код в&nbsp;Telegram</span>' : IC('mail') + '<span>Получить код</span>';
  };
  const mark = (i, ok) => {
    const f = $(i).closest('.ff');
    f.classList.toggle('bad', !ok);
    f.querySelector('.err').hidden = ok;
    return ok;
  };
  const enter = m => {
    Ord.setMe(m);
    const back = new URLSearchParams(location.search).get('back');
    if (back) {
      let u;
      try {
        u = new URL(back, location.href);
      } catch (e) {}
      if (u && u.origin === location.origin && /^https?:$/.test(u.protocol)) return (location.href = u.href);
    }
     location.hash =
      'orders';
    route();
  };
  const who = m => {
    const old = Ord.me(),
      t = !!lgTel(m);
    return old && (old.mail === m || old.tel === m)
      ? old
      : m === 'anna@mail.ru' || m === '+7 999 123-45-67'
        ? { name: 'Анна', tel: '+7 999 123-45-67', mail: 'anna@mail.ru' }
        : { name: '', tel: t ? m : '', mail: t ? '' : m };
  };
  document.querySelectorAll('.pw-t').forEach(
    t =>
      (t.onclick = () => {
        const i = t.previousElementSibling,
          sh = i.type === 'password';
        i.type = sh ? 'text' : 'password';
        t.setAttribute('aria-label', sh ? 'Скрыть пароль' : 'Показать пароль');
        t.classList.toggle('on', sh);
      }),
  );
  const known = m =>
    m === 'anna@mail.ru' || m === '+7 999 123-45-67' || Ord.mine(m).length > 0 || (Ord.me() || {}).mail === m;
  let lgMode = 'code',
    lgStep = 0,
    lgTm,
    nwMail = '',
    lgTry = 3,
    lgDead = false;
  function lgDie(h, t) {
    lgDead = true;
    clearInterval(lgTm);
    $('lgC').value = '';
    $('lgCf').hidden = true;
    $('lgXh').textContent = h;
    $('lgXt').textContent = t;
    $('lgX').hidden = false;
    $('lgGo').innerHTML = IC('mail') + '<span>Отправить новый код</span>';
  }
  function lgResend() {
    lgDead = false;
    lgTry = 3;
    $('lgX').hidden = true;
    $('lgCf').hidden = false;
    mark('lgC', true);
    $('lgGo').innerHTML = IC('login') + '<span>Войти</span>';
    lgTick(60);
    $('lgC').focus();
    toast('Отправили новый код');
  }
  function lgTypo() {
    const fix = MailFix($('lgM').value),
      f = !!fix;
    $('lgTy').hidden = !f || lgStep === 1;
    if (f) {
      $('lgTy').innerHTML =
        `Может, <button type="button" class="tb lnk lnk-sm" id="lgFix">${fix.replace(/[<&]/g, '')}</button>?`;
    }
  }
  function lgTick(left) {
    clearInterval(lgTm);
    const paint = () => {
      $('lgT').innerHTML =
        left > 0
          ? `Новый код через ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`
          : '<button type="button" class="tb lnk lnk-sm" id="lgRe">Отправить код ещё раз</button>';
    };
    paint();
    lgTm = setInterval(() => {
      left--;
      paint();
      if (left <= 0) clearInterval(lgTm);
    }, 1000);
  }
  function lgSet(mode, step) {
    lgMode = mode;
    lgStep = step;
    clearInterval(lgTm);
    $('lgE').hidden = true;
    $('lgPf').hidden = mode !== 'pw';
    $('lgCf').hidden = !(mode === 'code' && step === 1);
    $('lgMf').hidden = step === 1;
    $('lgBk').hidden = $('lgS').hidden = step !== 1;
    $('lgX').hidden = true;
    lgDead = false;
    if (step === 1) lgTry = 3;
    $('lgH').textContent = step === 1 ? CH[lgCh] : 'Вход или регистрация';
    $('lgCl').textContent = CH[lgCh];
    document.querySelector('#vLogin .lg-so').hidden = step === 1;
    if (step === 1) $('lgS').innerHTML = `Отправили на&nbsp;<b>${lgId().replace(/[<&]/g, '')}</b>`;
    $('lgPw').hidden = mode !== 'code' || step === 1;
    $('lgCd').hidden = mode !== 'pw';
    $('lgGo').innerHTML =
      mode === 'pw' || step === 1 ? IC('login') + '<span>Войти</span>' : IC('mail') + '<span>Получить код</span>';
    ['lgP', 'lgC'].forEach(i => {
      const f = $(i).closest('.ff');
      f.classList.remove('bad');
      f.querySelector('.err').hidden = true;
    });
    $('lgC').value = '';
    lgTypo();
    lgBtn();
  }
  $('lgM').addEventListener('blur', () => {
    const t = lgTel($('lgM').value);
    if (t) $('lgM').value = t;
    lgTypo();
  });
  $('lgM').addEventListener('input', () => {
    $('lgTy').hidden = true;
    lgBtn();
  });
  $('lgMx').onclick = () => {
    lgCh = 'max';
    lgSend();
  };
  const lgSend = () => {
    lgSet('code', 1);
    lgTick(60);
    $('lgC').focus();
  };
  $('lgF').addEventListener('click', e => {
    const t = e.target.closest('button') || e.target;
    if (!t.dataset) return;
    if (t.dataset.mode) {
      lgSet(t.dataset.mode, 0);
      (t.dataset.mode === 'pw' && (okMail($('lgM').value) || lgTel($('lgM').value)) ? $('lgP') : $('lgM')).focus();
    }
    if (t.id === 'lgFix') {
      $('lgM').value = t.textContent;
      $('lgTy').hidden = true;
      mark('lgM', true);
    }
    if (t.id === 'lgRe') lgResend();
  });
  $('lgC').addEventListener('input', () => {
    const v = $('lgC').value.replace(/\D/g, '').slice(0, 6);
    $('lgC').value = v;
    if (v.length === 6) $('lgF').requestSubmit();
  });
  $('lgBk').onclick = () => {
    lgSet('code', 0);
    $('lgM').focus();
  };
  $('lgF').addEventListener('submit', e => {
    e.preventDefault();
    const m = lgId();
    $('lgE').hidden = true;
    if (!mark('lgM', okMail(m) || !!lgTel(m))) return $('lgM').focus();
    if (lgMode === 'pw') {
      const p = $('lgP').value;
      if (!mark('lgP', p.length > 0)) return $('lgP').focus();
      if (p.length < 6 || !known(m)) {
        $('lgE').hidden = false;
        return $('lgP').focus();
      }
      return enter({ ...who(m), pw: 1 });
    }
    if (!lgStep) {
      lgCh = lgTel(m) ? 'tg' : 'mail';
      return lgSend();
    }
    if (lgDead) return lgResend();
    const c = $('lgC').value.trim(),
      ce = $('lgCf').querySelector('.err');
    ce.textContent = 'Введите 6 цифр кода';
    $('lgX').hidden = true;
    if (!mark('lgC', /^\d{6}$/.test(c))) return $('lgC').focus();
    if (c === '999999') return lgDie('Код устарел', 'Он живёт 10 минут. Отправим новый туда же');
    if (c === '000000') {
      lgTry--;
      $('lgC').value = '';
      if (lgTry > 0) {
        mark('lgC', false);
        ce.textContent = `Неверный код. Осталось ${lgTry} ${lgTry === 1 ? 'попытка' : 'попытки'}`;
        return $('lgC').focus();
      }
      return lgDie('Попытки закончились', 'Отправим новый код туда же');
    }
    clearInterval(lgTm);
    if (known(m)) return enter(who(m));
    nwMail = m;
    location.hash = 'new';
  });
  $('nwF').addEventListener('submit', e => {
    e.preventDefault();
    const f = $('nwPd').closest('.ff'),
      ok = $('nwPd').checked;
    f.classList.toggle('bad', !ok);
    f.querySelector('.err').hidden = ok;
    if (!ok) return $('nwPd').focus();
    enter({ ...who(nwMail), news: $('nwNews').checked });
  });
  document.querySelectorAll('[data-so]').forEach(
    b =>
      (b.onclick = () => {
        enter(who('anna@mail.ru'));
        toast('Вошли через ' + b.dataset.so);
      }),
  );
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-docs]');
    if (!a) return;
    e.preventDefault();
    const o = Ord.all().find(x => String(x.n) === a.dataset.docs);
    if (!o) return;
    const got = ['ready', 'done'].includes(o.st),
      D = [
        ['Счёт на оплату', 1, ''],
        ['Кассовый чек', o.paid > 0, 'после оплаты'],
        ['Акт и УПД', got, 'после выдачи заказа'],
      ];
    Sheet.open(
      'Документы по заказу',
      `<div class="up"><p class="up-n">№ ${o.n}</p><dl class="tot lkd-docs">${D.map(([n, ok, w]) => `<div><dt>${n}</dt><dd>${ok ? `<a class="lnk" href="#" data-todo="${n} (PDF)">Скачать PDF</a>` : `<span>${w}</span>`}</dd></div>`).join('')}</dl><p class="up-n2">Счёт и&nbsp;УПД выставим на&nbsp;компанию из&nbsp;профиля. Другую компанию добавьте в&nbsp;<a class="lnk" href="#me">Профиле</a>.</p></div>`,
    );
  });
  $('mPw').onclick = () => {
    const has = !!(Ord.me() || {}).pw,
      L = Sheet.open(
        has ? 'Сменить пароль' : 'Задать пароль',
        `<form class="fs" novalidate>${has ? '<div class="ff"><label for="pw1">Текущий пароль</label><input id="pw1" type="password" autocomplete="current-password"><p class="err" hidden>Введите текущий пароль</p></div>' : ''}<div class="ff"><label for="pw2">${has ? 'Новый пароль' : 'Пароль'}</label><input id="pw2" type="password" autocomplete="new-password"><p class="err" hidden>Не короче 6 знаков</p><p class="hint">Пароль не&nbsp;обязателен: войти можно и&nbsp;по&nbsp;коду из&nbsp;письма</p></div><div class="btns"><button class="btn btn-p">${IC('check')}Сохранить</button></div>${has ? '<a class="lnk lnk-sm" href="#">Не помню текущий</a>' : ''}</form>`,
      );
    const a = L.querySelector('a.lnk');
    if (a)
      a.onclick = e => {
        e.preventDefault();
        Sheet.shut(() => toast('Отправили ссылку для нового пароля на почту'));
      };
    L.querySelector('form').onsubmit = e => {
      e.preventDefault();
      const a = has ? mark('pw1', $('pw1').value.length > 0) : true,
        b = mark('pw2', $('pw2').value.length >= 6);
      if (a && b)
        Sheet.shut(() => {
          Ord.setMe({ ...Ord.me(), pw: 1 });
          $('mPw').querySelector('span').textContent = 'Сменить пароль';
          toast(has ? 'Пароль изменён' : 'Пароль задан');
        });
    };
  };

  function prof() {
    const me = Ord.me();
    $('mName').value = me.name || '';
    $('mTel').value = me.tel || '';
    $('mMail').value = me.mail;
    $('mNews').checked = !!me.news;
    $('mPw').querySelector('span').textContent = me.pw ? 'Сменить пароль' : 'Задать пароль';
    coList();
    ['mTel', 'mMail'].forEach(i => {
      $(i).closest('.ff').classList.remove('bad');
      $(i).closest('.ff').querySelector('.err').hidden = true;
    });
  }
  const cos = () => {
    const me = Ord.me() || {};
    return me.cos || (me.inn ? [{ id: 1, n: '', inn: me.inn, kpp: '', a: '' }] : []);
  };
  function coList() {
    head();
    const l = cos();
    $('coL').innerHTML = l
      .map(
        c =>
          `<button type="button" class="row tb-row" data-co="${c.id}"><div><b>${E(c.n || 'Компания без названия')}</b><span>ИНН ${E(c.inn)}${c.kpp ? ' · КПП ' + E(c.kpp) : ''}</span></div>${AR}</button>`,
      )
      .join('');
    $('coL')
      .querySelectorAll('[data-co]')
      .forEach(b => (b.onclick = () => coEdit(l.find(c => String(c.id) === b.dataset.co))));
  }
  function coEdit(c) {
    const nw = !c;
    c = c || {};
    const L = Sheet.open(
      nw ? 'Новая компания' : 'Реквизиты',
      `<form class="fs" novalidate>${nw ? `<div class="ff"><label for="coQ">ИНН или название</label><input id="coQ" class="ym-disable-keys" data-suggest="party" type="text" autocomplete="off" placeholder="Например, 7707283363"><p class="err" hidden>Выберите компанию из&nbsp;списка или введите реквизиты вручную</p><p class="hint">Найдём реквизиты по&nbsp;ИНН или названию</p></div><button type="button" class="tb lnk lnk-sm" id="coMan">Ввести вручную</button>` : ''}
  <div class="fs" id="coFs"${nw ? ' hidden' : ''}><div class="ff"><label for="coN">Название</label><input id="coN" class="ym-disable-keys" type="text" value="${E(c.n || '')}"><p class="err" hidden>Введите название, например ООО «Ромашка»</p></div>
  <div class="ff"><label for="coI">ИНН</label><input id="coI" class="ym-disable-keys" type="text" inputmode="numeric" maxlength="12" data-mask="digits" value="${E(c.inn || '')}"><p class="err" hidden>Нужно 10 цифр для компании или 12 для ИП</p></div>
  <div class="ff"><label for="coK">КПП</label><input id="coK" class="ym-disable-keys" type="text" inputmode="numeric" maxlength="9" data-mask="digits" value="${E(c.kpp || '')}"><p class="err" hidden>КПП — 9 цифр</p><p class="hint">У ИП нет, оставьте пустым</p></div>
  <div class="ff"><label for="coA">Юридический адрес</label><input id="coA" class="ym-disable-keys" type="text" value="${E(c.a || '')}"><p class="err" hidden>Введите адрес</p></div></div>
  <div class="btns"><button class="btn btn-p">${IC('check')}Сохранить</button>${nw ? '' : `<button type="button" class="btn btn-g" id="coDel">${IC('trash')}Удалить компанию</button>`}</div></form>`,
    );
    Suggest.init();
    const show = () => {
      $('coFs').hidden = false;
      const m = $('coMan');
      if (m) m.hidden = true;
    };
    if (nw) {
      $('coMan').onclick = () => {
        show();
        $('coN').focus();
      };
      $('coQ').addEventListener('change', () => {
        const d = JSON.parse($('coQ').dataset.party || 'null');
        if (!d) return;
        $('coN').value = d.n || '';
        $('coI').value = d.inn || '';
        $('coK').value = d.kpp || '';
        $('coA').value = d.a || '';
        $('coQ').closest('.ff').hidden = true;
        show();
      });
    }
    if (!nw)
      $('coDel').onclick = () =>
        Sheet.shut(() => {
          Ord.setMe({ ...Ord.me(), cos: cos().filter(x => x.id !== c.id) });
          coList();
          toast('Компания удалена');
        });
    L.querySelector('form').onsubmit = e => {
      e.preventDefault();
      if ($('coFs').hidden) return mark('coQ', false) || $('coQ').focus();
      const inn = $('coI').value.replace(/\D/g, ''),
        kpp = $('coK').value.replace(/\D/g, ''),
        ok = [
          mark('coN', !!$('coN').value.trim()),
          mark('coI', inn.length === 10 || inn.length === 12),
          mark('coK', !kpp || kpp.length === 9),
          mark('coA', !!$('coA').value.trim()),
        ],
        i = ok.indexOf(false);
      if (i >= 0) return $(['coN', 'coI', 'coK', 'coA'][i]).focus();
      const x = { id: c.id || Date.now(), n: $('coN').value.trim(), inn, kpp, a: $('coA').value.trim() },
        l = cos();
      Ord.setMe({ ...Ord.me(), inn: '', cos: nw ? l.concat(x) : l.map(y => (y.id === c.id ? x : y)) });
      Sheet.shut(() => {
        coList();
        toast(nw ? 'Компания добавлена' : 'Сохранено');
      });
    };
  }
  $('coAdd').onclick = () => coEdit();
  const meApply = m => {
    const me = Ord.me();
    if (m !== me.mail) {
      const a = Ord.all();
      a.forEach(o => {
        if (o.mail === me.mail) o.mail = m;
      });
      Ord.set(a);
    }
    Ord.setMe({ ...me, name: $('mName').value.trim(), tel: $('mTel').value, mail: m, news: $('mNews').checked });
    prof();
    head();
    toast(m !== me.mail ? 'Почта изменена' : $('mTel').value !== (me.tel || '') ? 'Телефон изменён' : 'Сохранено');
  };
  $('meF').addEventListener('submit', e => {
    e.preventDefault();
    const me = Ord.me(),
      t = $('mTel').value,
      m = $('mMail').value.trim().toLowerCase();
    const ok = [
        mark('mTel', t.replace(/\D/g, '').length < 2 || okTel(t)),
        mark('mMail', okMail(m) || (!m && !me.mail)),
      ],
      i = ok.indexOf(false);
    if (i >= 0) return $(['mTel', 'mMail'][i]).focus();
    const dg = s => (s || '').replace(/\D/g, '');
    const tel = () =>
      dg(t).length > 1 && dg(t) !== dg(me.tel)
        ? Code.open({
            tel: t,
            title: 'Подтвердите телефон',
            note: 'Пока не\u00a0подтвердите, входите по\u00a0старому.',
            done: () => meApply(m),
          })
        : meApply(m);
    if (m === me.mail) return tel();
    Code.open({
      mail: m,
      title: 'Подтвердите почту',
      note: 'Пока не\u00a0подтвердите, входите по\u00a0старой.',
      done: tel,
    });
  });
  $('meOut').onclick = () => {
    Ord.setMe(null);
    location.hash = 'login';
    route();
  };
  $('meAll').onclick = () => {
    const L = Sheet.open(
      'Выйти на всех устройствах?',
      `<div class="up"><p class="up-n2">На&nbsp;телефоне, компьютере и&nbsp;везде, где входили. Снова войти можно по&nbsp;коду из&nbsp;письма.</p><div class="btns"><button type="button" class="btn btn-p" data-y>${IC('logout')}Выйти везде</button><button type="button" class="btn btn-g" data-n>${IC('x')}Отмена</button></div></div>`,
    );
    L.querySelector('[data-n]').onclick = () => Sheet.shut();
    L.querySelector('[data-y]').onclick = () =>
      Sheet.shut(() => {
        Ord.setMe(null);
        location.hash = 'login';
        route();
        toast('Вышли на всех устройствах');
      });
  };
  $('meDel').onclick = () => {
    const me = Ord.me(),
      act = Ord.mine(me.mail).filter(o => !['done', 'cancel'].includes(o.st)).length;
    const L = Sheet.open(
      'Удалить кабинет?',
      `<div class="up"><p class="up-n2">${act ? `Заказы в работе (${act}) доделаем и&nbsp;выдадим. ` : ''}Профиль и&nbsp;историю заказов удалим за&nbsp;30 дней. Чеки и&nbsp;счета храним, как велит закон.</p><div class="btns"><button type="button" class="btn btn-p" data-n>${IC('back')}Не&nbsp;удалять</button><button type="button" class="btn btn-g" data-y>${IC('trash')}Удалить кабинет</button></div></div>`,
    );
    L.querySelector('[data-n]').onclick = () => Sheet.shut();
    L.querySelector('[data-y]').onclick = () =>
      Sheet.shut(() => {
        const a = Ord.all().filter(o => o.mail !== me.mail || !['done', 'cancel'].includes(o.st));
        Ord.set(a);
        Ord.setMe(null);
        location.hash = 'login';
        route();
        toast('Кабинет удалим за 30 дней');
      });
  };
  $('oSh').addEventListener('click', e => {
    if ($('oSh').hasAttribute('aria-disabled')) e.preventDefault();
  });
  addEventListener('hashchange', route);
  route();
}
