
(()=>{
const X='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  sv=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`,
  OK=sv('<path d="M20 6 9 17l-5-5"/>'),WR=sv('<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>'),
  UP=sv('<path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>');
document.body.insertAdjacentHTML('beforeend',`<div class="cf-dim" id="shDim" data-close hidden></div><div class="cf-pop shp-sh" id="shD" role="dialog" aria-modal="true" aria-labelledby="shT" hidden><div class="cf-hd"><span class="cf-gl" aria-hidden="true"><i></i><i></i><i></i><i></i></span><h3 id="shT"></h3><button type="button" class="xb cf-x" data-close aria-label="Закрыть">${X}</button></div><div class="cf-ls"></div></div>`);
const D=document.getElementById('shD'),dim=document.getElementById('shDim'),LS=D.querySelector('.cf-ls');let back=null;
const Sheet=window.Sheet={open(t,h){back=document.activeElement;D.querySelector('h3').textContent=t;LS.innerHTML=h;LS.scrollTop=0;D.hidden=dim.hidden=false;document.documentElement.classList.add('sh-on');setTimeout(()=>{if(!D.contains(document.activeElement))D.focus({preventScroll:true})});return LS},
  shut(then){const end=()=>{D.hidden=dim.hidden=true;D.classList.remove('out','sc');dim.classList.remove('out');document.documentElement.classList.remove('sh-on');back?.focus?.({preventScroll:true});then&&then()};
    if(D.hidden)return;if(matchMedia('(prefers-reduced-motion:reduce)').matches)return end();D.classList.add('out');dim.classList.add('out');setTimeout(end,200)},ls:LS};
D.addEventListener('click',e=>{if(e.target.closest('[data-close]'))Sheet.shut()});
D.tabIndex=-1;D.style.outline='none';
D.addEventListener('keydown',e=>{if(e.key!=='Tab')return;
  const f=[...D.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select,textarea,[tabindex]:not([tabindex="-1"])')].filter(x=>x.offsetParent||x.getClientRects().length);if(!f.length)return;
  const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&(i===f.length-1||i<0)){e.preventDefault();f[0].focus()}});dim.onclick=()=>Sheet.shut();
LS.addEventListener('scroll',()=>D.classList.toggle('sc',LS.scrollTop>4),{passive:true});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!D.hidden)Sheet.shut()});


