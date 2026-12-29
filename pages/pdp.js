const PDP = window.PDP,
  ALT = window.PRODUCTS,
  AI = ALT ? Math.min(Math.max(0, +new URLSearchParams(location.search).get('calc') || 0), ALT.length - 1) : 0,
  PRODUCT = ALT ? ALT[AI] : window.PRODUCT;
const $ = id => document.getElementById(id),
  E = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
document.title = PDP.h1 + ' — COPY.RU';
{
  
  let T = null;
  try {
    const t = JSON.parse(sessionStorage.getItem('copy-trail') || 'null');
    if (t && t.to === location.pathname && t.trail?.length) T = t.trail;
  } catch (_) {}
  if (T && T[T.length - 1][0] !== PDP.crumbs[PDP.crumbs.length - 1]?.[0]) PDP.crumbsShown = T;
}
$('crumbs').innerHTML = [
  '<a href="home.html">Главная</a>',
  ...(PDP.crumbsShown || PDP.crumbs).map(([t, u]) => `<a href="${u}">${E(t)}</a>`),
  `<span>${E(PDP.name)}</span>`,
].join('<span>/</span>');
$('h1').textContent = PDP.h1;
if (PDP.lead) $('lead').innerHTML = PDP.lead;
else $('lead').remove();
const VPH = PRODUCT && PRODUCT.fields.some(f => f.photo),
  G = VPH ? ['', ...PDP.gal] : PDP.gal,
  sl = $('slides'),
  gn = $('galN');
const galBuild = G => {
  if (!G.length) {
    {
      const g = document.querySelector('.gal .get');
      if (g) $('buy').append(g);
    }
    document.querySelector('.gal')?.remove();
     document
      .querySelector('.prod')
      .classList.add('nog');
    return;
  }
  sl.innerHTML = G.map(
    (u, i) =>
      `<img src="${u}" alt="${E(PDP.h1)}, фото ${i + 1}" width="1200" height="1200" decoding="async"${i ? ' loading="lazy"' : ' fetchpriority="high"'}>`,
  ).join('');
  sl.querySelectorAll(':scope > img').forEach((im, i) => {
    if (G[i]) im.addEventListener('error', () => galBuild(G.filter(u => u !== G[i])), { once: true });
  });
  if (PDP.video)
    sl.firstElementChild.insertAdjacentHTML(
      'afterend',
      `<div class="gal-v" data-src="${PDP.video.src}"><img src="${PDP.video.poster}" alt="" width="972" height="540" decoding="async"><button type="button" aria-label="Смотреть видео: ${E(PDP.h1)}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button></div>`,
    );
  if (sl.children.length > 1) {
    gn.innerHTML = [...sl.children]
      .map(
        (x, i) =>
          `<button type="button" data-i="${i}" aria-label="${x.matches('.gal-v') ? 'Видео' : 'Фото ' + (i + 1)}"></button>`,
      )
      .join('');
    upd();
  } else gn.innerHTML = '';
};
const at = () => Math.round(sl.scrollLeft / sl.clientWidth),
  upd = () => [...gn.children].forEach((b, i) => b.toggleAttribute('aria-current', i === at()));
sl.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true });
gn.addEventListener('click', e => {
  const b = e.target.closest('[data-i]');
  if (b) sl.scrollTo({ left: b.dataset.i * sl.clientWidth, behavior: 'smooth' });
});
galBuild(G);
{
  const g = document.querySelector('.buy .get'),
    b = $('buy'),
    mq = matchMedia('(min-width:981px)');
  const put = () => {
      const gal = document.querySelector('.prod:not(.nog) .gal');
      (mq.matches && gal ? gal : b).append(g);
      fit();
    },
    fit = () => {
      const gal = document.querySelector('.gal');
      if (gal) gal.style.setProperty('--gt', Math.min(92, innerHeight - gal.offsetHeight - 24) + 'px');
    };
  if (g) {
    put();
    mq.addEventListener('change', put);
    addEventListener('resize', fit);
    addEventListener('load', fit);
  }
}
const CI = {
  cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  upload: '<path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>',
  editor:
    '<path d="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13"/><path d="m8 6 2-2"/><path d="m18 16 2-2"/><path d="m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
  design:
    '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',
};

