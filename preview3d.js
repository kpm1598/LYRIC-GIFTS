/* Lyric Gifts — REAL 3D mug preview (Three.js via CDN).
   Canvas texture composites template + customer photo + name/wish, wrapped
   around a lathe mug body with torus handle, rim, coffee surface, studio
   lighting and soft shadow. Drag = 360° rotate, wheel/pinch = zoom.
   Magic mug: reveal 0..1 blends material colour black -> white. */
(function(){
"use strict";
var renderer,scene,camera,group,bodyMat,canvas,ctx,texture,raf=null;
var rotY=-0.35,rotX=0.08,zoom=7.2,auto=true,reveal=1,magic=false,ready=false,failed=false;
var W=1024,H=512;

function roundRect(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function drawCover(c,img,x,y,w,h){
  var s=Math.max(w/img.width,h/img.height),dw=img.width*s,dh=img.height*s;
  c.save();roundRect(c,x,y,w,h,26);c.clip();
  c.drawImage(img,x+(w-dw)/2,y+(h-dh)/2,dw,dh);c.restore();
  c.save();roundRect(c,x,y,w,h,26);c.strokeStyle="rgba(255,255,255,.85)";c.lineWidth=6;c.stroke();c.restore();
}
function heart(c,x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=col;c.beginPath();c.moveTo(0,10);c.bezierCurveTo(-16,-4,-8,-18,0,-8);c.bezierCurveTo(8,-18,16,-4,0,10);c.fill();c.restore();}

/* Composite the wrap texture. Exported for logic tests. */
function paintTexture(c,t,photoImg,nameText,wishText){
  c.fillStyle=t.bg;c.fillRect(0,0,W,H);
  var grad=c.createLinearGradient(0,0,W,0);
  grad.addColorStop(0,"rgba(0,0,0,.28)");grad.addColorStop(.5,"rgba(255,255,255,.10)");grad.addColorStop(1,"rgba(0,0,0,.28)");
  c.fillStyle=grad;c.fillRect(0,0,W,H);
  /* decorative dots + hearts around the wrap */
  for(var i=0;i<46;i++){var x=(i*167)%W,y=26+((i*89)%(H-52));
    c.globalAlpha=.28;c.fillStyle=i%3?t.accent:"#ffffff";
    c.beginPath();c.arc(x,y,i%4+2,0,7);c.fill();}
  c.globalAlpha=1;
  heart(c,120,86,1.5,t.accent);heart(c,904,86,1.5,t.accent);
  heart(c,150,428,1.1,t.accent);heart(c,874,428,1.1,t.accent);
  var hasPhoto=t.type==="photo";
  if(hasPhoto&&photoImg){
    drawCover(c,photoImg,342,58,340,300);          /* hero photo, front centre */
    drawCover(c,photoImg,66,128,180,220);           /* side repeat, wraps around */
    drawCover(c,photoImg,778,128,180,220);
  }else if(hasPhoto){
    [[342,58,340,300],[66,128,180,220],[778,128,180,220]].forEach(function(r){
      c.save();roundRect(c,r[0],r[1],r[2],r[3],26);
      c.fillStyle="rgba(255,255,255,.16)";c.fill();
      c.setLineDash([12,9]);c.strokeStyle="rgba(255,255,255,.75)";c.lineWidth=4;c.stroke();c.restore();
      c.fillStyle="rgba(255,255,255,.9)";c.font="700 30px system-ui,sans-serif";
      c.textAlign="center";c.fillText("YOUR PHOTO",r[0]+r[2]/2,r[1]+r[3]/2);
    });
  }
  c.textAlign="center";
  c.fillStyle=t.accent;
  c.font="900 54px Georgia,serif";
  var head=t.headline||"Lyric Gifts";
  if(c.measureText(head).width>560)c.font="900 40px Georgia,serif";
  c.fillText(head,W/2,hasPhoto?424:226);
  if(nameText){c.fillStyle="#ffffff";c.font="800 40px system-ui,sans-serif";
    c.shadowColor="rgba(0,0,0,.45)";c.shadowBlur=8;
    c.fillText(nameText,W/2,hasPhoto?470:292);c.shadowBlur=0;}
  if(wishText){c.fillStyle="rgba(255,255,255,.92)";c.font="italic 600 30px Georgia,serif";
    c.fillText(wishText,W/2,hasPhoto?502:(nameText?340:292));}
  if(!hasPhoto&&!nameText&&!wishText){
    c.fillStyle="rgba(255,255,255,.85)";c.font="600 30px system-ui,sans-serif";
    c.fillText(t.sub||"",W/2,292);}
  /* brand mark on the back of the wrap */
  c.fillStyle=t.accent;c.font="700 25px Georgia,serif";
  c.fillText("L G",44,58);c.fillText("L G",W-44,58);
  c.font="600 17px system-ui,sans-serif";c.fillText("LYRIC GIFTS",44,84);c.fillText("LYRIC GIFTS",W-44,84);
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
  renderer.outputEncoding=THREE.sRGBEncoding;
  mount.appendChild(renderer.domElement);
  renderer.domElement.className="mug3d-canvas";
  renderer.domElement.setAttribute("aria-label","3D preview of your custom mug. Drag to rotate.");

  scene=new THREE.Scene();
  camera=new THREE.PerspectiveCamera(38,1,0.1,100);
  scene.add(new THREE.AmbientLight(0xfff4e0,0.75));
  var key=new THREE.DirectionalLight(0xffffff,1.15);
  key.position.set(4,6,5);key.castShadow=true;
  key.shadow.mapSize.set(1024,1024);scene.add(key);
  var fill=new THREE.DirectionalLight(0xffd9a0,0.4);fill.position.set(-5,2,-3);scene.add(fill);
  var rim=new THREE.PointLight(0xffb703,0.55,20);rim.position.set(0,3,-5);scene.add(rim);

  group=new THREE.Group();scene.add(group);

  canvas=document.createElement("canvas");canvas.width=W;canvas.height=H;
  ctx=canvas.getContext("2d");
  texture=new THREE.CanvasTexture(canvas);
  texture.encoding=THREE.sRGBEncoding;texture.anisotropy=8;

  /* mug body: lathe profile (slight taper + rounded base) */
  var pts=[];
  pts.push(new THREE.Vector2(0.0,-1.55));
  pts.push(new THREE.Vector2(0.92,-1.55));
  pts.push(new THREE.Vector2(1.08,-1.42));
  pts.push(new THREE.Vector2(1.14,-1.1));
  pts.push(new THREE.Vector2(1.16,0.9));
  pts.push(new THREE.Vector2(1.18,1.42));
  pts.push(new THREE.Vector2(1.14,1.55));
  bodyMat=new THREE.MeshStandardMaterial({map:texture,roughness:0.32,metalness:0.05});
  var body=new THREE.Mesh(new THREE.LatheGeometry(pts,72),bodyMat);
  body.castShadow=true;group.add(body);

  /* rim + coffee surface + inner wall */
  var ceramic=new THREE.MeshStandardMaterial({color:0xf7f3ec,roughness:0.35});
  var rimT=new THREE.Mesh(new THREE.TorusGeometry(1.13,0.055,20,72),ceramic);
  rimT.rotation.x=Math.PI/2;rimT.position.y=1.55;group.add(rimT);
  var coffee=new THREE.Mesh(new THREE.CircleGeometry(1.08,48),
    new THREE.MeshStandardMaterial({color:0x3b2413,roughness:0.18}));
  coffee.rotation.x=-Math.PI/2;coffee.position.y=1.47;group.add(coffee);

  /* handle: torus arc on +X side */
  var handle=new THREE.Mesh(new THREE.TorusGeometry(0.62,0.13,20,48,Math.PI*1.15),
    new THREE.MeshStandardMaterial({color:0xf7f3ec,roughness:0.35}));
  handle.position.set(1.28,0.05,0);handle.rotation.z=-Math.PI*0.57;
  handle.castShadow=true;group.add(handle);

  /* soft ground shadow */
  var ground=new THREE.Mesh(new THREE.PlaneGeometry(14,14),
    new THREE.ShadowMaterial({opacity:0.34}));
  ground.rotation.x=-Math.PI/2;ground.position.y=-1.78;ground.receiveShadow=true;
  scene.add(ground);

  /* drag rotate (360) + wheel/pinch zoom */
  var el=renderer.domElement,drag=false,lx=0,ly=0,pinch=0;
  el.style.touchAction="none";el.style.cursor="grab";
  el.addEventListener("pointerdown",function(e){drag=true;lx=e.clientX;ly=e.clientY;auto=false;el.setPointerCapture(e.pointerId);syncAutoBtn();});
  el.addEventListener("pointermove",function(e){
    if(e.pointerType==="touch"&&e.isPrimary===false)return;
    if(!drag)return;
    rotY+=(e.clientX-lx)*0.012;rotX+=(e.clientY-ly)*0.006;
    rotX=Math.max(-0.55,Math.min(0.65,rotX));lx=e.clientX;ly=e.clientY;
  });
  ["pointerup","pointercancel"].forEach(function(ev){el.addEventListener(ev,function(){drag=false;});});
  el.addEventListener("wheel",function(e){e.preventDefault();
    zoom=Math.max(4.6,Math.min(10.5,zoom+e.deltaY*0.008));},{passive:false});
  el.addEventListener("touchmove",function(e){
    if(e.touches.length===2){e.preventDefault();
      var d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,
                       e.touches[0].clientY-e.touches[1].clientY);
      if(pinch)zoom=Math.max(4.6,Math.min(10.5,zoom-(d-pinch)*0.02));
      pinch=d;}
  },{passive:false});
  el.addEventListener("touchend",function(){pinch=0;});

  function resize(){
    var w=mount.clientWidth||340,h=Math.max(340,Math.min(470,w*1.05));
    renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();
  }
  window.addEventListener("resize",resize);resize();

  (function loop(){
    raf=requestAnimationFrame(loop);
    if(auto)rotY+=0.008;
    group.rotation.y=rotY;group.rotation.x=rotX;
    camera.position.set(0,0.55,zoom);camera.lookAt(0,0,0);
    /* magic reveal: black -> full design */
    var v=magic?(0.06+0.94*reveal):1;
    bodyMat.color.setRGB(v,v,v);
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
    paintTexture(ctx,template,photoImg,nameText,wishText);
    texture.needsUpdate=true;
    return true;
  },
  setReveal:function(v){reveal=Math.max(0,Math.min(1,v));},
  getReveal:function(){return reveal;},
  setAuto:function(v){auto=!!v;syncAutoBtn();},
  isAuto:function(){return auto;},
  _paintTexture:paintTexture /* for tests */
};
})();
