/* Ersetzt das Musikbett der fertigen Lernvideos durch den eigens
   synthetisierten PhysikLab-Track. Das Video selbst wird nicht neu
   gerendert (-c:v copy), nur die Tonspur neu gemischt. */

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
const OUT = path.join(ROOT, "out");
const MUSIC = path.join(ROOT, "assets", "audio", "physiklab-theme.mp3");
fs.mkdirSync(OUT, { recursive: true });

const MUSIC_VOLUME = 0.18;
const VOICE_VOLUME = 0.92;

function run(id) {
  const timingsPath = path.join(PROJECTS, id, "timings.json");
  const timings = JSON.parse(fs.readFileSync(timingsPath, "utf8"));
  const total = timings.total;
  const current = path.join(SITE, "assets", "videos", id + ".mp4");
  const backup = path.join(OUT, id + "-incompetech.mp4");
  if (fs.existsSync(current) && !fs.existsSync(backup)) fs.copyFileSync(current, backup);

  const voiceFiles = timings.timings.map(t => path.join(BUILD, id, t.id + ".mp3"));
  const inputs = ["-i", current];
  for (const f of voiceFiles) inputs.push("-i", f);
  inputs.push("-i", MUSIC);

  const parts = [];
  timings.timings.forEach((t, i) => {
    const ms = Math.round(t.audioStart * 1000);
    parts.push(`[${i + 1}:a]adelay=${ms}:all=1,volume=${VOICE_VOLUME}[v${i}]`);
  });
  parts.push(timings.timings.map((_, i) => `[v${i}]`).join("") + `amix=inputs=${timings.timings.length}:normalize=0:dropout_transition=0[voice]`);
  const musicIdx = timings.timings.length + 1;
  const fadeOut = Math.max(0, total - 3.0);
  parts.push(`[${musicIdx}:a]volume=${MUSIC_VOLUME},afade=t=in:st=0:d=1.5,afade=t=out:st=${fadeOut.toFixed(2)}:d=3.0[music]`);
  parts.push("[voice]aformat=channel_layouts=stereo[voiceS]");
  parts.push("[voiceS][music]amix=inputs=2:normalize=0:dropout_transition=0,alimiter=limit=0.95[a]");

  const output = path.join(OUT, id + ".mp4");
  const args = [
    "-y", ...inputs,
    "-filter_complex", parts.join(";"),
    "-map", "0:v:0", "-map", "[a]",
    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
    "-movflags", "+faststart", "-t", String(total),
    "-loglevel", "error",
    output
  ];
  execFileSync("ffmpeg", args, { stdio: "inherit" });
  fs.copyFileSync(output, current);
  console.log("remixed", id, total.toFixed(2) + "s");
}

for (const v of videos) run(v.id);
