{
  const R = document.documentElement,
    css = n => getComputedStyle(R).getPropertyValue(n).trim();
  const hex = s => {
    if (/^#/.test(s)) return s.toUpperCase();
    const m = s.match(/[\d.]+/g);
    return m
      ? '#' +
          m
            .slice(0, 3)
            .map(x => (+x).toString(16).padStart(2, '0'))
            .join('')
            .toUpperCase()
      : s;
  };
  const val = s => (s.startsWith('--') ? hex(css(s)) : s);
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const lum = c => {
    const f = v => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    const [r, g, b] = rgb(c);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const cr = (a, b) => {
    const x = lum(a),
      y = lum(b);
    return ((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)).toFixed(2).replace('.', ',');
  };
  const NAMES = {
    '--v': 'акцент',
    '--v-hover': 'наведение',
    '--v-50': 'фон выбранного',
    '--v-100': 'мягкая метка',
    '--v-200': 'рамка фокуса',
    '--v-900': 'текст на светлом',
    '--bg': 'фон страницы',
    '--surface': 'панель, поле',
    '--stage': 'плашка',
    '--line': 'разделитель',
    '--ink-2': 'второстепенный',
    '--ink': 'текст',
    '--success': 'успех',
    '--danger': 'ошибка',
    '--warn': 'внимание',
  };
  const draw = () => {
    document.querySelectorAll('.tok').forEach(t => {
      t.innerHTML = t.dataset.set
        .split(' ')
        .filter(n => css(n))
        .map(
          n =>
            `<div class="tk"><i style="background:var(${n})"></i><b>${NAMES[n] || n}</b><span class="bk-num">${n} · ${val(n)}</span></div>`,
        )
        .join('');
    });
    document.querySelectorAll('[data-cr]').forEach(e => {
      const [a, b] = e.dataset.cr.split('|');
      e.textContent = cr(val(a), val(b)) + ':1';
    });
    document.querySelectorAll('[data-ty=h1]').forEach(e => (e.innerHTML = 'Заголовок страницы<br>800 68/0,95, −4 %'));
    document.querySelectorAll('[data-ty=h2]').forEach(e => (e.innerHTML = 'Заголовок блока<br>700 36/1,05, −2 %'));
    document.querySelectorAll('.rad').forEach(r => {
      r.innerHTML = r.dataset.r
        .split(' ')
        .map(n => `<div><i style="border-radius:var(${n})"></i>${n} · ${css(n)}</div>`)
        .join('');
    });
    const L = [
      '--v',
      '--v-hover',
      '--v-50',
      '--v-100',
      '--v-200',
      '--v-900',
      '--bg',
      '--surface',
      '--stage',
      '--line',
      '--ink',
      '--ink-2',
      '--success',
      '--danger',
      '--warn',
      '--r-xs',
      '--r-s',
      '--r-m',
      '--r-l',
      '--r-xl',
      '--sans',
    ];
    const cd = document.getElementById('code');
    if (cd)
      cd.textContent =
        ':root' +
        (R.dataset.theme === 'dark' ? '[data-theme="dark"]' : '') +
        ' {\n' +
        L.filter(n => css(n))
          .map(n => `  ${n}: ${/^--(r-|sans)/.test(n) ? css(n) : val(n)};`)
          .join('\n') +
        '\n}';
  };
  draw();
  new MutationObserver(draw).observe(R, { attributes: true, attributeFilter: ['data-theme'] });
}
