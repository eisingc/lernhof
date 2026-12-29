# Beim Jungen Bären

Lernspiele für die Grundschule als statische Website (GitHub Pages). Keine Anmeldung, keine Namen, keine fremden Server.

| Pfad | Inhalt |
|---|---|
| `index.html` | Startseite: Schulansicht mit dem Jungen Bären, helles und dunkles Design |
| `malora/` | „Malora – Das Land der Felder“, kleines Einmaleins, Klasse 2 bis 6 |
| `geisterlinie/2-4/` | „Geisterlinie U0“, Textaufgaben, Klasse 2 bis 4 |
| `geisterlinie/5-6/` | „Geisterlinie U0“, Textaufgaben, Klasse 5 und 6 |
| `geisterlinie/quelle/` | Quelltext der Geisterlinie: Spielkern, Aufgaben, Stationen |
| `lehrkraefte.html` | direkte Links je Klassenstufe, Hinweise zum Einsatz |
| `datenschutz.html` | Datenschutzhinweise |
| `module.js` | Liste aller Module |
| `pixel/szene.js` | Szene der Startseite: Schule, Figuren, Licht, Wetter, Bär |
| `pixel/gfx.js` | Zeichenhilfen und Kinderfiguren |
| `pixel/seite.js` | baut Fachkacheln und Lehrkräfte-Links aus `module.js` |
| `pixel/streifen.js` | Pixelstreifen der Textseiten |
| `pixel/thema.js` | helles oder dunkles Design |
| `sw.js`, `laden.js` | halten Seiten und Module auf dem Gerät vor (Service Worker) |
| `werkzeuge/geisterlinie-bauen.mjs` | baut beide Ausgaben der Geisterlinie aus der Quelle |
| `werkzeuge/schnell.mjs` | beschleunigt gebaute Module nach dem Austauschen |

## Neues Modul aufnehmen

1. Modul in einen eigenen Ordner legen, Startdatei `index.html`, mit `<meta name="robots" content="noindex, nofollow">`.
2. In `module.js` einen Eintrag ergänzen (`fach`: `mathe`, `deutsch` oder `englisch`).
3. Für ein eigenes Zeichen auf der Kachel in `pixel/szene.js` unter `ZEICHEN` ein Bild (26 × 26) ergänzen und seinen Namen als `bild` eintragen.

Der Name wird am „ – “ in Titel und Untertitel geteilt. Ein Fach ohne Modul zeigt automatisch die Baustelle.

## Geisterlinie ändern

1. Nur in `geisterlinie/quelle/` ändern. `spiel.html` ist der Spielkern mit den Stationen 1 und 2; `aufgaben-*.js` und `stationen-*.js` enthalten die Aufgaben je Ausgabe, `stationen-welt.js` Karten, Figuren und Musik, `stationen-geschichte.js` die Dialoge, `stationen-minispiele.js` die Minispiele der Stationen 3 bis 7.
2. `node werkzeuge/geisterlinie-bauen.mjs` ausführen. Das Skript schreibt beide Ausgaben neu und ruft `schnell.mjs` selbst auf.
3. `#station=wald`, `zeit`, `wind`, `scherben` oder `turm` an der Adresse öffnet in einem neuen Spiel alle Stationen bis dorthin.

## Suchmaschinen

Alle Seiten tragen `noindex`. Eine `robots.txt` fehlt absichtlich: Sie würde Suchmaschinen daran hindern, `noindex` überhaupt zu lesen.

## Hinweise zur Wartung

- `malora/index.html` und beide `geisterlinie/…/index.html` sind gebaute Dateien mit Skript-Prüfsumme. Nicht von Hand ändern, sondern neu bauen und ersetzen.
- Nach jedem Ersetzen `node werkzeuge/schnell.mjs` ausführen. Das Skript zeigt die Knöpfe vor dem ersten Bild, verkürzt die Blende, meldet das Vorhalten an und berechnet die Prüfsumme neu. Meldet es eine nicht gefundene Stelle, hat sich der Bau geändert und die Liste im Skript muss angepasst werden.
- Jede Seite kommt beim Wiederaufruf aus dem Gerätespeicher und wird im Hintergrund erneuert. Eine Änderung ist deshalb erst beim übernächsten Aufruf zu sehen, sofort mit Umschalt und Neuladen.
- Ziel: Knöpfe und Links in unter 500 ms bedienbar (Handy, 4G, Erstaufruf).
- Vorschau von Tages- und Jahreszeit: `index.html?zeit=21&monat=7`.
