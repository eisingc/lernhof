#!/usr/bin/env node
/* Macht gebaute Module schnell. Nach jedem Ersetzen eines Moduls ausführen:  node werkzeuge/schnell.mjs
   1. Knöpfe erscheinen vor dem ersten Canvas-Bild   2. Szenenwechsel blendet zügiger ab
   3. Modul wird auf dem Gerät vorgehalten (sw.js)   4. Skript-Prüfsumme in der CSP wird neu berechnet
   Mehrfaches Ausführen ändert nichts. Mit --pruefen wird nur geprüft, nicht geschrieben. */
import fs from "node:fs";
import path from "node:path";
import {createHash} from "node:crypto";
import {fileURLToPath} from "node:url";
const wurzel=path.join(path.dirname(fileURLToPath(import.meta.url)),".."), pruefen=process.argv.includes("--pruefen");
const GEIST=[
  ['initBild(); eingaben(); $("hmenu").onclick','$("hmenu").onclick'],
  ['titel(); requestAnimationFrame(bildFolge); }\nlos();','titel(); /* erst die Knöpfe zeigen, dann Shader und Bild vorbereiten */ requestAnimationFrame(()=>setTimeout(()=>{ initBild(); eingaben(); /* Titelfiguren einzeln zeichnen, damit Antippen sofort wirkt */ const L=[()=>DING.turm(),()=>DING.zugwagen(),...[0,10,20,30,6,25].map(i=>()=>wesen(i,0,32,false))]; const w=()=>{ const f=L.shift(); if(!f||!TITEL.z&&SZ!==TITEL) return requestAnimationFrame(bildFolge); f(); setTimeout(w); }; w(); })); }\nlos();'],
  ['BL.t+=dt*2.4;','BL.t+=dt*(BL.mitte?4:2.4);']];
const MODULE=[
  {datei:"malora/index.html",sw:"../sw.js",tausch:[['resize(); title(); requestAnimationFrame(frame);','resize(); title(); /* erst die Knöpfe zeigen, dann das Bild */ requestAnimationFrame(()=>setTimeout(()=>requestAnimationFrame(frame)));']]},
  {datei:"geisterlinie/2-4/index.html",sw:"../../sw.js",tausch:GEIST},
  {datei:"geisterlinie/5-6/index.html",sw:"../../sw.js",tausch:GEIST}];
const anmelden=sw=>'/* Vorhalten auf dem Gerät */ if("serviceWorker" in navigator) addEventListener("load",()=>setTimeout(()=>navigator.serviceWorker.register("'+sw+'").then(()=>navigator.serviceWorker.ready).then(r=>r.active.postMessage([location.href])).catch(()=>{}),1500));\n';
let fehler=0;
for(const m of MODULE){ const p=path.join(wurzel,m.datei), alt=fs.readFileSync(p,"utf8"); let h=alt; const klage=t=>{ fehler=1; console.error(m.datei+": "+t); };
  for(const [a,n] of m.tausch){ if(h.includes(n)&&(!h.includes(a)||n.includes(a))) continue; if(h.split(a).length!==2){ klage("Stelle nicht eindeutig gefunden: "+a.slice(0,60)); continue; } h=h.replace(a,()=>n); }
  const an=anmelden(m.sw), ende=h.lastIndexOf("})();\n</script>"); if(ende<0) klage("Skriptende nicht gefunden"); else if(!h.includes(an)) h=h.slice(0,ende)+an+h.slice(ende);
  if(!h.includes("worker-src")) h=h.replace("; style-src","; worker-src 'self'; style-src");
  const s=h.match(/<script>([\s\S]*?)<\/script>/g)||[]; if(s.length!==1) klage("genau ein Skript erwartet, gefunden: "+s.length); else { const sum=createHash("sha256").update(s[0].slice(8,-9)).digest("base64"); h=h.replace(/script-src 'sha256-[^']+'/,()=>"script-src 'sha256-"+sum+"'"); if(!h.includes(sum)) klage("CSP nicht gefunden"); }
  if(h===alt) console.log(m.datei+": unverändert"); else if(pruefen) klage("muss noch bearbeitet werden (node werkzeuge/schnell.mjs)"); else if(!fehler){ fs.writeFileSync(p,h); console.log(m.datei+": bearbeitet"); } }
process.exit(fehler);
