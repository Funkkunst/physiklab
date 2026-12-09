/* =========================================================
   PhysikLab – Inhalte für Klasse 9 (G9)
   Mechanik · Elektrizität · Optik · Wärme
   Alles statisch und lokal – keine API, keine Tracking-Dienste.
   ========================================================= */

window.PHYSIK = (function () {
  "use strict";

  const areas = {
    mechanik: {
      id: "mechanik",
      name: "Mechanik",
      color: "#f2711c",
      soft: "#fdeee3",
      desc: "Bewegung, Kräfte, Energie und Druck",
      span: "Bewegung · Kraft · Energie",
      icon: "motion"
    },
    elektrizitaet: {
      id: "elektrizitaet",
      name: "Elektrizität",
      color: "#2563c9",
      soft: "#e6eefb",
      desc: "Stromkreise, Widerstand und elektrische Energie",
      span: "Strom · Spannung · Widerstand",
      icon: "bolt"
    },
    optik: {
      id: "optik",
      name: "Optik",
      color: "#0e7a6b",
      soft: "#e2f3ef",
      desc: "Licht, Spiegel, Brechung und Linsen",
      span: "Licht · Reflexion · Brechung",
      icon: "light"
    },
    waerme: {
      id: "waerme",
      name: "Wärme",
      color: "#b23b3b",
      soft: "#f9e8e5",
      desc: "Temperatur, Wärmeenergie und Aggregatzustände",
      span: "Temperatur · Wärme · Energie",
      icon: "heat"
    }
  };

  const topics = [
    /* ================= MECHANIK ================= */
    {
      id: "bewegungen",
      area: "mechanik",
      title: "Bewegungen beschreiben",
      short: "Wie du Weg, Zeit und Geschwindigkeit sauber misst und in Diagrammen liest.",
      intro: "Ob Fahrrad, Zug oder fallender Ball: Bewegungen lassen sich mit wenigen Größen beschreiben. Du lernst, Geschwindigkeiten zu berechnen und Diagramme zu deuten.",
      minutes: 24,
      level: 1,
      icon: "motion",
      goals: [
        "Weg, Zeit und Geschwindigkeit unterscheiden",
        "m/s und km/h sicher umrechnen",
        "gleichförmige und beschleunigte Bewegung erkennen",
        "s-t- und v-t-Diagramme lesen"
      ],
      merksatz: "Geschwindigkeit ist Weg pro Zeit: v = s / t. Die Steigung im s-t-Diagramm ist die Geschwindigkeit.",
      lessons: [
        {
          id: "weg-zeit",
          title: "Weg, Zeit und Geschwindigkeit",
          minutes: 12,
          blocks: [
            { t: "p", text: "Eine Bewegung beschreibst du immer relativ zu einem Bezugssystem. Ein Fahrgast im fahrenden Zug sitzt für den Sitznachbarn still, für eine Person am Bahnsteig bewegt er sich mit 120 km/h. Erst wenn du festlegst, worauf du dich beziehst, ergeben Angaben wie „schnell“ oder „langsam“ einen Sinn." },
            { t: "def", term: "Geschwindigkeit", text: "Die Geschwindigkeit v gibt an, welchen Weg s ein Körper in einer bestimmten Zeit t zurücklegt. Sie wird in Meter pro Sekunde (m/s) oder Kilometer pro Stunde (km/h) angegeben." },
            { t: "formula", lines: ["v = s / t", "s = v · t", "t = s / v"], caption: "Gilt für gleichförmige Bewegungen, also für eine konstante Geschwindigkeit." },
            { t: "p", text: "Die Umrechnung zwischen den Einheiten ist wichtig: 1 m/s = 3,6 km/h. Du multiplizierst also mit 3,6, wenn du von m/s in km/h umrechnen willst, und teilst durch 3,6 für den umgekehrten Weg." },
            { t: "example", title: "Ein Sprinter läuft 100 m in 12,5 s", steps: ["Gegeben: s = 100 m, t = 12,5 s", "Gesucht: v in m/s und km/h", "v = 100 m / 12,5 s = 8 m/s", "8 · 3,6 = 28,8 km/h"], result: "Der Sprinter ist im Mittel 8 m/s bzw. 28,8 km/h schnell." },
            { t: "note", label: "Merke", text: "Die Formel liefert die Durchschnittsgeschwindigkeit. Ein Sprinter startet langsam und wird schneller – seine Momentangeschwindigkeit ist am Ende größer als 8 m/s." },
            { t: "figure", kind: "motion-graphs", caption: "Links: Weg-Zeit-Diagramm mit konstanter Steigung. Rechts: Geschwindigkeits-Zeit-Diagramm mit waagerechter Linie." }
          ]
        },
        {
          id: "gleichfoermig-beschleunigt",
          title: "Gleichförmig und beschleunigt",
          minutes: 12,
          blocks: [
            { t: "p", text: "Bei einer gleichförmigen Bewegung ändert sich die Geschwindigkeit nicht. Im s-t-Diagramm entsteht eine Gerade, im v-t-Diagramm eine waagerechte Linie. Bei einer beschleunigten Bewegung wird der Körper schneller oder langsamer." },
            { t: "def", term: "Beschleunigung", text: "Die Beschleunigung a beschreibt, wie schnell sich die Geschwindigkeit ändert. Sie ist die Geschwindigkeitsänderung Δv geteilt durch die benötigte Zeit Δt." },
            { t: "formula", lines: ["a = Δv / Δt", "v = a · t + v₀", "s = ½ · a · t² + v₀ · t"], caption: "Einheit der Beschleunigung: m/s². v₀ ist die Anfangsgeschwindigkeit." },
            { t: "example", title: "Ein Auto beschleunigt von 0 auf 100 km/h in 10 s", steps: ["100 km/h : 3,6 = 27,8 m/s", "a = 27,8 m/s / 10 s", "a ≈ 2,78 m/s²"], result: "Das Auto beschleunigt im Mittel mit etwa 2,8 m/s²." },
            { t: "p", text: "In einem v-t-Diagramm entspricht die Fläche unter dem Graphen dem zurückgelegten Weg. Das ist ein mächtiges Werkzeug: Du musst nicht immer mit Formeln rechnen, sondern kannst den Weg auch grafisch bestimmen." },
            { t: "note", label: "Merke", text: "Konstante Geschwindigkeit bedeutet waagerechte Linie im v-t-Diagramm. Konstante Beschleunigung bedeutet dort eine ansteigende Gerade." }
          ]
        }
      ],
      quiz: [
        { q: "Ein Radfahrer legt 36 km in 2 Stunden zurück. Wie groß ist seine Durchschnittsgeschwindigkeit?", options: ["18 km/h", "36 km/h", "72 km/h", "9 km/h"], a: 0, e: "v = s / t = 36 km / 2 h = 18 km/h." },
        { q: "Wie rechnest du 20 m/s in km/h um?", options: ["20 : 3,6 = 5,6 km/h", "20 · 3,6 = 72 km/h", "20 · 10 = 200 km/h", "20 + 3,6 = 23,6 km/h"], a: 1, e: "Von m/s nach km/h multiplizierst du mit 3,6. 20 m/s entsprechen 72 km/h." },
        { q: "Was zeigt die Steigung im Weg-Zeit-Diagramm?", options: ["Die Beschleunigung", "Die Masse", "Die Geschwindigkeit", "Die Kraft"], a: 2, e: "Die Steigung Δs/Δt entspricht der Geschwindigkeit v." },
        { q: "Ein Auto fährt 10 s lang konstant 15 m/s. Welchen Weg legt es zurück?", options: ["1,5 m", "25 m", "150 m", "300 m"], a: 2, e: "s = v · t = 15 m/s · 10 s = 150 m." },
        { q: "Welche Einheit hat die Beschleunigung?", options: ["m/s", "m/s²", "N", "kg"], a: 1, e: "Beschleunigung ist Geschwindigkeitsänderung pro Zeit, also (m/s) / s = m/s²." }
      ]
    },
    {
      id: "kraefte",
      area: "mechanik",
      title: "Kräfte und ihre Wirkung",
      short: "Kräfte erkennen, messen, addieren und als Pfeile darstellen.",
      intro: "Kräfte sind unsichtbar, aber ihre Wirkung ist messbar: Sie verformen Körper oder ändern ihre Bewegung. Du lernst, Kräfte zu zeichnen und zu berechnen.",
      minutes: 26,
      level: 1,
      icon: "force",
      goals: [
        "Kraft als gerichtete Größe verstehen",
        "Masse und Gewichtskraft unterscheiden",
        "Kräfte mit dem Kräfteparallelogramm addieren",
        "Reibung und Federkraft erklären"
      ],
      merksatz: "Kräfte sind Vektoren: Sie haben einen Betrag und eine Richtung. Die Gewichtskraft berechnest du mit F_G = m · g.",
      lessons: [
        {
          id: "kraft-vektor",
          title: "Was eine Kraft ist",
          minutes: 13,
          blocks: [
            { t: "p", text: "Eine Kraft erkennst du an ihrer Wirkung. Sie kann einen Körper verformen, ihn beschleunigen oder seine Bewegungsrichtung ändern. In der Physik ist Kraft keine Eigenschaft eines Körpers, sondern immer eine Wechselwirkung zwischen zwei Körpern." },
            { t: "def", term: "Kraft", text: "Die Kraft F ist eine gerichtete Größe. Sie wird in Newton (N) gemessen. Ein Newton ist die Kraft, die einen Körper der Masse 1 kg mit 1 m/s² beschleunigt." },
            { t: "formula", lines: ["F_G = m · g", "g ≈ 9,81 N/kg"], caption: "Gewichtskraft auf der Erde. Die Masse m bleibt überall gleich, die Gewichtskraft hängt vom Ort ab." },
            { t: "p", text: "Im Alltag werden Masse und Gewicht oft verwechselt. Ein Rucksack hat überall auf der Erde dieselbe Masse von 5 kg. Seine Gewichtskraft beträgt hier aber etwa 49 N – auf dem Mond wäre sie deutlich kleiner." },
            { t: "example", title: "Gewichtskraft eines Schülers", steps: ["Masse m = 55 kg", "g = 9,81 N/kg", "F_G = 55 kg · 9,81 N/kg", "F_G ≈ 540 N"], result: "Der Schüler übt eine Gewichtskraft von rund 540 N aus." },
            { t: "figure", kind: "force-vector", caption: "Kräfte werden als Pfeile gezeichnet: Pfeillänge = Betrag, Pfeilspitze = Richtung." }
          ]
        },
        {
          id: "kraefte-addieren",
          title: "Kräfte addieren und zerlegen",
          minutes: 13,
          blocks: [
            { t: "p", text: "Wirken mehrere Kräfte auf einen Körper, kannst du sie zu einer resultierenden Kraft zusammenfassen. Zeigen sie in dieselbe Richtung, addierst du ihre Beträge. Wirken sie entgegengesetzt, subtrahierst du sie." },
            { t: "p", text: "Bei einem Winkel zwischen den Kräften hilft das Kräfteparallelogramm: Du zeichnest beide Kräfte als Pfeile vom selben Punkt aus und ergänzt sie zu einem Parallelogramm. Die Diagonale ist die resultierende Kraft." },
            { t: "formula", lines: ["F_res = F_1 + F_2  (gleiche Richtung)", "F_res = |F_1 − F_2|  (Gegenrichtung)"], caption: "Bei einem Winkel berechnest du die Resultierende mit dem Kräfteparallelogramm oder dem Kosinussatz." },
            { t: "def", term: "Federkraft", text: "Bei einer Feder ist die Kraft proportional zur Verlängerung: F = D · s. Die Federkonstante D wird in N/m angegeben. Diese Proportionalität gilt nur bis zur Belastungsgrenze." },
            { t: "p", text: "Reibung wirkt immer entgegen der Bewegungsrichtung. Haftreibung hält einen Körper fest, Gleitreibung bremst ihn während der Bewegung. Ohne Reibung könnten wir weder gehen noch bremsen." },
            { t: "note", label: "Merke", text: "Kräfte addieren sich wie Vektoren, nicht einfach wie Zahlen. Richtung und Winkel sind genauso wichtig wie der Betrag." }
          ]
        }
      ],
      quiz: [
        { q: "Welche Gewichtskraft hat ein Körper der Masse 10 kg auf der Erde (g ≈ 9,81 N/kg)?", options: ["10 N", "98,1 N", "1 N", "981 N"], a: 1, e: "F_G = m · g = 10 kg · 9,81 N/kg ≈ 98,1 N." },
        { q: "Was ist der Unterschied zwischen Masse und Gewichtskraft?", options: ["Masse ist in N, Gewichtskraft in kg", "Masse ist ortsunabhängig, Gewichtskraft hängt vom Ort ab", "Es gibt keinen Unterschied", "Gewichtskraft ist immer größer"], a: 1, e: "Die Masse bleibt gleich, die Gewichtskraft hängt von der Fallbeschleunigung g am jeweiligen Ort ab." },
        { q: "Zwei Kräfte von 3 N und 4 N wirken in dieselbe Richtung. Wie groß ist die resultierende Kraft?", options: ["1 N", "5 N", "7 N", "12 N"], a: 2, e: "Bei gleicher Richtung addieren sich die Beträge: 3 N + 4 N = 7 N." },
        { q: "Wie zeichnet man eine Kraft in einem Diagramm?", options: ["Als Kreis", "Als Pfeil mit Länge und Richtung", "Als Linie ohne Richtung", "Als Zahl ohne Einheit"], a: 1, e: "Kräfte sind Vektoren und werden als Pfeile dargestellt." },
        { q: "Was besagt das Hookesche Gesetz für eine Feder?", options: ["F = m · a", "F = D · s", "F = p · A", "F = U · I"], a: 1, e: "Die Federkraft ist proportional zur Verlängerung s: F = D · s." }
      ]
    },
    {
      id: "newtonsche-gesetze",
      area: "mechanik",
      title: "Newtons Gesetze",
      short: "Trägheit, Grundgesetz und Wechselwirkung – das Herz der Mechanik.",
      intro: "Isaac Newton beschrieb mit drei Gesetzen, warum sich Körper bewegen. Diese Gesetze erklären vom bremsenden Bus bis zum Raketenstart fast alles.",
      minutes: 25,
      level: 2,
      icon: "newton",
      goals: [
        "das Trägheitsprinzip erklären",
        "Kraft, Masse und Beschleunigung berechnen",
        "Wechselwirkungskräfte erkennen",
        "Alltagsphänomene physikalisch deuten"
      ],
      merksatz: "Kraft ist Masse mal Beschleunigung: F = m · a. Wirkt keine Kraft, bleibt die Bewegung gleich.",
      lessons: [
        {
          id: "traegheit-grundgesetz",
          title: "Trägheit und Grundgesetz",
          minutes: 12,
          blocks: [
            { t: "p", text: "Das erste Newtonsche Gesetz heißt Trägheitsprinzip: Ein Körper bleibt in Ruhe oder bewegt sich geradlinig mit konstanter Geschwindigkeit, solange keine resultierende Kraft auf ihn wirkt. Ein Bus, der plötzlich bremst, lässt dich nach vorn fallen – dein Körper behält seine Bewegung bei." },
            { t: "p", text: "Das zweite Newtonsche Gesetz verbindet Kraft, Masse und Beschleunigung. Je größer die Kraft, desto größer die Beschleunigung. Je größer die Masse, desto träger der Körper." },
            { t: "formula", lines: ["F = m · a", "a = F / m", "m = F / a"], caption: "F in Newton, m in Kilogramm, a in m/s²." },
            { t: "example", title: "Ein Auto der Masse 1200 kg beschleunigt mit 3 m/s²", steps: ["m = 1200 kg", "a = 3 m/s²", "F = 1200 kg · 3 m/s²", "F = 3600 N"], result: "Es wirkt eine Kraft von 3600 N." },
            { t: "figure", kind: "newton-cart", caption: "Je größer die Kraft bei gleicher Masse, desto größer die Beschleunigung." },
            { t: "note", label: "Merke", text: "Die Beschleunigung zeigt immer in Richtung der resultierenden Kraft. Bei doppelter Kraft verdoppelt sich a, bei doppelter Masse halbiert sie sich." }
          ]
        },
        {
          id: "actio-reactio",
          title: "Actio und Reactio",
          minutes: 13,
          blocks: [
            { t: "p", text: "Das dritte Newtonsche Gesetz besagt: Kräfte treten immer paarweise auf. Übt Körper A eine Kraft auf Körper B aus, so übt B eine gleich große, entgegengesetzte Kraft auf A aus. Man nennt sie Wechselwirkungskräfte." },
            { t: "p", text: "Ein Beispiel: Du stößt dich von einer Wand ab. Deine Hand drückt gegen die Wand, die Wand drückt mit derselben Kraft zurück – deshalb bewegst du dich. Beim Gehen drückst du den Boden nach hinten, der Boden drückt dich nach vorn." },
            { t: "note", label: "Achtung", text: "Wechselwirkungskräfte greifen an verschiedenen Körpern an. Sie heben sich deshalb nicht gegenseitig auf. Nur Kräfte am selben Körper können sich zu null addieren." },
            { t: "p", text: "Auch eine Rakete funktioniert nach diesem Prinzip: Sie stößt heiße Gase nach unten aus, die Gase üben eine gleich große Kraft nach oben auf die Rakete aus. Im Vakuum funktioniert das genauso – die Rakete braucht keine Luft zum Abstoßen." },
            { t: "def", term: "Träge Masse", text: "Die träge Masse gibt an, wie stark ein Körper einer Änderung seiner Bewegung widersteht. Sie ist die Masse im Grundgesetz F = m · a." }
          ]
        }
      ],
      quiz: [
        { q: "Was besagt das erste Newtonsche Gesetz?", options: ["Kraft ist Masse mal Beschleunigung", "Ohne resultierende Kraft bleibt der Bewegungszustand gleich", "Kräfte treten paarweise auf", "Energie bleibt erhalten"], a: 1, e: "Das Trägheitsprinzip: Ohne resultierende Kraft bleibt ein Körper in Ruhe oder bewegt sich gleichförmig geradeaus." },
        { q: "Ein Körper der Masse 5 kg erfährt eine Kraft von 20 N. Wie groß ist seine Beschleunigung?", options: ["0,25 m/s²", "4 m/s²", "25 m/s²", "100 m/s²"], a: 1, e: "a = F / m = 20 N / 5 kg = 4 m/s²." },
        { q: "Warum fällst du im bremsenden Bus nach vorn?", options: ["Weil die Schwerkraft zunimmt", "Weil dein Körper seine Bewegung beibehalten will", "Weil die Masse abnimmt", "Weil Reibung verschwindet"], a: 1, e: "Das ist Trägheit: Dein Körper behält seine Geschwindigkeit, während der Bus abbremst." },
        { q: "Welche Aussage über Wechselwirkungskräfte ist richtig?", options: ["Sie heben sich immer auf", "Sie greifen am selben Körper an", "Sie sind gleich groß und entgegengesetzt", "Sie wirken nur bei Kontakt"], a: 2, e: "Actio und Reactio sind gleich groß und entgegengesetzt, greifen aber an verschiedenen Körpern an." },
        { q: "Was passiert mit der Beschleunigung, wenn bei gleicher Kraft die Masse verdoppelt wird?", options: ["Sie verdoppelt sich", "Sie halbiert sich", "Sie bleibt gleich", "Sie wird viermal so groß"], a: 1, e: "a = F / m. Bei doppelter Masse halbiert sich die Beschleunigung." }
      ]
    },
    {
      id: "arbeit-energie",
      area: "mechanik",
      title: "Arbeit, Energie und Leistung",
      short: "Wie Kraft, Weg und Zeit zusammenhängen – und warum Energie nie verschwindet.",
      intro: "Energie ist die Währung der Physik. Du lernst, Arbeit und Leistung zu berechnen, Energieformen zu unterscheiden und Wirkungsgrade zu bewerten.",
      minutes: 28,
      level: 2,
      icon: "energy",
      goals: [
        "mechanische Arbeit berechnen",
        "Leistung als Arbeit pro Zeit verstehen",
        "Lage- und Bewegungsenergie berechnen",
        "Wirkungsgrad und Energieerhaltung anwenden"
      ],
      merksatz: "Energie kann umgewandelt, aber nicht erzeugt oder vernichtet werden. Der Wirkungsgrad beschreibt, wie viel davon nutzbar bleibt.",
      lessons: [
        {
          id: "arbeit-leistung",
          title: "Arbeit und Leistung",
          minutes: 13,
          blocks: [
            { t: "p", text: "Physikalische Arbeit wird verrichtet, wenn eine Kraft einen Körper entlang eines Weges bewegt. Wichtig ist dabei: Die Kraft muss eine Komponente in Bewegungsrichtung haben. Trägst du eine Kiste waagerecht, verrichtest du gegen die Schwerkraft keine Arbeit – wohl aber gegen die Reibung." },
            { t: "formula", lines: ["W = F · s", "P = W / t", "1 J = 1 N · m", "1 W = 1 J/s"], caption: "W steht für Arbeit (Joule), P für Leistung (Watt)." },
            { t: "example", title: "Eine Kiste wird mit 200 N über 5 m geschoben", steps: ["F = 200 N", "s = 5 m", "W = 200 N · 5 m = 1000 J", "P bei 2 s: 1000 J / 2 s = 500 W"], result: "Die Arbeit beträgt 1000 J, die Leistung 500 W." },
            { t: "p", text: "Leistung sagt, wie schnell Arbeit verrichtet wird. Zwei Personen können dieselbe Arbeit verrichten, aber unterschiedlich viel Leistung bringen, wenn eine schneller ist. Ein Kran mit großer Leistung hebt eine Last in kürzerer Zeit." },
            { t: "note", label: "Merke", text: "Arbeit ist Kraft mal Weg in Kraftrichtung. Leistung ist Arbeit pro Zeit. Beide Größen sind keine Kräfte, sondern beschreiben einen Prozess." }
          ]
        },
        {
          id: "energieerhaltung",
          title: "Energieerhaltung und Wirkungsgrad",
          minutes: 15,
          blocks: [
            { t: "p", text: "Energie tritt in vielen Formen auf: als Lageenergie, Bewegungsenergie, Wärmeenergie, elektrische Energie oder chemische Energie. In einem geschlossenen System bleibt die Gesamtenergie gleich. Sie wird nur umgewandelt." },
            { t: "formula", lines: ["E_Lage = m · g · h", "E_Bewegung = ½ · m · v²", "η = E_nutz / E_zu"], caption: "η (eta) ist der Wirkungsgrad, oft in Prozent angegeben." },
            { t: "example", title: "Ein Ball fällt aus 2 m Höhe", steps: ["m = 0,5 kg, h = 2 m", "E_Lage = 0,5 · 9,81 · 2 ≈ 9,8 J", "Beim Aufprall: E_Bewegung ≈ 9,8 J (ohne Reibung)", "v = √(2 · E / m) ≈ 6,3 m/s"], result: "Die Lageenergie wandelt sich vollständig in Bewegungsenergie um – idealisiert." },
            { t: "p", text: "In der Realität geht ein Teil der Energie durch Reibung als Wärme verloren. Der Wirkungsgrad gibt an, welcher Anteil der zugeführten Energie tatsächlich genutzt wird. Eine Glühlampe hat einen sehr niedrigen Wirkungsgrad, weil ein großer Teil der Energie als Wärme abgegeben wird." },
            { t: "figure", kind: "energy-chain", caption: "Energiekette: Lageenergie → Bewegungsenergie → Wärme durch Reibung." },
            { t: "note", label: "Merke", text: "„Energieverbrauch“ ist physikalisch ungenau. Energie wird umgewandelt, nicht verbraucht. Der Wirkungsgrad sagt, wie viel davon als Nutzenergie übrig bleibt." }
          ]
        }
      ],
      quiz: [
        { q: "Welche Einheit hat die Arbeit?", options: ["Newton", "Watt", "Joule", "Kilogramm"], a: 2, e: "Arbeit wird in Joule (J) gemessen: 1 J = 1 N · m." },
        { q: "Eine Kraft von 50 N wirkt über 4 m in Bewegungsrichtung. Wie groß ist die Arbeit?", options: ["12,5 J", "54 J", "200 J", "800 J"], a: 2, e: "W = F · s = 50 N · 4 m = 200 J." },
        { q: "Was beschreibt die Leistung?", options: ["Die Arbeit pro Zeit", "Die Kraft pro Fläche", "Die Masse pro Volumen", "Die Spannung pro Strom"], a: 0, e: "Leistung P = W / t gibt an, wie schnell Arbeit verrichtet wird." },
        { q: "Welche Energieform hat ein hochgehobener Körper?", options: ["Bewegungsenergie", "Lageenergie", "Elektrische Energie", "Chemische Energie"], a: 1, e: "Die Höhe über dem Bezugsniveau bestimmt die Lageenergie E = m · g · h." },
        { q: "Ein Motor nimmt 1000 J auf und gibt 300 J Nutzenergie ab. Wie groß ist der Wirkungsgrad?", options: ["3 %", "30 %", "70 %", "300 %"], a: 1, e: "η = 300 J / 1000 J = 0,3 = 30 %." }
      ]
    },
    {
      id: "druck-auftrieb",
      area: "mechanik",
      title: "Druck und Auftrieb",
      short: "Warum Schiffe schwimmen und ein Messer leichter schneidet.",
      intro: "Druck beschreibt, wie sich eine Kraft auf eine Fläche verteilt. Beim Auftrieb zeigt sich, dass Flüssigkeiten und Gase ebenfalls Kräfte ausüben.",
      minutes: 24,
      level: 2,
      icon: "pressure",
      goals: [
        "Druck als Kraft pro Fläche berechnen",
        "den hydrostatischen Druck erklären",
        "das Archimedische Prinzip anwenden",
        "Schwimmen, Schweben und Sinken unterscheiden"
      ],
      merksatz: "Druck ist Kraft pro Fläche: p = F / A. Der Auftrieb ist so groß wie die Gewichtskraft der verdrängten Flüssigkeit.",
      lessons: [
        {
          id: "druck",
          title: "Druck in Festkörpern und Flüssigkeiten",
          minutes: 12,
          blocks: [
            { t: "p", text: "Dieselbe Kraft kann sehr unterschiedlich wirken, je nachdem auf welche Fläche sie verteilt ist. Ein Messer schneidet gut, weil die Kraft auf eine sehr kleine Schneidefläche konzentriert wird. Ein Schneeschuh verhindert Einsinken, weil er die Kraft auf eine große Fläche verteilt." },
            { t: "formula", lines: ["p = F / A", "1 Pa = 1 N/m²", "p = ρ · g · h"], caption: "p ist der Druck (Pascal), A die Fläche. Die letzte Formel gilt für den hydrostatischen Druck in einer Flüssigkeit." },
            { t: "example", title: "Ein Körper mit 600 N steht auf 0,02 m²", steps: ["F = 600 N", "A = 0,02 m²", "p = 600 / 0,02", "p = 30 000 Pa = 30 kPa"], result: "Der Druck beträgt 30 kPa." },
            { t: "p", text: "In einer Flüssigkeit nimmt der Druck mit der Tiefe zu, weil das Gewicht der darüberliegenden Flüssigkeit drückt. Der Druck hängt von der Dichte der Flüssigkeit, der Fallbeschleunigung und der Tiefe ab – nicht von der Form des Gefäßes." },
            { t: "figure", kind: "pressure", caption: "Der Druck in der Tiefe hängt von der Höhe der Flüssigkeitssäule ab." },
            { t: "note", label: "Merke", text: "Druck ist keine Kraft, sondern eine Kraft pro Fläche. Die Einheit Pascal ist sehr klein: 1 kPa entspricht 1000 Pa." }
          ]
        },
        {
          id: "auftrieb",
          title: "Auftrieb nach Archimedes",
          minutes: 12,
          blocks: [
            { t: "p", text: "Tauchst du einen Körper in Wasser, verdrängt er Flüssigkeit. Die Flüssigkeit übt dann eine nach oben gerichtete Auftriebskraft aus. Archimedes erkannte: Diese Kraft ist genauso groß wie die Gewichtskraft der verdrängten Flüssigkeit." },
            { t: "formula", lines: ["F_A = ρ_Fl · V_verdrängt · g", "F_Netto = F_G − F_A"], caption: "ρ_Fl ist die Dichte der Flüssigkeit, V das Volumen des eingetauchten Körpers." },
            { t: "p", text: "Ob ein Körper schwimmt, schwebt oder sinkt, hängt von seiner mittleren Dichte ab. Ist sie kleiner als die der Flüssigkeit, schwimmt er. Ist sie gleich, schwebt er. Ist sie größer, sinkt er. Ein Stahlschiff schwimmt, weil es innen hohl ist und seine mittlere Dichte dadurch kleiner wird als die von Wasser." },
            { t: "example", title: "Ein Körper verdrängt 2 Liter Wasser", steps: ["V = 2 l = 0,002 m³", "ρ_Wasser = 1000 kg/m³", "F_A = 1000 · 0,002 · 9,81", "F_A ≈ 19,6 N"], result: "Der Auftrieb beträgt etwa 19,6 N – das ist die Gewichtskraft von 2 kg Wasser." },
            { t: "note", label: "Merke", text: "Der Auftrieb hängt nur vom verdrängten Volumen und der Dichte der Flüssigkeit ab, nicht von der Masse des Körpers." }
          ]
        }
      ],
      quiz: [
        { q: "Wie ist der Druck definiert?", options: ["Kraft mal Fläche", "Kraft pro Fläche", "Masse pro Volumen", "Arbeit pro Zeit"], a: 1, e: "p = F / A. Druck ist Kraft pro Fläche, Einheit Pascal." },
        { q: "Warum schneidet ein scharfes Messer besser als ein stumpfes?", options: ["Es hat mehr Masse", "Die Kraft wirkt auf eine kleinere Fläche", "Es hat mehr Energie", "Es ist kälter"], a: 1, e: "Bei kleinerer Fläche A wird der Druck p = F/A bei gleicher Kraft größer." },
        { q: "Wie verändert sich der Druck in einer Flüssigkeit mit der Tiefe?", options: ["Er nimmt ab", "Er bleibt gleich", "Er nimmt zu", "Er hängt nur von der Gefäßform ab"], a: 2, e: "Der hydrostatische Druck wächst mit der Tiefe: p = ρ · g · h." },
        { q: "Was besagt das Archimedische Prinzip?", options: ["Der Auftrieb ist so groß wie die Gewichtskraft des Körpers", "Der Auftrieb ist so groß wie die Gewichtskraft der verdrängten Flüssigkeit", "Der Auftrieb hängt nur von der Masse ab", "Der Auftrieb wirkt nach unten"], a: 1, e: "F_A entspricht der Gewichtskraft der verdrängten Flüssigkeit." },
        { q: "Wann schwebt ein Körper in einer Flüssigkeit?", options: ["Wenn seine Dichte größer ist", "Wenn seine Dichte gleich der Flüssigkeitsdichte ist", "Wenn er sehr leicht ist", "Wenn er sich bewegt"], a: 1, e: "Bei gleicher mittlerer Dichte sind Gewichtskraft und Auftrieb gleich groß – der Körper schwebt." }
      ]
    },

    /* ================= ELEKTRIZITÄT ================= */
    {
      id: "stromkreis",
      area: "elektrizitaet",
      title: "Der elektrische Stromkreis",
      short: "Ladung, Stromstärke und Spannung – die Grundlagen jeder Schaltung.",
      intro: "Ohne Stromkreis fließt kein Strom. Du lernst die wichtigsten Größen, ihre Einheiten und wie man sie richtig misst.",
      minutes: 24,
      level: 1,
      icon: "circuit",
      goals: [
        "Ladung und Stromstärke erklären",
        "Spannung als Antrieb verstehen",
        "Strom und Spannung richtig messen",
        "Reihen- und Parallelschaltung unterscheiden"
      ],
      merksatz: "Stromstärke ist Ladung pro Zeit: I = Q / t. Die Spannung gibt an, wie viel Energie pro Ladung bereitsteht.",
      lessons: [
        {
          id: "ladung-strom-spannung",
          title: "Ladung, Strom und Spannung",
          minutes: 12,
          blocks: [
            { t: "p", text: "Elektrischer Strom ist die gerichtete Bewegung von Ladungsträgern. In Metallen sind das Elektronen, in Elektrolyten Ionen. Damit Strom fließt, braucht es einen geschlossenen Stromkreis und eine Spannungsquelle, die die Ladungen antreibt." },
            { t: "def", term: "Stromstärke", text: "Die Stromstärke I gibt an, wie viel Ladung Q in einer bestimmten Zeit t durch einen Leiterquerschnitt fließt. Einheit: Ampere (A)." },
            { t: "formula", lines: ["I = Q / t", "1 A = 1 C/s"], caption: "Q ist die Ladung in Coulomb (C), t die Zeit in Sekunden." },
            { t: "p", text: "Die Spannung U ist der „Antrieb“ des Stromkreises. Sie gibt an, wie viel Energie pro Ladung von der Quelle bereitgestellt wird. Einheit: Volt (V). Eine Batterie mit 1,5 V stellt pro Coulomb Ladung 1,5 Joule Energie bereit." },
            { t: "def", term: "Spannung", text: "Die elektrische Spannung U zwischen zwei Punkten ist die Energiedifferenz pro Ladung. Sie wird in Volt (V) gemessen: 1 V = 1 J/C." },
            { t: "example", title: "2 Coulomb fließen in 4 Sekunden durch einen Leiter", steps: ["Q = 2 C", "t = 4 s", "I = Q / t = 2 C / 4 s", "I = 0,5 A"], result: "Die Stromstärke beträgt 0,5 A." }
          ]
        },
        {
          id: "messen-schalten",
          title: "Messen und schalten",
          minutes: 12,
          blocks: [
            { t: "p", text: "Ein Amperemeter wird in Reihe geschaltet, damit der gesamte Strom durch das Messgerät fließt. Ein Voltmeter wird parallel zum Bauteil geschaltet, weil es die Spannung zwischen zwei Punkten misst und dabei möglichst wenig Strom aufnehmen soll." },
            { t: "p", text: "In der Reihenschaltung gibt es nur einen Weg für den Strom. Die Stromstärke ist überall gleich, die Spannungen addieren sich. Fällt eine Lampe aus, erlischt die ganze Kette." },
            { t: "p", text: "In der Parallelschaltung gibt es mehrere Wege. Die Spannung ist an allen Zweigen gleich, die Ströme addieren sich. Fällt eine Lampe aus, leuchten die anderen weiter. Deshalb sind Steckdosen im Haus parallel geschaltet." },
            { t: "figure", kind: "circuit-series", caption: "Reihenschaltung: eine gemeinsame Leitung, gleiche Stromstärke." },
            { t: "figure", kind: "circuit-parallel", caption: "Parallelschaltung: gleiche Spannung an jedem Zweig." },
            { t: "note", label: "Sicherheit", text: "Kurzschluss entsteht, wenn Plus- und Minuspol ohne Widerstand verbunden werden. Dann fließt ein sehr großer Strom. Sicherungen und Fehlerstromschalter schützen davor." }
          ]
        }
      ],
      quiz: [
        { q: "Welche Einheit hat die elektrische Stromstärke?", options: ["Volt", "Ampere", "Ohm", "Watt"], a: 1, e: "Die Stromstärke wird in Ampere (A) gemessen." },
        { q: "Wie wird ein Amperemeter geschaltet?", options: ["Parallel zum Bauteil", "In Reihe zum Bauteil", "Gar nicht", "Nur an den Minuspol"], a: 1, e: "Das Amperemeter muss in Reihe geschaltet werden, damit der Strom hindurchfließt." },
        { q: "Was gibt die Spannung an?", options: ["Die Ladungsmenge", "Die Energie pro Ladung", "Den Widerstand", "Die Leistung"], a: 1, e: "Spannung ist Energie pro Ladung: 1 V = 1 J/C." },
        { q: "Wie groß ist die Stromstärke, wenn 6 C in 3 s fließen?", options: ["0,5 A", "2 A", "3 A", "18 A"], a: 1, e: "I = Q / t = 6 C / 3 s = 2 A." },
        { q: "Was gilt in einer Parallelschaltung?", options: ["Die Stromstärke ist überall gleich", "Die Spannung ist an allen Zweigen gleich", "Die Widerstände addieren sich", "Es fließt kein Strom"], a: 1, e: "In der Parallelschaltung liegt an jedem Zweig dieselbe Spannung an." }
      ]
    },
    {
      id: "widerstand",
      area: "elektrizitaet",
      title: "Widerstand und Ohmsches Gesetz",
      short: "Wie Spannung, Strom und Widerstand zusammenhängen.",
      intro: "Widerstände begrenzen den Strom. Das Ohmsche Gesetz ist die wichtigste Beziehung der Elektrizitätslehre – und leicht anzuwenden.",
      minutes: 26,
      level: 2,
      icon: "resistor",
      goals: [
        "das Ohmsche Gesetz anwenden",
        "Widerstände in Reihe und parallel berechnen",
        "den Unterschied der Schaltungen erklären",
        "Messwerte in Diagrammen auswerten"
      ],
      merksatz: "U = R · I. Bei konstantem Widerstand steigt die Stromstärke proportional zur Spannung.",
      lessons: [
        {
          id: "ohmsches-gesetz",
          title: "Das Ohmsche Gesetz",
          minutes: 13,
          blocks: [
            { t: "p", text: "Der elektrische Widerstand R beschreibt, wie stark ein Bauteil den Stromfluss behindert. Ein dünner Draht hat einen größeren Widerstand als ein dicker, ein langer Draht einen größeren als ein kurzer. Die Einheit ist Ohm (Ω)." },
            { t: "formula", lines: ["U = R · I", "R = U / I", "I = U / R"], caption: "Das Ohmsche Gesetz gilt für ohmsche Widerstände bei konstanter Temperatur." },
            { t: "example", title: "Ein Widerstand von 20 Ω liegt an 10 V", steps: ["U = 10 V", "R = 20 Ω", "I = U / R = 10 V / 20 Ω", "I = 0,5 A"], result: "Es fließt ein Strom von 0,5 A." },
            { t: "p", text: "Im U-I-Diagramm ergibt sich für einen ohmschen Widerstand eine Ursprungsgerade. Die Steigung entspricht dem Widerstand. Bei einer Glühlampe ist die Kurve gekrümmt, weil der Widerstand mit der Temperatur steigt." },
            { t: "note", label: "Merke", text: "Ohmsches Gesetz: U = R · I. Es gilt nicht für alle Bauteile. Dioden und Glühlampen verhalten sich anders." }
          ]
        },
        {
          id: "reihe-parallel",
          title: "Reihen- und Parallelschaltung",
          minutes: 13,
          blocks: [
            { t: "p", text: "In der Reihenschaltung addieren sich die Widerstände: R_ges = R₁ + R₂ + … . Der Gesamtwiderstand ist also größer als jeder einzelne Widerstand. Die Stromstärke ist überall gleich." },
            { t: "p", text: "In der Parallelschaltung addieren sich die Kehrwerte: 1/R_ges = 1/R₁ + 1/R₂ + … . Der Gesamtwiderstand ist kleiner als der kleinste Einzelwiderstand. An jedem Zweig liegt dieselbe Spannung." },
            { t: "formula", lines: ["Reihe: R_ges = R₁ + R₂", "Parallel: 1/R_ges = 1/R₁ + 1/R₂", "Parallel (2 Widerstände): R_ges = (R₁ · R₂) / (R₁ + R₂)"], caption: "Die Formeln gelten für ohmsche Widerstände." },
            { t: "example", title: "Zwei Widerstände von 100 Ω", steps: ["Reihe: 100 Ω + 100 Ω = 200 Ω", "Parallel: (100 · 100) / (100 + 100)", "Parallel: 10 000 / 200 = 50 Ω"], result: "In Reihe ergibt sich 200 Ω, parallel 50 Ω." },
            { t: "note", label: "Merke", text: "Reihenschaltung: Spannungen addieren sich, Strom ist gleich. Parallelschaltung: Ströme addieren sich, Spannung ist gleich." }
          ]
        }
      ],
      quiz: [
        { q: "Wie lautet das Ohmsche Gesetz?", options: ["U = R · I", "R = U · I", "I = U · R", "P = U · R"], a: 0, e: "U = R · I. Daraus folgen R = U/I und I = U/R." },
        { q: "Ein Widerstand von 10 Ω liegt an 5 V. Wie groß ist der Strom?", options: ["0,2 A", "0,5 A", "2 A", "50 A"], a: 1, e: "I = U / R = 5 V / 10 Ω = 0,5 A." },
        { q: "Wie groß ist der Gesamtwiderstand von 20 Ω und 30 Ω in Reihe?", options: ["10 Ω", "25 Ω", "50 Ω", "600 Ω"], a: 2, e: "In Reihe addieren sich die Widerstände: 20 Ω + 30 Ω = 50 Ω." },
        { q: "Wie groß ist der Gesamtwiderstand von 20 Ω und 20 Ω parallel?", options: ["10 Ω", "20 Ω", "40 Ω", "400 Ω"], a: 0, e: "Bei zwei gleichen Widerständen ist der Parallelwiderstand halb so groß: 10 Ω." },
        { q: "Was gilt in einer Reihenschaltung?", options: ["Die Spannung ist überall gleich", "Die Stromstärke ist überall gleich", "Die Widerstände werden kleiner", "Der Strom teilt sich auf"], a: 1, e: "In der Reihenschaltung fließt durch alle Bauteile derselbe Strom." }
      ]
    },
    {
      id: "elektrische-energie",
      area: "elektrizitaet",
      title: "Elektrische Energie und Leistung",
      short: "Watt, Kilowattstunden und die Kosten deines Stromverbrauchs.",
      intro: "Elektrische Energie treibt unseren Alltag an. Du lernst, Leistung und Energie zu berechnen und Stromkosten zu schätzen.",
      minutes: 24,
      level: 2,
      icon: "energy",
      goals: [
        "elektrische Leistung berechnen",
        "Energie in Joule und Kilowattstunden umrechnen",
        "Stromkosten abschätzen",
        "Sicherheitsrisiken im Haushalt erklären"
      ],
      merksatz: "Elektrische Leistung ist P = U · I. Energie ist Leistung mal Zeit: E = P · t.",
      lessons: [
        {
          id: "leistung-energie",
          title: "Leistung und Energie",
          minutes: 12,
          blocks: [
            { t: "p", text: "Die elektrische Leistung gibt an, wie viel Energie ein Gerät pro Sekunde aufnimmt oder abgibt. Ein Wasserkocher mit 2000 W wandelt jede Sekunde 2000 J elektrische Energie um – viel schneller als eine LED mit 10 W." },
            { t: "formula", lines: ["P = U · I", "E = P · t", "E = U · I · t", "1 kWh = 3,6 · 10⁶ J"], caption: "P in Watt, E in Joule oder Kilowattstunden, t in Sekunden oder Stunden." },
            { t: "example", title: "Ein Wasserkocher mit 2000 W läuft 3 Minuten", steps: ["P = 2000 W = 2 kW", "t = 3 min = 0,05 h", "E = 2 kW · 0,05 h = 0,1 kWh", "Bei 0,30 €/kWh: 0,03 €"], result: "Der Wasserkocher verbraucht 0,1 kWh, das kostet etwa 3 Cent." },
            { t: "p", text: "Auf der Stromrechnung steht die Energie in Kilowattstunden. Eine Kilowattstunde sind 3,6 Millionen Joule. Ein Gerät mit 1000 W verbraucht in einer Stunde genau 1 kWh." },
            { t: "note", label: "Merke", text: "Leistung ist eine Momentangröße (Watt), Energie ist Leistung über die Zeit (Joule oder kWh)." }
          ]
        },
        {
          id: "sicherheit",
          title: "Sicherheit und Alltag",
          minutes: 12,
          blocks: [
            { t: "p", text: "Im Haushalt sind viele Geräte parallel an das Netz geschaltet. Jedes Gerät bekommt 230 V, und die Ströme addieren sich. Werden zu viele starke Geräte gleichzeitig betrieben, wird der Gesamtstrom zu groß." },
            { t: "p", text: "Eine Sicherung unterbricht den Stromkreis, wenn die Stromstärke zu hoch wird. Ein Fehlerstromschutzschalter (FI-Schalter) vergleicht den Strom, der hinein- und hinausfließt. Bei einer Differenz schaltet er innerhalb von Millisekunden ab und schützt vor Stromschlägen." },
            { t: "list", items: ["Kurzschluss: direkte Verbindung von Plus und Minus ohne Verbraucher", "Überlastung: zu viele Verbraucher an einer Leitung", "Schutzkontakt: verbindet Metallgehäuse mit Erde", "FI-Schalter: schützt Menschen vor gefährlichen Körperströmen"] },
            { t: "p", text: "Strom sparen beginnt beim Bewusstsein über Leistung: Ein alter Kühlschrank mit 300 W verbraucht mehr als ein effizienter mit 100 W. Auch Standby-Verbrauch summiert sich über das Jahr." },
            { t: "note", label: "Sicherheit", text: "Nie mit nassen Händen an Steckdosen oder Geräte gehen. Wasser leitet Strom und senkt den Körperwiderstand gefährlich." }
          ]
        }
      ],
      quiz: [
        { q: "Wie berechnet man die elektrische Leistung?", options: ["P = U · I", "P = U / I", "P = I / U", "P = R · I"], a: 0, e: "Elektrische Leistung P = U · I, Einheit Watt." },
        { q: "Ein Gerät mit 500 W läuft 2 Stunden. Wie viel Energie verbraucht es?", options: ["0,5 kWh", "1 kWh", "2 kWh", "1000 kWh"], a: 1, e: "E = P · t = 0,5 kW · 2 h = 1 kWh." },
        { q: "Wie viel Joule sind 1 kWh?", options: ["1000 J", "3600 J", "3,6 Millionen J", "1 Million J"], a: 2, e: "1 kWh = 1000 W · 3600 s = 3 600 000 J." },
        { q: "Wozu dient ein FI-Schalter?", options: ["Er erhöht die Spannung", "Er schützt Menschen vor gefährlichen Strömen", "Er speichert Energie", "Er misst die Leistung"], a: 1, e: "Der Fehlerstromschutzschalter unterbricht den Stromkreis bei einem Fehlerstrom und schützt so vor Stromschlägen." },
        { q: "Was passiert bei einem Kurzschluss?", options: ["Der Widerstand wird sehr groß", "Es fließt ein sehr großer Strom", "Die Spannung wird null", "Nichts"], a: 1, e: "Ohne Verbraucher ist der Widerstand sehr klein, deshalb fließt ein gefährlich großer Strom." }
      ]
    },

    /* ================= OPTIK ================= */
    {
      id: "licht-reflexion",
      area: "optik",
      title: "Licht und Reflexion",
      short: "Wie Licht sich ausbreitet, Schatten bildet und an Spiegeln zurückgeworfen wird.",
      intro: "Licht ist die Grundlage des Sehens. Du lernst, wie es sich ausbreitet, wie Schatten entstehen und wie Spiegel Bilder erzeugen.",
      minutes: 24,
      level: 1,
      icon: "light",
      goals: [
        "die geradlinige Ausbreitung des Lichts erklären",
        "Kern- und Halbschatten unterscheiden",
        "das Reflexionsgesetz anwenden",
        "Bilder am ebenen Spiegel beschreiben"
      ],
      merksatz: "Einfallswinkel gleich Ausfallswinkel – beide werden zur Senkrechten (Normalen) gemessen.",
      lessons: [
        {
          id: "lichtausbreitung",
          title: "Wie Licht sich ausbreitet",
          minutes: 12,
          blocks: [
            { t: "p", text: "Licht breitet sich in einem homogenen Medium geradlinig aus. Deshalb entstehen scharfe Schatten und deshalb kannst du mit einer Lochkamera ein Bild erzeugen. Licht braucht im Vakuum keine Materie – es ist eine elektromagnetische Welle." },
            { t: "p", text: "Die Lichtgeschwindigkeit im Vakuum beträgt etwa 300 000 km/s. Das ist die schnellste Geschwindigkeit, die wir kennen. Das Licht der Sonne braucht bis zur Erde etwa 8 Minuten." },
            { t: "p", text: "Ein Schatten entsteht, wenn ein Körper das Licht blockiert. Bei einer ausgedehnten Lichtquelle gibt es einen Kernschatten (kein Licht) und einen Halbschatten (teilweise Licht). Bei einer punktförmigen Quelle entsteht nur ein Kernschatten." },
            { t: "figure", kind: "shadow", caption: "Kernschatten und Halbschatten bei einer ausgedehnten Lichtquelle." },
            { t: "note", label: "Merke", text: "Licht breitet sich geradlinig aus, solange es nicht auf eine Grenzfläche trifft. Schatten sind die Folge dieser geradlinigen Ausbreitung." }
          ]
        },
        {
          id: "reflexion",
          title: "Reflexion am Spiegel",
          minutes: 12,
          blocks: [
            { t: "p", text: "Trifft Licht auf eine glatte Oberfläche, wird es reflektiert. Ein Spiegel reflektiert gerichtet, eine raue Wand streut das Licht in viele Richtungen. Deshalb siehst du im Spiegel ein klares Bild, an der Wand nicht." },
            { t: "def", term: "Reflexionsgesetz", text: "Der Einfallswinkel ist genauso groß wie der Ausfallswinkel. Beide Winkel werden zwischen dem Strahl und dem Lot (der Normalen) auf der Oberfläche gemessen." },
            { t: "figure", kind: "reflection", caption: "Einfallender Strahl, Normale und reflektierter Strahl liegen in einer Ebene." },
            { t: "p", text: "Ein ebener Spiegel erzeugt ein virtuelles Bild: Es scheint hinter dem Spiegel zu liegen, ist aber nicht wirklich dort. Bild und Gegenstand sind gleich groß und gleich weit vom Spiegel entfernt. Links und rechts sind vertauscht." },
            { t: "p", text: "Mit zwei Spiegeln im 90-Grad-Winkel kannst du ein Bild ohne Seitenvertauschung erzeugen. Ein Periskop nutzt zwei Spiegel, um über Hindernisse hinwegzusehen." }
          ]
        }
      ],
      quiz: [
        { q: "Wie breitet sich Licht in einem homogenen Medium aus?", options: ["Immer im Kreis", "Geradlinig", "Nur nach oben", "Zufällig"], a: 1, e: "In einem homogenen Medium breitet sich Licht geradlinig aus." },
        { q: "Wie schnell ist Licht im Vakuum?", options: ["300 m/s", "3000 m/s", "300 000 km/s", "3 km/s"], a: 2, e: "Die Lichtgeschwindigkeit im Vakuum beträgt etwa 300 000 km/s." },
        { q: "Was gilt beim Reflexionsgesetz?", options: ["Einfallswinkel = Ausfallswinkel", "Einfallswinkel > Ausfallswinkel", "Einfallswinkel < Ausfallswinkel", "Es gibt kein Gesetz"], a: 0, e: "Einfallswinkel und Ausfallswinkel sind gleich groß, beide zur Normalen gemessen." },
        { q: "Wo liegt das Bild im ebenen Spiegel?", options: ["Vor dem Spiegel", "Hinter dem Spiegel", "Genau auf der Spiegelfläche", "Im Auge"], a: 1, e: "Das Bild ist virtuell und scheint hinter dem Spiegel zu liegen." },
        { q: "Wann entsteht ein Halbschatten?", options: ["Bei punktförmiger Lichtquelle", "Bei ausgedehnter Lichtquelle", "Ohne Lichtquelle", "Nur nachts"], a: 1, e: "Bei einer ausgedehnten Quelle erreicht ein Teil des Lichts den Halbschatten, aber nicht den Kernschatten." }
      ]
    },
    {
      id: "brechung-linsen",
      area: "optik",
      title: "Brechung und Linsen",
      short: "Warum ein Strohhalm im Wasser geknickt aussieht und wie eine Linse Bilder erzeugt.",
      intro: "Licht ändert seine Richtung, wenn es in ein anderes Medium eintritt. Linsen nutzen diese Brechung, um Bilder zu bündeln.",
      minutes: 28,
      level: 3,
      icon: "lens",
      goals: [
        "Brechung und Totalreflexion erklären",
        "Sammel- und Zerstreuungslinsen unterscheiden",
        "die Linsengleichung anwenden",
        "Bilder mit Strahlengang konstruieren"
      ],
      merksatz: "Beim Übergang in ein optisch dichteres Medium wird das Licht zum Lot hin gebrochen.",
      lessons: [
        {
          id: "brechung",
          title: "Brechung des Lichts",
          minutes: 13,
          blocks: [
            { t: "p", text: "Trifft Licht schräg auf die Grenzfläche zwischen zwei Medien, ändert es seine Richtung. Das nennt man Brechung. Der Grund ist die unterschiedliche Lichtgeschwindigkeit in den Medien: In Wasser ist Licht langsamer als in Luft." },
            { t: "p", text: "Beim Übergang von Luft in Wasser wird das Licht zum Lot hin gebrochen. Beim Übergang von Wasser in Luft wird es vom Lot weg gebrochen. Deshalb erscheint ein Strohhalm im Wasserglas geknickt." },
            { t: "formula", lines: ["sin(α₁) / sin(α₂) = n₂ / n₁", "n_Luft ≈ 1,0", "n_Wasser ≈ 1,33", "n_Glas ≈ 1,5"], caption: "Snelliussches Brechungsgesetz. n ist die Brechzahl des Mediums." },
            { t: "p", text: "Beim Übergang von einem dichten in ein dünneres Medium kann der Brechungswinkel 90 Grad erreichen. Wird der Einfallswinkel noch größer, wird das Licht vollständig reflektiert. Diesen Effekt nennt man Totalreflexion. Glasfaserkabel nutzen ihn, um Daten über weite Strecken zu leiten." },
            { t: "figure", kind: "refraction", caption: "Brechung an der Grenzfläche Wasser–Luft: Der Strahl wird zum Lot hin geknickt." },
            { t: "note", label: "Merke", text: "Brechung entsteht durch die unterschiedliche Lichtgeschwindigkeit in verschiedenen Medien. Totalreflexion gibt es nur beim Übergang ins optisch dünnere Medium." }
          ]
        },
        {
          id: "linsen",
          title: "Linsen und optische Geräte",
          minutes: 15,
          blocks: [
            { t: "p", text: "Eine Sammellinse ist in der Mitte dicker als am Rand. Sie bündelt parallel einfallendes Licht in einem Punkt, dem Brennpunkt. Der Abstand von der Linse zum Brennpunkt heißt Brennweite f. Eine Zerstreuungslinse ist in der Mitte dünner und zerstreut das Licht." },
            { t: "formula", lines: ["1/f = 1/g + 1/b", "B = b / g", "A = B / G"], caption: "g: Gegenstandsweite, b: Bildweite, B: Bildgröße, G: Gegenstandsgröße, A: Abbildungsmaßstab." },
            { t: "p", text: "Mit der Linsengleichung kannst du berechnen, wo ein Bild entsteht. Liegt der Gegenstand weiter als die doppelte Brennweite entfernt, entsteht ein reelles, umgekehrtes und verkleinertes Bild – so arbeitet eine Kamera. Innerhalb der Brennweite entsteht ein virtuelles, aufrechtes und vergrößertes Bild – so funktioniert die Lupe." },
            { t: "example", title: "Gegenstand 30 cm vor einer Linse mit f = 10 cm", steps: ["1/b = 1/f − 1/g", "1/b = 1/10 − 1/30", "1/b = 3/30 − 1/30 = 2/30", "b = 15 cm"], result: "Das Bild entsteht 15 cm hinter der Linse, ist umgekehrt und halb so groß." },
            { t: "figure", kind: "lens", caption: "Strahlengang an einer Sammellinse: Parallelstrahl, Mittelpunktstrahl und Brennpunktstrahl." },
            { t: "p", text: "Das Auge funktioniert ähnlich wie eine Kamera: Die Linse bündelt Licht auf der Netzhaut. Bei Kurzsichtigkeit ist das Bild vor der Netzhaut scharf, bei Weitsichtigkeit dahinter. Eine Brille korrigiert die Brechkraft." }
          ]
        }
      ],
      quiz: [
        { q: "Warum wird Licht an einer Grenzfläche gebrochen?", options: ["Weil es seine Farbe ändert", "Weil es in verschiedenen Medien unterschiedlich schnell ist", "Weil es reflektiert wird", "Weil es absorbierte wird"], a: 1, e: "Die unterschiedliche Lichtgeschwindigkeit in den Medien führt zur Richtungsänderung." },
        { q: "Wie wird Licht beim Übergang von Luft in Wasser gebrochen?", options: ["Zum Lot hin", "Vom Lot weg", "Es wird nicht gebrochen", "Es wird vollständig reflektiert"], a: 0, e: "Beim Übergang in ein optisch dichteres Medium wird das Licht zum Lot hin gebrochen." },
        { q: "Was ist eine Sammellinse?", options: ["In der Mitte dünner als am Rand", "In der Mitte dicker als am Rand", "Ein ebener Spiegel", "Ein Prisma"], a: 1, e: "Eine Sammellinse ist in der Mitte dicker und bündelt parallel einfallendes Licht im Brennpunkt." },
        { q: "Wie lautet die Linsengleichung?", options: ["1/f = 1/g + 1/b", "f = g · b", "1/f = g + b", "f = g / b"], a: 0, e: "Die Linsengleichung lautet 1/f = 1/g + 1/b." },
        { q: "Wann entsteht durch eine Sammellinse ein vergrößertes, aufrechtes Bild?", options: ["Wenn g > 2f", "Wenn g zwischen f und 2f liegt", "Wenn g < f", "Wenn g = 0"], a: 2, e: "Innerhalb der Brennweite (g < f) entsteht ein virtuelles, aufrechtes und vergrößertes Bild – die Lupe." }
      ]
    },

    /* ================= WÄRME ================= */
    {
      id: "waerme-energie",
      area: "waerme",
      title: "Wärme und Energie",
      short: "Temperatur, Wärmemenge und Aggregatzustände verstehen.",
      intro: "Wärme ist Energie, die aufgrund eines Temperaturunterschieds übertragen wird. Du lernst, Wärmemengen zu berechnen und Phasenübergänge zu erklären.",
      minutes: 26,
      level: 2,
      icon: "heat",
      goals: [
        "Temperatur und Wärme unterscheiden",
        "Wärmemengen mit der Wärmekapazität berechnen",
        "Aggregatzustände und Übergänge erklären",
        "den Energieerhaltungssatz anwenden"
      ],
      merksatz: "Wärme fließt immer vom wärmeren zum kälteren Körper, bis beide dieselbe Temperatur haben.",
      lessons: [
        {
          id: "temperatur-waerme",
          title: "Temperatur und Wärme",
          minutes: 13,
          blocks: [
            { t: "p", text: "Temperatur ist ein Maß für die mittlere Bewegungsenergie der Teilchen eines Körpers. Sie wird in Grad Celsius (°C) oder Kelvin (K) angegeben. Wärme ist dagegen die Energie, die zwischen Körpern unterschiedlicher Temperatur übertragen wird." },
            { t: "p", text: "Ein Liter Wasser und ein Bad voller Wasser können dieselbe Temperatur haben, aber unterschiedlich viel Wärmeenergie speichern. Die Wassermenge und die spezifische Wärmekapazität entscheiden, wie viel Energie nötig ist, um einen Körper zu erwärmen." },
            { t: "formula", lines: ["Q = c · m · ΔT", "c_Wasser = 4,18 J/(g·K)"], caption: "Q ist die Wärmemenge in Joule, c die spezifische Wärmekapazität, m die Masse, ΔT die Temperaturänderung." },
            { t: "example", title: "1 kg Wasser um 10 °C erwärmen", steps: ["m = 1 kg = 1000 g", "ΔT = 10 K", "Q = 4,18 · 1000 · 10", "Q = 41 800 J = 41,8 kJ"], result: "Es sind etwa 41,8 kJ Energie nötig." },
            { t: "figure", kind: "thermometer", caption: "Temperatur wird in °C oder Kelvin gemessen. 0 °C entsprechen 273,15 K." },
            { t: "note", label: "Merke", text: "Temperatur ist ein Zustand, Wärme ist ein Prozess. Wärme gibt es nur, solange ein Temperaturunterschied besteht." }
          ]
        },
        {
          id: "aggregatzustaende",
          title: "Aggregatzustände und Energieerhaltung",
          minutes: 13,
          blocks: [
            { t: "p", text: "Stoffe können fest, flüssig oder gasförmig sein. Beim Schmelzen und Verdampfen wird Energie aufgenommen, beim Erstarren und Kondensieren wird Energie frei. Diese Energie verändert nicht die Temperatur, sondern die Anordnung der Teilchen." },
            { t: "p", text: "Beim Schmelzen von Eis bleibt die Temperatur bei 0 °C, obwohl ständig Wärme zugeführt wird. Die Energie wird benötigt, um die festen Bindungen zu lösen. Erst wenn alles Eis geschmolzen ist, steigt die Temperatur wieder." },
            { t: "def", term: "Latente Wärme", text: "Die Wärme, die für einen Phasenübergang benötigt wird, ohne dass sich die Temperatur ändert. Beim Schmelzen von 1 kg Eis sind es etwa 334 kJ." },
            { t: "p", text: "In einem abgeschlossenen System bleibt die Energie erhalten. Mischt du warmes und kaltes Wasser, gibt das warme Wasser Energie ab und das kalte nimmt sie auf, bis beide dieselbe Mischungstemperatur haben." },
            { t: "note", label: "Merke", text: "Beim Phasenübergang bleibt die Temperatur konstant. Die zugeführte Energie verändert den Aggregatzustand, nicht die Temperatur." }
          ]
        }
      ],
      quiz: [
        { q: "Was ist der Unterschied zwischen Temperatur und Wärme?", options: ["Temperatur ist Energie, Wärme ist ein Zustand", "Temperatur beschreibt den Zustand, Wärme ist übertragene Energie", "Beides ist dasselbe", "Wärme wird in °C gemessen"], a: 1, e: "Temperatur ist ein Zustand, Wärme ist die Energie, die aufgrund eines Temperaturunterschieds übertragen wird." },
        { q: "Wie lautet die Formel für die Wärmemenge?", options: ["Q = m · g · h", "Q = c · m · ΔT", "Q = U · I · t", "Q = F · s"], a: 1, e: "Q = c · m · ΔT mit der spezifischen Wärmekapazität c." },
        { q: "Was passiert mit der Temperatur von Eis bei 0 °C, während es schmilzt?", options: ["Sie steigt", "Sie sinkt", "Sie bleibt konstant", "Sie wird negativ"], a: 2, e: "Beim Schmelzen bleibt die Temperatur konstant, bis das Eis vollständig geschmolzen ist." },
        { q: "In welche Richtung fließt Wärme?", options: ["Von kalt nach warm", "Von warm nach kalt", "Immer nach oben", "In beide Richtungen gleich"], a: 1, e: "Wärme fließt vom wärmeren zum kälteren Körper, bis sich die Temperaturen angleichen." },
        { q: "Was ist die Einheit der spezifischen Wärmekapazität?", options: ["J/(kg·K)", "N/kg", "W/m²", "V/A"], a: 0, e: "c wird in Joule pro Kilogramm und Kelvin angegeben: J/(kg·K)." }
      ]
    }
  ];

  /* ---------------- Formelsammlung ---------------- */

  const formulas = [
    { area: "mechanik", name: "Geschwindigkeit", formula: "v = s / t", vars: "v: Geschwindigkeit (m/s), s: Weg (m), t: Zeit (s)", note: "Gilt für gleichförmige Bewegungen." },
    { area: "mechanik", name: "Beschleunigung", formula: "a = Δv / Δt", vars: "a: Beschleunigung (m/s²), Δv: Geschwindigkeitsänderung, Δt: Zeit", note: "Konstante Beschleunigung ergibt eine Gerade im v-t-Diagramm." },
    { area: "mechanik", name: "Gewichtskraft", formula: "F_G = m · g", vars: "F_G: Gewichtskraft (N), m: Masse (kg), g ≈ 9,81 N/kg", note: "Die Masse ist ortsunabhängig, die Gewichtskraft nicht." },
    { area: "mechanik", name: "Newtonsches Grundgesetz", formula: "F = m · a", vars: "F: Kraft (N), m: Masse (kg), a: Beschleunigung (m/s²)", note: "Die Beschleunigung zeigt in Richtung der resultierenden Kraft." },
    { area: "mechanik", name: "Federkraft", formula: "F = D · s", vars: "D: Federkonstante (N/m), s: Verlängerung (m)", note: "Gilt nur bis zur Belastungsgrenze der Feder." },
    { area: "mechanik", name: "Mechanische Arbeit", formula: "W = F · s", vars: "W: Arbeit (J), F: Kraft in Bewegungsrichtung (N), s: Weg (m)", note: "Nur die Kraftkomponente in Bewegungsrichtung zählt." },
    { area: "mechanik", name: "Leistung", formula: "P = W / t", vars: "P: Leistung (W), W: Arbeit (J), t: Zeit (s)", note: "Leistung beschreibt, wie schnell Energie umgesetzt wird." },
    { area: "mechanik", name: "Lageenergie", formula: "E_Lage = m · g · h", vars: "m: Masse (kg), h: Höhe (m)", note: "Bezugsniveau frei wählbar." },
    { area: "mechanik", name: "Bewegungsenergie", formula: "E_Bewegung = ½ · m · v²", vars: "m: Masse (kg), v: Geschwindigkeit (m/s)", note: "Verdoppelte Geschwindigkeit bedeutet vierfache Energie." },
    { area: "mechanik", name: "Wirkungsgrad", formula: "η = E_nutz / E_zu", vars: "η: Wirkungsgrad (dimensionslos oder %)", note: "Der Rest wird meist als Wärme abgegeben." },
    { area: "mechanik", name: "Druck", formula: "p = F / A", vars: "p: Druck (Pa), F: Kraft (N), A: Fläche (m²)", note: "1 Pa = 1 N/m²." },
    { area: "mechanik", name: "Hydrostatischer Druck", formula: "p = ρ · g · h", vars: "ρ: Dichte (kg/m³), h: Tiefe (m)", note: "Hängt nicht von der Gefäßform ab." },
    { area: "mechanik", name: "Auftriebskraft", formula: "F_A = ρ_Fl · V · g", vars: "ρ_Fl: Dichte der Flüssigkeit, V: verdrängtes Volumen (m³)", note: "Archimedisches Prinzip." },

    { area: "elektrizitaet", name: "Stromstärke", formula: "I = Q / t", vars: "I: Stromstärke (A), Q: Ladung (C), t: Zeit (s)", note: "1 A = 1 C/s." },
    { area: "elektrizitaet", name: "Ohmsches Gesetz", formula: "U = R · I", vars: "U: Spannung (V), R: Widerstand (Ω), I: Stromstärke (A)", note: "Gilt für ohmsche Widerstände." },
    { area: "elektrizitaet", name: "Reihenschaltung", formula: "R_ges = R₁ + R₂ + …", vars: "R: Widerstände (Ω)", note: "Stromstärke überall gleich, Spannungen addieren sich." },
    { area: "elektrizitaet", name: "Parallelschaltung", formula: "1/R_ges = 1/R₁ + 1/R₂ + …", vars: "R: Widerstände (Ω)", note: "Spannung überall gleich, Ströme addieren sich." },
    { area: "elektrizitaet", name: "Elektrische Leistung", formula: "P = U · I", vars: "P: Leistung (W), U: Spannung (V), I: Stromstärke (A)", note: "Auch P = U²/R oder P = I²·R." },
    { area: "elektrizitaet", name: "Elektrische Energie", formula: "E = U · I · t", vars: "E: Energie (J), t: Zeit (s)", note: "1 kWh = 3,6 · 10⁶ J." },

    { area: "optik", name: "Reflexionsgesetz", formula: "α_ein = α_aus", vars: "Winkel zur Normalen", note: "Gilt für glatte Oberflächen." },
    { area: "optik", name: "Brechungsgesetz", formula: "sin(α₁) / sin(α₂) = n₂ / n₁", vars: "n: Brechzahl des Mediums", note: "n_Luft ≈ 1,0, n_Wasser ≈ 1,33, n_Glas ≈ 1,5." },
    { area: "optik", name: "Linsengleichung", formula: "1/f = 1/g + 1/b", vars: "f: Brennweite, g: Gegenstandsweite, b: Bildweite", note: "Für dünne Linsen." },
    { area: "optik", name: "Abbildungsmaßstab", formula: "A = B / G = b / g", vars: "B: Bildgröße, G: Gegenstandsgröße", note: "A > 1 bedeutet Vergrößerung." },

    { area: "waerme", name: "Wärmemenge", formula: "Q = c · m · ΔT", vars: "Q: Wärme (J), c: spezifische Wärmekapazität, m: Masse (kg), ΔT: Temperaturänderung (K)", note: "c_Wasser = 4,18 kJ/(kg·K)." },
    { area: "waerme", name: "Temperaturumrechnung", formula: "T = θ + 273,15", vars: "T: Temperatur in Kelvin (K), θ: Temperatur in °C", note: "0 °C = 273,15 K." }
  ];

  /* ---------------- Glossar ---------------- */

  const glossary = [
    { t: "Beschleunigung", d: "Änderung der Geschwindigkeit pro Zeit. Einheit m/s².", area: "mechanik" },
    { t: "Bezugssystem", d: "Der Ort und Zustand, von dem aus eine Bewegung beschrieben wird.", area: "mechanik" },
    { t: "Dichte", d: "Masse pro Volumen: ρ = m / V. Einheit kg/m³.", area: "mechanik" },
    { t: "Druck", d: "Kraft pro Fläche: p = F / A. Einheit Pascal (Pa).", area: "mechanik" },
    { t: "Energie", d: "Die Fähigkeit, Arbeit zu verrichten oder Wärme abzugeben. Einheit Joule (J).", area: "mechanik" },
    { t: "Gewichtskraft", d: "Die Kraft, mit der ein Körper von der Erde angezogen wird: F_G = m · g.", area: "mechanik" },
    { t: "Haftreibung", d: "Reibung, die einen ruhenden Körper am Gleiten hindert.", area: "mechanik" },
    { t: "Kraft", d: "Eine gerichtete Größe, die Körper verformt oder beschleunigt. Einheit Newton (N).", area: "mechanik" },
    { t: "Lageenergie", d: "Energie, die ein Körper aufgrund seiner Höhe hat: E = m · g · h.", area: "mechanik" },
    { t: "Leistung", d: "Arbeit oder Energie pro Zeit: P = W / t. Einheit Watt (W).", area: "mechanik" },
    { t: "Masse", d: "Die träge Eigenschaft eines Körpers. Einheit Kilogramm (kg).", area: "mechanik" },
    { t: "Reibung", d: "Kraft, die der Bewegung zwischen zwei berührenden Körpern entgegenwirkt.", area: "mechanik" },
    { t: "Resultierende Kraft", d: "Die Gesamtkraft, die aus mehreren Kräften hervorgeht.", area: "mechanik" },
    { t: "Trägheit", d: "Die Eigenschaft eines Körpers, seinen Bewegungszustand beizubehalten.", area: "mechanik" },
    { t: "Wirkungsgrad", d: "Das Verhältnis von Nutzenergie zu zugeführter Energie: η = E_nutz / E_zu.", area: "mechanik" },

    { t: "Ampere", d: "Einheit der elektrischen Stromstärke. 1 A = 1 C/s.", area: "elektrizitaet" },
    { t: "Elektrische Leistung", d: "Energie pro Zeit im Stromkreis: P = U · I. Einheit Watt.", area: "elektrizitaet" },
    { t: "Elektrische Spannung", d: "Energie pro Ladung. Einheit Volt (V): 1 V = 1 J/C.", area: "elektrizitaet" },
    { t: "Fehlerstromschutzschalter", d: "Sicherung, die bei einem Fehlerstrom den Stromkreis unterbricht.", area: "elektrizitaet" },
    { t: "Kurzschluss", d: "Direkte Verbindung der Pole ohne Verbraucher. Es fließt ein sehr großer Strom.", area: "elektrizitaet" },
    { t: "Ladung", d: "Eigenschaft von Elektronen und Ionen. Einheit Coulomb (C).", area: "elektrizitaet" },
    { t: "Ohmsches Gesetz", d: "U = R · I. Gilt für Bauteile mit konstantem Widerstand.", area: "elektrizitaet" },
    { t: "Parallelschaltung", d: "Schaltung mit mehreren Stromwegen. Spannung ist überall gleich.", area: "elektrizitaet" },
    { t: "Reihenschaltung", d: "Schaltung mit einem einzigen Stromweg. Stromstärke ist überall gleich.", area: "elektrizitaet" },
    { t: "Stromstärke", d: "Ladung pro Zeit: I = Q / t. Einheit Ampere (A).", area: "elektrizitaet" },
    { t: "Widerstand", d: "Maß für die Behinderung des Stromflusses. Einheit Ohm (Ω).", area: "elektrizitaet" },

    { t: "Brennpunkt", d: "Punkt, in dem parallel einfallende Strahlen nach einer Sammellinse gebündelt werden.", area: "optik" },
    { t: "Brechung", d: "Richtungsänderung des Lichts beim Übergang zwischen zwei Medien.", area: "optik" },
    { t: "Brechzahl", d: "Verhältnis der Lichtgeschwindigkeit im Vakuum zu der im Medium: n = c / v.", area: "optik" },
    { t: "Kernschatten", d: "Bereich, in den kein Licht der Lichtquelle gelangt.", area: "optik" },
    { t: "Konkave Linse", d: "Zerstreuungslinse, in der Mitte dünner als am Rand.", area: "optik" },
    { t: "Konvexe Linse", d: "Sammellinse, in der Mitte dicker als am Rand.", area: "optik" },
    { t: "Normale", d: "Das Lot, also die Senkrechte auf einer Oberfläche im Auftreffpunkt.", area: "optik" },
    { t: "Reflexion", d: "Zurückwerfen von Licht an einer Oberfläche.", area: "optik" },
    { t: "Totalreflexion", d: "Vollständige Reflexion beim Übergang in ein optisch dünneres Medium.", area: "optik" },
    { t: "Virtuelles Bild", d: "Ein Bild, das nicht wirklich existiert, sondern nur so erscheint – etwa hinter einem Spiegel.", area: "optik" },

    { t: "Aggregatzustand", d: "Der Zustand eines Stoffes: fest, flüssig oder gasförmig.", area: "waerme" },
    { t: "Kelvin", d: "Absolute Temperaturskala. 0 K ist der absolute Nullpunkt, 0 °C = 273,15 K.", area: "waerme" },
    { t: "Kondensation", d: "Übergang von gasförmig zu flüssig. Dabei wird Energie frei.", area: "waerme" },
    { t: "Latente Wärme", d: "Wärme, die für einen Phasenübergang nötig ist, ohne die Temperatur zu ändern.", area: "waerme" },
    { t: "Schmelzen", d: "Übergang von fest zu flüssig. Dabei wird Energie aufgenommen.", area: "waerme" },
    { t: "Spezifische Wärmekapazität", d: "Energie, die nötig ist, um 1 kg eines Stoffes um 1 K zu erwärmen. Einheit J/(kg·K).", area: "waerme" },
    { t: "Temperatur", d: "Maß für die mittlere Bewegungsenergie der Teilchen. Einheit °C oder K.", area: "waerme" },
    { t: "Verdampfen", d: "Übergang von flüssig zu gasförmig. Dabei wird Energie aufgenommen.", area: "waerme" },
    { t: "Wärme", d: "Energie, die aufgrund eines Temperaturunterschieds übertragen wird. Einheit Joule.", area: "waerme" },
    { t: "Wärmeausdehnung", d: "Längen- oder Volumenänderung eines Körpers bei Temperaturänderung.", area: "waerme" }
  ];

  const quotes = [
    { t: "Die Natur ist das einzige Buch, das auf jeder Seite echte Erfahrung bietet.", s: "Physik als Methode" },
    { t: "Nichts ist so praktisch wie eine gute Theorie.", s: "Kurt Lewin" },
    { t: "Die Neugier ist der Anfang jeder Erkenntnis.", s: "Physik im Alltag" },
    { t: "Messen heißt wissen – aber erst das Verstehen macht aus Zahlen Erkenntnis.", s: "PhysikLab" },
    { t: "Energie geht nicht verloren – sie wechselt nur die Form.", s: "Energieerhaltung" }
  ];

  return {
    areas: areas,
    topics: topics,
    formulas: formulas,
    glossary: glossary,
    quotes: quotes
  };
})();
