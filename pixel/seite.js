/* Baut die Modulkarten und die Links für Lehrkräfte aus module.js */
"use strict";
(()=>{
const el=(t,k,x)=>{ const e=document.createElement(t); if(k) e.className=k; if(x) e.textContent=x; return e; };
const bild=n=>{ const c=el("canvas"); c.dataset.bild=n; c.setAttribute("aria-hidden","true"); return c; };
const ziel=document.getElementById("faecher");
if(ziel){ const leer=[]; FAECHER.forEach(f=>{ const m=MODULE.filter(x=>x.fach===f.id); if(!m.length){ leer.push(f); return; } const s=el("section","fach"),h=el("h2","",f.ort); h.id=f.id; h.tabIndex=-1; s.append(h); m.forEach(x=>{ const a=el("article","karte modul"),d=el("div"),l=el("a","start",x.knopf); l.href=x.link; d.append(el("h3","",x.name),el("p","",x.text),l); a.append(bild(x.bild),d); s.append(a); }); ziel.append(s); });
  if(leer.length){ const z=el("div","zwei"); leer.forEach(f=>{ const s=el("section","fach"),h=el("h2","",f.ort),a=el("div","karte bau"); h.id=f.id; h.tabIndex=-1; a.append(bild(f.id),el("p","","Hier wird noch gebaut.")); s.append(h,a); z.append(s); }); ziel.append(z); } }
const lehr=document.getElementById("module");
if(lehr) MODULE.forEach(m=>{ lehr.append(el("h2","",m.name)); lehr.append(el("p","","Jahrgangsstufen "+m.lehr.klasse+". "+m.lehr.thema+".")); const u=el("ul","links"); m.lehr.start.forEach(([t,h])=>{ const li=el("li"),a=el("a","",t),b=el("button","","Link kopieren"); a.href=h; b.type="button"; b.addEventListener("click",()=>{ const url=new URL(h,location.href).href; const gut=()=>{ b.textContent="Kopiert"; setTimeout(()=>b.textContent="Link kopieren",1800); }; navigator.clipboard?navigator.clipboard.writeText(url).then(gut,()=>prompt("Link:",url)):prompt("Link:",url); }); li.append(a,b); u.append(li); }); lehr.append(u); });
})();
