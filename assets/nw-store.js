NW.init();
const {P,D,esc,fmt,img,grade}=NW;
const OCC=D.OCC||{};
const ctl=(p,big)=>{const q=NW.cart()[p.id]||0;if(q)return `<div class="stp"><button type="button" data-q="${p.id}" data-d="1" aria-label="زود">+</button><span class="num">${q}</span><button type="button" data-q="${p.id}" data-d="-1" aria-label="قلل">−</button></div>`;
 return big?`<button type="button" class="big" data-add="${p.id}">أضف للسلة</button>`:`<button type="button" class="plus" data-add="${p.id}" aria-label="أضف ${esc(p.name)} للسلة">+</button>`};
const card=p=>`<article class="pc"><a href="#/p/${p.id}">${img(p)}<div class="gr">${grade(p)}</div><h3>${esc(p.name)}</h3></a><div class="sz">${NW.GENDER[p.gender]} · ${esc(p.size)}</div><div class="pr"><span><b class="num">${fmt(p.price)} ج.م</b>${p.oldPrice?`<s class="num">${fmt(p.oldPrice)} ج.م</s>`:''}</span>${ctl(p)}</div></article>`;
const CH=[['all','🛍️','الكل'],['original','👑','Original'],['mirror','💎','Mirror Original'],['hq','✨','High Quality'],['set','🎁','سيت وهدايا'],['new','🆕','وصل حديثاً'],['women','🌸','حريمي'],['men','🧔','رجالي']];
document.getElementById('chips').innerHTML=CH.map(([t,i,l])=>`<button type="button" class="chip" data-t="${t}" aria-pressed="${t==='all'}"><i>${i}</i><span>${l}</span></button>`).join('');
let T='all',N=12;
const gs=()=>{try{return JSON.parse(localStorage.getItem(window.NW_LIVE?'nawara_gift_v2':'nawara_sample_gift'))||[61,65,62]}catch(e){return[61,65,62]}};
function giftBox(){const ids=gs();const ch=NW.ALL[901].gift;
 document.getElementById('giftbox').innerHTML=`<div class="t"><div><span class="eb">🎁 بوكس هدية نوارة · 🆕 New Arrival</span><h2>صمّم بوكس هدية بـ 3 برفانات ميني</h2><p>اختار 3 عطور 30 مل، ونجهزهملك في بوكس هدية.</p></div><span class="sv">وفّرت 45 ج.م</span></div>
 <div class="gbp">${[0,1,2].map(i=>`<div class="s">${img(ch[i])}<label for="gs${i}">العطر ${['الأول','الثاني','الثالث'][i]}</label><select id="gs${i}" data-gs="${i}">${NW.GPOOL.map(g=>`<option value="${g.id}"${g.id===ch[i].id?' selected':''}>${esc(g.name.split('—')[0].trim())} (${NW.GENDER[g.gender]})</option>`).join('')}</select></div>`).join('')}</div>
 <div class="ft"><div><b class="num">690 ج.م</b><s class="num">735 ج.م</s><small>3 × 30 مل · الزجاجة بـ 230 ج.م · <a href="#/p/901" style="text-decoration:underline">تفاصيل البوكس</a></small></div><button type="button" class="go" data-add="901">+ أضف البوكس للسلة</button></div>`;}
document.addEventListener('change',e=>{const s=e.target.closest('[data-gs]');if(!s)return;const ids=[0,1,2].map(i=>Number(document.getElementById('gs'+i).value));NW.setGift(ids);giftBox();NW.onChange&&document.dispatchEvent(new Event('nw-redraw'))});
function bundles(){document.getElementById('bundles').innerHTML=D.B.map(b=>{const q=NW.cart()[b.id]||0;return `<div class="bnd"><div><b>${esc(b.name)}</b><small class="num">${fmt(b.price)} ج.م<s>${fmt(b.oldPrice)}</s></small></div>${q?ctl(b):`<button type="button" class="add" data-add="${b.id}">أضف</button>`}</div>`}).join('')}
function draw(){const q=document.getElementById('q').value.trim().toLowerCase();const L=NW.filter(T).filter(p=>!q||(p.name+' '+p.grade).toLowerCase().includes(q));
 document.getElementById('grid').innerHTML=L.slice(0,N).map(card).join('')||'<p style="color:var(--muted)">مفيش نتايج. جرّب اسم تاني.</p>';
 document.getElementById('allN').textContent=L.length+' منتج';document.getElementById('more').hidden=L.length<=N;
 document.getElementById('allT').textContent=T==='all'?'كل العطور':CH.find(c=>c[0]===T)[2];
 document.querySelectorAll('#chips .chip').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===T));
 document.getElementById('best').innerHTML=P.slice(0,8).map(card).join('');bundles();}
