import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { videos } from "../data/videos.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const SITE = path.resolve(ROOT, "..");
const BUILD = path.join(ROOT, "build");
const PROJECTS = path.join(ROOT, "projects");
const IMG = path.join(ROOT, "assets", "img");
const CHEM = "C:/Users/Belloccc/Desktop/Code/Chemie Übungen/video-build/long/projects/atombau/assets";
const FONTS = path.join(SITE, "assets", "fonts");
const CREDITS = JSON.parse(fs.readFileSync(path.join(IMG, "credits.json"), "utf8"));

const LEAD = 0.38;
const TAIL = 0.62;
const TOTAL_PAD = 0.4;

const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const f2 = n => n.toFixed(2);

function copy(src, dst) {
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
}

function creditFor(key) {
  const c = CREDITS[key];
  if (!c) return "";
  const lic = c.license || "";
  const artist = (c.artist || "Wikimedia Commons").replace(/\s+/g, " ").trim();
  return "Foto: " + artist + " · " + lic;
}

/* ---------------- Diagramme ---------------- */

function svgWrap(inner, label) {
  return '<svg class="diagram-svg" viewBox="0 0 980 430" role="img" aria-label="' + esc(label) + '">' + inner + "</svg>";
}

function motionGraphs() {
  return svgWrap(
    '<rect x="0" y="0" width="980" height="430" fill="#fffdf8"/>' +
    '<g stroke="#d8d0bf" stroke-width="1.5" fill="none"><path d="M80 350V50M80 350h360"/><path d="M540 350V50M540 350h360"/></g>' +
    '<g font-family="Inter, sans-serif" font-size="17" fill="#6f746f"><text x="86" y="36">Weg s</text><text x="418" y="408">Zeit t</text><text x="546" y="36">Geschwindigkeit v</text><text x="860" y="408">Zeit t</text></g>' +
    '<path class="draw" d="M80 350 420 90" stroke="#f2711c" stroke-width="5" fill="none" stroke-dasharray="1" stroke-dashoffset="1" pathLength="1"/>' +
    '<path class="draw" d="M540 200h330" stroke="#2563c9" stroke-width="5" fill="none" stroke-dasharray="1" stroke-dashoffset="1" pathLength="1"/>' +
    '<g font-family="Inter, sans-serif" font-size="14" fill="#6f746f"><text x="100" y="386">gleichförmig: Gerade</text><text x="560" y="386">v bleibt konstant</text></g>',
    "Weg-Zeit- und Geschwindigkeits-Zeit-Diagramm"
  );
}

function forceVector() {
  return svgWrap(
    '<rect x="0" y="0" width="980" height="430" fill="#fffdf8"/>' +
    '<g stroke="#d8d0bf" stroke-width="1.2"><path d="M120 340h740M180 400V60"/></g>' +
    '<defs><marker id="fo" markerWidth="12" markerHeight="12" refX="9" refY="4.5" orient="auto"><path d="M0 0 10 4.5 0 9z" fill="#f2711c"/></marker></defs>' +
    '<path class="draw" d="M180 340 720 120" stroke="#f2711c" stroke-width="8" fill="none" marker-end="url(#fo)" stroke-dasharray="1" stroke-dashoffset="1" pathLength="1"/>' +
    '<circle cx="180" cy="340" r="8" fill="#16243c"/>' +
    '<g font-family="Inter, sans-serif" font-size="24" fill="#16243c"><text x="600" y="92">F</text><text x="160" y="390">Angriffspunkt</text></g>',
    "Kraft als Pfeil"
  );
}

