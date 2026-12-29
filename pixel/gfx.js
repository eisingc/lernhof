/* Pixelart-Grundlagen und Figuren: alles wird im Code gezeichnet, ohne Bilddateien */
function rng(seed){ return function(){ seed|=0; seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function px(g,x,y,w,h,c){ g.fillStyle=c; g.fillRect(x,y,w,h); }
function shade(hex,f){ const n=parseInt(hex.slice(1),16); let r=n>>16,g=(n>>8)&255,b=n&255; const m=f<0?0:255,k=Math.abs(f);
  r=Math.round(r+(m-r)*k); g=Math.round(g+(m-g)*k); b=Math.round(b+(m-b)*k); return "#"+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1); }
function mkc(w,h){ const c=document.createElement("canvas"); c.width=w; c.height=h; return c; }
function blob(g,cx,cy,rx,ry,c,r){ for(let y=-ry;y<=ry;y++){ const w=Math.round(rx*Math.sqrt(Math.max(0,1-(y*y)/((ry+.3)*(ry+.3))))); const j=r?Math.floor(r()*2):0; px(g,cx-w-j,cy+y,2*w+1+j,1,c); } }
/* ---------- Figuren ---------- */
const SKIN=["#f6d5b8","#e8b98f","#cf9468","#a86d45","#7c4b30","#543223"];
const HAIRC=["#2b2023","#5a3826","#8f5a30","#d9a24c","#b5482f","#8a8794","#4a5fa8"];
const CLOTH=["#c8553d","#e0a030","#4f8f5b","#2f8a94","#4662b0","#8653a3","#d06a94","#5a5f74"];
const HAIRS=["kurz","lockig","lang","Zopf","zwei Dutts","Kopftuch","Stoppeln","Mütze"];
function outline(c,col){ const o=mkc(c.width,c.height),g=o.getContext("2d"),s=mkc(c.width,c.height),h=s.getContext("2d"); h.drawImage(c,0,0); h.globalCompositeOperation="source-in"; h.fillStyle=col; h.fillRect(0,0,c.width,c.height);
  [[1,0],[-1,0],[0,1],[0,-1]].forEach(d=>g.drawImage(s,d[0],d[1])); g.drawImage(c,0,0); return o; }
const SPR={};
/* o:{skin,hair,hc,cloth,brille,roll,gear} · dir 0 vorn, 1 hinten, 2 rechts, 3 links · Leinwand 20×25 */
function person(o,dir,step){
  const gear=o.gear|0, key=["p",o.skin,o.hair,o.hc,o.cloth,o.brille?1:0,o.roll?1:0,gear,o.lamp===false?0:1,o.extra||"",dir,step].join("|"); if(SPR[key]) return SPR[key];
  const c=mkc(20,25), g=c.getContext("2d"); g.save(); if(dir===3){ g.translate(20,0); g.scale(-1,1); }
  const d=dir===3?2:dir, sk=SKIN[o.skin], sd=shade(sk,-.18), hc=o.hair===5?CLOTH[(o.hc+3)%8]:HAIRC[o.hc%HAIRC.length], hd=shade(hc,-.25), cl=CLOTH[o.cloth], cd=shade(cl,-.22), b=step?1:0, pant="#3c3f66";
  const P=(x,y,w,h,col)=>px(g,x,y,w,h,col);
  if(o.roll){ P(3,16,2,6,"#4a4d63"); }
  /* Umhang (Stufe 2) */
  if(gear&2){ const uc="#e0a030"; if(d===1) P(5,12+0,10,9,uc); else if(d===0){ P(4,12,2,8,uc); P(14,12,2,8,uc);} else P(4,12,4,9,uc); }
  /* Beine */
  if(!o.roll){ const sh=(gear&16)?"#ffc24b":"#2b2440";
    if(d===2){ P(8+(step?-1:0),19,3,2,pant); P(10+(step?1:0),19,3,2,pant); P(8+(step?-2:0),21,4,2,sh); P(10+(step?2:0),21,4,2,sh); }
    else { P(7,19,2,step?1:2,pant); P(11,19,2,2,pant); P(6,step?20:21,3,2,sh); P(11,21,3,2,sh); } }
  else { P(6,18,9,3,pant); const sh=(gear&16)?"#ffc24b":"#2b2440"; if(d!==1) P(7,21,6,2,sh); }
  /* Körper */
  if(d===2){ P(7,12,6,7,cl); P(7,12,2,7,cd); P(9,13,3,4,cd); P(9+(step?1:0),16,3,2,sk); }
  else { P(6,12,8,7,cl); P(4,12+b,2,5,cd); P(14,12+b,2,5,cd); P(4,17+b,2,2,sk); P(14,17+b,2,2,sk); P(6,18,8,1,cd); if(gear&32){ P(6,17,8,1,"#58a39a"); P(8,17,1,1,"#ffc24b"); P(11,17,1,1,"#ffc24b"); } }
  /* Kopf */
  P(5,3,10,9,sk); P(4,5,12,5,sk); P(6,11,8,1,sd);
  const eye="#23203a";
  if(d===0){ P(7,7,1,2,eye); P(12,7,1,2,eye); P(5,9,2,1,shade(sk,-.1)); P(13,9,2,1,shade(sk,-.1)); P(9,10,2,1,shade(sk,-.35)); }
  if(d===2){ P(13,7,1,2,eye); P(15,8,1,1,sd); P(12,10,2,1,shade(sk,-.35)); }
  /* Haare */
  const H=o.hair;
  const top=()=>{ P(5,1,10,3,hc); P(4,2,12,3,hc); P(6,1,5,1,shade(hc,.18)); };
  const back=()=>{ P(4,2,12,8,hc); P(5,1,10,10,hc); P(6,9,8,1,hd); };
  if(H===0){ top(); if(d===1) back(); else if(d===2) { P(4,3,5,6,hc); P(12,4,3,1,hc);} else { P(4,4,1,3,hc); P(15,4,1,3,hc); P(6,4,3,1,hc); P(11,4,4,1,hc);} }
  if(H===1){ [[3,1,14,5],[2,3,3,6],[15,3,3,6],[5,0,10,2]].forEach(q=>P(q[0],q[1],q[2],q[3],hc)); if(d===1) P(2,2,16,9,hc); if(d===2) P(2,2,7,9,hc); [[4,2],[8,1],[12,2],[15,5],[3,6]].forEach(q=>P(q[0],q[1],2,1,shade(hc,.25))); }
  if(H===2){ top(); if(d===1){ back(); P(4,9,12,6,hc); } else if(d===2){ P(4,3,5,12,hc);} else { P(3,4,2,11,hc); P(15,4,2,11,hc); P(5,4,10,1,hc);} }
  if(H===3){ top(); if(d===1){ back(); P(8,9,4,7,hd); P(8,10,4,1,"#ffc24b"); } else if(d===2){ P(4,3,4,6,hc); P(2,6,3,8,hd); P(2,7,3,1,"#ffc24b"); } else { P(4,4,1,3,hc); P(15,4,2,9,hd); P(15,6,2,1,"#ffc24b"); P(5,4,10,1,hc);} }
  if(H===4){ top(); P(3,0,4,4,hd); P(13,0,4,4,hd); if(d===1) back(); else if(d===2) P(4,3,4,6,hc); else { P(4,4,1,3,hc); P(15,4,1,3,hc); P(5,4,10,1,hc);} }
  if(H===5){ P(4,1,12,4,hc); P(3,3,14,3,hc); P(6,1,6,1,shade(hc,.25)); if(d===1) P(3,2,14,12,hc); else if(d===2){ P(3,3,7,10,hc); P(6,11,9,3,hc);} else { P(3,4,2,9,hc); P(15,4,2,9,hc); P(5,11,10,3,hc); P(5,4,10,1,hd); P(8,13,5,1,hd);} }
  if(H===6){ P(5,2,10,2,hc); P(4,3,12,1,hc); if(d===1) P(4,2,12,7,hc); if(d===2) P(4,3,5,5,hc); }
  if(H===7){ P(4,2,12,3,CLOTH[(o.cloth+3)%8]); P(5,0,10,3,CLOTH[(o.cloth+3)%8]); P(3,4,14,2,shade(CLOTH[(o.cloth+3)%8],.25)); P(9,-1,2,2,"#fff4dc"); if(d===1) P(4,6,12,4,hc); else if(d===2) P(4,6,3,4,hc); else { P(4,6,1,2,hc); P(15,6,1,2,hc);} }
  if(o.brille && d!==1){ const bc="#f6efe0"; if(d===0){ P(6,6,3,1,bc);P(6,9,3,1,bc);P(6,7,1,2,bc);P(8,7,1,2,bc); P(11,6,3,1,bc);P(11,9,3,1,bc);P(11,7,1,2,bc);P(13,7,1,2,bc); P(9,7,2,1,bc);} else { P(12,6,3,1,bc);P(12,9,3,1,bc);P(12,7,1,2,bc);P(14,7,1,2,bc);P(8,7,4,1,bc);} }
  if(gear&1){ P(6,12,8,2,"#58c7b5"); if(d===0) P(11,13,2,4,"#3fa495"); }
  if((gear&4)&&d===0){ P(7,15,2,2,"#9ce4f0"); }
  if(gear&8){ P(14,0,1,5,"#e05f4e"); P(15,0,1,3,"#ff9a80"); }
  if(o.extra==="bart"&&d===0){ P(6,10,8,3,"#e8e4dc"); P(9,10,2,1,"#b98a7a"); }
  /* Rollstuhl vorn */
  if(o.roll){ const r="#6d7290"; if(d===2){ P(5,17,1,6,r);P(10,17,1,6,r);P(6,16,4,1,r);P(6,23,4,1,r);P(7,19,2,2,"#c9cbe0"); P(13,21,2,2,r);} else { P(3,16,2,7,r); P(15,16,2,7,r); P(3,18,1,2,"#c9cbe0"); P(16,18,1,2,"#c9cbe0"); if(d===1) P(5,14,10,6,"#4a4d63"); } }
  /* Laterne */
  if(o.lamp!==false && d!==1){ const lx=d===2?14:15, ly=o.roll?15:17+b-1, li=(gear&64)?"#cfeaff":"#ffd778"; P(lx,ly,4,5,"#5f3f26"); P(lx+1,ly+1,2,3,li); P(lx+1,ly-1,2,1,"#5f3f26"); }
  g.restore(); return SPR[key]=outline(c,"#1d1a33");
}
function glim(stage,frame){ const key="gl"+stage+frame; if(SPR[key]) return SPR[key]; const c=mkc(20,18),g=c.getContext("2d"),d=frame?1:0; const R=3+Math.min(3,stage); const w=frame?1:0;
  if(stage>=1){ px(g,3,6-w+d,4,3,"#fff4dc"); px(g,13,6-w+d,4,3,"#fff4dc"); } if(stage>=3){ px(g,1,4-w+d,4,3,"#ffe3a1"); px(g,15,4-w+d,4,3,"#ffe3a1"); }
  blob(g,10,9+d,R,R,"#ffb43c"); blob(g,10,9+d,R-1,R-1,"#ffd778"); blob(g,9,8+d,1,1,"#fff6da"); px(g,8,9+d,1,2,"#4a2d17"); px(g,12,9+d,1,2,"#4a2d17"); px(g,9,12+d-(R<4?1:0),3,1,"#c46a30");
  if(stage>=2){ px(g,9,9-R-2+d,1,3,"#ffb43c"); px(g,11,9-R-3+d,1,3,"#ffb43c"); } if(stage>=4){ px(g,6,9-R-1+d,9,1,"#ff9a5c"); px(g,10,9-R-4+d,1,1,"#fff"); } return SPR[key]=c; }
let GLOW=null; function glowSprite(){ if(GLOW) return GLOW; const c=mkc(64,64),g=c.getContext("2d"),r=g.createRadialGradient(32,32,2,32,32,32); r.addColorStop(0,"rgba(255,206,110,.85)"); r.addColorStop(.35,"rgba(255,180,80,.32)"); r.addColorStop(1,"rgba(255,160,60,0)"); g.fillStyle=r; g.fillRect(0,0,64,64); return GLOW=c; }
