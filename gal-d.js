(()=>{if(!matchMedia('(min-width:981px)').matches)return;
const g=document.querySelector('.prod .gal'),sl=g&&g.querySelector('.slides');if(!sl)return;
(g.dataset.more||'').split(/\s+/).filter(Boolean).forEach((u,i)=>sl.insertAdjacentHTML('beforeend',`<img class="ph" src="${u}" alt="${(document.querySelector('h1')||{}).textContent||''}, фото ${i+2}" width="972" height="540" loading="lazy" decoding="async">`));
const th=document.createElement('div');th.className='gal-th';th.setAttribute('role','group');th.setAttribute('aria-label','Фото');g.querySelector('.stage').after(th);
const at=()=>Math.round(sl.scrollLeft/(sl.clientWidth||1));
const build=()=>{const I=[...sl.children].filter(x=>x.tagName==='IMG');if(I.length<2){th.hidden=true;g.classList.remove('has-th');return}
 th.hidden=false;g.classList.add('has-th');th.innerHTML=I.map((im,i)=>`<button type="button" data-i="${i}" aria-label="Фото ${i+1}"><img src="${im.currentSrc||im.src}" alt="" loading="lazy"></button>`).join('');mark()};
const mark=()=>{const a=at();[...th.children].forEach((b,i)=>b.toggleAttribute('aria-current',i===a))};
th.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)sl.scrollTo({left:b.dataset.i*sl.clientWidth,behavior:'smooth'})});
sl.addEventListener('scroll',()=>requestAnimationFrame(mark),{passive:true});
new MutationObserver(()=>{clearTimeout(build.t);build.t=setTimeout(build,60)}).observe(sl,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});build();
const buy=document.getElementById('buy'),pr=document.getElementById('price'),cta=document.getElementById('cta');if(!buy||!pr||!cta)return;
const s=document.createElement('div');s.className='gal-buy';s.innerHTML='<div><b class="gb-p"></b><span class="gb-r"></span></div><button class="btn btn-p" type="button"></button>';g.append(s);
const P=s.querySelector('.gb-p'),R=s.querySelector('.gb-r'),B=s.querySelector('button'),old=document.getElementById('old'),rd=document.getElementById('readyAt'),per=document.getElementById('per');
const sync=()=>{P.textContent=pr.textContent.trim();R.textContent=[per&&per.textContent.trim(),rd&&rd.textContent.trim()].filter(Boolean).join(' · ');B.textContent=cta.textContent.trim();B.disabled=cta.matches('[aria-disabled="true"],.disabled');s.hidden=!pr.textContent.trim()};
B.onclick=()=>cta.click();sync();new MutationObserver(sync).observe(buy,{subtree:true,childList:true,characterData:true,attributes:true});
new IntersectionObserver(([e])=>s.classList.toggle('off',e.isIntersecting),{threshold:.3}).observe(buy);
})();
