/* Baut die Fachkacheln der Startseite und die Links für Lehrkräfte aus module.js */
"use strict";
(()=>{
const el=(t,k,x)=>{ const e=document.createElement(t); if(k) e.className=k; if(x) e.textContent=x; return e; };
const bild=n=>{ const c=el("canvas"); c.width=c.height=26; c.dataset.zeichen=n; c.setAttribute("aria-hidden","true"); return c; };

const faecher=document.getElementById("faecher");
if(faecher) FAECHER.forEach(f=>{
  const module=MODULE.filter(m=>m.fach===f.id), s=el("section","fach "+f.id), h=el("h2","",f.name);
  h.id="fach-"+f.id; s.setAttribute("aria-labelledby",h.id); s.append(h);
  if(!module.length){ const p=el("p","bau"); p.append(bild("bau"),el("span","","Hier wird noch gebaut.")); s.append(p); faecher.append(s); return; }
  const ul=el("ul","spiele");
  module.forEach(m=>{
    const li=el("li"), a=el("a","spiel"), t=el("span"), [name,zusatz]=m.name.split(" – ");
    a.href=m.link; a.title=m.text; a.dataset.modul=m.bild; t.append(el("strong","",name)); if(zusatz) t.append(el("small","",zusatz));
    a.append(bild(m.bild),t); li.append(a); ul.append(li);
  });
  s.append(ul); faecher.append(s);
});

const lehr=document.getElementById("module");
if(lehr) MODULE.forEach(m=>{
  const u=el("ul","links");
  m.lehr.start.forEach(([t,h])=>{
    const li=el("li"), a=el("a","",t), b=el("button","","Link kopieren"); a.href=h; b.type="button";
    b.addEventListener("click",()=>{
      const url=new URL(h,location.href).href, gut=()=>{ b.textContent="Kopiert"; setTimeout(()=>b.textContent="Link kopieren",1800); };
      navigator.clipboard?navigator.clipboard.writeText(url).then(gut,()=>prompt("Link:",url)):prompt("Link:",url);
    });
    li.append(a,b); u.append(li);
  });
  lehr.append(el("h2","",m.name),el("p","","Jahrgangsstufen "+m.lehr.klasse+". "+m.lehr.thema+"."),u);
});
})();
