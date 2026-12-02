import { describe, expect, it } from 'vitest';
import { layGain } from '../../src/platform/feedback.ts';
import { renderSound, SOUND_IDS, SOUND_RATE } from '../../src/platform/sound-synth.ts';

/** Peak levels from the owner's listening test (30.11.2026): the laid card louder, the others 30 % down. */
const PEAK = { lay: 0.6, turn: 0.35, reveal: 0.35, milestone: 0.35 } as const;
/** The laid card is short since D-111, so cards laid 150 ms apart do not pile up. */
const SECONDS = { lay: 0.13, turn: 0.55, reveal: 2.2, milestone: 1.5 } as const;

describe('the laid card is paper and leaves room for the next one (D-111)', () => {
  const lay = renderSound('lay');
  it('is over before the next card lands 150 ms later', () => {
    let last = 0;
    lay.forEach((v, i) => {
      if (Math.abs(v) > 0.02) last = i;
    });
    expect(last / SOUND_RATE).toBeLessThan(0.11);
  });
  it('has no tone: no narrow peak stands out of its spectrum', () => {
    // Goertzel power in 50 Hz steps from 200 Hz to 8 kHz. A sine tap (the earlier 420 Hz) puts most
    // of the energy into one or two bins; noise spreads it.
    const power: number[] = [];
    for (let f = 200; f <= 8000; f += 50) {
      const w = (2 * Math.PI * f) / SOUND_RATE;
      let s1 = 0;
      let s2 = 0;
      for (const x of lay) {
        const s0 = x + 2 * Math.cos(w) * s1 - s2;
        s2 = s1;
        s1 = s0;
      }
      power.push(s1 * s1 + s2 * s2 - 2 * Math.cos(w) * s1 * s2);
    }
    const total = power.reduce((a, b) => a + b, 0);
    expect(Math.max(...power) / total).toBeLessThan(0.08);
  });
  it('lays later cards quieter, never louder', () => {
    const gains = Array.from({ length: 7 }, (_, i) => layGain(i));
    expect(gains[0]).toBe(1);
    gains.slice(1).forEach((g, i) => expect(g).toBeLessThanOrEqual(gains[i] ?? 1));
    expect(Math.min(...gains)).toBeGreaterThanOrEqual(0.5);
  });
});

describe('the four sounds are computed, short and never clip (0.8.1)', () => {
  for (const id of SOUND_IDS) {
    it(id, () => {
      const a = renderSound(id);
      expect(a.length).toBe(Math.round(SECONDS[id] * SOUND_RATE));
      let peak = 0;
      for (const v of a) {
        expect(Number.isFinite(v)).toBe(true);
        peak = Math.max(peak, Math.abs(v));
      }
      expect(peak).toBeCloseTo(PEAK[id], 2);
      // Ends in silence, so nothing clicks, and is the same on every run.
      expect(Math.abs(a[a.length - 1] ?? 1)).toBeLessThan(0.001);
      expect(Array.from(renderSound(id).subarray(0, 2000))).toEqual(Array.from(a.subarray(0, 2000)));
    });
  }
});
