(() => {
  const sl = document.getElementById('slides');
  if (!sl) return;
  sl.addEventListener('click', e => {
    const box = e.target.closest('.gal-v');
    if (!box || box.querySelector('video')) return;
    const v = document.createElement('video'),
      small = matchMedia('(max-width:480px)').matches;
    v.controls = true;
    v.playsInline = !small;
    v.poster = box.querySelector('img').src;
    v.src = box.dataset.src;
    box.append(v);
    box.classList.add('on');
    v.focus({ preventScroll: true });
    const stop = () => {
      v.remove();
      box.classList.remove('on');
      sl.dispatchEvent(new Event('scroll'));
    };
    v.addEventListener('error', stop, { once: true });
    if (small) {
      v.requestFullscreen?.().catch(() => {});
      v.addEventListener('webkitendfullscreen', stop);
      v.addEventListener('fullscreenchange', () => document.fullscreenElement || stop());
    }
    v.play().catch(() => {});
    sl.dispatchEvent(new Event('scroll'));
  });
  if ('IntersectionObserver' in window)
    new MutationObserver(() =>
      sl.querySelectorAll('.gal-v:not([data-io])').forEach(b => {
        b.dataset.io = '';
        new IntersectionObserver(([x]) => x.isIntersecting || b.querySelector('video')?.pause(), { root: sl }).observe(b);
      }),
    ).observe(sl, { childList: true });
  sl.append('');
})();