function forceParallelogram() {
  return svgWrap(
    '<rect x="0" y="0" width="980" height="430" fill="#fffdf8"/>' +
    '<defs><marker id="fp1" markerWidth="12" markerHeight="12" refX="9" refY="4.5" orient="auto"><path d="M0 0 10 4.5 0 9z" fill="#f2711c"/></marker><marker id="fp2" markerWidth="12" markerHeight="12" refX="9" refY="4.5" orient="auto"><path d="M0 0 10 4.5 0 9z" fill="#2563c9"/></marker><marker id="fpr" markerWidth="12" markerHeight="12" refX="9" refY="4.5" orient="auto"><path d="M0 0 10 4.5 0 9z" fill="#0e7a6b"/></marker></defs>' +
    '<g stroke="#d8d0bf" stroke-width="1.2"><path d="M120 360h720M200 400V60"/></g>' +
    '<g stroke="#c9c1b1" stroke-width="2" stroke-dasharray="7 7" fill="none"><path d="M200 360 520 200 720 260 400 420z"/></g>' +
    '<path class="draw" d="M200 360 520 200" stroke="#f2711c" stroke-width="8" fill="none" marker-end="url(#fp1)" stroke-dasharray="1" stroke-dashoffset="1" pathLength="1"/>' +
    '<path class="draw" d="M200 360 400 420" stroke="#2563c9" stroke-width="8" fill="none" marker-end="url(#fp2)" stroke-dasharray="1" stroke-dashoffset="1" pathLength="1"/>' +
    '<path class="draw" d="M200 360 720 260" stroke="#0e7a6b" stroke-width="8" fill="none" marker-end="url(#fpr)" stroke-dasharray="1" stroke-dashoffset="1" pathLength="1"/>' +
    '<g font-family="Inter, sans-serif" font-size="22" fill="#16243c"><text x="500" y="176" fill="#f2711c">F₁</text><text x="408" y="450" fill="#2563c9">F₂</text><text x="730" y="248" fill="#0e7a6b">F<tspan baseline-shift="sub" font-size="12">res</tspan></text></g>',
    "Kräfteparallelogramm"
  );
}

function circuitSeries() {
  return svgWrap(
    '<rect x="0" y="0" width="980" height="430" fill="#fffdf8"/>' +
    '<g stroke="#3f444f" stroke-width="5" fill="none" stroke-linecap="round"><path d="M180 120h620v220H180V120"/></g>' +
    '<rect x="152" y="190" width="56" height="70" rx="8" fill="#fdeee3" stroke="#f2711c" stroke-width="3"/><text x="170" y="234" font-family="Inter, sans-serif" font-size="20" fill="#f2711c">U</text>' +
    '<rect x="330" y="98" width="120" height="44" rx="7" fill="#e6eefb" stroke="#2563c9" stroke-width="3"/><text x="372" y="128" font-family="Inter, sans-serif" font-size="18" fill="#2563c9">R₁</text>' +
    '<rect x="560" y="98" width="120" height="44" rx="7" fill="#e6eefb" stroke="#2563c9" stroke-width="3"/><text x="602" y="128" font-family="Inter, sans-serif" font-size="18" fill="#2563c9">R₂</text>' +
    '<circle cx="500" cy="340" r="28" fill="#fff1d6" stroke="#b8860b" stroke-width="3"/><path d="M486 340h28M500 326v28" stroke="#b8860b" stroke-width="3"/>' +
    '<g font-family="Inter, sans-serif" font-size="16" fill="#6f746f"><text x="430" y="405">Lampe</text><text x="180" y="400">ein Stromweg · gleiche Stromstärke</text></g>',
    "Reihenschaltung"
  );
}

function circuitParallel() {
  return svgWrap(
    '<rect x="0" y="0" width="980" height="430" fill="#fffdf8"/>' +
    '<g stroke="#3f444f" stroke-width="5" fill="none" stroke-linecap="round"><path d="M180 120h620v220H180V120"/><path d="M180 210h620M180 300h620"/></g>' +
    '<rect x="152" y="190" width="56" height="70" rx="8" fill="#fdeee3" stroke="#f2711c" stroke-width="3"/><text x="170" y="234" font-family="Inter, sans-serif" font-size="20" fill="#f2711c">U</text>' +
    '<rect x="380" y="188" width="120" height="44" rx="7" fill="#e6eefb" stroke="#2563c9" stroke-width="3"/><text x="422" y="218" font-family="Inter, sans-serif" font-size="18" fill="#2563c9">R₁</text>' +
    '<rect x="380" y="278" width="120" height="44" rx="7" fill="#e6eefb" stroke="#2563c9" stroke-width="3"/><text x="422" y="308" font-family="Inter, sans-serif" font-size="18" fill="#2563c9">R₂</text>' +
    '<circle cx="640" cy="210" r="20" fill="#fff1d6" stroke="#b8860b" stroke-width="3"/><circle cx="640" cy="300" r="20" fill="#fff1d6" stroke="#b8860b" stroke-width="3"/>' +
    '<g font-family="Inter, sans-serif" font-size="16" fill="#6f746f"><text x="610" y="365">Lampen</text><text x="180" y="400">zwei Stromwege · gleiche Spannung</text></g>',
    "Parallelschaltung"
  );
}

