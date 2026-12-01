/*
 * Daten der Lerneinheit "European Climatic Regions" (Klasse 6, Erdkunde, bilingual).
 * Alle Texte, Fragen und Antworten stehen hier, getrennt von der Darstellung
 * (european-climatic-regions.html). Zum Aendern der Inhalte nur diese Datei bearbeiten.
 *
 * Grundlage: Schulbuch-Seiten 38/39 (Zahlen und Aussagen), Formulierungen sind eigene Worte.
 * Im Wortlaut uebernommen sind nur die Key Terms und die "Helpful words and phrases" (PHRASES).
 * Aufgabenstil: noch NICHT am Unterricht kalibriert (siehe CLAUDE.md, "Offene Punkte").
 */
(function () {
  "use strict";

  /* ---------------------------------------------------------------- Staedte */
  // Werte aus den Klima-Kacheln (T = Jahresmittel der Temperatur, P = Jahresniederschlag).
  var CITIES = [
    { id: "tromso",   name: "Tromsø",   country: "Norway",  height: 8,   coords: "69°41'N 18°55'E", lat: 69 + 41 / 60, lon: 18 + 55 / 60, temp: 2.9,  prec: 1000, region: "mn" },
    { id: "helsinki", name: "Helsinki", country: "Finland", height: 56,  coords: "60°10'N 24°56'E", lat: 60 + 10 / 60, lon: 24 + 56 / 60, temp: 4.5,  prec: 651,  region: "cn" },
    { id: "dublin",   name: "Dublin",   country: "Ireland", height: 93,  coords: "53°20'N 6°15'W",  lat: 53 + 20 / 60, lon: -(6 + 15 / 60), temp: 9.2,  prec: 735,  region: "mw" },
    { id: "rome",     name: "Rome",     country: "Italy",   height: 3,   coords: "41°53'N 12°29'E", lat: 41 + 53 / 60, lon: 12 + 29 / 60, temp: 15.4, prec: 756,  region: "med" },
    { id: "berlin",   name: "Berlin",   country: "Germany", height: 58,  coords: "52°28'N 13°18'E", lat: 52 + 28 / 60, lon: 13 + 18 / 60, temp: 8.9,  prec: 589,  region: "tr" },
    { id: "moscow",   name: "Moscow",   country: "Russia",  height: 156, coords: "55°50'N 37°37'E", lat: 55 + 50 / 60, lon: 37 + 37 / 60, temp: 5.0,  prec: 689,  region: "ce" }
  ];

  /* ---------------------------------------------------------- Kartengeometrie */
  // Schematische Klimaregionen als eigene Polygone (Laengengrad, Breitengrad).
  // Gemeinsame Grenzlinien ("Ketten"), damit die Regionen luecken- und ueberlappungsfrei aneinanderliegen.
  // Bewusst vereinfacht, KEINE exakte Abgrenzung und kein Nachzeichnen der Buchkarte.
  var K = {
    H:  [[-27, 62], [-14, 61.5], [-6, 60.5], [0, 59.5], [5, 58], [8, 57.3], [10.5, 57]],            // Nordatlantik/Nordsee: maritim Nord | West
    AT: [[10.5, 57], [11.3, 59], [11.8, 61]],                                                         // Skandinavien: maritim Nord | Uebergang
    AC: [[11.8, 61], [13.5, 63], [15.5, 65], [17.5, 67], [20, 68.8], [23, 70.2], [27, 72.5]],         // Skandinavien: maritim Nord | kontinental Nord
    B:  [[11.8, 61], [15, 61.4], [17.5, 61], [19.5, 59.5], [21.5, 58.4], [23.5, 57.5], [26, 57.7], [27.5, 57.7]], // Uebergang | kontinental Nord
    C:  [[27.5, 57.7], [29.5, 59.5], [31.5, 61.5], [35, 63.5], [40, 65.5], [48, 67], [75, 68]],      // kontinental Nord | Ost
    D:  [[27.5, 57.7], [28.8, 56.2], [30, 54.5], [30.8, 52.5], [30.2, 50.5], [30, 48.5], [29, 46.5], [29, 45], [28.9, 43.5], [28.7, 42.2]], // Uebergang | kontinental Ost
    E:  [[7, 45.8], [8.5, 46], [10.5, 46.5], [12, 46.5], [13, 46], [14, 45.3], [16.5, 44], [18.5, 43.2], [20.3, 42.6], [22.5, 42.2], [25, 42], [28.7, 42.2]], // Uebergang | Mittelmeer
    F:  [[-27, 43.5], [-9.5, 43.5], [-1.8, 43.4], [0.5, 43.2], [2.5, 43.5], [4.5, 43.9], [6, 44.5], [7, 45.8]], // maritim West | Mittelmeer
    G:  [[8, 57.3], [7, 55.5], [6.5, 53.5], [6, 52], [6, 50], [6.5, 48.5], [7.2, 47.5], [7, 45.8]]  // maritim West | Uebergang
  };
  function rev(a) { return a.slice().reverse(); }
  function cat() { var o = []; for (var i = 0; i < arguments.length; i++) { o = o.concat(arguments[i]); } return o; }

  /* ---------------------------------------------------------------- Regionen */
  // name: Bezeichnung wie auf der Buchkarte (Englisch). sentences: Lerntext, 3 Saetze (eigene Worte).
  // gap: Lueckentext mit {0} {1} {2}; tf: Richtig/falsch; table: deutsche Merkmale (Task 1).
  var REGIONS = [
    {
      id: "mn", name: "Maritime climate of Northern Europe", short: "Maritime N", color: "#c3c9d1", city: "tromso",
      label: [-4, 65.2],
      rings: [cat(K.H, K.AT.slice(1), K.AC.slice(1), [[27, 80], [-27, 80]])],
      sentences: [
        "Tromsø is in the north-west of Europe.",
        "The cold winter lasts a long time, and the cool summer is short.",
        "Summer and winter are both quite wet, and in winter the precipitation is mostly snow."
      ],
      gap: {
        text: "The winter is {0} and cold. The summer is {1} and cool. In winter the precipitation is mostly {2}.",
        gaps: [
          { answer: "long",  options: ["long", "short", "warm"] },
          { answer: "short", options: ["short", "long", "hot"] },
          { answer: "snow",  options: ["snow", "rain", "sun"] }
        ]
      },
      tf: [
        { s: "In Tromsø the winters are long and cold.", a: true,  why: "The winters are long and cold." },
        { s: "In Tromsø the summers are long and hot.",  a: false, why: "The summers are short and cool." }
      ],
      table: { lage: "Nordwesteuropa (Beispiel: Tromsø, Norwegen)", sommer: "kurz und kühl", winter: "lang und kalt",
               niederschlag: "relativ viel, im Sommer und im Winter; im Winter meist Schnee", spanne: null }
    },
    {
      id: "cn", name: "Continental climate of Northern Europe", short: "Continental N", color: "#b4b0e6", city: "helsinki",
      label: [24, 65.8],
      rings: [cat([[11.8, 61]], K.AC.slice(1), [[27, 80], [75, 80], [75, 68]], rev(K.C).slice(1), rev(K.B).slice(1, -1))],
      sentences: [
        "Helsinki is in the north-east of Europe.",
        "The summer is cool and not very wet, and the winter is cold and dry.",
        "In winter most of the precipitation falls as snow."
      ],
      gap: {
        text: "The summer in Finland is {0} and quite dry. The winter is {1} and dry. In winter most precipitation falls as {2}.",
        gaps: [
          { answer: "cool", options: ["cool", "hot", "warm"] },
          { answer: "cold", options: ["cold", "mild", "warm"] },
          { answer: "snow", options: ["snow", "rain", "hail"] }
        ]
      },
      tf: [
        { s: "In Finland the precipitation in winter is mostly snow.", a: true,  why: "Most precipitation in winter falls as snow." },
        { s: "Finland has hot and wet summers.",                       a: false, why: "The summers are cool and quite dry." }
      ],
      table: { lage: "Nordosteuropa (Beispiel: Helsinki, Finnland)", sommer: "kühl, relativ trocken", winter: "kalt und trocken",
               niederschlag: "im Winter meist Schnee", spanne: null }
    },
    {
      id: "mw", name: "Maritime climate of Western Europe", short: "Maritime W", color: "#9fd5a6", city: "dublin",
      label: [1.5, 46.8],
      rings: [cat(K.H.slice(0, 6), K.G.slice(1), rev(K.F).slice(1))],
      sentences: [
        "Dublin is in Ireland, in the west of Europe.",
        "The winter is mild and the summer is cool, so the temperature range is small.",
        "The amount of precipitation stays about the same all year, so it is wet in summer and in winter."
      ],
      gap: {
        text: "In Ireland the winter is {0} and the summer is {1}. So the temperature range is {2}.",
        gaps: [
          { answer: "mild",  options: ["mild", "cold", "hot"] },
          { answer: "cool",  options: ["cool", "hot", "very cold"] },
          { answer: "small", options: ["small", "big", "high"] }
        ]
      },
      tf: [
        { s: "In Ireland it is wet in summer and in winter.", a: true,  why: "It rains about the same amount all year." },
        { s: "In Ireland the winters are very cold.",         a: false, why: "The winters are mild." }
      ],
      table: { lage: "Westeuropa (Beispiel: Dublin, Irland)", sommer: "kühl", winter: "mild",
               niederschlag: "ganzjährig gleichmäßig viel, nass im Sommer und im Winter", spanne: "klein" }
    },
    {
      id: "med", name: "Mediterranean climate", short: "Mediterranean", color: "#f2a65a", city: "rome",
      label: [-0.5, 39.8],
      rings: [cat(K.F, K.E.slice(1), [[36, 42.5], [36, 30], [-27, 30]])],
      sentences: [
        "Rome is in Italy, in the south of Europe, near the Mediterranean Sea.",
        "The summer is hot and dry.",
        "The winter is mild and wet."
      ],
      gap: {
        text: "In the Mediterranean region the summer is {0} and {1}. The winter is {2} and wet.",
        gaps: [
          { answer: "hot",  options: ["hot", "cool", "cold"] },
          { answer: "dry",  options: ["dry", "wet", "cold"] },
          { answer: "mild", options: ["mild", "hot", "very cold"] }
        ]
      },
      tf: [
        { s: "The summers in the Mediterranean region are hot and dry.", a: true,  why: "Summers are hot and dry." },
        { s: "The winters in the Mediterranean region are cold and dry.", a: false, why: "The winters are mild and wet." }
      ],
      table: { lage: "Süden Europas, nahe dem Mittelmeer (Beispiel: Rom, Italien)", sommer: "heiß und trocken", winter: "mild und nass",
               niederschlag: "Sommer trocken, Winter nass", spanne: null }
    },
    {
      id: "tr", name: "Transitional climate of Central Europe", short: "Transitional", color: "#f1dd7f", city: "berlin",
      label: [19, 49.9],
      rings: [cat([[8, 57.3]], K.AT, K.B.slice(1), K.D.slice(1), rev(K.E).slice(1), rev(K.G).slice(1, -1))],
      sentences: [
        "Berlin is in Germany, in the middle of Europe.",
        "The summer is warm and wet, and the winter is cold and wet.",
        "Germany has a transitional climate."
      ],
      gap: {
        text: "Germany is in the {0} of Europe. The summer is {1} and wet, and the winter is {2} and wet.",
        gaps: [
          { answer: "middle", options: ["middle", "north", "south"] },
          { answer: "warm",   options: ["warm", "hot", "cool"] },
          { answer: "cold",   options: ["cold", "mild", "warm"] }
        ]
      },
      tf: [
        { s: "Germany is in the middle of Europe.",       a: true,  why: "Germany is in the middle of Europe." },
        { s: "Germany has a Mediterranean climate.",       a: false, why: "Germany has a transitional climate." }
      ],
      table: { lage: "Mitte Europas (Beispiel: Berlin, Deutschland)", sommer: "warm und nass", winter: "kalt und nass",
               niederschlag: "nass im Sommer und im Winter", spanne: null }
    },
    {
      id: "ce", name: "Continental climate of Eastern Europe", short: "Continental E", color: "#eca99c", city: "moscow",
      label: [36.5, 50],
      rings: [cat([[27.5, 57.7]], K.C.slice(1), [[75, 43], [37, 43]], rev(K.D).slice(1, -1))],
      sentences: [
        "Moscow is in Russia, in the east of Europe.",
        "The summer is hot and the winter is very cold, so the temperature range is high.",
        "Most of the precipitation falls in summer."
      ],
      gap: {
        text: "In Russia the summer is {0} and the winter is {1}. The temperature range is {2}.",
        gaps: [
          { answer: "hot",       options: ["hot", "cool", "mild"] },
          { answer: "very cold", options: ["very cold", "mild", "warm"] },
          { answer: "high",      options: ["high", "small", "low"] }
        ]
      },
      tf: [
        { s: "In Russia most precipitation falls in summer.",  a: true,  why: "Most precipitation falls in summer." },
        { s: "In Russia the temperature range is small.",       a: false, why: "The temperature range is high." }
      ],
      table: { lage: "Osteuropa (Beispiel: Moskau, Russland)", sommer: "heiß", winter: "sehr kalt",
               niederschlag: "fällt überwiegend im Sommer", spanne: "groß (hoch)" }
    }
  ];

  /* ------------------------------------------------------------- Key Terms */
  // term: Wortlaut wie im Buch. def: einfache englische Erklaerung (eigene Worte). de: deutsche Hilfe.
  var TERMS = [
    { id: "continental",   term: "continental climate",   def: "A continental climate is far from the sea. It has a big temperature range and cold winters.",
      de: "Kontinentalklima: weit weg vom Meer, große Temperaturspanne, kalte Winter." },
    { id: "maritime",      term: "maritime climate",      def: "A maritime climate is near the sea. The summers are cool, and it is wet in summer and in winter.",
      de: "Seeklima: nah am Meer, kühle Sommer, im Sommer und im Winter nass." },
    { id: "mediterranean", term: "Mediterranean climate", def: "A Mediterranean climate has hot, dry summers and mild, wet winters.",
      de: "Mittelmeerklima: heiße, trockene Sommer und milde, nasse Winter." },
    { id: "range",         term: "temperature range",     def: "The temperature range is the difference between the warmest and the coldest month.",
      de: "Temperaturspanne: Unterschied zwischen dem wärmsten und dem kältesten Monat." },
    { id: "transitional",  term: "transitional climate",  def: "A transitional climate is between a maritime and a continental climate.",
      de: "Übergangsklima: liegt zwischen Seeklima und Kontinentalklima." }
  ];

  /* ------------------------------------------------ Helpful words and phrases */
  // Wortlaut wie im Buch ("Helpful words and phrases for TASK 2"). parts: Text, c = Auswahl (zwei Moeglichkeiten),
  // s = freie Luecke (Bank: of | city | area | num).  example: Vorlage-Beispiel (eigene Formulierung, bitte pruefen).
  var PHRASES = [
    { id: "p1", text: "In the north / east … the temperature is higher / lower than in the south / west …",
      parts: [ "In the ", { c: ["north", "east"] }, " ", { s: "of" }, " the temperature is ", { c: ["higher", "lower"] }, " than in the ", { c: ["south", "west"] }, " ", { s: "of" }, "." ],
      example: "In the north of Europe the temperature is lower than in the south of Europe." },
    { id: "p2", text: "There is less / more precipitation in … than in …",
      parts: [ "There is ", { c: ["less", "more"] }, " precipitation in ", { s: "city" }, " than in ", { s: "city" }, "." ],
      example: "There is more precipitation in Tromsø than in Rome." },
    { id: "p3", text: "Whereas the temperature / amount of precipitation in the … is … °C / mm it is … °C / mm in the …",
      parts: [ "Whereas the ", { c: ["temperature", "amount of precipitation"] }, " in the ", { s: "area" }, " is ", { s: "num" }, " ", { c: ["°C", "mm"] }, " it is ", { s: "num" }, " ", { c: ["°C", "mm"] }, " in the ", { s: "area" }, "." ],
      example: "Whereas the temperature in the north is 2.9 °C it is 15.4 °C in the south." },
    { id: "p4", text: "In contrast to … there is less / more precipitation in …",
      parts: [ "In contrast to ", { s: "city" }, " there is ", { c: ["less", "more"] }, " precipitation in ", { s: "city" }, "." ],
      example: "In contrast to Rome there is more precipitation in Tromsø." },
    { id: "p5", text: "In contrast to … the temperature is higher / lower than in …",
      parts: [ "In contrast to ", { s: "city" }, " the temperature is ", { c: ["higher", "lower"] }, " than in ", { s: "city" }, "." ],
      example: "In contrast to Tromsø the temperature in Rome is higher." }
  ];
  var BANKS = {
    of: ["of Europe"],
    area: ["north", "south", "west", "east", "middle of Europe"],
    city: CITIES.map(function (c) { return c.name; }),
    num: ["2.9", "4.5", "5.0", "8.9", "9.2", "15.4", "589", "651", "689", "735", "756", "1,000"]
  };

  /* ----------------------------------------------- Schreibaufgaben (Tasks 2, 3) */
  var WRITING = [
    {
      id: "task2", title: "Task 2", dir: "north → south",
      prompt: "Describe how the climate in Europe changes from north to south.",
      model: [
        "In the north of Europe the temperature is lower than in the south of Europe.",
        "Whereas the temperature in the north is 2.9 °C it is 15.4 °C in the south.",
        "There is more precipitation in Tromsø than in Rome.",
        "In the north the winters are long and cold and the summers are cool. In the south the summers are hot and dry and the winters are mild."
      ],
      values: ["Tromsø: 2.9 °C, 1,000 mm", "Rome: 15.4 °C, 756 mm"],
      checklist: ["I name the direction (north → south).", "I compare the temperature.", "I compare the precipitation.",
                  "I use numbers from the city profiles (°C, mm).", "I use phrases from the list."]
    },
    {
      id: "task3", title: "Task 3", dir: "west → east",
      prompt: "Describe how the climate in Europe changes from west to east.",
      model: [
        "In the east of Europe the temperature is lower than in the west of Europe.",
        "Whereas the temperature in the west is 9.2 °C it is 5.0 °C in the east.",
        "In Ireland the winters are mild and the summers are cool, so the temperature range is small.",
        "In contrast to Ireland, Russia has hot summers and very cold winters, so the temperature range is high.",
        "There is less precipitation in Berlin than in Dublin."
      ],
      values: ["Dublin: 9.2 °C, 735 mm", "Berlin: 8.9 °C, 589 mm", "Moscow: 5.0 °C, 689 mm"],
      checklist: ["I name the direction (west → east).", "I compare the temperature.", "I compare the precipitation.",
                  "I use numbers from the city profiles (°C, mm).", "I mention the temperature range (small / high).", "I use phrases from the list."]
    }
  ];

  /* ----------------------------------------------------------- Symbolbilder */
  // Eigene, einfache Symbole (64x64, currentColor). Keine Buchbilder.
  var ICONS = {
    mn: '<path d="M32 8v32M20 14l24 12M44 14L20 26" /><circle cx="32" cy="24" r="3" fill="currentColor"/><path d="M8 50q6-6 12 0t12 0 12 0 12 0" />',
    cn: '<rect x="27" y="8" width="10" height="34" rx="5"/><circle cx="32" cy="48" r="9"/><path d="M32 30v18" stroke-width="5"/><path d="M42 16h8M42 24h8M42 32h8"/>',
    mw: '<path d="M32 6c9 14 14 21 14 28a14 14 0 0 1-28 0c0-7 5-14 14-28z"/><path d="M14 54l4-8M26 58l4-8M38 58l4-8M50 54l4-8"/>',
    med: '<circle cx="32" cy="32" r="12"/><path d="M32 6v8M32 50v8M6 32h8M50 32h8M13.6 13.6l5.6 5.6M44.8 44.8l5.6 5.6M13.6 50.4l5.6-5.6M44.8 19.2l5.6-5.6"/>',
    tr: '<circle cx="24" cy="24" r="9"/><path d="M24 6v5M6 24h5M11 11l4 4M37 11l-4 4"/><path d="M22 52h26a9 9 0 0 0 0-18 12 12 0 0 0-23 3 8 8 0 0 0-3 15z"/>',
    ce: '<rect x="27" y="6" width="10" height="38" rx="5"/><circle cx="32" cy="50" r="9"/><path d="M32 22v28" stroke-width="5"/><path d="M46 16l5-6 5 6M46 40l5 6 5-6"/>'
  };

  /* ---------------------------------------------------------------- Fragen */
  // Jede Frage hat genau eine richtige Antwort und eine kurze Erklaerung in einfachem Englisch.
  // type: "mc" (Auswahl, answer = Text der richtigen Option), "tf" (true/false), "map" (auf der Karte tippen)
  // level: "wissen" | "anwenden". tags: fuer die Schwachstellen-Anzeige (region:<id>, term:<id>, skill:<name>).
  // values: Werte aus den Steckbriefen, die in der Auswertung angezeigt werden.
  var Q = [];
  function mc(level, q, answer, wrong, explain, tags, values) {
    Q.push({ level: level, type: "mc", q: q, answer: answer, options: [answer].concat(wrong), explain: explain, tags: tags || [], values: values || [] });
  }
  function tfq(level, s, a, why, tags) {
    Q.push({ level: level, type: "tf", q: s, answer: a, explain: why, tags: tags || [], values: [] });
  }
  function city(id) { for (var i = 0; i < CITIES.length; i++) { if (CITIES[i].id === id) { return CITIES[i]; } } }
  function region(id) { for (var i = 0; i < REGIONS.length; i++) { if (REGIONS[i].id === id) { return REGIONS[i]; } } }
  function tv(c) { return c.name + ": " + c.temp + " °C"; }
  function pv(c) { return c.name + ": " + c.prec.toLocaleString("en-US") + " mm"; }

  /* --- Wissen: Begriffe */
  mc("wissen", "Which climate is between a maritime and a continental climate?", "transitional climate",
     ["Mediterranean climate", "maritime climate", "continental climate"],
     "A transitional climate is between a maritime and a continental climate. Germany has a transitional climate.", ["term:transitional", "region:tr"]);
  mc("wissen", "What does “temperature range” mean?", "the difference between the warmest and the coldest month",
     ["the temperature on a summer day", "the amount of rain in one year", "the temperature of the sea"],
     "The temperature range is the difference between the warmest and the coldest month.", ["term:range"]);
  mc("wissen", "Which climate has hot, dry summers and mild, wet winters?", "Mediterranean climate",
     ["maritime climate", "continental climate", "transitional climate"],
     "In a Mediterranean climate the summers are hot and dry and the winters are mild and wet.", ["term:mediterranean", "region:med"]);
  mc("wissen", "A continental climate is …", "far from the sea",
     ["near the sea", "only in the south", "always hot"],
     "A continental climate is far from the sea. Russia and Finland have this climate.", ["term:continental"]);
  mc("wissen", "A maritime climate is …", "near the sea",
     ["far from the sea", "always dry", "always hot"],
     "A maritime climate is near the sea. The summers are cool, and it is wet in summer and in winter.", ["term:maritime"]);
  mc("wissen", "In Ireland the temperature range is …", "small",
     ["high", "very big", "bigger than in Russia"],
     "In Ireland the winters are mild and the summers are cool. So the temperature range is small.", ["term:range", "region:mw"]);
  mc("wissen", "In Russia the temperature range is …", "high",
     ["small", "very low", "smaller than in Ireland"],
     "Russia has hot summers and very cold winters. So the temperature range is high.", ["term:range", "region:ce"]);

  /* --- Wissen: Aussagen zu den Regionen */
  mc("wissen", "In Europe the climate changes …", "from north to south and from west to east",
     ["only from north to south", "only from west to east", "it is the same everywhere"],
     "The climate changes from north to south and from west to east.", ["skill:direction"]);
  mc("wissen", "Germany has a … climate.", "transitional",
     ["Mediterranean", "maritime", "continental"],
     "Germany is in the middle of Europe and has a transitional climate.", ["region:tr", "term:transitional"]);
  mc("wissen", "In Russia most precipitation falls in …", "summer",
     ["winter", "spring", "the same amount in every season"],
     "In Russia most precipitation falls in summer.", ["region:ce"]);
  mc("wissen", "In northern Norway the precipitation in winter mostly falls as …", "snow",
     ["rain", "hail", "fog"],
     "In the north-west of Europe the winter precipitation is mostly snow.", ["region:mn"]);
  mc("wissen", "In Ireland the amount of precipitation is …", "about the same all year",
     ["highest in summer only", "highest in winter only", "zero in summer"],
     "Ireland has a constant amount of precipitation all year: it is wet in summer and in winter.", ["region:mw"]);
  REGIONS.forEach(function (r) {
    r.tf.forEach(function (t) { tfq("wissen", t.s, t.a, t.why, ["region:" + r.id]); });
  });

  /* --- Anwenden: Werte vergleichen (nur aus den Steckbriefen) */
  function pick(id) { return city(id); }
  mc("anwenden", "Which of these cities has the highest annual temperature?", "Rome", ["Tromsø", "Helsinki", "Berlin"],
     "Rome has the highest annual temperature.", ["skill:compare"], [tv(pick("rome")), tv(pick("berlin")), tv(pick("helsinki")), tv(pick("tromso"))]);
  mc("anwenden", "Which of these cities has the lowest annual temperature?", "Tromsø", ["Dublin", "Berlin", "Moscow"],
     "Tromsø has the lowest annual temperature.", ["skill:compare"], [tv(pick("tromso")), tv(pick("moscow")), tv(pick("berlin")), tv(pick("dublin"))]);
  mc("anwenden", "Which of these cities has the most precipitation in a year?", "Tromsø", ["Rome", "Dublin", "Moscow"],
     "Tromsø has the most precipitation.", ["skill:compare"], [pv(pick("tromso")), pv(pick("rome")), pv(pick("dublin")), pv(pick("moscow"))]);
  mc("anwenden", "Which of these cities has the least precipitation in a year?", "Berlin", ["Helsinki", "Moscow", "Dublin"],
     "Berlin has the least precipitation.", ["skill:compare"], [pv(pick("berlin")), pv(pick("helsinki")), pv(pick("moscow")), pv(pick("dublin"))]);
  mc("anwenden", "Which of these cities is the highest above sea level?", "Moscow", ["Dublin", "Berlin", "Helsinki"],
     "Moscow is 156 m above sea level. The other cities are lower.", ["skill:compare"],
     ["Moscow: 156 m", "Dublin: 93 m", "Berlin: 58 m", "Helsinki: 56 m"]);
  mc("anwenden", "Which of these cities is the lowest above sea level?", "Rome", ["Tromsø", "Helsinki", "Berlin"],
     "Rome is only 3 m above sea level.", ["skill:compare"], ["Rome: 3 m", "Tromsø: 8 m", "Helsinki: 56 m", "Berlin: 58 m"]);
  [["dublin", "berlin"], ["helsinki", "moscow"], ["tromso", "helsinki"], ["rome", "berlin"], ["moscow", "dublin"], ["berlin", "moscow"]].forEach(function (p) {
    var a = city(p[0]), b = city(p[1]), w = a.temp > b.temp ? a : b, l = a.temp > b.temp ? b : a;
    mc("anwenden", "Which city has the higher annual temperature: " + a.name + " or " + b.name + "?", w.name, [l.name],
       w.name + " has the higher annual temperature.", ["skill:compare"], [tv(a), tv(b)]);
  });
  [["rome", "dublin"], ["moscow", "berlin"], ["helsinki", "dublin"], ["tromso", "rome"], ["berlin", "helsinki"], ["moscow", "rome"]].forEach(function (p) {
    var a = city(p[0]), b = city(p[1]), w = a.prec > b.prec ? a : b, l = a.prec > b.prec ? b : a;
    mc("anwenden", "Which city has more precipitation in a year: " + a.name + " or " + b.name + "?", w.name, [l.name],
       "There is more precipitation in " + w.name + " than in " + l.name + ".", ["skill:compare"], [pv(a), pv(b)]);
  });

  /* --- Anwenden: Stadt <-> Region */
  var DISTRACTORS = {
    tromso: ["mw", "cn", "tr"], helsinki: ["ce", "mn", "tr"], dublin: ["mn", "tr", "med"],
    rome: ["tr", "mw", "ce"], berlin: ["mw", "cn", "ce"], moscow: ["cn", "tr", "med"]
  };
  CITIES.forEach(function (c) {
    mc("anwenden", "Which climate region is " + c.name + " (" + c.country + ") in?", region(c.region).name,
       DISTRACTORS[c.id].map(function (id) { return region(id).name; }),
       c.name + " is in the region “" + region(c.region).name + "”.", ["region:" + c.region, "skill:map"], [c.name + " → " + region(c.region).short]);
  });
  var CITYOPTS = {
    mn: ["rome", "berlin", "moscow"], cn: ["dublin", "rome", "berlin"], mw: ["moscow", "helsinki", "rome"],
    med: ["tromso", "dublin", "moscow"], tr: ["tromso", "rome", "dublin"], ce: ["dublin", "rome", "tromso"]
  };
  REGIONS.forEach(function (r) {
    mc("anwenden", "Which city is an example for the “" + r.name + "”?", city(r.city).name,
       CITYOPTS[r.id].map(function (id) { return city(id).name; }),
       city(r.city).name + " (" + city(r.city).country + ") is in this region.", ["region:" + r.id, "skill:map"], []);
  });

  /* --- Anwenden: auf der Karte tippen */
  CITIES.forEach(function (c) {
    Q.push({ level: "anwenden", type: "map", kind: "city", target: c.id, q: "Tap the city on the map: " + c.name,
             explain: c.name + " is in the region “" + region(c.region).name + "”.", tags: ["skill:map", "region:" + c.region], values: [] });
  });
  REGIONS.forEach(function (r) {
    Q.push({ level: "anwenden", type: "map", kind: "region", target: r.id, q: "Tap the region on the map: " + r.name,
             explain: "Example: " + city(r.city).name + ".", tags: ["skill:map", "region:" + r.id], values: [] });
  });

  window.CLIMATE = {
    cities: CITIES, regions: REGIONS, terms: TERMS, phrases: PHRASES, banks: BANKS,
    writing: WRITING, icons: ICONS, questions: Q
  };
})();