const BL=3,MIN=300;
const Upl=window.Upl={open(o){const SZ=o.w>0&&o.h>0,W=o.w+2*BL,H=o.h+2*BL;
  const pick=()=>{Sheet.open('Ваш макет',`<div class="up">
    <p class="up-sub">${o.n}</p>
    <label class="up-drop"><input type="file" accept=".pdf,.jpg,.jpeg,.png,.tif,.tiff" hidden>${UP}<b>Выбрать файл</b><span class="up-dd">или перетащите сюда</span><small>PDF, JPG, PNG или TIFF, до&nbsp;200&nbsp;МБ</small></label>
    <ul class="up-req">${SZ?`<li><span>Размер файла</span><b>${W}×${H} мм</b></li><li><span>После резки</span><b>${o.w}×${o.h} мм</b></li><li><span>Текст и&nbsp;лого</span><b>от&nbsp;${BL}&nbsp;мм до&nbsp;реза</b></li>`:''}<li><span>Картинки</span><b>от&nbsp;${MIN}&nbsp;dpi</b></li></ul>
    <a class="lnk lnk-sm" href="technical-requirements/" target="_blank">Все требования к&nbsp;макетам</a>
    ${o.add?'':`<div class="btns"><button type="button" class="btn btn-g" data-later><svg class="bi" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>${o.keep?'Оставить прежний макет':o.later?'Пришлю макет позже':'Пришлю позже'}</button></div>`}${o.later?'<p class="up-n2">Загрузите потом из корзины или кабинета. Печатать начнём, когда придёт макет.</p>':''}</div>`);
    const lt=LS.querySelector('[data-later]');if(lt)lt.onclick=()=>{goal('upload_later');Sheet.shut(o.later)};
    LS.querySelector('input').onchange=e=>{const f=e.target.files[0];if(f)check(f)};
    const dz=LS.querySelector('.up-drop');dz.ondragover=e=>{e.preventDefault();dz.classList.add('over')};dz.ondragleave=()=>dz.classList.remove('over');
    dz.ondrop=e=>{e.preventDefault();dz.classList.remove('over');const f=e.dataTransfer.files[0];if(f)check(f)}};
  const check=f=>{Sheet.open('Ваш макет',`<div class="up"><p class="up-sub">${o.n}</p><div class="up-wait"><span class="spn"></span>Проверяем ${f.name.replace(/[<&]/g,'')}…</div></div>`);
    const img=/^image\//.test(f.type),u=img?URL.createObjectURL(f):'';
    const go=(pw,ph)=>setTimeout(()=>res(f,u,pw,ph),900);
    if(img){const i=new Image();i.onload=()=>go(i.naturalWidth,i.naturalHeight);i.onerror=()=>go(0,0);i.src=u}else go(0,0)};
  const res=(f,u,pw,ph)=>{const C=[];let bad=false;
    if(pw&&SZ){const dpi=Math.round(pw/(W/25.4)),r=(pw/ph)/(W/H),land=pw>ph!==W>H&&Math.abs(pw/ph-1)>.05;
      if(land)C.push(['wr','Макет лежит, а изделие стоит',`Повернём сами, если это не&nbsp;так&nbsp;— напишите в&nbsp;комментарии`]);
      else if(Math.abs((pw/ph)/(o.w/o.h)-1)<=.02&&Math.abs(r-1)>.02)C.push(['ok','Запаса под обрез нет — добавим сами',`Продлим края на&nbsp;${BL}&nbsp;мм, ничего важного не&nbsp;срежется`]);
      else if(Math.abs(r-1)>.03)C.push(['wr','Пропорции другие',`Растянем по&nbsp;ширине, лишнее срежем&nbsp;— смотрите на&nbsp;превью`]);
      else C.push(['ok',`Размер подходит`,`${W}×${H} мм с&nbsp;запасом под обрез`]);
      if(dpi>=MIN*.8)C.push(['ok','Чётко',`${dpi} dpi`]);
      else{bad=dpi<150;C.push([bad?'bd':'wr',bad?'Будет нечётко':'Может быть мягковато',`${dpi} dpi, нужно от&nbsp;${MIN}. Лучше загрузить файл крупнее`])}}
    else C.push(['ok','Файл принят','Размер и&nbsp;чёткость проверит менеджер, это бесплатно']);
    C.push(['ok','Цвета переведём для печати сами','Оттенки могут чуть отличаться от&nbsp;экрана']);
    const fit=SZ&&pw&&Math.abs((pw/ph)/(W/H)-1)<=.03?'fill':'cover';
    Sheet.open('Ваш макет',`<div class="up up-res">${u?`<p class="up-n up-fn">${f.name.replace(/[<&]/g,'')}</p>`:''}
      <figure class="up-pv" style="--ar:${SZ?W+'/'+H:pw?pw+'/'+ph:'1'};--k:${SZ?W/H:pw?pw/ph:1}">${u?`<img src="${u}" alt="" data-fit="${fit}">`:`<span class="up-doc">${f.name.replace(/[<&]/g,'')}</span>`}${SZ?`<i class="up-cut" style="--b:${BL/W*100}%;--bh:${BL/H*100}%"></i><i class="up-safe" style="--b:${2*BL/W*100}%;--bh:${2*BL/H*100}%"></i></figure>
      <p class="up-lg"><span class="up-lc"></span>линия реза <span class="up-ls"></span>важное внутри</p>`:'</figure>'}
      <ul class="up-ck">${C.map(c=>`<li class="${c[0]}">${c[0]==='ok'?OK:WR}<div><b>${c[1]}</b><span>${c[2]}</span></div></li>`).join('')}</ul>
      <p class="up-n2">Перед печатью макет ещё раз посмотрит менеджер. Мелочи поправит бесплатно.</p><div class="btns"><button type="button" class="btn btn-p" data-ok><svg class="bi" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>${bad?'Печатать как есть':'Всё верно, к&nbsp;заказу'}</button><button type="button" class="btn btn-g" data-re><svg class="bi" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>Заменить файл</button></div>
      </div>`);
    LS.querySelector('[data-re]').onclick=pick;LS.querySelector('[data-ok]').onclick=()=>goal('upload_done')||Sheet.shut(()=>o.done&&o.done({name:f.name,warn:C.some(c=>c[0]!=='ok')}))};
  pick()}};



