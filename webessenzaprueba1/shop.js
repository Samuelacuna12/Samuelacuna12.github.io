'use strict';
const special=[{"id":51,"name":"Yara Elixir","brand":"Lattafa","tone":"flor","profile":"Frutal y gourmand","description":"Fresa, grosella negra y flores blancas sobre un fondo cremoso.","occasion":"Para quien busca un aroma dulce con un giro frutal.","image":"https://yauras.cl/cdn/shop/files/2_76097a67-bd94-4056-a6f4-14d97bf004b9_1995x1995.png?v=1768497448","special":true},{"id":52,"name":"Odyssey Homme Black","brand":"Armaf","tone":"madera","profile":"Ámbar y vainilla","description":"Vainilla y ámbar con un toque de especias, iris y cuero.","occasion":"Para una cena o una noche fresca.","image":"https://aromica.mx/cdn/shop/files/Botella_fondo_blanco_Odyssey_black.jpg?v=1766508323&width=1206","special":true},{"id":53,"name":"1 Million Eau de Toilette","brand":"Rabanne","tone":"ambar","profile":"Cítrico y especiado","description":"Una salida fresca de mandarina y menta da paso a la canela y el cuero.","occasion":"Para una salida en la que quieras llevar un aroma cálido.","image":"https://highfy.pk/cdn/shop/products/3349666007921-486789_157b2b47-dc3e-488d-bc95-0606625192e0.jpg?v=1706101527&width=1445","special":true}];
const byId=id=>PERFUMES.find(p=>p.id===Number(id))||special.find(p=>p.id===Number(id));
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset=key=>ASSETS[key]||key;
const photo=p=>p.special?(ASSETS['extra'+p.id]||p.image):asset(p.image);
const el=id=>document.getElementById(id);
const arrow='';
const closeIcon='<svg viewBox="0 0 24 24"><path d="m5 5 14 14m0-14L5 19"/></svg>';
const collectionOrder=[2,35,41,30,9,22,17,44,...PERFUMES.map(p=>p.id)].filter((id,i,a)=>a.indexOf(id)===i);
const ordered=collectionOrder.map(byId);
const price=n=>new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',maximumFractionDigits:0}).format(n).replace(/\s/g,'');
const prices=[0,0,235000,299900,369900];
function matchBox(ids){
 return ids.length===2 && boxes.find(g=>g.i!==10 && ((g.ids[0]===ids[0]&&g.ids[1]===ids[1])||(g.ids[1]===ids[0]&&g.ids[0]===ids[1])))
}
function quote(ids){
 const base=Math.max(...ids.map(id=>byId(id).price));
 return {base,amount:ids.length===1?base:(matchBox(ids)?.amount??prices[ids.length])}
}
function quoteText(ids,qty=1){return price(quote(ids).amount*qty)+' COP'}
function subtotal(lines){return price(lines.reduce((s,l)=>s+amountFor(l)*l.q,0))+' COP'}
function packRate(n){return price(prices[n])}
function comboRate(ids=pick){
 const {amount,base}=quote(ids),save=ids.reduce((s,id)=>s+byId(id).price,0)-amount;
 return '<strong>Total</strong><span>'+quoteText(ids)+'</span>'+(ids.length>1?'<small>Ahorras '+price(save)+' frente a comprarlos por separado.</small>':'')
}
const edit={query:'',brand:'',family:'',order:'original'};
let currentSlide=0,quantity=1,panelMode='',noticeTimer;
const storageKey='essenza.seleccion.v2';
function getBag(){try{const list=JSON.parse(localStorage.getItem(storageKey)||'[]');return Array.isArray(list)?list.filter(l=>l&&Array.isArray(l.ids)&&l.ids.length>0&&l.ids.length<=4&&l.ids.every(id=>byId(id))&&Number.isSafeInteger(l.q)&&l.q>0).map(l=>({ids:l.ids.map(Number),q:Math.min(99,l.q),gift:typeof l.gift==='string'?l.gift:''})):[]}catch{return []}}
let bag=getBag();
function bagUpdate(){try{localStorage.setItem(storageKey,JSON.stringify(bag))}catch{}const n=bag.reduce((v,l)=>v+l.q*l.ids.length,0);el('bagCount').textContent=n;el('bagToggle').setAttribute('aria-label','Abrir mi selección, '+n+' perfumes')}
function notify(msg){const t=el('toast');t.textContent=msg;t.classList.add('show');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>t.classList.remove('show'),2400)}
function add(ids,q,gift=""){const key=ids.slice().sort((a,b)=>a-b).join('-');const item=bag.find(l=>(l.gift||'')===gift&&l.ids.slice().sort((a,b)=>a-b).join('-')===key);if(item)item.q=Math.min(99,item.q+q);else bag.push({ids:[...ids],q,gift});bagUpdate();openBag()}
const perfumeHref=p=>SHOP.pages?'perfumes/'+p.key+'/index.html':'#perfume/'+p.key;
function img(p,attrs=''){if(p.special)attrs+=' style="mix-blend-mode:multiply;object-fit:contain;filter:none"';return '<img referrerpolicy="no-referrer" src="'+esc(photo(p))+'" alt="'+esc(p.name+' de '+p.brand)+'" data-photo="'+p.id+'" '+attrs+'>'}
function recoverPhoto(e){const tag=e.target;if(!(tag instanceof HTMLImageElement)||!tag.dataset.photo)return;const p=byId(tag.dataset.photo);if(!tag.dataset.retry&&p.backup&&photo(p)!==p.backup){tag.dataset.retry='1';tag.src=p.backup;return}const fallback=document.createElement('span');fallback.className='photoalt';fallback.textContent=p.brand;fallback.setAttribute('aria-label','Fotografía sin cargar de '+p.name);tag.replaceWith(fallback)}
document.addEventListener('error',recoverPhoto,true);
function card(p){return '<a class="card" href="'+perfumeHref(p)+'"><div class="bottlebox">'+img(p,'loading="lazy" decoding="async"')+'</div><div class="info"><span class="designer">'+esc(p.brand)+'</span><h3>'+esc(p.name)+'</h3><span class="'+(p.price?'cardprice':'profile')+'">'+esc(p.price?price(p.price)+' COP':p.profile)+'</span></div></a>'}
function cards(items){return items.map(card).join('')}
function sectionTitle(s,title,link,href){return '<div class="sectionhead"><div><p class="eyebrow">'+s+'</p><h2>'+title+'</h2></div>'+(link?'<a class="textlink" href="'+href+'">'+link+arrow+'</a>':'')+'</div>'}
const campaigns=[
 {id:17,short:'Lovely Cherie',art:'cereza',alt:'Cerezas maduras, una de ellas abierta',headline:'Cereza madura.',finish:'Almendra dulce.'},
 {id:36,short:'Khamrah Qahwa',art:'cafe',alt:'Espresso sobre una taza oscura',headline:'Café recién molido.',finish:'Especias y un fondo dulce.'},
 {id:3,short:'Libre',art:'piel',alt:'Retrato en blanco y negro de una mujer oliendo su muñeca',headline:'Lavanda en la piel.',finish:'Un floral con fondo de vainilla.'}
];
const topIds=[14,21,31,34];
const comboDefaults={2:[9,43],3:[8,24,40],4:[6,29,45,17]};
const comboTitles={2:'El dúo',3:'El trío',4:'El cuarteto'};
const comboTag={2:'Dos maneras de llevar el día.',3:'Tres perfiles para alternar.',4:'Cuatro fragancias para compartir.'};
function packLabel(n){return n===1?'Perfume individual':'Combo de '+n}
function palette(t){return [(['flor','citrico','fruta'].includes(t)?'#F8F6F2':'#E9E2D7'),'#111111']}
function tint(p){const [bg,ink]=palette(p.tone);return '--tone:'+bg+';--tone-ink:'+ink}
function scene(t){return asset('assets/ed-'+(t==='fruta'?'flor':t)+'.webp')}
function campaignPhoto(p){
 const kind=({3:'piel',17:'cereza',36:'cafe'})[p.id];
 return kind?asset('assets/camp-'+kind+'.webp'):scene(p.tone)
}
function hero(){
 const c=campaigns[currentSlide],p=byId(c.id);
 const tabs=campaigns.map((x,i)=>'<button data-slide="'+i+'" aria-pressed="'+(i===currentSlide)+'">'+esc(x.short)+'</button>').join('');
 return '<section class="cover" aria-label="Fragancia destacada">'+
 '<div class="cover-scene"><img src="'+asset('assets/camp-'+c.art+'.webp')+'" alt="'+esc(c.alt)+'" fetchpriority="high"></div>'+
 '<div class="cover-words"><div class="cover-copy"><p class="cover-house">'+esc(p.brand)+'</p><h2>'+esc(c.headline)+'</h2><p class="cover-finish">'+esc(c.finish)+'</p><p class="hero-price">'+price(p.price)+' COP</p><a class="button" href="'+perfumeHref(p)+'">Descubrir '+esc(p.name)+'</a></div><div class="cover-switch" aria-label="Perfumes destacados">'+tabs+'</div></div>'+
 '<a class="cover-vial" href="'+perfumeHref(p)+'" aria-label="Ver '+esc(p.name)+'"><div>'+img(p,'fetchpriority="high"')+'</div><span>'+esc(p.name)+'</span></a></section>'
}
function home(){return '<h1 class="visuallyhidden">Essenza · Perfumería multimarca</h1><div id="heroSlot">'+hero()+'</div><section id="ventas"><div class="sectionhead"><div><p class="eyebrow">La colección Essenza</p><h2>Los más vendidos</h2><p class="sectionnote">Cuatro fragancias para descubrir la colección.</p></div><a class="textlink" href="#coleccion">Ver los 50 perfumes</a></div><div class="productgrid">'+cards(topIds.map(byId))+'</div></section><section class="combo-campaign"><div><p class="eyebrow">Combos Essenza</p><h2>Elige la pareja.<br>O arma el trío.</h2><p>Del primer café a la última copa. Combina dos, tres o cuatro perfumes a tu gusto.</p></div><div class="combo-routes">'+[2,3,4].map(n=>'<a href="combos/'+n+'/index.html"><em>'+comboTitles[n]+'</em><span>'+n+' perfumes · '+packRate(n)+'</span></a>').join('')+'</div></section>'+sectionTitle('Explora por perfil','Otras fragancias','Ver la colección','#coleccion')+'<div class="productgrid">'+cards([42,22,44,20].map(byId))+'</div>'}

