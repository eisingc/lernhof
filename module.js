/* Alle Lernmodule der Seite. Neues Modul = neuer Eintrag (Anleitung im README).
   fach: "mathe" | "deutsch" | "englisch"; bild: Name eines Zeichens in pixel/szene.js */
const MODULE=[
  {fach:"mathe",name:"Malora – Das Land der Felder",link:"malora/",bild:"malora",
   text:"Das Grau hat die Felder von Malora verschluckt. Bring mit deinem Einmaleins das Licht zurück!",
   knopf:"Spiel starten",
   lehr:{klasse:"2 bis 6",thema:"Kleines Einmaleins, Division, Teiler, Brüche und Kommazahlen",
     start:[["Klasse 2: Malnehmen verstehen, Kernaufgaben","malora/#klasse=2"],["Klasse 3: Aufgaben mit 3 und 4 ableiten","malora/#klasse=3"],["Klasse 4: Geteilt, Rest, Malkreuz","malora/#klasse=4"],["Klasse 5: Teiler, Vielfache, Primzahlen","malora/#klasse=5"],["Klasse 6: Brüche und Kommazahlen","malora/#klasse=6"]]}},
  {fach:"mathe",name:"Geisterlinie U0 – Kleine Runde",link:"geisterlinie/2-4/",bild:"geisterlinie",
   text:"Nach der Schule hält eine U-Bahn, die auf keinem Plan steht. Löse Rechengeschichten und lass kleine Wesen schlüpfen!",
   knopf:"Einsteigen",
   lehr:{klasse:"2 bis 4",thema:"Textaufgaben: Geld, Mengen, Vergleichen, Malnehmen und Teilen, Längen, Gewichte, Liter, Zeit, Fläche und Rand, Tabellen",
     start:[["Klasse 2: Zahlen bis 100","geisterlinie/2-4/#klasse=2"],["Klasse 3: Zahlen bis 1 000","geisterlinie/2-4/#klasse=3"],["Klasse 4: Zahlen bis 10 000","geisterlinie/2-4/#klasse=4"],["Ab Station Flüsterwald: Malnehmen, Teilen, Rest","geisterlinie/2-4/#station=wald"],["Ab Station Bahnhof Zwischenzeit: Uhrzeit, Dauer, Kalender","geisterlinie/2-4/#station=zeit"],["Ab Station Windfeld: Strecke, Fläche, Rand","geisterlinie/2-4/#station=wind"],["Ab Station Scherbeninsel: Hälfte und Viertel","geisterlinie/2-4/#station=scherben"],["Ab Station Funkturmspitze: Tabellen und Daten","geisterlinie/2-4/#station=turm"]]}},
  {fach:"mathe",name:"Geisterlinie U0 – Große Runde",link:"geisterlinie/5-6/",bild:"geisterlinie2",
   text:"Die Zeit steht still, nur die Geisterlinie fährt noch. Knacke knifflige Rechengeschichten und taue mit deinem Team das Eis auf!",
   knopf:"Einsteigen",
   lehr:{klasse:"5 und 6",thema:"Textaufgaben: Kommazahlen, Dreisatz, Teiler und Vielfache, Brüche, Prozent, Flächen, Strecken, Zeiten, Daten und Maßstab",
     start:[["Klasse 5: Zahlen und Kommas","geisterlinie/5-6/#klasse=5"],["Klasse 6: Große Zahlen und Kommas","geisterlinie/5-6/#klasse=6"],["Ab Station Flüsterwald: Teiler, Vielfache, Rest","geisterlinie/5-6/#station=wald"],["Ab Station Bahnhof Zwischenzeit: Fahrplan, Zeitspannen","geisterlinie/5-6/#station=zeit"],["Ab Station Windfeld: Fläche, Umfang, Tempo","geisterlinie/5-6/#station=wind"],["Ab Station Scherbeninsel: Brüche, Prozent, Kommazahlen","geisterlinie/5-6/#station=scherben"],["Ab Station Funkturmspitze: Daten, Mittelwert, Maßstab","geisterlinie/5-6/#station=turm"]]}}
];
const FAECHER=[
  {id:"mathe",name:"Mathe",ort:"Im Mathe-Turm"},
  {id:"deutsch",name:"Deutsch",ort:"In der Bücherei"},
  {id:"englisch",name:"Englisch",ort:"Am Englisch-Bus"}
];
