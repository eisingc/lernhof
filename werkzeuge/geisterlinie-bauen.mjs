#!/usr/bin/env node
/* Baut beide Ausgaben der Geisterlinie aus geisterlinie/quelle/:  node werkzeuge/geisterlinie-bauen.mjs
   Jede Ausgabe bekommt nur ihre eigenen Aufgabentexte. Danach laufen die Beschleunigungen aus schnell.mjs. */
import fs from "node:fs";
import path from "node:path";
import {execFileSync} from "node:child_process";
import {fileURLToPath} from "node:url";
const hier=path.dirname(fileURLToPath(import.meta.url)), wurzel=path.join(hier,".."), quelle=path.join(wurzel,"geisterlinie/quelle");
const lies=n=>fs.readFileSync(path.join(quelle,n),"utf8").trimEnd();
const kern=fs.readFileSync(path.join(quelle,"spiel.html"),"utf8");
for(const [ed,jg,titel] of [[1,"2-4","Geisterlinie U0: Textaufgaben mit Zahlen im Kiez"],[2,"5-6","Geisterlinie U0: Textaufgaben mit großen Zahlen und Kommas"]]){
  let h=kern.replace("const ED={ED};",()=>"const ED="+ed+";").replace("{TITEL}",()=>titel).replace(/^\/\*@ (\S+) \*\/$/gm,(_,n)=>lies(n.replace("{JG}",jg)));
  const rest=/\/\*@ |\{TITEL\}|const ED=\{/.exec(h); if(rest) throw new Error("Platzhalter übrig: "+rest[0]);
  fs.writeFileSync(path.join(wurzel,"geisterlinie",jg,"index.html"),h);
  console.log("geisterlinie/"+jg+": "+Math.round(h.length/1024)+" KB");
}
execFileSync(process.execPath,[path.join(hier,"schnell.mjs")],{stdio:"inherit"});