function crumbs(parts){return '<div class="crumb"><a href="#inicio">Inicio</a>'+parts.map(([text,href])=>'<span aria-hidden="true">/</span>'+(href?'<a href="'+href+'">'+esc(text)+'</a>':'<span>'+esc(text)+'</span>')).join('')+'</div>'}
function option(value,label,selected){return '<option value="'+esc(value)+'"'+(value===selected?' selected':'')+'>'+esc(label)+'</option>'}
function matches(p,q){return norm([p.brand,p.name,p.profile,p.segment,p.group,...p.families].join(' ')).includes(norm(q).trim())}
function filtered(group){let res=ordered.filter(p=>(!group||p.group===group)&&(!edit.brand||p.brand===edit.brand)&&(!edit.family||p.families.includes(edit.family))&&matches(p,edit.query));if(edit.order!=='original')res.sort((a,b)=>(edit.order==='za'?-1:1)*a.name.localeCompare(b.name,'es'));return res}
function catalog(group){const brands=[...new Set(PERFUMES.map(p=>p.brand))].sort((a,b)=>a.localeCompare(b,'es'));const families=[...new Set(PERFUMES.flatMap(p=>p.families))].sort();return crumbs([['Colección',group?'#coleccion':''],...(group?[[group,'']]:[])])+'<div class="listing-head"><div><p class="eyebrow">Essenza · Perfumería multimarca</p><h1>'+(group?'Perfumes '+(group==='Unisex'?'unisex':'para '+group.toLowerCase()):'La colección')+'</h1></div><p>$120.000 a $160.000 COP por perfume</p></div><div class="filterline"><div class="facets"><input type="search" id="filterQuery" placeholder="Buscar un perfume" aria-label="Buscar colección" value="'+esc(edit.query)+'"><select id="filterBrand" aria-label="Filtrar por marca">'+option('','Todas las marcas',edit.brand)+brands.map(b=>option(b,b,edit.brand)).join('')+'</select><select id="filterFamily" aria-label="Filtrar por familia">'+option('','Todas las familias',edit.family)+families.map(f=>option(f,f,edit.family)).join('')+'</select><select id="filterOrder" aria-label="Ordenar perfumes">'+option('original','Orden de la colección',edit.order)+option('az','Nombre A–Z',edit.order)+option('za','Nombre Z–A',edit.order)+'</select></div><span class="count" id="resultCount" aria-live="polite"></span></div><div class="productgrid" id="results"></div><div class="gallery-end" id="resultFoot"></div>'}
function refreshCatalog(group){const list=filtered(group);el('resultCount').textContent=list.length+' de '+PERFUMES.filter(p=>!group||p.group===group).length+' perfumes';el('resultFoot').textContent=list.length?'Fin de la selección · '+list.length+' '+(list.length===1?'perfume':'perfumes'):'';el('results').innerHTML=list.length?cards(list):'<div class="empty"><p>Sin coincidencias para estos filtros.</p><button class="button" data-reset>Limpiar filtros</button></div>'}
function rate(p){return p.price?'<p class="rate">'+price(p.price)+' COP</p>':'<p class="rate">$120.000 a $160.000 COP<small>Precio de esta referencia por confirmar.</small></p>'}
function related(p){return ordered.filter(x=>x.id!==p.id&&![11,33].includes(x.id)).map((x,i)=>({x,i,s:x.families.filter(f=>p.families.includes(f)).length*2+Number(x.group===p.group)})).sort((a,b)=>b.s-a.s||a.i-b.i).slice(0,4).map(i=>i.x)}
function styleTitle(title){return '<em>'+esc(title)+'</em>'}
function elements(p){return p.profile.split(/,|\s+y\s+/i).map(s=>s.trim()).filter(Boolean)}
function resizePick(ids,n){
 const chosen=ids.slice(0,n),limit=quote(ids).base;
 const list=related(byId(ids[0])).concat(ordered);
 while(chosen.length<n){
 const other=list.find(p=>p.price<=limit&&!chosen.includes(p.id))||list.find(p=>p.price<=limit);
 chosen.push(other.id)
 }
 return chosen
}
function recommendations(ids,mix,from){
 const n=ids.length,cur=from??quote(ids).amount;
 const link=k=>{
 const next=k===1&&!mix?[PERFUMES.find(x=>x.key===routeParts()[1]).id]:resizePick(ids,k),amount=quote(next).amount;
 const label=k===1?'Solo '+esc(byId(next[0]).name):['','','Dúo','Trío','Cuarteto'][k];
 return '<button type="button" '+(mix?'data-pack':'data-offersize')+'="'+k+'"><span>'+label+' · '+(k>n?'añade '+esc(byId(next.at(-1)).name):'lleva '+k+(k===1?' perfume':' perfumes'))+'</span><b>'+(amount>cur?'+':'−')+price(Math.abs(amount-cur))+'</b></button>'
 };
 return '<div class="es-options">'+(n<4?link(n+1):'')+(n>1?link(n-1):'')+'</div>'
}
function offerPrice(ids){
 const n=ids.length,total=quote(ids).amount;
 const separate=ids.reduce((sum,id)=>sum+byId(id).price,0);
 return '<div class="es-totals"><div><span>'+(n===1?'Precio':'Total del combo')+'</span><strong>'+price(total)+' <small>COP</small></strong></div>'+(n===1?'':'<div class="es-saving"><s>'+price(separate)+'</s><b>Ahorras '+price(separate-total)+'</b></div>')+'</div>'+(n>1?'<small class="es-explain">Puedes repetir referencias.</small>':'')
}
function gallery(p){
 return '<div class="es-gallery"><button type="button" data-view="bottle" aria-label="Ver frasco" aria-pressed="true">'+img(p)+'</button><button type="button" data-view="scene" aria-label="Ver inspiración olfativa" aria-pressed="false"><img src="'+campaignPhoto(p)+'" alt="" loading="lazy"></button></div>'
}
function productOffer(p){
 const n=productPick.length;
 const sizes=[1,2,3,4].map(k=>'<button type="button" data-offersize="'+k+'" aria-pressed="'+(k===n)+'"><span>'+['','Individual','Dúo','Trío','Cuarteto'][k]+'</span><b>'+price(quote(k===1?[p.id]:resizePick(productPick,k)).amount)+'</b></button>').join('');
 const selectors=n===1?'':productPick.map((id,i)=>'<label class="duo-field">Perfume '+(i+1)+'<select data-offerindex="'+i+'">'+comboOptions(id)+'</select></label>').join('');
 return '<fieldset class="offer"><legend>Elige cuántos perfumes llevar</legend><div class="offer-sizes">'+sizes+'</div>'+selectors+'<div id="productTotal" aria-live="polite">'+offerPrice(productPick)+'</div></fieldset><div class="buy"><button class="button primary" data-cod="'+p.id+'">Pedir contraentrega</button></div><div class="es-delivery">Envío gratis en Colombia · 3 a 5 días hábiles</div><button class="secondary-action" data-add="'+p.id+'">Guardar en mi selección</button>'+(n===1?'':recommendations(productPick,false))
}
function refreshOffers(p){
 el('productOffer').innerHTML=productOffer(p);
 el('stickyOfferPrice').textContent=quoteText(productPick);
}
function selectProductSize(n){
 const p=PERFUMES.find(x=>x.key===routeParts()[1]);if(!p||![1,2,3,4].includes(n))return;
 productPick=n===1?[p.id]:resizePick(productPick,n);
 refreshOffers(p);
 el('productOffer').querySelector('[data-offersize="'+n+'"]')?.focus({preventScroll:true});
}
function mixSwitch(k){
 if(k===1){location.href=perfumeHref(byId(pick[0]));return}
 pendingPick=resizePick(pick,k);
 if(location.hash==='#combo/'+k)render();else location.hash='#combo/'+k;
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.pack)mixSwitch(Number(b.dataset.pack));
 if(b.dataset.view){
 const p=PERFUMES.find(x=>x.key===routeParts()[1]);
 const art=b.closest('.pd-art'),bottle=b.dataset.view==='bottle';
 const image=art.querySelector(':scope > img');image.src=bottle?photo(p):campaignPhoto(p);
 image.alt=bottle?p.name+' de '+p.brand:'Inspiración olfativa de '+p.name;
 art.classList.toggle('scene-mode',!bottle);
 art.querySelectorAll('[data-view]').forEach(x=>x.setAttribute('aria-pressed',x===b));
 }
});
function detail(p){
productPick=[p.id];
const facets=elements(p),others=related(p),mate=others.find(x=>x.brand!==p.brand)||others[0],[base,ink]=palette(p.tone);
return crumbs([['Colección','#coleccion'],[p.name,'']])+
'<article class="pd" style="'+tint(p)+'"><div class="pd-open"><div class="pd-art"><div aria-hidden="true" class="pd-ghost">'+esc(p.accord)+'</div>'+img(p,'fetchpriority="high"') +gallery(p)+'<span class="specimen">'+esc(p.brand)+' · '+esc(p.segment)+'</span><a class="photo-link" rel="noopener noreferrer" target="_blank" href="'+esc(photo(p))+'" >Ver el frasco</a></div><div class="pd-summary"><p class="eyebrow">'+esc(p.brand)+' &nbsp;/&nbsp; '+esc(p.group)+'</p><h1>'+esc(p.name)+'</h1><p class="pd-scent">'+esc(p.headline)+'.</p><p class="es-total-top">'+price(p.price)+' <small>COP · Individual</small></p><p class="accords">'+facets.map(x=>'<span>'+esc(x)+'</span>').join('')+'</p><div class="buy-area" id="productOffer">'+productOffer(p)+'</div></div></div>'+
'<section class="portrait"><div class="portrait-copy"><p class="eyebrow">Retrato olfativo</p><h2>'+styleTitle(p.headline)+'</h2><p class="es-story">'+esc(p.description)+'</p><p>'+esc(p.occasion)+'</p></div><div class="portrait-image"><img loading="lazy" src="'+campaignPhoto(p)+'" alt="Composición editorial inspirada en su familia olfativa"></div></section>'+
'<section class="pairing"><div class="paircopy"><p class="eyebrow">Para explorar en pareja</p><h2>Un punto en común.</h2><p>'+esc(mate.name)+' de '+esc(mate.brand)+' comparte '+(p.families.some(f=>mate.families.includes(f))?'el lado '+esc(({Dulces:'dulce',Florales:'floral',Ambarados:'ambarado',Frescos:'fresco',Frutales:'frutal',Amaderados:'amaderado',Especiados:'especiado'})[p.families.find(f=>mate.families.includes(f))])+' de esta selección.':'un lugar en esta selección.')+'</p><button class="textlink" data-pair="'+p.id+','+mate.id+'">Armar este combo</button></div><a class="pair-product" href="'+perfumeHref(mate)+'"><div>'+img(mate,'loading="lazy"')+'</div><span class="designer">'+esc(mate.brand)+'</span><h3>'+esc(mate.name)+'</h3></a></section>'+
'<section class="faq"><div><p class="eyebrow">Antes de pedir</p><h2>Tu pedido.</h2></div><div><details open><summary>¿Cómo pago contraentrega?</summary><p>Elige la cantidad y prepara tu solicitud. Confirma con Essenza el valor completo y la disponibilidad de entrega en tu ciudad. Pagas al recibir el pedido confirmado.</p></details><details><summary>¿Cuánto cuesta el envío?</summary><p>El envío es gratis en Colombia. El plazo estimado es de 3 a 5 días hábiles según la cobertura.</p></details><details><summary>¿Puedo incluir '+esc(p.name)+' en un combo?</summary><p>Sí. Puedes combinarlo con otras referencias en grupos de dos, tres o cuatro. <button class="secondary-action" data-startcombo="'+p.id+'">Crear un combo con este perfume</button></p></details></div></section></article>'+
sectionTitle('La colección','Sigue explorando','Ver las 50','#coleccion')+'<div class="productgrid">'+cards(others)+'</div><div class="mobile-buy"><span>'+esc(p.name)+'<b class="sticky-price" id="stickyOfferPrice">'+price(p.price)+' COP</b></span><button class="button primary" data-cod="'+p.id+'">Pedir contraentrega</button></div>'}
function comboCards(){return [2,3,4].map(n=>'<a class="combo-tile" href="combos/'+n+'/index.html"><div class="combo-bottles">'+comboDefaults[n].map(id=>img(byId(id),'loading="lazy"')).join('')+'</div><div><h2>'+comboTitles[n]+'</h2><span>'+n+' perfumes · '+packRate(n)+'</span></div></a>').join('')}
function comboIndex(){return crumbs([['Combos','']])+'<section class="combo-index"><p class="eyebrow">Combos Essenza</p><h1>Arma tu combo.</h1><p>Elige el tamaño del combo y combina cualquiera de las 50 referencias.</p></section><div class="combo-tiles">'+comboCards()+'</div>'}
let pick=[...comboDefaults[2]],pendingPick=null;
let productPick=[];
function comboOptions(id){return PERFUMES.map(p=>option(p.id,p.brand+' · '+p.name+' · '+price(p.price),id)).join('')}
function comboGallery(){return pick.map(id=>{const p=byId(id);return '<figure>'+img(p)+'<figcaption>'+esc(p.name)+'</figcaption></figure>'}).join('')}
function comboPage(n){return crumbs([['Combos','#combos'],[comboTitles[n],'']])+'<section class="mix"><div><p class="eyebrow">Combo de '+n+' perfumes</p><h1>'+comboTitles[n]+'</h1><p>'+comboTag[n]+'</p><div class="mixshots n'+n+'" id="mixshots">'+comboGallery()+'</div></div><div class="mix-form"><p class="eyebrow">Elige tus referencias</p><h2>Arma tu selección.</h2><div class="size-switch">'+[2,3,4].map(i=>'<button type="button" data-pack="'+i+'" '+(i===n?'aria-current="page"':'')+'>'+i+' perfumes</button>').join('')+'</div>'+pick.map((id,i)=>'<label class="duo-field">Perfume '+(i+1)+'<select data-mix="'+i+'">'+comboOptions(id)+'</select></label>').join('')+'<p id="mixTotal" aria-live="polite">'+offerPrice(pick)+'</p><p class="fine">Envío gratis en Colombia · Paga al recibir.</p><button class="button primary" data-combocod>Pedir combo contraentrega</button><button class="secondary-action" data-addcombo>Guardar este combo</button><div id="mixOptions">'+recommendations(pick,true)+'</div></div></section>'}

