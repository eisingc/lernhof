/* Pixelstreifen oben auf den Textseiten: Kinder laufen über die Wiese */
"use strict";
(()=>{
const c=document.querySelector("canvas.streifen"); if(!c) return;
const ruhig=matchMedia("(prefers-reduced-motion:reduce)"), dunkel=THEMA.dunkel;
const KINDER=[[{skin:4,hair:4,hc:0,cloth:1},15,0],[{skin:1,hair:5,hc:4,cloth:3},-12,80],[{skin:2,hair:6,hc:1,cloth:2,roll:1},20,150],[{skin:0,hair:3,hc:4,cloth:5},-17,230]];
const mod=(x,n)=>((x%n)+n)%n; let t=6,alt=0;
function mal(){
  const W=c.width=Math.ceil(c.clientWidth/3), H=c.height=Math.ceil(c.clientHeight/3), g=c.getContext("2d");
  px(g,0,0,W,H,dunkel?"#171a44":"#79bfe6");
  if(dunkel){ const r=rng(5); for(let i=0;i<W/6;i++) px(g,r()*W|0,r()*(H-14)|0,1,1,Math.sin(t*2+i)>-.5?"#fff6da":"#6a70a8"); }
  else for(let i=0;i<4;i++){ const x=Math.round(mod(i*W/4+t*3,W+50)-25), y=9+(i%2)*7; blob(g,x,y+1,11,3,"#dcecf6"); blob(g,x+3,y-1,7,3,"#fff"); }
  px(g,0,H-9,W,9,dunkel?"#2a4a4c":"#68a84f"); px(g,0,H-9,W,1,dunkel?"#3c6462":"#8fc46a");
  KINDER.forEach(([o,v,p],i)=>{ const x=Math.round(mod(p*1.3+t*v,W+40)-30); g.drawImage(person(Object.assign({lamp:dunkel},o),v>0?2:3,ruhig.matches?0:Math.floor(t*5+i)%2),x,H-28);
    if(dunkel){ g.globalCompositeOperation="lighter"; g.globalAlpha=.5; g.drawImage(glowSprite(),x+(v>0?16:4)-20,H-29,40,40); g.globalAlpha=1; g.globalCompositeOperation="source-over"; } });
}
function lauf(n){ if(!ruhig.matches) requestAnimationFrame(lauf); if(n-alt<33) return; t+=alt?Math.min(.05,(n-alt)/1000):0; alt=n; mal(); }
requestAnimationFrame(lauf); addEventListener("resize",mal);
})();
