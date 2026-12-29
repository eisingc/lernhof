/* Startszene: Blick auf die Schule mit dem Jungen Bären davor.
   Weltmaße in Szenenpixeln: x von 0 bis BREIT, y relativ zur Bodenlinie (negativ = darüber).
   Feste Teile werden einmal vorgezeichnet; je Bild kommen Figuren, Licht und Wetter dazu.
   Vorschau: ?zeit=21.5&monat=12 */
"use strict";
(()=>{
const BREIT=1120, BAER=371, STRASSE=44, STR_H=38;
const cv=document.getElementById("szene"), sg=cv.getContext("2d");
const $=id=>document.getElementById(id), R=Math.round, F=Math.floor, sin=Math.sin, PI=Math.PI;
const mod=(x,n)=>((x%n)+n)%n, klemm=(x,a,b)=>Math.max(a,Math.min(b,x)), weich=x=>x*x*(3-2*x);
const hash=(a,b)=>{ const v=Math.sin(a*127.1+b*311.7)*43758.5453; return v-F(v); };
const mix=(a,b,f)=>{ const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b); return "#"+A.map((v,i)=>R(v+(B[i]-v)*f).toString(16).padStart(2,"0")).join(""); };
const reduziert=matchMedia("(prefers-reduced-motion:reduce)");

/* ---------- Zeit und Licht ---------- */
const par=new URLSearchParams(location.search), num=k=>par.has(k)&&isFinite(+par.get(k))?+par.get(k):null;
const uhr=()=>{ const z=num("zeit"),d=new Date(); return z===null?d.getHours()+d.getMinutes()/60:mod(z,24); };
const monat=()=>klemm(R(num("monat")||new Date().getMonth()+1),1,12);
/* Stunde, Himmel oben, Himmel unten, Umgebungslicht, Dunkelheit 0–1 */
const TAG=[[7,"#5f7fc0","#ffc79a","#f3cdbb",.25],[9,"#4a9ade","#c9e8f4","#ffffff",0],[16,"#4a9ade","#d8eef2","#ffffff",0],[17.5,"#5a78c4","#ffc48a","#ffd9b8",.2],[19.5,"#4a4a94","#f0906e","#c79ab4",.55]];
let L; /* aktuelles Licht */
function licht(){
  const h=uhr(), m=monat(), nacht=THEMA.dunkel, z=m===12||m<3?"winter":m<6?"fruehling":m<9?"sommer":"herbst";
  if(nacht){ L={h,z,nacht,o:"#0a0a2c",u:"#5a3a8c",t:"#5b63b0",d:1}; return; }
  const k=klemm(h,7,19.4); let i=0; while(i<TAG.length-2&&k>=TAG[i+1][0]) i++;
  const a=TAG[i],b=TAG[i+1],f=(k-a[0])/(b[0]-a[0]);
  L={h,z,nacht,o:mix(a[1],b[1],f),u:mix(a[2],b[2],f),t:mix(a[3],b[3],f),d:a[4]+(b[4]-a[4])*f,k};
}

/* ---------- Zwischenspeicher für gezeichnete Teile ---------- */
let teile={};
function teil(k,w,h,f){ if(teile[k]) return teile[k]; const c=mkc(w,h),g=c.getContext("2d"); f((x,y,a,b,q)=>px(g,x,y,a,b,q),g); return teile[k]=c; }
const LAUB={fruehling:["#7fae4c","#e9a9c2","#93bd5a"],sommer:["#5f9a42","#6fa84a","#4f8a40"],herbst:["#d9a032","#c9702b","#e0b840"],winter:["#8d8398","#8d8398","#8d8398"]};
function birke(v){ return teil("birke"+v,50,92,(P,g)=>{
  const r=rng(40+v*7), win=L.z==="winter", c=L.z==="fruehling"?["#a4c45a","#93bd5a","#b4cc66"][v%3]:LAUB[L.z][v%3];
  P(23,win?14:30,win?4:5,win?76:60,"#e8e6e0"); P(26,win?14:30,2,win?76:60,"#b8b6b4"); for(let i=win?-3:0;i<13;i++) P(23+F(r()*3),34+i*4+F(r()*3),2,1,"#3a3a44"); P(18,89,15,2,win?"#dfe8f2":"#4a6a3a");
  if(win){ for(let i=0;i<9;i++){ const s=i%2?1:-1, y0=22+i*5, l=9+F(r()*9); for(let k=0;k<l;k++){ const x=25+s*k, y=y0-F(k*.8); P(x,y,1,2,k<3?"#cfccc8":"#7a6a66"); if(k>3&&k%3===0){ const n=5+F(r()*7); P(x,y,1,n,"#8a7470"); } if(k%2===0&&k>1) P(x,y-1,2,1,"#fff"); } } return; }
  [[24,22,17,20],[14,40,11,16],[35,42,11,17],[24,52,13,12]].forEach(q=>blob(g,q[0],q[1],q[2],q[3],shade(c,-.28),r));
  [[23,20,14,17],[13,37,8,12],[34,39,8,12]].forEach(q=>blob(g,q[0],q[1],q[2],q[3],c,r));
  for(let i=0;i<90;i++){ const x=4+F(r()*41),y=6+F(r()*54); P(x,y,1,3,r()<.5?shade(c,.32):shade(c,-.16)); }
  P(24,44,3,22,"#e8e6e0"); }); }
function linde(v){ return teil("linde"+v,70,86,(P,g)=>{
  const r=rng(90+v*13), win=L.z==="winter", c=LAUB[L.z][v%3]; P(32,48,6,38,"#5d4434"); P(32,48,2,38,"#7a5c46");
  if(win){ const ast=(x,y,w,l,b)=>{ for(let i=0;i<l;i++){ x+=Math.cos(w); y+=Math.sin(w); P(R(x),R(y),b,b,"#5d4434"); if(b<3&&i%3===0&&w<-.4&&w>-2.7) P(R(x),R(y)-1,2,1,"#fff"); } if(b>0&&l>5) [-.55,.5].forEach(q=>ast(x,y,w+q+(r()-.5)*.3,l*.72,Math.max(1,b-1))); }; ast(35,52,-PI/2,17,4); return; }
  [[35,30,27,22],[20,40,15,13],[50,42,15,13]].forEach(q=>blob(g,q[0],q[1]+4,q[2],q[3],shade(c,-.34),r)); [[33,27,24,18],[19,37,12,10],[50,38,12,10]].forEach(q=>blob(g,q[0],q[1],q[2],q[3],c,r));
  for(let i=0;i<150;i++){ const x=8+F(r()*52),y=10+F(r()*42); P(x,y,2+F(r()*2),1,y<28&&r()<.6?shade(c,.3):shade(c,(r()-.6)*.4)); } }); }
function busch(v){ return teil("busch"+v,46,20,(P,g)=>{ const r=rng(v+3),win=L.z==="winter",c=win?"#4a6a52":["#3f7a42","#4c8a48"][v%2]; [[11,12,10,8],[24,10,12,9],[36,13,9,7]].forEach(q=>blob(g,q[0],q[1],q[2],q[3],shade(c,-.3),r)); [[10,10,8,6],[23,8,10,7],[35,11,7,5]].forEach(q=>blob(g,q[0],q[1],q[2],q[3],c,r)); for(let i=0;i<50;i++) P(3+F(r()*40),3+F(r()*14),2,1,shade(c,(r()-.4)*.5)); if(win) [[10,5,9],[23,1,12],[35,6,8]].forEach(q=>P(q[0]-(q[2]>>1),q[1],q[2],2,"#fff")); else if(L.z!=="herbst") for(let i=0;i<8;i++) P(5+F(r()*36),5+F(r()*10),2,2,["#ffd24a","#f28ab2","#fff"][i%3]); }); }
/* Fenster und Glastüren, die abends leuchten: x, y, Breite, Höhe */
const FENSTER=[], oben=q=>q[1]<-50;
[70,84,98].forEach(x=>FENSTER.push([x,-31,8,12]));
for(let e=0;e<2;e++) for(let i=0;i<7;i++) for(let j=0;j<3;j++) FENSTER.push([474+i*45+j*12,-80+e*43,11,24]);
const RAUM=FENSTER.map((q,i)=>i<3?i:3+F((i-3)/3)), an=Array.from({length:17},(_,i)=>hash(i,7)>.32);
function haus(){ return teil("haus",BREIT,140,(P0,g)=>{
  const U=140, P=(x,y,w,h,q)=>P0(x,U+y,w,h,q), W="#eef0f0", WS="#cdd3da", win=L.z==="winter";
  const dach=(x,y,w,s)=>{ for(let i=0;i<w;i++){ const k=R(s*(1-i/w)); P(x+i,y-k,1,4+k,i%9===0?"#7e848e":"#8f959e"); if(win){ const n=3+(hash(i>>3,3)>.5?1:0); P(x+i,y-k-n+1,1,n,"#fff"); if(i%23<2) P(x+i,y+4,1,2+(i%5),"#dcebf8"); } } if(!win) P(x,y-s,w,1,"#b8bec6"); P(x,y+3,w,1,"#5f656e"); };
  /* Verwaltungstrakt mit Schuluhr und Handabdrücken statt Schriftzug */
  P(60,-40,196,40,W); P(60,-40,196,2,"#fff"); P(60,-5,196,5,"#a9b0b8"); for(let i=0;i<60;i++) P(62+F(hash(i,1)*190),-37+F(hash(i,2)*30),3,1,"#e4e8ea"); dach(55,-44,206,4);
  ["#e8532f","#f2b61f","#4f8f5b","#4662b0","#d06a94","#2f8a94","#8653a3"].forEach((c,i)=>{ const x=162+i*13,y=-22+R(sin(i*1.3)*5); P(x,y,6,5,c); P(x,y-4,1,4,c); P(x+2,y-5,1,5,c); P(x+4,y-5,1,5,c); P(x+6,y-3,1,3,c); P(x-2,y+1,2,2,c); });
  /* Eingang mit Vordach */
  P(256,-42,78,42,"#38505e"); for(let i=0;i<6;i++){ P(258+i*13,-36,11,34,"#7fa8b8"); P(258+i*13,-36,11,3,"#c4e0e8"); P(260+i*13,-30,2,14,"#a4c6d2"); } P(248,-46,92,5,"#c4cad2"); P(248,-46,92,1,"#f4f6f8"); if(win) P(247,-49,94,4,"#fff"); P(248,-41,92,1,"#5f656e"); P(252,-41,2,41,"#dfe4e8"); P(334,-41,2,41,"#dfe4e8"); P(268,-3,54,3,"#b8b4ac");
  /* Wandelgang: gelbe Klinker, Glas, Doppelstützen */
  P(336,-40,130,40,"#a9c8b0"); for(let i=0;i<5;i++){ const x=338+i*26; P(x,-36,24,36,"#d4a648"); for(let j=0;j<9;j++) for(let k=0;k<4;k++) P(x+k*6+(j%2&&k<3?3:0),-36+j*4,5,3,(j+k)%3?"#deb45a":"#c89a3c"); P(x+3,-32,18,26,"#8fb8c4"); P(x+3,-32,18,8,"#c0dce4"); P(x+11,-32,1,26,"#eef2f2"); P(x+4,-14,16,8,"#7aa07a"); }
  for(let i=0;i<6;i++){ P(336+i*26,-38,1,38,"#e4e8ec"); P(339+i*26,-38,1,38,"#8e96a0"); } dach(332,-42,138,2);
  /* Klassentrakt, Backstein am Giebel */
  P(466,-88,322,88,W); P(466,-88,322,2,"#fff"); P(466,-46,322,2,WS); P(466,-6,322,6,"#a9b0b8"); for(let i=0;i<120;i++) P(468+F(hash(i,5)*316),-86+F(hash(i,6)*78),4,1,"#e4e8ea");
  P(788,-86,26,86,"#a5604c"); for(let j=0;j<21;j++) for(let k=0;k<4;k++) P(788+k*7+(j%2&&k?-3:0),-86+j*4,j%2&&!k?3:k===3&&!(j%2)?5:6,3,shade("#b06a54",((j*3+k*5)%5-2)*.05)); dach(461,-92,358,5);
  FENSTER.forEach(([x,y,w,h],i)=>{ P(x-1,y-1,w+2,h+2,"#f8fafa"); P(x,y,w,h,"#4f7088"); P(x,y,w,R(h*.4),"#86aec4"); P(x+1,y+1,2,R(h*.3),"#d4ecf4"); P(x-1,y+h+1,w+2,1,WS); if(win) P(x-1,y+h,w+2,1,"#fff"); });
  /* Bastelarbeiten an den Scheiben */ [[486,-34,0],[500,-36,1],[620,-35,2],[666,-77,3],[712,-34,4],[575,-78,1]].forEach(q=>{ const c=["#e8532f","#f2b61f","#4f8f5b","#4662b0","#d06a94"][q[2]]; P(q[0],q[1]+6,5,5,c); P(q[0]+1,q[1]+7,3,1,"#fff"); });
  /* Kletterspinne und Bank neben dem Klassentrakt */
  P(856,-34,2,34,"#c4472f"); for(let i=0;i<34;i++){ [[-1,.75],[1,.75],[-1,.35],[1,.35]].forEach(s=>P(R(857+s[0]*s[1]*i),-34+i,1,1,"#4a5a7a")); } [10,20,30].forEach(i=>P(R(857-.75*i),-34+i,R(1.5*i),1,"#4a5a7a"));
  if(win) P(854,-36,6,2,"#fff"); }); }
function ferne(){ return teil("ferne",620,130,(P,g)=>{ const r=rng(11), gr=L.z==="winter"?["#8a94a4","#a8b0bc"]:L.z==="herbst"?["#a08a50","#b87a48"]:["#6f9a68","#8fb07c"];
  [[20,34],[86,26],[150,38]].forEach(([x,y])=>{ P(x,y,38,96,"#b4c2d0"); P(x,y,38,2,"#d4dee6"); P(x+32,y,6,96,"#9cacbc"); for(let j=0;j<9;j++) for(let i=0;i<5;i++) P(x+3+i*6,y+6+j*9,4,4,"#8298ac"); });
  [[250,84,130],[400,78,150]].forEach(([x,y,w])=>{ P(x,y,w,50,"#d8cfb4"); P(x-3,y-9,w+6,10,"#b07a68"); P(x-3,y-9,w+6,2,L.z==="winter"?"#fff":"#c89484"); for(let i=0;i<w/12-1;i++) for(let j=0;j<3;j++) P(x+6+i*12,y+6+j*13,4,6,"#93a2a8"); });
  /* Funkturm */ const t=578; P(t,8,2,20,"#8e9ab0"); P(t-1,26,4,60,"#8e9ab0"); P(t-5,34,12,6,"#7c889e"); P(t-4,68,10,6,"#7c889e"); for(let i=0;i<48;i++){ const w=2+R(i*.22); P(t+1-w,78+i,1,1,"#8e9ab0"); P(t+1+w,78+i,1,1,"#8e9ab0"); if(i%5===0) P(t+1-w,78+i,w*2,1,"#9eaabe"); }
  for(let i=0;i<46;i++) blob(g,F(r()*620),112+F(r()*12),12+F(r()*10),9+F(r()*7),mix(gr[0],gr[1],r()),r); }); }
function boden(H){ return teil("boden",BREIT,H,(P,g)=>{ const win=L.z==="winter", pf=win?["#d4dbe6","#dde3ec","#eef2f8"]:["#bab4b8","#c4bec0","#d4ced0"], gr=win?"#e9f0f8":{fruehling:"#79b45c",sommer:"#68a04f",herbst:"#93a04c"}[L.z];
  P(0,0,BREIT,H,"#a8a2a6"); for(let y=4,z=0;y<STRASSE-4;y+=10,z++) for(let x=-(z%2)*8;x<BREIT;x+=16){ P(x,y,15,9,hash(x,y)>.3?pf[1]:pf[0]); P(x,y,15,1,pf[2]); if(hash(y,x)>.9) P(x+4,y+4,3,1,pf[0]); }
  [[0,246],[466,BREIT-466]].forEach(([x,w])=>{ P(x,0,w,9,gr); P(x,9,w,1,shade(gr,-.3)); const G3=[-.18,.05,.25].map(q=>shade(gr,q)); for(let i=0;i<w;i+=4) P(x+i,i%3,1,3,G3[F(hash(i,3)*3)]); });
  for(let i=0;i<3;i++) P(262-i*4,i*3,66+i*8,3,["#d8d4cc","#c4c0b8","#b0aca4"][i]);
  /* Hüpfkästchen */ for(let i=0;i<7;i++){ const x=664+i*11,d=i===2||i===5; (d?[-4,4]:[0]).forEach(o=>{ P(x,22+o,10,8,"#fff"); P(x+1,23+o,8,6,win?"#d4dbe6":"#c4bec0"); P(x+4,25+o,2,2,["#c4472f","#2b62a8","#e4a53a"][i%3]); }); }
  /* Bordstein, Straße, Zebrastreifen, gegenüberliegender Gehweg */
  P(0,STRASSE-4,BREIT,4,"#8e8a92"); P(0,STRASSE-4,BREIT,1,win?"#fff":"#dcd8dc"); P(0,STRASSE,BREIT,STR_H,"#565869"); for(let i=0;i<450;i++) P(F(hash(i,8)*BREIT),STRASSE+F(hash(i,9)*STR_H),2,1,hash(i,4)>.5?"#606274":"#4d4f60");
  for(let x=0;x<BREIT;x+=36) if(x<850||x>985) P(x,STRASSE+18,18,2,"#dcdce4"); for(let y=0;y<4;y++) P(868,STRASSE+3+y*9,112,5,"#eceaf0");
  if(win) for(let x=0;x<BREIT;x++){ const n=hash(x>>2,2)*3|0; P(x,STRASSE,1,n,"#e4ebf4"); P(x,STRASSE+STR_H-n,1,n,"#e4ebf4"); }
  const y1=STRASSE+STR_H; P(0,y1,BREIT,4,"#8e8a92"); P(0,y1,BREIT,1,win?"#fff":"#dcd8dc"); P(0,y1+4,BREIT,H,gr); const r=rng(21), T5=[-.5,-.25,.2,.45].map(q=>shade(gr,q*(win?.12:.28))); T5.forEach(f=>{ g.fillStyle=f; for(let i=0;i<500;i++) g.fillRect(F(r()*BREIT),y1+5+F(r()*Math.max(1,H-y1)),r()<.4?3:1,1); }); }); }
const flagge=["#2b62a8","#f2b61f","#c4472f"];

/* ---------- Der Junge Bär ---------- */
/* o: a wach, li/re Arm 0–2 (unten, seitlich, hoch), k Kopfneigung, b Hocke, z Augen zu, m Mund offen */
const STEIN={c:"#c2b69c",d:"#94886f",l:"#ded4bc",s:"#d6cab0",n:"#4a4238",i:"#a89c84"}, FELL={c:"#96602f",d:"#6b4120",l:"#b97c42",s:"#e6c79c",n:"#22202a",i:"#e6c79c"};
function baer(o){ const k="baer"+["a","li","re","k","b","z","m"].map(q=>o[q]|0).join(","); if(teile[k]) return teile[k]; const roh=mkc(44,46); baerRoh(o,roh); return teile[k]=outline(roh,o.a?"#2a1a16":"#5a5344"); }
function baerRoh(o,cv_){ const g=cv_.getContext("2d"), P=(x,y,w,h,c)=>px(g,x,y,w,h,c);
  const q=o.a?FELL:STEIN, b=o.b|0, h=o.k|0, X=7, Y=9, kx=X+14+h, ky=Y+9+b;
  P(X+6,Y+28,7,5,q.d); P(X+17,Y+28,7,5,q.d); P(X+6,Y+31,8,2,q.c); P(X+16,Y+31,8,2,q.c);
  blob(g,X+15,Y+22+b,9,9-(b>>1),q.d); blob(g,X+14,Y+21+b,8,8-(b>>1),q.c); blob(g,X+15,Y+23+b,5,5,q.s);
  const arm=(s,w)=>{ const ax=s<0?X+6:X+20; if(w===0){ P(ax,Y+16+b,4,10,s<0?q.c:q.d); P(ax,Y+24+b,4,3,q.l); } else if(w===1){ P(s<0?ax-6:ax+3,Y+17+b,8,4,q.c); P(s<0?ax-7:ax+9,Y+16+b,3,5,q.l); } else { P(s<0?ax-3:ax+3,Y+9+b,4,10,q.c); P(s<0?ax-4:ax+3,Y+6+b,5,4,q.l); } }; arm(-1,o.li|0); arm(1,o.re|0);
  blob(g,kx-5,ky-6,3,3,q.c); blob(g,kx+6,ky-6,3,3,q.d); blob(g,kx-5,ky-6,1,1,q.i); blob(g,kx+6,ky-6,1,1,q.i);
  blob(g,kx+1,ky+1,8,7,q.d); blob(g,kx,ky,7,6,q.c); P(kx-5,ky-4,4,2,q.l); blob(g,kx,ky+3,4,2,q.s); P(kx-1,ky+1,3,2,q.n); if(o.m) P(kx-1,ky+4,3,2,"#a8323a"); else P(kx,ky+4,1,1,q.n);
  if(o.z){ P(kx-4,ky-1,2,1,q.n); P(kx+3,ky-1,2,1,q.n); } else { P(kx-4,ky-2,2,2,o.a?q.n:"#6a604c"); P(kx+3,ky-2,2,2,o.a?q.n:"#6a604c"); if(o.a){ P(kx-4,ky-2,1,1,"#fff"); P(kx+3,ky-2,1,1,"#fff"); } }
  if(!o.a){ const r=rng(3); g.globalCompositeOperation="source-atop"; for(let i=0;i<34;i++) P(X+3+F(r()*22),Y+2+F(r()*28),1,1,r()<.5?q.l:q.d); if(L.z==="winter"){ P(kx-3,ky-7,7,3,"#fff"); P(kx-7,ky-10,5,2,"#fff"); P(kx+4,ky-10,5,2,"#fff"); } g.globalCompositeOperation="source-over"; }
  else { P(X+8,Y+15+b,13,2,"#c4472f"); P(X+9,Y+17+b,3,5,"#a83a25"); } }
const sockel=()=>teil("sockel",34,9,(P)=>{ P(0,2,34,7,"#8a8e98"); P(0,2,34,1,"#b4b8c0"); P(3,0,28,3,"#a0a4ae"); P(3,0,28,1,"#c6cad2"); if(L.z==="winter"){ P(0,1,4,2,"#fff"); P(30,1,4,2,"#fff"); } });

/* ---------- Fahrzeuge und Tiere ---------- */
const doppeldecker=()=>teil("bus",96,46,(P,g)=>{ P(1,1,94,38,"#f2c51f"); P(1,1,94,2,"#ffe26a"); P(1,18,94,3,"#d9a812"); P(1,34,94,5,"#3a3d4e"); for(let i=0;i<8;i++){ P(5+i*11,5,10,11,"#3c5468"); P(5+i*11,5,10,4,"#86aec4"); } for(let i=0;i<6;i++) if(i!==3){ P(5+i*11,22,10,10,"#3c5468"); P(5+i*11,22,10,3,"#86aec4"); } P(38,21,11,17,"#2a3140"); P(39,22,4,15,"#86aec4"); P(44,22,4,15,"#86aec4"); P(75,22,18,11,"#3c5468"); P(75,22,18,4,"#a8d0e0"); P(92,30,3,3,"#fff4c8"); P(1,30,2,4,"#e8532f"); [18,78].forEach(x=>{ blob(g,x,40,6,5,"#20222f"); blob(g,x,40,2,2,"#b9bfd0"); }); });
const auto=c=>teil("auto"+c,46,21,(P,g)=>{ P(9,1,24,8,shade(c,-.2)); P(11,2,9,6,"#a8c8dc"); P(22,2,9,6,"#8fb4cc"); P(1,8,44,8,c); P(1,8,44,2,shade(c,.3)); P(43,10,2,2,"#ffe9a0"); P(1,10,2,2,"#e8532f"); [9,35].forEach(x=>{ blob(g,x,16,4,3,"#23264a"); P(x-1,15,3,2,"#a9adc6"); }); });
const rad=f=>teil("rad"+f,28,30,(P,g)=>{ [6,21].forEach(x=>{ for(let i=0;i<20;i++){ const a=i/20*2*PI; P(R(x+Math.cos(a)*5),R(23+sin(a)*5),1,1,"#23264a"); } P(x-(f?2:0),23-(f?0:2),f?5:1,f?1:5,"#a9adc6"); }); P(6,22,8,1,"#c4472f"); P(9,16,1,7,"#c4472f"); P(9,17,9,1,"#c4472f"); P(18,14,1,6,"#c4472f"); P(19,19,2,4,"#c4472f"); P(17,13,4,1,"#23264a"); P(7,15,5,1,"#23264a"); g.drawImage(person({skin:3,hair:7,hc:0,cloth:5,lamp:false},2,0),0,0,20,19,0,-3,20,19); P(11,15,3,f?6:4,"#3c3f66"); P(f?13:11,f?19:21,3,2,"#2b2440"); });
const katze=(f,s)=>teil("katze"+f+s,20,16,(P)=>{ const c="#e08a3a",d="#b9662a"; P(4,7,9,7,c); P(11,3,7,6,c); P(11,1,2,2,c); P(16,1,2,2,c); P(4,14,3,1,d); P(10,14,3,1,d); P(6,7,1,4,d); P(9,7,1,4,d); if(f) { P(13,5,1,1,"#22304a"); P(16,5,1,1,"#22304a"); } else { P(13,4,1,2,"#22304a"); P(16,4,1,2,"#22304a"); } P(15,7,1,1,"#d06a7a"); for(let i=0;i<7;i++) P(3-(i>>1)+(s&&i>3?1:0),10-i,2,1,d); });
const fuchs=f=>teil("fuchs"+f,24,14,(P)=>{ const c="#d0682c"; P(7,4,9,4,c); P(7,7,8,1,"#f4e6d4"); P(15,2,5,4,c); P(15,0,1,2,"#7f431f"); P(18,0,1,2,"#7f431f"); P(20,4,2,1,c); P(22,4,1,1,"#241c26"); P(18,3,1,1,"#241c26"); P(1,3,6,3,c); P(0,4,2,2,"#f4e6d4"); (f?[7,10,13,15]:[8,9,12,16]).forEach((x,i)=>P(x,8,1,5-(i%2&&f?1:0),"#3a2620")); });
const hoernchen=f=>teil("hoernchen"+f,16,13,(P)=>{ const c="#b5602c"; P(6,6-(f?1:0),6,4,c); P(11,4-(f?1:0),3,3,c); P(13,5-(f?1:0),1,1,"#241c26"); P(12,3-(f?1:0),1,1,"#7f431f"); P(2,1,4,6,"#c9763c"); P(3,6,4,3,c); P(f?5:7,10-(f?1:0),2,2,"#7f431f"); P(f?11:9,10-(f?1:0),2,2,"#7f431f"); });
const taube=f=>teil("taube"+f,12,9,(P)=>{ if(f<2){ P(2,3,6,3,"#8a93a8"); P(1,4,2,1,"#5f6880"); P(f?8:7,f?4:1,2,2,"#5f7a88"); P(f?10:9,f?5:2,1,1,"#e4a53a"); P(4,6,1,2,"#d0605a"); P(6,6,1,2,"#d0605a"); } else { P(3,4,6,2,"#8a93a8"); P(9,3,2,2,"#5f7a88"); P(4,f===2?0:6,4,f===2?4:3,"#b4bccc"); } });
const schneemann=()=>teil("schneemann",26,40,(P,g)=>{ blob(g,13,31,10,8,"#d3dfee"); blob(g,12,30,9,7,"#fff"); blob(g,13,18,7,6,"#d3dfee"); blob(g,12,17,6,5,"#fff"); blob(g,12,8,5,4,"#fff"); P(7,2,11,2,"#3a3d5e"); P(9,-2,7,5,"#3a3d5e"); P(9,2,7,1,"#c4472f"); P(10,7,1,2,"#22304a"); P(14,7,1,2,"#22304a"); P(12,9,5,1,"#f08a2c"); P(8,12,9,2,"#4f8f5b"); P(15,13,2,6,"#4f8f5b"); P(12,17,1,1,"#22304a"); P(12,21,1,1,"#22304a"); P(0,13,7,1,"#6b4a30"); P(18,14,7,1,"#6b4a30"); });
const zeichenU=()=>teil("eingangU",50,48,(P,g)=>{ P(0,20,50,28,"#4a4e68"); P(2,22,46,26,"#1b1e3c"); for(let i=0;i<6;i++) P(5+i*2,24+i*4,40-i*4,3,["#c9cdf0","#a9add4","#8a8eb8","#6b6f9a","#50547c","#3a3e60"][i]); P(0,18,50,3,"#8a8e98"); P(2,6,2,14,"#8a8e98"); P(46,6,2,14,"#8a8e98"); P(2,10,46,1,"#8a8e98"); P(14,0,22,15,"#17306a"); P(15,1,20,13,"#2f62c0"); [[18,3,2,8],[23,3,2,8],[19,10,5,2],[28,4,1,7],[32,4,1,7],[29,3,3,1],[29,11,3,1]].forEach(q=>P(q[0],q[1],q[2],q[3],"#fff")); });

/* ---------- Leinwand, Kamera ---------- */
let W=0,H=0,ps=3,bo=0,cam=0,ziel=0,schwung=0,T=6,ruhig=reduziert.matches,schmutzig=true;
let welt,wg,glut,gg,himmel,hg; /* Welt, Selbstleuchtendes (verdeckt durch Figuren), Himmel */
const mittig=()=>klemm(R((W<240?348:W<330?380:430)-W/2),0,Math.max(0,BREIT-W));
function neu(){ teile={}; licht(); hintergrund(); schmutzig=true; }
function hintergrund(){ if(!W) return; const c=mkc(W,H),g=c.getContext("2d"),U=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]; const st=26, u=Math.max(1,bo-20); let farben=[]; for(let i=0;i<=st;i++){ const n=parseInt(mix(L.o,L.u,i/st).slice(1),16); farben.push([n>>16,n>>8&255,n&255]); } const im=g.createImageData(W,Math.min(H,bo+4)), D=im.data;
  for(let y=0;y<Math.min(H,bo+4);y++){ const v=Math.min(1,y/u)*(st-1), i=F(v), f=v-i; for(let x=0,k=y*W*4;x<W;x++,k+=4){ const q=farben[(U[(y&3)*4+(x&3)]+.5)/16<f?i+1:i]; D[k]=q[0]; D[k+1]=q[1]; D[k+2]=q[2]; D[k+3]=255; } } g.putImageData(im,0,0); hintergrund.c=c; }