function comboStory(n){
 const copy={2:['Dos momentos, un dúo.','Combina una fragancia fresca para el día con una cálida para la noche.'],3:['Cambia de aroma con tus planes.','Elige un perfume para el trabajo, otro para el fin de semana y uno para salir.'],4:['Una colección para compartir.','Elige cuatro favoritos para ti o para regalar. Puedes repetir cualquier referencia.']}[n];
 return '<section class="es-benefits"><p class="eyebrow">Essenza · '+n+' fragancias</p><h2>'+copy[0]+'</h2><p>'+copy[1]+'</p><a class="textlink" href="#coleccion">Explorar los 50 perfumes</a></section><section class="faq"><div><p class="eyebrow">Tu selección</p><h2>Antes de pedir</h2></div><div><details open><summary>¿Cómo se calcula el precio?</summary><p>El combo libre cuesta '+price(prices[n])+'. Las parejas fijas de Navidad tienen su precio especial. El total se actualiza al elegir.</p></details><details><summary>¿Puedo repetir fragancias?</summary><p>Sí. Puedes elegir la misma referencia en varios campos. Verifica cada nombre en el carrito.</p></details><details><summary>¿Cuánto cuesta el envío?</summary><p>Envío gratis en Colombia. Paga al recibir.</p></details></div></section>'
}
function openPanel(mode,title,body){const panel=el('panel');panelMode=mode;el('panelContent').innerHTML='<div class="panelhead"><h2 id="panelTitle">'+title+'</h2><button class="close" data-close aria-label="Cerrar">'+closeIcon+'</button></div>'+body;if(!panel.open)panel.showModal();document.body.style.overflow='hidden'}
function bagMessage(){return 'Hola, Essenza. Quisiera confirmar precio y disponibilidad de esta selección:\n\n'+bag.map(l=>l.q+' × '+(l.ids.length>1?packLabel(l.ids.length)+' · ':'')+l.ids.map(id=>byId(id).brand+' '+byId(id).name).join(' + ')+' · '+(price(amountFor(l)*l.q)+' COP')+'').join('\n')}
function openBag(){let body;if(!bag.length)body='<div class="empty"><p>Tu selección está vacía.</p><a class="button" data-close href="#coleccion">Explorar la colección</a></div>';else{body='<div class="panel-list">'+bag.map((l,i)=>{const prods=l.ids.map(byId);return '<div class="row"><div class="panelthumb">'+img(prods[0])+'</div><div><small>'+esc(l.gift||(l.ids.length>1?packLabel(l.ids.length):prods[0].brand))+'</small><h3>'+esc(prods.map(p=>p.name).join(' + '))+'</h3><b class="line-price">'+(price(amountFor(l)*l.q)+' COP')+'</b><button class="remove" data-remove="'+i+'">Quitar</button></div><div class="qty"><button aria-label="Restar cantidad" data-line="'+i+'" data-delta="-1">−</button><span>'+l.q+'</span><button aria-label="Sumar cantidad" data-line="'+i+'" data-delta="1">+</button></div></div>'}).join('')+'</div><p class="fine">'+(SHOP.whatsapp?'Envía la selección a Essenza para confirmar valor y disponibilidad.':'Copia la selección o compártela con tu asesor para confirmar valor y disponibilidad.')+'</p><div class="panelactions"><button class="button primary" data-bagcod>Pedir contraentrega</button><a class="button" href="https://wa.me/'+(SHOP.whatsapp||'')+'?text='+encodeURIComponent(bagMessage())+'" target="_blank" rel="noopener">'+(SHOP.whatsapp?'Consultar con Essenza':'Compartir por WhatsApp')+arrow+'</a><button class="button" data-copy>Copiar solicitud</button></div>'}openPanel('bag','Mi selección',body)}
async function copyBag(){if(!bag.length)return;try{await navigator.clipboard.writeText(bagMessage());notify('Solicitud copiada')}catch{const t=document.createElement('textarea');t.value=bagMessage();el('panelContent').append(t);t.focus();t.select();let ok=false;try{ok=document.execCommand('copy')}catch{}if(ok){t.remove();notify('Solicitud copiada')}else{t.setAttribute('aria-label','Solicitud para copiar');notify('Selecciona el texto y copia tu solicitud')}}}
function searchResults(q){const list=ordered.filter(p=>matches(p,q));el('quickResults').innerHTML='<p class="fine">'+(q.trim()?list.length+' coincidencias':'Explora la colección')+'</p>'+list.map(p=>'<a class="row" href="'+perfumeHref(p)+'" data-close><div class="panelthumb">'+img(p,'loading="lazy"')+'</div><div><small>'+esc(p.brand)+'</small><h3>'+esc(p.name)+'</h3><b class="line-price">'+price(p.price)+' COP</b></div></a>').join('')}
function openSearch(){openPanel('search','Buscar perfume','<input type="search" class="query" id="quickQuery" aria-label="Nombre, marca o nota" placeholder="Nombre, marca o nota"><div id="quickResults"></div>');searchResults('');el('quickQuery').focus()}
let checkoutLines=[],lastRequest='',lastCustomer=null;
function checkout(lines,customer=null){checkoutLines=lines.map(l=>({ids:[...l.ids],q:l.q,gift:l.gift}));const name=customer?.name||'',city=customer?.city||'',phone=customer?.phone||'',address=customer?.address||'';const f=(key,label,value,ac,extra='')=>'<label>'+label+'<input required maxlength="150" name="'+key+'" value="'+esc(value)+'" autocomplete="'+ac+'" '+extra+'></label>';const contents=checkoutLines.map(l=>'<li><span>'+l.q+' × '+esc(l.gift||packLabel(l.ids.length))+'</span><strong>'+esc(l.ids.map(id=>byId(id).name).join(' + '))+'</strong><b class="line-price">'+(price(amountFor(l)*l.q)+' COP')+'</b></li>').join('');openPanel('checkout','Pago contraentrega','<ul class="checkout-items">'+contents+'</ul><p class="combo-total"><strong>Subtotal</strong><span>'+subtotal(checkoutLines)+'</span></p><p class="fine">Envío gratis en Colombia · Entrega estimada en 3 a 5 días hábiles.</p><form id="codForm" class="cod-form">'+f('name','Nombre de quien recibe',name,'name')+f('phone','Celular para confirmar la entrega',phone,'tel','type="tel" inputmode="tel" minlength="10" maxlength="20"')+f('city','Ciudad o municipio y departamento',city,'address-level2')+f('address','Dirección de entrega',address,'street-address')+'<button class="button primary" type="submit">Revisar solicitud</button></form>');}
function writeRequest(c,lines){return 'Hola, Essenza. Quisiera pedir contraentrega y confirmar el valor completo.\n\n'+lines.map(l=>l.q+' × '+(l.gift||packLabel(l.ids.length))+' · '+l.ids.map(id=>byId(id).brand+' '+byId(id).name).join(' + ')+' · '+(price(amountFor(l)*l.q)+' COP')+'').join('\n')+'\nSubtotal: '+subtotal(lines)+'\n\nRecibe: '+c.name+'\nCelular: '+c.phone+'\nDestino: '+c.city+'\nDirección: '+c.address+'\n\nPor favor confirmen disponibilidad y fecha de entrega antes del despacho.'}
function reviewOrder(customer){lastCustomer=customer;lastRequest=writeRequest(customer,checkoutLines);openPanel('review','Revisa tu solicitud','<p class="fine">Verifica las referencias y los datos de entrega antes de compartirlos.</p><div class="order-summary">'+esc(lastRequest)+'</div><div class="panelactions"><a class="button primary" href="https://wa.me/'+(SHOP.whatsapp||'')+'?text='+encodeURIComponent(lastRequest)+'" rel="noopener" target="_blank">'+(SHOP.whatsapp?'Enviar a Essenza por WhatsApp':'Elegir asesor en WhatsApp')+'</a><button class="button" data-copyorder>Copiar solicitud</button><button class="secondary-action" data-editorder>Editar datos</button></div><p class="fine">El pedido queda pendiente de confirmación de Essenza.</p>')}
async function copyRequest(){try{await navigator.clipboard.writeText(lastRequest);notify('Solicitud copiada')}catch{const t=document.createElement('textarea');t.value=lastRequest;el('panelContent').append(t);t.focus();t.select();try{if(document.execCommand('copy')){t.remove();notify('Solicitud copiada')}}catch{}}}
document.addEventListener('submit',e=>{if(e.target.id!=='codForm')return;e.preventDefault();const fd=new FormData(e.target),data=Object.fromEntries([...fd.entries()].map(([k,v])=>[k,v.trim()]));if(!Object.values(data).every(Boolean)){notify('Revisa los datos de entrega');return}reviewOrder(data)});