const NOFILE = /копирован|ламинир|брошюр|сканир|съёмк|съемк/i;
const fileNeed = r => {
  const vs = PRODUCT.fields
    .flatMap(f =>
      f.values && r.st[f.id] != null
        ? [].concat(r.st[f.id]).map(id => f.values.find(v => v.id === id)?.title || '')
        : [],
    )
    .join(' ');
  if (/готов\S* файл|из файла|с файла/i.test(vs)) return 'file';
   if (
    NOFILE.test(vs) ||
    NOFILE.test(PDP.name)
  )
    return 'none';
  return PRODUCT.fields.some(f => f.id === 'mode') ? 'mk' : 'file';
};

function leadForm() {
  const b = $('buy');
  b.classList.add('buy-lead');
  $('prBox')?.remove();
  $('per')?.remove();
  b.querySelector('.ctas')?.remove();
  const f = document.createElement('form');
  f.className = 'lf';
  f.noValidate = true;
  f.innerHTML = `<h2 class="lf-h">Посчитаем цену</h2>
  <div class="ff" data-req="phone"><label for="lfPh">Телефон</label><input id="lfPh" class="ym-disable-keys" type="tel" data-mask="phone" inputmode="tel" autocomplete="tel" placeholder="+7 ___ ___-__-__"><p class="err" hidden>Укажите телефон, чтобы мы могли связаться</p></div>
  <div class="ff" data-req="mail"><label for="lfMl">Почта</label><input id="lfMl" class="ym-disable-keys" type="email" inputmode="email" autocomplete="email" placeholder="Например, name@mail.ru"><p class="err" hidden>Укажите почту, например name@mail.ru</p></div>
  <label class="chk"><input type="checkbox" id="lfOk"><span>Даю <a href="soglasie-na-obrabotku-personalnyh-dannyh/#s1" target="_blank">согласие</a> на обработку персональных данных по <a href="politika-konfidenczialnosti/" target="_blank">политике</a></span></label><p class="err lf-ce" hidden>Без согласия не сможем принять заявку</p>
  <button class="btn btn-p" type="submit">Отправить заявку</button>
  <input type="hidden" name="source" value="${E('Страница услуги, короткая форма: ' + PDP.name + ' (' + location.pathname + ')')}"><a class="lnk lnk-b lnk-sm lf-full" href="#">Приложить файл или выбрать доставку</a>`;
  b.insertBefore(f, b.querySelector('.get'));
  window.COPY_MASK && COPY_MASK.init();
  
  const full = f.querySelector('.lf-full'),
    go = () => {
      const q = new URLSearchParams({ svc: PDP.name, from: location.pathname });
      const ph = $('lfPh').value.replace(/\D/g, ''),
        ml = $('lfMl').value.trim();
      try {
        sessionStorage.setItem('copy-fo', JSON.stringify({ ph: ph.length > 1 ? $('lfPh').value : '', ml }));
      } catch (e) {}
       full.href = 'fast-order.html?' + q;
    };
  go();
  f.addEventListener('input', go);
  f.addEventListener('submit', e => {
    e.preventDefault();
    const ph = $('lfPh'),
      ml = $('lfMl'),
      ok = $('lfOk');
    const bad = [
      [ph, ph.value.replace(/\D/g, '').length < 11],
      [ml, !/^\S+@\S+\.\S+$/.test(ml.value)],
    ];
    let first = null;
    bad.forEach(([i, x]) => {
      i.setAttribute('aria-invalid', x);
      const er = i.parentElement.querySelector('.err');
      er.hidden = !x;
      if (x && window.COPY_FMSG) COPY_FMSG(i, er);
      if (x && !first) first = i;
    });
    f.querySelector('.lf-ce').hidden = ok.checked;
    if (!ok.checked && !first) first = ok;
    if (first) {
      first.focus();
      return;
    }
    f.outerHTML = `<div class="lf-done" role="status" tabindex="-1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><b>Заявка принята</b><p>Менеджер позвонит в течение часа в рабочее время и пришлёт цену на ${E(ml.value)}</p></div>`;
    b.querySelector('.lf-done').focus();
  });
}
const CTA = { upload: ['Загрузить макет', '#'], editor: ['Открыть редактор', '#'], design: ['Заказать дизайн', '#'] };
const calcEl = $('calc'),
  cta = $('cta');
