/* ===================== Grafik: Kacheln, Figuren, Nebel (alles im Code gezeichnet) ===================== */
const TS=16;
function rng(seed){ return function(){ seed|=0; seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function px(g,x,y,w,h,c){ g.fillStyle=c; g.fillRect(x,y,w,h); }
function shade(hex,f){ const n=parseInt(hex.slice(1),16); let r=n>>16,g=(n>>8)&255,b=n&255; const m=f<0?0:255,k=Math.abs(f);
  r=Math.round(r+(m-r)*k); g=Math.round(g+(m-g)*k); b=Math.round(b+(m-b)*k); return "#"+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1); }
function mkc(w,h){ const c=document.createElement("canvas"); c.width=w; c.height=h; return c; }
const THEMES={
  dorf:   {g:"#5d8c4c",p:"#cdab7b",w:"#3f7fa6",wall:"#efe0bf",roof:"#b4553c",tree:"#376b45",trunk:"#6b4a30",solid:"baum", sky:["#2a2f63","#6a5a8c","#e39a6b"], deko:["#ffe08a","#f3eedf","#e79a8c"]},
  see:    {g:"#4f8a72",p:"#c9b68c",w:"#3a86a8",wall:"#e6dcc8",roof:"#4a6d9c",tree:"#3c7a64",trunk:"#5d4a38",solid:"baum", sky:["#1f3660","#3f6f95","#9cc9c4"], deko:["#d7f0e4","#f6c9d4","#ffe08a"]},
  hoehle: {g:"#57507a",p:"#8078a6",w:"#3a5aa8",wall:"#6a628f",roof:"#453f66",tree:"#8fd3e6",trunk:"#5d74b8",solid:"fels", sky:["#1a1738","#332c5c","#5a4f8c"], deko:["#9ce4f0","#d3a6f0","#7b73a6"]},
  wald:   {g:"#3f6b47",p:"#a58a62",w:"#356f86",wall:"#8f6a48",roof:"#5d7a3c",tree:"#27523c",trunk:"#54392a",solid:"baum", sky:["#16302f","#2c5a4c","#8aa86a"], deko:["#e05f4e","#f3eedf","#d6b24a"]},
  berg:   {g:"#8b93a6",p:"#c6c0b4",w:"#6fa6cc",wall:"#a98a6b",roof:"#e8eef6",tree:"#48705f",trunk:"#54443a",solid:"fels", sky:["#31456f","#7c96bd","#f0dcc8"], deko:["#ffffff","#dfe7f2","#b7a9d6"]},
  ruinen: {g:"#cdb07a",p:"#e6d3a4",w:"#3f9a98",wall:"#b99363",roof:"#9c5b45",tree:"#6f8a46",trunk:"#8a623c",solid:"saeule", sky:["#47325e","#b5647a","#f7c27f"], deko:["#58a39a","#b4553c","#efe0bf"]},
  wolken: {g:"#b9c4ec",p:"#b98d5f",w:"#5d74c0",wall:"#8f6aa8",roof:"#d98a5f",tree:"#e6ecff",trunk:"#9aa6da",solid:"wolke", sky:["#141a4a","#3b3f8f","#b77fc4"], deko:["#ffffff","#ffe08a","#f6c9d4"]}
};
function dith(g,ox,oy,r,base,n,k){ for(let i=0;i<n;i++){ const c=shade(base,(r()-.5)*(k||.22)); px(g,ox+Math.floor(r()*15),oy+Math.floor(r()*16),r()<.4?2:1,1,c); } }
function paintGround(g,ox,oy,r,t){ px(g,ox,oy,16,16,t.g); dith(g,ox,oy,r,t.g,16);
  if(r()<.35){ const a=ox+2+Math.floor(r()*11),b=oy+3+Math.floor(r()*10); const c=shade(t.g,-.18); px(g,a,b,1,2,c); px(g,a+2,b-1,1,3,c); px(g,a+4,b,1,2,c); } }
/* Kanten: Weg und Wasser bekommen einen unregelmäßigen Rand zum Nachbarfeld */
function edges(g,map,x,y,same,r,col,dk){ const ox=x*TS,oy=y*TS, at=(a,b)=>(map[b]||"")[a];
  const sides=[[0,-1],[0,1],[-1,0],[1,0]];
  sides.forEach(([dx,dy],i)=>{ const n=at(x+dx,y+dy); if(n===undefined||same.indexOf(n)>=0) return;
    for(let k=0;k<16;k++){ const d=1+Math.floor(r()*2.4);
      if(i===0) px(g,ox+k,oy,1,d,col); if(i===1) px(g,ox+k,oy+16-d,1,d,col);
      if(i===2) px(g,ox,oy+k,d,1,col); if(i===3) px(g,ox+16-d,oy+k,d,1,col);
      if(dk){ if(i===0) px(g,ox+k,oy+d,1,1,dk); if(i===2) px(g,ox+d,oy+k,1,1,dk); if(i===3) px(g,ox+15-d,oy+k,1,1,dk); } } }); }
function blob(g,cx,cy,rx,ry,c,r){ for(let y=-ry;y<=ry;y++){ const w=Math.round(rx*Math.sqrt(Math.max(0,1-(y*y)/((ry+.3)*(ry+.3))))); const j=r?Math.floor(r()*2):0; px(g,cx-w-j,cy+y,2*w+1+j,1,c); } }
function drawSolid(g,ox,oy,r,t,kind){
  if(kind==="baum"){ px(g,ox+7,oy+10,3,5,t.trunk); px(g,ox+7,oy+10,1,5,shade(t.trunk,-.3)); blob(g,ox+8,oy+6,7,6,shade(t.tree,-.28),r); blob(g,ox+8,oy+5,6,5,t.tree,r); blob(g,ox+6,oy+3,3,2,shade(t.tree,.2));
    for(let i=0;i<7;i++) px(g,ox+2+Math.floor(r()*11),oy+1+Math.floor(r()*9),2,1,shade(t.tree,r()<.5?.28:-.2)); }
  else if(kind==="fels"){ const c=shade(t.g,-.28); blob(g,ox+8,oy+9,8,6,shade(c,-.35)); blob(g,ox+7,oy+8,7,6,c); blob(g,ox+5,oy+5,3,2,shade(c,.25)); px(g,ox+9,oy+6,1,6,shade(c,-.3)); px(g,ox+4,oy+10,4,1,shade(c,-.25));
    if(r()<.4) px(g,ox+3,oy+3,6,1,t.roof==="#e8eef6"?"#fff":shade(c,.4)); }
  else if(kind==="saeule"){ const c="#e2cfa6"; px(g,ox+2,oy+13,12,3,shade(c,-.3)); px(g,ox+3,oy+1,10,13,c); for(let i=4;i<13;i+=3) px(g,ox+i,oy+3,1,10,shade(c,-.22)); px(g,ox+2,oy,12,3,shade(c,.2)); px(g,ox+2,oy+2,12,1,shade(c,-.3)); if(r()<.5) px(g,ox+3+Math.floor(r()*8),oy+Math.floor(r()*9)+3,2,2,t.g); }
  else { blob(g,ox+8,oy+10,8,5,"#93a2dc"); blob(g,ox+7,oy+8,7,5,"#dbe3ff"); blob(g,ox+5,oy+6,4,3,"#ffffff"); blob(g,ox+11,oy+7,3,2,"#f2f5ff"); }
}
const SPECIAL={ /* 'c' je Thema */
  dorf:(g,x,y,r)=>{ px(g,x+2,y+6,12,9,"#8a5f3a"); px(g,x+2,y+6,12,2,"#a97a4e"); px(g,x+2,y+10,12,1,"#5f3f26"); px(g,x+7,y+6,2,9,"#5f3f26"); },
  see:(g,x,y,r)=>{ for(let i=0;i<6;i++){ const a=x+2+i*2; px(g,a,y+4+(i%3)*2,1,11-(i%3)*2,"#2f6a52"); px(g,a,y+2+(i%3)*2,1,3,"#8a5f3a"); } },
  hoehle:(g,x,y,r)=>{ const c=["#9ce4f0","#d3a6f0","#8fb8ff"][Math.floor(r()*3)]; [[7,1,3,13],[3,6,3,8],[11,5,3,9]].forEach(q=>{ px(g,x+q[0],y+q[1]+1,q[2],q[3],c); px(g,x+q[0]+1,y+q[1],1,1,c); px(g,x+q[0],y+q[1]+1,1,q[3],shade(c,.5)); px(g,x+q[0]+q[2]-1,y+q[1]+1,1,q[3],shade(c,-.35)); }); px(g,x+2,y+14,12,1,"#3b3560"); },
  wald:(g,x,y,r)=>{ px(g,x+6,y+8,4,7,"#f1e4cb"); blob(g,x+8,y+6,7,4,"#c24a3c"); px(g,x+4,y+4,2,2,"#fff"); px(g,x+9,y+3,2,2,"#fff"); px(g,x+11,y+6,2,2,"#fff"); px(g,x+1,y+9,14,1,"#8f3027"); },
  berg:(g,x,y,r)=>{ px(g,x+7,y+11,2,4,"#54443a"); [[8,1,1],[8,3,3],[8,6,5],[8,9,6]].forEach((q,i)=>{ px(g,x+q[0]-q[2],y+q[1],2*q[2],3,"#3f6a5a"); px(g,x+q[0]-q[2],y+q[1],2*q[2],1,"#f4f8ff"); }); },
  ruinen:(g,x,y,r)=>{ px(g,x+1,y+9,14,6,"#b99363"); px(g,x+1,y+9,14,2,"#dcc08d"); px(g,x+3,y+4,7,5,"#cfae78"); px(g,x+3,y+4,7,1,"#eedcb2"); px(g,x+5,y+6,2,2,"#58a39a"); px(g,x+9,y+11,3,2,"#b4553c"); },
  wolken:(g,x,y,r)=>{ px(g,x+1,y+7,14,7,"#a4713f"); px(g,x+3,y+14,10,1,"#7c5230"); px(g,x+1,y+7,14,1,"#d9a066"); px(g,x+7,y+1,1,7,"#7c5230"); px(g,x+8,y+1,5,4,"#f6c9d4"); px(g,x+8,y+4,4,1,"#d98aa0"); }
};
function drawTile(g,map,ch,x,y,r,t,th){ const ox=x*TS,oy=y*TS;
  const PATH=":<>=Dl";
  if(ch===":"||ch==="<"||ch===">"||ch==="l"){ px(g,ox,oy,16,16,t.p); dith(g,ox,oy,r,t.p,12,.18); if(r()<.5) px(g,ox+3+Math.floor(r()*9),oy+3+Math.floor(r()*9),2,1,shade(t.p,-.2)); if(ch!=="<"&&ch!==">") edges(g,map,x,y,PATH,r,t.g,shade(t.p,-.18)); return; }
  if(ch==="~"||ch==="="){ px(g,ox,oy,16,16,t.w); dith(g,ox,oy,r,t.w,9,.14); edges(g,map,x,y,"~=",r,shade(t.p,-.06),shade(t.w,-.25));
    if(ch==="="){ px(g,ox,oy+1,16,14,"#9a7048"); for(let i=0;i<16;i+=4) px(g,ox+i,oy+1,1,14,"#704d30"); px(g,ox,oy+1,16,1,"#c49a68"); px(g,ox,oy+14,16,1,"#5a3c25"); } return; }
  if(ch==="m"){ const c=["#58a39a","#e2cfa6","#b4553c","#d9a441"]; px(g,ox,oy,16,16,"#a88c5c"); for(let j=0;j<4;j++) for(let i=0;i<4;i++) px(g,ox+i*4,oy+j*4,3,3,c[(i+j+x+y)%4]); return; }
  if(ch==="H"||ch==="W"||ch==="D"){ px(g,ox,oy,16,16,t.wall); for(let j=0;j<16;j+=5) px(g,ox,oy+j,16,1,shade(t.wall,-.1)); px(g,ox,oy,16,2,shade(t.wall,-.28)); px(g,ox,oy+15,16,1,shade(t.wall,-.35));
    if(ch==="D"){ px(g,ox+3,oy+3,10,13,"#5f3f26"); px(g,ox+4,oy+4,8,12,"#83583a"); px(g,ox+10,oy+10,1,2,"#ffc24b"); }
    if(ch==="W"){ px(g,ox+3,oy+4,10,8,"#5f3f26"); } return; }
  if(ch==="P"){ px(g,ox,oy,16,16,t.roof); for(let j=0;j<16;j+=4){ px(g,ox,oy+j+3,16,1,shade(t.roof,-.25)); for(let i=(j%8?0:4);i<16;i+=8) px(g,ox+i,oy+j,1,3,shade(t.roof,-.2)); } if((map[y-1]||"")[x]!=="P") px(g,ox,oy,16,2,shade(t.roof,.25)); return; }
  paintGround(g,ox,oy,r,t);
  if(ch===",") for(let i=0;i<3;i++){ const a=ox+2+Math.floor(r()*11),b=oy+2+Math.floor(r()*10),c=t.deko[Math.floor(r()*t.deko.length)]; px(g,a,b+1,3,1,c); px(g,a+1,b,1,3,c); px(g,a+1,b+1,1,1,shade(c,-.35)); }
  else if(ch==="#"||ch==="T") drawSolid(g,ox,oy,r,t,t.solid);
  else if(ch==="c") SPECIAL[th](g,ox,oy,r);
  else if(ch==="L"){ px(g,ox+7,oy+6,2,9,"#4a3b55"); px(g,ox+5,oy+14,6,2,"#4a3b55"); px(g,ox+5,oy+1,6,6,"#4a3b55"); }
  else if(ch==="f"){ px(g,ox,oy+6,16,2,"#8a5f3a"); px(g,ox,oy+10,16,2,"#8a5f3a"); px(g,ox+3,oy+4,2,11,"#6b4a30"); px(g,ox+11,oy+4,2,11,"#6b4a30"); }
}
const SOLIDS="#THWPDLcf~";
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
/* Grauling: Nebelwesen mit Augen; solved → Lichtling */
function grauling(v,frame,mood){ const key="g"+v+frame+(mood||""); if(SPR[key]) return SPR[key]; const c=mkc(26,24),g=c.getContext("2d"); const col=["#8e90b4","#7d86a6","#9a8bb0"][v%3], dk=shade(col,-.28), lt=shade(col,.28), d=frame?1:0;
  blob(g,13,12+d,10,8,dk); blob(g,12,11+d,9,7,col); blob(g,7,16,5,4,col); blob(g,19,16,5,4,dk); blob(g,9,6+d,5,3,lt); if(v%3===1){ px(g,4,2+d,3,6,col); px(g,19,2+d,3,6,dk);} if(v%3===2){ blob(g,18,5+d,5,4,col); blob(g,19,4+d,2,1,lt); }
  const ey=10+d; px(g,8,ey,3,4,"#f5f3ff"); px(g,15,ey,3,4,"#f5f3ff"); px(g,9,ey+(mood==="x"?0:1),2,2,"#23203a"); px(g,15,ey+(mood==="x"?0:1),2,2,"#23203a"); if(mood==="x") px(g,11,ey+6,4,2,"#23203a"); else px(g,11,ey+6,4,1,"#4b4a70");
  for(let i=0;i<6;i++) px(g,3+i*4,19+((i+frame)%2),2,2,i%2?dk:col); return SPR[key]=outline(c,"#34355c"); }
function lichtling(v,frame){ const key="l"+v+frame; if(SPR[key]) return SPR[key]; const c=mkc(14,14),g=c.getContext("2d"),d=frame?1:0,col=["#ffd778","#ffe6a0","#ffc98a"][v%3]; blob(g,7,6+d,4,4,col); blob(g,6,5+d,2,2,"#fff6da"); px(g,5,6+d,1,2,"#5a3c25"); px(g,9,6+d,1,2,"#5a3c25"); px(g,6,11,1,1,col); px(g,9,11+d,1,1,col); return SPR[key]=c; }
function glim(stage,frame){ const key="gl"+stage+frame; if(SPR[key]) return SPR[key]; const c=mkc(20,18),g=c.getContext("2d"),d=frame?1:0; const R=3+Math.min(3,stage); const w=frame?1:0;
  if(stage>=1){ px(g,3,6-w+d,4,3,"#fff4dc"); px(g,13,6-w+d,4,3,"#fff4dc"); } if(stage>=3){ px(g,1,4-w+d,4,3,"#ffe3a1"); px(g,15,4-w+d,4,3,"#ffe3a1"); }
  blob(g,10,9+d,R,R,"#ffb43c"); blob(g,10,9+d,R-1,R-1,"#ffd778"); blob(g,9,8+d,1,1,"#fff6da"); px(g,8,9+d,1,2,"#4a2d17"); px(g,12,9+d,1,2,"#4a2d17"); px(g,9,12+d-(R<4?1:0),3,1,"#c46a30");
  if(stage>=2){ px(g,9,9-R-2+d,1,3,"#ffb43c"); px(g,11,9-R-3+d,1,3,"#ffb43c"); } if(stage>=4){ px(g,6,9-R-1+d,9,1,"#ff9a5c"); px(g,10,9-R-4+d,1,1,"#fff"); } return SPR[key]=c; }
function bossSprite(v,frame,share){ const key="B"+v+frame+Math.round(share*6); if(SPR[key]) return SPR[key]; const c=mkc(72,60),g=c.getContext("2d"); const d=frame?1:0, col=["#777aa4","#6b7fa0","#7c6f9c","#5f7a74","#8089a0","#95788a","#7276b4"][v%7], dk=shade(col,-.3), lt=shade(col,.25);
  blob(g,36,34+d,32,22,dk); blob(g,35,32+d,30,21,col); blob(g,18,18+d,12,10,col); blob(g,52,16+d,13,11,dk); blob(g,51,15+d,11,9,col); blob(g,32,14+d,14,9,lt);
  px(g,20,28+d,9,11,"#f5f3ff"); px(g,42,28+d,9,11,"#f5f3ff"); px(g,24,32+d,5,6,"#23203a"); px(g,42,32+d,5,6,"#23203a"); px(g,18,25+d,12,3,dk); px(g,41,25+d,12,3,dk); px(g,29,45+d,14,3,"#3b3a5e");
  const R=rng(v*7+3); for(let i=0;i<Math.round(share*40);i++){ const a=8+Math.floor(R()*56),b=12+Math.floor(R()*40); px(g,a,b+d,3,3,"#ffd778"); px(g,a+1,b+d,1,1,"#fff6da"); }
  return SPR[key]=outline(c,"#2c2d50"); }
function stationSprite(kind,frame,arg){ const key="s"+kind+frame+(arg||""); if(SPR[key]) return SPR[key]; const c=mkc(20,25),g=c.getContext("2d"); const P=(x,y,w,h,k)=>px(g,x,y,w,h,k);
  if(kind==="tafel"){ P(4,17,2,7,"#6b4a30"); P(14,17,2,7,"#6b4a30"); P(2,4,16,14,"#83583a"); P(3,5,14,12,"#23264a"); for(let j=0;j<5;j++)for(let i=0;i<6;i++) P(4+i*2,6+j*2,1,1,(i+j+frame)%3?"#ffc24b":"#7a7fb5"); }
  if(kind==="fund"){ P(4,14,12,9,"#8a5f3a"); P(4,12,12,3,"#b07c4c"); P(9,14,2,4,"#ffc24b"); if(arg==="auf"){ P(4,8,12,4,"#b07c4c"); P(5,12,10,3,"#2b2440"); } else if(frame) P(15,9,1,3,"#fff6da"); }
  if(kind==="spiel"){ P(9,8,2,16,"#6b4a30"); P(3,5,14,9,"#e0a030"); P(3,5,14,1,"#ffe3a1"); P(6,8,3,3,"#23264a"); P(11,8,3,3,"#23264a"); P(7,9,1,1,"#fff");P(12,9,1,1,"#fff"); }
  if(kind==="kreis"){ for(let i=0;i<12;i++){ const a=i/12*6.283; P(Math.round(9+8*Math.cos(a)),Math.round(17+5*Math.sin(a)),3,2,"#8b8fb5"); } P(6,15,8,5,arg==="hell"?"#ffd778":"#3b3f70"); P(8,16,4,3,arg==="hell"?"#fff6da":"#565b94"); }
  return SPR[key]=outline(c,"#1d1a33"); }
/* Torflügel live: zu = Balken + Schloss, offen = aufgeschwungen */
function drawGate(g,x,y,open,t,lit){ const w="#6b4a30",l="#93683f"; if(open){ px(g,x,y-4,3,24,w); px(g,x+13,y-4,3,24,w); px(g,x+3,y-2,2,9,l); px(g,x+11,y-2,2,9,l); if(lit){ g.globalAlpha=.16+.1*Math.sin(t*3); px(g,x+3,y-2,10,20,"#ffe3a1"); g.globalAlpha=1; } }
  else { px(g,x,y-5,16,22,w); for(let i=1;i<16;i+=4) px(g,x+i,y-4,3,20,l); px(g,x,y+1,16,2,w); px(g,x,y+11,16,2,w); px(g,x+5,y+4,6,6,"#ffc24b"); px(g,x+6,y+2,4,2,"#b98a3a"); px(g,x+7,y+6,2,3,"#4a2d17"); } }
let GLOW=null; function glowSprite(){ if(GLOW) return GLOW; const c=mkc(64,64),g=c.getContext("2d"),r=g.createRadialGradient(32,32,2,32,32,32); r.addColorStop(0,"rgba(255,206,110,.85)"); r.addColorStop(.35,"rgba(255,180,80,.32)"); r.addColorStop(1,"rgba(255,160,60,0)"); g.fillStyle=r; g.fillRect(0,0,64,64); return GLOW=c; }
let HOLE=null; function holeSprite(){ if(HOLE) return HOLE; const c=mkc(64,64),g=c.getContext("2d"),r=g.createRadialGradient(32,32,8,32,32,32); r.addColorStop(0,"rgba(0,0,0,1)"); r.addColorStop(.6,"rgba(0,0,0,.75)"); r.addColorStop(1,"rgba(0,0,0,0)"); g.fillStyle=r; g.fillRect(0,0,64,64); return HOLE=c; }
let FOGP=null; function fogPattern(){ if(FOGP) return FOGP; const n=128,c=mkc(n,n),g=c.getContext("2d"),im=g.createImageData(n,n),R=rng(99); const lay=[[4,.5],[8,.3],[16,.2]].map(([f,a])=>{ const v=[]; for(let i=0;i<f*f;i++) v.push(R()); return {f,a,v}; });
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){ let s=0; lay.forEach(L=>{ const u=x/n*L.f,w=y/n*L.f,i=Math.floor(u),j=Math.floor(w),fu=u-i,fw=w-j,sm=q=>q*q*(3-2*q); const V=(a,b)=>L.v[((b%L.f)*L.f)+(a%L.f)]; s+=L.a*((V(i,j)*(1-sm(fu))+V(i+1,j)*sm(fu))*(1-sm(fw))+(V(i,j+1)*(1-sm(fu))+V(i+1,j+1)*sm(fu))*sm(fw)); });
    const q=Math.floor(Math.max(0,Math.min(1,(s-.25)*1.8))*5)/5, k=(y*n+x)*4; im.data[k]=120+q*70; im.data[k+1]=124+q*70; im.data[k+2]=168+q*56; im.data[k+3]=150+q*105; }
  g.putImageData(im,0,0); return FOGP=c; }
/* Landschaft hinter Aufgaben und auf dem Titel */
function scene(g,W,H,th,share,t){ const T=THEMES[th], s=T.sky, gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,s[0]); gr.addColorStop(.6,s[1]); gr.addColorStop(1,s[2]); g.fillStyle=gr; g.fillRect(0,0,W,H);
  const R=rng(5); for(let i=0;i<26;i++){ const x=Math.floor(R()*W),y=Math.floor(R()*H*.5); g.globalAlpha=.35+.4*Math.abs(Math.sin(t*.8+i)); px(g,x,y,1,1,"#fff4dc"); } g.globalAlpha=1;
  const hill=(b,a,f,c)=>{ g.fillStyle=c; for(let x=0;x<W;x+=2){ const y=Math.floor(H*b+Math.sin(x*f+a)*H*.07+Math.sin(x*f*2.3+a*2)*H*.035); g.fillRect(x,y,2,H-y); } };
  hill(.55,1,.045,shade(s[1],-.22)); hill(.68,3,.06,shade(T.g,-.45)); hill(.82,0,.03,shade(T.g,-.2)); }