const boxes=[{"i":1,"name":"Pink Christmas","key":"pink-christmas","cat":"Femenino","ids":[11,15],"story":"Para quien alterna flores frescas y aromas cremosos. Mayar abre el día con fruta y flores. Yara deja el lado tropical para la tarde.","contents":"Yara + Mayar","banner":"pink","amount":235000,"handle":"navidad-pink-christmas","sku":"ESS-NAV-01"},{"i":2,"name":"Dulce Navidad","key":"dulce-navidad","cat":"Femenino","ids":[11,14],"story":"La suavidad tropical de Yara y el caramelo de Éclaire. Un regalo para quien nunca dice que no al postre.","contents":"Yara + Éclaire","banner":"","amount":235000,"handle":"navidad-dulce-navidad","sku":"ESS-NAV-02"},{"i":3,"name":"Mujer de Lujo","key":"mujer-de-lujo","cat":"Femenino","ids":[1,11],"story":"Yara para una tarde tranquila y Good Girl para una cena larga. Las flores y el ámbar cambian el tono de la noche.","contents":"Good Girl + Yara","banner":"","amount":210000,"handle":"navidad-mujer-de-lujo","sku":"ESS-NAV-03"},{"i":4,"name":"Reina de Navidad","key":"reina-de-navidad","cat":"Femenino","ids":[51,15],"story":"La fresa de Yara Elixir y las flores de Mayar. Dos maneras de llevar un aroma dulce y frutal.","contents":"Yara Elixir + Mayar","banner":"","amount":235000,"handle":"navidad-reina-de-navidad","sku":"ESS-NAV-04"},{"i":5,"name":"Hombre Imponente","key":"hombre-imponente","cat":"Masculino","ids":[31,33],"story":"La calidez especiada de Asad se cruza con la manzana y la vainilla de 9PM. Para quien disfruta cambiar de aroma cuando cae el sol.","contents":"Asad + 9PM","banner":"hombre","amount":235000,"handle":"navidad-hombre-imponente","sku":"ESS-NAV-05"},{"i":6,"name":"Noche de Fiesta","key":"noche-de-fiesta","cat":"Masculino","ids":[33,52],"story":"La manzana de 9PM y el fondo de cuero de Odyssey Homme Black comparten un toque de vainilla.","contents":"9PM + Odyssey Homme Black","banner":"","amount":220000,"handle":"navidad-noche-de-fiesta","sku":"ESS-NAV-06"},{"i":7,"name":"Elegancia Total","key":"elegancia-total","cat":"Masculino","ids":[31,53],"story":"Asad pone las especias y el ámbar. 1 Million suma mandarina y canela para cambiar de aroma al salir.","contents":"Asad + 1 Million EDT","banner":"","amount":220000,"handle":"navidad-elegancia-total","sku":"ESS-NAV-07"},{"i":8,"name":"Doble Impacto","key":"doble-impacto","cat":"Masculino","ids":[31,52],"story":"El ámbar especiado de Asad y la vainilla de Odyssey Homme Black para dos noches distintas.","contents":"Asad + Odyssey Homme Black","banner":"","amount":220000,"handle":"navidad-doble-impacto","sku":"ESS-NAV-08"},{"i":9,"name":"Hombre Exclusivo","key":"hombre-exclusivo","cat":"Masculino","ids":[33,53],"story":"La manzana dulce de 9PM y la canela de 1 Million, en una pareja para la noche.","contents":"9PM + 1 Million EDT","banner":"","amount":235000,"handle":"navidad-hombre-exclusivo","sku":"ESS-NAV-09"},{"i":10,"name":"Tú y Yo","key":"tu-y-yo","cat":"Parejas","ids":[3,21],"story":"Uno para cada uno. Elige una fragancia de mujer y otra de hombre para crear su propio regalo de Navidad.","contents":"1 perfume femenino + 1 masculino","banner":"","amount":230000,"handle":"navidad-tu-y-yo","sku":"ESS-NAV-10"},{"i":11,"name":"Amor de Navidad","key":"amor-de-navidad","cat":"Parejas","ids":[11,31],"story":"Yara envuelve la piel con un aroma cremoso y tropical. Asad suma vainilla y especias. Dos regalos para abrir juntos.","contents":"Yara + Asad","banner":"amor","amount":220000,"handle":"navidad-amor-de-navidad","sku":"ESS-NAV-11"},{"i":12,"name":"Pareja Perfecta","key":"pareja-perfecta","cat":"Parejas","ids":[1,33],"story":"Las flores ambaradas de Good Girl y la manzana dulce de 9PM, listas para una noche de dos.","contents":"Good Girl + 9PM","banner":"","amount":220000,"handle":"navidad-pareja-perfecta","sku":"ESS-NAV-12"}];
const giftByName=name=>boxes.find(g=>g.name===name);
const amountFor=l=>giftByName(l.gift)?.amount??quote(l.ids).amount;
const boxBy=k=>boxes.find(g=>g.key===k);
const giftHref=g=>SHOP.root?SHOP.root+'#navidad/'+(g?g.key:''):('navidad/'+(g?g.key+'/':'')+'index.html');
const artURL=g=>asset('assets/'+g.banner+'.webp');
const hasPair=g=>g.ids.every(Boolean);
const giftPics=(ids,fast=false)=>ids.filter(Boolean).map(id=>img(byId(id),fast?'fetchpriority="high"':'loading="lazy"')).join('');
function xBanner(g,fast=false){
 return '<a class="gift-banner" href="'+giftHref(g)+'"><img width="1774" height="887" '+(fast?'fetchpriority="high"':'loading="lazy"')+' src="'+artURL(g)+'" alt="'+esc(g.name+' · '+g.contents)+'"></a>'
}
function christmasIntro(){
 const g=boxBy('amor-de-navidad');
 return '<section class="gift-tease">'+xBanner(g,true)+'<div class="gift-bar"><span>Navidad con aroma</span><a class="button" href="'+giftHref()+'">Ver los regalos</a></div></section>'
}
function giftCard(g){
 const value=price(g.amount);
 return '<a class="gift-card g'+g.i+'" href="'+giftHref(g)+'"><div class="gift-art">'+giftPics(g.ids)+'</div><div class="gift-info"><small>'+esc(g.cat)+'</small><h3>'+esc(g.name)+'</h3><p>'+esc(g.contents)+'</p><b>'+value+'</b></div></a>'
}
function holidayIndex(){
 return '<section class="gift-intro"><small>Essenza · Edición de Navidad</small><h1>Navidad con aroma</h1><p>Dos perfumes para regalar juntos. O uno para cada quien.</p><div class="gift-jump">'+['Para ella','Para él','En pareja'].map((s,i)=>'<button data-holiday-jump="'+i+'">'+s+'</button>').join('')+'</div></section>'+['Femenino','Masculino','Parejas'].map((cat,i)=>{
 const group=boxes.filter(g=>g.cat===cat),g=group.find(x=>x.banner);
 return '<section class="gift-row" id="gift-group-'+i+'">'+xBanner(g,!i)+'<div class="gift-grid">'+group.map(giftCard).join('')+'</div></section>'
 }).join('')
}
let currentGift=null,giftIds=[];
function giftDetails(){
 return giftIds.filter(Boolean).map((id,i)=>{const p=byId(id);
 if(p.special)return '<article class="gift-detail"><div class="gift-art">'+img(p,'loading="lazy"')+'</div><div><small>'+esc(p.brand)+'</small><h2>'+esc(p.name)+'</h2><p>'+esc(p.description)+'</p><p><em>'+esc(p.occasion)+'</em></p></div><img class="gift-scene" loading="lazy" src="'+campaignPhoto(p)+'" alt="'+esc(p.profile)+'"></article>';
 return '<article class="gift-detail"><a href="'+perfumeHref(p)+'" class="gift-art">'+img(p,'loading="lazy"')+'</a><div><small>'+esc(p.brand)+'</small><h2>'+esc(p.name)+'</h2><p>'+esc(p.description)+'</p><p><em>'+esc(p.occasion)+'</em></p><a class="textlink" href="'+perfumeHref(p)+'">Ver perfume</a></div><img class="gift-scene" loading="lazy" src="'+campaignPhoto(p)+'" alt="'+esc(p.profile)+'"></article>'
 }).join('')
}
function giftAction(){
 const g=currentGift;
 if(!hasPair(g))return '<p class="gift-soon">Próximamente</p><a class="button primary" href="'+giftHref()+'">Explorar otros regalos</a>';
 pick=giftIds.slice();
 const total=giftIds.reduce((v,id)=>v+(byId(id).price||0),0);
 const rate='<div class="es-totals"><div><span>Precio de Navidad</span><strong>'+price(g.amount)+' <small>COP</small></strong></div>'+(total>g.amount?'<div class="es-saving"><s>'+price(total)+'</s><b>Ahorras '+price(total-g.amount)+'</b></div>':'')+'</div>';
 return rate+'<button class="button primary" data-gift-buy>Pedir contraentrega</button><p class="es-delivery">Envío gratis en Colombia · 3 a 5 días hábiles</p><button class="secondary-action" data-gift-save>Guardar en mi selección</button>'+(giftIds.every(id=>id<=50)?recommendations(giftIds,true,g.amount):'<a class="secondary-action" href="'+(SHOP.root||'')+'#combos">Ver combos libres</a>')
}
function giftPage(g){
 currentGift=g;giftIds=[...g.ids];
 const more=boxes.filter(b=>hasPair(b)&&b!==g).sort((a,b)=>Number(b.cat===g.cat)-Number(a.cat===g.cat)).slice(0,3);
 const fields=g.i===10?['Mujer','Hombre'].map((group,i)=>'<label class="duo-field">Perfume de '+group.toLowerCase()+'<select data-gift-select="'+i+'">'+PERFUMES.filter(p=>p.group===group).map(p=>option(p.id,p.brand+' · '+p.name+' · '+price(p.price),giftIds[i])).join('')+'</select></label>').join(''):'';
 return '<div class="gift-page g'+g.i+'"><div class="crumb"><a href="'+giftHref()+'">Navidad con aroma</a> / '+esc(g.name)+'</div>'+(g.banner?xBanner(g,true):'')+
 '<section class="gift-main"><div class="gift-art" id="giftHero">'+giftPics(giftIds,!g.banner)+'</div><div class="gift-buy"><small>Essenza · '+esc(g.cat)+'</small><h1>'+esc(g.name)+'</h1><h2>'+esc(g.contents)+'</h2><p>'+esc(g.story)+'</p>'+fields+'<div id="giftPrice" aria-live="polite">'+giftAction()+'</div></div></section>'+
 '<div id="giftProfiles">'+giftDetails()+'</div><div class="gift-intro"><small>Más ideas para regalar</small><h2>Otras combinaciones</h2></div><div class="gift-grid">'+more.map(giftCard).join('')+'</div></div>'
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.holidayJump!==undefined)el('gift-group-'+b.dataset.holidayJump)?.scrollIntoView({behavior:'smooth'});
 if(!currentGift||!hasPair(currentGift))return;
 if(b.hasAttribute('data-gift-buy'))checkout([{ids:[...giftIds],q:1,gift:currentGift.name}]);
 if(b.hasAttribute('data-gift-save'))add([...giftIds],1,currentGift.name)
});
document.addEventListener('change',e=>{
 const which=e.target.dataset.giftSelect;
 if(which===undefined)return;
 giftIds[Number(which)]=Number(e.target.value);el('giftHero').innerHTML=giftPics(giftIds,true);el('giftPrice').innerHTML=giftAction();el('giftProfiles').innerHTML=giftDetails()
});

