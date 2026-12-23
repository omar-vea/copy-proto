{
  const g = document.querySelector('.dz-sw'),
    bs = [...g.querySelectorAll('button')],
    t = document.querySelector('.dzs');
  g.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    g.dataset.i = t.dataset.i = bs.indexOf(b);
    bs.forEach(x => x.setAttribute('aria-checked', x === b));
  });
}
