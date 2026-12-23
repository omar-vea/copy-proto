const { G, E, card } = Gifts;
document.getElementById('cats').innerHTML = G.cats
  .map(([t, s]) => {
    const c = G.secs[s];
    return `<a href="gifts/catalog/${s}/"><b>${E(t)}<small>${Gifts.N(c.n)}</small></b>${c.img ? `<img class="ob-w" src="${E(c.img)}" alt="" width="720" height="720" loading="lazy" decoding="async">` : ''}</a>`;
  })
  .join('');
document.getElementById('pop').innerHTML = G.home
  .filter(k => G.items[k])
  .map(card)
  .join('');
