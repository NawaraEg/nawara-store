const {P,D,esc,fmt,img,grade,dn}=NW;const NT=window.NOTES;const OCC=D.OCC||{};
const NO={};P.forEach(p=>NO[p.id]=NT.of(p));const PX={};P.forEach(p=>PX[p.id]=NT.pics(p));
const pic=(it,s)=>`<span class="ni${it.photo?' ph':''}" title="${it.ar}" style="width:${s}px;height:${s}px">${it.photo?`<img src="${it.photo}" alt="${it.ar}" loading="lazy">`:(it.svg||'')}</span>`;
const ni=(k,s)=>{const n=NT.by[k];return n?`<span class="ni${n.photo?' ph':''}" title="${n.ar}" style="width:${s}px;height:${s}px">${n.photo?`<img src="${n.photo}" alt="${n.ar}" loading="lazy">`:n.svg}</span>`:''};
const ctl=(p,big)=>{const q=NW.cart()[p.id]||0;if(q)return `<div class="stp"><button type="button" data-q="${p.id}" data-d="1" aria-label="Add one">+</button><span class="num">${q}</span><button type="button" data-q="${p.id}" data-d="-1" aria-label="Remove one">−</button></div>`;
 return big?`<button type="button" class="big" data-add="${p.id}">Add to bag</button>`:`<button type="button" class="plus" data-add="${p.id}" aria-label="Add ${esc(p.name)} to bag">+</button>`};
const nrow=p=>{const n=PX[p.id]||[];return `<div class="nrow">${n.slice(0,4).map(it=>pic(it,26)).join('')}${n.length>4?`<small>+${n.length-4}</small>`:''}</div>`};
const card=p=>`<article class="pc"><a href="#/p/${p.id}">${img(p)}<div class="gr">${grade(p)}</div><h3>${esc(dn(p.name))}</h3></a>${nrow(p)}<div class="pr"><span><b class="num">${fmt(p.price)} EGP</b>${p.oldPrice?`<s class="num">${fmt(p.oldPrice)} EGP</s>`:''}</span>${ctl(p)}</div></article>`;
/* picture tiles */
(function(){const line={orig:'<svg viewBox="0 0 64 48"><path d="M8 40h48M10 40 6 14l14 12 12-18 12 18 14-12-4 26"/></svg>',hq:'<svg viewBox="0 0 64 64"><path d="M32 6l6 20 20 6-20 6-6 20-6-20-20-6 20-6z"/></svg>'};
const T6=[['set','Sets & gifts','img/yara-set-lattafa-inspired.jpg'],['mirror','Mirror Original','img/kashmir-musk-100ml-inspired.jpg'],['original','Original',null,'orig',''],['new','New in','img/signature-silver-100ml-inspired.jpg'],['hq','High Quality',null,'hq','l'],['women','Women','img/sense-set-laverne-inspired.jpg']];
document.getElementById('tiles').innerHTML=T6.map(([t,l,im,ic,cl])=>{const L=NW.filter(t);return `<a href="#all" class="tile${im?'':' t '+cl}" data-t="${t}">${im?`<img src="${im}" alt="" loading="lazy">`:line[ic]}<span><b>${l}</b><small class="num">${L.length} items · from ${fmt(NW.minPrice(L))} EGP</small></span></a>`}).join('')})();
/* finder */
let SEL=[],TM='all',WHO='all',FN=8;
const BOT=()=>{const cs=SEL.map(k=>NT.by[k].c);const h=[0,0,0];const n=cs.length;const lay=[];const top=70,bot=156,H=(bot-top);
 for(let i=0;i<n;i++){const y1=bot-H*(i+1)/3,y0=bot-H*i/3;lay.push(`<rect x="0" y="${y1}" width="120" height="${y0-y1+1}" fill="${cs[i]}"/>`)}
 return `<svg viewBox="0 0 120 170"><defs><clipPath id="bc"><path d="M24 70 Q24 60 34 58 L86 58 Q96 60 96 70 L96 150 Q96 162 84 162 L36 162 Q24 162 24 150 Z"/></clipPath><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
 <rect x="48" y="14" width="24" height="18" rx="3" fill="#d9c08a"/><rect x="44" y="30" width="32" height="10" rx="2" fill="#b08d4a"/><rect x="53" y="40" width="14" height="18" fill="#3a352c"/>
 <g clip-path="url(#bc)"><rect x="0" y="0" width="120" height="170" fill="#26231e"/>${lay.join('')}<rect x="24" y="58" width="36" height="104" fill="url(#gl)"/></g>
 <path d="M24 70 Q24 60 34 58 L86 58 Q96 60 96 70 L96 150 Q96 162 84 162 L36 162 Q24 162 24 150 Z" fill="none" stroke="#d9c08a" stroke-width="2.5"/>
 <text x="60" y="${n?118:112}" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="14" letter-spacing="3" fill="${n?'#fff':'#d9c08a'}" opacity=".9">NAWARA</text></svg><small>${n?SEL.map(k=>NT.by[k].ar).join(' + '):'Pick up to 3'}</small>`};
