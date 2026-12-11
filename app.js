/* Lyric Gifts — shared app logic. No prices anywhere: price is confirmed on WhatsApp. */
(function(){
"use strict";
var WA = "918310231562", EMAIL = "lyricgifts@gmail.com";
window.LG_PRODUCTS = [
 {id:"magic-mug", name:"Magic Mug", icon:"sparkles", img:"https://images.pexels.com/photos/8329866/pexels-photo-8329866.jpeg?auto=compress&cs=tinysrgb&fit=crop&crop=focalpoint&fp-x=0.14&fp-y=0.80&w=1200&h=800", pos:"18% 82%", alt:"Hand holding a plain black magic mug", tag:"Hero product", kind:"mug", desc:"Looks plain black — pour a hot drink and your photo magically appears. The gift everyone films."},
 {id:"photo-mug", name:"Photo Coffee Mug", icon:"mug", img:"https://images.pexels.com/photos/6312270/pexels-photo-6312270.jpeg?auto=compress&cs=tinysrgb&fit=crop&crop=focalpoint&fp-x=0.48&fp-y=0.68&w=1200&h=800", pos:"50% 72%", alt:"Two plain white ceramic coffee mugs ready for a photo print", tag:"Bestseller", kind:"mug", desc:"Your favourite photo printed in full colour on a classic coffee mug. Morning coffee, but personal."},
 {id:"keychain", name:"Photo Keychain", icon:"key", img:"https://images.pexels.com/photos/1194027/pexels-photo-1194027.jpeg?auto=compress&cs=tinysrgb&fit=crop&crop=focalpoint&fp-x=0.50&fp-y=0.42&w=1200&h=800", pos:"50% 42%", alt:"Colourful character keychains hanging on a rope", tag:"Pocket gift", kind:"keychain", desc:"Your photo on a sturdy keychain in different shapes. Small gift, carried everywhere, every day."},
 {id:"mousepad", name:"Photo Mousepad", icon:"mouse", img:"https://images.pexels.com/photos/7430755/pexels-photo-7430755.jpeg?auto=compress&cs=tinysrgb&fit=crop&crop=focalpoint&fp-x=0.62&fp-y=0.55&w=1200&h=800", pos:"62% 55%", alt:"Black computer mouse resting on a mousepad on a desk", tag:"Desk gift", kind:"mousepad", desc:"Your photo or design on a smooth mousepad. Perfect for students and work desks."},
 {id:"mug-keychain", name:"Mug + Keychain Combo", icon:"gift", img:"https://images.pexels.com/photos/7358313/pexels-photo-7358313.jpeg?auto=compress&cs=tinysrgb&fit=crop&crop=focalpoint&fp-x=0.45&fp-y=0.62&w=1200&h=800", pos:"45% 62%", alt:"Hands exchanging a wrapped gift box with an orange ribbon", tag:"Combo", kind:"mug", desc:"Photo coffee mug plus a matching photo keychain. One gift, two surprises."},
 {id:"magic-keychain", name:"Magic Mug + Keychain Combo", icon:"sparkles", img:"https://images.pexels.com/photos/8329866/pexels-photo-8329866.jpeg?auto=compress&cs=tinysrgb&fit=crop&crop=focalpoint&fp-x=0.14&fp-y=0.80&w=1200&h=800", pos:"18% 82%", alt:"Hand holding a plain black magic mug", tag:"Best combo", kind:"mug", desc:"The magic reveal mug plus a matching photo keychain. Our most-loved gift set."}
];

window.LG_KEYCHAIN_SHAPES=[
 {id:"heart",name:"Heart"},{id:"rectangle",name:"Rectangle"},
 {id:"square",name:"Square"},{id:"oval",name:"Oval"}
];
/* printed keychain mockup: design scene clipped to MDF shape, white front,
   black back edge, metal ring + chain. photo = data/object URL or null. */
function keychainSVG(shape,t,photo,nameText,wishText){
  var paths={
    heart:'M200 352 C84 258 44 190 44 128 C44 66 92 34 140 34 C172 34 196 54 200 82 C204 54 228 34 260 34 C308 34 356 66 356 128 C356 190 316 258 200 352Z',
    rectangle:'M92 30 h216 a22 22 0 0 1 22 22 v300 a22 22 0 0 1 -22 22 H92 a22 22 0 0 1 -22 -22 V52 a22 22 0 0 1 22 -22Z',
    square:'M58 44 h284 a24 24 0 0 1 24 24 v264 a24 24 0 0 1 -24 24 H58 a24 24 0 0 1 -24 -24 V68 a24 24 0 0 1 24 -24Z',
    oval:'M200 22 C292 22 344 104 344 200 C344 296 292 378 200 378 C108 378 56 296 56 200 C56 104 108 22 200 22Z'
  };
  var d=paths[shape]||paths.rectangle;
  var cid="kc"+Math.random().toString(36).slice(2,8);
  var scene=window.LG_ART?window.LG_ART.scene(t,{photo:photo,name:nameText,wish:wishText}):"";
  return '<svg class="keychain-svg" viewBox="0 0 400 500" role="img" aria-label="Printed '+esc(shape)+' keychain preview">'
    +'<circle cx="200" cy="34" r="27" fill="none" stroke="#c9ccd4" stroke-width="9"/>'
    +'<circle cx="200" cy="74" r="11" fill="none" stroke="#aab0bc" stroke-width="6"/>'
    +'<circle cx="200" cy="94" r="9" fill="none" stroke="#c9ccd4" stroke-width="5"/>'
    +'<g transform="translate(6 108)"><path d="'+d+'" fill="#17141c"/></g>'
    +'<clipPath id="'+cid+'"><path d="'+d+'" transform="translate(0 104)"/></clipPath>'
    +'<g clip-path="url(#'+cid+')"><rect x="0" y="104" width="400" height="392" fill="#ffffff"/>'
    +'<g transform="translate(-52 176) scale(0.42)">'+scene+'</g></g>'
    +'<path d="'+d+'" transform="translate(0 104)" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="3"/>'
    +'<circle cx="200" cy="132" r="10" fill="#241d30" stroke="#c9ccd4" stroke-width="4"/></svg>';
}
window.LG_KEYCHAIN_SVG=keychainSVG;

/* ---------- inline SVG icons + logo (no emoji icons, no icon font) ---------- */
var ICON_PATHS={
 home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
 box:'<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
 layout:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
 cube:'<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>',
 cart:'<circle cx="9" cy="20" r="1.6"/><circle cx="18" cy="20" r="1.6"/><path d="M2 3h3l2.6 12.5a2 2 0 0 0 2 1.5h8.9a2 2 0 0 0 2-1.6L22 7H6"/>',
 mug:'<path d="M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h1.5a3.5 3.5 0 0 1 0 7H17M7 3.5c0 1-1 1.2-1 2.2M11 3.5c0 1-1 1.2-1 2.2"/>',
 sparkles:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/>',
 key:'<circle cx="8" cy="15" r="4.5"/><path d="M11.2 11.8L20 3M16.5 6.5l3 3M13.8 9.2l2.2 2.2"/>',
 mouse:'<rect x="7" y="3" width="10" height="18" rx="5"/><path d="M12 7v3"/>',
 gift:'<rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13M12 8s-4.5.2-4.5-2.3C7.5 3.4 12 3.6 12 8zm0 0s4.5.2 4.5-2.3C16.5 3.4 12 3.6 12 8z"/>',
 shield:'<path d="M12 3l7 3v5c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
 wallet:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16.5 15h.01"/>',
 pin:'<path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
 chat:'<path d="M21 12a9 9 0 1 1-4.4-7.6L21 3l-1.3 4.2c.8 1.4 1.3 3 1.3 4.8z"/><path d="M8.5 10.5c.5 2.5 2.5 4.5 5 5l1.5-1.5 2.5 1c-.3 1.5-1.4 2.3-3 2-4-.6-7.4-4-8-8-.3-1.6.5-2.7 2-3l1 2.5z"/>',
 instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.2 6.8h.01"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5A2.6 2.6 0 1 1 12 12.6V14M12 17.2h.01"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5M16 5.2a3.5 3.5 0 0 1 0 5.9M18.5 15.3c1.6.7 2.6 2.2 3 4.7"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.2-6 8-6s7 2 8 6"/>',
 phone:'<path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
 eye:'<path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
 heart:'<path d="M12 20.5S3.5 15.4 3.5 9.6A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8.5 2.9c0 5.8-8.5 10.9-8.5 10.9z"/>',
 check:'<path d="M4 12.5l5 5L20 6.5"/>',
 rotate:'<path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v4h-4"/>',
 pause:'<path d="M9 5v14M15 5v14"/>',
 play:'<path d="M7 4l13 8-13 8z"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>'
};
function icon(name,cls){return '<svg class="icon '+(cls||"")+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(ICON_PATHS[name]||"")+"</svg>";}
function logoSVG(size){
  var h=size||46;
  if(window.LG_LOGO)return '<span class="logo-badge"><img src="'+window.LG_LOGO+'" alt="Lyric Gifts logo" style="height:'+h+'px"></span>';
  return '<span class="logo-badge logo-fallback">LG</span>';
}
function setFavicon(){
  if(!window.LG_LOGO)return;
  var l=document.querySelector('link[rel="icon"]');
  if(!l){l=document.createElement("link");l.rel="icon";document.head.appendChild(l);}
  l.type="image/png";l.href=window.LG_LOGO;
}
window.LG_ICON=icon;
function fillIcons(){document.querySelectorAll("[data-icon]").forEach(function(el){el.innerHTML=icon(el.dataset.icon);el.classList.add("ic-filled");});}
function product(id){return window.LG_PRODUCTS.filter(function(p){return p.id===id;})[0];}
function template(id){return (window.LG_TEMPLATES||[]).filter(function(t){return t.id===id;})[0];}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function qs(name){return new URLSearchParams(location.search).get(name);}

/* ---------- cart (localStorage) ---------- */
var KEY="lyricgifts_cart_v1";
function cart(){try{return JSON.parse(localStorage.getItem(KEY))||[];}catch(e){return[];}}
function saveCart(c){localStorage.setItem(KEY,JSON.stringify(c));updateCartBadge();}
function cartCount(){return cart().reduce(function(n,i){return n+i.qty;},0);}
function addToCart(item){
  var c=cart();
  var sig=[item.productId,item.templateId||"",item.shape||"",item.nameText||"",item.wishText||"",item.note||""].join("|");
  var found=c.filter(function(i){return i.sig===sig;})[0];
  if(found){found.qty+=item.qty||1;}
  else{c.push({sig:sig,productId:item.productId,templateId:item.templateId||"",shape:item.shape||"",nameText:item.nameText||"",wishText:item.wishText||"",note:item.note||"",hasPhoto:!!item.hasPhoto,qty:item.qty||1});}
  saveCart(c); toast("Added to cart");
}
function updateCartBadge(){document.querySelectorAll(".cart-count").forEach(function(el){el.textContent=cartCount();});}
function toast(msg){var t=document.querySelector(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t);}t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("show");},2400);}

