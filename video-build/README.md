# PhysikLab – Lernvideos

Vier kurze Lernfilme (ca. 60–70 s) für Klasse 9:

1. **Geschwindigkeit** – Weg, Zeit, m/s und km/h, Diagramme
2. **Kraft und Beschleunigung** – F = m · a, Gewichtskraft, Kräfteparallelogramm
3. **Das Ohmsche Gesetz** – Spannung, Strom, Widerstand, Reihen- und Parallelschaltung
4. **Wie eine Linse ein Bild macht** – Brechung, Sammellinse, Linsengleichung

## Pipeline

```
data/videos.mjs             Drehbücher: Szenen, Sprechertext, Bilder, Diagramme
scripts/tts.mjs             ElevenLabs-Sprecher (deutsche Stimme)
scripts/make-music.mjs      erzeugt den eigenen PhysikLab-Musikteppich
scripts/build-projects.mjs  erzeugt projects/<id>/index.html + Timings
scripts/export-site.mjs     schreibt ../../assets/js/videos.js
scripts/remix-music.mjs     vertont fertige Filme neu (Video bleibt unverändert)
projects/<id>/              vollständiges HyperFrames-Projekt
out/<id>.mp4                gerenderte Filme
```

## Sprecher erzeugen

Der Schlüssel steht in `../../../Film/.env` (`ELEVENLABS_API_KEY`).

```bash
node scripts/tts.mjs
```

## Projekte bauen und rendern

```bash
node scripts/build-projects.mjs
cd projects/bewegung
npx --yes hyperframes@0.10.25 render --quality standard --crf 21 --max-bitrate 4M -o ../../out/bewegung.mp4 .
```

Danach die MP4s nach `../../assets/videos/` kopieren und mit `ffmpeg -ss 2.5 -i ... -frames:v 1` ein Poster erzeugen.

## Bildnachweise

Die Fotos stammen von Wikimedia Commons und stehen unter den in
`assets/img/credits.json` hinterlegten Lizenzen (Public Domain, CC BY,
CC BY-SA). Die Nachweise erscheinen auf jeder Videoseite unter
„Bildnachweise“ und müssen bei einer Weiterverwendung mitgeführt werden.

## Musik

Das Musikbett ist eine **eigene, lokal synthetisierte Komposition**
(„PhysikLab Theme“, 84 BPM, Dm9–B♭maj7–Fmaj7–Cadd9). Es wird mit
`scripts/make-music.mjs` erzeugt und liegt als
`assets/audio/physiklab-theme.mp3` bereit. Es enthält keine Aufnahme
von Incompetech oder anderen Fremdquellen und kann frei mit den Filmen
verwendet werden.

Die fertigen Filme werden mit `scripts/remix-music.mjs` neu vertont:
Das Video bleibt unverändert (`-c:v copy`), nur Sprecher und Musik
werden neu gemischt.

## Aufbau einer Szene

Jede Szene hat einen Typ (`hero`, `explain`, `number`, `diagram`, `recap`),
einen Sprechertext (`narr`) und optional ein Bild (`image`) oder ein
Diagramm (`diagram`). Die Szenendauer wird aus der Länge der
Sprecher-MP3 berechnet; daraus entstehen `timings.json` und die
`data-start`/`data-duration`-Attribute im HyperFrames-HTML.
