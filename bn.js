document.querySelectorAll('.bn').forEach(bn => {
  bn.querySelectorAll('.bn-s img').forEach(i => {
    const bad = () => {
      const p = i.closest('.bn-p');
      if (!p) return i.remove();
      p.remove();
      bnInit(bn);
    };
    i.complete && !i.naturalWidth && i.getAttribute('src') && i.loading !== 'lazy' ? bad() : i.addEventListener('error', bad);
  });
  bnInit(bn);
});
function bnInit(bn) {
  const s = bn.querySelector('.bn-s'),
    d = bn.querySelector('.bn-d'),
    N = s.children.length;
  if (!N) return bn.remove();
  if (N < 2) {
    bn.querySelectorAll('.bn-a,.bn-d').forEach(x => x.remove());
    return;
  }
  const step = () => s.children[1].offsetLeft - s.children[0].offsetLeft,
    at = () => Math.round(s.scrollLeft / step()),
    go = i =>
      s.scrollTo({
        left: ((i + N) % N) * step(),
        behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth',
      });
  d.innerHTML = [...s.children]
    .map((_, i) => `<button type="button" data-i="${i}" aria-label="Баннер ${i + 1} из ${N}"></button>`)
    .join('');
  const mark = () => [...d.children].forEach((b, i) => b.toggleAttribute('aria-current', i === at()));
  s.onscroll = () => requestAnimationFrame(mark);
  bn.onclick = e => {
    const b = e.target.closest('button');
    if (b) go(b.dataset.i ? +b.dataset.i : at() + +b.dataset.d);
  };
  mark();
}