/* ---------- shared header/footer ---------- */
function chrome(){
  var page=document.body.dataset.page||"";
  var links=[["index.html","Home","home","home"],["products.html","Products","products","box"],["templates.html","Designs","templates","layout"],["preview.html","3D Preview","preview","cube"],["about.html","About","about","users"],["faq.html","FAQ","faq","help"],["contact.html","Contact","contact","mail"]];
  var nav=links.map(function(l){return '<a href="'+l[0]+'"'+(page===l[2]?' class="active"':'')+">"+icon(l[3])+l[1]+"</a>";}).join("");
  var h=document.getElementById("site-header");
  if(h)h.innerHTML='<div class="wrap nav"><a class="logo" href="index.html" aria-label="Lyric Gifts home">'+logoSVG(46)+'<span class="logo-text">LYRIC <span>GIFTS</span><small>Personalized Prints</small></span></a><nav>'+nav+
    '<a class="cart-link" href="cart.html">'+icon("cart")+'Cart<span class="cart-count">0</span></a></nav></div>';
  var f=document.getElementById("site-footer");
  if(f)f.innerHTML='<div class="wrap cols"><div class="footer-brand">'+logoSVG(92)+'<h4>Lyric Gifts</h4><p>Your photo on magic mugs, mugs, keychains & mousepads. Printed by us in Bengaluru.</p></div>'+
    '<div><h4>Shop</h4><a href="products.html">All products</a><a href="templates.html">Design templates</a><a href="preview.html">3D Preview studio</a><a href="cart.html">Your cart</a></div>'+
    '<div><h4>Help</h4><a href="faq.html">FAQ</a><a href="about.html">About us</a><a href="contact.html">Contact</a></div>'+
    '<div><h4>Reach us</h4><a href="https://wa.me/'+WA+'" target="_blank" rel="noopener">WhatsApp us</a><a href="mailto:'+EMAIL+'">'+EMAIL+'</a><a href="https://www.instagram.com/_lyric_gifts_/" target="_blank" rel="noopener">Instagram @_lyric_gifts_</a><p>Bengaluru · College pickup</p></div></div>'+
    '<div class="wrap" style="margin-top:22px;font-size:.85rem">© Lyric Gifts · Orders open — delivery from 24 Dec 2026, then ready next day · 50% advance · Design proof approved before printing</div>';
  if(!document.querySelector(".wa-float")){
    var a=document.createElement("a");a.className="wa-float";a.target="_blank";a.rel="noopener";
    a.href="https://wa.me/"+WA+"?text="+encodeURIComponent("Hi Lyric Gifts! I want to order a custom gift.");
    a.innerHTML=icon("chat")+" WhatsApp";document.body.appendChild(a);
  }
  updateCartBadge();
}

