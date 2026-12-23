{
  const $ = i => document.getElementById(i),
    R = n => n.toLocaleString('ru-RU') + ' ₽';
  const IC = {
    clk: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    ok: '<path d="M20 6 9 17l-5-5"/>',
    up: '<path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>',
    tr: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    ar: '<path d="m9 18 6-6-6-6"/>',
  };
  const sv = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
  if (location.hash === '#demo') {
    localStorage.removeItem('copy-cart');
    history.replaceState(null, '', location.pathname);
  }
  let IT = Cart.get() || [
      {
        id: 1,
        img: 'img/vizitki.webp',
        n: 'Визитки',
        p: '90×50 · с двух сторон · 100 шт',
        old: 1066,
        pr: 1013,
        mk: 'ok',
        print: 1,
        edit: 'vizitki.html',
        acc: 'визитки',
        w: 90,
        h: 50,
        up: { q: 200, p: '90×50 · с двух сторон · 200 шт', old: 1463, pr: 1390 },
      },
      {
        id: 2,
        img: 'img/plakaty.webp',
        n: 'Листовки А5',
        p: '130 г · с одной стороны · 500 шт',
        pr: 2340,
        mk: 'wait',
        print: 1,
        edit: 'catalog.html',
        acc: 'листовки',
        w: 148,
        h: 210,
      },
      {
        id: 3,
        img: 'img/calc/mug-white.webp',
        n: 'Кружка белая',
        p: '330 мл · без нанесения',
        pr: 490,
        q: 2,
        acc: 'кружку',
      },
    ],
    gone = null;
  const save = () => Cart.set(IT);
  const D = [
    { t: 'Фрунзенская', a: 'Комсомольский проспект, 28', id: '216', c: 0 },
    { t: '', a: '', c: 375 },
    { t: 'Курьер', c: 790 },
  ];
  let di = 0,
    pi = 0;
  {
    const c = (window.CC || []).find(p => p.c === cityNow() && p.a);
    if (c && c.c !== 'Москва') Object.assign(D[0], { t: c.n, a: c.a, id: c.id });
  }

  let ME = Ord.me();
  let pc = (((window.Ord && Ord.me()) || {}).cps || []).includes('VIZITKI10') ? 'VIZITKI10' : null;
   const pv = () =>
    pc === 'VIZITKI10'
      ? Math.round(IT.filter(x => /визит/i.test(x.n)).reduce((a, x) => a + x.pr * (x.q || 1), 0) * 0.1)
      : 0;
  const sum = () => {
    let g = 0,
      o = 0;
    IT.forEach(x => {
      const q = x.q || 1;
      g += (x.old || x.pr) * q;
      o += x.pr * q;
    });
    o -= pv();
    return { g, o, d: g - o };
  };
  const per = x => +(x.p.match(/(\d+) шт/) || [0, 1])[1];
  const E = s =>
    String(s ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const U = s => (/^(https?:\/\/|\.{0,2}\/|[\w-]+(\.html|\/))/.test(s || '') ? E(s) : '#');
  function items() {
    
    const sec = x => x.sec || (x.print ? 'Печать' : 'Товары'),
      SG = [...new Set(IT.map(sec))],
      ord = SG.flatMap(g => IT.filter(x => sec(x) === g));
    let pg = null;
    $('items').innerHTML = ord
      .map(
        x =>
          (SG.length > 1 && sec(x) !== pg ? `<li class="ci-gh" role="presentation">${(pg = sec(x))}</li>` : '') +
          `<li class="ci" data-id="${x.id}">${x.img ? `<img src="${U(x.img)}" alt="" width="56" height="56">` : '<span class="ci-ph" aria-hidden="true"></span>'}
  <div class="ci-h"><b>${E(x.n)}</b><span>${x.old ? `<s>${R(x.old * (x.q || 1))}</s>` : ''}${R(x.pr * (x.q || 1))}</span></div>
  <p class="ci-p">${E(x.p)}${x.gift && x.gift.min ? (n => (n > 0 ? ` · <b class="ci-urg">до минимального заказа ${E(x.gift.sup)} не&nbsp;хватает ${R(n)}</b>` : ''))(x.gift.min - IT.filter(y => y.gift && y.gift.sup === x.gift.sup).reduce((a, y) => a + y.pr, 0)) : ''}${x.when && /час/.test(x.when) && !/24/.test(x.when) ? ` · <b class="ci-urg">срочно, ${E(x.when.replace(/ после оплаты$/, ''))}</b>` : ''}</p> 
  <div class="ci-a">${x.print ? (x.mk === 'wait' ? `<button type="button" class="tb ci-m wt up-go">${sv('up')}Загрузить макет</button>` : x.mk === 'chk' ? `<span class="ci-m wt">${sv('ok')}Макет у менеджера</span>` : x.mk === 'design' ? `<span class="ci-m wt">${sv('clk')}Макет делает дизайнер</span>` : x.mk === 'none' ? '' : `<span class="ci-m ok">${sv('ok')}${x.src ? E(x.src[0].toUpperCase() + x.src.slice(1)) : 'Макет загружен'}</span>`) + `<a class="ci-e" href="${U(x.edit)}">Изменить</a>` + (x.src ? `<button type="button" class="tb ci-e up-go">Заменить макет</button>` : '') : (x.edit ? `<a class="ci-e" href="${U(x.edit)}">Изменить</a>` : '') + (x.gift ? '' : `<span class="qty qty-s"><button type="button" data-q="-1" aria-label="Меньше">−</button><output>${x.q}</output><button type="button" data-q="1" aria-label="Больше">+</button></span>`)}<button type="button" class="ib ib-s rm" aria-label="Удалить ${x.n}">${sv('tr')}</button></div>
  ${x.up ? `<button type="button" class="tb ci-up" data-up><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><i>Добавить ${x.up.q - per(x)}&nbsp;шт за&nbsp;${R(x.up.pr - x.pr)}<span>штука выйдет ${(x.up.pr / x.up.q).toFixed(1).replace('.', ',')}&nbsp;₽ вместо ${(x.pr / per(x)).toFixed(1).replace('.', ',')}</span></i></button>` : ''}</li>`,
      )
      .join('');
    $('dl').hidden = !IT.some(x => x.print && x.mk !== 'none' && x.mk !== 'design');
    $('dl').innerHTML = sv('clk') + CHK_T;
  }
  function co() {
    const s = sum(),
      d = D[di];
    D[2].c = s.o >= 30000 ? 0 : 790;
    const gifts = IT.filter(x => !x.print),
      pr = IT.filter(x => x.print),
      g = gifts.reduce((a, x) => a + x.pr * (x.q || 1), 0);
    $('dSeg').dataset.i = di;
    [...$('dSeg').querySelectorAll('button')].forEach((b, i) => b.setAttribute('aria-checked', i === di));
    $('dRow').hidden = di === 2;
    $('adr').hidden = di !== 2;
    $('dRow').innerHTML = d.t
      ? `<div><b>${di ? '' : 'Копицентр '}${d.t}</b><span>${d.a} · ${di ? '1–2 дня · от 375 ₽' : 'бесплатно'}</span></div>${sv('ar')}`
      : `<div><b>Выберите пункт СДЭК</b><span>1–2 дня · от 375 ₽</span></div>${sv('ar')}`;
    $('payB').hidden = !gifts.length;
    const ps = $('pSeg'),
      pb = [...ps.querySelectorAll('button')];
    ps.dataset.i = pi;
    pb.forEach((b, i) => b.setAttribute('aria-checked', i === pi));
    const ls = a => (a.length > 1 ? a.slice(0, -1).join(', ') + ' и ' + a.at(-1) : a[0] || ''),
      up = t => t && t[0].toUpperCase() + t.slice(1);
    $('payNote').innerHTML = !pr.length
      ? ''
      : !gifts.length
        ? 'Оплата после проверки макета: пришлём ссылку письмом. Для компании — счёт.'
        : `${up(ls(pr.map(x => x.acc)))} оплатите после проверки макета, ${ls(gifts.map(x => x.acc))}&nbsp;— сейчас.`;

    $('tot').innerHTML =
      `<dl class="tot"><div><dt>Товары</dt><dd>${R(s.g)}</dd></div>${s.d ? `<div class="gd"><dt>Скидка</dt><dd>−${R(s.d)}</dd></div>` : ''}<div><dt>${d.c || di === 2 ? 'Доставка' : 'Получение'}</dt><dd>${d.c ? R(d.c) : 'бесплатно'}</dd></div><div class="sum"><dt>Итого с&nbsp;НДС</dt><dd>${R(s.o + d.c)}</dd></div>${gifts.length && pr.length ? `<div class="lkd-due"><dt>Сейчас к&nbsp;оплате</dt><dd>${R(g + d.c)}</dd></div>` : ''}</dl>`;
    const now = gifts.length ? (pr.length ? g : s.o) + d.c : 0;
    $('pcOk').hidden = !pc;
    if (pc)
      $('pcOk').innerHTML =
        (pv()
          ? `<span class="ci-m ok">${sv('ok')}Промокод ${pc} · −${R(pv())}</span>`
          : `<span class="ci-m">Промокод ${pc} не&nbsp;подходит к&nbsp;товарам в&nbsp;корзине</span>`) +
        ' <button type="button" class="tb lnk lnk-sm" id="pcX">Убрать</button>';
    $('barL').textContent = !gifts.length ? 'Оплата после проверки' : pr.length ? 'Сейчас к оплате' : 'К оплате';
    $('barS').textContent = R(gifts.length ? now : s.o + d.c);
  }
  function me() {
    document.querySelectorAll('[data-guest]').forEach(e => (e.hidden = !!ME));
    if (!ME) return;
    $('meAsk').hidden = true;
    if (!(ME.name && ME.tel && ME.mail)) {
      $('cTel').value = ME.tel || '';
      $('cName').value = ME.name || '';
      $('cMail').value = ME.mail || '';
      return;
    }
    $('meRow').hidden = false;
    $('coF').hidden = true;
    $('meRow').innerHTML =
      `<div><b>${E(ME.name)} · ${E(ME.tel)}</b><span>${E(ME.mail)}</span></div><span class="lnk lnk-sm">Изменить</span>`;
    $('cTel').value = ME.tel;
    $('cName').value = ME.name;
    $('cMail').value = ME.mail;
  }
  $('meRow').onclick = () => {
    $('meRow').hidden = true;
    $('coF').hidden = false;
    $('meAsk').hidden = true;
    $('cTel').focus();
  };
  const prg = (n, t, s) =>
    `<div class="prg-b" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => `<i${i < n - 1 ? ' class="ok"' : i === n - 1 ? ' class="now"' : ''}></i>`).join('')}</div><p class="prg-t"><span>${n} из 5</span><b>${t}</b>${s}</p>`;
  const last = () => Ord.get(localStorage.getItem('copy-last'));
  function show(keep) {
    let h = location.hash.slice(1);
    if (h === 'done' ? !last() : !IT.length) h = 'empty';
    $('vCo').hidden = h === 'done' || h === 'empty';
    $('vEmpty').hidden = h !== 'empty';
    $('vDone').hidden = h !== 'done';
    $('bar').hidden = h === 'done' || h === 'empty';
    items();
    co();
    if (h === 'done') done();
    if (h !== 'done' && h !== 'empty' && !show.bc) {
      show.bc = 1;
      (window.dataLayer = window.dataLayer || []).push({
        ecommerce: {
          currencyCode: 'RUB',
          checkout: { products: IT.map(x => ({ name: x.n, price: x.pr, quantity: x.q || 1 })) },
        },
      });
      goal('checkout_start');
    }
    if (!keep) scrollTo(0, 0);
  }
  function done() {
    const o = last(),
      nw = o.items.filter(x => x.print && x.mk === 'wait'),
      k = o.ship.k;
    $('dnS').innerHTML =
      `№&nbsp;<b>${o.n}</b>. ${o.paid ? `Оплачено ${R(o.paid)}. ${o.items.some(x => x.print) ? 'Печать оплатите после проверки макета. ' : ''}` : ''}Письмо с&nbsp;заказом ушло на&nbsp;${E(o.mail)}.`;
    $('dnNeed').hidden = !nw.length;
    $('dnGo').className = 'btn ' + (nw.length ? 'btn-g' : 'btn-p');
    $('dnGo').href = 'lk.html#o-' + o.n;
    if (nw.length) $('dnNeedT').textContent = nw.length > 1 ? 'Нужны макеты.' : nw[0].n + ': нужен макет.';
    $('dnPrg').innerHTML =
      o.st === 'wait'
        ? prg(2, nw.length > 1 ? 'Ждём макеты' : 'Ждём макет', CHK_T + `. Без макета заказ отменится ${ordTill(o)}`)
        : o.st === 'chk'
          ? prg(
              2,
              o.items.filter(y => y.print).length > 1 ? 'Проверяем макеты' : 'Проверяем макет',
              CHK_T + '. Потом письмо со ссылкой на оплату',
            )
          : prg(4, 'Собираем заказ', (o.paid ? '' : 'Оплата при получении. ') + 'Пришлём письмо, когда можно забирать');
    $('dnRow').innerHTML =
      `<div><b>${k === 'cour' ? 'Привезёт курьер' : k === 'sdek' ? E(/^СДЭК/.test(o.ship.t) ? o.ship.t : 'СДЭК, ' + o.ship.t) : 'Копицентр ' + E(o.ship.t)}</b><span>${E(o.ship.a)}</span></div>${sv('ar')}`;
  }
  addEventListener('hashchange', () => show());
  me();
  show();
  {
    const n = new URLSearchParams(location.search).get('rep');
    if (n && IT.some(x => (x.src || '').includes(n))) {
      $('repN').hidden = false;
      $('repN').textContent =
        `Это повтор заказа № ${n}: макеты уже на месте. Тираж и параметры можно поменять, цены сегодняшние.`;
    }
  }
  $('items').addEventListener('click', e => {
    const li = e.target.closest('.ci');
    if (!li) return;
    const x = IT.find(y => y.id == li.dataset.id),
      q = e.target.closest('[data-q]');
    if (e.target.closest('.up-go'))
      return Upl.open({
        n: x.n,
        w: x.w || 90,
        h: x.h || 50,
        keep: !!x.src,
        done: r => {
          const rp = !!x.src;
          delete x.src;
          x.mk = r.warn ? 'chk' : 'ok';
          save();
          show(1);
          toast(rp ? 'Макет заменили' : 'Макет добавлен');
        },
      });
    if (e.target.closest('[data-up]')) {
      const u = x.up;
      delete x.up;
      Object.assign(x, { p: u.p, old: u.old, pr: u.pr });
      save();
      show(1);
      return toast(`Теперь ${u.q} шт`);
    }
    if (q) {
      x.q = Math.max(1, x.q + +q.dataset.q);
      save();
      show(1);
      return;
    }
    if (e.target.closest('.rm')) {
      gone = [IT.indexOf(x), x];
      IT = IT.filter(y => y !== x);
      save();
      show(1);
      toast(`${x.n} — удалено`, 1);
    }
  });
  let tt;
  function toast(m, u) {
    const t = $('toast');
    t.querySelector('span').textContent = m;
    $('undo').hidden = !u;
    t.classList.add('on');
    clearTimeout(tt);
    tt = setTimeout(() => t.classList.remove('on'), 4000);
  }
  
  $('clr').onclick = () => {
    const n = IT.length,
      L = Sheet.open(
        'Очистить корзину?',
        `<div class="up"><p class="up-n2">${n === 1 ? 'Уберём 1 позицию' : `Уберём все ${n} ${n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'позиции' : 'позиций'}`}. Сразу после можно вернуть.</p><div class="btns"><button type="button" class="btn btn-p" data-yes>Очистить</button><button type="button" class="btn btn-g" data-no>Отмена</button></div></div>`,
      );
    const r = document.querySelector('[data-yes]').closest('.up');
    r.querySelector('[data-no]').onclick = () => Sheet.shut();
    r.querySelector('[data-yes]').onclick = () =>
      Sheet.shut(() => {
        gone = ['all', IT];
        IT = [];
        save();
        show(1);
        toast('Корзина очищена', 1);
      });
  };
  $('undo').onclick = () => {
    if (!gone) return;
    if (gone[0] === 'all') IT = gone[1];
    else IT.splice(gone[0], 0, gone[1]);
    gone = null;
    save();
    $('toast').classList.remove('on');
    show(1);
  };
  $('dRow').onclick = () =>
    Pick.open(di ? 'sdek' : 'cc', D[di].id, p => {
      Object.assign(D[di], { t: p.n, a: p.a, id: p.id });
      co();
    });
  $('dnRow').onclick = () => {
    const o = last(),
      cc = o && o.ship.k === 'cc' && (window.CC || []).find(c => c.a === o.ship.a || c.n === o.ship.t);
    location.href = cc
      ? 'kc.html?kc=' + (cc.url || '').split('/').filter(Boolean).pop()
      : o
        ? 'lk.html#o-' + o.n
        : 'contacts.html';
  };
  $('dnUp').onclick = () => {
    const o = last(),
      x = o.items.find(y => y.print && y.mk === 'wait');
    Upl.open({
      n: x.n,
      w: x.w || 90,
      h: x.h || 50,
      done: r => {
        x.mk = 'chk';
        (x.files = x.files || []).push({
          nm: r.name || 'maket.pdf',
          sz: '',
          by: 'Вы',
          at: new Date().toLocaleDateString('ru', { day: 'numeric', month: 'long' }),
        });
        if (!o.items.some(y => y.print && y.mk === 'wait')) o.st = 'chk';
        Ord.put(o);
        done();
        toast('Макет добавлен');
      },
    });
  };
  $('dSeg').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    di = [...$('dSeg').querySelectorAll('button')].indexOf(b);
    co();
  });
  $('pSeg').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    pi = [...$('pSeg').querySelectorAll('button')].indexOf(b);
    co();
  });
  const COS = (ME && ME.cos) || [];
  if (COS.length) {
    $('coPk').hidden = false;
    $('coNew').hidden = true;
    $('coPk').innerHTML =
      '<p class="co-h">Счёт на&nbsp;компанию</p>' +
      COS.map(
        (c, i) =>
          `<label class="chk"><input type="radio" name="coS" value="${c.id}"${i ? '' : ' checked'}><span><b>${E(c.n)}</b><small>ИНН ${E(c.inn)}</small></span></label>`,
      ).join('') +
      '<label class="chk"><input type="radio" name="coS" value=""><span>Другая компания</span></label>';
    $('coPk').onchange = () => {
      const o = !document.querySelector('[name=coS]:checked').value;
      $('coNew').hidden = !o;
      if (o) $('cInn').focus();
    };
  }
  const innOk = v => {
    const d = v.replace(/\D/g, '').split('').map(Number),
      c = w => (w.reduce((a, k, i) => a + k * d[i], 0) % 11) % 10;
    return d.length === 10
      ? c([2, 4, 10, 3, 5, 9, 4, 6, 8]) === d[9]
      : d.length === 12 &&
          c([7, 2, 4, 10, 3, 5, 9, 4, 6, 8]) === d[10] &&
          c([3, 7, 2, 4, 10, 3, 5, 9, 4, 6, 8]) === d[11];
  };
  const coSel = () => {
    if ($('co1').hidden) return null;
    const v = document.querySelector('[name=coS]:checked')?.value;
    if (v) return COS.find(c => String(c.id) === v);
    const d = $('cInn').dataset.party;
    return d ? JSON.parse(d) : $('cInn').value ? { inn: $('cInn').value.replace(/\D/g, '') } : null;
  };
  document.querySelectorAll('[data-open]').forEach(
    t =>
      (t.onclick = () => {
        const x = $(t.dataset.open);
        x.hidden = false;
        t.hidden = true;
        x.querySelector('input:not([type=radio]),textarea')?.focus();
      }),
  );
  $('pcBtn').onclick = () => {
    $('promo').hidden = false;
    $('pcBtn').hidden = true;
    $('pc').focus();
  };
  $('pcGo').onclick = () => {
    const c = $('pc').value.trim().toUpperCase(),
      e =
        c === ''
          ? 'Введите промокод'
          : c === 'LETO2026'
            ? 'Промокод закончился 31 августа'
            : c !== 'VIZITKI10'
              ? 'Такого промокода нет. Проверьте буквы и цифры'
              : '';
    $('pcE').textContent = e;
    $('pcE').hidden = !e;
    $('promo').classList.toggle('bad', !!e);
    if (e) return $('pc').focus();
    pc = c;
    $('promo').hidden = true;
    co();
    toast(pv() ? `Скидка −${R(pv())}` : 'Промокод добавлен');
  };
  $('pc').addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      $('pcGo').click();
    }
  });
  $('pcOk').addEventListener('click', e => {
    if (e.target.id !== 'pcX') return;
    pc = null;
    $('pc').value = '';
    co();
    $('pcBtn').hidden = false;
  });
  document.addEventListener('input', e => {
    const f = e.target.closest('.ff.bad');
    if (f) {
      f.classList.remove('bad');
      f.querySelectorAll('.err').forEach(x => (x.hidden = true));
      e.target.removeAttribute('aria-invalid');
    }
    if (e.target.id === 'cMail') {
      const x = MailFix(e.target.value),
        h = $('cMailTy');
      h.hidden = !x;
      if (x) h.innerHTML = `Может, <button type="button" class="tb lnk lnk-sm" data-fix>${E(x)}</button>?`;
    }
  });
  $('cPd').addEventListener('change', () => {
    if ($('cPd').checked) $('pdErr').hidden = true;
  });
  $('cMailTy').addEventListener('click', e => {
    const b = e.target.closest('[data-fix]');
    if (!b) return;
    $('cMail').value = b.textContent;
    $('cMailTy').hidden = true;
    $('cMail').focus();
  });
  $('barB').onclick = () => {
    goal('btn_delivery_checkout');
    let bad = null;
    {
      const u = document.querySelector('#items .ci-urg');
      if (u) {
        u.classList.remove('ping');
        void u.offsetWidth;
        u.classList.add('ping');
        return u.closest('.ci').scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
    }
    if ($('coF').hidden === false)
      document.querySelectorAll('#coF [data-req]').forEach(f => {
        const i = f.querySelector('input'),
          ok =
            i.type === 'tel'
              ? ((f.querySelector('.err').textContent =
                  i.value.replace(/\D/g, '').length > 1
                    ? 'Проверьте номер, например +7 999 123-45-67'
                    : 'Введите телефон, чтобы мы могли связаться'),
                okTel(i.value))
              : i.type === 'email'
                ? /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value.trim())
                : i.value.trim().length > 0;
        f.classList.toggle('bad', !ok);
        f.querySelector('.err').hidden = ok;
        if (!ok && !bad) bad = i;
      });
    if (di === 1 && !D[1].id) return $('dRow').click();
    if (di === 2) {
      const f = $('aSt').closest('.ff'),
        ok = $('aSt').value.trim().length > 3;
      f.classList.toggle('bad', !ok);
      $('aStE').hidden = ok;
      if (!ok && !bad) bad = $('aSt');
    }
    if (!$('co1').hidden && !$('coNew').hidden && !$('cInn').dataset.party) {
      const f = $('cInn').closest('.ff'),
        ok = innOk($('cInn').value);
      f.classList.toggle('bad', !ok);
      $('cInnE').hidden = ok;
      $('cInn').setAttribute('aria-invalid', !ok);
      if (!ok && !bad) bad = $('cInn');
    }
    const pd = $('cPd').checked;
    $('pdErr').hidden = pd;
    if (!pd && !bad) bad = $('cPd');
    if (bad) {
      bad.focus({ preventScroll: true });
      return bad.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
    const gifts = IT.filter(x => !x.print),
      hasP = IT.some(x => x.print),
      now = gifts.length && pi < 2 ? (hasP ? gifts.reduce((a, x) => a + x.pr * (x.q || 1), 0) : sum().o) + D[di].c : 0;
    const pay = () => {
      if (!now) return finish(0);
      const L = Sheet.open(
        'Оплата',
        `<div class="up"><div class="up-ok"><b>${R(now)}</b><span>${hasP ? 'Сейчас — ' + gifts.map(x => x.acc).join(', ') + (D[di].c ? ' и доставку' : '') + '. Печать оплатите после проверки макета' : 'Соберём заказ сразу после оплаты'}</span></div><div class="btns"><button type="button" class="btn btn-p" data-go>${pi ? '<svg class="bi" viewBox="0 0 24 24" aria-hidden="true"><rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/></svg>Оплатить картой' : '<svg class="bi" viewBox="0 0 24 24" aria-hidden="true"><rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/></svg>Оплатить через СБП'}</button></div></div>`,
      );
      L.querySelector('[data-go]').onclick = () => Sheet.shut(() => finish(now));
    };
    if (ME) return pay();
    const me = { name: $('cName').value.trim(), tel: $('cTel').value, mail: $('cMail').value.trim().toLowerCase() };
    Code.open({
      ...me,
      done: () => {
        Ord.setMe((ME = me));
        goal('checkout_auth');
        pay();
      },
    });
  };
  function finish(paid) {
    const d = D[di],
      mail = ($('coF').hidden ? ME.mail : $('cMail').value).trim().toLowerCase();
    const co = coSel(),
      o = {
        n: Ord.num(),
        mail,
        at: new Date().toISOString(),
        paid,
        co,
        promo: pv(),
        ship: {
          k: ['cc', 'sdek', 'cour'][di],
          t: di === 2 ? 'Курьер' : d.t,
          a:
            di === 2
              ? $('aSt').value.trim() +
                ($('aFl').value.trim() ? ', кв. ' + $('aFl').value.trim() : '') +
                ' · ' +
                $('aWh').value.toLowerCase()
              : d.a,
          c: d.c,
        },
        items: IT.map(x => {
          const y = { ...x };
          delete y.id;
          delete y.up;
          y.mk = x.print
            ? x.mk === 'wait'
              ? 'wait'
              : x.mk === 'design' || x.mk === 'none'
                ? x.mk
                : 'chk'
            : paid
              ? 'paid'
              : 'cash';
          if (x.print && !['wait', 'design', 'none'].includes(y.mk))
            y.files = [
              {
                nm: x.src ? 'maket-' + x.src.match(/\d+/)[0] + '.pdf' : 'maket.pdf',
                sz: '1,2 МБ',
                by: 'Вы',
                at: new Date().toLocaleDateString('ru', { day: 'numeric', month: 'long' }),
              },
            ];
          return y;
        }),
      };
    if (!$('co2').hidden && $('rName').value.trim())
      o.who = { name: $('rName').value.trim(), tel: $('rTel').value.trim() };
    if (!$('cm').hidden && $('cCm').value.trim()) o.note = $('cCm').value.trim();
    o.st = o.items.some(x => x.mk === 'wait') ? 'wait' : o.items.some(x => x.print) ? 'chk' : 'pack';
    Ord.put(o);
    localStorage.setItem('copy-last', o.n);
    {
      const m = { ...Ord.me() };
      if (!$('coF').hidden) Object.assign(m, { name: $('cName').value.trim(), tel: $('cTel').value });
      m.mail = m.mail || mail;
      if (co && co.n && !COS.some(c => c.inn === co.inn))
        m.cos = COS.concat({ id: Date.now(), n: co.n, inn: co.inn, kpp: co.kpp || '', a: co.a || '' });
      Ord.setMe(m);
    }
    
    (window.dataLayer = window.dataLayer || []).push({
      ecommerce: {
        currencyCode: 'RUB',
        purchase: {
          actionField: { id: o.n },
          products: o.items.map(x => ({ name: x.n, price: x.pr, quantity: x.q || 1 })),
        },
      },
    });
    goal('order_created', { n: o.n });
    IT = [];
    Cart.set([]);
    location.hash = 'done';
  }
}
