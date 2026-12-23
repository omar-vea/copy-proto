
(() => {
  const KEY = localStorage.getItem('dadata-key'),
    esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]),
    DEMO = {
      address: [
        'г Москва, ул Тверская',
        'г Москва, ул Мясницкая',
        'г Москва, Комсомольский пр-кт',
        'г Москва, ул Покрышкина',
        'г Москва, Ленинградский пр-кт',
        'г Москва, ул Арбат',
        'г Москва, ул Вавилова',
        'г Москва, Пресненский вал',
      ],
      party: [
        {
          n: 'ООО «ДЖЕНЕРАЛ МЕНЕДЖМЕНТ КОПИ.РУ»',
          inn: '7707283363',
          kpp: '772101001',
          a: 'г Москва, Рязанский пр-кт, д 10 стр 18',
        },
        { n: 'ООО «Демо-компания» (пример)', inn: '7700000001', kpp: '770001001', a: 'г Москва, ул Тверская, д 1' },
        { n: 'ИП Иванов Иван (пример)', inn: '770000000002', a: 'г Москва' },
      ],
    };
  function demo(kind, q) {
    const l = q.toLowerCase();
    if (kind === 'party')
      return DEMO.party
        .filter(p => (p.inn.startsWith(q.replace(/\D/g, '')) && /\d/.test(q)) || p.n.toLowerCase().includes(l))
        .map(p => ({ v: p.inn, t: p.n, s: `ИНН ${p.inn}${p.kpp ? ' · КПП ' + p.kpp : ''} · ${p.a}`, d: p }));
    const m = q.match(/\d+\S*$/),
      st = q
        .replace(/[\s,]*(д\.?\s*)?\d+\S*$/, '')
        .trim()
        .toLowerCase();
    return DEMO.address
      .filter(a => a.toLowerCase().includes(st))
      .slice(0, 5)
      .map(a => {
        const v = m ? `${a}, д ${m[0]}` : a;
        return { v: v + (m ? '' : ', '), t: v, s: '' };
      });
  }
  async function dadata(kind, q) {
    const r = await fetch(`https://suggestions.dadata.ru/suggestions/api/4_1/rs/suggest/${kind}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', Authorization: 'Token ' + KEY },
      body: JSON.stringify(
        kind === 'address'
          ? { query: q, count: 5, locations_boost: [{ kladr_id: '77' }] }
          : { query: q, count: 5, status: ['ACTIVE'] },
      ),
    });
    const j = await r.json();
    return (j.suggestions || []).map(x =>
      kind === 'party'
        ? {
            v: x.data.inn,
            t: x.value,
            s: `ИНН ${x.data.inn}${x.data.kpp ? ' · КПП ' + x.data.kpp : ''} · ${x.data.address?.value || ''}`,
            d: { n: x.value, inn: x.data.inn, kpp: x.data.kpp, a: x.data.address?.value },
          }
        : { v: x.value + (x.data.house ? '' : ', '), t: x.value, s: '' },
    );
  }
  function attach(inp) {
    const kind = inp.dataset.suggest,
      ff = inp.closest('.ff') || inp.parentElement,
      id = inp.id + 'Sg';
    ff.classList.add('sg-w');
    const ul = document.createElement('ul');
    ul.className = 'sg';
    ul.id = id;
    ul.setAttribute('role', 'listbox');
    ul.hidden = true;
    inp.after(ul);
    const pick = kind === 'party' ? Object.assign(document.createElement('p'), { className: 'sg-pick' }) : null;
    if (pick) {
      pick.hidden = true;
      ul.after(pick);
    }
    inp.setAttribute('role', 'combobox');
    inp.setAttribute('aria-autocomplete', 'list');
    inp.setAttribute('aria-controls', id);
    inp.setAttribute('aria-expanded', 'false');
    inp.autocomplete = 'off';
    let items = [],
      cur = -1,
      t = 0,
      seq = 0;
    const show = on => {
        if (on) ul.style.top = inp.offsetTop + inp.offsetHeight + 4 + 'px';
        ul.hidden = !on;
        inp.setAttribute('aria-expanded', on);
      },
      mark = i => {
        cur = i;
        [...ul.children].forEach((li, k) => li.setAttribute('aria-selected', k === i));
        i >= 0 ? inp.setAttribute('aria-activedescendant', id + i) : inp.removeAttribute('aria-activedescendant');
      },
      choose = i => {
        const x = items[i];
        if (!x) return;
        inp.value = x.v;
        show(false);
        if (pick) {
          pick.hidden = false;
          pick.textContent = `${x.d.n}${x.d.kpp ? ' · КПП ' + x.d.kpp : ''}${x.d.a ? ' · ' + x.d.a : ''}`;
          inp.dataset.party = JSON.stringify(x.d);
        }
        inp.dispatchEvent(new Event('change', { bubbles: true }));
        inp.focus();
        if (kind === 'address' && /,\s$/.test(x.v)) run();
      },
      run = async () => {
        const q = inp.value.trim(),
          my = ++seq;
        if (q.length < (kind === 'party' ? 2 : 3)) {
          show(false);
          return;
        }
        let r = [];
        try {
          r = KEY ? await dadata(kind, q) : demo(kind, q);
        } catch (e) {
          r = [];
        }
        if (my !== seq) return;
        items = r;
        ul.innerHTML =
          r
            .map(
              (x, i) =>
                `<li id="${id + i}" role="option" aria-selected="false"><b>${esc(x.t)}</b>${x.s ? `<span>${esc(x.s)}</span>` : ''}</li>`,
            )
            .join('') + (KEY && r.length ? '<li class="sg-by" aria-hidden="true">Подсказки DaData</li>' : '');
        mark(-1);
        show(r.length > 0);
      };
    inp.addEventListener('input', () => {
      if (pick) {
        pick.hidden = true;
        delete inp.dataset.party;
      }
      clearTimeout(t);
      t = setTimeout(run, 250);
    });
    inp.addEventListener('keydown', e => {
      if (ul.hidden) return;
      const n = items.length;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        mark((cur + 1) % n);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        mark((cur - 1 + n) % n);
      } else if (e.key === 'Enter' && cur >= 0) {
        e.preventDefault();
        choose(cur);
      } else if (e.key === 'Escape') {
        e.stopPropagation();
        show(false);
      }
    });
    ul.addEventListener('mousedown', e => {
      const li = e.target.closest('[role=option]');
      if (li) {
        e.preventDefault();
        choose([...ul.children].indexOf(li));
      }
    });
    inp.addEventListener('blur', () => setTimeout(() => show(false), 100));
  }
  const go = () => document.querySelectorAll('input[data-suggest]:not([role=combobox])').forEach(attach);
  window.Suggest = { init: go };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', go) : go();
})();