function groesse(){
  const vw=document.documentElement.clientWidth, vh=innerHeight, dpr=devicePixelRatio||1, hz=$("horizont").getBoundingClientRect().bottom+scrollY;
  const soll=vw<=600?2.35:Math.max(2.4,Math.min(vw/430,vh/235)); ps=Math.max(1,R(soll*dpr))/dpr;
  const w=Math.min(BREIT,Math.ceil(vw/ps)), h=Math.ceil(vh/ps), b=R(Math.min(hz,vh*.86)/ps)-(vw<=600?38:46);
  if(w===W&&h===H&&b===bo) return; const erst=!W, breite=w!==W; W=w; H=h; bo=b;
  [cv,welt=mkc(1,1),glut=mkc(1,1),himmel=mkc(1,1)].forEach(c=>{ c.width=W; c.height=H; }); wg=welt.getContext("2d"); gg=glut.getContext("2d"); hg=himmel.getContext("2d");
  cv.style.width=W*ps+"px"; cv.style.height=H*ps+"px"; delete teile.boden; hintergrund();
  if(erst){ ziel=mittig(); cam=ruhig?ziel:klemm(ziel-70,0,BREIT-W); } else if(breite) cam=ziel=mittig(); schmutzig=true;
}

/* ---------- Zeichnen ---------- */
const da=(x,w)=>x+w>cam&&x<cam+W; /* im Bild? Unsichtbares wird gar nicht erst gezeichnet */
/* Teil in die Welt setzen; verdeckt Leuchtendes dahinter */
function setz(c,x,y){ x=R(x-cam); y=R(bo+y); if(x>W||x+c.width<0) return; wg.drawImage(c,x,y); gg.globalCompositeOperation="destination-out"; gg.drawImage(c,x,y); gg.globalCompositeOperation="source-over"; }
function wiege(c,x,y,p,st){ x=R(x-cam); y=R(bo+y); if(x>W+4||x+c.width<-4) return; const n=c.height, s=6; for(let i=0;i<n;i+=s){ const d=R(sin(T*1.3+p-i*.03)*st*Math.pow(1-i/n,1.4)); [wg,gg].forEach(g=>{ if(g===gg) g.globalCompositeOperation="destination-out"; g.drawImage(c,0,i,c.width,Math.min(s,n-i),x+d,y+i,c.width,Math.min(s,n-i)); g.globalCompositeOperation="source-over"; }); } }
const pw=(x,y,w,h,c)=>px(wg,R(x-cam),R(bo+y),w,h,c), pg=(x,y,w,h,c)=>px(gg,R(x-cam),R(bo+y),w,h,c);
const schein=[]; const leuchte=(x,y,r,a)=>schein.push([x-cam,bo+y,r,a]);
const schatten=(x,y,r)=>{ wg.globalAlpha=.22; pw(x-r,y,r*2,2,"#141c32"); pw(x-r+2,y-1,r*2-4,4,"#141c32"); wg.globalAlpha=1; };