function wheel(){const w=document.getElementById('wheel');const L=NT.list;const R=41;
 w.innerHTML=L.map((n,i)=>{const a=(-90+360/L.length*i)*Math.PI/180;const on=SEL.includes(n.k);return `<button type="button" class="np" data-note="${n.k}" aria-pressed="${on}" ${!on&&SEL.length>=3?'disabled':''} style="left:${(50+R*Math.cos(a)).toFixed(2)}%;top:${(50+R*Math.sin(a)).toFixed(2)}%">${ni(n.k,50)}<span>${n.ar}</span></button>`}).join('')+`<div class="bot" aria-live="polite">${BOT()}</div>`}
const DAY=['morning','work','university'];
function matches(){return P.filter(p=>{const o=p.occ||[];if(TM==='day'&&!o.some(x=>DAY.includes(x)))return false;if(TM==='night'&&!o.includes('evening'))return false;if(WHO!=='all'&&p.gender!==WHO)return false;return true})
 .map(p=>({p,m:SEL.filter(k=>NO[p.id].includes(k)).length})).filter(x=>!SEL.length||x.m>0).sort((a,b)=>b.m-a.m||a.p.rank-b.p.rank)}
function finder(){wheel();const L=matches();const el=document.getElementById('fres');
 const full=SEL.length?L.filter(x=>x.m===SEL.length).length:0;
 el.innerHTML=`<div class="hd2"><b class="num">${SEL.length?`${L.length} perfumes with at least one of your notes${SEL.length>1?` · ${full} with all of them`:''}`:`${L.length} perfumes`}</b>${SEL.length?'<button type="button" id="fclr">Clear selection</button>':''}</div>`+(L.length?`<div class="grid">${L.slice(0,FN).map(x=>card(x.p)).join('')}</div>${L.length>FN?'<button type="button" class="more" id="fmore" style="border-color:#d9c08a;color:#d9c08a">Show more</button>':''}`:'<p class="empty">No perfume matches this choice. Try another note.</p>')}
document.addEventListener('click',e=>{const n=e.target.closest('[data-note]');if(n){const k=n.dataset.note;SEL=SEL.includes(k)?SEL.filter(x=>x!==k):SEL.length<3?[...SEL,k]:SEL;FN=8;finder();return}
 const t=e.target.closest('[data-tm]');if(t){TM=t.dataset.tm;document.querySelectorAll('[data-tm]').forEach(b=>b.setAttribute('aria-pressed',b===t));FN=8;finder();return}
 const g=e.target.closest('[data-who]');if(g){WHO=g.dataset.who;document.querySelectorAll('[data-who]').forEach(b=>b.setAttribute('aria-pressed',b===g));FN=8;finder();return}
 if(e.target.id==='fclr'){SEL=[];finder();return}if(e.target.id==='fmore'){FN+=8;finder();return}});
/* day / night rails */
const rails=()=>{document.getElementById('day').innerHTML=P.filter(p=>(p.occ||[]).some(x=>DAY.includes(x))&&!(p.occ||[]).includes('evening')).slice(0,12).map(card).join('');
 document.getElementById('night').innerHTML=P.filter(p=>(p.occ||[]).includes('evening')).slice(0,12).map(card).join('')};
/* brands */
const brandOf=p=>{const m=p.name.split(' — ')[1];return m?m.trim().toUpperCase():''};
const BR={};P.forEach(p=>{const b=brandOf(p);if(b)BR[b]=(BR[b]||0)+1});
const BRL=Object.keys(BR).filter(b=>BR[b]>=2).sort((a,b)=>BR[b]-BR[a]);
let T='all',BRAND='',N=12;
document.getElementById('brands').innerHTML=BRL.map(b=>`<button type="button" data-brand="${esc(b)}" aria-pressed="false">${esc(b)}</button>`).join('');
const TABS=[['all','All'],['original','Original'],['mirror','Mirror Original'],['hq','High Quality'],['set','Sets & gifts'],['new','New in'],['women','Women'],['men','Men']];
document.getElementById('tabs').innerHTML=TABS.map(([t,l])=>`<button type="button" data-t="${t}" aria-pressed="${t==='all'}">${l}</button>`).join('');
/* gift box */
function giftBox(){const ch=NW.ALL[901].gift;
 document.getElementById('giftbox').innerHTML=`<div class="t"><div><span class="kick">GIFT BOX</span><h2>Build a gift box of 3 mini perfumes</h2><p>Pick 3 perfumes in 30 ml and we pack them in a gift box.</p></div><span class="sv">You save 45 EGP</span></div>
 <div class="gbp">${[0,1,2].map(i=>`<div class="s">${img(ch[i])}<label for="gs${i}">${['First','Second','Third'][i]} perfume</label><select id="gs${i}" data-gs="${i}">${NW.GPOOL.map(g=>`<option value="${g.id}"${g.id===ch[i].id?' selected':''}>${esc(g.name.split('—')[0].trim())} (${NW.GENDER[g.gender]})</option>`).join('')}</select></div>`).join('')}</div>
 <div class="ft"><div><b class="num">690 EGP</b><s class="num">735 EGP</s><small>3 × 30 ml · 230 EGP a bottle · <a href="#/p/901" style="text-decoration:underline">Box details</a></small></div><button type="button" class="go" data-add="901">+ Add the box to bag</button></div>`}
