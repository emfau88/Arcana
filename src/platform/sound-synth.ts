/**
 * The four sounds of the app (0.8.1, D-96), computed instead of recorded: nothing is licensed and no
 * audio file ships. Pure and deterministic; the app renders each sound once on first use
 * (`sound.ts`), and `scripts/sound-samples.mjs` writes the same samples as WAV files for the ear.
 * Levels follow the owner's listening test of 30.11.2026.
 */
export const SOUND_RATE = 44100;

/** lay: a card is laid · turn: a card turns · reveal: the archetype · milestone: milestone and purchase. */
export type SoundId = 'lay' | 'turn' | 'reveal' | 'milestone';
export const SOUND_IDS: readonly SoundId[] = ['lay', 'turn', 'reveal', 'milestone'];

const buffer = (seconds: number) => new Float32Array(Math.round(seconds * SOUND_RATE));

/** Deterministic noise, so a sound is the same on every device and every run. */
function noise(seed: number): () => number {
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
function bandpass(length: number, seed: number, freqAt: (t: number) => number, q: number): Float32Array {
  const rnd = noise(seed);
  const out = new Float32Array(length);
  let x1 = 0;
  let x2 = 0;
  let y1 = 0;
  let y2 = 0;
  for (let i = 0; i < length; i++) {
    const x = rnd();
    const w = (2 * Math.PI * freqAt(i / SOUND_RATE)) / SOUND_RATE;
    const alpha = Math.sin(w) / (2 * q);
    const y = (alpha * x - alpha * x2 + 2 * Math.cos(w) * y1 - (1 - alpha) * y2) / (1 + alpha);
    x2 = x1;
    x1 = x;
    y2 = y1;
    y1 = y;
    out[i] = y;
  }
  return out;
}

/** A decaying sine partial with a soft attack, added into `target` from `start` seconds on. */
function partial(target: Float32Array, start: number, freq: number, gain: number, decay: number, attack = 0.006): void {
  const from = Math.round(start * SOUND_RATE);
  for (let i = from; i < target.length; i++) {
    const t = (i - from) / SOUND_RATE;
    target[i] = (target[i] ?? 0) + gain * Math.min(1, t / attack) * Math.exp(-t / decay) * Math.sin(2 * Math.PI * freq * t);
  }
}

/** Scales to `peak` and fades the tail out, so no sound ends with a click. */
function finish(samples: Float32Array, peak: number, fadeOut: number): Float32Array {
  let max = 0;
  for (const v of samples) max = Math.max(max, Math.abs(v));
  const fade = Math.round(fadeOut * SOUND_RATE);
  for (let i = 0; i < samples.length; i++) {
    samples[i] = ((samples[i] ?? 0) / (max || 1)) * peak * Math.min(1, (samples.length - 1 - i) / fade);
  }
  return samples;
}

/** The partials of a small bell: [ratio to the fundamental, level, decay in seconds]. */
type Bell = ReadonlyArray<readonly [number, number, number]>;

function bells(s: Float32Array, notes: ReadonlyArray<readonly [number, number, number]>, bell: Bell, attack: number, twinDecay: number, twinGain: number): void {
  for (const [start, f, gain] of notes) {
    for (const [ratio, level, decay] of bell) partial(s, start, f * ratio, gain * level, decay, attack);
    // A slightly detuned twin makes each tone shimmer slowly instead of standing still.
    partial(s, start, f * 1.003, gain * twinGain, twinDecay, attack * 1.8);
  }
}

const RENDER: Record<SoundId, () => Float32Array> = {
  // A short brush of paper and a landing. Phone speakers play almost nothing below 300 Hz, so the
  // tap sits in the mids.
  lay: () => {
    const s = buffer(0.3);
    const brush = bandpass(s.length, 3, (t) => 3400 - 1400 * Math.min(1, t / 0.07), 0.9);
    for (let i = 0; i < s.length; i++) {
      const t = i / SOUND_RATE;
      s[i] = 0.7 * Math.min(1, t / 0.004) * Math.exp(-t / 0.045) * (brush[i] ?? 0);
    }
    partial(s, 0.02, 420, 0.6, 0.04, 0.002);
    partial(s, 0.02, 840, 0.35, 0.03, 0.002);
    partial(s, 0.02, 1500, 0.12, 0.02, 0.002);
    return finish(s, 0.6, 0.04);
  },
  // A breath of paper, a soft landing, a thin glint on top.
  turn: () => {
    const s = buffer(0.55);
    const swish = bandpass(s.length, 7, (t) => 1800 + 5200 * Math.min(1, t / 0.16), 1.4);
    for (let i = 0; i < s.length; i++) {
      const t = i / SOUND_RATE;
      const env = t < 0.07 ? Math.sin((Math.PI / 2) * (t / 0.07)) ** 2 : Math.exp(-(t - 0.07) / 0.05);
      s[i] = 0.55 * env * (swish[i] ?? 0);
    }
    partial(s, 0.15, 170, 0.5, 0.035, 0.002);
    partial(s, 0.15, 340, 0.18, 0.02, 0.002);
    partial(s, 0.17, 1975.5, 0.07, 0.16, 0.01);
    partial(s, 0.19, 2960, 0.045, 0.13, 0.01);
    return finish(s, 0.35, 0.05);
  },
  // Three warm bell tones (D major, low to high) over a breath of air.
  reveal: () => {
    const s = buffer(2.2);
    bells(
      s,
      [
        [0, 293.66, 0.9],
        [0.11, 440.0, 0.75],
        [0.24, 739.99, 0.6],
      ],
      [
        [1, 1, 1.1],
        [2, 0.42, 0.7],
        [2.76, 0.22, 0.45],
        [4.07, 0.1, 0.28],
        [5.4, 0.05, 0.18],
      ],
      0.012,
      1.0,
      0.35,
    );
    const air = bandpass(s.length, 11, () => 3200, 0.7);
    for (let i = 0; i < s.length; i++) {
      const t = i / SOUND_RATE;
      s[i] = (s[i] ?? 0) + 0.03 * Math.min(1, t / 0.2) * Math.exp(-t / 0.5) * (air[i] ?? 0);
    }
    return finish(s, 0.35, 0.35);
  },
  // The same bell, higher, quicker and shorter.
  milestone: () => {
    const s = buffer(1.5);
    bells(
      s,
      [
        [0, 587.33, 0.8],
        [0.07, 739.99, 0.7],
        [0.14, 880.0, 0.65],
        [0.23, 1174.66, 0.5],
      ],
      [
        [1, 1, 0.7],
        [2, 0.38, 0.42],
        [2.76, 0.18, 0.28],
        [4.07, 0.07, 0.16],
      ],
      0.008,
      0.6,
      0.3,
    );
    return finish(s, 0.35, 0.3);
  },
};

/** Mono samples of a sound at `SOUND_RATE`, values within −1 … 1. */
export function renderSound(id: SoundId): Float32Array {
  return RENDER[id]();
}