/* Kinder: laufen über den Gehweg, abends mit Laterne; antippen lässt sie hüpfen */
const KINDER=[[{skin:1,hair:2,hc:3,cloth:4},22,0,15],[{skin:4,hair:1,hc:0,cloth:1,brille:1},-19,140,27],[{skin:2,hair:5,hc:0,cloth:3},25,300,20],[{skin:0,hair:0,hc:4,cloth:2,roll:1},-26,430,32],[{skin:3,hair:3,hc:1,cloth:6},17,560,25],[{skin:5,hair:4,hc:0,cloth:0},-23,690,17],[{skin:1,hair:0,hc:2,cloth:5,brille:1},28,820,34],[{skin:3,hair:6,hc:0,cloth:7},-16,980,22],[{skin:2,hair:3,hc:2,cloth:4},18,250,29],[{skin:0,hair:4,hc:3,cloth:3},-21,560,19],[{skin:4,hair:5,hc:2,cloth:6},24,760,23]].map(([o,v,p,y])=>({o,v,p,y,s:-9,x:0}));
const fest=[[{skin:0,hair:3,hc:4,cloth:5},538,2],[{skin:4,hair:4,hc:0,cloth:1},592,3],[{skin:2,hair:1,hc:1,cloth:2},565,0],[{skin:5,hair:6,hc:0,cloth:3},118,2],[{skin:1,hair:2,hc:4,cloth:6},196,3],[{skin:3,hair:4,hc:0,cloth:4},664,2]].map(([o,x,d])=>({o,x,d,s:-9}));
const kleid=o=>{ const q=Object.assign({},o,{lamp:L.nacht}); if(L.z==="winter"&&o.hair!==5&&o.hair!==3&&(o.cloth&1)) q.hair=7; return q; };
function kind(k,x,y,d,st,hopp){ if(!da(x-12,24)) return; const j=T-k.s, h=(j<.55?R(sin(j/.55*PI)*14):0)+(hopp||0); schatten(x,y,7); setz(person(kleid(k.o),d,st),x-10,y-23-h); if(L.nacht&&d!==1) leuchte(x+(d===3?-7:d===2?6:7),y-4-h,26,.6); }