window.cartTip=()=>{const c=[...document.querySelectorAll('.h-cart')].find(a=>a.getClientRects().length&&a.getBoundingClientRect().bottom>0);
  let t=document.getElementById('cTip');if(!t){t=document.createElement('a');t.id='cTip';t.className='c-tip';t.href='cart.html';t.setAttribute('role','status');document.body.append(t)}
  t.innerHTML=`${OK}Добавлено в корзину`;
  if(c){const r=c.getBoundingClientRect();t.classList.remove('c-tip-b');t.style.top=r.bottom+8+'px';t.style.right=Math.max(16,innerWidth-r.right)+'px'}else{t.classList.add('c-tip-b');t.style.top=t.style.right=''}
  requestAnimationFrame(()=>t.classList.add('on'));clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove('on'),3000)};
window.Cart={get(){try{return JSON.parse(localStorage.getItem('copy-cart'))}catch(e){return null}},set(a){localStorage.setItem('copy-cart',JSON.stringify(a));dispatchEvent(new Event('copy:cart'))},add(x){const a=this.get()||[];x.id=Date.now();a.push(x);this.set(a);return a.length}};


const SD=[{n:'СДЭК на Пятницкой',a:'Пятницкая ул., 71/5с2',h:'до 21:00'},{n:'СДЭК на Таганской',a:'Марксистская ул., 3с1',h:'до 22:00'},{n:'СДЭК на Новослободской',a:'Новослободская ул., 23',h:'до 20:00'},{n:'СДЭК у Курской',a:'Земляной Вал, 33',h:'24/7'}];
const hrs=p=>{const d=(new Date().getDay()+6)%7,h=p.h?.[d];return !h?'Выходной':h[0]===0&&h[1]===24?'24/7':'до '+h[1]+':00'};window.ccHrs=hrs;
window.cityNow=()=>{let c='';try{c=localStorage.getItem('copy-city')||sessionStorage.getItem('copy-city-guess')||''}catch(e){}return (window.CC||[]).some(p=>p.c===c)?c:'Москва'};
window.Pick={open(kind,cur,done){const cc=kind==='cc',P=cc?(window.CC||[]).filter(p=>p.c===cityNow()&&p.a).map(p=>({id:p.id,n:p.n,a:p.a,h:hrs(p),line:p.line})):SD.map((p,i)=>({id:'s'+i,...p}));
  const rows=q=>P.filter(p=>!q||(p.n+' '+p.a).toLowerCase().includes(q)).map(p=>`<button type="button" class="pt" data-id="${p.id}" aria-pressed="${p.id===cur}">${p.line?`<i class="ln" data-c="${p.line}" aria-hidden="true"></i>`:cc?'<i class="ln ln-x" aria-hidden="true"></i>':''}<span class="pt-n"><span>${p.n}</span></span><span class="pt-s on">${p.h}</span><span class="pt-a">${p.a}</span><svg class="pt-g" viewBox="0 0 24 24" aria-hidden="true">${p.id===cur?'<path d="M20 6 9 17l-5-5" fill="none" stroke="currentColor" stroke-width="2"/>':''}</svg></button>${cc?`<button type="button" class="pk-more" data-more="${p.id}" aria-label="Подробнее: ${p.n}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 16v-5M12 8h.01"/></svg></button>`:''}`).map(h=>cc?`<div class="pk-i">${h}</div>`:h).join('')||'<p class="up-n2">Ничего не нашли. Попробуйте метро или улицу.</p>';
  const L=Sheet.open(cc?'Копицентр':'Пункт СДЭК',`<div class="ff pk-q"><input type="text" inputmode="search" enterkeyhint="search" placeholder="Метро или улица" aria-label="Поиск пункта"></div><div class="pk-l">${rows('')}</div>`);
  const list=L.innerHTML,pick=id=>{const p=P.find(x=>x.id===id);Sheet.shut(()=>done(p))};
  const hd=document.getElementById('shT'),T0=hd.textContent;
  const card=(id,kb)=>{const c=CC.find(x=>x.id===id),top=L.scrollTop,ph=window.CCX?.[id]?.ph?.[0],slug=(c.url||'').split('/').filter(Boolean).pop(),
      s=window.CCH?.st(c),wk=week(c.h),tel=c.t?`<a class="cc-tel" href="tel:${c.tel}" aria-label="Позвонить: ${c.t}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg></a>`:'';
    hd.innerHTML=`<button type="button" class="pk-back" aria-label="Все копицентры"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button><i class="ln" data-c="${c.line||''}" aria-hidden="true"></i><span>${c.n}</span>`;
    L.innerHTML=`<div class="pk-c"><div class="pk-ph">${ph?`<img src="${ph}" alt="Вход в копицентр ${c.n}">`:''}</div>
      <p class="cc-st">${s?`<span class="${s.on?'on':''}">${s.t}</span>`:''}${c.w?`${s?' · ':''}${c.w} мин от метро`:''}</p>
      <p class="pk-a">${c.a}</p>
      ${wk.split('<div>').length>2?`<dl class="pk-hr">${wk}</dl>`:''}
      <a class="lnk lnk-sm pk-pg" href="copycenter/${slug}/" target="_blank">Фото, услуги и отзывы</a>
      <div class="pk-act"><button type="button" class="btn btn-p pk-go">Забрать здесь</button><div class="cc-act"><a class="btn btn-g btn-sm" href="https://yandex.ru/maps/?pt=${c.ll[1]},${c.ll[0]}&z=17&l=map" target="_blank" rel="noopener">Как добраться</a>${tel}</div></div></div>`;
    L.scrollTop=0;const img=L.querySelector('.pk-ph');
    if(!ph&&!window.CCX){const sc=document.createElement('script');sc.src='data/cc-pages.js?v=43';sc.onload=()=>{const u=window.CCX?.[id]?.ph?.[0];if(u&&img.isConnected)img.innerHTML=`<img src="${u}" alt="Вход в копицентр ${c.n}">`};document.head.append(sc)}
    const back=()=>{hd.textContent=T0;L.innerHTML=list;bind();L.scrollTop=top;L.querySelector(`[data-more="${id}"]`)?.focus({preventScroll:true})};
    hd.querySelector('.pk-back').onclick=back;L.querySelector('.pk-go').onclick=()=>{hd.textContent=T0;pick(id)};if(kb)hd.querySelector('.pk-back').focus({preventScroll:true})};
  const bind=()=>{const box=L.querySelector('.pk-l'),q=L.querySelector('.pk-q input');q.oninput=e=>box.innerHTML=rows(e.target.value.trim().toLowerCase());
    box.onclick=e=>{const m=e.target.closest('[data-more]');if(m){card(m.dataset.more,e.detail===0);return}const b=e.target.closest('.pt');if(b)pick(b.dataset.id)}};
  bind()}};