document.addEventListener('change',e=>{if(!e.target.closest('[data-gs]'))return;NW.setGift([0,1,2].map(i=>Number(document.getElementById('gs'+i).value)));giftBox();document.dispatchEvent(new Event('nw-redraw'))});
function bundles(){document.getElementById('bundles').innerHTML=D.B.map(b=>{const q=NW.cart()[b.id]||0;return `<div class="bnd"><div><b>${esc(dn(b.name))}</b><small class="num">${fmt(b.price)} EGP<s>${fmt(b.oldPrice)}</s></small></div>${q?ctl(b):`<button type="button" class="add" data-add="${b.id}">Add</button>`}</div>`}).join('')}
function draw(){const q=document.getElementById('q').value.trim().toLowerCase();let L=NW.filter(T).filter(p=>!q||(p.name+' '+p.grade+' '+(NO[p.id]||[]).map(k=>NT.by[k].ar).join(' ')).toLowerCase().includes(q));
 if(BRAND)L=L.filter(p=>brandOf(p)===BRAND);
 document.getElementById('grid').innerHTML=L.slice(0,N).map(card).join('')||'<p style="color:var(--muted)">No results. Try another name.</p>';
 document.getElementById('allN').textContent=L.length+' items';document.getElementById('more').hidden=L.length<=N;
 document.getElementById('allT').textContent=BRAND||(T==='all'?'All perfumes':TABS.find(c=>c[0]===T)[1]);
 document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===T&&!BRAND));
 document.querySelectorAll('#brands button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.brand===BRAND));bundles();}
document.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t){T=t.dataset.t;BRAND='';N=12;draw();return}
 const b=e.target.closest('[data-brand]');if(b){BRAND=BRAND===b.dataset.brand?'':b.dataset.brand;T='all';N=12;draw();document.getElementById('all').scrollIntoView({behavior:'smooth'})}});