/* Easter Egg: b.n zählt, b.a = laufende Nummer, b.t = Startzeit */
const b={n:0,a:-1,t:-99,dauer:0,still:0,u:0,x:0,y:0}, SATZ=["Psst! Du hast mich entdeckt. Ich winke dir!","Wenn keiner guckt, tanze ich. Alle machen mit!","Purzelbaum? Das kann ich im Schlaf!","Huch, die Zeit steht still! Siehst du den Eingang?"], DAUER=[5,7,5,12];
let UT=0; /* läuft auch im Stillstand weiter */
const teilchen=[]; const funken=(x,y,n,c,o)=>{ for(let i=0;i<n;i++){ const a=Math.random()*2*PI,v=12+Math.random()*34; teilchen.push(Object.assign({x,y,vx:Math.cos(a)*v,vy:sin(a)*v-18,g:46,l:.6+Math.random()*.7,c:c[i%c.length],s:2},o)); } };
const wach=()=>b.a>=0&&UT-b.t<b.dauer;
function baerTipp(){
  if(wach()){ if(!ruhig) funken(BAER,-32,7,["#ff6f8f","#ffb0c0"],{h:1,g:-16}); return; }
  b.a=b.n++%4; b.t=UT; b.dauer=DAUER[b.a]; b.toent=0; sage(SATZ[b.a]); $("eingang").hidden=b.a!==3;
  /* Schmale Bildschirme: zum Bären schwenken, damit Eingang und Purzelbaum im Bild sind */ const m=klemm(R(BAER+(b.a===3?32:0)-W/2),0,Math.max(0,BREIT-W)); if(W<330||BAER-cam<30||BAER-cam>W-90){ schwung=0; ziel=m; if(ruhig) cam=m; }
  if(!ruhig) funken(BAER,-14,22,["#ded4bc","#94886f","#c2b69c"]); schmutzig=true; if(ruhig){ clearTimeout(baerTipp.z); baerTipp.z=setTimeout(()=>{ UT=b.t+b.dauer; ende(); schmutzig=true; },6000); }
}
function ende(){ if(b.a<0) return; b.a=-1; $("blase").hidden=true; $("eingang").hidden=true; if(!ruhig) funken(BAER,-14,14,["#ded4bc","#fff"]); }
const sage=t=>{ const e=$("blase"); e.hidden=true; e.textContent=t; void e.offsetWidth; e.hidden=false; };
function baerMal(){
  const t=UT-b.t, w=wach(); b.x=0; b.y=0; const f=F(T*4), o={}; let dreh=0; setz(sockel(),BAER-17,7);
  if(!w){ /* Der Stein blinzelt ab und zu */ const z=mod(T,9)<.35&&!ruhig; o.z=z; setz(baer(o),BAER-22,-34); if(L.nacht){ if(!z){ pg(BAER-5,-18,2,2,"#ffe9a0"); pg(BAER+2,-18,2,2,"#ffe9a0"); } leuchte(BAER,-16,24,.4); } return; }
  if(!ruhig&&t<.5){ b.x=F(t*26)%2?1:-1; setz(baer(o),BAER-22+b.x,-34); pg(BAER-5,-18,2,2,"#fff2a8"); pg(BAER+2,-18,2,2,"#fff2a8"); leuchte(BAER,-16,40,1); return; }
  o.a=1; o.z=mod(T,2.7)<.14;
  if(ruhig){ o.re=2; o.m=1; }
  else if(b.a===0){ o.re=1+f%2; o.m=t<3; o.k=f%4<2?0:1; }
  else if(b.a===1){ const s=F(T*4.4)%4; o.li=s<2?2:0; o.re=s<2?0:2; o.k=s<2?-2:2; o.b=s%2*2; o.m=1; b.x=s<2?-2:2; b.y=s%2?0:-3; if(F(t*3)!==b.toent){ b.toent=F(t*3); teilchen.push({x:BAER+(b.toent%2?16:-16),y:-26,vx:(b.toent%2?1:-1)*9,vy:-17,g:0,l:1.6,c:["#ffc940","#ff8fb0","#8fe0ff"][b.toent%3],n:1}); } }
  else if(b.a===2){ const p=(t-.7)/1.3, q=mod(p,2); if(p>0&&p<4&&q<1){ dreh=(F(p/2)%2?-1:1)*q*2*PI; b.y=-sin(q*PI)*34; } o.li=o.re=2; o.m=1; }
  else { o.li=t<2?2:0; o.re=t<2?2:1; o.m=t<3; o.k=t>2?2:0; }
  const c=baer(o); if(dreh){ const x=R(BAER-cam),y=R(bo-13+b.y); wg.save(); wg.translate(x,y); wg.rotate(dreh); wg.drawImage(c,-22,-21); wg.restore(); } else { setz(c,BAER-22+b.x,-34+b.y); if(L.nacht){ gg.globalAlpha=.55; gg.drawImage(c,R(BAER-22+b.x-cam),R(bo-34+b.y)); gg.globalAlpha=1; } }
  leuchte(BAER,-16,46,L.nacht?.7:.25);
}

