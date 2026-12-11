/* Lyric Gifts — shared app logic. No prices anywhere: price is confirmed on WhatsApp. */
(function(){
"use strict";
var WA = "918310231562", EMAIL = "lyricgifts@gmail.com";
window.LG_PRODUCTS = [
 {id:"magic-mug", name:"Magic Mug", icon:"✨", tag:"Hero product", kind:"mug", desc:"Looks plain black — pour a hot drink and your photo magically appears. The gift everyone films."},
 {id:"photo-mug", name:"Photo Coffee Mug", icon:"☕", tag:"Bestseller", kind:"mug", desc:"Your favourite photo printed in full colour on a classic coffee mug. Morning coffee, but personal."},
 {id:"keychain", name:"Photo Keychain", icon:"🔑", tag:"Pocket gift", kind:"keychain", desc:"Your photo on a sturdy keychain in different shapes. Small gift, carried everywhere, every day."},
 {id:"mousepad", name:"Photo Mousepad", icon:"🖱️", tag:"Desk gift", kind:"mousepad", desc:"Your photo or design on a smooth mousepad. Perfect for students and work desks."},
 {id:"mug-keychain", name:"Mug + Keychain Combo", icon:"🎁", tag:"Combo", kind:"mug", desc:"Photo coffee mug plus a matching photo keychain. One gift, two surprises."},
 {id:"magic-keychain", name:"Magic Mug + Keychain Combo", icon:"🪄", tag:"Best combo", kind:"mug", desc:"The magic reveal mug plus a matching photo keychain. Our most-loved gift set."}
];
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
  var sig=[item.productId,item.templateId||"",item.nameText||"",item.wishText||"",item.note||""].join("|");
  var found=c.filter(function(i){return i.sig===sig;})[0];
  if(found){found.qty+=item.qty||1;}
  else{c.push({sig:sig,productId:item.productId,templateId:item.templateId||"",nameText:item.nameText||"",wishText:item.wishText||"",note:item.note||"",hasPhoto:!!item.hasPhoto,qty:item.qty||1});}
  saveCart(c); toast("Added to cart 🛒");
}
function updateCartBadge(){document.querySelectorAll(".cart-count").forEach(function(el){el.textContent=cartCount();});}
function toast(msg){var t=document.querySelector(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t);}t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("show");},2400);}

/* ---------- shared header/footer ---------- */
function chrome(){
  var page=document.body.dataset.page||"";
  var links=[["index.html","Home","home"],["products.html","Products","products"],["templates.html","Designs","templates"],["preview.html","3D Preview","preview"],["about.html","About","about"],["faq.html","FAQ","faq"],["contact.html","Contact","contact"]];
  var nav=links.map(function(l){return '<a href="'+l[0]+'"'+(page===l[2]?' class="active"':'')+">"+l[1]+"</a>";}).join("");
  var h=document.getElementById("site-header");
  if(h)h.innerHTML='<div class="wrap nav"><a class="logo" href="index.html">LYRIC <span>GIFTS</span></a><nav>'+nav+
    '<a class="cart-link" href="cart.html">Cart<span class="cart-count">0</span></a></nav></div>';
  var f=document.getElementById("site-footer");
  if(f)f.innerHTML='<div class="wrap cols"><div><h4>Lyric Gifts</h4><p>Your photo on magic mugs, mugs, keychains & mousepads. Printed by us in Bengaluru.</p></div>'+
    '<div><h4>Shop</h4><a href="products.html">All products</a><a href="templates.html">Design templates</a><a href="preview.html">3D Preview studio</a><a href="cart.html">Your cart</a></div>'+
    '<div><h4>Help</h4><a href="faq.html">FAQ</a><a href="about.html">About us</a><a href="contact.html">Contact</a></div>'+
    '<div><h4>Reach us</h4><a href="https://wa.me/'+WA+'" target="_blank" rel="noopener">WhatsApp us</a><a href="mailto:'+EMAIL+'">'+EMAIL+'</a><a href="https://www.instagram.com/_lyric_gifts_/" target="_blank" rel="noopener">Instagram @_lyric_gifts_</a><p>Bengaluru · College pickup</p></div></div>'+
    '<div class="wrap" style="margin-top:22px;font-size:.85rem">© Lyric Gifts · Orders open — delivery from 24 Dec 2026, then ready next day · 50% advance · Design proof approved before printing</div>';
  if(!document.querySelector(".wa-float")){
    var a=document.createElement("a");a.className="wa-float";a.target="_blank";a.rel="noopener";
    a.href="https://wa.me/"+WA+"?text="+encodeURIComponent("Hi Lyric Gifts! I want to order a custom gift.");
    a.textContent="💬 WhatsApp";document.body.appendChild(a);
  }
  updateCartBadge();
}

