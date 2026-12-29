/* ===== Bausteine für Aufgabentexte beider Ausgaben ===== */
const restNiv=n=>{ const b=n===0?pick([2,3,4,5]):n===1?ri(4,9):ri(6,12),q=n===0?ri(2,4):n===1?ri(4,9):ri(11,24),r=ri(1,b-1); return [b*q+r,b,q,r]; };
const uhr=m=>Math.floor(m/60)%24+":"+String(m%60).padStart(2,"0")+"\u00a0Uhr";
const UH=(m,l)=>({v:m,l,u:"",t:uhr(m),uhr:1}), DAU=(m,l)=>({v:m,l,u:"min",t:m%60===0&&m>0?(m/60===1?"1\u00a0Stunde":m/60+"\u00a0Stunden"):m+"\u00a0Minuten"});
const zl=(a,d,b,ok,why)=>({k:"zl",a,d,b,ok,why});
function zeitN(n){ const h=ri(9,17); return n===0?[h*60+pick([0,30]),pick([30,60])]:n===1?[h*60+ri(2,8)*5,pick([15,20,25,35,40,45])]:[h*60+ri(3,11)*5,pick([50,55,65,75,80,95])]; }
const BR=(z,n,l)=>({v:z/n,l,u:"",t:z+"/"+n,br:[z,n],nurText:1});
const ct=(a,b)=>ri(a*10,b*10)/10, r2=v=>Math.round(v*100)/100;
const EX=(k,v,l)=>({k,v,t:fmt(v),l:l||""});
const tabM=(kopf,sp,ok,why)=>({k:"tab",kopf,sp,ok,why});
function teilBruch(gk,zk,nk,o){ return z=>{ const G=z[gk]; return {op:":",need:[gk,nk],e:G.v/o.n,o:{fr:"Wie groß ist 1/"+o.n+" davon?",l:"1/"+o.n,u:o.u,d:o.d},nein:"Teile das Ganze in "+o.n+" gleiche Teile.",m:[{k:"br",z:o.z,n:o.n,g:G.t,t:"?",ok:1},{k:"br",z:o.z,n:o.n,g:"?",t:G.t,why:G.t+" ist das Ganze, nicht der markierte Teil."},{k:"tg",te:[[G.t,G.l],[o.z+"/"+o.n,""]],g:["?","alles"],why:"Der Bruch ist ein Anteil vom Ganzen. Er kommt nicht dazu."}]}; }; }
const malZ=(zk,o)=>z=>({op:"·",need:["z1",zk],e:z.z1.v*o.z,o:{u:o.u,d:o.d,l:o.l,fr:o.fr},nein:"Du kennst 1/"+o.n+". Gesucht sind "+o.z+"/"+o.n+"."});
function dreisatz(o){ /* a Stück ↔ p; gesucht für b */ const {a,b,p1,u,d,wa,wb,s,f,ges,fk,ant,x}=o; const p=r2(a*p1),z=Object.assign({a:N(a,wa),p:u==="€"?EUR(p,"Preis für "+a):N(p,"für "+a+" "+wa,u,d),b:N(b,wb||wa)},x||{}); return T({typ:"Dreisatz",z,s,f,ges,fk,zw:[o.eins,o.quatsch],st:[z=>({op:":",need:["p","a"],e:r2(p1),o:{fr:o.eins,u,d,l:"für 1"},nein:"Rechne erst auf 1 herunter: "+z.p.t+" gehören zu "+a+".",m:[tabM(o.kopf,[[a,fmt(p,u==="€"&&!near(p,Math.round(p))?2:undefined)],["1","?"],[b,"?"]],1),tabM(o.kopf,[[a,fmt(p,u==="€"&&!near(p,Math.round(p))?2:undefined)],[b,"+ "+Math.abs(b-a)]],0,"Hier wird nur "+Math.abs(b-a)+" addiert. Pro Stück kommt aber mehr als 1 dazu, wenn eins nicht genau 1 ausmacht. Rechne über die 1.")]}),z=>({op:"·",need:["z1","b"],e:r2(p1*b),o:{u,d},nein:"Du kennst den Wert für 1. Gesucht ist der Wert für "+b+"."})],ant}); }
const ggt=(a,b)=>b?ggt(b,a%b):a;
const TAGE=["Mo","Di","Mi","Do","Fr"];
/* Kurzform für die Stationen ab dem Flüsterwald. Sätze, falsche Fragen und Antworten sind mit | getrennt */
const A=(typ,z,s,f,ges,fk,st,ant,x)=>T(Object.assign({typ,z,s:s.split("|"),f,ges,fk:fk.split("|"),st,ant:ant?ant.split("|"):null},x));
const NL=(typ,z,s,f,ges,fk,warum)=>A(typ,z,s,f,ges,fk,[],null,{geht:false,warum});
const zws=t=>({zw:t.split("|")});
/* „a ist k-mal so viel wie …“: das Kleinere ist gesucht */
const RUECK=(a,k,o)=>z=>{ const P=z[a],K=z[k]; return {op:":",need:[a,k],e:P.v/K.v,o,nein:P.t+" ist schon das "+K.t+"-Fache. Gesucht ist die kleinere Zahl.",m:[{k:"gr",n:K.v,je:"?",g:P.t,ok:1},{k:"gr",n:K.v,je:P.t,g:"?",why:"In diesem Bild wäre "+P.t+" der kleine Teil. Es ist aber schon das Größere."}]}; };
const RESTIN=(g,b,q,r)=>IN("{a} : {b} = □ Rest □",[q,r],{fr:"Teile auf.",m:[{k:"gr",n:"?",je:fmt(b),g:fmt(g),ok:1}],d1:"Prüfe mit der Malaufgabe: Wie oft passt "+fmt(b)+" in "+fmt(g)+"?"});
const ENDE=(s,d,lab,fr)=>IN(lab+": □ : □ Uhr",[Math.floor((s+d)/60)%24,(s+d)%60],{uhr:1,fr,m:[zl(uhr(s),"+ "+DAU(d).t,"?",1),zl("?","+ "+DAU(d).t,uhr(s),0,uhr(s)+" ist der Anfang. In diesem Bild wäre es das Ende.")],d1:"Geh erst bis zur nächsten vollen Stunde, dann weiter."});
const ANFANG=(e,d,lab,fr)=>IN(lab+": □ : □ Uhr",[Math.floor((e-d)/60),(e-d)%60],{uhr:1,fr,m:[zl("?","+ "+DAU(d).t,uhr(e),1),zl(uhr(e),"+ "+DAU(d).t,"?",0,uhr(e)+" ist das Ende. In diesem Bild wäre es der Anfang.")],d1:"Geh auf dem Zeitstrahl zurück, also nach links."});
const DAUER=(s,e,fr)=>IN("Dauer: □ Minuten",e-s,{fr,u:"Minuten",m:[zl(uhr(s),"?",uhr(e),1),zl(uhr(s),"+ "+uhr(e).replace(/.Uhr/,""),"?",0,"Beides sind Uhrzeiten. Gesucht ist die Zeit dazwischen.")],d1:"Geh erst bis zur nächsten vollen Stunde. Eine Stunde hat 60 Minuten."});
/* Rechteck: Fläche (art f) oder Rand (art u) */
const RE=(ok,why)=>z=>[{k:"re",a:z.a.t,b:z.b.t,art:ok,ok:1},{k:"re",a:z.a.t,b:z.b.t,art:ok==="f"?"u":"f",why}];
const FLAE=o=>z=>({op:"·",need:["a","b"],e:z.a.v*z.b.v,o,nein:"Die Fläche besteht aus lauter gleichen Reihen: "+z.a.t+" mal "+z.b.t+".",m:RE("f","Hier ist nur der Rand markiert. Gesucht ist aber die ganze Fläche.")(z)});
const RAND=(l,u)=>z=>({op:"+",need:["a","b"],e:z.a.v+z.b.v,o:{fr:"Wie lang sind eine lange und eine kurze Seite zusammen?",u,l:"Länge und Breite"},nein:"Für den Rand legst du Seiten aneinander.",m:RE("u",l)(z)});
const ZWEIMAL=o=>z=>({op:"·",need:["z1","y"],e:2*z.z1.v,o,nein:"Jede Seite kommt zweimal vor."});
/* Tabelle aus Namen und Werten; Schlüssel t0, t1, … */
const tabZ=(k,w,u,brauch)=>{ const z={}; w.forEach((v,i)=>z["t"+i]=N(v,k[i],u,undefined,!brauch.includes(i))); return {z,tab:{k,w:k.map((_,i)=>"{t"+i+"}")}}; };