/* Titel als Pixelschrift */
const BU={B:["######..","#######.","##...###","##....##","##...###","#######.","#######.","##...###","##....##","##...###","#######.","######.."],J:[".#######",".#######",".....##.",".....##.",".....##.",".....##.",".....##.",".....##.","##...##.","###.###.",".#####..","..###..."],
 e:["","","",""," ####  ","###### ","##  ## ","###### ","###### ","##     "," ##### ","  #### "],i:["##","##","","","##","##","##","##","##","##","##","##"],m:["","","","","######### ","##########","##  ##  ##","##  ##  ##","##  ##  ##","##  ##  ##","##  ##  ##","##  ##  ##"],
 u:["","","","","##  ##","##  ##","##  ##","##  ##","##  ##","##  ##","######"," #####"],n:["","","","","##### ","######","##  ##","##  ##","##  ##","##  ##","##  ##","##  ##"],g:["","","","","",""," #####","######","##  ##","##  ##","######"," #####","    ##","##### "].slice(2),
 "ä":["##  ##","##  ##","",""," #### "," #####","    ##"," #####","######","##  ##","######"," #####"],r:["","","","","## ##","#####","### ##","##","##","##","##","##"]};
const TITEL=(()=>{ const p=[]; let x=2,n=0; for(const z of "Beim Jungen Bären"){ if(z===" "){ x+=5; continue; } const q=BU[z]; q.forEach((r,y)=>[...r].forEach((c,i)=>{ if(c==="#") p.push([x+i,y,n]); })); x+=Math.max(...q.map(r=>r.trimEnd().length))+2; n++; } return {p,w:x+1}; })();
function titel(){ const c=$("titel"),g=c.getContext("2d"); if(c.width!==TITEL.w){ c.width=TITEL.w; } g.clearRect(0,0,c.width,c.height); const y0=4, wort=n=>n<4?0:n<10?1:2, hop=n=>ruhig?0:-R(Math.max(0,sin(T*1.5-n*.42)-.86)*21);
  const Q=TITEL.p.map(([x,y,n])=>[x,y+y0+hop(n),n,y]);
  if(L.nacht) Q.forEach(q=>px(g,q[0]-1,q[1]-1,3,3,["#5a2a7c","#1f4a8c","#6a4a1c"][wort(q[2])])); else Q.forEach(q=>px(g,q[0]+1,q[1]+1,1,1,"#0f1730"));
  Q.forEach(q=>{ const w=wort(q[2]); px(g,q[0],q[1],1,1,L.nacht?(q[3]<5?["#ffc4e0","#c8f6ff","#fff2b8"]:["#ff8ac4","#6fe0ff","#ffd24a"])[w]:w===2?(q[3]<5?"#ffe28a":"#ffc940"):q[3]<5?"#ffffff":"#dbeaf6"); }); }

/* Himmel mit Gestirnen, Wolken, Vögeln; auch Flugzeug, Sternschnuppen, Silvester */
const antipp=[]; /* Tipps in den Himmel */
function himmelMal(){ const g=hg; g.drawImage(hintergrund.c,0,0);
  if(L.nacht){ /* Polarlicht-Schleier */ for(let x=0;x<W;x+=2){ const a=sin(x*.03+T*.25)*9+sin(x*.011-T*.17)*14, y=bo*.34+a, s=.5+.5*sin(x*.05+T*.6); g.globalAlpha=.05+.09*s; px(g,x,R(y),2,26,"#7a6cff"); px(g,x,R(y+8),2,12,"#5fe0d8"); } g.globalAlpha=1;
    for(let i=0;i<W*.5;i++){ const s=sin(T*(1+hash(i,3))+i); if(s>-.7){ const x=F(hash(i,1)*W), y=F(hash(i,2)*bo*.8); px(g,x,y,1,1,s>.4?"#fff6da":"#9a94d8"); if(i%17===0&&s>.75){ px(g,x-1,y,3,1,"#fff6da"); px(g,x,y-1,1,3,"#fff6da"); } } }
    const mx=R(W*.8),my=R(bo*.3); blob(g,mx,my,11,11,"#fff0c0"); blob(g,mx-3,my+2,2,2,"#e8d59a"); blob(g,mx+4,my-4,1,1,"#e8d59a"); blob(g,mx+3,my+5,2,1,"#e8d59a");
    const z=mod(T,13); if(z<.8&&!ruhig){ const n=F(T/13), x=hash(n,4)*W*.7+z*90, y=8+hash(n,5)*bo*.25+z*30; for(let k=0;k<12;k++) px(g,R(x-k*2),R(y-k*.7),2,1,k<3?"#fff":"#9a94d8"); }
  } else { const f=(L.k-7)/12.4, x=R(W*(.12+f*.76)), y=R(bo*(.46-sin(f*PI)*.18)); for(let i=0;i<8;i++){ const a=i/8*2*PI+T*.14; px(g,R(x+Math.cos(a)*(15+sin(T*2)*1)),R(y+sin(a)*(15+sin(T*2)*1)),2,2,"#ffe08a"); } blob(g,x,y,10,10,"#ffe08a"); blob(g,x,y,8,8,"#fff3c0"); }
  const wc=L.nacht?["#3a3478","#2c2864"]:[mix("#ffffff",L.u,.12),mix("#dcecf6",L.u,.4)]; for(let i=0;i<6;i++){ const s=1+(i%3)*.4, x=R(mod(hash(i,11)*(W+90)+T*(1.6+i*.5)-cam*.1,W+90)-45), y=R(bo*(.12+hash(i,12)*.32)); [[0,1,12,4,1],[-6,0,7,3,0],[6,-1,8,4,0],[0,-4,7,4,0]].forEach(q=>blob(g,x+R(q[0]*s),y+R(q[1]*s),R(q[2]*s),R(q[3]*s),wc[q[4]])); }
  if(!L.nacht){ for(let i=0;i<5;i++){ const x=R(mod(T*(11+i*.6)+i*9,W+140)-40), y=R(bo*.3+Math.abs(i-2)*5+sin(T*.8+i)*4), u=F(T*6+i)%2; px(g,x,y,2,1,"#2a3654"); px(g,x-2,y-(u?1:-1),2,1,"#2a3654"); px(g,x+2,y-(u?1:-1),2,1,"#2a3654"); } }
  /* Flugzeug */ { const x=R(W+60-mod(T*9+90,W+420)), y=R(bo*.13); px(g,x,y,11,2,L.nacht?"#6a64a8":"#f4f6fa"); px(g,x+9,y-3,2,3,L.nacht?"#6a64a8":"#c4472f"); px(g,x+4,y+2,4,1,L.nacht?"#4a4488":"#c4cad2"); if(L.nacht){ if(F(T*2)%2) px(g,x,y,1,1,"#ff5a5a"); } else { g.globalAlpha=.5; px(g,x+13,y,26,1,"#fff"); px(g,x+40,y,14,1,"#e8f2fa"); g.globalAlpha=1; } }
  /* Feuerwerk: Silvester und Neujahr abends, sonst nach einem Tipp in den Himmel */
  const d=new Date(), silv=d.getMonth()===11&&d.getDate()===31||d.getMonth()===0&&d.getDate()===1; if(L.nacht&&silv&&!ruhig&&hash(F(T*3),9)>.8&&antipp.length<4) antipp.push({x:hash(F(T*3),1)*W,y:10+hash(F(T*3),2)*bo*.4,t:T});
  for(let i=antipp.length-1;i>=0;i--){ const q=antipp[i], z=T-q.t; if(z>1.6||z<0){ antipp.splice(i,1); continue; } const e=1-Math.pow(1-z/1.6,3);
    if(L.nacht) for(let k=0;k<26;k++){ const a=k/26*2*PI, r=(k%2?24:15)*e; if(z<1.1||k%3) px(g,R(q.x+Math.cos(a)*r),R(q.y+sin(a)*r+z*z*5),z<.9?2:1,z<.9?2:1,["#ffd24a","#ff8ac4","#6fe0ff"][(k+q.t*7|0)%3]); }
    else for(let k=0;k<5;k++){ const u=F(T*12+k)%2, x=R(q.x+(k-2)*z*24), y=R(q.y-z*(16+k%2*9)); px(g,x,y,2,2,"#fff"); px(g,x-3,y-(u?2:-1),3,1,"#fff"); px(g,x+2,y-(u?2:-1),3,1,"#fff"); } } }

