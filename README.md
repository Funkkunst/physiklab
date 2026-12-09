# PhysikLab

Der Physik-Stoff der **Klasse 9 (G9)** als interaktive Lernseite – kostenlos, ohne Anmeldung, ohne Server.

## Inhalt

- **11 Themen** – Bewegungen, Kräfte, Newtons Gesetze, Arbeit & Energie, Druck & Auftrieb, Stromkreis, Widerstand, elektrische Energie, Licht & Reflexion, Brechung & Linsen, Wärme
- **22 Lektionen** mit Erklärungen, Definitionen, Formeln, Rechenbeispielen und Abbildungen
- **55 Quizfragen** mit Begründung, XP, Kombos und Themenfortschritt
- **5 Simulationen** – Bewegungslabor, Kräftelabor, Stromkreislabor, Linsenlabor, Mischungslabor
- **4 Lernvideos** – Geschwindigkeit, Kraft, Ohmsches Gesetz und Linsen, je etwa eine Minute, mit Sprecher, Kapiteln und Transkript
- **Formelsammlung** mit 25 Formeln, Variablen und Anwendungshinweisen
- **46 Fachbegriffe** als durchsuchbare Liste und Karteikartenmodus
- **Training** mit Schnellrunde, Bereichs-Training und Klassenarbeitssimulation (20 Fragen, 20 Minuten, Note)
- **Fortschritt** lokal im Browser (localStorage), Abzeichen und Serie

## Struktur

```
index.html
assets/css/style.css
assets/js/data.js       # Themen, Lektionen, Quiz, Formeln, Glossar
assets/js/videos.js     # automatisch erzeugte Videodaten (Kapitel, Nachweise)
assets/js/app.js        # Router, Quiz-Engine, Simulationen, Videos, Fortschritt
assets/js/labs.js       # gemeinsamer Lab-Netzwerk-Umschalter
assets/videos/          # gerenderte Lernfilme und Vorschaubilder
video-build/            # HyperFrames-Projekte und Skripte für die Filme
serve.mjs               # lokaler Server
```

## Lokal ansehen

```bash
node serve.mjs
# http://localhost:5503
```

## Didaktischer Hinweis

Die Themenauswahl orientiert sich am G9-Lehrplan der Klasse 9 und deckt Mechanik, Elektrizität, Optik und Wärmelehre ab. Je nach Bundesland können Schwerpunkte abweichen. Alle Rechenbeispiele verwenden gerundete Werte und die Fallbeschleunigung g ≈ 9,81 m/s².

## Technik

Reines Vanilla-JS, keine Build-Tools, keine externen Dienste. Der Fortschritt bleibt ausschließlich im Browser der Nutzerin oder des Nutzers. Die Seite ist für GitHub Pages ausgelegt.