/* ---------- products ---------- */
function renderProducts(elId,limit){
  var el=document.getElementById(elId);if(!el)return;
  var list=limit?window.LG_PRODUCTS.slice(0,limit):window.LG_PRODUCTS;
  el.innerHTML=list.map(function(p){
    var shapes=(p.kind==="keychain"||p.id.indexOf("keychain")>0)
      ? '<div class="shape-row" role="group" aria-label="Keychain shape for '+esc(p.name)+'"><span>Keychain shape:</span>'
        +window.LG_KEYCHAIN_SHAPES.map(function(sh,i){
            return '<button type="button" class="shape-chip'+(i===0?" active":"")+'" data-shape="'+sh.id+'" data-for="'+p.id+'">'+sh.name+'</button>';}).join("")+'</div>'
      : "";
    return '<article class="card product-card"><div class="product-visual"><img src="'+p.img+'" alt="'+esc(p.alt)+'" loading="lazy" style="object-position:'+(p.pos||"50% 50%")+'"><span class="product-icon">'+icon(p.icon)+'</span></div><span class="tag">'+esc(p.tag)+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.desc)+'</p>'+shapes
    +'<div class="actions"><button class="btn small" data-add="'+p.id+'">Add to cart</button>'
    +'<a class="btn small ghost" href="preview.html?product='+p.id+'">Preview design</a></div>'
    +'<small style="color:var(--muted)">Price confirmed on WhatsApp</small></article>';
  }).join("");
  el.querySelectorAll(".shape-chip").forEach(function(ch){
    ch.addEventListener("click",function(){
      el.querySelectorAll('.shape-chip[data-for="'+ch.dataset.for+'"]').forEach(function(x){x.classList.remove("active");});
      ch.classList.add("active");
    });
  });
  el.querySelectorAll("[data-add]").forEach(function(b){
    b.addEventListener("click",function(){
      var card=b.closest(".card"),chip=card?card.querySelector(".shape-chip.active"):null;
      addToCart({productId:b.dataset.add,shape:chip?chip.dataset.shape:""});
    });
  });
}
function renderKeychainShapes(){
  var el=document.getElementById("keychain-shapes");if(!el||!window.LG_ART)return;
  var t=template("sunflower-polaroid-birthday")||window.LG_TEMPLATES[0];
  el.innerHTML=window.LG_KEYCHAIN_SHAPES.map(function(sh){
    return '<article class="card shape-card">'+keychainSVG(sh.id,t,null,"Your Name","")
      +'<h3>'+sh.name+' keychain</h3><p>White printed front · black back · metal ring. Your photo and design printed on the front — shown here with a sample design.</p>'
      +'<div class="actions"><a class="btn small" href="preview.html?product=keychain&shape='+sh.id+'">Preview '+sh.name.toLowerCase()+'</a></div></article>';
  }).join("");
}

