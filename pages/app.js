document.querySelectorAll('[data-qr]').forEach(el => {
  const q = qrcode(0, 'M');
  q.addData('https://copy.ru/app/?go=' + el.dataset.qr);
  q.make();
  const n = q.getModuleCount();
  let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`;
  el.innerHTML = `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges"><path d="${d}" fill="currentColor"/></svg>`;
});
{
  const go = { print: 'zakaz', club: 'klub' }[new URLSearchParams(location.search).get('go')];
  if (go) {
    const ua = navigator.userAgent,
      os =
        /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
          ? 'ios'
          : /Android/.test(ua)
            ? 'android'
            : '';
    const a = os && document.querySelector(`#${go} [data-os="${os}"]`);
    if (a) location.replace(a.href);
    else document.getElementById(go).scrollIntoView();
  }
}