/* ---------- products ---------- */
function renderProducts(elId,limit){
  var el=document.getElementById(elId);if(!el)return;
  var list=limit?window.LG_PRODUCTS.slice(0,limit):window.LG_PRODUCTS;
  el.innerHTML=list.map(function(p){
    return '<article class="card"><div class="product-visual" aria-hidden="true">'+p.icon+'</div><span class="tag">'+esc(p.tag)+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.desc)+'</p>'+
    '<div class="actions"><button class="btn small" data-add="'+p.id+'">Add to cart</button>'+
    '<a class="btn small ghost" href="preview.html?product='+p.id+'">Preview design</a></div>'+
    '<small style="color:var(--muted)">Price confirmed on WhatsApp</small></article>';
  }).join("");
  el.querySelectorAll("[data-add]").forEach(function(b){b.addEventListener("click",function(){addToCart({productId:b.dataset.add});});});
}

/* ---------- templates ---------- */
function tplVisual(t){
  var slot=t.type==="photo"?'<div class="photo-slot">YOUR<br>PHOTO</div>':"";
  return '<div class="tpl-visual layout-'+t.layout+'" style="background:'+t.bg+';color:#fff">'+slot+
    '<div class="headline" style="color:'+t.accent+'">'+esc(t.headline)+'</div><div class="tplsub">'+esc(t.sub)+"</div></div>";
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
      fileIn=document.getElementById("pv-photo"),nameIn=document.getElementById("pv-name"),
      wishIn=document.getElementById("pv-wish"),noteIn=document.getElementById("pv-note");
  prodSel.innerHTML=window.LG_PRODUCTS.map(function(p){return '<option value="'+p.id+'">'+esc(p.name)+"</option>";}).join("");
  tplSel.innerHTML=window.LG_TEMPLATES.map(function(t){return '<option value="'+t.id+'">'+esc(t.name)+" ("+esc(t.category)+")</option>";}).join("");
  prodSel.value=window.LG_PRODUCTS[0].id;tplSel.value=window.LG_TEMPLATES[0].id;
  if(qs("product")&&product(qs("product")))prodSel.value=qs("product");
  if(qs("template")&&template(qs("template")))tplSel.value=qs("template");
  var photoURL="",rotY=-14,rotX=4,auto=true,magicOn=true;
  fileIn.addEventListener("change",function(){
    var f=fileIn.files&&fileIn.files[0];if(!f)return;
    if(photoURL)URL.revokeObjectURL(photoURL);
    photoURL=URL.createObjectURL(f);draw();toast("Photo added — hit Preview ✨");
  });
  function designHTML(t){
    var img=(t.type==="photo"&&photoURL)?'<img class="photo" src="'+photoURL+'" alt="Your uploaded photo on the design">':"";
    var slot=(t.type==="photo"&&!photoURL)?'<div class="photo-slot" style="width:110px;height:110px;border:2px dashed rgba(255,255,255,.6);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:.72rem;color:#fff;margin-bottom:8px">YOUR PHOTO<br>HERE</div>':"";
    return '<div class="design layout-'+t.layout+'" style="background:'+t.bg+'">'+img+slot+
      '<div class="overlay"><div class="d-head" style="color:'+t.accent+'">'+esc(t.headline)+"</div>"+
      (nameIn.value?'<div class="d-name">'+esc(nameIn.value)+"</div>":"")+
      (wishIn.value?'<div class="d-wish">'+esc(wishIn.value)+"</div>":"")+"</div></div>";
  }
  function draw(){
    var p=product(prodSel.value),t=template(tplSel.value);
    var inner;
    if(p.kind==="keychain")inner='<div class="scene"><div class="keychain-mock" id="mock" style="transform:rotateY('+rotY+'deg)">'+designHTML(t)+'<div class="shade"></div></div></div>';
    else if(p.kind==="mousepad")inner='<div class="scene"><div class="mousepad-mock" id="mock">'+designHTML(t)+'<div class="shade"></div></div></div>';
    else{
      var magic=(p.id==="magic-mug"||p.id==="magic-keychain")&&!magicOn;
      inner='<div class="scene"><div class="mug" id="mock" style="transform:rotateX('+rotX+'deg) rotateY('+rotY+'deg)"><div class="mug-handle"></div><div class="mug-body">'+designHTML(t)+
        (magic?'<div class="magic-dark">Magic mug is dark now…<br>pour a hot drink ☕</div>':"")+'<div class="shade"></div></div><div class="mug-rim"></div></div></div>';
    }
    stage.querySelector(".stage-inner").innerHTML=inner;
    var mb=document.getElementById("magic-btn");
    if(mb)mb.style.display=(p.id==="magic-mug"||p.id==="magic-keychain")?"":"none";
  }
  document.getElementById("preview-btn").addEventListener("click",function(){draw();toast("Here's your ready product ✨ Drag to rotate");});
  [prodSel,tplSel].forEach(function(s){s.addEventListener("change",draw);});
  [nameIn,wishIn].forEach(function(s){s.addEventListener("input",draw);});
  var mb=document.getElementById("magic-btn");
  if(mb)mb.addEventListener("click",function(){magicOn=!magicOn;mb.textContent=magicOn?"☕ Pour hot drink (magic reveal)":"❄️ Cool it down";draw();});
  var ab=document.getElementById("auto-btn");
  if(ab)ab.addEventListener("click",function(){auto=!auto;ab.textContent=auto?"⏸ Stop rotation":"▶ Auto-rotate";});
  setInterval(function(){if(auto){rotY+=0.7;if(rotY>42)rotY=-42;draw();}},60);
  var dragging=false,lx=0,ly=0;
  stage.addEventListener("pointerdown",function(e){dragging=true;lx=e.clientX;ly=e.clientY;auto=false;if(ab)ab.textContent="▶ Auto-rotate";});
  window.addEventListener("pointermove",function(e){if(!dragging)return;rotY+=(e.clientX-lx)*0.45;rotX+=(e.clientY-ly)*0.2;rotY=Math.max(-55,Math.min(55,rotY));rotX=Math.max(-14,Math.min(18,rotX));lx=e.clientX;ly=e.clientY;draw();});
  window.addEventListener("pointerup",function(){dragging=false;});
  document.getElementById("pv-add").addEventListener("click",function(){
    addToCart({productId:prodSel.value,templateId:tplSel.value,nameText:nameIn.value.trim(),wishText:wishIn.value.trim(),note:noteIn.value.trim(),hasPhoto:!!photoURL});
  });
  draw();
}