/* ---------- templates ---------- */
function tplVisual(t){
  if(window.LG_ART)return '<div class="tpl-visual">'+window.LG_ART.svg(t,{})+'</div>';
  return '<div class="tpl-visual" style="background:'+t.bg+'"><div class="headline" style="color:'+t.accent+'">'+esc(t.headline)+'</div></div>';
}
function renderTemplates(){
  var el=document.getElementById("template-grid");if(!el)return;
  var filter="All";
  function draw(){
    var list=window.LG_TEMPLATES.filter(function(t){return filter==="All"||t.category===filter;});
    el.innerHTML=list.map(function(t){
      return '<article class="card">'+tplVisual(t)+'<span class="tag">'+esc(t.category)+(t.type==="wish"?" · No photo needed":" · Photo design")+'</span><h3>'+esc(t.name)+"</h3>"+
      '<div class="actions"><a class="btn small" href="preview.html?template='+t.id+'">Use this design</a></div></article>';
    }).join("");
  }
  var row=document.getElementById("template-filters");
  if(row){
    var cats=["All"].concat(Array.from(new Set(window.LG_TEMPLATES.map(function(t){return t.category;}))));
    row.innerHTML=cats.map(function(c){return '<button class="chip'+(c==="All"?" active":"")+'" data-cat="'+esc(c)+'">'+esc(c)+"</button>";}).join("");
    row.querySelectorAll(".chip").forEach(function(ch){ch.addEventListener("click",function(){
      row.querySelectorAll(".chip").forEach(function(x){x.classList.remove("active");});
      ch.classList.add("active");filter=ch.dataset.cat;draw();
    });});
  }
  draw();
}

