{
  const goal = t => {
    const h = document.querySelector('.hdr');
    return (
      t.getBoundingClientRect().top +
      scrollY +
      (parseFloat(getComputedStyle(t).paddingTop) || 0) -
      (h ? h.getBoundingClientRect().height : 0) -
      24
    );
  };
  let run = 0;
  const stop = () => (run = 0);
  ['wheel', 'touchstart', 'keydown'].forEach(ev => addEventListener(ev, stop, { passive: true }));
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href*="#"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const id = a.hash.slice(1),
      t = id && document.getElementById(id);
    if (!t) return;
    e.preventDefault();
    try {
      history.pushState(null, '', location.pathname + location.search + '#' + id);
    } catch (_) {}
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
      scrollTo(0, goal(t));
      return;
    }
    const y0 = scrollY,
      dist = Math.abs(goal(t) - y0),
      dur = Math.min(900, Math.max(500, dist * 0.15)),
      t0 = performance.now(),
      me = ++run;
    const ease = x => 1 - Math.pow(1 - x, 4);
    const step = now => {
      if (run !== me) return;
      const k = Math.min(1, (now - t0) / dur);
      scrollTo(0, y0 + (goal(t) - y0) * ease(k));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}