function page(id){const p=NW.ALL[id];const el=document.getElementById('page');if(!p){location.hash='#/';return}
 const gc=p.grade==='Original'?'':p.grade==='Mirror Original'?'m':'h';
 const notes=(p.ing&&p.ing.length>=2)?p.ing:(p.occ||[]).map(o=>[OCC[o]||o,'#c9a96a']);
 const W=Math.min(innerWidth,520),R=W*.46;
 const fly=notes.slice(0,6).map(([l,c],i,a)=>{const ang=(-90+(360/a.length)*i)*Math.PI/180;const x=Math.round(Math.cos(ang)*R*.58),y=Math.round(Math.sin(ang)*R*.9);return `<span class="fly" style="--x:${x}px;--y:${y}px;--dx:${(i%2?1:-1)*(6+i*2)}px;--dy:${(i%3-1)*8}px;--d:${(.25+i*.14).toFixed(2)}s"><i style="background:${esc(c)}"></i>${esc(l)}</span>`}).join('');
 const pics=`<div class="orb">${p.gift?img(p.gift[0]):img(p)}${fly}</div>${p.gift?`<div class="gal">${p.gift.map(g=>img(g)).join('')}</div>`:''}`;
 const rel=P.filter(x=>x.id!==p.id&&(x.grade===p.grade)&&(x.gender===p.gender||x.gender==='unisex')).slice(0,4);
 const wa=`https://wa.me/${D.C.whatsappNumber}?text=${encodeURIComponent(NW.plain(`مرحباً ${D.C.brandName}\nأرغب في طلب: ${p.name} [${grade(p)}] (${p.size}) — ${fmt(p.price)} ج.م`))}`;
 el.innerHTML=`<button type="button" class="back" id="back">→ رجوع للاستور</button>
 <div class="ppg"><div class="ppi">${pics}</div><div class="ppx"><span class="gp ${gc}">${grade(p)}</span><h1>${esc(p.name)}</h1><div class="mt">${NW.GENDER[p.gender]||''} · ${esc(p.size)}</div>
 <div class="pr"><b class="num">${fmt(p.price)} ج.م</b>${p.oldPrice?`<s class="num">${fmt(p.oldPrice)} ج.م</s>`:''}</div>
 <div class="act">${ctl(p,true)}<a class="wa" href="${wa}" target="_blank" rel="noopener noreferrer">اطلب واتساب</a></div>
 ${p.gift?`<h4>محتويات البوكس</h4><div class="gbl">${p.gift.map((g,i)=>`<div><span>${i+1}. ${esc(g.name)}</span><span>30 مل</span></div>`).join('')}</div><p class="tx" style="margin-top:10px">3 زجاجات ميني × 30 مل من اختيارك (إجمالي 90 مل). غيّر الاختيار من بوكس الهدية في الصفحة الرئيسية.</p>`:''}
 ${p.occ&&p.occ.length?`<h4>يناسب</h4><div class="tags">${p.occ.map(o=>`<span>${esc(OCC[o]||o)}</span>`).join('')}</div>`:''}
 ${p.ing&&p.ing.length?`<h4>المكونات</h4><div class="tags">${p.ing.map(([l,c])=>`<span><i style="background:${esc(c)}"></i>${esc(l)}</span>`).join('')}</div>`:''}
 ${p.desc?`<div class="box"><h4 style="margin-top:0">عن العطر</h4><p class="tx">${esc(p.desc)}</p></div>`:''}
 ${p.notes?`<div class="box"><h4 style="margin-top:0">التفاصيل</h4><p class="tx">${esc(p.notes)}${p.sizes?'\n'+esc(p.sizes):''}</p></div>`:''}
 </div></div>${rel.length?`<div class="h2"><h2>ممكن يعجبك كمان</h2></div><div class="grid">${rel.map(card).join('')}</div>`:''}`;
 document.getElementById('back').onclick=()=>{location.hash='#/'};}
function route(){const old=location.hash.match(/^#\/product\/(\d+)/);if(old){history.replaceState(null,'','#/p/'+old[1])}const m=location.hash.match(/^#\/p\/(\d+)/);const home=document.getElementById('home'),pg=document.getElementById('page');
 if(m){home.hidden=true;pg.hidden=false;page(Number(m[1]));scrollTo(0,0)}else{const was=pg.hidden;pg.hidden=true;home.hidden=false;if(!was)scrollTo(0,0);const id=location.hash.slice(1);if(id&&id[0]!=='/'){const t=document.getElementById(id);t&&t.scrollIntoView()}}}
addEventListener('hashchange',route);
document.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t){T=t.dataset.t;N=12;draw();document.getElementById('all').scrollIntoView({behavior:'smooth'})}});
document.getElementById('more').onclick=()=>{N+=12;draw()};
document.getElementById('q').addEventListener('input',()=>{N=12;if(!document.getElementById('page').hidden)location.hash='#/';draw();});
document.getElementById('q').addEventListener('keydown',e=>{if(e.key==='Enter')document.getElementById('all').scrollIntoView({behavior:'smooth'})});
const bar=()=>document.getElementById('cbar').classList.toggle('on',NW.count()>0);
const redraw=()=>{draw();bar();const m=location.hash.match(/^#\/p\/(\d+)/);if(m&&!document.getElementById('page').hidden){const a=document.querySelector('#page .act');if(a){a.innerHTML=ctl(NW.ALL[Number(m[1])],true)+a.querySelector('.wa').outerHTML}}};
NW.onChange(redraw);document.addEventListener('nw-redraw',redraw);
giftBox();draw();bar();route();
document.getElementById('rv').innerHTML=D.R.slice(0,3).map(r=>`<div><span class="st">★★★★★</span><b>${esc(r.name)}</b><small>${esc(r.gov)} · ${esc(r.product)}</small><p>${esc(r.text)}</p></div>`).join('');
const TL=['التوصيل لجميع محافظات مصر','حجز 50% والباقي عند الاستلام أو سداد إلكتروني','استبدال خلال 3 أيام لو العبوة مقفولة'];let ti=0;setInterval(()=>{ti=(ti+1)%3;document.getElementById('d4bar').textContent=TL[ti]},3500);
