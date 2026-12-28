# Lernhof

Lernspiele für die Grundschule als statische Website (GitHub Pages). Keine Anmeldung, keine Namen, keine fremden Server.

| Pfad | Inhalt |
|---|---|
| `index.html` | Startseite mit Pixelart-Schulhof |
| `malora/` | „Malora – Das Land der Felder“, kleines Einmaleins, Klasse 2 bis 6 |
| `geisterlinie/2-4/` | „Geisterlinie U0“, Textaufgaben, Klasse 2 bis 4 |
| `geisterlinie/5-6/` | „Geisterlinie U0“, Textaufgaben, Klasse 5 und 6 |
| `lehrkraefte.html` | direkte Links je Klassenstufe, Hinweise zum Einsatz |
| `datenschutz.html` | Datenschutzhinweise |
| `module.js` | Liste aller Module |
| `pixel/` | Pixelart und Seitenaufbau |

## Neues Modul aufnehmen

1. Modul in einen eigenen Ordner legen, Startdatei `index.html`, mit `<meta name="robots" content="noindex, nofollow">`.
2. In `module.js` einen Eintrag ergänzen (`fach`: `mathe`, `deutsch` oder `englisch`).
3. Für ein eigenes Kartenbild in `pixel/hof.js` unter `BILD` eine Szene ergänzen und ihren Namen als `bild` eintragen.

Ein Fach ohne Modul zeigt automatisch die Baustelle.

## Suchmaschinen

Alle Seiten tragen `noindex`. Eine `robots.txt` fehlt absichtlich: Sie würde Suchmaschinen daran hindern, `noindex` überhaupt zu lesen.

## Hinweise zur Wartung

- `malora/index.html` und beide `geisterlinie/…/index.html` sind gebaute Dateien mit Skript-Prüfsumme. Nicht von Hand ändern, sondern neu bauen und ersetzen.
- Vorschau von Tages- und Jahreszeit: `index.html?zeit=21&monat=7`.