/* ---------- preview studio ---------- */
function initPreview(){
  var stage=document.getElementById("stage");if(!stage)return;
  var prodSel=document.getElementById("pv-product"),tplSel=document.getElementById("pv-template"),
      shapeSel=document.getElementById("pv-shape"),shapeWrap=document.getElementById("pv-shape-wrap"),
      fileIn=document.getElementById("pv-photo"),nameIn=document.getElementById("pv-name"),
      wishIn=document.getElementById("pv-wish"),noteIn=document.getElementById("pv-note");
  prodSel.innerHTML=window.LG_PRODUCTS.map(function(p){return '<option value="'+p.id+'">'+esc(p.name)+"</option>";}).join("");
  tplSel.innerHTML=window.LG_TEMPLATES.map(function(t){return '<option value="'+t.id+'">'+esc(t.name)+" ("+esc(t.category)+")</option>";}).join("");
  prodSel.value=window.LG_PRODUCTS[0].id;tplSel.value=window.LG_TEMPLATES[0].id;
  if(qs("product")&&product(qs("product")))prodSel.value=qs("product");
  if(qs("template")&&template(qs("template")))tplSel.value=qs("template");
  if(shapeSel){
    shapeSel.innerHTML=window.LG_KEYCHAIN_SHAPES.map(function(sh){
      return '<option value="'+sh.id+'">'+sh.name+' keychain</option>';}).join("");
    if(qs("shape"))shapeSel.value=qs("shape");
  }
  var photoURL="",photoImg=null,rotY=-14,rotX=4,auto=true,magicOn=false;
  fileIn.addEventListener("change",function(){
    var f=fileIn.files&&fileIn.files[0];if(!f)return;
    if(photoURL)URL.revokeObjectURL(photoURL);
    photoURL=URL.createObjectURL(f);photoImg=new Image();photoImg.onload=function(){draw();};photoImg.src=photoURL;toast("Photo added — hit Preview");
  });
  function designHTML(t){
    if(window.LG_ART)return '<div class="design-svg">'+window.LG_ART.svg(t,{
      photo:(t.type==="photo"&&photoURL)?photoURL:null,
      name:nameIn.value.trim(),wish:wishIn.value.trim()})+'</div>';
    return '<div class="design" style="background:'+t.bg+'"><div class="overlay"><div class="d-head" style="color:'+t.accent+'">'+esc(t.headline)+'</div></div></div>';
  }
  function draw(){
    var p=product(prodSel.value),t=template(tplSel.value);
    var inner;
    var shape=shapeSel?shapeSel.value:"heart";
    if(shapeWrap)shapeWrap.style.display=(p.kind==="keychain"||p.id.indexOf("keychain")>0)?"":"none";
    if(p.kind==="keychain"){
      inner='<div class="scene keychain-scene">'+keychainSVG(shape,t,(t.type==="photo"&&photoURL)?photoURL:null,nameIn.value.trim(),wishIn.value.trim())
        +'<p class="hint">Printed front · black back · '+esc(shape)+' shape</p></div>';
    }
    else if(p.kind==="mousepad")inner='<div class="scene"><div class="mousepad-mock" id="mock">'+designHTML(t)+'<div class="shade"></div></div></div>';
    else{
      var magic=(p.id==="magic-mug"||p.id==="magic-keychain")&&!magicOn;
      inner='<div class="scene"><div class="mug" id="mock" style="transform:rotateX('+rotX+'deg) rotateY('+rotY+'deg)"><div class="mug-handle"></div><div class="mug-body">'+designHTML(t)
        +(magic?'<div class="magic-dark">Magic mug is dark now…<br>pour a hot drink</div>':"")+'<div class="shade"></div></div><div class="mug-rim"></div></div></div>';
    }
    var isMagic=(p.id==="magic-mug"||p.id==="magic-keychain");
    var mount=document.getElementById("mug3d"),innerEl=stage.querySelector(".stage-inner");
    var used3d=false;
    if(p.kind==="mug"&&mount&&window.LG3D&&window.LG3D.available()){
      used3d=window.LG3D.show(mount,t,(t.type==="photo"&&photoImg&&photoImg.complete)?photoImg:null,nameIn.value.trim(),wishIn.value.trim(),isMagic);
      if(used3d&&isMagic)window.LG3D.setReveal(magicOn?1:0);
    }
    var fb=document.getElementById("webgl-fallback");
    if(fb)fb.style.display=(p.kind==="mug"&&!used3d)?"":"none";
    if(mount)mount.style.display=used3d?"":"none";
    innerEl.style.display=used3d?"none":"";
    if(!used3d)innerEl.innerHTML=inner;
    var mb=document.getElementById("magic-btn");
    if(mb)mb.style.display=isMagic?"":"none";
    var msw=document.getElementById("magic-slider-wrap");
    if(msw)msw.style.display=(isMagic&&used3d)?"":"none";
    var ms=document.getElementById("magic-slider");
    if(ms)ms.value=magicOn?100:0;
  }
  document.getElementById("preview-btn").addEventListener("click",function(){draw();toast("Here is your ready product — drag to rotate");});
  [prodSel,tplSel].forEach(function(s){s.addEventListener("change",draw);});
  if(shapeSel)shapeSel.addEventListener("change",draw);
  [nameIn,wishIn].forEach(function(s){s.addEventListener("input",draw);});
  var mb=document.getElementById("magic-btn");
  if(mb)mb.addEventListener("click",function(){magicOn=!magicOn;mb.innerHTML=icon("mug")+(magicOn?" Cool it down":" Pour hot drink (magic reveal)");draw();});
  var mslider=document.getElementById("magic-slider");
  if(mslider)mslider.addEventListener("input",function(){magicOn=+mslider.value>50;if(window.LG3D)window.LG3D.setReveal(+mslider.value/100);});
  var ab=document.getElementById("auto-btn");
  if(ab)ab.addEventListener("click",function(){auto=!auto;if(window.LG3D)window.LG3D.setAuto(auto);ab.innerHTML=icon(auto?"pause":"play")+(auto?" Stop rotation":" Auto-rotate");});
  setInterval(function(){var p=product(prodSel.value);if(auto&&p.kind!=="mug"){rotY+=0.7;if(rotY>42)rotY=-42;draw();}},60);
  var dragging=false,lx=0,ly=0;
  stage.addEventListener("pointerdown",function(e){if(e.target&&e.target.className==="mug3d-canvas")return;dragging=true;lx=e.clientX;ly=e.clientY;auto=false;if(ab)ab.innerHTML=icon("play")+" Auto-rotate";});
  window.addEventListener("pointermove",function(e){if(!dragging)return;rotY+=(e.clientX-lx)*0.45;rotX+=(e.clientY-ly)*0.2;rotY=Math.max(-55,Math.min(55,rotY));rotX=Math.max(-14,Math.min(18,rotX));lx=e.clientX;ly=e.clientY;draw();});
  window.addEventListener("pointerup",function(){dragging=false;});
  var rb=document.getElementById("reset-view-btn");
  if(rb)rb.addEventListener("click",function(){
    if(window.LG3D)window.LG3D.resetView();rotY=-14;rotX=4;draw();toast("View reset — design facing you");});
  document.getElementById("pv-add").addEventListener("click",function(){
    addToCart({productId:prodSel.value,templateId:tplSel.value,shape:(shapeSel&&(product(prodSel.value).kind==="keychain"||prodSel.value.indexOf("keychain")>0))?shapeSel.value:"",nameText:nameIn.value.trim(),wishText:wishIn.value.trim(),note:noteIn.value.trim(),hasPhoto:!!photoURL});
  });
  draw();
}

