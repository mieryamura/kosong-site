// EDIT THESE
const EMAIL = 'hello@example.com';
const FORM_ENDPOINT = ''; // Optional: paste a Formspree URL here

// To use a photo, add for example: img: 'images/zero-tee.jpg'
const products = [
  {id:'zero-tee',name:'Zero Tee',type:'tee',cat:'Tops',price:59,color:'black',fabric:'Heavyweight cotton',text:'A boxy everyday tee with a close ribbed neck.'},
  {id:'zero-shirt',name:'Zero Shirt',type:'shirt',cat:'Tops',price:129,color:'black',fabric:'Cotton poplin',text:'A straight shirt with one pocket and a clean collar.'},
  {id:'zero-hoodie',name:'Zero Hoodie',type:'hoodie',cat:'Tops',price:159,color:'white',fabric:'Brushed cotton fleece',text:'A relaxed hoodie with a structured hood and no print.'},
  {id:'zero-jacket',name:'Zero Track Jacket',type:'jacket',cat:'Tops',price:189,color:'black',fabric:'Matte woven shell',text:'A zip jacket finished with one thin contrast line.'},
  {id:'zero-pants',name:'Zero Pants',type:'pants',cat:'Bottoms',price:139,color:'black',fabric:'Cotton twill',text:'Straight-leg trousers with a pressed front crease.'},
  {id:'wide-pants',name:'Wide Pants',type:'pants',cat:'Bottoms',price:149,color:'white',fabric:'Washed cotton canvas',text:'An easy, roomy leg designed to be worn cuffed or long.'},
  {id:'zero-shorts',name:'Zero Shorts',type:'shorts',cat:'Bottoms',price:89,color:'black',fabric:'Cotton twill',text:'Clean shorts that finish just above the knee.'},
  {id:'zero-tote',name:'Zero Tote',type:'tote',cat:'Accessories',price:79,color:'black',fabric:'Heavy cotton canvas',text:'A flat tote with long handles and room for a laptop.'},
  {id:'zero-wallet',name:'Zero Wallet',type:'wallet',cat:'Accessories',price:99,color:'black',fabric:'Full-grain leather',text:'A slim bifold for cards and folded notes.'},
  {id:'zero-cap',name:'Zero Cap',type:'cap',cat:'Accessories',price:59,color:'white',fabric:'Washed cotton twill',text:'A low, soft cap with a curved brim and no logo.'}
];

const $ = s => document.querySelector(s);
const params = new URLSearchParams(location.search);
const money = n => 'RM ' + n.toFixed(2);
let uid = 0;

function art(type, color='black') {
  const n = ++uid, dark = color === 'black';
  const [hi,mid,lo,line] = dark ? ['#484848','#1c1c1c','#050505','#777'] : ['#fff','#f1f1f1','#b9b9b9','#888'];
  const F = `url(#g${n})`;
  const p = (d,f=F) => `<path d="${d}" fill="${f}"/>`;
  const l = (d,w=1.5,c=line) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const body = 'M155 105L100 128Q75 150 66 240L52 375 88 382 118 235 114 415Q200 425 286 415L282 235 312 382 348 375 334 240Q325 150 300 128L245 105 200 125Z';
  const folds = `<g filter="url(#b${n})" opacity=".55">${l('M125 180Q165 250 132 335M275 180Q237 260 270 350M165 310Q210 340 240 300',9,hi)}${l('M145 170Q180 235 145 390M257 190Q220 280 255 400',9,lo)}</g>`;
  const shapes = {
    tee:p('M150 110L95 135 45 225 100 255 118 225 116 410Q200 422 284 410L282 225 300 255 355 225 305 135 250 110Q200 150 150 110Z')+folds+l('M150 110Q200 150 250 110M145 116Q200 164 255 116M117 400Q200 412 283 400'),
    shirt:p(body)+folds+p('M155 105L165 90 200 122 178 155Z',mid)+p('M245 105L235 90 200 122 222 155Z',mid)+l('M155 105L165 90 200 122 178 155ZM245 105L235 90 200 122 222 155ZM193 135V418M208 135V418M226 205H264V248L245 257 226 248Z')+[165,210,255,300,345,390].map(y=>`<circle cx="200" cy="${y}" r="3" fill="${line}"/>`).join(''),
    hoodie:p(body)+folds+p('M145 118Q145 55 200 53Q255 55 255 118L200 160Z',mid)+p('M164 113Q165 75 200 74Q235 75 236 113L200 142Z',lo)+l('M145 118Q145 55 200 53Q255 55 255 118L200 160ZM184 145V215M216 145V215M145 310H255L276 375H124ZM115 397Q200 407 285 397'),
    jacket:p(body)+folds+p('M152 108L160 77Q200 94 240 77L248 108 200 151Z',mid)+l('M152 108L160 77Q200 94 240 77L248 108 200 151ZM200 146V419M116 398Q200 408 284 398')+l('M82 180Q135 199 194 190M206 190Q268 199 318 180',3,dark?'#eee':'#222'),
    pants:p('M130 80H270L294 425Q258 434 220 426L200 205 180 426Q142 434 106 425Z')+l('M129 102H271M200 82V175Q200 193 186 198M154 125L143 418M246 125L257 418M134 110Q151 145 126 156M266 110Q249 145 274 156'),
    shorts:p('M125 125H275L306 335 214 343 200 235 186 343 94 335Z')+l('M122 149H278M200 128V220M97 321L187 329M213 329L303 321M130 155Q148 190 116 205M270 155Q252 190 284 205'),
    tote:l('M145 205V130Q145 75 200 75T255 130V205',13,mid)+p('M88 185H312L300 418H100Z')+l('M90 202H310M136 188V222H154V188M246 188V222H264V188'),
    wallet:p('M88 180Q88 170 98 170H302Q312 170 312 180V330Q312 340 302 340H98Q88 340 88 330Z')+l('M94 176H306V334H94Z')+l('M88 181Q200 193 312 181M200 187V340',2),
    cap:p('M88 285Q86 160 200 154Q302 157 310 285Z')+p('M88 280Q205 238 310 280Q367 300 372 326Q270 299 172 317Q108 326 88 280Z',mid)+l('M200 154Q155 187 150 263M200 154Q250 192 253 264M88 280Q205 238 310 280Q367 300 372 326Q270 299 172 317Q108 326 88 280Z')
  };
  return `<svg class="art" viewBox="0 0 400 500" aria-hidden="true"><defs><linearGradient id="g${n}" x1="0" x2="1" y2=".35"><stop stop-color="${lo}"/><stop offset=".28" stop-color="${hi}"/><stop offset=".6" stop-color="${mid}"/><stop offset="1" stop-color="${lo}"/></linearGradient><filter id="b${n}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter></defs><g style="filter:drop-shadow(0 14px 12px #0006)">${shapes[type]}</g></svg>`;
}