const FLOCKEN=Array.from({length:90},(_,i)=>[hash(i,21),hash(i,22),hash(i,23)]);
function wetter(){ const g=wg, n=Math.min(90,R(W*H/900)); for(let i=0;i<n;i++){ const [a,c,e]=FLOCKEN[i];
  if(L.z==="winter"){ const y=mod(c*H+T*(10+e*14),H), x=mod(a*W*1.3+sin(T*.7+i)*8-cam*(.6+e*.5),W+6)-3; px(g,R(x),R(y),e<.25?2:1,e<.25?2:1,L.nacht?"#fff":"#ffffff"); }
  else if(L.z==="sommer"){ if(i>9) break; const x=mod(a*BREIT+sin(T*.7+i)*20+T*3,BREIT), y=-6+c*30+sin(T*2+i)*6; if(L.nacht){ if(sin(T*1.6+i*2)>0){ pg(x,y-14,1,1,"#e8ff8a"); leuchte(x,y-14,8,.8); } } else { const o=F(T*8+i)%2, f=["#ffc940","#f28ab2","#fff"][i%3]; pw(x,y,1,3,"#22304a"); pw(x-(o?3:2),y,o?3:2,2,f); pw(x+1,y,o?3:2,2,f); } }
  else { if(i>40) break; const x=mod(a*W*1.4+T*(6+e*8)-cam,W+8)-4, y=mod(c*(bo+36)+T*(9+e*9),bo+36), q=F(T*3+i)%2; px(g,R(x+sin(T*1.7+i)*4),R(y),q?2:1,q?1:2,L.z==="herbst"?["#d9702f","#e8a83c","#b8472b"][i%3]:["#f9c9d9","#fff","#f4a8c4"][i%3]); } } }

