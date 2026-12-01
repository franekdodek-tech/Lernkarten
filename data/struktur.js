/*
 * Zentrale Konfiguration: Schulart -> Klasse -> Fach -> Lerneinheit.
 * Startseite, Klassenseiten und Fachseiten werden daraus aufgebaut.
 * Hinweis: absichtlich eine .js-Datei (kein .json), damit die Seite auch
 * per Doppelklick (file://) funktioniert.
 */
window.STRUKTUR = {
  titel: "Lernkarten",

  /* Alle Faecher einmal zentral: Name, Symbol (Emoji), Farbe, helle Farbe. */
  faecher: {
    deutsch:        { name: "Deutsch",        icon: "📖", farbe: "#a8323e", hell: "#fdecee" },
    mathe:          { name: "Mathematik",     icon: "📐", farbe: "#2b5fa8", hell: "#e9f0fb" },
    englisch:       { name: "Englisch",       icon: "🇬🇧", farbe: "#6c3483", hell: "#f5eef8" },
    sachunterricht: { name: "Sachunterricht", icon: "🌱", farbe: "#2e7d5b", hell: "#e8f6ef" },
    biologie:       { name: "Biologie",       icon: "🐟", farbe: "#1b7a4e", hell: "#e8f8f0" },
    erdkunde:       { name: "Erdkunde",       icon: "🌍", farbe: "#8b4513", hell: "#fff3e8" },
    geschichte:     { name: "Geschichte",     icon: "🏰", farbe: "#8a6d1d", hell: "#fbf5e2" }
  },

  schularten: [
    {
      id: "grundschule",
      name: "Grundschule",
      klassen: [
        { id: "gs-3", name: "Klasse 3", faecher: ["deutsch", "mathe", "sachunterricht", "englisch"] }
      ]
    },
    {
      id: "gymnasium",
      name: "Gymnasium",
      klassen: [
        {
          id: "gym-5",
          name: "Klasse 5",
          hinweis: "Archiv / Wiederholung",
          faecher: ["deutsch", "mathe", "englisch", "biologie", "erdkunde"]
        },
        {
          id: "gym-6",
          name: "Klasse 6",
          faecher: ["deutsch", "mathe", "englisch", "biologie", "erdkunde", "geschichte"]
        }
      ]
    }
  ],

  /*
   * Lerneinheiten, Schluessel: "<klassen-id>/<fach-id>".
   * Eintrag: { titel, datei, status } - datei relativ zum Hauptordner,
   * status: "fertig" oder "in-arbeit". Faecher ohne Eintrag zeigen
   * "Lerneinheiten in Vorbereitung".
   */
  einheiten: {
    "gym-5/erdkunde": [
      { titel: "Städte & Klima", datei: "gymnasium/klasse-5/erdkunde/staedte-klima.html", status: "fertig" }
    ],
    "gym-6/erdkunde": [
      { titel: "Europa – Länder und Hauptstädte", datei: "gymnasium/klasse-6/erdkunde/europa-karte.html", status: "fertig" },
      { titel: "European Climatic Regions", datei: "gymnasium/klasse-6/erdkunde/european-climatic-regions.html", status: "in-arbeit" }
    ],
    "gym-5/biologie": [
      { titel: "Fische & Amphibien", datei: "gymnasium/klasse-5/biologie/fische-amphibien.html", status: "fertig" }
    ]
  }
};