const picture = (p,c=p.color) => `<div class="pic grain ${c}">${p.img ? `<img src="${p.img}" alt="${p.name}">` : art(p.type,c)}</div>`;
const card = p => `<a class="card" href="product.html?id=${p.id}">${picture(p)}<div class="info"><strong>${money(p.price)}</strong><b>${p.name}</b><span>${p.fabric}</span></div></a>`;

// Shared layout
document.body.insertAdjacentHTML('afterbegin',`
<div class="promo">Black. White. Nothing extra.</div>
<header><button class="plain" id="menu" aria-expanded="false" aria-controls="nav">Menu</button>
<a class="logo" href="index.html">kosong</a>
<nav id="nav" aria-label="Main"><a href="products.html">Products</a><a href="about.html">About</a><a href="contact.html">Contact</a></nav>
<div class="tools"><form action="products.html"><input type="search" name="q" placeholder="Search" aria-label="Search products"></form><button class="plain" id="openBag">Bag (0)</button></div></header>`);
document.body.insertAdjacentHTML('beforeend',`
<footer><div class="foot"><div><a class="logo" href="index.html">kosong</a></div><div><b>Shop</b><a href="products.html?cat=Tops">Tops</a><a href="products.html?cat=Bottoms">Bottoms</a><a href="products.html?cat=Accessories">Accessories</a></div><div><b>Kosong</b><a href="about.html">About</a><a href="contact.html">Contact</a></div></div><p class="mono">© ${new Date().getFullYear()} Kosong</p></footer>
<dialog id="bag" aria-label="Shopping bag"><div class="bag-head"><h2>Your bag</h2><button class="plain" id="closeBag">Close</button></div><div id="bagBody"></div></dialog>`);
document.querySelectorAll('nav a').forEach(a => {
  if (a.getAttribute('href') === document.body.dataset.page + '.html') a.setAttribute('aria-current','page');
});
document.querySelectorAll('[data-art]').forEach(e => e.innerHTML = art(e.dataset.art,e.dataset.color));
$('#menu').onclick = () => $('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('open'));

// Bag
let bag = [];
try { bag = JSON.parse(localStorage.getItem('kosong-bag')) || []; } catch {}
bag = bag.filter(i => products.some(p => p.id === i.id));
const find = id => products.find(p => p.id === id);
function renderBag() {
  try { localStorage.setItem('kosong-bag',JSON.stringify(bag)); } catch {}
  $('#openBag').textContent = `Bag (${bag.reduce((s,i)=>s+i.qty,0)})`;
  $('#bagBody').innerHTML = bag.length ? bag.map((i,n) => {
    const p = find(i.id);
    return `<div class="line"><div><b>${p.name}</b><p>${i.color}, ${i.size}</p><div class="qty"><button data-step="-1" data-n="${n}" aria-label="Remove one ${p.name}">−</button>${i.qty}<button data-step="1" data-n="${n}" aria-label="Add one ${p.name}">+</button></div></div><span>${money(p.price*i.qty)}</span></div>`;
  }).join('') + `<div class="total"><span>Total</span><span>${money(bag.reduce((s,i)=>s+find(i.id).price*i.qty,0))}</span></div><a class="btn" href="contact.html?order=1">Request order</a>` : '<p>Your bag is kosong. Add something you’ll wear often.</p>';
}
$('#openBag').onclick = () => $('#bag').showModal();
$('#closeBag').onclick = () => $('#bag').close();
$('#bag').onclick = e => { if (e.target === $('#bag')) $('#bag').close(); };
$('#bagBody').onclick = e => {
  const b = e.target.closest('[data-step]'); if (!b) return;
  const i = bag[b.dataset.n]; i.qty += Number(b.dataset.step);
  bag = bag.filter(x => x.qty > 0); renderBag();
};
renderBag();

// Home
if ($('#homeRail')) {
  const show = c => $('#homeRail').innerHTML = products.filter(p=>p.cat===c).map(card).join('');
  show('Tops');
  $('#homeTabs').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    $('#homeTabs .on').classList.remove('on'); b.classList.add('on'); show(b.dataset.tab);
  };
  $('#ledger').innerHTML = products.map(p=>`<a href="product.html?id=${p.id}"><b>${p.name}</b><span>${p.fabric}</span><span style="display:block">${money(p.price)}</span></a>`).join('');
}

