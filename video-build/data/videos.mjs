/* Drehbücher für die PhysikLab-Lernvideos.
   Jede Szene: Sprechertext + Layout. Die Bilddateien liegen in
   video-build/assets/img und werden pro Projekt kopiert. */

export const videos = [
  {
    id: "bewegung",
    episode: 1,
    title: "Geschwindigkeit",
    subtitle: "Wie schnell ist schnell?",
    topic: "bewegungen",
    accent: "#f2711c",
    description: "Was bedeutet es, acht Meter pro Sekunde schnell zu sein? Der Film erklärt Geschwindigkeit, Einheiten und Diagramme an einem Sprint und einer Autofahrt.",
    images: ["sprint", "speedometer", "ice"],
    scenes: [
      { id: "s1", type: "hero", kicker: "MECHANIK · FOLGE 01", title: "Geschwindigkeit", sub: "Wie schnell ist schnell?", image: "sprint",
        narr: "Ein Sprinter läuft hundert Meter in knapp zehn Sekunden. Aber wie schnell ist das eigentlich? Geschwindigkeit beschreibt Weg pro Zeit." },
      { id: "s2", type: "explain", kicker: "DIE FORMEL", title: "Weg durch Zeit", image: "speedometer", formula: "v = s / t", note: "v in m/s · s in m · t in s",
        narr: "Die Formel ist einfach: v gleich s durch t. Bei hundert Metern in zwölf Komma fünf Sekunden sind das acht Meter pro Sekunde." },
      { id: "s3", type: "number", kicker: "UMRECHNEN", title: "m/s oder km/h?", big: "28,8", unit: "km/h", text: "8 m/s · 3,6 = 28,8 km/h", image: "ice",
        narr: "Mal drei Komma sechs ergibt achtundzwanzig Komma acht Kilometer pro Stunde. Im Alltag rechnen wir in km/h, in der Physik in m/s." },
      { id: "s4", type: "diagram", kicker: "DIAGRAMM", title: "Die Steigung zählt", diagram: "motion-graphs",
        narr: "Im Weg-Zeit-Diagramm ist die Geschwindigkeit die Steigung. Je steiler die Gerade, desto schneller. Eine waagerechte Linie heißt: Stillstand." },
      { id: "s5", type: "number", kicker: "BESCHLEUNIGUNG", title: "Schneller werden", big: "2,8", unit: "m/s²", text: "0–100 km/h in 10 s", image: "speedometer",
        narr: "Bei einer beschleunigten Bewegung ändert sich die Geschwindigkeit. Ein Auto, das in zehn Sekunden auf hundert beschleunigt, schafft etwa zwei Komma acht Meter pro Sekunde im Quadrat." },
      { id: "s6", type: "explain", kicker: "DIAGRAMM LESEN", title: "Die Fläche ist der Weg", image: "ice", formula: "s = Fläche unter v(t)",
        narr: "Im Geschwindigkeits-Zeit-Diagramm entspricht die Fläche unter der Kurve dem Weg. So liest du Wege ab, ohne eine Formel umzustellen." },
      { id: "s7", type: "recap", kicker: "MERKE", title: "Drei Dinge, die bleiben",
        points: [["01", "Geschwindigkeit ist Weg pro Zeit", "v = s / t – immer mit Einheit."], ["02", "Steigung im s-t-Diagramm", "Steiler heißt schneller."], ["03", "Fläche im v-t-Diagramm", "Die Fläche unter der Kurve ist der Weg."]],
        narr: "Merke: Geschwindigkeit ist Weg pro Zeit. Achte auf die Einheit und lies Diagramme wie eine Geschichte." }
    ]
  },
  {
    id: "kraft",
    episode: 2,
    title: "Kraft und Beschleunigung",
    subtitle: "Warum Dinge in Bewegung kommen",
    topic: "kraefte",
    accent: "#f2711c",
    description: "Vom vollen Einkaufswagen bis zur Rakete: Der Film zeigt, was Kraft ist, wie man sie berechnet und warum F = m · a die wichtigste Formel der Mechanik ist.",
    images: ["apple", "newton", "car"],
    scenes: [
      { id: "s1", type: "hero", kicker: "MECHANIK · FOLGE 02", title: "Kraft", sub: "Warum Dinge in Bewegung kommen", image: "apple",
        narr: "Warum setzt sich ein voller Einkaufswagen langsamer in Bewegung als ein leerer? Die Antwort heißt Kraft. Sie verformt Körper oder ändert ihre Bewegung." },
      { id: "s2", type: "explain", kicker: "NEWTON", title: "Kraft hat eine Richtung", image: "newton", formula: "F = m · a", note: "F in Newton · m in kg · a in m/s²",
        narr: "Kraft misst man in Newton. Ein Newton beschleunigt ein Kilogramm mit einem Meter pro Sekunde im Quadrat. Kräfte haben Betrag und Richtung." },
      { id: "s3", type: "number", kicker: "GEWICHTSKRAFT", title: "Die Erde zieht", big: "490", unit: "N", text: "F_G = 50 kg · 9,81 m/s²", image: "newton",
        narr: "Auf der Erde zieht die Schwerkraft. Die Gewichtskraft ist Masse mal Fallbeschleunigung. Fünfzig Kilogramm entsprechen etwa vierhundertneunzig Newton." },
      { id: "s4", type: "diagram", kicker: "KRAFT UND MASSE", title: "F = m · a", diagram: "force-vector",
        narr: "Newtons zweites Gesetz verbindet Kraft, Masse und Beschleunigung: F gleich m mal a. Bei gleicher Kraft beschleunigt eine kleinere Masse stärker." },
      { id: "s5", type: "number", kicker: "RECHENBEISPIEL", title: "Das Auto", big: "3600", unit: "N", text: "1200 kg · 3 m/s²", image: "car",
        narr: "Ein Auto mit zwölfhundert Kilogramm und drei Metern pro Sekunde im Quadrat braucht dreitausendsechshundert Newton. Diese Kraft bringen die Reifen auf die Straße." },
      { id: "s6", type: "diagram", kicker: "ZWEI KRÄFTE", title: "Das Kräfteparallelogramm", diagram: "force-parallelogram",
        narr: "Wirken zwei Kräfte in verschiedene Richtungen, addierst du sie mit dem Kräfteparallelogramm. Die Diagonale zeigt die resultierende Kraft." },
      { id: "s7", type: "recap", kicker: "MERKE", title: "Drei Dinge, die bleiben",
        points: [["01", "Kraft ändert Bewegung", "Oder sie verformt einen Körper."], ["02", "F = m · a", "Kraft ist Masse mal Beschleunigung."], ["03", "Kräfte sind Vektoren", "Richtung und Betrag zählen."]],
        narr: "Merke: Kraft ist Masse mal Beschleunigung. Ohne resultierende Kraft bleibt der Bewegungszustand gleich." }
    ]
  },
  {
    id: "stromkreis",
    episode: 3,
    title: "Das Ohmsche Gesetz",
    subtitle: "Spannung, Strom und Widerstand",
    topic: "widerstand",
    accent: "#2563c9",
    description: "Batterie, Lampe, zwei Drähte: Der Film erklärt, was im Stromkreis fließt, was Spannung antreibt und wie U = R · I funktioniert.",
    images: ["battery", "bulb", "circuit"],
    scenes: [
      { id: "s1", type: "hero", kicker: "ELEKTRIZITÄT · FOLGE 03", title: "Stromkreis", sub: "Spannung, Strom und Widerstand", image: "battery",
        narr: "Eine Batterie, eine Lampe und zwei Drähte – mehr braucht ein Stromkreis nicht. Doch was fließt da eigentlich?" },
      { id: "s2", type: "explain", kicker: "STROMSTÄRKE", title: "Ladung pro Zeit", image: "bulb", formula: "I = Q / t", note: "I in Ampere · Q in Coulomb · t in Sekunden",
        narr: "Elektronen bewegen sich gerichtet durch den Leiter. Die Stromstärke gibt an, wie viel Ladung pro Sekunde fließt. Ein Ampere ist ein Coulomb pro Sekunde." },
      { id: "s3", type: "explain", kicker: "SPANNUNG", title: "Der Antrieb", image: "circuit", formula: "U = R · I", note: "U in Volt · R in Ohm · I in Ampere",
        narr: "Die Spannung ist der Antrieb. Sie sagt, wie viel Energie pro Ladung bereitsteht. Eine Batterie mit eineinhalb Volt liefert eineinhalb Joule pro Coulomb." },
      { id: "s4", type: "diagram", kicker: "REIHENSCHALTUNG", title: "Ein Weg für den Strom", diagram: "circuit-series",
        narr: "Der Widerstand bremst den Strom. Das Ohmsche Gesetz verbindet alle drei Größen: U gleich R mal I." },
      { id: "s5", type: "number", kicker: "RECHENBEISPIEL", title: "20 Ohm an 10 Volt", big: "0,5", unit: "A", text: "I = U / R = 10 V / 20 Ω", image: "circuit",
        narr: "Bei zwanzig Ohm und zehn Volt fließt ein halbes Ampere. Verdoppelst du die Spannung, verdoppelt sich auch die Stromstärke." },
      { id: "s6", type: "diagram", kicker: "PARALLELSCHALTUNG", title: "Zwei Wege für den Strom", diagram: "circuit-parallel",
        narr: "In der Reihenschaltung addieren sich die Widerstände. In der Parallelschaltung ist der Gesamtwiderstand kleiner als der kleinste Einzelwiderstand." },
      { id: "s7", type: "recap", kicker: "MERKE", title: "Drei Dinge, die bleiben",
        points: [["01", "Spannung treibt", "Sie gibt Energie pro Ladung an."], ["02", "Widerstand bremst", "R = U / I."], ["03", "U = R · I", "Das Ohmsche Gesetz verbindet alle drei."]],
        narr: "Merke: Spannung treibt, Widerstand bremst, Stromstärke zeigt, wie viel fließt. U gleich R mal I." }
    ]
  },
  {
    id: "linse",
    episode: 4,
    title: "Wie eine Linse ein Bild macht",
    subtitle: "Von der Kamera bis zur Lupe",
    topic: "brechung-linsen",
    accent: "#0e7a6b",
    description: "Licht, Brechung und Linsen: Der Film zeigt, wie aus Strahlen ein Bild wird und wie die Linsengleichung funktioniert.",
    images: ["cameralens", "eye", "magnifier", "telescope"],
    scenes: [
      { id: "s1", type: "hero", kicker: "OPTIK · FOLGE 04", title: "Die Linse", sub: "Wie aus Licht ein Bild wird", image: "cameralens",
        narr: "Eine Kamera, ein Auge und eine Lupe haben eines gemeinsam: eine Linse. Sie bündelt Licht und erzeugt ein Bild." },
      { id: "s2", type: "explain", kicker: "BRECHUNG", title: "Licht ändert die Richtung", image: "eye", formula: "Luft → Glas", note: "Beim Übergang wird das Licht zum Lot hin gebrochen.",
        narr: "Licht breitet sich geradlinig aus, bis es auf eine Grenzfläche trifft. Beim Übergang in Glas oder Wasser ändert es seine Richtung. Das nennt man Brechung." },
      { id: "s3", type: "explain", kicker: "SAMMELLINSE", title: "Strahlen treffen sich", image: "magnifier", formula: "1/f = 1/g + 1/b", note: "f: Brennweite · g: Gegenstandsweite · b: Bildweite",
        narr: "Eine Sammellinse ist in der Mitte dicker als am Rand. Parallel einfallende Strahlen treffen sich im Brennpunkt. Der Abstand heißt Brennweite f." },
      { id: "s4", type: "diagram", kicker: "STRAHLENGANG", title: "Drei Strahlen, ein Bild", diagram: "lens",
        narr: "Die Linsengleichung lautet eins durch f gleich eins durch g plus eins durch b. g ist der Abstand zum Gegenstand, b der Abstand zum Bild." },
      { id: "s5", type: "number", kicker: "RECHENBEISPIEL", title: "f = 10 cm, g = 30 cm", big: "15", unit: "cm", text: "b = 15 cm · Bild halb so groß", image: "telescope",
        narr: "Bei einer Brennweite von zehn Zentimetern und einem Gegenstand in dreißig Zentimetern entsteht das Bild fünfzehn Zentimeter hinter der Linse. Es ist halb so groß und umgekehrt." },
      { id: "s6", type: "diagram", kicker: "LUPE", title: "Näher als die Brennweite", diagram: "lens-virtual",
        narr: "Ist der Gegenstand näher als die Brennweite, entsteht ein virtuelles, aufrechtes und vergrößertes Bild. So funktioniert die Lupe." },
      { id: "s7", type: "recap", kicker: "MERKE", title: "Drei Dinge, die bleiben",
        points: [["01", "Brechung", "Licht ändert am Übergang seine Richtung."], ["02", "Sammellinse", "Parallelstrahlen treffen sich im Brennpunkt."], ["03", "1/f = 1/g + 1/b", "Die Linsengleichung sagt, wo das Bild entsteht."]],
        narr: "Merke: Eine Linse bündelt Licht. Die Linsengleichung sagt dir, wo das Bild entsteht." }
    ]
  }
];
