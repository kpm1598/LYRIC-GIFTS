/* Lyric Gifts — rich design scenes.
   One SVG engine (1200x600 mug-wrap) used for: template card previews,
   keychain/mousepad mockups, flat fallback, AND the real 3D mug texture
   (preview3d.js rasterises this SVG onto the wrap canvas), so the design
   a customer sees on the card is exactly what wraps the 3D mug.
   Photo slots show a scenic sample print; customer photo replaces it.
   Previous-work scenes recreate Kasim's Canva layouts (no customer data). */
(function(){
"use strict";
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
var uid=0;
function heart(x,y,s,fill,op){return '<path transform="translate('+x+' '+y+') scale('+s+')" opacity="'+(op||1)+'" fill="'+fill+'" d="M0 14 C-22 -2 -16 -24 0 -12 C16 -24 22 -2 0 14Z"/>';}
function star(x,y,s,fill,op){return '<path transform="translate('+x+' '+y+') scale('+s+')" opacity="'+(op||1)+'" fill="'+fill+'" d="M0 -16 L4.5 -5 L16 -4.5 L7 3 L10 15 L0 8 L-10 15 L-7 3 L-16 -4.5 L-4.5 -5Z"/>';}
function flower(x,y,r,petal,center){
  var s="";
  for(var i=0;i<6;i++){var a=i*Math.PI/3;
    s+='<ellipse cx="'+(x+Math.cos(a)*r*.72).toFixed(1)+'" cy="'+(y+Math.sin(a)*r*.72).toFixed(1)+'" rx="'+(r*.62).toFixed(1)+'" ry="'+(r*.4).toFixed(1)+'" fill="'+petal+'" transform="rotate('+(i*60)+' '+(x+Math.cos(a)*r*.72).toFixed(1)+' '+(y+Math.sin(a)*r*.72).toFixed(1)+')"/>';}
  return s+'<circle cx="'+x+'" cy="'+y+'" r="'+(r*.42).toFixed(1)+'" fill="'+center+'"/>';
}
function sunflower(x,y,r){
  var s="";
  for(var i=0;i<12;i++){var a=i*Math.PI/6;
    s+='<ellipse cx="'+(x+Math.cos(a)*r*.95).toFixed(1)+'" cy="'+(y+Math.sin(a)*r*.95).toFixed(1)+'" rx="'+(r*.62).toFixed(1)+'" ry="'+(r*.3).toFixed(1)+'" fill="#f6b81c" transform="rotate('+(i*30)+' '+(x+Math.cos(a)*r*.95).toFixed(1)+' '+(y+Math.sin(a)*r*.95).toFixed(1)+')"/>';}
  s+='<circle cx="'+x+'" cy="'+y+'" r="'+(r*.72).toFixed(1)+'" fill="#6b4423"/>';
  for(var j=0;j<9;j++)s+='<circle cx="'+(x+((j*37)%41)-20)+'" cy="'+(y+((j*53)%41)-20)+'" r="3.2" fill="#4a2c14"/>';
  return s;
}
function leaf(x,y,s,fill,rot){return '<path transform="translate('+x+' '+y+') rotate('+(rot||0)+') scale('+s+')" fill="'+fill+'" d="M0 0 C22 -26 48 -30 66 -26 C60 -2 38 16 0 0Z"/><path transform="translate('+x+' '+y+') rotate('+(rot||0)+') scale('+s+')" stroke="rgba(0,0,0,.18)" stroke-width="3" fill="none" d="M2 -2 C24 -12 44 -20 62 -24"/>';}
function balloon(x,y,s,col){
  return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 52 C-8 82 8 96 0 128" stroke="rgba(90,60,60,.55)" stroke-width="3" fill="none"/>'
  +'<ellipse cx="0" cy="0" rx="42" ry="52" fill="'+col+'"/><ellipse cx="-14" cy="-18" rx="12" ry="20" fill="rgba(255,255,255,.45)"/>'
  +'<path d="M-7 50 L7 50 L0 62Z" fill="'+col+'"/></g>';
}
function confetti(seed,cols,n){
  var s="",v=seed||7;
  function rnd(){v=(v*9301+49297)%233280;return v/233280;}
  for(var i=0;i<(n||70);i++){var x=rnd()*1200,y=rnd()*600,c=cols[i%cols.length];
    if(i%4===0)s+='<circle cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="'+(4+rnd()*5).toFixed(1)+'" fill="'+c+'" opacity=".85"/>';
    else if(i%4===1)s+='<rect x="'+x.toFixed(0)+'" y="'+y.toFixed(0)+'" width="16" height="6" rx="3" fill="'+c+'" opacity=".85" transform="rotate('+(rnd()*180).toFixed(0)+' '+x.toFixed(0)+' '+y.toFixed(0)+')"/>';
    else if(i%4===2)s+=heart(x,y,.55,c,.8);
    else s+=star(x,y,.6,c,.85);}
  return s;
}
function wreath(cx,cy,r,petal,center,leafCol){
  var s="";
  for(var i=0;i<16;i++){var a=i*Math.PI/8,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;
    s+=leaf(x,y,.62,leafCol,(a*180/Math.PI)+38);}
  for(var j=0;j<12;j++){var b=j*Math.PI/6+.26;
    s+=flower(cx+Math.cos(b)*r,cy+Math.sin(b)*r,30,petal,center);}
  return s;
}
function tape(x,y,rot){return '<rect x="'+(x-52)+'" y="'+(y-14)+'" width="104" height="28" rx="3" fill="rgba(246,220,160,.82)" transform="rotate('+rot+' '+x+' '+y+')"/>';}
/* scenic sample "printed photo" so slots never look blank/plain */
function samplePhoto(x,y,w,h,clipId,photo){
  if(photo)return '<clipPath id="'+clipId+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/></clipPath>'
    +'<image href="'+photo+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMid slice" clip-path="url(#'+clipId+')"/>';
  var g=clipId+"g";
  return '<defs><linearGradient id="'+g+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a0"/><stop offset=".55" stop-color="#ff9e7d"/><stop offset="1" stop-color="#c2557a"/></linearGradient>'
  +'<clipPath id="'+clipId+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/></clipPath></defs>'
  +'<g clip-path="url(#'+clipId+')"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="url(#'+g+')"/>'
  +'<circle cx="'+(x+w*.72)+'" cy="'+(y+h*.3)+'" r="'+(h*.16)+'" fill="#fff3c4"/>'
  +'<path d="M'+x+' '+(y+h)+' L'+(x+w*.34)+' '+(y+h*.42)+' L'+(x+w*.58)+' '+(y+h*.72)+' L'+(x+w*.78)+' '+(y+h*.5)+' L'+(x+w)+' '+(y+h)+'Z" fill="#5b3a5e"/>'
  +'<path d="M'+x+' '+(y+h)+' L'+(x+w*.2)+' '+(y+h*.66)+' L'+(x+w*.48)+' '+(y+h)+'Z" fill="#3c2745"/>'
  +'<circle cx="'+(x+w*.3)+'" cy="'+(y+h*.34)+'" r="'+(h*.085)+'" fill="#2c1c33"/><path d="M'+(x+w*.3)+' '+(y+h*.44)+' q'+(w*.02)+' '+(h*.2)+' '+(w*.1)+' '+(h*.3)+' l-'+(w*.2)+' 0 q'+(w*.08)+' -'+(h*.1)+' '+(w*.1)+' -'+(h*.3)+'Z" fill="#2c1c33"/>'
  +'<text x="'+(x+w/2)+'" y="'+(y+h-14)+'" text-anchor="middle" font-family="system-ui,sans-serif" font-size="21" font-weight="800" letter-spacing="3" fill="rgba(255,255,255,.92)">YOUR PHOTO</text></g>';
}
function polaroid(x,y,w,h,rot,photo,id,label){
  var ih=h-64;
  return '<g transform="rotate('+rot+' '+(x+w/2)+' '+(y+h/2)+')"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8" fill="#ffffff" stroke="rgba(0,0,0,.12)"/>'
  +samplePhoto(x+16,y+16,w-32,ih,id,photo)
  +'<text x="'+(x+w/2)+'" y="'+(y+h-20)+'" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="27" fill="#6b5540">'+esc(label||"sweet memory")+'</text></g>';
}
function blobPhoto(x,y,w,h,photo,id){
  var d="M"+(x+w*.5)+" "+y+" C"+(x+w*.92)+" "+(y+h*.02)+" "+(x+w)+" "+(y+h*.42)+" "+(x+w*.9)+" "+(y+h*.72)
    +" C"+(x+w*.8)+" "+(y+h)+" "+(x+w*.3)+" "+(y+h)+" "+(x+w*.14)+" "+(y+h*.84)
    +" C"+x+" "+(y+h*.68)+" "+(x+w*.04)+" "+(y+h*.2)+" "+(x+w*.5)+" "+y+"Z";
  if(photo)return '<clipPath id="'+id+'"><path d="'+d+'"/></clipPath><image href="'+photo+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMid slice" clip-path="url(#'+id+')"/><path d="'+d+'" fill="none" stroke="#ffffff" stroke-width="10"/>';
  return '<clipPath id="'+id+'"><path d="'+d+'"/></clipPath><g clip-path="url(#'+id+')">'+samplePhoto(x,y,w,h,id+"s",null)+'</g><path d="'+d+'" fill="none" stroke="#ffffff" stroke-width="10"/>';
}
function txt(x,y,str,size,fill,opts){
  opts=opts||{};
  return '<text x="'+x+'" y="'+y+'" text-anchor="'+(opts.anchor||"middle")+'" font-family="'+(opts.font||"Georgia,serif")+'" font-size="'+size+'" font-weight="'+(opts.weight||700)+'" '+(opts.style?'font-style="'+opts.style+'" ':"")+'letter-spacing="'+(opts.spacing||0)+'" fill="'+fill+'">'+esc(str)+'</text>';
}
function cake(x,y,s){
  return '<g transform="translate('+x+' '+y+') scale('+s+')">'
  +'<ellipse cx="0" cy="118" rx="150" ry="20" fill="rgba(0,0,0,.14)"/>'
  +'<rect x="-128" y="34" width="256" height="84" rx="14" fill="#ff8fa3"/><path d="M-128 48 q32 34 64 0 q32 34 64 0 q32 34 64 0 q32 34 64 0 l0 -14 l-256 0Z" fill="#fff1f2"/>'
  +'<rect x="-94" y="-34" width="188" height="72" rx="12" fill="#ffd166"/><path d="M-94 -22 q24 28 47 0 q24 28 47 0 q24 28 47 0 q24 28 47 0 l0 -12 l-188 0Z" fill="#fff7e0"/>'
  +[-58,0,58].map(function(cx){return '<rect x="'+(cx-6)+'" y="-92" width="12" height="58" rx="5" fill="#4cc9f0"/><ellipse cx="'+cx+'" cy="-106" rx="10" ry="17" fill="#ffb703"/><ellipse cx="'+cx+'" cy="-102" rx="4.5" ry="9" fill="#fff3c4"/>';}).join("")
  +heart(-84,80,1,"#ffffff",.9)+heart(0,84,1.15,"#ffffff",.95)+heart(84,80,1,"#ffffff",.9)+'</g>';
}
function rings(x,y,s){
  return '<g transform="translate('+x+' '+y+') scale('+s+')" fill="none">'
  +'<circle cx="-52" cy="26" r="74" stroke="#e9b949" stroke-width="17"/><circle cx="56" cy="26" r="74" stroke="#f4cf6b" stroke-width="17"/>'
  +'<path d="M-52 -78 L-86 -122 L-52 -148 L-18 -122Z" fill="#bde8ff" stroke="#ffffff" stroke-width="5"/>'
  +'<path d="M-86 -122 L-18 -122 M-52 -148 L-52 -78" stroke="#ffffff" stroke-width="4"/></g>';
}
function trophy(x,y,s,col){
  return '<g transform="translate('+x+' '+y+') scale('+s+')">'
  +'<path d="M-78 -96 h156 v34 c0 62 -34 102 -78 102 c-44 0 -78 -40 -78 -102Z" fill="'+col+'"/>'
  +'<path d="M-78 -78 c-52 -8 -62 58 -8 76 M78 -78 c52 -8 62 58 8 76" fill="none" stroke="'+col+'" stroke-width="17"/>'
  +star(0,-34,2.1,"#ffffff",.95)
  +'<rect x="-17" y="40" width="34" height="42" fill="'+col+'"/><rect x="-62" y="82" width="124" height="24" rx="8" fill="#8a5a12"/></g>';
}
function appleBook(x,y,s){
  return '<g transform="translate('+x+' '+y+') scale('+s+')">'
  +'<path d="M-118 66 C-70 38 -28 38 0 62 C28 38 70 38 118 66 L118 128 C70 102 28 102 0 126 C-28 102 -70 102 -118 128Z" fill="#ffffff" stroke="#9db8a4" stroke-width="6"/>'
  +'<path d="M0 62 L0 126" stroke="#9db8a4" stroke-width="5"/>'
  +'<path d="M-58 74 q30 -14 48 -2 M10 72 q30 -12 48 2" stroke="#c9d6cc" stroke-width="6" fill="none"/>'
  +'<path d="M0 -8 C-8 -42 -58 -52 -78 -16 C-98 20 -58 74 -24 66 C-8 62 8 62 24 66 C58 74 98 20 78 -16 C58 -52 8 -42 0 -8Z" fill="#e63946"/>'
  +'<path d="M0 -30 C2 -58 14 -76 34 -88" stroke="#6b4423" stroke-width="9" fill="none" stroke-linecap="round"/>'
  +leaf(30,-92,.9,"#57a773",-24)+'<ellipse cx="-34" cy="2" rx="14" ry="26" fill="rgba(255,255,255,.4)" transform="rotate(-18 -34 2)"/></g>';
}
function paw(x,y,s,col,rot){
  return '<g transform="translate('+x+' '+y+') rotate('+(rot||0)+') scale('+s+')" fill="'+col+'">'
  +'<ellipse cx="0" cy="26" rx="42" ry="34"/><ellipse cx="-52" cy="-12" rx="17" ry="24"/><ellipse cx="-18" cy="-30" rx="18" ry="26"/>'
  +'<ellipse cx="18" cy="-30" rx="18" ry="26"/><ellipse cx="52" cy="-12" rx="17" ry="24"/></g>';
}
function catFace(x,y,s,col){
  return '<g transform="translate('+x+' '+y+') scale('+s+')">'
  +'<path d="M-72 -34 L-88 -104 L-24 -70 M72 -34 L88 -104 L24 -70" fill="'+col+'"/>'
  +'<path d="M-70 -52 L-78 -88 L-42 -66 M70 -52 L78 -88 L42 -66" fill="#ffd6e0"/>'
  +'<circle cx="0" cy="0" r="86" fill="'+col+'"/>'
  +'<circle cx="-32" cy="-10" r="9" fill="#333"/><circle cx="32" cy="-10" r="9" fill="#333"/>'
  +'<path d="M-8 16 h16 l-8 12Z" fill="#ff8fa3"/><path d="M0 28 q-4 16 -24 12 M0 28 q4 16 24 12" stroke="#333" stroke-width="5" fill="none" stroke-linecap="round"/>'
  +'<path d="M-96 8 h42 M-92 30 l40 -8 M96 8 h-42 M92 30 l-40 -8" stroke="rgba(0,0,0,.35)" stroke-width="4" stroke-linecap="round"/></g>';
}
function crown(x,y,s){
  return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-96 52 L-112 -52 L-40 6 L0 -76 L40 6 L112 -52 L96 52Z" fill="#f4b41a"/>'
  +'<rect x="-96" y="52" width="192" height="26" rx="10" fill="#e09a00"/>'
  +'<circle cx="-112" cy="-62" r="15" fill="#ffd166"/><circle cx="0" cy="-88" r="17" fill="#ffd166"/><circle cx="112" cy="-62" r="15" fill="#ffd166"/>'
  +heart(0,22,1.25,"#e63946")+circleDot(-58,28)+circleDot(58,28)+'</g>';
  function circleDot(cx,cy){return '<circle cx="'+cx+'" cy="'+cy+'" r="11" fill="#4cc9f0"/>';}
}
function burst(x,y,r,col){
  var pts="";
  for(var i=0;i<24;i++){var a=i*Math.PI/12,rr=i%2?r*.72:r;
    pts+=(x+Math.cos(a)*rr).toFixed(0)+","+(y+Math.sin(a)*rr).toFixed(0)+" ";}
  return '<polygon points="'+pts+'" fill="'+col+'"/>';
}

/* ---------- scene composer: 1200x600 wrap ---------- */
function scene(t,opts){
  opts=opts||{};
  var photo=opts.photo||null, name=(opts.name||"").trim(), wish=(opts.wish||"").trim();
  var id="d"+(++uid)+"_";
  var head=t.headline||t.name;
  if(name)head=head.replace(/Your Name/g,name);
  var displayName=name||"Your Name";
  var ink=t.ink||"#ffffff", acc=t.accent||"#ffb703";
  var s='<rect width="1200" height="600" fill="'+t.bg+'"/>';
  var art=t.art||t.layout;
  function headlineBlock(x,y,size,fill,align){
    var out=txt(x,y,head,size,fill,{anchor:align||"middle",font:t.script?"'Segoe Script','Brush Script MT',cursive":"Georgia,serif",style:t.script?"italic":"normal"});
    var yy=y+size*.95;
    if(name&&head.indexOf(name)<0){out+=txt(x,yy,name,size*.72,fill,{anchor:align||"middle"});yy+=size*.62;}
    if(wish)out+=txt(x,yy+6,wish,34,fill,{anchor:align||"middle",style:"italic",weight:600});
    return out;
  }
  switch(art){
    case "sunflower-polaroid":
      s+=sunflower(70,66,54)+sunflower(1136,540,60)+sunflower(1150,70,38)+sunflower(56,548,40)
        +leaf(120,120,1,"#7a9b4e",30)+leaf(1030,470,1,"#7a9b4e",200)
        +polaroid(96,92,330,420,-5,photo,id+"a","best day ever")+tape(210,86,-14)
        +polaroid(774,92,330,420,5,photo,id+"b","with you")+tape(1000,86,12)
        +txt(600,196,"Happy Birthday",66,"#8a5a12",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +txt(600,286,displayName,84,"#b7791f",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +heart(600,356,1.5,"#e5989b")+(wish?txt(600,430,wish,36,"#7a5a36",{style:"italic",weight:600}):txt(600,430,"wishing you sunshine always",34,"#7a5a36",{style:"italic",weight:600}));
      break;
    case "friendship-quote":
      s+=sunflower(66,70,50)+sunflower(1140,536,56)+leaf(112,130,.9,"#7a9b4e",36)+leaf(1024,462,.9,"#7a9b4e",196)
        +polaroid(84,104,310,396,-6,photo,id+"a","us, always")+tape(196,98,-16)
        +polaroid(806,104,310,396,6,photo,id+"b","partners in crime")+tape(1018,98,14)
        +txt(600,178,"Best Friends",62,"#8a5a12",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +txt(600,262,"“Good friends are like",40,"#6b5540",{style:"italic",weight:600})
        +txt(600,316,"stars — always there.”",40,"#6b5540",{style:"italic",weight:600})
        +txt(600,404,displayName,52,"#b7791f")+heart(600,462,1.3,"#e5989b")
        +(wish?txt(600,522,wish,33,"#7a5a36",{style:"italic",weight:600}):"");
      break;
    case "minimal-script":
      s+='<circle cx="150" cy="96" r="120" fill="#f6e7d8"/><circle cx="1080" cy="520" r="140" fill="#e8efe9"/>'
        +blobPhoto(70,150,300,330,photo,id+"a")+blobPhoto(838,128,300,330,photo,id+"b")
        +txt(600,150,"H A P P Y   B I R T H D A Y",34,"#8a8a8a",{font:"system-ui,sans-serif",weight:700})
        +txt(600,316,displayName,110,"#222222",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +'<rect x="500" y="352" width="200" height="4" fill="#d8b36a"/>'
        +(wish?txt(600,424,wish,38,"#666",{style:"italic",weight:600}):txt(600,424,"have the sweetest day",36,"#888",{style:"italic",weight:600}))
        +flower(600,496,26,"#f4c6d4","#e9b949");
      break;
    case "confetti-polaroid":
      s+=confetti(21,["#ff8fa3","#ffd166","#ff5d8f","#8ecae6"],80)
        +polaroid(100,96,324,414,-6,photo,id+"a","party time")+tape(214,90,-18)
        +polaroid(776,96,324,414,6,photo,id+"b","make a wish")+tape(992,90,16)
        +txt(600,208,"Happy Birthday",70,"#d62828",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +txt(600,300,displayName,82,"#d62828",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +balloon(600,392,.62,"#ff8fa3")+balloon(512,404,.5,"#ffd166")+balloon(688,404,.5,"#8ecae6")
        +(wish?txt(600,548,wish,34,"#8a4a3a",{style:"italic",weight:600}):"");
      break;
    case "floral-wreath":
      s+=wreath(600,292,196,"#f7c8d8","#e9b949","#8fae8b")+flower(150,100,34,"#f9d7e2","#e9b949")+flower(1060,510,38,"#f9d7e2","#e9b949")
        +txt(600,268,displayName,86,"#9d4e6b",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +txt(600,336,"with love, always",38,"#b7798a",{style:"italic",weight:600})
        +heart(600,392,1.2,"#e5989b")
        +(wish?txt(600,548,wish,34,"#9d4e6b",{style:"italic",weight:600}):"");
      break;
    case "balloon-script":
      s+=balloon(1010,128,1,"#ffb3c6")+balloon(1108,96,.78,"#ffd6a5")+balloon(926,84,.66,"#bde0fe")
        +heart(1052,318,1.2,"#ff8fa3")+heart(958,372,.9,"#ffb3c6")+confetti(9,["#ffb3c6","#ffd6a5","#bde0fe"],26)
        +'<rect x="86" y="76" width="430" height="448" rx="26" fill="#ffffff" stroke="rgba(0,0,0,.1)"/>'
        +samplePhoto(104,94,394,412,id+"a",photo)
        +txt(838,246,"Happiest",76,"#c2557a",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +txt(838,332,"Birthday",76,"#c2557a",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +txt(838,428,displayName,58,"#8a5a6b")
        +(wish?txt(838,492,wish,34,"#a07a88",{style:"italic",weight:600}):txt(838,492,"wishing you joy today",33,"#a07a88",{style:"italic",weight:600}));
      break;
    case "sweetest":
      s+=confetti(33,["#ffffff","#f4a9bc","#ffd166"],44)
        +blobPhoto(770,92,340,420,photo,id+"a")
        +'<g transform="translate(1010 78) rotate(18)"><path d="M0 0 L44 -104 L88 0Z" fill="#ff8fa3"/><path d="M14 -34 L74 -34 M26 -66 L62 -66" stroke="#ffffff" stroke-width="9"/><circle cx="44" cy="-110" r="15" fill="#ffd166"/></g>'
        +'<g transform="translate(108 452)"><rect width="118" height="92" rx="8" fill="#c2557a"/><rect x="48" width="22" height="92" fill="#ffd166"/><rect y="-20" width="118" height="26" rx="8" fill="#9d4e6b"/><circle cx="59" cy="-30" r="17" fill="none" stroke="#ffd166" stroke-width="8"/></g>'
        +txt(392,196,"Sweetest",88,"#9d4e6b",{anchor:"middle"})
        +txt(392,292,"Birthday",88,"#9d4e6b")
        +txt(392,382,displayName,62,"#c2557a",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +(wish?txt(392,452,wish,35,"#a86b80",{style:"italic",weight:600}):txt(392,452,"cake, love & you",35,"#a86b80",{style:"italic",weight:600}));
      break;
    case "brown-collage":
      s+=heart(96,74,1.2,"#ff8fa3")+heart(1106,74,1.2,"#ff8fa3")+heart(600,548,1.1,"#ffd166")
        +txt(600,104,"Best Brother Ever",68,"#ffffff",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +[0,1,2].map(function(i){
            return '<g transform="rotate('+[-3,0,3][i]+' '+(232+i*368)+' 330)"><rect x="'+(76+i*368)+'" y="150" width="312" height="340" rx="16" fill="#ffffff"/>'
              +samplePhoto(90+i*368,164,284,312,id+"p"+i,photo)+'</g>';}).join("")
        +txt(600,562,displayName,46,"#ffd9a0")+(wish?txt(600,44,wish,0,"#fff"):"");
      break;
    case "photo-grid":
      s+=confetti(51,["#f4a9bc","#ffd166"],30)
        +[0,1,2,3,4,5].map(function(i){
            var x=70+(i%3)*268,y=64+Math.floor(i/3)*252;
            return '<rect x="'+x+'" y="'+y+'" width="248" height="232" rx="24" fill="#ffffff"/>'
              +'<clipPath id="'+id+"g"+i+'"><rect x="'+(x+10)+'" y="'+(y+10)+'" width="228" height="212" rx="18"/></clipPath>'
              +'<g clip-path="url(#'+id+"g"+i+')">'+samplePhoto(x+10,y+10,228,212,id+"s"+i,photo)+'</g>';}).join("")
        +'<g transform="rotate(-3 1010 300)"><rect x="872" y="196" width="290" height="208" rx="20" fill="#c2557a"/>'
        +txt(1017,272,"Happy",56,"#ffffff",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +txt(1017,340,"Birthday",56,"#ffffff",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +txt(1017,392,"My Love",40,"#ffd9e2",{style:"italic"})+'</g>'
        +(name?txt(1017,492,name,42,"#9d4e6b"):"")+(wish?txt(1017,540,wish,30,"#a86b80",{style:"italic",weight:600}):"");
      break;
    case "botanical":
      s+='<rect width="1200" height="600" fill="#f2f5ec"/>'
        +[40,150,1050,1140].map(function(x,i){return leaf(x,i%2?520:60,1.15,"#8fae8b",i%2?150:20)+leaf(x,i%2?430:150,.9,"#b7c9a8",i%2?190:-30);}).join("")
        +polaroid(96,120,286,372,-5,photo,id+"a","green days")
        +polaroid(820,120,286,372,5,photo,id+"b","grow together")
        +txt(600,176,"Friends Forever",58,"#43573f",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +txt(600,262,"“Side by side or miles",38,"#5a6e57",{style:"italic",weight:600})
        +txt(600,314,"apart, friends at heart.”",38,"#5a6e57",{style:"italic",weight:600})
        +txt(600,412,displayName,52,"#43573f")+leaf(560,452,.7,"#8fae8b",-10)+leaf(620,452,.7,"#8fae8b",160)
        +(wish?txt(600,540,wish,33,"#5a6e57",{style:"italic",weight:600}):"");
      break;
    case "initial-wreath":
      s+=wreath(386,300,188,"#bfe3cf","#f4c95d","#6aa98a")
        +txt(386,392,(displayName.charAt(0)||"Y").toUpperCase(),190,"#2a6b5e")
        +blobPhoto(760,104,350,400,photo,id+"a")
        +txt(600,556,displayName,46,"#2a6b5e",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +(wish?txt(936,552,wish,30,"#4a7d6e",{style:"italic",weight:600}):"");
      break;
    case "family-script":
      s+='<rect width="1200" height="600" fill="#f1ead9"/>'
        +[0,1,2,3,4,5,6,7].map(function(i){return '<rect x="0" y="'+(36+i*72)+'" width="1200" height="2" fill="rgba(90,70,40,.14)"/>';}).join("")
        +txt(120,74,"THE FAMILY TIMES",30,"#8a7a5a",{anchor:"start",font:"system-ui,sans-serif",weight:800,spacing:4})
        +txt(1080,74,"EST. WITH LOVE",24,"#8a7a5a",{anchor:"end",font:"system-ui,sans-serif",weight:700,spacing:3})
        +polaroid(84,120,320,400,-4,photo,id+"a","our people")+polaroid(796,120,320,400,4,photo,id+"b","home is us")
        +txt(600,252,"Best",84,"#333333",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +txt(600,348,"Family Ever",84,"#333333",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +heart(600,424,1.4,"#c2557a")
        +(name?txt(600,500,name,44,"#5a4a36"):"")+(wish?txt(600,552,wish,32,"#7a6a52",{style:"italic",weight:600}):"");
      break;
    case "cute-family":
      s+='<circle cx="120" cy="90" r="86" fill="#e2f2e4"/><circle cx="1090" cy="520" r="104" fill="#e2f2e4"/>'
        +blobPhoto(96,116,330,380,photo,id+"a")+blobPhoto(774,116,330,380,photo,id+"b")
        +catFace(600,168,.72,"#f6c177")+catFace(492,470,.5,"#ffffff")+catFace(712,470,.5,"#a8c3a0")
        +txt(600,352,"Our Cute",64,"#3a7d44",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +txt(600,430,"Family",64,"#3a7d44",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +(name?txt(600,560,name,40,"#4a6b4e"):"")+(wish?txt(600,44,wish,0,"#fff"):"");
      break;
    /* ---------- photoless wish designs ---------- */
    case "wish-birthday":
      s+=confetti(77,["#ffb703","#ff8fa3","#4cc9f0","#80ed99"],86)
        +balloon(104,196,1,"#ff8fa3")+balloon(1096,196,1,"#4cc9f0")+balloon(216,150,.66,"#ffd166")+balloon(984,150,.66,"#b388ff")
        +cake(600,330,1.06)
        +txt(600,128,"Happy Birthday!",92,"#ffffff")
        +(name?txt(600,556,name,54,"#ffd166"):"")+(wish?txt(600,196,wish,36,"#ffe9b8",{style:"italic",weight:600}):"");
      break;
    case "wish-anniversary":
      s+='<circle cx="600" cy="236" r="196" fill="rgba(255,143,163,.12)"/>'
        +wreath(600,236,190,"#f7c8d8","#e9b949","#8fae8b")
        +rings(600,222,.86)
        +txt(600,492,"Happy Anniversary",70,"#ffffff")
        +(name?txt(600,550,name,44,"#ffb3c6",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"}):"")
        +(wish?txt(600,586,wish,28,"#ffd9e2",{style:"italic",weight:600}):"")
        +heart(210,120,1.2,"#ff8fa3")+heart(990,120,1.2,"#ff8fa3");
      break;
    case "wish-brother":
      s+=confetti(91,["#4cc9f0","#ffd166","#ffffff"],50)
        +crown(600,118,.8)+trophy(600,404,.92,"#f4b41a")
        +txt(600,292,"Best Brother Ever",78,"#ffffff")
        +(name?txt(600,556,name,50,"#a9e6ff"):"")+(wish?txt(600,66,wish,34,"#d6f2ff",{style:"italic",weight:600}):"");
      break;
    case "wish-sister":
      s+=flower(140,110,52,"#f7c8d8","#e9b949")+flower(1060,110,52,"#f7c8d8","#e9b949")
        +flower(120,500,44,"#ffd6e0","#e9b949")+flower(1080,500,44,"#ffd6e0","#e9b949")
        +heart(600,226,5.2,"#ff8fa3")+heart(600,226,3.9,"#ffb3c6")+heart(600,226,2.3,"#ffffff",.92)
        +txt(600,436,"Best Sister Ever",80,"#ffffff",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +(name?txt(600,518,name,52,"#ffd6e0"):"")+(wish?txt(600,568,wish,32,"#ffe3ec",{style:"italic",weight:600}):"");
      break;
    case "wish-teacher":
      s+=leaf(120,110,1.1,"#8fae8b",24)+leaf(1010,470,1.1,"#8fae8b",204)
        +flower(1080,104,36,"#f7c8d8","#e9b949")+flower(116,506,36,"#f7c8d8","#e9b949")
        +appleBook(600,252,1.12)
        +txt(600,470,"Best Teacher",82,"#ffffff")
        +(name?txt(600,540,name,48,"#cdeac0"):"")+(wish?txt(600,82,wish,34,"#e6f4dd",{style:"italic",weight:600}):txt(600,82,"thank you for guiding us",34,"#cdeac0",{style:"italic",weight:600}));
      break;
    case "wish-friend":
      s+=confetti(61,["#ffd166","#ff8fa3","#8ecae6"],56)
        +heart(448,232,4.6,"#ff8fa3")+heart(752,232,4.6,"#ffd166")
        +star(600,150,1.7,"#ffffff")+star(300,420,1.1,"#ffd166")+star(900,420,1.1,"#ff8fa3")
        +txt(600,438,"Best Friends Forever",76,"#ffffff",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +(name?txt(600,520,name,50,"#ffe9b8"):"")+(wish?txt(600,568,wish,32,"#fff3d6",{style:"italic",weight:600}):"");
      break;
    case "wish-anime":
      s+=burst(600,282,252,"rgba(179,136,255,.34)")+burst(600,282,196,"rgba(255,93,143,.30)")
        +confetti(101,["#ffffff","#ffd166","#4cc9f0"],40)
        +star(600,238,4.4,"#ffd166")+star(600,238,2.8,"#ff8fa3")+heart(600,240,1.3,"#ffffff")
        +txt(600,462,"Anime Vibes",88,"#ffffff")
        +(name?txt(600,536,name,50,"#d9c6ff"):"")+(wish?txt(600,84,wish,34,"#e9defc",{style:"italic",weight:600}):txt(600,84,"senpai approved",34,"#d9c6ff",{style:"italic",weight:600}));
      break;
    case "wish-pet":
      s+=paw(210,150,1.15,"rgba(255,183,3,.85)",-18)+paw(990,150,1.15,"rgba(255,143,163,.9)",18)
        +paw(300,470,.85,"rgba(255,255,255,.55)",14)+paw(900,470,.85,"rgba(255,255,255,.55)",-14)
        +catFace(600,246,1.18,"#f6c177")
        +txt(600,462,"Pet Lover",86,"#ffffff")
        +(name?txt(600,536,name,50,"#ffd9a0"):"")+(wish?txt(600,80,wish,34,"#ffe9c9",{style:"italic",weight:600}):txt(600,80,"paws & love",34,"#ffd9a0",{style:"italic",weight:600}));
      break;
    case "wish-congrats":
      s+=confetti(111,["#80ed99","#ffd166","#4cc9f0","#ff8fa3"],92)
        +trophy(600,246,1.18,"#f4b41a")
        +txt(600,472,"Congratulations!",84,"#ffffff")
        +(name?txt(600,544,name,50,"#b8f4c8"):"")+(wish?txt(600,76,wish,34,"#dcfbe4",{style:"italic",weight:600}):txt(600,76,"you did it!",36,"#b8f4c8",{style:"italic",weight:700}));
      break;
    case "wish-thankyou":
      s+=wreath(600,232,186,"#f9d7e2","#e9b949","#8fae8b")
        +heart(600,242,2.4,"#e5989b")
        +txt(600,502,"Thank You",78,"#ffffff",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +(name?txt(600,556,name,42,"#ffd9e2"):"")+(wish?txt(600,590,wish,27,"#ffe3ec",{style:"italic",weight:600}):"");
      break;
    /* ---------- generic photo layouts, upgraded ---------- */
    case "classic":
      s+=confetti(13,["rgba(255,183,3,.7)","rgba(255,143,163,.7)"],34)
        +'<rect x="330" y="52" width="540" height="392" rx="28" fill="#ffffff"/>'
        +samplePhoto(348,70,504,356,id+"a",photo)
        +headlineBlock(600,522,58,acc);
      break;
    case "collage":
      s+=[0,1,2].map(function(i){
          return '<g transform="rotate('+[-4,0,4][i]+' '+(232+i*368)+' 272)"><rect x="'+(72+i*368)+'" y="70" width="320" height="404" rx="18" fill="#ffffff"/>'
            +samplePhoto(88+i*368,86,288,372,id+"c"+i,photo)+'</g>';}).join("")
        +headlineBlock(600,540,50,acc);
      break;
    case "polaroid":
      s+='<rect width="1200" height="600" fill="#f4f1ea"/>'+confetti(17,["#e5989b","#d8b36a"],24)
        +polaroid(396,44,408,512,-3,photo,id+"a","instant memory")+tape(600,48,-8)
        +txt(196,300,"retro",54,"#8a7a5a",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +txt(1004,300,"vibes",54,"#8a7a5a",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +(name?txt(600,586,name,34,"#6b5540"):"");
      break;
    case "heart":
      s+=heart(180,130,1.4,"rgba(255,93,143,.65)")+heart(1020,470,1.4,"rgba(255,93,143,.65)")+heart(1020,120,1,"rgba(255,183,3,.8)")
        +'<clipPath id="'+id+'h"><path transform="translate(600 286) scale(11.5)" d="M0 14 C-22 -2 -16 -24 0 -12 C16 -24 22 -2 0 14Z"/></clipPath>'
        +(photo?'<image href="'+photo+'" x="330" y="60" width="540" height="452" preserveAspectRatio="xMidYMid slice" clip-path="url(#'+id+'h)"/>'
               :'<g clip-path="url(#'+id+'h)">'+samplePhoto(330,60,540,452,id+"s",null)+'</g>')
        +headlineBlock(600,548,50,acc);
      break;
    case "film":
      s+='<rect width="1200" height="600" fill="#141414"/>'
        +[0,1,2,3,4,5,6,7].map(function(i){return '<rect x="'+(36+i*146)+'" y="26" width="72" height="42" rx="8" fill="#f4f1ea"/><rect x="'+(36+i*146)+'" y="532" width="72" height="42" rx="8" fill="#f4f1ea"/>';}).join("")
        +[0,1,2].map(function(i){return samplePhoto(52+i*376,104,344,392,id+"f"+i,photo);}).join("")
        +txt(600,522,head,40,"#ffd166",{font:"system-ui,sans-serif",weight:900,spacing:2});
      break;
    case "minimal":
      s+='<circle cx="1040" cy="90" r="150" fill="rgba(167,196,188,.22)"/>'
        +blobPhoto(96,84,420,432,photo,id+"a")
        +txt(838,238,displayName,78,"#ffffff",{font:"'Segoe Script','Brush Script MT',cursive",style:"italic"})
        +'<rect x="738" y="276" width="200" height="4" fill="'+acc+'"/>'
        +(wish?txt(838,348,wish,36,"#cfe0da",{style:"italic",weight:600}):txt(838,348,"simple & yours",36,"#cfe0da",{style:"italic",weight:600}))
        +flower(838,442,28,"#f4c6d4","#e9b949");
      break;
    default:
      s+=confetti(3,[acc,"#ffffff"],40)+headlineBlock(600,300,76,acc);
  }
  /* brand mark, small, bottom corner of wrap */
  s+=txt(1172,578,"LYRIC GIFTS",19,"rgba(128,110,90,.85)",{anchor:"end",font:"Georgia,serif",weight:700,spacing:2});
  return s;
}
function svg(t,opts){
  opts=opts||{};
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600" width="1200" height="600" role="img" aria-label="'+esc(t.name)+' design preview">'
    +scene(t,opts)+'</svg>';
}
window.LG_ART={svg:svg,scene:scene};
})();