// Product listing
if ($('#grid')) {
  const cats = ['All','Tops','Bottoms','Accessories'];
  let cat = cats.includes(params.get('cat')) ? params.get('cat') : 'All';
  const q = (params.get('q') || '').trim().toLowerCase();
  $('header input').value = q;
  const show = () => {
    let list = products.filter(p => (cat==='All'||p.cat===cat) && `${p.name} ${p.type} ${p.cat} ${p.fabric}`.toLowerCase().includes(q));
    const s = $('#sort').value;
    if (s) list.sort((a,b)=>s==='low'?a.price-b.price:b.price-a.price);
    $('#filters').innerHTML = cats.map(c=>`<button class="${c===cat?'on':''}" aria-pressed="${c===cat}" data-cat="${c}">${c}</button>`).join('');
    $('#count').textContent = list.length ? `${list.length} products` : 'No matches. Try another search or category.';
    $('#grid').innerHTML = list.map(card).join('');
  };
  $('#filters').onclick = e => { const b=e.target.closest('button'); if(b){cat=b.dataset.cat;show();} };
  $('#sort').onchange = show; show();
}

// Product detail
if ($('#detail')) {
  const p = find(params.get('id')) || products[0];
  let color = p.color;
  const sizes = p.cat === 'Accessories' ? ['One size'] : ['XS','S','M','L','XL'];
  let size = sizes.length === 1 ? sizes[0] : 'M';
  document.title = p.name + ' | Kosong';
  const options = (key,list,value) => `<div class="opts">${list.map(x=>`<button data-${key}="${x}" aria-pressed="${x===value}" class="${x===value?'on':''}">${x[0].toUpperCase()+x.slice(1)}</button>`).join('')}</div>`;
  $('#detail').innerHTML = `<div id="photo">${picture(p,color)}</div><div class="buy"><span>${p.cat}</span><h1>${p.name}</h1><p class="price">${money(p.price)}</p><p>${p.text}</p><fieldset id="colors"><legend>Colour</legend>${options('color',['black','white'],color)}</fieldset><fieldset id="sizes"><legend>Size</legend>${options('size',sizes,size)}</fieldset><button class="btn" id="add">Add to bag</button><details open><summary>Fabric</summary><p>${p.fabric}</p></details><details><summary>Sizing help</summary><p>Not sure about the fit? <a href="contact.html">Message us</a> with your usual size.</p></details></div>`;
  $('#detail').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'add') {
      const old = bag.find(i=>i.id===p.id&&i.color===color&&i.size===size);
      old ? old.qty++ : bag.push({id:p.id,color,size,qty:1});
      renderBag(); $('#bag').showModal(); return;
    }
    b.parentElement.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b);});
    if (b.dataset.color) { color=b.dataset.color; $('#photo').innerHTML=picture(p,color); }
    if (b.dataset.size) size=b.dataset.size;
  };
  $('#related').innerHTML = products.filter(x=>x.id!==p.id).slice(0,4).map(card).join('');
}

// Contact
if ($('#contactForm')) {
  const form = $('#contactForm'), status = $('#formStatus');
  $('#mail').href = 'mailto:' + EMAIL; $('#mail').textContent = EMAIL;
  if (params.has('order') && bag.length) form.elements.message.value = 'I would like to order:\n' + bag.map(i=>`${i.qty} x ${find(i.id).name}, ${i.color}, ${i.size}`).join('\n');
  form.onsubmit = async e => {
    e.preventDefault();
    const data = new FormData(form);
    if (!FORM_ENDPOINT) {
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Kosong enquiry')}&body=${encodeURIComponent(`${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`)}`;
      status.textContent = 'Finish sending the message in your email app.'; return;
    }
    status.textContent = 'Sending...';
    try {
      const r = await fetch(FORM_ENDPOINT,{method:'POST',body:data,headers:{Accept:'application/json'}});
      if (!r.ok) throw Error();
      form.reset(); status.textContent = 'Message sent.';
    } catch { status.textContent = `Message not sent. Try again or email ${EMAIL}.`; }
  };
}
