// Two synthesized sound samples for the owner's ear (0.8.1, D-95): nothing recorded, nothing licensed.
// Usage: node scripts/sound-samples.mjs <outDir>
// Writes 16-bit mono WAV files at 44.1 kHz. Not part of the app; if the direction is approved, the
// final sounds are made the same way and shipped in a compressed format.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const RATE = 44100;
const outDir = process.argv[2] ?? 'art/sound-samples';
mkdirSync(outDir, { recursive: true });

const buffer = (seconds) => new Float64Array(Math.round(seconds * RATE));
/** Deterministic noise, so the files come out the same on every run. */
function noise(seed = 1) {
  let x = seed >>> 0;
  return () => {
    x ^= x << 13;
    x >>>= 0;
    x ^= x >>> 17;
    x ^= x << 5;
    x >>>= 0;
    return x / 0x7fffffff - 1;
  };
}
/** Band-pass (RBJ biquad) whose centre can move while it runs. */
function bandpass(input, freqAt, q) {
  const out = new Float64Array(input.length);
  let x1 = 0;
  let x2 = 0;
  let y1 = 0;
  let y2 = 0;
  for (let i = 0; i < input.length; i++) {
    const w = (2 * Math.PI * freqAt(i / RATE)) / RATE;
    const alpha = Math.sin(w) / (2 * q);
    const a0 = 1 + alpha;
    const y = (alpha * input[i] - alpha * x2 + 2 * Math.cos(w) * y1 - (1 - alpha) * y2) / a0;
    x2 = x1;
    x1 = input[i];
    y2 = y1;
    y1 = y;
    out[i] = y;
  }
  return out;
}
/** A decaying sine partial with a soft attack, added into `target` from `start` seconds on. */
function partial(target, start, freq, gain, decay, attack = 0.006) {
  const from = Math.round(start * RATE);
  for (let i = from; i < target.length; i++) {
    const t = (i - from) / RATE;
    const env = Math.min(1, t / attack) * Math.exp(-t / decay);
    target[i] += gain * env * Math.sin(2 * Math.PI * freq * t);
  }
}
function finish(samples, peak, fadeOut) {
  const max = samples.reduce((m, v) => Math.max(m, Math.abs(v)), 0) || 1;
  const fade = Math.round(fadeOut * RATE);
  for (let i = 0; i < samples.length; i++) {
    const tail = Math.min(1, (samples.length - 1 - i) / fade);
    samples[i] = (samples[i] / max) * peak * tail;
  }
  return samples;
}
function writeWav(name, samples) {
  const data = Buffer.alloc(samples.length * 2);
  samples.forEach((v, i) => data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v)) * 32767), i * 2));
  const head = Buffer.alloc(44);
  head.write('RIFF', 0);
  head.writeUInt32LE(36 + data.length, 4);
  head.write('WAVEfmt ', 8);
  head.writeUInt32LE(16, 16);
  head.writeUInt16LE(1, 20);
  head.writeUInt16LE(1, 22);
  head.writeUInt32LE(RATE, 24);
  head.writeUInt32LE(RATE * 2, 28);
  head.writeUInt16LE(2, 32);
  head.writeUInt16LE(16, 34);
  head.write('data', 36);
  head.writeUInt32LE(data.length, 40);
  const file = join(outDir, name);
  writeFileSync(file, Buffer.concat([head, data]));
  console.log(`${file}  ${(samples.length / RATE).toFixed(2)} s  ${Math.round((data.length + 44) / 1024)} kB`);
}

