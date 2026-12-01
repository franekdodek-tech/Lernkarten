# Europakarte (js/europe-map.js) neu erzeugen

`build-europe-map.ps1` wandelt Natural Earth (`ne_50m_admin_0_countries.geojson`, Public Domain) in `js/europe-map.js` um: Europa-Ausschnitt, Lambert-Projektion, Vereinfachung, ganzzahlige Pfade.
Nicht in das Repo einchecken: die GeoJSON-Rohdatei (ca. 3 MB, von `https://github.com/nvkelso/natural-earth-vector`, Ordner `geojson`).
Aufruf (Windows PowerShell 5.1, kein Node/Python nötig):

```powershell
powershell -File quellen/europe-map/build-europe-map.ps1 -Geojson <pfad>\ne_50m_admin_0_countries.geojson -Out js/europe-map.js
```

Stellschrauben: `-Tol` (Vereinfachung, Standard 0,35), `-MinArea` (kleinste Insel, Standard 4), `-Width` (Kartenbreite, Standard 2000). Ausschnitt und Ausschlüsse (Grönland, Antarktis) stehen im Skript.
