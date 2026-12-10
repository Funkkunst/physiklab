/* Erzeugt einen eigenen, ruhigen Synth-Musikteppich für PhysikLab.
   Keine Fremdaufnahme, keine Incompetech-Tracks – alles lokal synthetisiert. */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const OUT = path.join(ROOT, "assets", "audio");
fs.mkdirSync(OUT, { recursive: true });

const SR = 44100;
const DUR = 80;
const N = SR * DUR;
const left = new Float32Array(N);
const right = new Float32Array(N);

const note = (n) => 440 * Math.pow(2, (n - 69) / 12);
// Dm9 · Bbmaj7 · Fmaj7 · Cadd9 – je 8 Sekunden
const chords = [
  { root: 50, notes: [50, 53, 57, 60, 64] }, // D3 F3 A3 C4 E4
  { root: 46, notes: [46, 50, 53, 57] },      // Bb2 D3 F3 A3
  { root: 41, notes: [41, 45, 48, 52] },      // F2 A2 C3 E3
  { root: 48, notes: [48, 52, 55, 62] }       // C3 E3 G3 D4
];
const chordLen = 8;
const beat = 60 / 84;
const eighth = beat / 2;

function smoothstep(x) { return x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x); }

/* ---------- Pad ---------- */
for (let i = 0; i < N; i++) {
  const t = i / SR;
  const ci = Math.floor(t / chordLen) % chords.length;
  const local = t % chordLen;
  const chord = chords[ci];
  const env = smoothstep(local / 1.6) * smoothstep((chordLen - local) / 2.2);
  const lfo = 0.9 + 0.1 * Math.sin(2 * Math.PI * 0.07 * t);
  let l = 0, r = 0;
  chord.notes.forEach((n, k) => {
    const f = note(n);
    const amp = 0.08 / (1 + k * 0.35);
    const det = 0.0018 * (k % 2 === 0 ? 1 : -1);
    l += Math.sin(2 * Math.PI * f * (1 + det) * t + k * 0.7) * amp;
    r += Math.sin(2 * Math.PI * f * (1 - det) * t + k * 1.1) * amp;
    l += Math.sin(2 * Math.PI * f * 2 * t) * amp * 0.16;
    r += Math.sin(2 * Math.PI * f * 2 * t) * amp * 0.16;
  });
  left[i] += l * env * lfo;
  right[i] += r * env * lfo;
}

/* ---------- Bass ---------- */
for (let i = 0; i < N; i++) {
  const t = i / SR;
  const ci = Math.floor(t / chordLen) % chords.length;
  const local = t % chordLen;
  const f = note(chords[ci].root - 12);
  const env = smoothstep(local / 0.5) * smoothstep((chordLen - local) / 1.2);
  const v = Math.sin(2 * Math.PI * f * t) * 0.10 * env;
  left[i] += v;
  right[i] += v;
}

/* ---------- Arpeggio (leise, mit Echo) ---------- */
const arpNotes = [0, 2, 4, 1, 3, 2, 4, 1];
for (let step = 0; step * eighth < DUR; step++) {
  const t0 = step * eighth;
  const ci = Math.floor(t0 / chordLen) % chords.length;
  const chord = chords[ci];
  const degree = arpNotes[step % arpNotes.length] % chord.notes.length;
  const f = note(chord.notes[degree] + 12);
  const pan = step % 2 === 0 ? 0.35 : 0.65;
  const start = Math.floor(t0 * SR);
  const len = Math.floor(0.5 * SR);
  for (let j = 0; j < len && start + j < N; j++) {
    const tt = j / SR;
    const env = Math.exp(-tt * 7.5) * 0.045;
    const s = Math.sin(2 * Math.PI * f * tt) * env;
    left[start + j] += s * (1 - pan);
    right[start + j] += s * pan;
    // einfaches Echo
    const echoAt = start + j + Math.floor(0.27 * SR);
    if (echoAt < N) {
      left[echoAt] += s * 0.18 * (1 - pan);
      right[echoAt] += s * 0.18 * pan;
    }
  }
}

/* ---------- Ganz leiser Puls ---------- */
for (let b = 0; b * beat < DUR; b++) {
  const start = Math.floor(b * beat * SR);
  for (let j = 0; j < SR * 0.16 && start + j < N; j++) {
    const tt = j / SR;
    const env = Math.exp(-tt * 24) * 0.035;
    const s = Math.sin(2 * Math.PI * 58 * tt) * env;
    left[start + j] += s;
    right[start + j] += s;
  }
}

/* ---------- Fade und Normalisierung ---------- */
const fadeIn = 1.8, fadeOut = 3.0;
let peak = 0;
for (let i = 0; i < N; i++) {
  const t = i / SR;
  let g = 1;
  if (t < fadeIn) g *= smoothstep(t / fadeIn);
  if (t > DUR - fadeOut) g *= smoothstep((DUR - t) / fadeOut);
  left[i] *= g; right[i] *= g;
  peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]));
}
const gain = peak > 0 ? 0.55 / peak : 1;

const wav = Buffer.alloc(44 + N * 4);
wav.write("RIFF", 0); wav.writeUInt32LE(36 + N * 4, 4); wav.write("WAVE", 8);
wav.write("fmt ", 12); wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(2, 22);
wav.writeUInt32LE(SR, 24); wav.writeUInt32LE(SR * 4, 28); wav.writeUInt16LE(4, 32); wav.writeUInt16LE(16, 34);
wav.write("data", 36); wav.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  wav.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(left[i] * gain * 32767))), 44 + i * 4);
  wav.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(right[i] * gain * 32767))), 44 + i * 4 + 2);
}
const wavPath = path.join(OUT, "physiklab-theme.wav");
const mp3Path = path.join(OUT, "physiklab-theme.mp3");
fs.writeFileSync(wavPath, wav);
execFileSync("ffmpeg", ["-y", "-i", wavPath, "-codec:a", "libmp3lame", "-b:a", "160k", mp3Path], { stdio: "ignore" });
console.log("music", mp3Path, (fs.statSync(mp3Path).size / 1024).toFixed(0) + " KB", DUR + "s");