function lensSvg(virtual) {
  const lensX = 500, axisY = 215, f = 120;
  const objectX = virtual ? 450 : 280;
  const tipY = 145;
  const g = lensX - objectX;
  const b = 1 / (1 / f - 1 / g);
  const imageX = lensX + b;
  const imageTipY = axisY + (-b / g) * (tipY - axisY);
  const right = 950;
  const yFar = tipY + (axisY - tipY) * ((right - lensX) / f);
  const yCenter = axisY + (axisY - tipY) * ((right - lensX) / g);
  const yLens = tipY + (axisY - tipY) * ((lensX - objectX) / (g - f));
  return svgWrap(
    '<rect x="0" y="0" width="980" height="430" fill="#fffdf8"/>' +
    '<path d="M40 215h900" stroke="#c9c1b1" stroke-width="1.5"/>' +
    '<path d="M500 60c42 60 42 250 0 310-42-60-42-250 0-310z" fill="#e2f3ef" stroke="#0e7a6b" stroke-width="3"/>' +
    '<g stroke="#0e7a6b" stroke-width="2" fill="none"><path d="M480 60c-20 60-20 250 0 310M520 60c20 60 20 250 0 310"/></g>' +
    '<circle cx="' + (lensX - f) + '" cy="' + axisY + '" r="6" fill="#0e7a6b"/><circle cx="' + (lensX + f) + '" cy="' + axisY + '" r="6" fill="#0e7a6b"/>' +
    '<text x="' + (lensX - f - 8) + '" y="' + (axisY + 28) + '" font-family="Inter, sans-serif" font-size="17" fill="#0e7a6b">F</text><text x="' + (lensX + f - 6) + '" y="' + (axisY + 28) + '" font-family="Inter, sans-serif" font-size="17" fill="#0e7a6b">F</text>' +
    '<path d="M' + objectX + ' ' + axisY + 'v-' + (axisY - tipY) + '" stroke="#f2711c" stroke-width="7"/><path d="M' + (objectX - 10) + ' ' + (tipY + 16) + 'l10-16 10 16" fill="none" stroke="#f2711c" stroke-width="5"/>' +
    '<g stroke="#f2711c" stroke-width="2.2" fill="none">' +
      '<path d="M' + objectX + ' ' + tipY + 'H' + lensX + 'L' + right + ' ' + yFar + '"/>' +
      '<path d="M' + objectX + ' ' + tipY + 'L' + lensX + ' ' + axisY + 'L' + right + ' ' + yCenter + '"/>' +
      (virtual ? "" : '<path d="M' + objectX + ' ' + tipY + 'L' + (lensX - f) + ' ' + axisY + 'L' + lensX + ' ' + yLens + 'H' + right + '"/>') +
    "</g>" +
    (virtual ? '<g stroke="#2563c9" stroke-width="2" stroke-dasharray="7 5" fill="none"><path d="M' + lensX + ' ' + tipY + 'L' + imageX + ' ' + imageTipY + '"/><path d="M' + lensX + ' ' + axisY + 'L' + imageX + ' ' + imageTipY + '"/></g>' : "") +
    '<path d="M' + imageX + ' ' + axisY + 'v' + (imageTipY - axisY) + '" stroke="' + (virtual ? "#2563c9" : "#0e7a6b") + '" stroke-width="7" stroke-dasharray="' + (virtual ? "7 5" : "0") + '"/>' +
    '<g font-family="Inter, sans-serif" font-size="17" fill="#6f746f"><text x="' + (virtual ? objectX - 10 : objectX - 40) + '" y="' + (axisY + 44) + '">Gegenstand</text><text x="' + (virtual ? imageX - 115 : imageX - 30) + '" y="' + (axisY + 44) + '" fill="' + (virtual ? "#2563c9" : "#0e7a6b") + '">' + (virtual ? "virtuelles Bild" : "Bild") + "</text></g>",
    virtual ? "Virtuelles Bild an einer Lupe" : "Strahlengang an einer Sammellinse"
  );
}

