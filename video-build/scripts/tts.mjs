import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { videos } from "../data/videos.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const ENV_PATH = "C:/Users/Belloccc/Desktop/Code/Film/.env";
const VOICE_ID = "60UU378MZ8YbeLyaF7TI";
const only = process.argv[2] || "";

function readEnv(file) {
  const out = {};
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*)$/);
    if (m) out[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
  }
  return out;
}
const key = readEnv(ENV_PATH).ELEVENLABS_API_KEY;
if (!key) throw new Error("ELEVENLABS_API_KEY fehlt in " + ENV_PATH);

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function tts(text, out) {
  if (fs.existsSync(out) && fs.statSync(out).size > 4000) {
    console.log("  skip", path.basename(out));
    return;
  }
  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      const res = await fetch("https://api.elevenlabs.io/v1/text-to-speech/" + VOICE_ID + "?output_format=mp3_44100_128", {
        method: "POST",
        headers: { "xi-api-key": key, "Content-Type": "application/json", Accept: "audio/mpeg" },
        body: JSON.stringify({
          text,
          model_id: "eleven_multilingual_v2",
          voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.12, use_speaker_boost: true }
        })
      });
      if (res.status === 429) { console.log("  rate limit, warte …"); await sleep(5000 * attempt); continue; }
      if (!res.ok) throw new Error(res.status + " " + (await res.text()).slice(0, 200));
      const buf = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(out, buf);
      console.log("  voice", path.basename(out), (buf.length / 1024).toFixed(0) + " KB");
      return;
    } catch (err) {
      if (attempt === 5) throw err;
      console.log("  retry", path.basename(out), String(err).slice(0, 140));
      await sleep(2000 * attempt);
    }
  }
}

function duration(file) {
  const out = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file], { encoding: "utf8" });
  return Math.round(parseFloat(out.trim()) * 1000) / 1000;
}

for (const v of videos) {
  if (only && !only.startsWith(v.id)) continue;
  const dir = path.join(ROOT, "build", v.id);
  fs.mkdirSync(dir, { recursive: true });
  console.log("\n##", v.id);
  const durs = [];
  for (const scene of v.scenes) {
    if (only && only !== v.id + ":" + scene.id) continue;
    const file = path.join(dir, scene.id + ".mp3");
    await tts(scene.narr, file);
    durs.push({ id: scene.id, duration: duration(file) });
  }
  if (!only) {
    fs.writeFileSync(path.join(dir, "vo-durations.json"), JSON.stringify(durs, null, 2), "utf8");
    console.log("  total voice", durs.reduce((n, d) => n + d.duration, 0).toFixed(2) + " s");
  }
}
