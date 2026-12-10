import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { videos } from "../data/videos.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const SITE = path.resolve(ROOT, "..");
const CREDITS = JSON.parse(fs.readFileSync(path.join(ROOT, "assets", "img", "credits.json"), "utf8"));

function label(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return m + ":" + String(s).padStart(2, "0");
}

const out = videos.map(function (v) {
  const timings = JSON.parse(fs.readFileSync(path.join(ROOT, "projects", v.id, "timings.json"), "utf8"));
  const chapters = v.scenes.map(function (s) {
    const tr = timings.timings.find(x => x.id === s.id);
    return { t: Math.round(tr.start * 100) / 100, label: s.kicker, title: s.title, text: s.narr };
  });
  const credits = v.images.map(function (key) {
    const c = CREDITS[key] || {};
    return { name: key, file: c.file || "", artist: c.artist || "Wikimedia Commons", license: c.license || "", page: c.page || "" };
  });
  return {
    id: v.id,
    episode: v.episode,
    title: v.title,
    subtitle: v.subtitle,
    description: v.description,
    topic: v.topic,
    accent: v.accent,
    src: "assets/videos/" + v.id + ".mp4",
    poster: "assets/videos/" + v.id + ".jpg",
    duration: timings.total,
    durationLabel: label(timings.total),
    music: "PhysikLab Theme",
    musicNote: "Eigene, lokal synthetisierte Komposition – kein Incompetech-Track.",
    chapters: chapters,
    credits: credits
  };
});

fs.writeFileSync(path.join(SITE, "assets", "js", "videos.js"), "/* Automatisch aus video-build erzeugt. */\nwindow.PHYSIK_VIDEOS = " + JSON.stringify(out, null, 2) + ";\n", "utf8");
console.log("videos.js:", out.map(v => v.id + " " + v.durationLabel).join(", "));
