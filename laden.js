/* Meldet den Service Worker an und lässt nach dem Laden die Module aus module.js im Hintergrund holen (siehe sw.js) */
"use strict";
(()=>{
if(!("serviceWorker" in navigator)) return;
const los=()=>setTimeout(()=>{ const n=navigator.connection, sparen=n&&(n.saveData||/2g/.test(n.effectiveType||""));
  const L=[location.href,...performance.getEntriesByType("resource").map(r=>r.name)];
  if(!sparen&&typeof MODULE!=="undefined") MODULE.forEach(m=>L.push(new URL(m.link,location.href).href));
  navigator.serviceWorker.register("sw.js").then(()=>navigator.serviceWorker.ready).then(r=>r.active.postMessage(L)).catch(()=>{}); },300);
document.readyState==="complete"?los():addEventListener("load",los);
})();
