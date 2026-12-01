# Quelle der Europakarte

`europa-geodaten-quelle.py` erzeugt die vereinfachten Ländergrenzen (Längen-/Breitengrad-Polygone, von Hand gebaut, bewusst keine exakten Kartendaten) für `gymnasium/klasse-6/erdkunde/europa-karte.html`.
Nur zur Pflege, wird zur Laufzeit nicht gebraucht: Die erzeugten Polygonlisten sind direkt in die HTML-Datei eingebettet.
Grenzen ändern: im Skript die Grenzketten (`ch(...)`) bzw. Länder (`COUNTRIES`) anpassen, Skript ausführen (Python 3; der Ausgabepfad `/home/claude/build/europe.json` am Skriptende ggf. ändern) und die erzeugten Daten in die HTML-Datei übernehmen.
Keine externen Geodaten oder Bibliotheken verwenden: Die Seite soll offline und ohne CDN funktionieren.
