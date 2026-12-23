(() => {
  const NB = ' ';
  const SHORT =
    /(^|[\s(«„"'—–\-\/])([а-яёА-ЯЁa-zA-Z]{1,2}|без|для|над|под|при|про|изо|обо|или|как|что|чем|где|его|её|их) (?=\S)/g;
  const DASH = / ([—–])(?=\s)/g;
  const NUM = /(^|[\s(«„"])(\d[\d,.]*) (?=[а-яёА-ЯЁa-zA-Z%])/g;
  const HYPH = /(^|[^а-яёА-ЯЁ])(кое|кой)-|([а-яёА-ЯЁ])-(то|либо|нибудь|ка|таки)(?=[^а-яёА-ЯЁ]|$)/g;
  const PART = / (же|ли|ль|бы|б)(?=[\s.,!?:;»)…]|$)/g;
  const fix = s => {
    let t = s,
      p;
    do {
      p = t;
      t = t.replace(SHORT, '$1$2' + NB);
    } while (t !== p);
    return t
      .replace(DASH, NB + '$1')
      .replace(NUM, '$1$2' + NB)
      .replace(PART, NB + '$1')
      .replace(HYPH, (m, a, b, c, d) => (b ? a + b + '-\u2060' : c + '-\u2060' + d));
  };
  const SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|CODE|PRE|SVG|NOSCRIPT|TITLE)$/;
  const ok = n => {
    for (let e = n.parentElement; e; e = e.parentElement) {
      if (SKIP.test(e.tagName.toUpperCase()) || e.isContentEditable || e.hasAttribute('data-notypo')) return false;
    }
    return true;
  };
  const node = n => {
    if (n.nodeValue.indexOf(' ') < 0 || !ok(n)) return;
    const v = fix(n.nodeValue);
    if (v !== n.nodeValue) n.nodeValue = v;
  };
  const walk = r => {
    if (r.nodeType === 3) return node(r);
    if (r.nodeType !== 1 || SKIP.test(r.tagName.toUpperCase())) return;
    const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) node(n);
  };
  window.COPY_TYPO = walk;
  const run = () => {
    walk(document.body);
    new MutationObserver(ms => {
      for (const m of ms) {
        if (m.type === 'characterData') node(m.target);
        else m.addedNodes.forEach(walk);
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', run) : run();
  const fit = () =>
    document.querySelectorAll('h1,h2').forEach(h => {
      h.classList.remove('hy');
      if (h.scrollWidth > h.clientWidth + 1) h.classList.add('hy');
    });
  let ft;
  const later = () => {
    clearTimeout(ft);
    ft = setTimeout(fit, 150);
  };
  addEventListener('load', fit);
  document.fonts && document.fonts.ready.then(fit);
  addEventListener('resize', later);
})();
