/*
 * Blendet in Lerneinheiten eine schmale "Zurueck"-Leiste am unteren Rand ein.
 * Einbindung in der Lerneinheit: eine Zeile vor </body>
 *   <script src="../../../js/zurueck.js"></script>
 * (Pfad je nach Ordnertiefe anpassen.) Die Leiste liegt fix am unteren Rand;
 * der Seitenabstand unten wird um die Leistenhoehe vergroessert, damit am
 * Seitenende nichts verdeckt wird. Inhalt und Stil der Seite bleiben unberuehrt.
 */
(function () {
  "use strict";

  var skript = document.currentScript;
  if (!skript) return;
  var basis = skript.src.replace(/js\/zurueck\.js(\?.*)?$/, "");
  var HOEHE = 48;

  function leiste(href, text) {
    var a = document.createElement("a");
    a.href = href;
    a.textContent = text;
    a.setAttribute("style",
      "position:fixed;left:0;right:0;bottom:0;z-index:2147483000;" +
      "box-sizing:border-box;height:" + HOEHE + "px;" +
      "display:flex;align-items:center;padding:0 16px;" +
      "background:#1a1a2e;color:#fff;font:bold 16px Arial,Helvetica,sans-serif;" +
      "text-decoration:none;box-shadow:0 -2px 8px rgba(0,0,0,0.25);");
    document.body.appendChild(a);
    var pb = parseFloat(window.getComputedStyle(document.body).paddingBottom) || 0;
    document.body.style.paddingBottom = (pb + HOEHE) + "px";
  }

  // Ziel: Fachseite dieser Lerneinheit; ohne Treffer die Startseite.
  function ziel() {
    var S = window.STRUKTUR;
    var pfad = decodeURIComponent(window.location.pathname);
    if (S) {
      for (var schluessel in S.einheiten) {
        var liste = S.einheiten[schluessel];
        for (var i = 0; i < liste.length; i++) {
          var d = liste[i].datei;
          if (pfad.slice(-d.length) === d) {
            var teile = schluessel.split("/");
            return basis + "fach.html?k=" + encodeURIComponent(teile[0]) + "&f=" + encodeURIComponent(teile[1]);
          }
        }
      }
    }
    return basis + "index.html";
  }

  var daten = document.createElement("script");
  daten.src = basis + "data/struktur.js";
  daten.onload = function () { leiste(ziel(), "← Zurück"); };
  daten.onerror = function () { leiste(basis + "index.html", "← Zurück"); };
  document.head.appendChild(daten);
})();