function bild(){
  const B=boden(Math.max(90,H-bo)); schein.length=0; wg.clearRect(0,0,W,H); gg.clearRect(0,0,W,H); himmelMal();
  const still=b.still, nacht=L.d>.15;
  /* Ferne, langsamer als der Vordergrund; Funkturm mit Blinklicht */
  for(let i=0;i<2;i++){ const x=R(-cam*.32)+i*620-60; if(x<W&&x>-620){ wg.drawImage(ferne(),x,bo-124); if(nacht){ if(F(T*1.2)%2) px(gg,x+578,bo-117,2,2,"#ff5a5a"); for(let k=0;k<44;k++) if(hash(k,31)>.45) px(gg,x+(k<30?[23,89,153][k%3]+(k%5)*6:256+(k-30)*20),k<30?bo-124+[40,32,44][k%3]+F(k/5)*9:bo-124+90+(k%2)*13,3,3,"#d9a85a"); px(gg,x+574,bo-88,10,2,"#ffd98a"); } } }
  [[-8,0],[196,1],[818,2],[1000,0],[1050,1]].forEach(([x,v],i)=>da(x-4,78)&&wiege(linde(v),x,-84,i*2,1.6));
  setz(haus(),0,-140);
  /* Fenster: Licht und Leben dahinter */
  FENSTER.forEach((q,i)=>{ if(q[0]-cam>W||q[0]+q[2]<cam) return; const [x,y,w,h]=q, r=RAUM[i], l=an[r]; if(nacht&&l){ pg(x,y,w,h,"#ffd57a"); pg(x,y,w,3,"#fff0b8"); pg(x,y+h-4,w,4,"#e8a850"); if(i%3===1) leuchte(x+w/2,y+h/2,24,.3); }
    else if(!l&&!nacht) pw(x,y+2,w,h-6,"#e6d9b4"); });
  for(let r=3;r<17;r++){ if(!an[r]||hash(r,40)<.35) continue; const e=r<10?0:1, x0=474+((r-3)%7)*45, y=-80+e*43, z=mod(T*(3+hash(r,41)*5)+r*31,64), xx=x0+(z<32?z:64-z)-1, h=F(T*2+r)%5?0:1, P=nacht?pg:pw; for(let j=0;j<3;j++){ const a=Math.max(xx,x0+j*12), c=Math.min(xx+6,x0+j*12+11); if(c>a){ P(a,y+10-h,c-a,5,nacht?"#8a5a3a":"#3a4a5c"); } const a2=Math.max(xx-1,x0+j*12), c2=Math.min(xx+8,x0+j*12+11); if(c2>a2) P(a2,y+15-h,c2-a2,9+h,nacht?"#a06a40":"#445668"); } }
  /* Uhr mit echter Zeit */ { const x=136,y=-23,z=(a,l,c)=>{ for(let i=0;i<=l;i++) (nacht?pg:pw)(x+sin(a)*i,y-Math.cos(a)*i,1,1,c); }; const cx=R(x-cam),cy=R(bo+y); if(cx>-20&&cx<W+20){ blob(wg,cx,cy,11,11,"#22304a"); blob(nacht?gg:wg,cx,cy,9,9,nacht?"#ffe9ad":"#fff"); for(let i=0;i<12;i++){ const a=i/6*PI; (nacht?pg:pw)(x+sin(a)*8,y-Math.cos(a)*8,1,1,"#22304a"); } z((L.h%12)/6*PI,4,"#c4472f"); z((L.h%1)*2*PI,7,"#22304a"); if(nacht) leuchte(x,y,26,.5); } }
  /* Eingang: Schiebetür öffnet, wenn jemand vorbeikommt */ { const nah=KINDER.some(k=>Math.abs(k.x-295)<26&&k.y<28), Z=bild.tuer=klemm((bild.tuer||0)+(nah?.12:-.08),0,1), o=R(Z*9); if(nacht) for(let i=0;i<6;i++){ pg(258+i*13,-36,11,34,i===2||i===3?"#ffe9b0":"#e8b868"); pg(258+i*13,-36,11,3,"#fff4d0"); } pw(284,-36,24,34,"#ffe9b0"); if(nacht) pg(284,-36,24,34,"#fff0c0"); [[284-o,0],[296+o,1]].forEach(q=>{ pw(q[0],-36,12,34,"#23364a"); if(nacht) gg.clearRect(R(q[0]-cam),bo-36,12,34); (nacht?pg:pw)(q[0]+1,-35,10,32,nacht?"#f2c878":"#9cc4d2"); (nacht?pg:pw)(q[0]+(q[1]?1:9),-20,1,7,"#8a5a2c"); }); if(nacht) leuchte(296,-12,64,.75); }
  /* Wandelgang innen */ if(nacht) for(let i=0;i<5;i++){ pg(341+i*26,-32,8,26,"#f2c878"); pg(350+i*26,-32,9,26,"#f2c878"); if(i%2) leuchte(350+i*26,-16,30,.35); }
  if(L.z==="winter"){ /* Lichterkette am Vordach und Wandelgang */ for(let i=0;i<34;i++){ const x=250+i*6.5, y=-39+R(Math.abs(sin(i*.62))*3), c=["#ffd24a","#ff7a6a","#7ad8ff","#9aff9a"][i%4], h=(i+F(T*2))%4!==0; (nacht?pg:pw)(x,y,2,2,h?c:shade(c,-.45)); if(nacht&&h&&i%4===0) leuchte(x,y,10,.5); } }
  wg.drawImage(B,-cam,bo);
  /* Fahnen */ [404,424,444].forEach((x,i)=>{ pw(x,-104,2,106,"#d4dae0"); pw(x+1,-104,1,106,"#8e96a0"); pw(x-1,-106,4,2,"#f2b61f"); for(let k=0;k<15;k++){ const d=R(sin(T*4.4-k*.45+i)*1.6*(k/15)); pw(x+2+k,-102+d,1,11,k%5===4?shade(flagge[i],-.15):flagge[i]); } });
  [[458,0],[556,1],[676,2],[758,0],[12,1]].forEach(([x,v],i)=>da(x-4,58)&&wiege(birke(v),x,-88,i,2.2)); [[212,0],[70,1],[604,1],[720,0],[960,0]].forEach(q=>da(q[0],46)&&setz(busch(q[1]),q[0],-12));
  /* Eichhörnchen klettert an der Birke, nachts streift der Fuchs */ if(L.nacht){ const z=mod(T*16,1500); setz(fuchs(F(T*7)%2),z-60,3); } else { const z=mod(T,22); if(z<9){ const x=486+z*9; setz(hoernchen(F(T*7)%2),x,-3-R(Math.abs(sin(T*9))*2)); } }
  if(L.z==="winter"&&da(224,26)) setz(schneemann(),224,-22);
  if(!wach()) baerMal();
  /* Stillstand: Eingang zur U0 steigt aus dem Pflaster */ if(b.u>0){ const h=R(48*b.u), x=R(BAER+30-cam), y=bo+22; [wg,gg].forEach((g,i)=>{ if(i) g.globalCompositeOperation="destination-out"; g.drawImage(zeichenU(),0,0,50,h,x,y-h,50,h); g.globalCompositeOperation="source-over"; }); }
  /* Leute, von hinten nach vorn */
  const Z=[]; const tanz=b.a===1&&wach()&&!ruhig&&UT-b.t>.6, th=i=>tanz?R(Math.abs(sin(T*7+i))*6):0;
  KINDER.forEach((k,i)=>{ if(k.x<cam-20||k.x>cam+W+20) return; Z.push([k.y,()=>kind(k,k.x,k.y,tanz?F(T*3+i)%4:k.v>0?2:3,ruhig||still>.5?i%2:F(T*(4+Math.abs(k.v)*.1)+k.p)%2,th(i))]); });
  /* Seilspringen */ { const [a,c,m]=fest, w=T*5.2, s=sin(w), y=18, h=Math.max(0,R(-sin(w+.5)*7)); const seil=()=>{ for(let i=0;i<=44;i++){ const f=i/44; pw(543+i,y-10-R(s*sin(f*PI)*(s>0?20:9)),1,1,"#f4f1ea"); } }; Z.push([y-.2,()=>{ if(Math.cos(w)>0) seil(); }],[y,()=>{ kind(a,a.x,y,2,F(T*2)%2,th(1)); kind(c,c.x,y,3,F(T*2)%2,th(2)); kind(m,m.x,y,0,h>1?1:0,h); }],[y+.2,()=>{ if(Math.cos(w)<=0) seil(); }]); }
  /* Ballspiel */ { const [,,,a,c]=fest, z=mod(T*.8,2), f=z<1?z:2-z, y=26; Z.push([y,()=>{ kind(a,a.x,y,2,z<.15?1:0,th(3)); kind(c,c.x,y,3,z>1&&z<1.15?1:0,th(4)); const x=R(a.x+10+f*(c.x-a.x-20)-cam), q=R(bo+y-4-sin(f*PI)*17); schatten(x+cam,y,3); blob(wg,x,q,3,3,"#c4472f"); px(wg,x-1,q-2,2,2,"#fff"); px(wg,x-3,q,7,1,"#f4e6d4"); }]); }
  /* Hüpfkästchen */ { const k=fest[5], z=mod(T*1.7,16), n=z<7?z:z<8?7:z<15?15-z:0, f=n-F(n); Z.push([25,()=>kind(k,664+n*11,26,z<8?2:3,f>.1?1:0,R(sin(f*PI)*7))]); }
  /* Katze, Tauben */ Z.push([12,()=>{ schatten(341,16,6); setz(katze(mod(T,4.3)<.2?1:0,F(T*1.5)%2),331,2); }]);
  if(!L.nacht) for(let i=0;i<5;i++){ const x0=300+i*17+hash(i,51)*9, y0=30+hash(i,52)*8, fl=T-(bild.schreck||-99), z=fl-i*.07; if(z>0&&z<7){ const p=Math.min(1,z/2.2), r=Math.max(0,(z-4.6)/2.4), q=weich(p)*(1-weich(Math.min(1,r))); if(q>.01){ setz(taube(2+F(T*11+i)%2),x0+q*(70+i*12),y0-8-q*(bo*.62+i*5)); continue; } } Z.push([y0,()=>setz(taube(sin(T*2.1+i*2.4)>.2&&F(T*3+i)%2?1:0),x0+R(sin(T*.3+i)*5),y0-8)]); }
  Z.sort((a,c)=>a[0]-c[0]).forEach(q=>q[1]());
  if(wach()) baerMal(); /* wach steht er vor allen anderen */
  /* Zebraschilder, Verkehr */ [850,986].forEach(x=>da(x,12)&&setz(teil("zebra",12,34,(P)=>{ P(5,11,2,23,"#8a8e98"); P(0,0,12,12,"#2f62b8"); P(0,0,12,1,"#6a96dc"); for(let i=0;i<8;i++) P(5-(i>>1),2+i,(i>>1)*2+2,1,"#fff"); P(5,4,2,2,"#23264a"); P(5,6,2,3,"#23264a"); }),x,6));
  const spur=(f,v,t0,per,y,l)=>{ const s=v>0?mod(T*v+t0,per)-120:BREIT+60-mod(-T*v+t0,per); if(s<cam-110||s>cam+W+10) return; const c=f(), x=R(s-cam), yy=R(bo+y-c.height+(F(T*7)%9===0?1:0)); [wg,gg].forEach((g,i)=>{ g.save(); if(v<0){ g.translate(2*x+c.width,0); g.scale(-1,1); } if(i) g.globalCompositeOperation="destination-out"; g.drawImage(c,x,yy); g.restore(); }); if(nacht&&l){ const q=v>0?s+c.width:s; leuchte(q+(v>0?10:-10),y-9,30,.8); if(l>1) for(let i=0;i<8;i++) px(gg,x+(v<0?c.width-15-i*11:5+i*11),yy+5,10,11,"#ffe09a"); } };
  spur(()=>auto("#4a7ac8"),-46,300,1500,STRASSE+12,1); spur(()=>auto("#c4574a"),-38,1080,1500,STRASSE+12,1); spur(()=>rad(F(T*5)%2),27,700,1460,STRASSE+17,1); spur(doppeldecker,40,760,1700,STRASSE+32,2);
  wetter();
  for(let i=teilchen.length-1;i>=0;i--){ const p=teilchen[i]; if(p.h) [[0,0,2,2],[3,0,2,2],[0,1,5,2],[1,3,3,1],[2,4,1,1]].forEach(q=>pg(p.x+q[0],p.y+q[1],q[2],q[3],p.c)); else if(p.n){ pg(p.x,p.y,1,7,p.c); pg(p.x+1,p.y,3,2,p.c); pg(p.x-3,p.y+5,4,3,p.c); } else pw(p.x,p.y,p.s,p.s,p.c); }
  /* Zusammensetzen: Umgebungslicht auf die Welt, Himmel dahinter, Leuchtendes darüber */
  const g=sg; g.globalCompositeOperation="copy"; g.drawImage(welt,0,0); if(L.t!=="#ffffff"){ g.globalCompositeOperation="multiply"; g.fillStyle=L.t; g.fillRect(0,0,W,H); g.globalCompositeOperation="destination-in"; g.drawImage(welt,0,0); }
  g.globalCompositeOperation="destination-over"; g.drawImage(himmel,0,0); g.globalCompositeOperation="source-over"; g.drawImage(glut,0,0);
  if(nacht||schein.length){ g.globalCompositeOperation="lighter"; const s=glowSprite(); schein.forEach(([x,y,r,a])=>{ if(x<-r||x>W+r) return; g.globalAlpha=Math.min(1,a*(nacht?L.d:1)*.8); g.drawImage(s,R(x-r),R(y-r),r*2,r*2); }); g.globalAlpha=1; g.globalCompositeOperation="source-over"; }
  /* Stillstand: alles wird grau, nur Bär und Eingang behalten Farbe */
  if(still>0){ g.globalCompositeOperation="saturation"; g.globalAlpha=still; g.fillStyle="#808080"; g.fillRect(0,0,W,H); g.globalAlpha=1; g.globalCompositeOperation="source-over"; if(wach()&&UT-b.t>.5){ g.drawImage(baer({a:1,re:1,k:2}),R(BAER-22-cam),bo-34); const h=R(48*b.u); if(h) g.drawImage(zeichenU(),0,0,50,h,R(BAER+30-cam),bo+22-h,50,h); g.globalCompositeOperation="lighter"; g.globalAlpha=.5*b.u; g.drawImage(glowSprite(),R(BAER+55-cam)-45,bo-50,90,90); g.globalAlpha=1; g.globalCompositeOperation="source-over"; } }
}

