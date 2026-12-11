/* Lyric Gifts — REAL 3D mug preview (Three.js UMD via cdnjs).
   FIX PASS: previous LatheGeometry put the design centre (u=0.5) on the
   BACK of the mug and squashed texture over the lathe profile. Now: open
   CylinderGeometry (clean UVs), texture.offset.x=0.5 so design centre
   faces camera (+Z), handle right, initial rotation 0 = design straight
   at viewer. Texture = exact SVG scene from designs.js rasterised
   2048x1024, so Canva themes / photoless art wrap faithfully. */
(function(){
"use strict";
var renderer,scene,camera,group,bodyMat,handleMat,canvas,ctx,texture;
var rotY=0,rotX=0.06,zoom=6.4,auto=true,reveal=1,magic=false,ready=false,failed=false;
var W=2048,H=1024,paintToken=0;
function photoDataURL(img){
  try{
    var c=document.createElement("canvas"),max=900;
    var s=Math.min(1,max/Math.max(img.width,img.height));
    c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);
    c.getContext("2d").drawImage(img,0,0,c.width,c.height);
    return c.toDataURL("image/jpeg",0.88);
  }catch(e){return null;}
}
function paintTexture(t,photoImg,nameText,wishText){
  var token=++paintToken;
  ctx.fillStyle=t.bg;ctx.fillRect(0,0,W,H);texture.needsUpdate=true;
  if(!window.LG_ART)return;
  var photo=(t.type==="photo"&&photoImg)?photoDataURL(photoImg):null;
  var svg=window.LG_ART.svg(t,{photo:photo,name:nameText,wish:wishText});
  var url=URL.createObjectURL(new Blob([svg],{type:"image/svg+xml;charset=utf-8"}));
  var img=new Image();
  img.onload=function(){
    if(token!==paintToken){URL.revokeObjectURL(url);return;}
    ctx.drawImage(img,0,0,W,H);
    var g=ctx.createLinearGradient(0,0,W,0);
    g.addColorStop(0,"rgba(0,0,0,.18)");g.addColorStop(.25,"rgba(0,0,0,0)");
    g.addColorStop(.5,"rgba(255,255,255,.05)");g.addColorStop(.75,"rgba(0,0,0,0)");
    g.addColorStop(1,"rgba(0,0,0,.18)");
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    texture.needsUpdate=true;URL.revokeObjectURL(url);
  };
  img.onerror=function(){URL.revokeObjectURL(url);};
  img.src=url;
}
function init(mount){
  if(ready)return true;
  if(failed||typeof THREE==="undefined")return false;
  try{
    renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
    if(!renderer.getContext())throw new Error("no webgl");
  }catch(e){failed=true;return false;}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  if(THREE.SRGBColorSpace!==undefined)renderer.outputColorSpace=THREE.SRGBColorSpace;
  mount.appendChild(renderer.domElement);
  renderer.domElement.className="mug3d-canvas";
  renderer.domElement.setAttribute("aria-label","3D preview of your custom mug. Drag to rotate.");
  scene=new THREE.Scene();
  camera=new THREE.PerspectiveCamera(36,1,0.1,100);
  scene.add(new THREE.AmbientLight(0xfff6e8,0.95));
  var key=new THREE.DirectionalLight(0xffffff,1.5);
  key.position.set(4,6,6);key.castShadow=true;key.shadow.mapSize.set(1024,1024);scene.add(key);
  var fill=new THREE.DirectionalLight(0xffd9a0,0.55);fill.position.set(-6,2,4);scene.add(fill);
  var rim=new THREE.PointLight(0xffb703,0.7,24);rim.position.set(0,3,-6);scene.add(rim);
  group=new THREE.Group();scene.add(group);
  canvas=document.createElement("canvas");canvas.width=W;canvas.height=H;
  ctx=canvas.getContext("2d");
  texture=new THREE.CanvasTexture(canvas);
  if(THREE.SRGBColorSpace!==undefined)texture.colorSpace=THREE.SRGBColorSpace;
  texture.anisotropy=8;texture.wrapS=THREE.RepeatWrapping;
  texture.offset.x=0.5; /* design centre -> front (+Z), seam at back */
  bodyMat=new THREE.MeshStandardMaterial({map:texture,roughness:0.28,metalness:0.04});
  var body=new THREE.Mesh(new THREE.CylinderGeometry(1.16,1.04,3.05,96,1,true),bodyMat);
  body.castShadow=true;group.add(body);
  var ceramic=new THREE.MeshStandardMaterial({color:0xf7f3ec,roughness:0.32});
  var base=new THREE.Mesh(new THREE.TorusGeometry(1.0,0.09,20,72),ceramic);
  base.rotation.x=Math.PI/2;base.position.y=-1.5;group.add(base);
  var bottom=new THREE.Mesh(new THREE.CircleGeometry(1.04,64),ceramic);
  bottom.rotation.x=Math.PI/2;bottom.position.y=-1.52;group.add(bottom);
  var rimT=new THREE.Mesh(new THREE.TorusGeometry(1.13,0.06,20,80),ceramic);
  rimT.rotation.x=Math.PI/2;rimT.position.y=1.52;group.add(rimT);
  var inner=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.02,0.5,64,1,true),
    new THREE.MeshStandardMaterial({color:0xefe8db,roughness:0.4,side:THREE.BackSide}));
  inner.position.y=1.28;group.add(inner);
  var coffee=new THREE.Mesh(new THREE.CircleGeometry(1.07,56),
    new THREE.MeshStandardMaterial({color:0x3b2413,roughness:0.15}));
  coffee.rotation.x=-Math.PI/2;coffee.position.y=1.4;group.add(coffee);
  handleMat=new THREE.MeshStandardMaterial({color:0xf7f3ec,roughness:0.32});
  var handle=new THREE.Mesh(new THREE.TorusGeometry(0.66,0.135,22,56,Math.PI*1.12),handleMat);
  handle.position.set(1.24,0.02,0);handle.rotation.z=-Math.PI*0.56;
  handle.castShadow=true;group.add(handle);
  var ground=new THREE.Mesh(new THREE.PlaneGeometry(16,16),new THREE.ShadowMaterial({opacity:0.36}));
  ground.rotation.x=-Math.PI/2;ground.position.y=-1.86;ground.receiveShadow=true;scene.add(ground);
  var el=renderer.domElement,drag=false,lx=0,ly=0,pinch=0;
  el.style.touchAction="none";el.style.cursor="grab";
  el.addEventListener("pointerdown",function(e){
    drag=true;lx=e.clientX;ly=e.clientY;auto=false;
    try{el.setPointerCapture(e.pointerId);}catch(err){}
    syncAutoBtn();
  });
  el.addEventListener("pointermove",function(e){
    if(!drag||(e.pointerType==="touch"&&e.isPrimary===false))return;
    rotY+=(e.clientX-lx)*0.014;rotX+=(e.clientY-ly)*0.007;
    rotX=Math.max(-0.5,Math.min(0.6,rotX));lx=e.clientX;ly=e.clientY;
  });
  ["pointerup","pointercancel"].forEach(function(ev){el.addEventListener(ev,function(){drag=false;});});
  el.addEventListener("wheel",function(e){e.preventDefault();
    zoom=Math.max(4.4,Math.min(10,zoom+e.deltaY*0.008));},{passive:false});
  el.addEventListener("touchmove",function(e){
    if(e.touches.length===2){e.preventDefault();
      var d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
      if(pinch)zoom=Math.max(4.4,Math.min(10,zoom-(d-pinch)*0.02));
      pinch=d;}
  },{passive:false});
  el.addEventListener("touchend",function(){pinch=0;});
  function resize(){
    var w=mount.clientWidth||360,h=Math.max(360,Math.min(500,w*1.08));
    renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();
  }
  window.addEventListener("resize",resize);resize();
  setTimeout(resize,60);setTimeout(resize,350);
  (function loop(){
    requestAnimationFrame(loop);
    if(auto)rotY+=0.006;
    group.rotation.y=rotY;group.rotation.x=rotX;
    camera.position.set(0,0.5,zoom);camera.lookAt(0,-0.05,0);
    var v=magic?(0.05+0.95*reveal):1;
    bodyMat.color.setRGB(v,v,v);
    var hv=magic?(0.08+0.92*reveal):1;
    handleMat.color.setRGB(0.97*hv,0.95*hv,0.925*hv);
    renderer.render(scene,camera);
  })();
  ready=true;return true;
}
function syncAutoBtn(){
  var ab=document.getElementById("auto-btn");
  if(ab&&window.LG_ICON)ab.innerHTML=window.LG_ICON(auto?"pause":"play")+(auto?" Stop rotation":" Auto-rotate");
}
window.LG3D={
  available:function(){return typeof THREE!=="undefined"&&!failed;},
  show:function(mount,template,photoImg,nameText,wishText,isMagic){
    if(!init(mount))return false;
    magic=!!isMagic;
    paintTexture(template,photoImg,nameText,wishText);
    return true;
  },
  setReveal:function(v){reveal=Math.max(0,Math.min(1,v));},
  getReveal:function(){return reveal;},
  setAuto:function(v){auto=!!v;syncAutoBtn();},
  isAuto:function(){return auto;},
  resetView:function(){rotY=0;rotX=0.06;zoom=6.4;},
  _paintTexture:paintTexture
};
})();
