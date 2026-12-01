/*
 * Baut Startseite, Klassenseite und Fachseite aus data/struktur.js auf.
 * Seitenart steht im Attribut data-seite am <body> (start | klasse | fach).
 * Alle Texte werden per textContent gesetzt (kein innerHTML).
 */
(function () {
  "use strict";

  var S = window.STRUKTUR;
  var app = document.getElementById("app");

  function el(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function param(name) {
    var m = new RegExp("[?&]" + name + "=([^&]*)").exec(window.location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : "";
  }

  function findeKlasse(id) {
    for (var i = 0; i < S.schularten.length; i++) {
      var ks = S.schularten[i].klassen;
      for (var j = 0; j < ks.length; j++) {
        if (ks[j].id === id) return { schulart: S.schularten[i], klasse: ks[j] };
      }
    }
    return null;
  }

  function kachel(href, titel, unter, stil) {
    var a = el("a", "kachel");
    a.href = href;
    if (stil) {
      if (stil.farbe) a.style.setProperty("--fach", stil.farbe);
      if (stil.hell) a.style.setProperty("--fach-hell", stil.hell);
    }
    if (stil && stil.icon) {
      var ic = el("span", "kachel-icon", stil.icon);
      ic.setAttribute("aria-hidden", "true");
      a.appendChild(ic);
    }
    var tx = el("span", "kachel-text");
    tx.appendChild(el("span", "kachel-titel", titel));
    if (unter) tx.appendChild(el("span", "kachel-unter", unter));
    a.appendChild(tx);
    return a;
  }

  function brot(teile) {
    var nav = el("nav", "brot");
    nav.setAttribute("aria-label", "Pfad");
    teile.forEach(function (t, i) {
      if (i > 0) nav.appendChild(el("span", "brot-trenner", "›"));
      if (t.href) {
        var a = el("a", null, t.text);
        a.href = t.href;
        nav.appendChild(a);
      } else {
        var s = el("span", "brot-aktuell", t.text);
        s.setAttribute("aria-current", "page");
        nav.appendChild(s);
      }
    });
    return nav;
  }

  function kopf(titel, untertitel) {
    var h = el("header", "seitenkopf");
    h.appendChild(el("h1", null, titel));
    if (untertitel) h.appendChild(el("p", null, untertitel));
    return h;
  }

  function fehler(text) {
    app.appendChild(kopf("Seite nicht gefunden", text));
    var a = el("a", "knopf", "Zur Startseite");
    a.href = "index.html";
    app.appendChild(a);
  }

  function startseite() {
    app.appendChild(kopf(S.titel, "Wähle deine Klasse"));
    S.schularten.forEach(function (sa) {
      var abschnitt = el("section", "abschnitt");
      abschnitt.appendChild(el("h2", null, sa.name));
      var raster = el("div", "raster");
      sa.klassen.forEach(function (k) {
        raster.appendChild(kachel("klasse.html?k=" + encodeURIComponent(k.id), k.name, k.hinweis || ""));
      });
      abschnitt.appendChild(raster);
      app.appendChild(abschnitt);
    });
  }

  function klassenseite() {
    var gefunden = findeKlasse(param("k"));
    if (!gefunden) return fehler("Diese Klasse gibt es nicht.");
    var k = gefunden.klasse;
    app.appendChild(brot([
      { text: "Start", href: "index.html" },
      { text: gefunden.schulart.name + " " + k.name }
    ]));
    app.appendChild(kopf(k.name, gefunden.schulart.name + (k.hinweis ? " · " + k.hinweis : "")));
    var raster = el("div", "raster");
    k.faecher.forEach(function (fid) {
      var f = S.faecher[fid];
      if (!f) return;
      var liste = S.einheiten[k.id + "/" + fid] || [];
      var unter = liste.length === 1 ? "1 Lerneinheit" :
                  liste.length > 1 ? liste.length + " Lerneinheiten" : "in Vorbereitung";
      raster.appendChild(kachel(
        "fach.html?k=" + encodeURIComponent(k.id) + "&f=" + encodeURIComponent(fid),
        f.name, unter, f));
    });
    app.appendChild(raster);
  }

  function fachseite() {
    var gefunden = findeKlasse(param("k"));
    var fid = param("f");
    var f = S.faecher[fid];
    if (!gefunden || !f || gefunden.klasse.faecher.indexOf(fid) < 0) {
      return fehler("Dieses Fach gibt es hier nicht.");
    }
    var k = gefunden.klasse;
    document.body.style.setProperty("--fach", f.farbe);
    document.body.style.setProperty("--fach-hell", f.hell);
    app.appendChild(brot([
      { text: "Start", href: "index.html" },
      { text: gefunden.schulart.name + " " + k.name, href: "klasse.html?k=" + encodeURIComponent(k.id) },
      { text: f.name }
    ]));
    var h = kopf(f.name, k.name + (k.hinweis ? " · " + k.hinweis : ""));
    var ic = el("span", "kopf-icon", f.icon);
    ic.setAttribute("aria-hidden", "true");
    h.insertBefore(ic, h.firstChild);
    app.appendChild(h);

    var liste = S.einheiten[k.id + "/" + fid] || [];
    if (!liste.length) {
      app.appendChild(el("p", "leer", "Lerneinheiten in Vorbereitung"));
      return;
    }
    var raster = el("div", "raster");
    liste.forEach(function (e) {
      if (e.status === "fertig") {
        raster.appendChild(kachel(e.datei, e.titel, "", f));
      } else {
        var d = el("div", "kachel kachel-inaktiv");
        d.style.setProperty("--fach", f.farbe);
        d.style.setProperty("--fach-hell", f.hell);
        var tx = el("span", "kachel-text");
        tx.appendChild(el("span", "kachel-titel", e.titel));
        tx.appendChild(el("span", "kachel-unter", "in Arbeit"));
        d.appendChild(tx);
        raster.appendChild(d);
      }
    });
    app.appendChild(raster);
  }

  var seite = document.body.getAttribute("data-seite");
  if (!S || !app) return;
  if (seite === "start") startseite();
  else if (seite === "klasse") klassenseite();
  else if (seite === "fach") fachseite();
})();