document.getElementById('more').onclick=()=>{N+=12;draw()};
/* perfume page */
function page(id){const p=NW.ALL[id];const el=document.getElementById('page');if(!p){location.hash='#/';return}
 const nk=NO[p.id]||NT.of(p);const px=PX[p.id]||NT.pics(p);
 const W=Math.min(innerWidth-32,560);const R=W*.355;
 const bursts=px.slice(0,7).map((it,i,a)=>{const ang=(-90+360/a.length*i)*Math.PI/180;const x=Math.round(Math.cos(ang)*R),y=Math.round(Math.sin(ang)*R*1.02);
  const sm=W<440,S=sm?(a.length>5?54:62):(a.length>5?76:88),fv=`--dx:${(i%2?1:-1)*(5+i*2)}px;--dy:${(i%3-1)*7}px;--d:${(.3+i*.13).toFixed(2)}s`,ly=y<0?y-Math.round(S/2)-(sm?11:13):y+Math.round(S/2)+(sm?11:13);
  return `<span class="burst" style="--x:${x}px;--y:${y}px;${fv};--s:${S}px">${it.photo?`<img class="bimg" src="${it.photo}" alt="" style="width:${S}px;height:${S}px">`:pic(it,Math.round(S*.72))}</span><span class="burst blab" style="--x:${x}px;--y:${ly}px;${fv}">${it.ar}</span>`}).join('');
 const rel=P.filter(x=>x.id!==p.id&&x.grade===p.grade&&(NO[x.id]||[]).some(k=>nk.includes(k))).slice(0,4);
 const wa=`https://wa.me/${D.C.whatsappNumber}?text=${encodeURIComponent(NW.plain(`Hello ${D.C.brandName}\nI would like to order: ${p.name} [${grade(p)}] (${p.size}) — ${fmt(p.price)} EGP`))}`;
 el.innerHTML=`<button type="button" class="back" id="back">← Back to store</button>
 <div class="ppg"><div class="pcard"><div class="pstage"><div class="glow"></div><div class="core">${img(p.gift?p.gift[0]:p)}</div>${bursts}</div><div class="obar"><span><b class="num">${fmt(p.price)} EGP</b>${p.oldPrice?`<s class="num">${fmt(p.oldPrice)} EGP</s>`:''}</span><button type="button" data-buy="${p.id}">Order now</button></div></div>
 <div class="ppx"><span class="gp">${grade(p)}</span><h1>${esc(dn(p.name))}</h1><div class="mt">${NW.GENDER[p.gender]||''} · ${esc(p.size)}</div>
 <div class="pr"><b class="num">${fmt(p.price)} EGP</b>${p.oldPrice?`<s class="num">${fmt(p.oldPrice)} EGP</s>`:''}</div>
 <div class="act">${ctl(p,true)}<a class="wa" href="${wa}" target="_blank" rel="noopener noreferrer">Order on WhatsApp</a></div>
 ${px.length?`<h4>Notes</h4><div class="nlist">${px.map(it=>`<div>${pic(it,64)}${it.ar}</div>`).join('')}</div>`:''}
 ${p.ing&&p.ing.length&&p.id!==901?`<h4>Notes as listed</h4><div class="tags">${p.ing.map(([l])=>`<span>${esc(l)}</span>`).join('')}</div>`:''}
 ${p.gift?`<h4>In the box</h4><div class="gbl">${p.gift.map((g,i)=>`<div><span>${i+1}. ${esc(g.name)}</span><span>30 ml</span></div>`).join('')}</div>`:''}
 ${p.occ&&p.occ.length?`<h4>Best for</h4><div class="tags">${p.occ.map(o=>`<span>${esc(dn(OCC[o]||o))}</span>`).join('')}</div>`:''}
 ${p.desc?`<div class="box"><h4 style="margin-top:0">About this perfume</h4><p class="tx">${esc(p.desc)}</p></div>`:''}
 ${p.notes?`<div class="box"><h4 style="margin-top:0">Details</h4><p class="tx">${esc(p.notes)}${p.sizes?'\n'+esc(p.sizes):''}</p></div>`:''}
 </div></div>${rel.length?`<div class="h2"><h2>Perfumes with the same notes</h2></div><div class="grid">${rel.map(card).join('')}</div>`:''}`;
 document.getElementById('back').onclick=()=>{location.hash='#/'}}
function route(){const old=location.hash.match(/^#\/product\/(\d+)/);if(old)history.replaceState(null,'','#/p/'+old[1]);const m=location.hash.match(/^#\/p\/(\d+)/);const home=document.getElementById('home'),pg=document.getElementById('page');
 if(m){home.hidden=true;pg.hidden=false;page(Number(m[1]));try{scrollTo(0,0)}catch(e){}}else{const was=pg.hidden;pg.hidden=true;home.hidden=false;if(!was)try{scrollTo(0,0)}catch(e){};const id=location.hash.slice(1);if(id&&id[0]!=='/'){const t=document.getElementById(id);t&&t.scrollIntoView()}}}
addEventListener('hashchange',route);
document.getElementById('q').addEventListener('input',()=>{N=12;if(!document.getElementById('page').hidden)location.hash='#/';draw()});
document.getElementById('q').addEventListener('keydown',e=>{if(e.key==='Enter')document.getElementById('all').scrollIntoView({behavior:'smooth'})});
const bar=()=>document.getElementById('cbar').classList.toggle('on',NW.count()>0);
const redraw=()=>{draw();rails();finder();bar();const m=location.hash.match(/^#\/p\/(\d+)/);if(m&&!document.getElementById('page').hidden){const a=document.querySelector('#page .act');if(a)a.innerHTML=ctl(NW.ALL[Number(m[1])],true)+a.querySelector('.wa').outerHTML}};
NW.onChange(redraw);document.addEventListener('nw-redraw',redraw);
giftBox();draw();rails();finder();bar();route();
document.getElementById('rv').innerHTML=D.R.map(r=>`<div dir="rtl" lang="ar"><span class="st" aria-label="${r.rating} of 5">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</span><b>${esc(r.name)}</b><small>${esc(r.gov)} · <bdi dir="ltr">${esc(r.product)}</bdi></small><p>${esc(r.text)}</p></div>`).join('');
const TL=['Delivery to every governorate in Egypt','50% deposit, rest on delivery, or pay online','Exchange within 3 days if the pack is sealed'];let ti=0;setInterval(()=>{ti=(ti+1)%3;document.getElementById('d6bar').textContent=TL[ti]},3500);

document.addEventListener('click',e=>{const b=e.target.closest('[data-buy]');if(!b)return;e.preventDefault();const id=Number(b.dataset.buy);if(!NW.cart()[id])NW.add(id,1);NW.openCheckout()});