/* ---------- cart page ---------- */
function itemLine(i){
  var p=product(i.productId),t=i.templateId?template(i.templateId):null;
  var bits=[p?p.name:i.productId];
  if(t)bits.push("Design: "+t.name);
  if(i.shape)bits.push("Keychain shape: "+i.shape);
  if(i.nameText)bits.push("Name: "+i.nameText);
  if(i.wishText)bits.push("Wish: "+i.wishText);
  if(i.note)bits.push("Note: "+i.note);
  if(i.hasPhoto)bits.push("Photo: will send on WhatsApp");
  return bits.join(" · ");
}
function renderCart(){
  var el=document.getElementById("cart-list");if(!el)return;
  var c=cart();
  if(!c.length){el.innerHTML='<div class="empty"><p class="empty-icon">'+icon("cart")+'</p><p>Your cart is empty.</p><br><a class="btn" href="products.html">Browse products</a></div>';
    var f=document.getElementById("cart-foot");if(f)f.style.display="none";return;}
  el.innerHTML=c.map(function(i,idx){
    return '<div class="cart-item"><div style="font-size:2rem">'+(product(i.productId)?product(i.productId).icon:"🎁")+'</div>'+
    '<div class="info"><strong>'+esc(product(i.productId)?product(i.productId).name:i.productId)+"</strong><small>"+esc(itemLine(i))+"</small></div>"+
    '<div class="qty"><button data-dec="'+idx+'" aria-label="Decrease">−</button><strong>'+i.qty+'</strong><button data-inc="'+idx+'" aria-label="Increase">+</button></div>'+
    '<button class="remove" data-del="'+idx+'">'+icon("trash")+' Remove</button></div>';
  }).join("");
  el.querySelectorAll("[data-inc]").forEach(function(b){b.onclick=function(){var c2=cart();c2[+b.dataset.inc].qty++;saveCart(c2);renderCart();};});
  el.querySelectorAll("[data-dec]").forEach(function(b){b.onclick=function(){var c2=cart();var i=+b.dataset.dec;c2[i].qty--;if(c2[i].qty<1)c2.splice(i,1);saveCart(c2);renderCart();};});
  el.querySelectorAll("[data-del]").forEach(function(b){b.onclick=function(){var c2=cart();c2.splice(+b.dataset.del,1);saveCart(c2);renderCart();};});
  var s=document.getElementById("cart-summary");
  if(s)s.innerHTML='<div class="summary-line"><span>Total items</span><strong>'+cartCount()+'</strong></div><div class="summary-line"><span>Price</span><strong>Confirmed on WhatsApp</strong></div><p class="hint">50% advance to start printing · Design proof approved before printing · College pickup, Bengaluru</p>';
}

