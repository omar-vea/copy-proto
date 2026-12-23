

(function () {
  const NB = ' ';
  const fmt = n => Math.round(n).toLocaleString('ru-RU').replace(/\s/g, NB) + NB + '₽';
  const per = n =>
    (n < 10 ? n.toFixed(1).replace('.', ',') : Math.round(n).toLocaleString('ru-RU').replace(/\s/g, NB)) + '⁠₽';
  const esc = s =>
    String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const termSub = v =>
    v.hours
      ? 'за ' + hours(v.hours)
      : v.days
        ? v.days.join('–') + ' ' + (Math.max(...v.days) < 5 ? 'рабочих дня' : 'рабочих дней')
        : '';
  const hours = h =>
    h +
    ' ' +
    (h % 10 === 1 && h % 100 !== 11
      ? 'час'
      : h % 10 >= 2 && h % 10 <= 4 && (h % 100 < 12 || h % 100 > 14)
        ? 'часа'
        : 'часов');
  const CHEV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  function kindOf(f) {
    if (f.kind) return f.kind;
    if (f.hidden || f.select === 'hidden_frontend') return null;
    const v = f.values.filter(x => x.enabled !== false);
    if (!v.length) return null;
    if (f.select === 'option_with_field_text') return 'number';
    if (f.required && v.length === 1 && !f.multiple) return null;
    if (f.multiple || (f.select === 'radio_checkbox' && v.length > 1)) return 'checks';
    if (v.length === 1) return 'switch';
    const n = v.length + (f.required ? 0 : 1);
    const want = f.view || VIEW[f.select];
    const seg =
      n >= 2 &&
      n <= 4 &&
      !v.some(x => x.image) &&
      [...v.map(x => x.short || x.title), ...(f.required ? [] : [f.noneLabel || 'Без'])].every(t => t.length <= SEG[n]);

    if (pics(f, v) && v.length >= 3 && v.length <= 12 && want !== 'seg') return 'pics';
    if (want === 'list' || n > 6) return 'list';
    if (want === 'seg' && seg) return 'seg';
    if (!want && seg && !v.some(x => x.comment)) return 'seg';
    return 'tiles';
  }
  const pics = (f, v) =>
    f.required &&
    !f.multiple &&
    v.length >= 2 &&
    v.every(x => x.image && !x.comment && !(x.imageW / x.imageH >= 1.5) && !/\d/.test(x.title)) &&
    new Set(v.map(x => x.image)).size === v.length;
  const COLS = n => (n <= 5 ? n : Math.ceil(n / Math.ceil(n / 5)));
  const VIEW = { radiobox: 'seg', carousel: 'tiles', select_block: 'list' };
  const SEG = { 2: 18, 3: 12, 4: 8 };
  const SWT = u => /(^|\/)img\/mat\//.test(u || '');
  const CLR = {
    белый: 'wh',
    чёрный: 'bk',
    черный: 'bk',
    красный: 'rd',
    бордовый: 'bd',
    розовый: 'pk',
    оранжевый: 'or',
    жёлтый: 'yl',
    желтый: 'yl',
    салатовый: 'lm',
    зелёный: 'gn',
    зеленый: 'gn',
    голубой: 'lb',
    синий: 'bl',
    фиолетовый: 'vi',
    серый: 'gr',
    коричневый: 'br',
  };
  const dot = v =>
    !v.image && CLR[String(v.title).trim().toLowerCase()]
      ? `<i class="cf-dot" data-c="${CLR[String(v.title).trim().toLowerCase()]}" aria-hidden="true"></i>`
      : '';
  const pic = v =>
    v.image
      ? `<span class="cf-ph${SWT(v.image) ? ' sw' : ''}" data-zoom="${SWT(v.image) && !v.zoom ? '' : esc(v.zoom || v.image)}" title="${SWT(v.image) ? 'Подробнее' : 'Увеличить'}"><img src="${esc(v.image)}" alt="" loading="lazy"></span>`
      : '';
  const wide = v => v.image && (v.scheme || v.imageW / v.imageH >= 1.5);
  const picT = v =>
    wide(v)
      ? `<span class="cf-ph w" data-zoom="${esc(v.zoom || v.image)}" title="Увеличить"><img src="${esc(v.image)}" alt="" loading="lazy"></span>`
      : pic(v);
  const OK = '<svg class="cf-ok" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const NONE = 'none';
  const vars = n =>
    n +
    ' ' +
    (n % 10 === 1 && n % 100 !== 11
      ? 'вариант'
      : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)
        ? 'варианта'
        : 'вариантов');
  
  const SW = {};
  const sv = (f, x) => (x === true ? SW[f] : x === false ? undefined : x);
  const ok = (w, st) =>
    !w ||
    (w.any
      ? w.any.some(g => Object.entries(g).every(([f, v]) => [].concat(st[f]).some(x => v.includes(sv(f, x)))))
      : [].concat(st[w.f]).some(x => w.v.includes(sv(w.f, x))));
  function view(f, st) {
    if (!ok(f.when, st)) return null;
    return f.values ? { ...f, values: f.values.filter(v => ok(v.when, st)) } : f;
  }
  const opts = f => {
    const v = f.values.filter(x => x.enabled !== false);
    return f.required || !['tiles', 'list', 'seg'].includes(kindOf(f)) || v.some(x => /^(нет|без)(\s|$)/i.test(x.title))
      ? v
      :  [
          { id: NONE, title: f.noneLabel || 'Без' },
          ...v,
        ];
  };

  function initState(p) {
    const st = {};
    p.fields.forEach(f => {
      const k = kindOf(f);
      if (!k) return;
      if (k === 'qty') st[f.id] = f.def ?? f.tiles[0];
      else if (k === 'number') st[f.id] = f.def ?? f.min ?? 1;
      else if (k === 'size')
        st[f.id] = { v: (f.values.find(x => x.selected) || f.values[0]).id, w: f.def?.w ?? 90, h: f.def?.h ?? 50 };
      else if (k === 'checks') st[f.id] = f.values.filter(x => x.selected).map(x => x.id);
      else if (k === 'switch') {
        SW[f.id] = f.values[0].id;
        st[f.id] = !!f.values[0].selected;
      } else {
        const s = f.values.find(x => x.selected && x.enabled !== false);
        st[f.id] = s ? s.id : opts(f)[0].id;
      }
    });
    return st;
  }

  function price(p, st, q) {
    const fields = p.fields.map(f => view(f, st)).filter(Boolean);
    const qf = p.fields.find(f => f.kind === 'qty');
    q = q ?? st[qf.id];
    const steps = Object.keys(qf.prices)
      .map(Number)
      .sort((a, b) => a - b);
    let k = steps.filter(s => s <= q).pop() ?? steps[0];
    let base = (qf.prices[k] / k) * q,
      add = 0,
      fixed = 0;
    fields.forEach(f => {
      const k = kindOf(f),
        s = st[f.id];
      if (!k || k === 'qty') return;
      const pick =
        k === 'checks'
          ? f.values.filter(v => s.includes(v.id))
          : k === 'switch'
            ? s
              ? [f.values[0]]
              : []
            : k === 'number'
              ? []
              : k === 'size'
                ? [f.values.find(v => v.id === s.v)].filter(Boolean)
                : [f.values.find(v => v.id === s)].filter(Boolean);
      pick.forEach(v => {
        if (v.mult) base *= v.mult;
        if (v.add) add += v.add * q;
        if (v.fixed) fixed += v.fixed;
      });
      if (k === 'number' && f.add) add += f.add * s;
      if (k === 'size' && s.v === 'custom' && f.areaRate) base *= Math.max(1, (s.w * s.h) / (f.baseArea || 4500));
    });
    return base + add + fixed;
  }

  const TY = t =>
    typeof t !== 'string'
      ? t
      : t
          .replace(/"([^"]+)"/g, '«$1»')
          .replace(/(\d)\s?[xхXХ]\s?(\d)/g, '$1×$2')
          .replace(/(^|[^а-яё])([Чч])ерн(?=(ый|ая|ое|ые|ого|ой|ую|ым|о-))/g, '$1$2ёрн')
          .replace(/(^|[^а-яё])([Пп])лен(?=(к|очн))/g, '$1$2лён')
          .replace(/(^|[^а-яё])([Зз])елен(?=(ый|ая|ое|ые|ого|ой))/g, '$1$2елён')
          .replace(/(^|[^а-яё])([Жж])елт(?=(ый|ая|ое|ые|ого|ой))/g, '$1$2ёлт');
  const tyP = p => {
    if (p._ty) return;
    p._ty = 1;
    (p.fields || []).forEach(f => {
      f.title = TY(f.title);
      (f.values || []).forEach(v => {
        v.title = TY(v.title);
        v.comment = TY(v.comment);
        if (v.short) v.short = TY(v.short);
      });
    });
  };
  function mount(root, p, onChange) {
    tyP(p);
    const st = initState(p);
    {
      const c = new URLSearchParams(location.search).get('cfg');
      if (c)
        try {
          const o = JSON.parse(c);
          const ok = v =>
            typeof v === 'number'
              ? isFinite(v)
              : typeof v === 'boolean' ||
                (typeof v === 'string'
                  ? /^[\w.-]{0,64}$/.test(v)
                  : v && typeof v === 'object' && Object.values(v).every(ok));
          for (const k in o) if (k in st && typeof o[k] === typeof st[k] && ok(o[k])) st[k] = o[k];
        } catch (e) {}
    }
    let open = null,
      qCustom = false,
      shown = null,
      fresh = new Set(),
      grpOn = new Set();
    const GSM = /\s+(\d+\s?г\u2060?\/\u2060?м²)$/;
    const DIM = /^(.+?)\s*\((\d+)\s*[xх×]\s*(\d+)\s*мм\)$/i;
    const split = v => {
      const d = !v.comment && v.title.match(DIM);
      if (d) return { ...v, title: d[1], comment: `${d[2]}×${d[3]} мм` };
      const m = v.title.match(GSM);
      return m && !v.comment && v.title.length > m[0].length
        ? { ...v, title: v.title.slice(0, -m[0].length), comment: m[1] }
        : v;
    };
    const dims = t => {
      const m = String(t).match(/(\d+(?:[.,]\d+)?)\s*[×xхXХ*]\s*(\d+(?:[.,]\d+)?)/);
      return m ? [+m[1].replace(',', '.'), +m[2].replace(',', '.')] : null;
    };
    function shape(f, v) {
      const d = dims(v.title);
      if (!d) return '';
      const all = f.values.map(x => dims(x.title)).filter(Boolean);
      if (f.ref) all.push([f.ref.w, f.ref.h]);
      const W = Math.max(...all.filter((a, k) => !f.ref || k < all.length - 1).map(a => a[0])),
        H = Math.max(...all.map(a => a[1])),
        p = 1.5,
        g = W * 0.1,
        VW = W + (f.ref ? g + f.ref.w : 0);
      return `<span class="cf-sh"><svg viewBox="0 0 ${VW + 2 * p} ${H + 2 * p}" aria-hidden="true"><rect class="cf-shc" x="${p}" y="${p + H - d[1]}" width="${d[0]}" height="${d[1]}" rx="1"/>${f.ref ? `<rect class="cf-shr" x="${p + W + g}" y="${p + H - f.ref.h}" width="${f.ref.w}" height="${f.ref.h}" rx="${Math.min(3, f.ref.w * 0.04)}"/>` : ''}</svg></span>`;
    }
    const side = on =>
      `<svg viewBox="0 0 90 50" aria-hidden="true"><rect class="cf-shc" x="1" y="1" width="88" height="48" rx="2"/>${on ? '<rect class="cf-shi" x="10" y="12" width="30" height="7" rx="1"/><rect class="cf-shi" x="10" y="27" width="50" height="4" rx="1"/><rect class="cf-shi" x="10" y="35" width="40" height="4" rx="1"/>' : ''}</svg>`;
    const NOSH = true;
    const isShape = f =>
      !NOSH && (f.shape ?? (!!f.values && f.values.length > 1 && f.values.every(v => dims(v.title))));
    const sidesOf = (f, v) => {
      if (NOSH) return 0;
      if (v.sides != null) return v.sides;
      if (!/печат|цветност|красочност/i.test(f.title)) return 0;
      const t = v.title + ' ' + (v.comment || '');
      return /двух?сторон|с двух сторон/i.test(t) ? 2 : /односторон|с одной стороны/i.test(t) ? 1 : 0;
    };
    const sides = (f, v) => {
      const n = sidesOf(f, v);
      return n ? `<span class="cf-sh">${side(1)}${side(n > 1)}</span>` : '';
    };
    const tip = t => t && !/₽/.test(t) && t.length > 60,
      TIP =
        '<span class="cf-i" data-zoom="" role="button" aria-label="Подробнее" title="Подробнее"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.01"/></svg></span>';
    const glue = (s, i) =>
      i
        ? s.replace(/((?:\d[\d,.]*\s)?\S+)$/, (m, w) => '<span class="cf-nw">' + w.replace(/\s/, NB) + i + '</span>')
        : s;
    const tile = (f, v0, on, sub0) => {
      const v = split(v0),
        sub = sub0 ?? v.comment;
      return `<button type="button" class="cf-o${v.image ? ' ph' : ''}${isShape(f) || sidesOf(f, v) ? ' sh' : ''}" role="radio" aria-checked="${on}" data-f="${f.id}" data-v="${v.id}"${v0.hint ? ` data-hint="${esc(v0.hint)}"` : ''}>${isShape(f) ? shape(f, v0) : sidesOf(f, v) ? sides(f, v) : picT(v)}<span><b class="cf-t">${glue(esc(v.title), tip(sub) || v0.hint ? TIP : '')}</b>${sub ? `<small class="${/^[\d+]/.test(sub) && /₽/.test(sub) ? 'm' : tip(sub) ? 'cf-tip' : ''}">${sub}</small>` : ''}</span>${OK}</button>`;
    };
    const num = (f, val, cls = '') =>
      `<div class="cf-num ${cls}"><button type="button" data-dec="${f.id}" aria-label="Меньше" ${val <= (f.min ?? 1) ? 'disabled' : ''}>−</button><label><input type="number" inputmode="numeric" data-n="${f.id}" value="${val}" min="${f.min ?? 1}" ${f.max ? `max="${f.max}"` : ''} step="${f.step ?? 1}" aria-label="${esc(f.title)}">${f.unit ? `<em>${esc(f.unit)}</em>` : ''}</label><button type="button" data-inc="${f.id}" aria-label="Больше" ${f.max && val >= f.max ? 'disabled' : ''}>+</button></div>`;
    const lim = f =>
      f.min != null && f.max ? `от ${f.min} до ${f.max}` : f.min != null ? `от ${f.min}` : f.max ? `до ${f.max}` : '';
    function field(f) {
      const k = kindOf(f),
        s = st[f.id];
      if (!k) return '';
      const H = f.help
        ? (() => {
            const t = esc(f.help.t),
              i = t.lastIndexOf(' ');
            return `<a class="cf-help lnk lnk-sm" href="${esc(f.help.href)}" target="_blank" rel="noopener">${t.slice(0, i + 1)}<span class="lnk-e">${t.slice(i + 1)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></span></a>`;
          })()
        : '';
      const RF = isShape(f) && f.ref ? `<span class="cf-refl"><i></i>${esc(f.ref.title)}</span>` : '';
      const L = (extra = '') =>
        `<div class="cf-l">${esc(f.title)}${H || RF || (extra ? `<span>${extra}</span>` : '')}</div>`;
      if (k === 'pics') {
        const o = opts(f),
          cur = o.find(v => v.id === s);
        return `<div class="cf-g"><div class="cf-l"><span class="cf-lt">${esc(f.title)}${cur ? `: <i>${esc(cur.title)}</i>` : ''}</span>${H}</div><div class="cf-pics" data-c="${COLS(o.length)}" role="radiogroup" aria-label="${esc(f.title)}">${o.map(v => `<button type="button" class="cf-o cf-pic" role="radio" aria-checked="${v.id === s}" data-f="${f.id}" data-v="${v.id}" title="${esc(v.title)}"><img src="${esc(v.image)}" alt="" loading="lazy"><span class="vh">${esc(v.title)}</span><span class="cf-zm" data-zoom="${esc(v.zoom || v.image)}" role="button" aria-label="Увеличить"></span>${OK}</button>`).join('')}</div></div>`;
      }
      if (k === 'tiles') {
        const o = opts(f),
          c3 = o.length % 3 === 0 && o.every(v => split(v).title.length <= 6 && !v.image);
        return `<div class="cf-g">${L()}<div class="cf-tiles" data-n="${o.length}"${c3 ? ' data-c="3"' : ''} role="radiogroup" aria-label="${esc(f.title)}">${o.map(v => tile(f, v, v.id === s)).join('')}</div></div>`;
      }
      if (k === 'seg') {
        const o = opts(f),
          c = o.find(v => v.id === s)?.comment,
          any = o.some(v => v.comment);
        return `<div class="cf-g">${L()}<div class="cf-seg" data-n="${o.length}" data-i="${o.findIndex(v => v.id === s)}" role="radiogroup" aria-label="${esc(f.title)}"><i class="cf-th" aria-hidden="true"></i>${o.map(v => `<button type="button" role="radio" aria-checked="${v.id === s}" data-f="${f.id}" data-v="${v.id}"${v.short ? ` aria-label="${esc(v.title)}"` : ''}>${esc(v.short || v.title)}</button>`).join('')}</div>${any && c ? `<p class="cf-hint">${esc(c)}</p>` : ''}</div>`;
      }
      if (k === 'list') {
        const v = opts(f).find(x => x.id === s);
        const o = open === String(f.id);
        return `<div class="cf-g">${L(vars(opts(f).length))}<div class="cf-sel"><button type="button" class="cf-f" aria-haspopup="listbox" aria-expanded="${o}" data-open="${f.id}">${pic(v)}${dot(v)}<span>${esc(v.title)}${v.comment ? `<small>${esc(v.comment)}</small>` : ''}</span>${CHEV}</button>
        <div class="cf-dim" data-close ${o ? '' : 'hidden'}></div><div class="cf-pop" role="dialog" aria-label="${esc(f.title)}" ${o ? '' : 'hidden'}><div class="cf-hd"><span class="cf-gl" aria-hidden="true"><i></i><i></i><i></i><i></i></span><h3>${esc(f.title)}</h3><button type="button" class="xb cf-x" data-close aria-label="Закрыть"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="cf-ls" role="listbox" aria-label="${esc(f.title)}">${opts(
          f,
        )
          .map(
            x =>
              `<button type="button" class="cf-r" role="option" aria-selected="${x.id === s}" data-f="${f.id}" data-v="${x.id}">${pic(x)}${dot(x)}<span>${esc(x.title)}${x.comment ? `<small>${esc(x.comment)}</small>` : ''}</span>${OK}</button>`,
          )
          .join('')}</div></div></div></div>`;
      }
      if (k === 'switch') {
        const v = f.values[0],
          d =
            Math.round(price(p, { ...st, [f.id]: true }) * (1 - (p.online || 0))) -
            Math.round(
              price(p, { ...st, [f.id]: false }) * (1 - (p.online || 0)),
            ); 
        return `<div class="cf-g"><button type="button" class="cf-sw" role="switch" aria-checked="${s}" data-sw="${f.id}"><span>${esc(f.title)}${v.comment ? `<small>${esc(v.comment)}</small>` : ''}</span>${d > 0 ? `<b>+${fmt(d)}</b>` : ''}<i></i></button></div>`;
      }
      if (k === 'checks') {
        const full = f.max && s.length >= f.max;
        return `<div class="cf-g">${L(f.max ? `до ${f.max}` : 'можно несколько')}<div class="cf-tiles" data-n="${f.values.filter(v => v.enabled !== false).length}" role="group" aria-label="${esc(f.title)}">${f.values
          .filter(v => v.enabled !== false)
          .map(v => {
            const on = s.includes(v.id);
            return tile(f, v, on)
              .replace('role="radio"', 'role="checkbox"')
              .replace(' data-f="', `${full && !on ? ' disabled' : ''} data-c="`);
          })
          .join('')}</div></div>`;
      }
      if (k === 'number') return `<div class="cf-g">${L(lim(f))}${num(f, s)}</div>`;
      if (k === 'qty') {
        const custom = qCustom || !f.tiles.includes(s);
        return `<div class="cf-g">${L(p.unit === 'шт' ? '' : esc(p.unit))}<div class="cf-qty" role="radiogroup" aria-label="${esc(f.title)}">${(() => {
          const pu = f.tiles.map(n => per((price(p, st, n) * (1 - (p.online || 0))) / n) + '/' + p.unit),
            same =
              new Set(pu).size ===
              1; 
          return f.tiles.map((n, i) => tile(f, { id: n, title: String(n) }, n === s, same ? '' : pu[i])).join('');
        })()}${tile(f, { id: 'custom', title: 'Другой' }, custom, custom ? String(s) : '')}</div>
        ${custom ? `<div class="cf-sub${fresh.has('sub') ? ' cf-in' : ''}">${num({ ...f, title: 'Тираж' }, s)}<p class="cf-hint">${lim(f)}${f.step > 1 ? `, шаг ${f.step}` : ''}</p></div>` : ''}</div>`;
      }
      if (k === 'size') {
        const c = s.v === 'custom';
        return `<div class="cf-g">${L()}<div class="cf-tiles" data-n="${f.values.length + 1}" role="radiogroup" aria-label="${esc(f.title)}">${[...f.values, { id: 'custom', title: 'Свой размер' }].map(v => tile(f, v, v.id === s.v)).join('')}</div>
        ${c ? `<div class="cf-sub cf-wh${fresh.has('sub') ? ' cf-in' : ''}">${num({ id: f.id + '.w', title: 'Ширина', unit: 'мм', min: f.minW, max: f.maxW }, s.w)}<span>×</span>${num({ id: f.id + '.h', title: 'Высота', unit: 'мм', min: f.minH, max: f.maxH }, s.h)}</div><p class="cf-hint">Ширина от ${f.minW} до ${f.maxW} мм, высота от ${f.minH} до ${f.maxH} мм</p>` : ''}</div>`;
      }
      if (k === 'term') {
        const vs = f.values.filter(v => v.enabled !== false);
        if (vs.length < 2) return '';
        const pr = vs.map(v => Math.round(price(p, { ...st, [f.id]: v.id }) * (1 - (p.online || 0)))),
          base = Math.min(...pr);
        return `<div class="cf-g">${L()}<div class="cf-tiles" data-n="${vs.length}" role="radiogroup" aria-label="${esc(f.title)}">${vs
          .map((v, i) => {
            const T = x => (x.hours || x.days ? (x.mult ? 'Срочно' : 'Обычно') : x.title),
              dup = vs.filter(x => T(x) === T(v)).length > 1 && termSub(v);
            return tile(
              f,
              { id: v.id, title: dup ? termSub(v).replace(/^./, c => c.toUpperCase()) : T(v) },
              v.id === s,
              [dup ? '' : termSub(v), pr[i] - base >= 1 ? '+' + fmt(pr[i] - base) : ''].filter(Boolean).join(', '),
            );
          })
          .join('')}</div></div>`;
      }
      return '';
    }
    function result() {
      const qf = p.fields.find(f => f.kind === 'qty'),
        t = p.fields.find(f => f.kind === 'term');
      const tv = t && (t.values.find(v => v.id === st[t.id]) || t.values[0]);
      const H = v => v.hours || (v.days ? Math.max(...v.days) * 24 : 0),
        fast = t && t.values.filter(H).sort((a, b) => H(a) - H(b))[0];
      const ready = !tv
        ? ''
        : tv.hours || tv.days
          ? fast && H(fast) < H(tv)
            ? 'Печать ' + termSub(tv) + ', срочно ' + termSub(fast)
            : 'Печать ' + termSub(tv) + ' после оплаты'
          : 'Срок: ' + tv.title;
      const readySub = 'оплата после подтверждения заказа менеджером';
      if (!qf) return { st, ready, readySub };
      const q = st[qf.id];
      const full = price(p, st),
        fin = full * (1 - (p.online || 0));
      return { st, q, full, fin, per: fin / q, ready, readySub, fmt, per1: per };
    }
    function fix() {
      p.fields.forEach(f => {
        const v = view(f, st),
          k = v && kindOf(v);
        if (!k || !['tiles', 'list', 'seg', 'pics'].includes(k)) return;
        const o = opts(v);
        if (!o.some(x => x.id === st[f.id])) st[f.id] = (o.find(x => x.selected) || o[0]).id;
      });
    }
    function leave() {
      if (!shown || matchMedia('(prefers-reduced-motion:reduce)').matches) return false;
      fix();
      const vis = p.fields.map(f => view(f, st)).filter(Boolean),
        t = new Set(vis.map(f => f.title));
      const gone = [...shown]
        .filter(id => !vis.some(f => f.id === id) && !t.has(F(id)?.title))
        .map(id => root.querySelector(`.cf-g[data-id="${id}"]`))
        .filter(Boolean);
      if (!gone.length) return false;
      gone.forEach(g => g.classList.add('cf-out'));
      setTimeout(render, 200);
      return true;
    }
    const fit = () => {
      window.COPY_TYPO?.(root);
      root.querySelectorAll('.cf-tiles').forEach(g => {
        const ss = [...g.querySelectorAll('.cf-o small:not(.m):not(.cf-tip)')];
        if (!ss.some(s => s.scrollHeight > s.clientHeight + 1)) return;
        ss.forEach(s => {
          s.classList.add('cf-tip');
          const t = s.parentNode.querySelector('.cf-t');
          t ? (t.innerHTML = glue(t.innerHTML, TIP)) : s.insertAdjacentHTML('beforebegin', TIP);
        });
      });
      root.querySelectorAll('.cf-tiles').forEach(g => {
        if (
          [...g.querySelectorAll('.cf-o .cf-nw')].some(w => {
            const o = w.closest('.cf-o'),
              r = o.getBoundingClientRect();
            return w.getBoundingClientRect().right > r.right - parseFloat(getComputedStyle(o).paddingRight) + 1;
          })
        )
          g.classList.add('cf-one');
      });
    };
    let rw = innerWidth,
      rt;
    addEventListener(
      'resize',
      () => {
        if (innerWidth === rw) return;
        rw = innerWidth;
        clearTimeout(rt);
        rt = setTimeout(() => render(), 150);
      },
      { passive: true },
    );
    if (document.readyState !== 'complete') addEventListener('load', () => render(), { once: true });
    document.fonts?.ready.then(() => render());
    function render() {
      fix();
      const vis = p.fields.map(f => view(f, st)).filter(Boolean);
      const anyF = w => {
        const k = w?.any && [...new Set(w.any.flatMap(Object.keys))];
        return k?.length === 1 ? +k[0] : null;
      };
      const dep = f =>
        f.when?.f ??
        anyF(f.when) ??
        (f.values?.length && f.values.every(v => v.when && v.when.f === f.values[0].when?.f)
          ? f.values[0].when.f
          : null);
      const par = new Set(p.fields.map(dep).filter(id => id != null && !F(id)?.kind));
      const out = [];
      vis.forEach(f => {
        let h = field(f);
        if (!h) return;
        const d = dep(p.fields.find(x => x.id === f.id));
        const c = [d != null && 'cf-dep', shown && !shown.has(f.id) && 'cf-in'].filter(Boolean).join(' ');
        h = h.replace('<div class="cf-g"', `<div data-id="${f.id}" class="cf-g${c ? ' ' + c : ''}"`);
        const prev = out.at(-1);
        if (d != null && prev && prev.ids.includes(d)) {
          prev.h += h;
          prev.ids.push(f.id);
        } else out.push({ h, ids: [f.id], grp: par.has(f.id) });
      });
      const ae = root.contains(document.activeElement) && document.activeElement,
        key =
          ae &&
          ['f', 'v', 'sw', 'c', 'open']
            .map(k => (ae.dataset[k] != null ? `[data-${k}="${ae.dataset[k]}"]` : ''))
            .join('');
      const on = new Set(out.filter(o => o.grp && o.ids.length > 1).map(o => o.ids[0]));
      const H = new Map(
        [...root.querySelectorAll('.cf-grp')].map(g => [
          g.querySelector('.cf-g')?.dataset.id,
          [g.offsetHeight, g.classList.contains('on')],
        ]),
      );
      root.innerHTML = `<div class="cf">${out.map(o => (o.grp ? `<div class="cf-grp${on.has(o.ids[0]) ? ' on' : ''}" data-p="${o.ids[0]}">${o.h}</div>` : o.h)).join('')}</div>`;
      grpOn = on;
      root.querySelectorAll('[role="radiogroup"]').forEach(g => {
        const R = [...g.querySelectorAll('[role="radio"]')];
        const on = R.find(r => r.getAttribute('aria-checked') === 'true') || R[0];
        R.forEach(r => (r.tabIndex = r === on ? 0 : -1));
      });
      if (key) {
        const n = root.querySelector(key);
        n
          ? n.focus({ preventScroll: true })
          : root.querySelector('[role="radio"][tabindex="0"]')?.focus({ preventScroll: true });
      }
      fit();
      if (!matchMedia('(prefers-reduced-motion:reduce)').matches)
        root.querySelectorAll('.cf-grp').forEach(g => {
          const o = H.get(g.querySelector('.cf-g')?.dataset.id);
          if (!o) return;
          const n = g.offsetHeight,
            on1 = g.classList.contains('on');
          if (on1 && !o[1]) g.classList.add('cf-grp-in');
          if (o[1] && !on1) g.classList.add('cf-grp-off');
           if (
            Math.abs(n - o[0]) > 1
          ) {
            g.classList.add('cf-anim');
            g.animate([{ height: o[0] + 'px' }, { height: n + 'px' }], {
              duration: 380,
              easing: 'cubic-bezier(.2,.8,.2,1)',
            }).onfinish = () => g.classList.remove('cf-anim');
          }
        });
      shown = new Set(vis.map(f => f.id));
      fresh.clear();
      onChange && onChange(result());
    }
    function closePop(then) {
      const pop = root.querySelector('.cf-pop:not([hidden])');
      if (!pop || matchMedia('(prefers-reduced-motion:reduce)').matches) {
        open = null;
        then();
        return;
      }
      pop.classList.add('out');
      pop.previousElementSibling.classList.add('out');
      pop.parentElement.querySelector('.cf-f').setAttribute('aria-expanded', 'false');
      setTimeout(() => {
        open = null;
        then();
      }, 200);
    }
    const clamp = (f, n) => {
      n = Math.round(+n || 0);
      if (f.min != null) n = Math.max(f.min, n);
      if (f.max) n = Math.min(f.max, n);
      if (f.step > 1) n = Math.ceil(n / f.step) * f.step;
      return n;
    };
    const F = id => p.fields.find(f => String(f.id) === String(id));
    function setNum(key, val) {
      const [id, wh] = String(key).split('.');
      const f = F(id);
      if (wh) {
        st[f.id] = {
          ...st[f.id],
          [wh]: clamp({ min: wh === 'w' ? f.minW : f.minH, max: wh === 'w' ? f.maxW : f.maxH }, val),
        };
      } else st[f.id] = clamp(f, val);
      render();
    }
    root.addEventListener(
      'click',
      e => {
        const z = e.target.closest('[data-zoom]');
        if (!z) return;
        e.preventDefault();
        e.stopPropagation();
        const t = z.closest('[data-v],[data-open]');
        root.dispatchEvent(
          new CustomEvent('calc:zoom', {
            bubbles: true,
            detail: {
              src: z.dataset.zoom || t?.querySelector('[data-zoom]:not(.cf-i)')?.dataset.zoom || '',
              title: (
                t?.querySelector('.cf-t')?.textContent ||
                t?.querySelector('span:not(.cf-ph)')?.firstChild?.textContent ||
                ''
              ).trim(),
              text: t?.dataset.hint || t?.querySelector('small')?.textContent || '',
              pick: t?.dataset.v ? () => t.click() : null,
            },
          }),
        );
      },
      true,
    );
    root.addEventListener('click', e => {
      const b = e.target.closest('button,[data-close]');
      if (!b) return;
      const d = b.dataset;
      if ('close' in d) {
        closePop(render);
        return;
      }
      if (d.open) {
        if (open === d.open) {
          closePop(render);
          return;
        }
        open = d.open;
        render();
        if (open) {
          const sel = root.querySelector(`[data-open="${open}"]`).parentElement,
            pop = sel.querySelector('.cf-pop');
          if (matchMedia('(min-width:981px)').matches && pop) {
            const r = pop.getBoundingClientRect(),
              f = sel.getBoundingClientRect();
            if (r.bottom > innerHeight - 8) {
              if (f.top - 8 > r.height + 6) pop.classList.add('up');
              else scrollBy({ top: r.bottom - innerHeight + 16, behavior: 'smooth' });
            }
          }
          sel.querySelector('[aria-selected="true"]')?.focus({ focusVisible: e.detail === 0 });
        }
        return;
      }
      const later = () => (matchMedia('(prefers-reduced-motion:reduce)').matches ? render() : setTimeout(render, 280));
      if (d.sw) {
        st[d.sw] = !st[d.sw];
        b.setAttribute('aria-checked', st[d.sw]);
        if (!st[d.sw] && leave()) return;
        later();
        return;
      }
      if (d.c) {
        const s = st[d.c],
          v = isNaN(d.v) ? d.v : +d.v;
        st[d.c] = s.includes(v) ? s.filter(x => x !== v) : [...s, v];
        b.setAttribute('aria-checked', st[d.c].includes(v));
        later();
        return;
      }
      if (d.dec || d.inc) {
        const key = d.dec || d.inc,
          inp = root.querySelector(`[data-n="${key}"]`);
        const f = F(key.split('.')[0]);
        const step = key.includes('.') ? 1 : f.step || 1;
        setNum(key, +inp.value + (d.inc ? step : -step));
        return;
      }
      if (d.f && b.parentElement.classList.contains('cf-seg')) {
        const sg = b.parentElement,
          v = isNaN(d.v) ? d.v : +d.v;
        if (st[d.f] === v) return;
        st[d.f] = v;
        sg.dataset.i = [...sg.querySelectorAll('button')].indexOf(b);
        sg.querySelectorAll('button').forEach(x => x.setAttribute('aria-checked', x === b));
        if (!leave()) later();
        return;
      }
      if (d.f) {
        const f = view(F(d.f), st),
          k = kindOf(f),
          v = d.v === 'custom' || d.v === NONE || isNaN(d.v) ? d.v : +d.v;
        if (k === 'qty') {
          if (v === 'custom' && !qCustom) fresh.add('sub');
          qCustom = v === 'custom';
          if (!qCustom) st[f.id] = v;
        } else if (k === 'size') {
          if (v === 'custom' && st[f.id].v !== 'custom') fresh.add('sub');
          st[f.id] = { ...st[f.id], v };
        } else st[f.id] = v;
        if (k !== 'list' && leave()) return;
        if (k === 'list') {
          root.querySelectorAll(`.cf-r[data-f="${f.id}"]`).forEach(r => r.setAttribute('aria-selected', r === b));
          closePop(() => {
            render();
            root.querySelector(`[data-open="${f.id}"]`)?.focus();
          });
          return;
        }
        render();
      }
    });
    root.addEventListener('change', e => {
      const n = e.target.dataset.n;
      if (n) setNum(n, e.target.value);
    });
    root.addEventListener(
      'scroll',
      e => {
        const l = e.target;
        if (l.classList?.contains('cf-ls')) l.parentElement.classList.toggle('sc', l.scrollTop > 4);
      },
      true,
    );
    root.addEventListener('keydown', e => {
      const rb = e.target.closest?.('[role="radio"]'),
        rg = rb && rb.closest('[role="radiogroup"]');
      if (rg && /^Arrow(Right|Down|Left|Up)$/.test(e.key)) {
        const R = [...rg.querySelectorAll('[role="radio"]:not(:disabled)')];
        const i = R.indexOf(rb);
        if (i > -1) {
          e.preventDefault();
          const n = R[(i + (/Right|Down/.test(e.key) ? 1 : -1) + R.length) % R.length];
          n.focus();
          n.click();
        }
        return;
      }
      if (open && /^(ArrowDown|ArrowUp|Home|End)$/.test(e.key)) {
        const rs = [...root.querySelectorAll('.cf-pop:not([hidden]) .cf-r:not([disabled])')];
        if (rs.length) {
          e.preventDefault();
          const i = rs.indexOf(document.activeElement);
          const n =
            e.key === 'Home'
              ? 0
              : e.key === 'End'
                ? rs.length - 1
                : i < 0
                  ? 0
                  : Math.min(rs.length - 1, Math.max(0, i + (e.key === 'ArrowDown' ? 1 : -1)));
          rs[n].focus();
          rs[n].scrollIntoView({ block: 'nearest' });
        }
        return;
      }
      if (e.key === 'Tab' && open && matchMedia('(max-width:980px)').matches) {
        const pop = root.querySelector('.cf-pop:not([hidden])'),
          F = pop
            ? [...pop.querySelectorAll('button:not([disabled]),input:not([disabled])')].filter(
                x => x.getClientRects().length,
              )
            : [];
        if (F.length) {
          const i = F.indexOf(document.activeElement);
          if (e.shiftKey && i <= 0) {
            e.preventDefault();
            F.at(-1).focus();
          } else if (!e.shiftKey && (i < 0 || i === F.length - 1)) {
            e.preventDefault();
            F[0].focus();
          }
        }
        return;
      }
      if (e.key === 'Escape' && open) {
        const o = open;
        closePop(() => {
          render();
          root.querySelector(`[data-open="${o}"]`)?.focus();
        });
      }
    });
    root.addEventListener('animationend', e => {
      if (e.target.classList.contains('cf-g')) e.target.classList.remove('cf-in');
    });
    render();
    return { state: st, result, render };
  }
  window.Calc = { mount, kindOf, fmt };
})();
