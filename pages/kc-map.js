 {
  const s = new URLSearchParams(location.search).get('kc') || location.pathname.split('/').filter(Boolean).pop(),
    p = CC.find(p => (p.url || '').split('/').filter(Boolean).pop() === s) || CC[0];
  document.getElementById('cc').dataset.one = p.id;
}