const DN=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'],hh=x=>!x?'выходной':x[0]===0&&x[1]===24?'круглосуточно':`${Math.floor(x[0])}:${String(Math.round(x[0]%1*60)).padStart(2,'0')}–${Math.floor(x[1])}:${String(Math.round(x[1]%1*60)).padStart(2,'0')}`;
function week(h){if(!h)return'';const g=[];h.forEach((x,i)=>{const t=hh(x),l=g[g.length-1];if(l&&l.t===t)l.e=i;else g.push({s:i,e:i,t})});
  return g.map(r=>`<div><dt>${r.s===0&&r.e===6?'Каждый день':DN[r.s]+(r.e>r.s?'–'+DN[r.e]:'')}</dt><dd>${r.t}</dd></div>`).join('')}
})();


window.Ord=(()=>{const K='copy-orders',D=new Date(),iso=(y,m,d)=>new Date(y,m-1,d,12).toISOString(),A='anna@mail.ru',cc={k:'cc',t:'Фрунзенская',a:'Комсомольский проспект, 28',c:0};
 const seed=()=>[
  {n:'917050-12-26',mail:A,at:iso(2026,12,2),st:'err',why:'Текст ближе 3 мм к краю, при резке срежется',ship:cc,paid:0,disc:0,items:[{img:'img/naklejki.webp',n:'Наклейки 5×5 см',f:[['Размер','50 × 50 мм'],['Материал','белая плёнка'],['Резка','по контуру'],['Тираж','300 шт']],p:'Плёнка · 300 шт',pr:1450,mk:'err',print:1,w:50,h:50,acc:'наклейки'}]},
  {n:'917074-12-26',mail:A,at:D.toISOString(),st:'wait',ship:cc,paid:980,disc:53,items:[{img:'img/vizitki.webp',n:'Визитки',f:[['Формат','90 × 50 мм'],['Печать','4+0 (односторонняя)'],['Материал','мелованная бумага'],['Тип бумаги','матовая, 300 г/м²'],['Ламинация','soft-touch матовая с двух сторон'],['Скругление углов','4 угла, радиус 5 мм'],['Срок','стандартный, 2 рабочих дня'],['Тираж','100 шт']],p:'90×50 · с двух сторон · 100 шт',pr:1013,old:1066,mk:'ok',print:1,w:90,h:50,acc:'визитки',edit:'vizitki.html'},{img:'img/plakaty.webp',n:'Листовки А5',f:[['Формат','А5 (148 × 210 мм)'],['Печать','4+0 (односторонняя)'],['Бумага','мелованная глянцевая, 130 г/м²'],['Тираж','500 шт']],p:'130 г · с одной стороны · 500 шт',pr:2340,mk:'wait',print:1,w:148,h:210,acc:'листовки'},{img:'img/kruzhki.webp',n:'Кружка белая',f:[['Объём','330 мл'],['Цвет','белая внутри и снаружи'],['Нанесение','без нанесения']],p:'330 мл · без нанесения',pr:490,q:2,mk:'paid',acc:'кружку'}]},
  {n:'917012-11-26',mail:A,at:iso(2026,11,28),st:'pay',ship:cc,paid:0,disc:0,items:[{img:'img/naklejki.webp',n:'Наклейки',f:[['Размер','50 × 50 мм'],['Материал','белая плёнка'],['Тираж','200 шт']],p:'Плёнка · 200 шт',pr:1250,mk:'ok',print:1,w:50,h:50,acc:'наклейки'}]},
  {n:'916990-11-26',mail:A,at:iso(2026,11,27),st:'print',ready:'9 декабря',ship:cc,paid:12600,disc:0,items:[{img:'img/promo-calendars.webp',n:'Календари 2027',f:[['Вид','настенный перекидной'],['Формат','А4 (297 × 210 мм)'],['Крепление','пружина и ригель'],['Тираж','30 шт']],p:'Настенные · 30 шт',pr:12600,mk:'ok',print:1,w:297,h:210,acc:'календари',files:[{nm:'kalendar-2027-oblozhka.pdf',sz:'4,8 МБ',at:'27 ноября, 11:02',by:'Вы'},{nm:'kalendar-2027-mesyacy.pdf',sz:'18,3 МБ',at:'27 ноября, 11:05',by:'Вы'}]},
   {img:'img/promo-calendars.webp',n:'Конверты для календарей',f:[['Формат','С4 (229 × 324 мм)'],['Печать','логотип, 1+0'],['Тираж','30 шт']],p:'С4 · логотип · 30 шт',pr:1400,mk:'ok',print:1,w:229,h:324,acc:'конверты',add:1,files:[{nm:'konvert-logo.pdf',sz:'0,6 МБ',at:'29 ноября, 16:40',by:'Марина, менеджер'}]}],
   chat:[{me:1,who:'Анна',at:'29 ноября, 15:12',t:'Можно добавить конверты с логотипом к календарям? 30 штук'},{who:'Марина, менеджер',at:'29 ноября, 16:41',t:'Да, добавила в заказ конверты С4 с логотипом, макет приложила. Доплата 1 400 ₽, ссылка в заказе. Печатаем вместе с календарями',f:'konvert-logo.pdf'}],unread:1},
  {n:'916880-11-26',mail:A,at:iso(2026,11,20),st:'ready',keep:'20 февраля',ship:cc,paid:1190,chat:[{me:1,who:'Анна',at:'21 ноября, 10:03',t:'Уберите, пожалуйста, ламинацию, она не нужна'},{who:'Олег, менеджер',at:'21 ноября, 10:20',t:'Убрал. Разницу 300 ₽ вернём на карту, которой платили'}],disc:0,items:[{img:'img/plakaty.webp',n:'Плакаты А2',f:[['Формат','А2 (420 × 594 мм)'],['Бумага','матовая, 170 г/м²'],['Тираж','3 шт']],p:'Матовая 170 г · 3 шт',pr:890,mk:'ok',print:1,w:420,h:594,acc:'плакаты'}]},
  {n:'915540-10-26',mail:A,at:iso(2026,10,2),st:'done',ship:cc,paid:1013,disc:0,items:[{img:'img/vizitki.webp',n:'Визитки',f:[['Формат','90 × 50 мм'],['Печать','4+0 (односторонняя)'],['Материал','мелованная бумага'],['Тип бумаги','матовая, 300 г/м²'],['Ламинация','soft-touch матовая с двух сторон'],['Скругление углов','4 угла, радиус 5 мм'],['Срок','стандартный, 2 рабочих дня'],['Тираж','100 шт']],p:'90×50 · с двух сторон · 100 шт',pr:1013,mk:'ok',print:1,w:90,h:50,acc:'визитки',edit:'vizitki.html'}]},
  {n:'914200-09-26',mail:A,at:iso(2026,9,15),st:'cancel',ship:cc,paid:0,disc:0,items:[{img:'img/plakaty.webp',n:'Листовки А5',f:[['Формат','А5 (148 × 210 мм)'],['Печать','4+0 (односторонняя)'],['Бумага','мелованная глянцевая, 130 г/м²'],['Тираж','500 шт']],p:'130 г · с одной стороны · 500 шт',pr:2340,mk:'wait',print:1,w:148,h:210,acc:'листовки'}]}];
 const M=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
 const O={
  all(){try{const a=JSON.parse(localStorage.getItem(K));if(a&&localStorage.getItem(K+'-v')==='4')return a}catch(e){}localStorage.setItem(K+'-v','4');  const a=seed();a.forEach(o=>o.items.forEach(x=>{if(x.print&&['ok','chk','err'].includes(x.mk)&&!x.files)x.files=[{nm:'maket-'+o.n.split('-')[0]+'.pdf',sz:'1,2 МБ',at:this.day(o.at).toLowerCase(),by:'Вы'}]}));this.set(a);return a},
  set(a){localStorage.setItem(K,JSON.stringify(a))},
  reset(){localStorage.removeItem(K)},
  get(n){return this.all().find(o=>o.n===n)},
  put(o){const a=this.all(),i=a.findIndex(x=>x.n===o.n);i<0?a.unshift(o):a[i]=o;this.set(a)},
  mine(mail){return this.all().filter(o=>o.mail===(mail||'').toLowerCase())},
  num(){const d=new Date();return (917100+Math.floor(Math.random()*899))+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getFullYear()).slice(2)},
  sum(o){const g=o.items.reduce((s,x)=>s+(x.old||x.pr)*(x.q||1),0),t=o.items.reduce((s,x)=>s+x.pr*(x.q||1),0)-(o.promo||0);return{g,d:g-t,t:t+(o.ship.c||0)}},
  day(s){const d=new Date(s),n=new Date(),a=new Date(n.getFullYear(),n.getMonth(),n.getDate()),b=new Date(d.getFullYear(),d.getMonth(),d.getDate()),k=(a-b)/864e5;return k===0?'Сегодня':k===1?'Вчера':d.getDate()+' '+M[d.getMonth()]},
  me(){try{return JSON.parse(localStorage.getItem('copy-me'))}catch(e){return null}},
  setMe(m){m?localStorage.setItem('copy-me',JSON.stringify(m)):['copy-me','copy-guest','copy-links'].forEach(k=>localStorage.removeItem(k)); dispatchEvent(new Event('copy:me'))}};
 return O})();



window.chkWhen=(d=new Date())=>{const h=d.getHours();return h>=9&&h<19?'за\u00a030\u00a0минут':h<9?'сегодня до\u00a011:00':'завтра до\u00a011:00'};
window.okTel=v=>{const d=(v||'').replace(/\D/g,'');return d.length===11&&/^[78][3489]/.test(d)&&!/^(\d)\1+$/.test(d.slice(1))};
window.MailFix=v=>{const T={'gmial.com':'gmail.com','gmai.com':'gmail.com','gamil.com':'gmail.com','gmail.co':'gmail.com','gmail.ru':'gmail.com','mail.ry':'mail.ru','mail.r':'mail.ru','maill.ru':'mail.ru','mali.ru':'mail.ru','yandex.ry':'yandex.ru','yandex.ri':'yandex.ru','yandx.ru':'yandex.ru','yadex.ru':'yandex.ru','ya.ry':'ya.ru','inbox.ry':'inbox.ru','list.ry':'list.ru','bk.ry':'bk.ru','rambler.ry':'rambler.ru','icloud.co':'icloud.com'},[u,d]=String(v).trim().toLowerCase().split('@');return u&&T[d]?u+'@'+T[d]:null};
