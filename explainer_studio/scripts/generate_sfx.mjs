// Procedural studio SFX + ambient bed -> public/sfx/*.wav (48kHz mono 16-bit)
import fs from "node:fs";
const SR = 48000;
const out = "public/sfx";
fs.mkdirSync(out, { recursive: true });

function wav(name, data) {
  const n = data.length, buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write("WAVE", 8); buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22); buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34); buf.write("data", 36);
  buf.writeUInt32LE(n * 2, 40);
  let peak = 0; for (const v of data) peak = Math.max(peak, Math.abs(v));
  const g = peak > 0 ? 0.89 / peak : 1;
  data.forEach((v, i) => buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v * g)) * 32767), 44 + i * 2));
  fs.writeFileSync(`${out}/${name}.wav`, buf);
}
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
const arr = (sec) => new Float32Array(Math.floor(sec * SR));
// one-pole lowpass/bandpass helpers
function bandNoise(sec, f0, f1, env) {
  const d = arr(sec); let lp = 0, lp2 = 0;
  for (let i = 0; i < d.length; i++) {
    const t = i / d.length, f = f0 + (f1 - f0) * t, a = Math.min(1, (2 * Math.PI * f) / SR);
    lp += a * (rnd() - lp); lp2 += a * 0.5 * (lp - lp2);
    d[i] = (lp - lp2) * env(t);
  }
  return d;
}
wav("whoosh", bandNoise(0.55, 400, 3500, (t) => Math.sin(Math.PI * Math.pow(t, 0.7)) ** 2));
wav("riser", (() => { const d = bandNoise(1.4, 300, 6000, (t) => t ** 2); for (let i = 0; i < d.length; i++) { const t = i / SR; d[i] += 0.3 * Math.sin(2 * Math.PI * (200 * t + 300 * t * t)) * (i / d.length) ** 2; } return d; })());
wav("pop", (() => { const d = arr(0.18); for (let i = 0; i < d.length; i++) { const t = i / SR; d[i] = Math.sin(2 * Math.PI * (900 - 2500 * t) * t) * Math.exp(-t * 32); } return d; })());
wav("thud", (() => { const d = arr(0.6); for (let i = 0; i < d.length; i++) { const t = i / SR; d[i] = Math.sin(2 * Math.PI * (75 - 30 * t) * t) * Math.exp(-t * 7) + 0.25 * rnd() * Math.exp(-t * 60); } return d; })());
wav("tick", (() => { const d = arr(0.05); for (let i = 0; i < d.length; i++) { const t = i / SR; d[i] = Math.sin(2 * Math.PI * 3200 * t) * Math.exp(-t * 180); } return d; })());
// upbeat ambient bed: 4-chord pad + soft pulse at 112 bpm, 48 s
wav("bgm_bed", (() => {
  const sec = 48, d = arr(sec), bpm = 112, beat = 60 / bpm;
  const chords = [[220, 277.2, 329.6], [196, 246.9, 293.7], [174.6, 220, 261.6], [196, 246.9, 329.6]];
  for (let i = 0; i < d.length; i++) {
    const t = i / SR, bar = Math.floor(t / (beat * 4)) % 4, ch = chords[bar];
    let v = 0; for (const f of ch) v += Math.sin(2 * Math.PI * f * t) * 0.18 + Math.sin(2 * Math.PI * f * 2.003 * t) * 0.05;
    const bp = (t % (beat / 2)) / (beat / 2); v += Math.sin(2 * Math.PI * ch[0] * 2 * t) * Math.exp(-bp * 9) * 0.25; // 8th pulse
    const kb = (t % beat) / beat; v += Math.sin(2 * Math.PI * (55 + 60 * Math.exp(-kb * 30)) * t) * Math.exp(-kb * 10) * 0.5; // kick
    const fade = Math.min(1, t / 1.5, (sec - t) / 2);
    d[i] = v * fade;
  }
  return d;
})());
console.log("sfx written");