const fo = 'fast-order.html?need=' + encodeURIComponent(PDP.name + ': ');
let ERR = new URLSearchParams(location.search).get('calcerr');
const toMgr = need => {
  cta.textContent = 'Отправить менеджеру';
  cta.href = 'fast-order.html?need=' + encodeURIComponent(need);
  cta.dataset.ct = 'fast';
};
if (PRODUCT && ERR === 'load') {
  $('calc').innerHTML = [3, 4, 6]
    .map(
      n =>
        `<div class="sk-g"><i class="sk sk-l"></i><div class="sk-r">${'<i class="sk sk-t"></i>'.repeat(Math.min(n, 3))}</div></div>`,
    )
    .join('');
  $('calc').setAttribute('aria-busy', 'true');
  price.innerHTML = '<i class="sk sk-p"></i>';
  $('old').hidden = $('disc').hidden = true;
  per.innerHTML = '<i class="sk sk-s"></i>';
  cta.textContent = 'Считаем цену…';
  cta.setAttribute('aria-disabled', 'true');
  cta.classList.add('is-off');
  cta.onclick = e => e.preventDefault();
} else if (PRODUCT && ERR === 'tpl') {
  $('calc').outerHTML =
    `<div class="calc-fail" role="status"><b>Калькулятор не загрузился</b><p>Обновите страницу или оставьте заявку ниже, менеджер посчитает сам.</p><button class="btn btn-g btn-sm" type="button" onclick="location.reload()">Обновить</button></div>`;
  leadForm();
  readyAt.textContent = 'Цену и срок назовёт менеджер';
  readySub.textContent = 'обычно в течение часа в рабочее время';
} else if (PRODUCT) {
  if (PDP.alt) {
    const k = $('kin'),
      ok = '<svg class="cf-ok" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
    k.innerHTML = `<div class="cf-g"><div class="cf-l">Что считаем</div><nav class="cf-tiles" data-n="${PDP.alt.length}" aria-label="Что считаем">${PDP.alt.map((t, i) => `<a class="cf-o" href="${location.pathname}${i ? '?calc=' + i : ''}#kin"${i === AI ? ' aria-checked="true" aria-current="page"' : ''}><span>${E(t).replace(/\//g, '/\u2060')}</span>${ok}</a>`).join('')}</nav></div>`;
    k.hidden = false;
  }
  new URLSearchParams(location.search).forEach((v, k) => {
    const f = PRODUCT.fields.find(f => String(f.id) === k),
      x = f && f.values && f.values.find(x => String(x.id) === v);
    if (x) f.values.forEach(y => (y.selected = y === x));
  });
  const SZ = /(\d+(?:[.,]\d+)?)\s*[xх×Х]\s*(\d+(?:[.,]\d+)?)\s*(мм|см)?/;
  let last, onR;
  Calc.mount(
    calcEl,
    PRODUCT,
    (onR = r => {
      last = r;
      if (VPH) {
        const ph = PRODUCT.fields
            .filter(f => f.photo && (!f.when || [].concat(r.st[f.when.f]).some(x => f.when.v.includes(x))))
            .map(f => (f.values.find(v => v.id === r.st[f.id]) || {}).image)
            .filter(Boolean)
            .pop(),
          im = sl.firstElementChild;
        if (ph && im && !im.src.endsWith(ph)) {
          im.src = ph;
          im.classList.add('var-ph');
          if (sl.scrollLeft) sl.scrollTo({ left: 0, behavior: 'smooth' });
        }
      }
      price.textContent = r.fmt(r.fin);
      old.textContent = r.fmt(r.full);
      per.textContent = r.q + ' ' + PRODUCT.unit + ' · ' + r.per1(r.per).replace('⁠₽', ' ₽') + ' за штуку';
      readyAt.textContent = r.ready || 'Срок назовёт менеджер';
      readySub.textContent = r.readySub;
      if (r.ready && PDP.crumbs?.[0]?.[0] === 'Копицентр') {
        readyAt.textContent = 'В копицентре сделаем при вас';
        readySub.textContent = 'заказ с сайта: ' + r.ready.replace(/^П/, 'п');
      }
      let wh = null,
        two = false;
      PRODUCT.fields.forEach(f => {
        const s = r.st[f.id];
        if (!f.values || s == null) return;
        [].concat(s).forEach(id => {
          const v = f.values.find(v => v.id === id);
          if (!v) return;
          const m = !wh && v.title.match(SZ);
          if (m) {
            const k = m[3] === 'см' ? 10 : 1;
            wh = [parseFloat(m[1].replace(',', '.')) * k, parseFloat(m[2].replace(',', '.')) * k];
          }
          if (/4\+4|двусторон|1\+1/i.test(v.title)) two = true;
        });
      });
      $('prep').hidden = !wh;
      r.wh = wh;
      if (wh) {
        const [w, hh] = wh;
        szFile.textContent = `Размер файла ${w + 6} × ${hh + 6} мм`;
        window.copyTpl && copyTpl(w, hh);
        szTrim.textContent = `После резки ${w} × ${hh} мм`;
        {
          const b = Math.max(3, Math.max(w, hh) * 0.05);
          schemeSvg.setAttribute('viewBox', `0 0 ${w + 2 * b} ${hh + 2 * b}`);
          schemeSvg.innerHTML = `<rect class="s-bleed" width="${w + 2 * b}" height="${hh + 2 * b}"/><rect class="s-trim" x="${b}" y="${b}" width="${w}" height="${hh}"/><rect class="s-safe" x="${2 * b}" y="${2 * b}" width="${w - 2 * b}" height="${hh - 2 * b}"/>`;
        } 
        pages.textContent = two ? 'Две страницы: лицо и оборот' : 'Одна страница';
      }
      const need = fileNeed(r),
        md = r.st.mode || 'upload',
        [t, h] = need === 'none' ? ['В корзину', '#'] : need === 'file' ? ['Загрузить файл', '#'] : CTA[md];
      cta.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${need === 'none' ? CI.cart : CI[md]}</svg>${t}`;
      cta.href = h;
      delete cta.dataset.ct;
      cta.dataset.need = need;
      paintErr(r);
    }),
  );
  function paintErr(r) {
    const bad = ERR === 'net' || ERR === 'calc';
    old.hidden = disc.hidden = bad;
    $('prBox').hidden = bad;
    per.classList.toggle('buy-err', bad);
    if (!bad) return;
    price.textContent = '—';
    const sel = PRODUCT.fields
      .filter(f => f.values && calcEl.querySelector(`[data-id="${f.id}"]`))
      .map(f => {
        const v = []
          .concat(r.st[f.id])
          .map(id => f.values.find(v => v.id === id)?.title)
          .filter(Boolean);
        return v.length ? f.title + ': ' + v.join(', ') : '';
      })
      .filter(Boolean);
    toMgr(PDP.name + '. ' + [...sel, 'Тираж: ' + r.q + ' ' + PRODUCT.unit].join('; ') + '. ');
    per.innerHTML =
      ERR === 'net'
        ? '<b>Не получилось посчитать цену</b>Проверьте интернет и попробуйте ещё раз. Или отправьте менеджеру, он посчитает сам.<button class="btn btn-g btn-sm" type="button" id="reCalc">Посчитать ещё раз</button>'
        : '<b>Этот вариант онлайн не считается</b>Менеджер посчитает вручную, выбранные параметры передадим в заявке.';
    $('reCalc')?.addEventListener('click', () => {
      ERR = null;
      onR(last);
    });
  }
  
  const item = mk => {
    const r = last,
      sel = PRODUCT.fields
        .filter(f => f.values && calcEl.querySelector(`[data-id="${f.id}"]`) && f.id !== 'mode')
        .map(f =>
          []
            .concat(r.st[f.id])
            .map(id => f.values.find(v => v.id === id)?.title)
            .filter(Boolean)
            .join(', '),
        )
        .filter(v => v && !/^(нет|без)$/i.test(v))
        .slice(0, 3);
    return {
      img: [...sl.querySelectorAll('img')].map(i => i.getAttribute('src') && i.src).find(Boolean) || PDP.gal?.[0] || '',
      n: PDP.name,
      p: [...sel, r.q + ' ' + PRODUCT.unit].join(' · '),
      f: rows(),
      pr: Math.round(r.fin),
      old: r.full > r.fin ? Math.round(r.full) : 0,
      mk,
      when: (r.ready || '').replace(/^Печать /, ''),
      print: 1,
      edit: location.pathname.replace(/^\//, '') + '?cfg=' + encodeURIComponent(JSON.stringify(r.st)),
      acc: PDP.name.toLowerCase(),
      sec: ((PDP.crumbs && PDP.crumbs[0]) || [])[0],
      w: r.wh?.[0],
      h: r.wh?.[1],
    };
  };
  const rows = () => {
    const r = last,
      R = PRODUCT.fields
        .filter(f => f.values && calcEl.querySelector(`[data-id="${f.id}"]`) && f.id !== 'mode')
        .map(f => [
          f.title,
          []
            .concat(r.st[f.id])
            .map(id => f.values.find(v => v.id === id)?.title)
            .filter(Boolean)
            .join(', '),
        ])
        .filter(([k, v]) => v && !/^(нет|без)$/i.test(v));
    if (!R.some(([k, v]) => /\d\s*(ч(?![а-яё])|час|дн)/.test(v)) && last.ready)
      R.push(['Срок', last.ready.replace(/^Печать /, '')]);
    R.push(['Тираж', r.q + ' ' + PRODUCT.unit]);
    return R;
  };
  const added = x => {
    const n = Cart.add(x);
    Sheet.open(
      'Добавили в корзину',
      `<div class="up up-add"><div class="up-it"><img src="${E(x.img)}" alt="" width="56" height="56"><div class="up-ih"><b>${E(x.n)}</b><span>${x.pr.toLocaleString('ru-RU')} ₽</span></div></div><ul class="up-req">${rows()
        .map(([k, v]) => `<li><span>${E(k)}</span><b>${E(v)}</b></li>`)
        .join(
          '',
        )}</ul>${x.mk === 'none' ? '' : `<p class="up-n2">${x.mk === 'design' ? 'Макет сделает наш дизайнер. Цену дизайна менеджер назовёт до оплаты' : x.mk === 'wait' ? 'Макет загрузите из корзины, когда он будет готов' : 'Макет посмотрит менеджер перед печатью, бесплатно'}</p>`}
    <div class="btns"><a class="btn btn-p" href="cart.html#checkout" data-goal="btn_cart_checkout">Оформить заказ</a><button type="button" class="btn btn-g" data-more>Продолжить покупки</button></div></div>`,
    ).querySelector('[data-more]').onclick = () => Sheet.shut(() => window.cartTip && cartTip());
  };
  cta.addEventListener('click', e => {
    if (cta.dataset.ct || !last) return;
    const m = last.st.mode || 'upload';
    goal('order_button_type_' + ({ upload: 'model', editor: 'editor', design: 'design' }[m] || 'model'));
    if (m === 'design') {
      e.preventDefault();
      added({ ...item('design') });
      return;
    }
    if (m === 'editor' && PDP.ed) {
      e.preventDefault();
      open('https://x.copy.ru/printing/' + PDP.ed + '/', '_blank', 'noopener');
      return;
    }
    if (m !== 'upload') {
      e.preventDefault();
      location.href = fo.replace(
        encodeURIComponent(': '),
        encodeURIComponent(m === 'editor' ? ': хочу собрать макет в редакторе. ' : ': нужен дизайн макета. '),
      );
      return;
    }
    if (cta.dataset.need === 'none') {
      e.preventDefault();
      added(item('none'));
      return;
    }
    e.preventDefault();
    const x = item('ok');
    Upl.open({
      n: x.n,
      w: x.w || 0,
      h: x.h || 0,
      done: u => added({ ...x, mk: u.warn ? 'chk' : 'ok' }),
      later: () => added({ ...x, mk: 'wait' }),
    });
  });
} else {
  $('calcBox').remove();
  $('prBox').remove();
  per.remove();
  $('prep').remove();
  document.querySelector('.way[data-ct="fast"]')?.remove();
  {
    const w = document.querySelector('.way[data-ct="ctr"] span');
    if (w) w.innerHTML = '<b>Закажите в копицентре</b><small>Оформим заказ на месте</small>';
  }
  leadForm();
  readyAt.textContent = 'Цену и срок назовёт менеджер';
  readySub.textContent = 'обычно в течение часа в рабочее время';
  $('steps').innerHTML = [
    ['Оставьте заявку', 'Опишите задачу, приложите макет или пример. Можно без точного названия услуги.'],
    ['Менеджер свяжется', 'Уточнит детали, назовёт цену и срок.'],
    ['Оплатите', 'После того как согласуете заказ.'],
    ['Заберите или получите', 'В любом копицентре или доставкой.'],
  ]
    .map(([b, p], i) => `<div class="stp"><span class="n">0${i + 1}</span><b>${b}</b><p>${p}</p></div>`)
    .join('');
}
if (PDP.pf.length) {
  $('pf').dataset.need = (PDP.name || PDP.h1) + ' как в портфолио';
  $('pfL').innerHTML = PDP.pf
    .map(([t, u, im, ln, tn, tt, ph, w, h]) => {
      const i = `src="${im}" alt=""${w ? ` width="${w}" height="${h}"` : ''} loading="lazy" decoding="async"`;
      return `<a class="pf-i" href="${ln === undefined ? u : u.replace('https://copy.ru/portfolio/', 'portfolio/')}" data-tone="${tn || 'l'}" data-tt="${tt || 'l'}" data-ph="${(ph || [im]).join(' ')}"><img ${i}><i class="pf-t"><i class="pf-rw"><img class="pf-rf" ${i}></i><b>${E(t)}</b><span>${E(ln || '')}</span></i></a>`;
    })
    .join('');
} else {
  document.body.append($('pfD'));
  $('pf').remove();
}
const ALSO = [...PDP.subs, ...PDP.more].filter((x, i, A) => A.findIndex(y => y[1] === x[1]) === i);
if (PDP.seo || ALSO.length) {
  let [a, ...b] = PDP.seo.split(/(?=<h3>)/);
  if (!b.length) [a, ...b] = PDP.seo.split(/(?=<p>)/);
  const W = $('seoS').firstElementChild;
  if (ALSO.length) {
    const n = ALSO.length;
    W.insertAdjacentHTML(
      'afterbegin',
      `<div class="seo-also-t"><h2 class="seo-h">Ещё услуги</h2><nav class="hs hs-c no-ob${n > 6 ? ' c6' : ''}${n > 9 ? ' c9' : ''}${n > 12 ? ' c12' : ''}" aria-label="Ещё услуги">${ALSO.map(([t, u]) => `<a href="${u}"><b>${E(t)}</b></a>`).join('')}</nav>${n > 6 ? `<button type="button" class="btn btn-p also-more">Показать все ${n} ${n % 10 === 1 && n % 100 !== 11 ? 'услугу' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'услуги' : 'услуг'}</button>` : ''}</div>`,
    );
    W.querySelector('.also-more')?.addEventListener('click', e => {
      const nv = e.currentTarget.previousElementSibling,
        k = [...nv.children].filter(a => a.offsetParent).length;
      nv.classList.remove('c6', 'c9', 'c12');
      nv.children[k]?.focus();
      e.currentTarget.remove();
    });
  }
  if (PDP.seo)
    $('seo').innerHTML =
      `<h2 class="seo-h">${E(PDP.seoH)}</h2>${a || ''}` +
      (b.length ? `<details class="seo-more"><summary>Подробнее</summary>${b.join('')}</details>` : '');
  else $('seo').remove();
  W.classList.toggle('seo2', !!(ALSO.length && PDP.seo));
} else $('seoS').remove();



document.addEventListener('click', e => {
  const a = e.target.closest('a.way[data-ct="ctr"]'),
    h = document.getElementById('ccH');
  if (!a || !h) return;
  e.preventDefault();
  h.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-mode]');
  if (!a) return;
  e.preventDefault();
  const b = document.querySelector(`#calc .cf-o[data-f="mode"][data-v="${a.dataset.mode}"]`);
  b?.click();
  document.querySelector('.calc-h').scrollIntoView({ behavior: 'smooth' });
});
