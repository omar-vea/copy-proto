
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
