{
  const $ = i => document.getElementById(i),
    E = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const P = new URLSearchParams(location.search),
    q = (P.get('s') || P.get('q') || '').trim().slice(0, 120);
  if (/^№?\s*\d{6,}(-\d{1,2}-\d{2})?$/.test(q))
    location.replace('status-zakaza/?order=' + encodeURIComponent(q.replace(/[^\d-]/g, '')));
  const C = window.COPY_CATALOG,
    IMG = Object.assign({}, (window.COPY_FULL || {}).img, window.COPY_IMG),
    B = C.base;
  let GI = null;
  const gim = u => {
    const m = /gifts\/catalog\/.*$/.exec(u);
    if (!m || !window.COPY_GIFTS) return '';
    GI = GI || new Map([...COPY_GIFTS.secs, ...COPY_GIFTS.groups].map(([, a, i]) => [a, i]));
    return GI.get(m[0]) || '';
  };
  const tile = x => {
    const gi = !IMG[x.p] && gim(x.u),
      im = IMG[x.p] || gi;
    return `<a href="${x.u}"><b>${E(x.t)}</b>${im ? `<img class="ob-w${gi ? ' ob-gift' : ''}" src="${im.startsWith('/') ? B + im : im}" alt="" loading="lazy" decoding="async">` : ''}</a>`;
  };
  const word = (n, a, b, c) => {
    n = Math.abs(n) % 100;
    const k = n % 10;
    return n > 10 && n < 20 ? c : k > 1 && k < 5 ? b : k === 1 ? a : c;
  };
  const chips = () => {
    const a = [...document.querySelectorAll('.hdr .qlinks a')].filter(x => !x.querySelector('svg'));
    if (!a.length) return;
    $('srXc').innerHTML = a.map(x => `<a href="${x.href}">${E(x.textContent)}</a>`).join('');
    $('srX').hidden = false;
  };
  const lead = t => {
    $('srL').innerHTML = t;
  };
  if (!q) {
    lead('Напишите, что нужно, в поле поиска наверху.');
    chips();
  } else {
    document.title = '«' + q + '» — поиск — COPY.RU';
    $('srH').textContent = '«' + q + '»';
    const fq = document.querySelector('.hdr .search');
    if (fq) fq.q.value = q;
    const ld = u =>
      new Promise(r => {
        const x = document.createElement('script');
        x.src = u;
        x.onload = x.onerror = r;
        document.head.append(x);
      });
    const giftCards = async gs => {
      let k = 0;
      const more = async () => {
        const part = gs.slice(k, k + 8);
        k += 8;
        if (!window.GIFTS) await ld('data/gifts.js?v=9884de8e');
        await Promise.all(
          [...new Set(part.map(g => g.u.split('/')[2]))].map(sl => ld(`data/gifts/${sl}.js?v=${GIFTS.vs?.[sl] || 1}`)),
        );
        if (!window.Gifts) await ld('gifts.js?v=6');
        $('srSg').insertAdjacentHTML(
          'beforeend',
          part
            .map(g => g.u.split('/').filter(Boolean).pop())
            .filter(x => GIFTS.items[x])
            .map(Gifts.card)
            .join(''),
        );
        $('srSm').hidden = k >= gs.length;
      };
      $('srSb').onclick = more;
      await more();
      $('srS').hidden = false;
    };
    copySearch(q, ({ top, cats, svc, fix, posts, rel, gifts: gs = [] }) => {
      if (gs.length) giftCards(gs);
      if (top.length) {
        $('srTop').innerHTML = top
          .map(
            x =>
              `<a class="lnk lnk-b" href="${x.u}"><span class="lnk-e">${E(x.t)}${x.m ? ' · ' + E(x.m) : ''}</span></a>`,
          )
          .join('');
        $('srTop').hidden = false;
      }
      if (posts.length) {
        const qq = encodeURIComponent(fix || q);
        $('srAg').innerHTML = posts
          .slice(0, 6)
          .map(p => COPY_POST(p))
          .join('');
        $('srAl').href = 'blog/?s=' + qq;
        $('srAl').innerHTML =
          'Статьи' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
        $('srA').hidden = false;
      }
      if (cats.length || svc.length || posts.length || gs.length) {
        if (fix) {
          $('srH').textContent = '«' + fix + '»';
          if (fq) fq.q.value = fix;
        }
        const c = [
          cats.length && `${cats.length} ${word(cats.length, 'раздел', 'раздела', 'разделов')}`,
          svc.length && `${svc.length} ${word(svc.length, 'услуга', 'услуги', 'услуг')}`,
          gs.length && `${gs.length} ${word(gs.length, 'сувенир', 'сувенира', 'сувениров')}`,
          posts.length && `${posts.length} ${word(posts.length, 'статья', 'статьи', 'статей')}`,
        ]
          .filter(Boolean)
          .join(' · ');
        lead((fix ? `Вы набрали «${E(q)}». ` : '') + c);
        if (cats.length) {
          $('srC').innerHTML = cats.map(x => `<a href="${x.u}">${E(x.t)}</a>`).join('');
          $('srC').hidden = false;
        }
        if (svc.length) {
          let k = 12;
          const put = () => {
            $('srG').innerHTML = svc.slice(0, k).map(tile).join('');
            $('srM').hidden = k >= svc.length;
          };
          $('srMb').onclick = () => {
            k += 12;
            put();
          };
          put();
          $('srG').hidden = false;
        }
        return;
      }
      if (top.length) {
        lead('');
        return;
      }
      lead('Ничего не нашли. Проверьте опечатку или опишите задачу в заявке, посчитаем.');
      $('srF').innerHTML = `<a class="btn btn-p" href="fast-order.html?q=${encodeURIComponent(q)}">Оформить заявку</a>`;
      $('srF').hidden = false;
      if (rel.length) {
        $('srRelG').innerHTML = rel.map(tile).join('');
        $('srRel').hidden = false;
      }
      chips();
    });
  }
}
