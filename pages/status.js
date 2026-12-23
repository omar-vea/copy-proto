{
  const $ = i => document.getElementById(i),
    E = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const IC = {
    pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    truck:
      '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  };
  const CHK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  const MS = `<div class="sz-ms"><a href="#" data-todo="бот Telegram"><img src="icons/telegram.svg" alt="" width="20" height="20">Telegram</a><a href="#" data-todo="WhatsApp" aria-label="WhatsApp, продукт Meta" data-tip="WhatsApp принадлежит компании Meta, признанной в России экстремистской организацией; её деятельность в России запрещена."><img src="icons/whatsapp.svg" alt="" width="20" height="20">WhatsApp<span aria-hidden="true">*</span></a><a href="#" data-todo="чат MAX"><img src="icons/max-flat.svg?v=2" alt="" width="20" height="20">MAX</a></div>`;
  let P = CC.find(p => /semenovskaya/.test(p.url)) || CC[0],
    kcUrl = 'copycenter/' + P.url.split('/').filter(Boolean).pop() + '/';
  const kcOf = p => 'copycenter/' + p.url.split('/').filter(Boolean).pop() + '/';
  IC.alert = '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>';
  IC.copy =
    '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>';
  const sv = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`,
    rub = n => n.toLocaleString('ru-RU').replace(/\s/g, ' ') + ' ₽';
  const FL = {
    pick: ['Принят', 'Оплачен', 'Печатаем', 'Готов к выдаче', 'Выдан'],
    cour: ['Принят', 'Оплачен', 'Печатаем', 'Передан курьеру', 'Доставлен'],
    cdek: ['Принят', 'Оплачен', 'Печатаем', 'Отправлен СДЭК', 'Получен'],
  };
  const DT = ['28 ноября, 10:14', '28 ноября, 11:02', '29 ноября, 09:30', '30 ноября, 12:40', '30 ноября, 17:05'];
  let ITEMS = [
      ['Визитки', '200 шт', 2160],
      ['Листовки А5', '500 шт', 4320],
    ],
    SUM = ITEMS.reduce((a, x) => a + x[2], 0);

  Object.assign(IC, {
    s0: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
    s1: '<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>',
    s2: '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    box: '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 8.7 5 8.7-5"/>',
    s4: '<path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/>',
  });
  const SI = (f, i) => (i === 3 ? (f === 'pick' ? 'box' : 'truck') : 's' + i);
  const D = {
    w: {
      t: 'Ждём макет',
      b: 'b-warn',
      f: 'pick',
      at: 0,
      x: 'wait',
      sl: 'Макет',
      ss: 'Ждём макет',
      p: 'Загрузите макет в&nbsp;личном кабинете или по&nbsp;ссылке из&nbsp;письма. Если не&nbsp;загрузить за&nbsp;7&nbsp;дней после оформления, заказ отменится.',
      go: '<a class="btn btn-p" href="lk.html#login">Загрузить макет</a>',
    },
    c: {
      t: 'Проверяем макет',
      b: 'b-soft',
      f: 'pick',
      at: 0,
      x: 'now',
      sl: 'Проверка макета',
      ss: 'В&nbsp;порядке очереди',
      p: 'Менеджер проверит макет в&nbsp;рабочее время в&nbsp;порядке очереди. Если всё в&nbsp;порядке, пришлём ссылку на&nbsp;оплату, если нет — напишем, что поправить.',
    },
    k: {
      t: 'Собираем',
      b: 'b-soft',
      paid: 1,
      f: 'pick',
      at: 2,
      p: 'Собираем заказ. Напишем на&nbsp;почту, когда можно будет забрать.',
    },
    1: {
      t: 'Ждёт оплаты',
      b: 'b-warn',
      f: 'pick',
      at: 1,
      x: 'wait',
      p: 'Менеджер проверил макет. Оплатите, и&nbsp;сразу начнём печатать. Если не&nbsp;оплатить за&nbsp;7&nbsp;дней после оформления, заказ отменится.',
      go: `<a class="btn btn-p" href="#" data-todo="оплата">Оплатить ${rub(SUM)}</a>`,
    },
    2: {
      t: 'Ошибка в макете',
      b: 'b-no',
      f: 'pick',
      at: 0,
      x: 'bad',
      p: 'Текст стоит ближе 3&nbsp;мм к&nbsp;краю, при резке его срежет. Загрузите исправленный макет или попросите менеджера поправить.',
      go: '<a class="btn btn-p" href="#" data-todo="загрузка макета">Загрузить новый макет</a><a class="btn btn-g" href="technical-requirements/">Требования к&nbsp;макетам</a>',
    },
    3: {
      t: 'Печатаем',
      b: 'b-soft',
      paid: 1,
      f: 'pick',
      at: 2,
      p: 'Напишем на&nbsp;почту, когда заказ можно будет забрать.',
    },
    v: {
      t: 'Везём в копицентр',
      b: 'b-soft',
      paid: 1,
      f: 'pick',
      at: 2,
      p: 'Заказ напечатан и&nbsp;едет в&nbsp;копицентр. Напишем на&nbsp;почту, когда его можно будет забрать.',
    },
    4: {
      t: 'Готов к выдаче',
      b: 'b-ok',
      paid: 1,
      f: 'pick',
      at: 3,
      p: 'Можно забирать. Назовите номер заказа на&nbsp;кассе. Храним 3&nbsp;месяца, до&nbsp;1&nbsp;марта.',
    },
    5: {
      t: 'У курьера',
      b: 'b-ok',
      paid: 1,
      f: 'cour',
      at: 3,
      p: 'Курьер привезёт сегодня с&nbsp;14:00 до&nbsp;18:00 и&nbsp;позвонит за&nbsp;час.',
    },
    6: { t: 'В пути', b: 'b-ok', paid: 1, f: 'cdek', at: 3, p: 'Посылка едет в&nbsp;пункт СДЭК.', trk: '1543297618' },
    7: {
      t: 'Выдан',
      b: 'b-mute',
      paid: 1,
      f: 'pick',
      at: 5,
      p: 'Заказ получен 30&nbsp;ноября.',
      go: '<a class="btn btn-g" href="#" data-todo="повтор заказа">Повторить заказ</a>',
    },
    8: {
      t: 'Отменён',
      b: 'b-no',
      f: 'pick',
      at: -1,
      p: 'Заказ отменился сам 29&nbsp;ноября: его не&nbsp;оплатили за&nbsp;7&nbsp;дней. Если заказ ещё нужен, напишите, и&nbsp;мы его восстановим.',
    },
    9: {
      t: 'Отменён',
      b: 'b-no',
      f: 'pick',
      at: -1,
      p: 'Вы отменили заказ 29&nbsp;ноября. Если передумали, напишите, и&nbsp;мы его восстановим.',
    },
  };
  const mine = n => {
    try {
      const k = n.replace(/\D/g, '').slice(0, 6);
      return JSON.parse(localStorage.getItem('copy-orders') || '[]').find(
        o => o.n.replace(/\D/g, '').slice(0, 6) === k,
      );
    } catch (e) {
      return null;
    }
  };
  const fromOrd = o => {
    const map = {
        wait: 'w',
        chk: 'c',
        err: 2,
        pay: 1,
        print: 3,
        move: 'v',
        pack: 'k',
        ready: o.ship.k === 'cour' ? 5 : o.ship.k === 'sdek' ? 6 : 4,
        done: 7,
        cancel: 9,
      },
      b = D[map[o.st]];
    if (!b) return null;
    ITEMS = o.items.map(x => [x.n, (x.q || per(x)) + ' шт', x.pr * (x.q || 1)]);
    SUM = ITEMS.reduce((a, x) => a + x[2], 0) + (o.ship.c || 0) - (o.promo || 0);
    const c = o.ship.k === 'cc' && CC.find(p => p.n === o.ship.t);
    if (c) {
      P = c;
      kcUrl = kcOf(c);
    }
    return {
      ...b,
      trk: o.trk || b.trk,
      f: o.ship.k === 'cc' ? 'pick' : o.ship.k === 'cour' ? 'cour' : 'cdek',
      paid: o.paid > 0 || b.paid,
      lbl: o.st === 'cancel' ? 'Сумма заказа' : '',
      p:
        o.st === 'err' && o.why
          ? E(o.why)
          : o.st === 'ready' && o.keep
            ? `Можно забирать. Назовите номер заказа на&nbsp;кассе. Храним до&nbsp;${E(o.keep)}.`
            : o.st === 'done'
              ? 'Заказ получен.'
              : o.st === 'cancel'
                ? o.paid
                  ? `Заказ отменён. Возвращаем ${rub(o.paid)} тем&nbsp;же способом, которым платили, в&nbsp;течение 10&nbsp;дней.`
                  : 'Заказ отменён, оплаты не&nbsp;было. Если заказ ещё нужен, напишите, и&nbsp;мы его восстановим.'
                : b.p,
      addr: o.ship.k === 'cc' ? '' : o.ship.a,
    };
  };
  const per = x => +((x.p || '').match(/(\d+) шт/) || [0, 1])[1];
  const show = (n, d, quiet) => {
    const r = $('szR');
    r.hidden = false;
    const st = FL[d.f];
    const week = h => {
      const DN = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'],
        fm = x => Math.floor(x) + ':' + String(Math.round((x % 1) * 60)).padStart(2, '0'),
        v = x => (!x ? 'выходной' : x[1] - x[0] >= 24 ? 'круглосуточно' : fm(x[0]) + '–' + fm(x[1])),
        g = [];
      h.forEach((x, i) => {
        const t = v(x);
        g.length && g.at(-1).t === t ? (g.at(-1).b = i) : g.push({ a: i, b: i, t });
      });
      return g.length === 1
        ? g[0].t === 'круглосуточно'
          ? g[0].t
          : 'ежедневно ' + g[0].t
        : g.map(r => (r.a === r.b ? DN[r.a] : DN[r.a] + '–' + DN[r.b]) + ' ' + r.t).join(', ');
    };
    const steps =
      d.at < 0
        ? ''
        : `<ol class="sz-s">${st
            .map((x, i) => {
              const ok = i < d.at,
                now = i === d.at,
                c = now && d.x ? d.x : ok ? 'ok' : now ? 'now' : '';
              return `<li class="${c}"><i>${ok ? CHK : c === 'bad' ? '!' : sv(SI(d.f, i))}</i>${now && d.sl ? d.sl : c === 'wait' ? 'Оплата' : c === 'bad' ? 'Проверка макета' : E(x)}${now ? `<small>${now && d.ss ? d.ss : c === 'wait' ? 'Ждём оплату' : c === 'bad' ? 'Нужен новый макет' : DT[i]}</small>` : ''}${now ? '<span class="vh"> — сейчас</span>' : ''}</li>`;
            })
            .join('')}</ol>`;
    const where =
      d.at < 0 || d.at >= 5
        ? ''
        : d.f === 'pick'
          ? `<ul class="get"><li>${sv('pin')}<small class="sz-lb">Где забрать</small><b><a class="lnk lnk-b" href="${kcUrl}">Копицентр <span class="lnk-e">${E(P.n)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></span></a></b><span>${E(P.a)}, <span class="nw">${week(P.h)}</span></span></li></ul>`
          : d.f === 'cour'
            ? `<ul class="get"><li>${sv('truck')}<small class="sz-lb">Куда привезёт курьер</small><b>${E(d.addr || 'ул. Бауманская, 7, кв. 12')}</b></li></ul>`
            : `<ul class="get"><li>${sv('truck')}<small class="sz-lb">Посылка СДЭК</small><b><button type="button" class="sz-tr" data-copy="${d.trk}" data-t="Трек-номер скопирован" aria-label="Скопировать трек-номер ${d.trk}"><span>Трек ${d.trk}</span>${sv('copy')}</button></b><span>Пункт выдачи: ${E(d.addr || 'ул. Ленина, 15, Тула')}</span></li></ul>`;
    r.innerHTML = `<div class="sz-h"><h2>Заказ №&nbsp;${E(n)}</h2><span class="badge ${d.b}">${E(d.t)}</span></div>
  <p class="sz-p">${d.p}</p>${d.go || d.trk ? `<div class="sz-go">${d.go || `<a class="btn btn-g" href="https://www.cdek.ru/ru/tracking/?order_id=${encodeURIComponent(d.trk)}" target="_blank" rel="noopener">Отследить посылку</a>`}</div>` : ''}
  ${steps}${where}<div class="sz-ckw"><div class="sz-ck"><p class="sz-ck-h">Состав заказа</p><ul>${ITEMS.map(([t, q, c]) => `<li><span>${t}<small>${q}</small></span><b>${rub(c)}</b></li>`).join('')}</ul><p class="sz-ck-t"><span>${d.lbl || (d.paid ? 'Итого' : 'К оплате')}</span><b>${rub(SUM)}</b></p>${d.paid ? '<span class="sz-st" aria-hidden="true">Оплачено</span>' : ''}</div></div>
  ${MS}`;
    r.querySelectorAll('[data-copy]').forEach(
      b =>
        (b.onclick = () => {
          navigator.clipboard?.writeText(b.dataset.copy);
          toast(b.dataset.t || 'Скопировано');
        }),
    );
    r.querySelector('h2').tabIndex = -1;
    if (quiet) return;
    r.querySelector('h2').focus({ preventScroll: true });
    const hb = document.querySelector('.hdr')?.getBoundingClientRect().bottom || 0;
    scrollTo({
      top: r.getBoundingClientRect().top + scrollY - Math.max(hb, 0) - 24,
      behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth',
    });
  };
  let tt;
  const toast = t => {
    let el = document.querySelector('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      el.setAttribute('role', 'status');
      document.body.append(el);
    }
    el.innerHTML = CHK + '<span>' + t + '</span>';
    requestAnimationFrame(() => el.classList.add('on'));
    clearTimeout(tt);
    tt = setTimeout(() => el.classList.remove('on'), 1800);
  };
  const miss = () => {
    f.querySelectorAll('.ff').forEach(b => {
      b.classList.add('bad');
      b.querySelector('input').setAttribute('aria-invalid', true);
    });
    say(
      'Не нашли заказ',
      ' Номер и телефон не совпадают. Проверьте номер в&nbsp;письме о&nbsp;заказе и&nbsp;телефон, который указали при заказе. Если всё верно, позвоните <a class="lnk" href="tel:+74951561000">+7&nbsp;495 156-10-00</a>, найдём вручную.',
    );
  };
  const f = $('szF'),
    T = $('szTel'),
    N = $('szNum'),
    go = $('szGo'),
    msg = $('szMsg'),
    raw = i => COPY_MASK.raw(i);
  const rule = {
    tel: i => {
      const n = raw(i).length;
      return !n
        ? 'Введите телефон, который указали при заказе'
        : n < 10
          ? `Не хватает ${10 - n} ${10 - n === 1 ? 'цифры' : 'цифр'}: в номере 10 цифр после +7`
          : '';
    },
    num: i => {
      const n = raw(i).replace(/\D/g, '').length;
      return !n
        ? 'Введите номер заказа из письма о заказе'
        : n < 6
          ? 'Слишком короткий номер: в нём от 6 цифр, например 917074-12-26'
          : '';
    },
  };
  const check = b => {
    const i = b.querySelector('input'),
      e = rule[b.dataset.req](i),
      p = b.querySelector('.err');
    b.classList.toggle('bad', !!e);
    p.textContent = e;
    p.hidden = !e;
    i.setAttribute('aria-invalid', !!e);
    return !e;
  };
  f.addEventListener('focusout', e => {
    const b = e.target.closest('.ff');
    if (b && raw(e.target)) check(b);
  });
  f.addEventListener('input', e => {
    const b = e.target.closest('.ff');
    msg.hidden = true;
    if (b.classList.contains('bad')) check(b);
  });
  const say = (h, t) => {
    msg.innerHTML = `${sv('alert')}<span><b>${h}</b>${t}</span>`;
    msg.hidden = false;
  };
  const busy = v => {
    go.disabled = v;
    T.disabled = N.disabled = v;
    go.innerHTML = v ? '<span class="spn" aria-hidden="true"></span>Проверяем…' : 'Проверить';
  };
  let lock = 0;
  const wait = s => {
    lock = 1;
    const tick = () => {
      if (s <= 0) {
        lock = 0;
        msg.hidden = true;
        go.disabled = false;
        return;
      }
      say('Слишком много попыток', ` Попробуйте через ${s} с.`);
      go.disabled = true;
      s--;
      setTimeout(tick, 1000);
    };
    tick();
  };
  const run = (n, mode) => {
    busy(true);
    msg.hidden = true;
    $('szR').hidden = true;
    setTimeout(() => {
      busy(false);
      if (mode === 'net')
        return say('Не получилось проверить', ' Похоже, пропал интернет. Проверьте связь и нажмите ещё раз.');
      if (mode === 'lim') return wait(30);
      const o = mine(n),
        d = o ? fromOrd(o) : D[n.split('-')[0].at(-1)];
      d ? show(o ? o.n : n, d) : miss();
      keep(d ? 1 : 0);
    }, 700);
  };
  f.onsubmit = e => {
    e.preventDefault();
    if (lock) return;
    N.dispatchEvent(new Event('blur'));
    const ok = [...f.querySelectorAll('.ff')].map(check).every(Boolean);
    if (!ok) {
      f.querySelector('.bad input').focus();
      return;
    }
    run(raw(N), { '000001': 'net', '000002': 'lim' }[raw(N).split('-')[0]]);
  };
  const q = new URLSearchParams(location.search).get('order');
  if (q) {
    N.value = q;
    N.dispatchEvent(new Event('input'));
  }
  const SK = 'copy-status',
    keep = r => {
      try {
        sessionStorage.setItem(SK, JSON.stringify({ t: T.value, n: N.value, r }));
      } catch (e) {}
    };
  f.addEventListener('input', () => keep(0));
  if (!q)
    try {
      const v = JSON.parse(sessionStorage.getItem(SK) || 'null');
      if (v) {
        T.value = v.t || '';
        N.value = v.n || '';
        const o = v.r && mine(v.n),
          d = v.r && (o ? fromOrd(o) : D[v.n.split('-')[0].at(-1)]);
        if (d) show(o ? o.n : v.n, d, 1);
        else if (v.r) miss();
      }
    } catch (e) {}
}