/* ---------- checkout ---------- */
function initCheckout(){
  var form=document.getElementById("checkout-form");if(!form)return;
  var sum=document.getElementById("order-summary"),c=cart();
  if(!c.length){sum.innerHTML='<div class="empty">Your cart is empty.<br><br><a class="btn" href="products.html">Browse products</a></div>';form.style.display="none";return;}
  sum.innerHTML=c.map(function(i){return '<div class="summary-line"><span>'+esc(itemLine(i))+"</span><strong>× "+i.qty+"</strong></div>";}).join("")+
    '<div class="summary-line"><span>Total items</span><strong>'+cartCount()+'</strong></div><div class="summary-line"><span>Price</span><strong>Confirmed on WhatsApp</strong></div>';
  form.addEventListener("submit",function(e){
    e.preventDefault();
    var name=document.getElementById("co-name").value.trim(),
        phone=document.getElementById("co-phone").value.trim(),
        pickup=document.getElementById("co-pickup").value.trim(),
        date=document.getElementById("co-date").value,
        note=document.getElementById("co-note").value.trim();
    if(!name||phone.replace(/\D/g,"").length<10){toast("Please add your name and a valid phone number");return;}
    var d=new Date(),pad=function(n){return String(n).padStart(2,"0");};
    var oid="LG-"+d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
    var lines=["Hi Lyric Gifts! I placed an order on your website","",
      "Order ID: "+oid,"Name: "+name,"Phone: "+phone];
    if(date)lines.push("Needed by: "+date);
    if(pickup)lines.push("Pickup/Delivery: "+pickup);
    lines.push("","My order:");
    c.forEach(function(i,idx){lines.push((idx+1)+". "+itemLine(i)+" × "+i.qty);});
    if(note)lines.push("","Note: "+note);
    lines.push("","I will send my photo(s) here in this chat","Please confirm the price and advance details. Thank you!");
    var text=lines.join("\n");
    document.getElementById("checkout-area").style.display="none";
    var conf=document.getElementById("confirmation");
    conf.style.display="block";
    document.getElementById("order-id").textContent=oid;
    document.getElementById("order-details").textContent=text;
    document.getElementById("wa-send").href="https://wa.me/"+WA+"?text="+encodeURIComponent(text);
    document.getElementById("mail-send").href="mailto:"+EMAIL+"?subject="+encodeURIComponent("Lyric Gifts order "+oid)+"&body="+encodeURIComponent(text);
    saveCart([]);
    if(conf.scrollIntoView)conf.scrollIntoView({behavior:"smooth"});
  });
}

/* ---------- faq ---------- */
function initFaq(){document.querySelectorAll(".faq-item button").forEach(function(b){b.addEventListener("click",function(){b.parentElement.classList.toggle("open");});});}

document.addEventListener("DOMContentLoaded",function(){
  chrome();setFavicon();fillIcons();renderKeychainShapes();renderProducts("home-products",3);renderProducts("all-products");
  renderTemplates();initPreview();renderCart();initCheckout();initFaq();
});
window.LG={addToCart:addToCart,cart:cart};
})();