function diagramFor(kind) {
  switch (kind) {
    case "motion-graphs": return motionGraphs();
    case "force-vector": return forceVector();
    case "force-parallelogram": return forceParallelogram();
    case "circuit-series": return circuitSeries();
    case "circuit-parallel": return circuitParallel();
    case "lens": return lensSvg(false);
    case "lens-virtual": return lensSvg(true);
    default: return "";
  }
}

/* ---------------- Szenen-HTML ---------------- */

function sceneBody(s) {
  const img = s.image ? "assets/img/" + s.image + ".jpg" : "";
  if (s.type === "hero") {
    return '<div class="stage hero-stage">' +
      '<div class="hero-copy">' +
        '<p class="kicker anim" data-layout-ignore>' + esc(s.kicker) + "</p>" +
        '<h1 class="display hero-title"><span class="line anim">' + esc(s.title) + '</span><span class="line anim"><em>' + esc(s.sub || "") + "</em></span></h1>" +
        '<div class="hero-rule anim"></div>' +
        '<p class="sub anim">PhysikLab · Klasse 9 · G9</p>' +
      "</div>" +
      '<div class="photo hero-photo anim"><img src="' + img + '" alt=""></div>' +
    "</div>";
  }
  if (s.type === "explain") {
    return '<div class="stage split-stage">' +
      '<div class="copy">' +
        '<p class="kicker anim" data-layout-ignore>' + esc(s.kicker) + "</p>" +
        '<h2 class="display title anim">' + esc(s.title) + "</h2>" +
        (s.formula ? '<div class="formula-board anim"><code>' + esc(s.formula) + "</code>" + (s.note ? "<small>" + esc(s.note) + "</small>" : "") + "</div>" : "") +
      "</div>" +
      '<div class="photo side-photo anim"><img src="' + img + '" alt=""></div>' +
    "</div>";
  }
  if (s.type === "number") {
    return '<div class="stage number-stage">' +
      '<div class="copy">' +
        '<p class="kicker anim" data-layout-ignore>' + esc(s.kicker) + "</p>" +
        '<h2 class="display title anim">' + esc(s.title) + "</h2>" +
        '<div class="big-row anim"><span class="big-number">' + esc(s.big) + '</span><span class="big-unit">' + esc(s.unit) + "</span></div>" +
        '<p class="formula-line anim">' + esc(s.text) + "</p>" +
      "</div>" +
      '<div class="photo side-photo tall anim"><img src="' + img + '" alt=""></div>' +
    "</div>";
  }
  if (s.type === "diagram") {
    return '<div class="stage diagram-stage">' +
      '<div class="diagram-head"><p class="kicker anim">' + esc(s.kicker) + '</p><h2 class="display title anim">' + esc(s.title) + "</h2></div>" +
      '<div class="diagram-wrap anim">' + diagramFor(s.diagram) + "</div>" +
    "</div>";
  }
  if (s.type === "recap") {
    return '<div class="stage recap-stage">' +
      '<p class="kicker light anim" data-layout-ignore>' + esc(s.kicker) + '</p><h2 class="display title light anim">' + esc(s.title) + "</h2>" +
      '<div class="recap">' + s.points.map(function (p) {
        return '<div class="recap-row anim"><span class="recap-k">' + esc(p[0]) + '</span><div><b>' + esc(p[1]) + "</b><p>" + esc(p[2]) + "</p></div></div>";
      }).join("") + "</div>" +
    "</div>";
  }
  return "";
}

function sceneHTML(s, start, dur, episode) {
  const theme = s.type === "recap" ? "theme-dark" : "theme-cream";
  return '<section class="scene clip ' + theme + '" id="' + s.id + '" data-start="' + f2(start) + '" data-duration="' + f2(dur) + '" data-track-index="0">' +
    '<div class="scene-tag" data-layout-ignore>PHYSIKLAB · LERNVIDEO</div><div class=\"scene-index\" data-layout-ignore>FOLGE ' + String(episode).padStart(2, "0") + " · " + esc(String(s.id).replace("s", "")) + " / 7</div>" +
    sceneBody(s) + "</section>";
}

/* ---------------- Projekt bauen ---------------- */

