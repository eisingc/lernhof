/* Hält die Seiten des Lernhofs auf dem Gerät vor, damit sie ohne Wartezeit öffnen.
   Regel: sofort aus dem Speicher antworten, im Hintergrund nach einer neuen Fassung sehen.
   Eine Änderung an der Seite erscheint deshalb beim übernächsten Aufruf. Keine Versionsnummer zu pflegen. */
"use strict";
const LAGER="lernhof-1", WURZEL=new URL("./",self.location).href;
const schluessel=u=>{ const x=new URL(u,WURZEL); x.search=""; x.hash=""; if(x.pathname.endsWith("/index.html")) x.pathname=x.pathname.slice(0,-10); return x.href; };
const eigen=u=>schluessel(u).startsWith(WURZEL);
/* Umgeleitete Antworten darf der Browser für Seitenaufrufe nicht wiederverwenden */
const taugt=r=>r.ok&&r.type==="basic"&&!r.redirected;
async function ablegen(u,r){ if(taugt(r)) await (await caches.open(LAGER)).put(schluessel(u),r); }
async function auffrischen(u){ try{ const k=schluessel(u); await ablegen(k,await fetch(k,{cache:"no-cache"})); }catch(e){} }
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil((async()=>{ for(const n of await caches.keys()) if(n.startsWith("lernhof-")&&n!==LAGER) await caches.delete(n); await self.clients.claim(); })()));
self.addEventListener("fetch",e=>{ const q=e.request; if(q.method!=="GET"||!eigen(q.url)) return;
  const da=caches.open(LAGER).then(c=>c.match(schluessel(q.url)));
  e.respondWith(da.then(async r=>{ if(r) return r; const n=await fetch(q); if(taugt(n)) e.waitUntil(ablegen(q.url,n.clone())); return n; }));
  e.waitUntil(da.then(r=>r&&auffrischen(q.url)).catch(()=>{})); });
/* Seiten melden, was vorgehalten werden soll; nacheinander, damit das Spiel Vorrang behält */
self.addEventListener("message",e=>{ if(!Array.isArray(e.data)) return; e.waitUntil((async()=>{ const c=await caches.open(LAGER); for(const u of e.data){ if(typeof u!=="string"||!eigen(u)||await c.match(schluessel(u))) continue; try{ await ablegen(u,await fetch(schluessel(u))); }catch(f){} } })()); });
