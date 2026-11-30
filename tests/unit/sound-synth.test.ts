import { describe, expect, it } from 'vitest';
import { renderSound, SOUND_IDS, SOUND_RATE } from '../../src/platform/sound-synth.ts';

/** Peak levels from the owner's listening test (30.11.2026): the laid card louder, the others 30 % down. */
const PEAK = { lay: 0.6, turn: 0.35, reveal: 0.35, milestone: 0.35 } as const;
const SECONDS = { lay: 0.3, turn: 0.55, reveal: 2.2, milestone: 1.5 } as const;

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