/* Unsichtbare Knöpfe folgen Bär und Eingang; Sprechblase bleibt im Bild */
let lage="";
function knoepfe(){ const x=R((BAER-cam)*ps), y=bo*ps, k=[x,y,ps,b.u>0].join(); if(k===lage) return; lage=k;
  $("baer").style.cssText="left:"+(x-20*ps)+"px;top:"+(y-34*ps)+"px;width:"+40*ps+"px;height:"+50*ps+"px";
  $("eingang").style.cssText="left:"+(x+30*ps)+"px;top:"+(y-26*ps)+"px;width:"+50*ps+"px;height:"+48*ps+"px";
  const e=$("blase"), vw=document.documentElement.clientWidth, h=Math.min(135,(vw-24)/2)+8, bx=klemm(x,h,vw-h); e.style.left=bx+"px"; e.style.top=y-42*ps+"px"; e.style.setProperty("--spitze",klemm(50+(x-bx)/(2*h)*100,6,94)+"%"); }

/* ---------- Schleife ---------- */
let alt=0, tz=0;
function lauf(n){ requestAnimationFrame(lauf); if(n-alt<30) return; const dt=alt?Math.min(.06,(n-alt)/1000):0; alt=n;
  if(!zieht&&Math.abs(schwung)>.05){ cam=ziel=klemm(cam-schwung,0,Math.max(0,BREIT-W)); schwung*=.92; schmutzig=true; } else if(cam!==ziel){ cam+=(ziel-cam)*Math.min(1,dt*2.6); if(Math.abs(cam-ziel)<.6) cam=ziel; schmutzig=true; }
  const echt=cam;
  if(!ruhig){ UT+=dt; const st=b.a===3&&wach()&&UT-b.t>1; b.still=klemm(b.still+(st?dt*2:-dt*2),0,1); b.u=klemm(b.u+(st&&UT-b.t>1.8?dt:-dt*1.6),0,1); T+=dt*(1-b.still);
    KINDER.forEach(k=>{ k.x=mod(k.p+T*k.v,BREIT+60)-30; }); for(let i=teilchen.length-1;i>=0;i--){ const p=teilchen[i]; p.l-=dt; if(p.l<=0){ teilchen.splice(i,1); continue; } p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=p.g*dt; } if(b.a>=0&&!wach()) ende(); }
  else { b.still=0; b.u=b.a===3&&wach()?1:0; if(!schmutzig) return; KINDER.forEach(k=>{ k.x=mod(k.p+T*k.v,BREIT+60)-30; }); }
  cam=R(echt); bild(); knoepfe(); cam=echt; if(tz++%2===0||schmutzig) titel(); schmutzig=false; if(!lauf.erst){ lauf.erst=1; performance.mark("bild"); } }

/* ---------- Bedienung ---------- */
let zieht=null, weit=0;
const frei=e=>!(e.target.closest&&e.target.closest("a,.fach,.schalter,footer,.titel"));
addEventListener("pointerdown",e=>{ if(!frei(e)||e.button) return; zieht={x:e.clientX,y:e.clientY,id:e.pointerId}; weit=0; schwung=0; });
addEventListener("pointermove",e=>{ if(!zieht||e.pointerId!==zieht.id) return; const d=(e.clientX-zieht.x)/ps; zieht.x=e.clientX; weit+=Math.abs(d); if(weit<3) return; cam=ziel=klemm(cam-d,0,Math.max(0,BREIT-W)); schwung=ruhig?0:d; schmutzig=true; });
addEventListener("pointercancel",()=>{ zieht=null; });
addEventListener("pointerup",e=>{ if(!zieht) return; zieht=null; if(weit>=3||e.target.closest("button")) return; tipp(e.clientX/ps+cam,e.clientY/ps-bo); });
function tipp(x,y){ if(ruhig){ return; } const k=KINDER.concat(fest).map(q=>[q,Math.hypot((q.x)-x,(q.y||20)-12-y)]).sort((a,c)=>a[1]-c[1])[0];
  if(k[1]<16){ k[0].s=T; funken(k[0].x,(k[0].y||20)-20,5,["#ff6f8f","#ffb0c0"],{h:1,g:-10,l:.9}); return; }
  const f=FENSTER.findIndex(q=>x>=q[0]-1&&x<=q[0]+q[2]+1&&y>=q[1]-1&&y<=q[1]+q[3]+1); if(f>=0){ an[RAUM[f]]=!an[RAUM[f]]; return; }
  if(y>18&&x>270&&x<400&&!L.nacht){ bild.schreck=T; return; }
  const bi=[458,556,676,758,12].find(q=>x>q+6&&x<q+44&&y>-88&&y<-20); if(bi!==undefined){ funken(x,y,16,L.z==="winter"?["#fff","#e4eefa"]:L.z==="herbst"?["#d9a032","#c9702b"]:["#93bd5a","#c4dc7a"],{g:30}); return; }
  if(y<-60) antipp.push({x:x-cam,y:y+bo,t:T}); else funken(x,y,10,["#ffc940","#fff","#f28ab2"]); }
$("baer").addEventListener("click",()=>{ if(weit<3) baerTipp(); weit=0; });
$("eingang").addEventListener("click",()=>{ const z=[...document.querySelectorAll('.spiel[data-modul^="geisterlinie"]')]; if(!z.length) return; z.forEach(a=>{ a.classList.remove("ruf"); void a.offsetWidth; a.classList.add("ruf"); setTimeout(()=>a.classList.remove("ruf"),3000); }); z[0].scrollIntoView({block:"nearest",behavior:ruhig?"auto":"smooth"}); z[0].focus({preventScroll:true}); });
const dk=$("design"), pk=$("ruhe"), namen=()=>{ dk.setAttribute("aria-pressed",String(THEMA.dunkel)); dk.title=THEMA.dunkel?"Helles Design":"Dunkles Design"; pk.classList.toggle("aus",ruhig); pk.setAttribute("aria-label",ruhig?"Bewegung starten":"Bewegung anhalten"); pk.title=pk.getAttribute("aria-label"); };
dk.addEventListener("click",()=>{ THEMA.wechseln(); namen(); neu(); });
pk.addEventListener("click",()=>{ ruhig=!ruhig; if(b.a>=0){ clearTimeout(baerTipp.z); ende(); } namen(); schmutzig=true; });
document.addEventListener("keydown",e=>{ if(e.key==="ArrowLeft"||e.key==="ArrowRight"){ ziel=klemm(ziel+(e.key==="ArrowLeft"?-60:60),0,Math.max(0,BREIT-W)); if(ruhig) cam=ziel; schmutzig=true; } });

/* ---------- Zeichen in den Kacheln ---------- */
const ZEICHEN={
  malora(P,g){ P(2,8,22,16,"#1b1e3c"); for(let j=0;j<3;j++) for(let i=0;i<4;i++){ P(4+i*5,10+j*5,4,4,j*4+i<9?"#ffc24b":"#4c5185"); if(j*4+i<9) P(4+i*5,10+j*5,2,2,"#fff0c4"); } g.drawImage(glim(2,0),3,-3); },
  geisterlinie(P,g){ P(1,3,16,16,"#17306a"); P(2,4,14,14,"#2f62c0"); [[5,6,2,8],[11,6,2,8],[6,13,6,3]].forEach(q=>P(q[0],q[1],q[2],q[3],"#fff")); blob(g,18,18,6,5,"#e8853a"); P(13,10,3,4,"#e8853a"); P(20,10,3,4,"#e8853a"); blob(g,18,20,3,2,"#ffe2b0"); P(15,16,2,2,"#22304a"); P(20,16,2,2,"#22304a"); },
  geisterlinie2(P,g){ P(1,3,16,16,"#17306a"); P(2,4,14,14,"#2f62c0"); [[5,6,2,8],[11,6,2,8],[6,13,6,3]].forEach(q=>P(q[0],q[1],q[2],q[3],"#fff")); blob(g,18,16,6,7,"#8fdcf4"); blob(g,17,15,4,5,"#d8f4ff"); P(17,12,2,5,"#2b62a8"); P(17,16,4,2,"#2b62a8"); P(12,23,13,2,"#5fb8dc"); },
  bau(P){ P(6,3,3,21,"#e4a53a"); P(2,3,21,3,"#e4a53a"); P(2,6,4,4,"#8a8e98"); for(let y=7;y<23;y+=4) P(6,y,3,1,"#9c6a1c"); P(19,6,1,6,"#dfe4ee"); P(15,12,9,8,"#c4472f"); P(15,12,9,1,"#e8775f"); P(17,15,5,1,"#fff"); P(2,24,22,1,"#b98d5f"); }
};
function zeichen(){ document.querySelectorAll("canvas[data-zeichen]").forEach(c=>{ const g=c.getContext("2d"), f=ZEICHEN[c.dataset.zeichen]||ZEICHEN.malora; f((x,y,w,h,q)=>px(g,x,y,w,h,q),g); }); }

/* Erst die Seite zeigen, dann die Szene zeichnen */
requestAnimationFrame(()=>setTimeout(()=>{ licht(); zeichen(); groesse(); namen(); lauf(performance.now());
  addEventListener("resize",groesse); addEventListener("scroll",()=>{ schmutzig=true; },{passive:true}); reduziert.addEventListener("change",()=>{ ruhig=reduziert.matches; namen(); schmutzig=true; });
  /* Uhr und Tageslicht nachführen */ setInterval(()=>{ if(document.hidden) return; const a=L.t+L.o+L.z; licht(); if(a!==L.t+L.o+L.z){ teile={}; hintergrund(); } schmutzig=true; },60000);
  performance.mark("szene"); },0));
})();
