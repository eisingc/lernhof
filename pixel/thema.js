/* Helles oder dunkles Design. Läuft im Kopf der Seite, damit nichts aufblitzt.
   Ohne eigene Wahl gilt die Einstellung des Geräts, nachts immer dunkel. */
"use strict";
const THEMA=(()=>{
  const KEY="lernhof-design", wurzel=document.documentElement;
  let wahl=null; try{ wahl=localStorage.getItem(KEY); }catch(e){}
  const h=new Date().getHours();
  let dunkel=wahl?wahl==="dunkel":matchMedia("(prefers-color-scheme:dark)").matches||h>=20||h<6;
  const zeigen=()=>wurzel.classList.toggle("dunkel",dunkel);
  zeigen();
  return {
    get dunkel(){ return dunkel; },
    wechseln(){ dunkel=!dunkel; zeigen(); try{ localStorage.setItem(KEY,dunkel?"dunkel":"hell"); }catch(e){} return dunkel; }
  };
})();