/* 1 · A card turns: a short breath of paper, a soft landing, a thin glint on top. */
{
  const s = buffer(0.55);
  const rnd = noise(7);
  const raw = Float64Array.from(s, () => rnd());
  const swish = bandpass(raw, (t) => 1800 + 5200 * Math.min(1, t / 0.16), 1.4);
  for (let i = 0; i < s.length; i++) {
    const t = i / RATE;
    // Rises for 70 ms, then falls away: the card moving through the air.
    const env = t < 0.07 ? Math.sin((Math.PI / 2) * (t / 0.07)) ** 2 : Math.exp(-(t - 0.07) / 0.05);
    s[i] += 0.55 * env * swish[i];
  }
  // The landing on the table: a low, round tap.
  partial(s, 0.15, 170, 0.5, 0.035, 0.002);
  partial(s, 0.15, 340, 0.18, 0.02, 0.002);
  // The glint: two high, quiet partials a fifth apart.
  partial(s, 0.17, 1975.5, 0.07, 0.16, 0.01);
  partial(s, 0.19, 2960, 0.045, 0.13, 0.01);
  writeWav('1-karte-umdrehen.wav', finish(s, 0.35, 0.05));
}

/* 3 · A card is laid: a short brush of paper and a landing, once per card. Phone speakers play
   almost nothing below 300 Hz, so the tap sits in the mids (owner's ear, 30.11.2026). */
{
  const s = buffer(0.3);
  const rnd = noise(3);
  const brush = bandpass(Float64Array.from(s, () => rnd()), (t) => 3400 - 1400 * Math.min(1, t / 0.07), 0.9);
  for (let i = 0; i < s.length; i++) {
    const t = i / RATE;
    s[i] += 0.7 * Math.min(1, t / 0.004) * Math.exp(-t / 0.045) * brush[i];
  }
  partial(s, 0.02, 420, 0.6, 0.04, 0.002);
  partial(s, 0.02, 840, 0.35, 0.03, 0.002);
  partial(s, 0.02, 1500, 0.12, 0.02, 0.002);
  writeWav('3-karte-hinlegen.wav', finish(s, 0.6, 0.04));
}

/* 4 · Milestone and purchase: the same bell as the reveal, higher, quicker and shorter. */
{
  const s = buffer(1.5);
  const BELL = [
    [1, 1, 0.7],
    [2, 0.38, 0.42],
    [2.76, 0.18, 0.28],
    [4.07, 0.07, 0.16],
  ];
  [
    [0, 587.33, 0.8],
    [0.07, 739.99, 0.7],
    [0.14, 880.0, 0.65],
    [0.23, 1174.66, 0.5],
  ].forEach(([start, f, gain]) => {
    for (const [ratio, level, decay] of BELL) partial(s, start, f * ratio, gain * level, decay, 0.008);
    partial(s, start, f * 1.003, gain * 0.3, 0.6, 0.015);
  });
  writeWav('4-meilenstein.wav', finish(s, 0.35, 0.3));
}

/* 2 · The reveal: three warm bell tones (D major, low to high), each with the partials of a small bell. */
{
  const s = buffer(2.2);
  const BELL = [
    [1, 1, 1.1],
    [2, 0.42, 0.7],
    [2.76, 0.22, 0.45],
    [4.07, 0.1, 0.28],
    [5.4, 0.05, 0.18],
  ];
  [
    [0, 293.66, 0.9],
    [0.11, 440.0, 0.75],
    [0.24, 739.99, 0.6],
  ].forEach(([start, f, gain]) => {
    for (const [ratio, level, decay] of BELL) partial(s, start, f * ratio, gain * level, decay, 0.012);
    // A slightly detuned twin makes each tone shimmer slowly instead of standing still.
    partial(s, start, f * 1.003, gain * 0.35, 1.0, 0.02);
  });
  // A breath of air underneath, barely there.
  const rnd = noise(11);
  const air = bandpass(Float64Array.from(s, () => rnd()), () => 3200, 0.7);
  for (let i = 0; i < s.length; i++) {
    const t = i / RATE;
    s[i] += 0.03 * Math.min(1, t / 0.2) * Math.exp(-t / 0.5) * air[i];
  }
  writeWav('2-enthuellung.wav', finish(s, 0.35, 0.35));
}