/* ---------- cart page ---------- */
function itemLine(i){
  var p=product(i.productId),t=i.templateId?template(i.templateId):null;
  var bits=[p?p.name:i.productId];
  if(t)bits.push("Design: "+t.name);
  if(i.nameText)bits.push("Name: "+i.nameText);
  if(i.wishText)bits.push("Wish: "+i.wishText);
  if(i.note)bits.push("Note: "+i.note);
  if(i.hasPhoto)bits.push("Photo: will send on WhatsApp");
  return bits.join(" · ");
}
function renderCart(){
  var el=document.getElementById("cart-list");if(!el)return;
  var c=cart();
  if(!c.length){el.innerHTML='<div class="empty"><p style="font-size:2.4rem">🛒</p><p>Your cart is empty.</p><br><a class="btn" href="products.html">Browse products</a></div>';
    var f=document.getElementById("cart-foot");if(f)f.style.display="none";return;}
  el.innerHTML=c.map(function(i,idx){
    return '<div class="cart-item"><div style="font-size:2rem">'+(product(i.productId)?product(i.productId).icon:"🎁")+'</div>'+
    '<div class="info"><strong>'+esc(product(i.productId)?product(i.productId).name:i.productId)+"</strong><small>"+esc(itemLine(i))+"</small></div>"+
    '<div class="qty"><button data-dec="'+idx+'" aria-label="Decrease">−</button><strong>'+i.qty+'</strong><button data-inc="'+idx+'" aria-label="Increase">+</button></div>'+
    '<button class="remove" data-del="'+idx+'">Remove</button></div>';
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
    var lines=["Hi Lyric Gifts! I placed an order on your website 🎁","",
      "Order ID: "+oid,"Name: "+name,"Phone: "+phone];
    if(date)lines.push("Needed by: "+date);
    if(pickup)lines.push("Pickup/Delivery: "+pickup);
    lines.push("","My order:");
    c.forEach(function(i,idx){lines.push((idx+1)+". "+itemLine(i)+" × "+i.qty);});
    if(note)lines.push("","Note: "+note);
    lines.push("","I will send my photo(s) here in this chat 📸","Please confirm the price and advance details. Thank you!");
    var text=lines.join("\n");
    document.getElementById("checkout-area").style.display="none";
    var conf=document.getElementById("confirmation");
    conf.style.display="block";
    document.getElementById("order-id").textContent=oid;
    document.getElementById("order-details").textContent=text;
    document.getElementById("wa-send").href="https://wa.me/"+WA+"?text="+encodeURIComponent(text);
    document.getElementById("mail-send").href="mailto:"+EMAIL+"?subject="+encodeURIComponent("Lyric Gifts order "+oid)+"&body="+encodeURIComponent(text);
    saveCart([]);
    conf.scrollIntoView({behavior:"smooth"});
  });
}

/* ---------- faq ---------- */
function initFaq(){document.querySelectorAll(".faq-item button").forEach(function(b){b.addEventListener("click",function(){b.parentElement.classList.toggle("open");});});}

document.addEventListener("DOMContentLoaded",function(){
  chrome();renderProducts("home-products",3);renderProducts("all-products");
  renderTemplates();initPreview();renderCart();initCheckout();initFaq();
});
window.LG={addToCart:addToCart,cart:cart};
})();
