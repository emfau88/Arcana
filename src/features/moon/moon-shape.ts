/**
 * The shape of the moon the app draws, in a 100 × 100 box (MoonDisc on the screens and the picture
 * of the share card J6). Pure: no React, no DOM.
 */
import type { MoonPhaseId } from '../../domain/moon.ts';

/** The lit part, lit on the right (waxing, northern sky); null when dark, 'full' when full. */
export function litPath(fraction: number): string | 'full' | null {
  const f = Math.min(1, Math.max(0, fraction));
  if (f < 0.004) return null;
  if (f > 0.996) return 'full';
  const k = Math.abs(1 - 2 * f) * 50;
  return `M 50 0 A 50 50 0 0 1 50 100 A ${k.toFixed(2)} 50 0 0 ${f > 0.5 ? 1 : 0} 50 0 Z`;
}

/** A waning moon is the waxing shape mirrored. */
export const MIRROR = 'translate(100 0) scale(-1 1)';
/** South of the tropics the whole moon stands upside down (S-98). */
export const TURN = 'rotate(180 50 50)';

/** The large maria of the near side, roughly where they lie (cx, cy, rx, ry): Imbrium, Serenitatis,
    Tranquillitatis, Crisium, Fecunditatis, Procellarum, Nubium. */
export const MARIA: readonly (readonly [number, number, number, number])[] = [
  [38, 31, 12, 10],
  [57, 32, 7.5, 7],
  [63, 45, 9, 8],
  [80, 37, 4.5, 5.5],
  [74, 58, 5, 7],
  [22, 50, 10, 17],
  [41, 66, 7, 6],
];

/** The typical look of a phase for a picture that stands for the phase, not for one moment (J6). */
export const PHASE_LOOK: Readonly<Record<MoonPhaseId, { fraction: number; waxing: boolean }>> = {
  new: { fraction: 0, waxing: true },
  'waxing-crescent': { fraction: 0.25, waxing: true },
  'first-quarter': { fraction: 0.5, waxing: true },
  'waxing-gibbous': { fraction: 0.78, waxing: true },
  full: { fraction: 1, waxing: true },
  'waning-gibbous': { fraction: 0.78, waxing: false },
  'last-quarter': { fraction: 0.5, waxing: false },
  'waning-crescent': { fraction: 0.25, waxing: false },
};
