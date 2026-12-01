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
js/europe-map.js      wiederverwendbare Europakarte (Länderumrisse + Projektion), siehe unten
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

## Wiederverwendbare Europakarte (js/europe-map.js)

- Setzt `window.EUROPE_MAP` mit `countries` (je `id` = ISO-A3, `n` = Name, `d` = SVG-Pfad),
  `width`, `height` und `project(lon, lat)` -> `[x, y]` in Karteneinheiten (viewBox `0 0 width height`).
- **Quelle:** Natural Earth `ne_50m_admin_0_countries` (Public Domain, naturalearthdata.com).
- **Auflösung/Vereinfachung:** 1:50m, danach Douglas-Peucker (Toleranz 0,35 Einheiten bei 2000 Einheiten
  Breite), Flächen unter 4 Einheiten² entfernt, nur Außenringe, auf den Europa-Ausschnitt zugeschnitten,
  Koordinaten auf ganze Zahlen gerundet. Grönland und Antarktis fehlen absichtlich. Größe ca. 54 KB.
- **Projektion:** Lambert-Kegelprojektion, Standardparallelen 35°/65°, Zentrum 52°N 15°E.
- **Neu erzeugen:** `quellen/europe-map/build-europe-map.ps1` (Windows PowerShell, kein Node/Python nötig),
  Anleitung in `quellen/europe-map/README.md`. Die Datei nicht von Hand ändern.
- Die handgebauten Umrisse der Europakarte (`europa-karte.html`, `quellen/europakarte/`) sind davon
  unabhängig und werden hier nicht verwendet.

## Lerneinheiten mit eigener Datendatei (Muster)

`gymnasium/klasse-6/erdkunde/european-climatic-regions.html` trennt Daten und Darstellung:
`european-climatic-regions-daten.js` (Städte, Regionen, Texte, Key Terms, Phrasen, Fragen, Musterantworten)
setzt `window.CLIMATE`; die HTML-Datei enthält nur Darstellung und Logik. Texte oder Fragen ändern: nur die
`-daten.js` bearbeiten.

- Fragen: Liste `questions` am Ende der Datei (`mc`, `tf`, `map`; Stufen `wissen`/`anwenden`). Jede Frage hat
  genau eine richtige Antwort und eine Erklärung. Vergleichsfragen leiten sich aus `CITIES` ab und zeigen die
  verwendeten Werte (`values`) in der Auswertung.
- Klimaregionen auf der Karte sind eigene, schematische Polygone (`K` = gemeinsame Grenzketten, `REGIONS[].rings`).
  Nicht 1:1 nach der Buchkarte (© Westermann) gezeichnet.
- Lernstand (localStorage, Schlüssel `lernkarten.gym6.erdkunde.climate.v1`): nur Trefferzähler je Thema,
  Bestwert "Find it" und Datum, keine Namen. Alles in try/catch, Hinweis wenn nicht verfügbar.
- Urheberrecht: keine Buchfotos oder -scans, keine Buchtexte. Wörtlich übernommen sind nur die fünf Key Terms
  und die "Helpful words and phrases".

## Datenschutz

- Keine Tracker, keine Analytics, keine externen Ressourcen.
- Keine Namen, Ergebnisse oder sonstigen Daten der Kinder im Code oder in
  Inhalten. Das Repo ist öffentlich einsehbar: nichts hineinschreiben, was
  nicht öffentlich sein darf.
- Spätere Lernstände nur lokal im Browser (`localStorage`), nie auf einem Server.

## Arbeitsregeln

- Nach jeder abgeschlossenen Aufgabe sofort committen (klare Commit-Nachricht). Nur vor dem Push nachfragen; nie ohne ausdrückliche Bestätigung pushen.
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

## Offene Punkte

Stand der Einheit "European Climatic Regions" (Status in `struktur.js`: `in-arbeit`, bei Freigabe auf `fertig`).

1. **Aufgabenstil nicht am Unterricht kalibriert.** Es gibt kein Zusatzmaterial (Arbeitsblätter, Hefteinträge,
   frühere Arbeit). Aufgabentypen orientieren sich nur an Tasks 1 bis 3 des Buchs. Bei neuem Material Wortwahl
   und Aufgabentypen anpassen.
2. **Temperaturspanne:** Das Buch nennt sie nur für Irland (klein) und Russland (hoch). Bei Tromsø, Helsinki,
   Rome und Berlin steht in der Tabelle grau "im Buch nicht genannt". Keine Werte aus den Kurven ableiten.
   Quizfragen und Lückentexte zur Spanne nur zu Irland und Russland.
3. **Key-Term-Erklärungen** sind eigene Formulierungen (Grundlage: Angaben des Auftraggebers), das Buch definiert
   die Begriffe nicht. Zwei Angaben wurden angepasst, weil sie den Buchkacheln widersprachen: "continental ... hot
   summers" (M5 Finnland: kühle Sommer) und "maritime ... mild winters" (M3 Norwegen: lange kalte Winter).
   "Far from the sea / near the sea" und "big temperature range" bei continental sind nicht ausdrücklich im Buch
   belegt. Bitte fachlich prüfen.
4. **T und P** sind als Jahresmittel und Jahressumme gelesen; das Buch schreibt nur "T = ..., P = ...".
5. **Helsinki-Kachel:** "dry winters" und "most precipitation in winter falls as snow" sind knapp widersprüchlich.
   Es gibt keine Frage, die das gegeneinander ausspielt.
6. **Helpful words and phrases** sind im Buch nur "for TASK 2" angegeben; für Task 3 werden dieselben verwendet.
   Zeichensetzung und Silbentrennung der dritten Wendung ("Whereas ... it is ...") sind nach dem Foto abgelesen.
   Baustein 5 ("In contrast to ... the temperature is higher / lower than in ...") ist grammatisch unklar; sein
   Beispielsatz ist eine eigene Formulierung. Alle Beispielsätze und Musterantworten bitte prüfen.
7. **Klimaregionen** sind schematisch (eigene Polygone, nur an die Lage der Zonen im Buch angelehnt). Graue Flächen
   gehören zu keiner der sechs Regionen.
8. **Koordinaten/Werte** der sechs Städte sind vom Foto gelesen (Helsinki: Länge am Rand der Kachel schwer lesbar).
9. **Nicht im Browser-Pane geprüft:** Doppelklick-Start per `file://`, echter Druck bzw. PDF-Export (Print-CSS ist
   vorhanden, Inhalt und Aufbau der Druckansicht wurden geprüft).