const ONLY = process.argv[2] || "";
for (const v of videos) {
  if (ONLY && v.id !== ONLY) continue;
  const vo = JSON.parse(fs.readFileSync(path.join(BUILD, v.id, "vo-durations.json"), "utf8"));
  let t = 0;
  const timings = [];
  v.scenes.forEach(function (s) {
    const d = vo.find(x => x.id === s.id).duration;
    const dur = LEAD + d + TAIL;
    timings.push({ id: s.id, start: t, duration: dur, audioStart: t + LEAD, audio: d });
    t += dur;
  });
  const total = t + TOTAL_PAD;
  const proj = path.join(PROJECTS, v.id);
  fs.mkdirSync(path.join(proj, "assets", "img"), { recursive: true });
  fs.mkdirSync(path.join(proj, "assets", "audio"), { recursive: true });
  fs.mkdirSync(path.join(proj, "assets", "fonts"), { recursive: true });

  // assets
  for (const img of v.images) copy(path.join(IMG, img + ".jpg"), path.join(proj, "assets", "img", img + ".jpg"));
  for (const s of v.scenes) copy(path.join(BUILD, v.id, s.id + ".mp3"), path.join(proj, "assets", "audio", s.id + ".mp3"));
  copy(path.join(ROOT, "assets", "audio", "physiklab-theme.mp3"), path.join(proj, "assets", "audio", "music.mp3"));
  copy(path.join(CHEM, "audio", "whoosh.mp3"), path.join(proj, "assets", "audio", "whoosh.mp3"));
  copy(path.join(CHEM, "gsap.min.js"), path.join(proj, "assets", "gsap.min.js"));
  for (const f of fs.readdirSync(FONTS)) copy(path.join(FONTS, f), path.join(proj, "assets", "fonts", f));

  // metadata
  copy("C:/Users/Belloccc/Desktop/Code/Chemie Übungen/video-build/long/projects/atombau/hyperframes.json", path.join(proj, "hyperframes.json"));
  fs.writeFileSync(path.join(proj, "meta.json"), JSON.stringify({ id: v.id, name: v.title, createdAt: new Date().toISOString() }, null, 2), "utf8");
  fs.writeFileSync(path.join(proj, "package.json"), JSON.stringify({ name: "physiklab-" + v.id, private: true, type: "module", scripts: { dev: "npx --yes hyperframes@0.10.25 preview", check: "npx --yes hyperframes@0.10.25 check", render: "npx --yes hyperframes@0.10.25 render" } }, null, 2), "utf8");
  fs.writeFileSync(path.join(proj, "timings.json"), JSON.stringify({ film: v.id, total, timings }, null, 2), "utf8");

  const scenes = v.scenes.map(function (s) { const tr = timings.find(x => x.id === s.id); return sceneHTML(s, tr.start, tr.duration, v.episode); }).join("\n");
  const voice = timings.map(function (tr) { return '<audio id="vo-' + tr.id + '" src="assets/audio/' + tr.id + '.mp3" data-start="' + f2(tr.audioStart) + '" data-duration="' + f2(tr.audio) + '" data-volume="0.92" data-track-index="20"></audio>'; }).join("\n");
  const whoosh = timings.slice(1).map(function (tr) { return '<audio id="sw-' + tr.id + '" src="assets/audio/whoosh.mp3" data-start="' + f2(tr.start - 0.12) + '" data-duration="0.7" data-volume="0.12" data-track-index="40"></audio>'; }).join("\n");
  const sceneTimeline = JSON.stringify(timings.map(x => ({ id: x.id, start: x.start, dur: x.duration })));

  const html = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=1280, height=720">
<title>PhysikLab – ${esc(v.title)}</title>
<script src="assets/gsap.min.js"></script>
<style>
@font-face{font-family:"Space Grotesk";src:url("assets/fonts/space-grotesk-600.woff2") format("woff2");font-weight:600;font-display:swap}
@font-face{font-family:"Space Grotesk";src:url("assets/fonts/space-grotesk-700.woff2") format("woff2");font-weight:700;font-display:swap}
@font-face{font-family:"Inter";src:url("assets/fonts/inter-400.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Inter";src:url("assets/fonts/inter-600.woff2") format("woff2");font-weight:600;font-display:swap}
@font-face{font-family:"Inter";src:url("assets/fonts/inter-800.woff2") format("woff2");font-weight:800;font-display:swap}
@font-face{font-family:"Instrument Serif";src:url("assets/fonts/instrument-serif-400-italic.woff2") format("woff2");font-weight:400;font-style:italic;font-display:swap}
:root{--cream:#f5f1e8;--ink:#16243c;--orange:#f2711c;--orange-deep:#c4550d;--blue:#2563c9;--teal:#0e7a6b;--lime:#ffcb5c;--line:rgba(22,36,60,.13);--muted:#6b6f6b;--display:"Space Grotesk",sans-serif;--sans:"Inter",sans-serif}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1280px;height:720px;overflow:hidden;background:var(--cream);color:var(--ink);font-family:var(--sans);-webkit-font-smoothing:antialiased}
#root{position:relative;width:100%;height:100%;overflow:hidden}
.display{font-family:var(--display);font-weight:700;letter-spacing:-.04em;line-height:.98}
em{font-family:"Instrument Serif",serif;font-style:italic;font-weight:400;letter-spacing:-.01em}
.scene{position:absolute;inset:0;overflow:hidden;padding:58px 76px 108px;z-index:1}
.theme-cream{background:var(--cream);color:var(--ink)}
.theme-dark{background:var(--ink);color:#f7f0e3}
.scene::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(22,36,60,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(22,36,60,.045) 1px,transparent 1px);background-size:36px 36px;opacity:.8;pointer-events:none;mask-image:radial-gradient(ellipse 74% 68% at 55% 45%,#000 20%,transparent 80%)}
.theme-dark::before{background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px)}
.scene::after{content:"";position:absolute;width:460px;height:460px;border-radius:50%;right:-220px;top:-230px;border:1px solid rgba(22,36,60,.12);pointer-events:none}
.theme-dark::after{border-color:rgba(255,203,92,.16)}
.scene-tag{position:absolute;left:76px;top:26px;font-size:10px;font-weight:800;letter-spacing:.17em;text-transform:uppercase;color:var(--muted);z-index:3}
.theme-dark .scene-tag{color:rgba(247,240,227,.55)}
.scene-index{position:absolute;right:76px;top:26px;font-size:11px;font-weight:700;letter-spacing:.1em;color:var(--muted);z-index:3}
.theme-dark .scene-index{color:rgba(247,240,227,.5)}
.stage{position:relative;z-index:2;height:100%;display:flex;flex-direction:column;justify-content:center}
.kicker{display:inline-flex;align-items:center;gap:9px;width:max-content;padding:7px 12px;border-radius:999px;background:rgba(255,255,255,.7);border:1px solid var(--line);font-size:10px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-bottom:18px}
.kicker::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--orange);flex:none}
.kicker.light{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.2);color:#fff}
.kicker.light::before{background:var(--lime)}
.title{font-size:56px;max-width:800px;margin-bottom:20px}
.title.light{color:#fff}
.sub{font-size:20px;line-height:1.45;color:var(--muted);max-width:620px}
.hero-stage{display:grid;grid-template-columns:1.02fr .98fr;gap:44px;align-items:center}
.hero-title{font-size:76px;margin:8px 0 22px;max-width:none}
.hero-title .line{display:block}
.hero-title em{color:var(--orange-deep);font-size:.92em}
.hero-rule{width:120px;height:5px;background:var(--orange);border-radius:99px;margin:0 0 18px}
.photo{position:relative;overflow:hidden;border-radius:20px;border:3px solid var(--ink);box-shadow:10px 10px 0 var(--ink);background:#ddd}
.photo img{width:100%;height:100%;object-fit:cover;display:block}
.photo-credit{position:absolute;left:10px;bottom:9px;padding:4px 7px;border-radius:6px;background:rgba(22,36,60,.78);color:#fff;font-size:8px;line-height:1.2;max-width:92%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hero-photo{height:440px}
.side-photo{height:390px;transform:rotate(1.3deg)}
.side-photo.tall{height:420px}
.split-stage{display:grid;grid-template-columns:1.05fr .95fr;gap:54px;align-items:center}
.copy{display:flex;flex-direction:column;align-items:flex-start}
.formula-board{display:flex;flex-direction:column;gap:7px;padding:20px 24px;border-radius:16px;background:var(--ink);color:#f7f0e3;margin-top:8px;max-width:100%}
.formula-board code{font-family:var(--display);font-size:36px;font-weight:600;letter-spacing:-.02em;color:var(--lime);white-space:nowrap}
.formula-board small{font-size:11px;color:rgba(247,240,227,.58);line-height:1.4}
.number-stage{display:grid;grid-template-columns:1.05fr .95fr;gap:54px;align-items:center}
.big-row{display:flex;align-items:baseline;gap:14px;margin:4px 0 8px}
.big-number{font-family:var(--display);font-size:150px;font-weight:700;letter-spacing:-.07em;line-height:.82;color:var(--orange-deep)}
.big-unit{font-family:var(--display);font-size:42px;font-weight:700;color:var(--ink)}
.formula-line{font-size:19px;color:var(--muted);padding-left:6px;border-left:4px solid var(--orange);padding-top:2px;padding-bottom:2px}
.diagram-stage{justify-content:center}
.diagram-head{display:flex;flex-direction:column;align-items:flex-start;margin-bottom:8px}
.diagram-wrap{width:min(100%,880px);margin:0 auto;background:#fffdf8;border:1px solid var(--line);border-radius:20px;padding:12px;box-shadow:0 22px 50px -38px rgba(22,36,60,.5)}
.diagram-svg{width:100%;height:auto;display:block;border-radius:12px}
.recap-stage{justify-content:center}
.recap{display:grid;gap:16px;margin-top:8px}
.recap-row{display:flex;gap:20px;align-items:flex-start;padding:18px 22px;border:1px solid rgba(255,255,255,.14);border-radius:16px;background:rgba(255,255,255,.04)}
.recap-k{font-family:var(--display);font-size:20px;font-weight:700;color:var(--lime);min-width:42px}
.recap-row b{display:block;font-family:var(--display);font-size:24px;letter-spacing:-.02em;color:#fff}
.recap-row p{margin-top:4px;font-size:16px;line-height:1.45;color:rgba(247,240,227,.65)}
.hud{position:absolute;left:0;right:0;bottom:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:20px;padding:16px 34px 18px;background:rgba(22,36,60,.94);color:#f7f0e3;font-size:11px;letter-spacing:.06em}
.hud-brand{display:flex;align-items:center;gap:9px;font-family:var(--display);font-weight:700;font-size:14px;letter-spacing:-.02em;color:#fff}
.hud-brand .mark{width:24px;height:24px;display:grid;place-items:center;border-radius:7px;background:var(--lime);color:var(--ink);font-size:11px;font-weight:800}
.hud-label{color:rgba(247,240,227,.55)}
.progress{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(255,255,255,.12)}
.progress i{display:block;height:100%;background:var(--orange);transform-origin:left center;transform:scaleX(0)}
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-width="1280" data-height="720" data-duration="${f2(total)}">
${scenes}
${voice}
<audio id="music" src="assets/audio/music.mp3" data-start="0" data-duration="${f2(total)}" data-volume="0.16" data-track-index="30"></audio>
${whoosh}
<div class="hud" data-layout-ignore><div class="hud-brand"><span class="mark">Ph</span>PhysikLab</div><div class="hud-label">Lernvideo · Folge ${String(v.episode).padStart(2, "0")} / 04 · ${esc(v.title)}</div><div class="progress"><i id="progressFill"></i></div></div>
</div>
<script>
(function(){
  var TOTAL = ${f2(total)};
  var SCENES = ${sceneTimeline};
  var tl = gsap.timeline({ paused: true });
  tl.fromTo("#progressFill", { scaleX: 0 }, { scaleX: 1, duration: TOTAL, ease: "none" }, 0);
  SCENES.forEach(function (s) {
    var root = "#" + s.id;
    tl.fromTo(root + " .anim", { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.07, ease: "power3.out" }, s.start + 0.18);
    var photo = document.querySelector(root + " .photo img");
    if (photo) tl.fromTo(photo, { scale: 1.04 }, { scale: 1.13, duration: s.dur, ease: "none" }, s.start);
    var draws = document.querySelectorAll(root + " .draw");
    if (draws.length) tl.fromTo(draws, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: Math.max(1.1, s.dur * 0.55), ease: "power2.inOut" }, s.start + 0.4);
  });
  window.__timelines["main"] = tl;
  tl.seek(0);
})();
</script>
</body>
</html>`;
  fs.writeFileSync(path.join(proj, "index.html"), html, "utf8");
  console.log("built", v.id, "total", total.toFixed(2));
}
