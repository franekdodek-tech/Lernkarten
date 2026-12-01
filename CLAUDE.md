# Lernkarten – Hinweise für Claude

Private Lernseite für die Kinder der Familie, veröffentlicht über GitHub Pages
(`https://franekdodek-tech.github.io/Lernkarten/`). Kein Firmenprojekt.
Antworten und Texte auf Deutsch, sachlich und knapp.

## Technik

- Reines HTML, CSS und JavaScript. Kein Framework, kein Build-Tool, kein npm,
  keine externen CDNs, Schriften oder sonstigen externen Ressourcen.
- Muss auf GitHub Pages **und** lokal per Doppelklick (`file://`) laufen.
  Deshalb ist die Konfiguration eine `.js`-Datei, keine `.json`-Datei.
- Ausschließlich relative Pfade (die Seite liegt unter `/Lernkarten/`).
- Neue Dateien: UTF-8, LF-Zeilenenden. Die verschobenen Lernkarten-Dateien in
  `gymnasium/klasse-5/` haben CRLF und werden nicht umnormalisiert.
- Lokal prüfen: `index.html` im Browser öffnen oder einen statischen Server auf
  den Repo-Ordner richten; alle Links von der Startseite bis zur Lerneinheit
  anklicken.

## Struktur

```
index.html            Startseite (Schulart -> Klassen)
klasse.html           Klassenseite, Aufruf: klasse.html?k=<klassen-id>
fach.html             Fachseite,    Aufruf: fach.html?k=<klassen-id>&f=<fach-id>
css/style.css         gemeinsames Stylesheet (Seiten für Navigation)
js/app.js             baut Start-, Klassen- und Fachseite aus data/struktur.js
js/zurueck.js         blendet in Lerneinheiten eine "← Zurück"-Leiste ein
data/struktur.js      zentrale Konfiguration (window.STRUKTUR)
<schulart>/klasse-<n>/<fach>/<einheit>.html    Lerneinheiten
lernkarten_*.html     nur Weiterleitungen für alte, bereits geteilte Links
quellen/<thema>/      Quellen/Werkzeuge zur Pflege (nicht zur Laufzeit nötig), z. B.
                      quellen/europakarte/ (Grenzdaten-Skript der Europakarte)
```

Ebenen: Schulart (`grundschule`, `gymnasium`) -> Klasse -> Fach -> Lerneinheit.
Die Seiten `index.html`, `klasse.html`, `fach.html` bleiben unverändert; sie
werden komplett aus `data/struktur.js` gerendert.

### data/struktur.js

- `faecher`: zentrale Fachliste mit `name`, `icon` (Emoji), `farbe`, `hell`.
- `schularten[].klassen[]`: `id` (z. B. `gym-5`, `gs-3`), `name`, optional
  `hinweis` (z. B. "Archiv / Wiederholung"), `faecher` (Liste von Fach-IDs).
- `einheiten`: Schlüssel `"<klassen-id>/<fach-id>"`, Wert Liste von
  `{ titel, datei, status }`. `datei` ist relativ zum Hauptordner,
  `status` ist `"fertig"` (anklickbar) oder `"in-arbeit"` (nicht anklickbar).
  Ohne Eintrag zeigt die Fachseite "Lerneinheiten in Vorbereitung".

## Namenskonventionen

- Dateien und Ordner: klein, ohne Umlaute und Leerzeichen, Wörter mit
  Bindestrich (`staedte-klima.html`, `klasse-6`).
- Klassen-IDs: `gs-<n>` (Grundschule), `gym-<n>` (Gymnasium). Fach-IDs: klein,
  ohne Umlaute (`mathe`, `sachunterricht`).
- Texte für Kinder werden mit richtigen Umlauten und ß geschrieben (UTF-8).

## Neue Lerneinheit hinzufügen

1. HTML-Datei in `<schulart>/klasse-<n>/<fach>/` anlegen (eigenständig, mit
   `<meta charset="UTF-8">` und Viewport-Tag).
2. Vor `</body>` eine Zeile einfügen, damit die Zurück-Leiste erscheint
   (Pfad je nach Tiefe; in `gymnasium/klasse-5/erdkunde/` sind es drei Ebenen):
   `<script src="../../../js/zurueck.js"></script>`
3. In `data/struktur.js` unter `einheiten["<klassen-id>/<fach-id>"]` einen
   Eintrag `{ titel, datei, status: "fertig" }` ergänzen. Neue Klasse oder neues
   Fach: nur den jeweiligen Eintrag in `schularten` bzw. `faecher` ergänzen.

## Datenschutz

- Keine Tracker, keine Analytics, keine externen Ressourcen.
- Keine Namen, Ergebnisse oder sonstigen Daten der Kinder im Code oder in
  Inhalten. Das Repo ist öffentlich einsehbar: nichts hineinschreiben, was
  nicht öffentlich sein darf.
- Spätere Lernstände nur lokal im Browser (`localStorage`), nie auf einem Server.

## Arbeitsregeln

- Nicht committen und nicht pushen, außer der Nutzer verlangt es ausdrücklich.
- Bestehende Lerneinheiten nicht inhaltlich ändern, außer als eigener,
  abgesprochener Schritt.

## Offene Korrekturen

Bewusst noch nicht behoben (eigener Schritt). Zeilen beziehen sich auf den
Stand nach dem Verschieben (vor der Zeile mit `zurueck.js`, die am Dateiende
steht, ändern sich keine Zeilennummern).

| Datei | Zeile(n) | Fehlerart |
|---|---|---|
| `gymnasium/klasse-5/erdkunde/staedte-klima.html` | 119, 120, 124, 125, 130, 133, 134, 142, 148, 150, 151 | CSS: `var(–…)` mit Gedankenstrich statt `var(--…)`; die Variable greift nicht (u. a. `--lila`, `--lila-hell`) |
| `gymnasium/klasse-5/erdkunde/staedte-klima.html` | u. a. 979, 1000 und weitere (ca. 78 Zeilen) | Umlaute und ß als ae/oe/ue/ss geschrieben („moeglich“, „Gebaeude“, „Strassen“, „Muell“) |
| `gymnasium/klasse-5/erdkunde/staedte-klima.html` | 1000 | Grammatik: „Unterschied zwischen Stuttgarter und Roms Klima“ |
| `gymnasium/klasse-5/biologie/fische-amphibien.html` | 388, 416, 418, 604, 606, 608, 609 u. a. (ca. 29 Zeilen) | Umlaute fehlen oder Buchstabe verloren („Kiemenblattchen“, „Vorwartsschub“, „Manovrieren“, „schlagt“, „ahnlich“) |
| beide Lernkarten-Dateien | – | Dateien sind ASCII bzw. mit ae/oe/ue; beim Beheben der Umlaute Zeichenkodierung UTF-8 sicherstellen |