// Old public Essenza links now open the matching Shopify page. Local previews stay standalone.
function storefrontPath(route){
 const [type,key]=route.split('/');
 const bundles={2:'combo-duo',3:'combo-trio',4:'combo-cuarteto'};
 if(type==='perfume'&&PERFUMES.some(p=>p.key===key))return '/products/'+key;
 if((type==='combo'||type==='duos')&&['2','3','4'].includes(key))return '/products/'+bundles[key];
 if(type==='navidad'&&boxes.some(g=>g.key===key))return '/products/navidad-'+key;
 if(type==='coleccion')return '/collections/all'+(['mujer','hombre','unisex'].includes(key)?'#coleccion/'+key:'');
 if(type==='combos'||type==='navidad')return '/#'+type;
 if(type==='inicio')return '/';
 return null;
}
function openShopify(){
 if(!['yosoysamuelacuna.com','www.yosoysamuelacuna.com','samuelacuna12.github.io'].includes(location.hostname)||!location.pathname.startsWith('/webessenzaprueba1/'))return false;
 const path=storefrontPath(location.hash.slice(1))||storefrontPath(SHOP.initial);
 if(!path)return false;
 const target=new URL(path,'https://perfumesessenza.com');
 for(const [k,v] of new URLSearchParams(location.search)){
  if(/^(utm_[a-z_]+|gclid|fbclid|ttclid)$/i.test(k))target.searchParams.set(k,v);
 }
 location.replace(target.href);
 return true;
}
function routeParts(){return (location.hash.slice(1)||SHOP.initial||'inicio').split('/')}
function currentGroup(){const parts=routeParts();return parts[0]==='coleccion'?({mujer:'Mujer',hombre:'Hombre',unisex:'Unisex'}[parts[1]]||''):''}
function resetFilters(){Object.assign(edit,{query:'',brand:'',family:'',order:'original'})}
let lastRoute='';
function render(){if(openShopify())return;const [page,key]=routeParts(),path=location.hash||'#inicio';if(el('panel').open)el('panel').close();if(path!==lastRoute)resetFilters();lastRoute=path;let title='Perfumería multimarca',html='';const active=page==='coleccion'?('#coleccion'+(currentGroup()?'/'+key:'')):(['combos','combo','duos'].includes(page)?'#combos':page==='perfume'?'#coleccion':'#inicio');if(page==='navidad'){const g=boxBy(key);title=g?g.name:'Navidad con aroma';html=g?giftPage(g):holidayIndex()}else if(page==='coleccion'){title=currentGroup()?'Perfumes '+currentGroup():'Colección de perfumes';html=catalog(currentGroup())}else if(page==='combos'){title='Combos de 2, 3 y 4 perfumes';html=comboIndex()+holidayIndex().replaceAll('h1>','h2>')}else if(page==='combo'||page==='duos'){const n=[2,3,4].includes(Number(key))?Number(key):2;pick=pendingPick?.length===n?[...pendingPick]:[...comboDefaults[n]];pendingPick=null;title=comboTitles[n]+' · '+n+' perfumes';html=comboPage(n)+comboStory(n)}else if(page==='perfume'){const p=PERFUMES.find(x=>x.key===key);quantity=1;if(p){title=p.name+' · '+p.brand;html=detail(p)}else html='<div class="empty"><h1>Perfume sin encontrar</h1><a class="textlink" href="#coleccion">Volver a la colección</a></div>'}else html=christmasIntro()+home();el('contenido').innerHTML=html;if(page==='coleccion')refreshCatalog(currentGroup());document.title=title+' | Essenza';document.body.classList.toggle('on-product',page==='perfume');document.querySelectorAll('.nav a').forEach(a=>{if(a.getAttribute('href')===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;const fragment=b.getAttribute('href');if(b.tagName==='A'&&SHOP.pages&&fragment?.startsWith('#')&&fragment!=='#contenido'&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();location.hash=fragment;}const d=b.dataset;if(b.id==='bagToggle')openBag();else if(b.id==='searchToggle')openSearch();else if('close'in d)el('panel').close();else if('slide'in d){currentSlide=Number(d.slide);el('heroSlot').innerHTML=hero();el('heroSlot').querySelector('[data-slide="'+currentSlide+'"]').focus({preventScroll:true})}else if('reset'in d){resetFilters();render()}else if('qty'in d){quantity=Math.max(1,Math.min(99,quantity+Number(d.qty)));el('detailQty').textContent=quantity}else if('offersize'in d)selectProductSize(Number(d.offersize));else if('add'in d)add([...productPick],1);else if('addcombo'in d)add(pick,1);else if('cod'in d)checkout([{ids:[...productPick],q:1}]);else if('combocod'in d)checkout([{ids:pick,q:1}]);else if('bagcod'in d)checkout(bag);else if('copyorder'in d)copyRequest();else if('editorder'in d)checkout(checkoutLines,lastCustomer);else if('pair'in d){pendingPick=d.pair.split(',').map(Number);location.hash='#combo/2'}else if('startcombo'in d){const id=Number(d.startcombo);pendingPick=[id,related(byId(id))[0].id];location.hash='#combo/2'}else if('remove'in d){bag.splice(Number(d.remove),1);bagUpdate();openBag()}else if('line'in d){const line=bag[Number(d.line)];line.q=Math.min(99,line.q+Number(d.delta));if(line.q<=0)bag.splice(Number(d.line),1);bagUpdate();openBag()}else if('copy'in d)copyBag()});
document.addEventListener('input',e=>{if(e.target.id==='filterQuery'){edit.query=e.target.value;refreshCatalog(currentGroup())}else if(e.target.id==='quickQuery')searchResults(e.target.value)});
document.addEventListener('change',e=>{const k={filterBrand:'brand',filterFamily:'family',filterOrder:'order'}[e.target.id];if(k){edit[k]=e.target.value;refreshCatalog(currentGroup())}else if(e.target.dataset.offerindex!==undefined){productPick[Number(e.target.dataset.offerindex)]=Number(e.target.value);const idx=e.target.dataset.offerindex;refreshOffers(PERFUMES.find(x=>x.key===routeParts()[1]));el('productOffer').querySelector('[data-offerindex="'+idx+'"]')?.focus({preventScroll:true})}else if(e.target.dataset.mix!==undefined){pick[Number(e.target.dataset.mix)]=Number(e.target.value);el('mixshots').innerHTML=comboGallery();el('mixTotal').innerHTML=offerPrice(pick);el('mixOptions').innerHTML=recommendations(pick,true)}});
el('panel').addEventListener('close',()=>{document.body.style.overflow='';panelMode=''});
el('panel').addEventListener('click',e=>{if(e.target!==el('panel'))return;const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el('panel').close()});
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);el('contenido').focus({preventScroll:true})});
document.querySelectorAll('[data-asset]').forEach(tag=>tag.src=asset('assets/'+tag.dataset.asset));bagUpdate();render();

