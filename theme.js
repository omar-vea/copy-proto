
try {
  const L = localStorage,
    t = L.getItem('copy-theme'),
    s = L.getItem('copy-theme-sys'),
    now = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  if (t && s !== now) {
    L.removeItem('copy-theme');
    L.removeItem('copy-theme-sys');
  } else if (t) document.documentElement.dataset.theme = t;
} catch (e) {}


(() => {
  const R = document.documentElement,
    lite = () => {
      R.dataset.lite = '';
      try {
        sessionStorage.setItem('copy-lite', '1');
      } catch (e) {}
    };
  try {
    if (sessionStorage.getItem('copy-lite')) return lite();
  } catch (e) {}
  const c = document.createElement('canvas'),
    g = c.getContext('webgl');
  if (!g) return lite();
  const i = g.getExtension('WEBGL_debug_renderer_info'),
    soft = i && /swiftshader|llvmpipe|software|basic render/i.test(g.getParameter(i.UNMASKED_RENDERER_WEBGL));
  g.getExtension('WEBGL_lose_context')?.loseContext();
  if (soft) return lite();
  let left = 4,
    busy = false;
  const probe = () => {
    if (busy || !left || document.hidden || 'lite' in R.dataset) return;
    busy = true;
    left--;
    const d = [];
    let l = 0;
    const f = t => {
      if (l) d.push(t - l);
      l = t;
      if (d.length < 30) return requestAnimationFrame(f);
      busy = false;
      if (!document.hidden && d.sort((a, b) => a - b)[15] > 40) lite();
    };
    requestAnimationFrame(f);
  };
  addEventListener('load', () => setTimeout(probe, 1000));
  addEventListener('scroll', probe, { passive: true });
})();
