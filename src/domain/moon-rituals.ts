import type { MoonPhaseId } from './moon.ts';

/**
 * The twelve moon rituals (PRODUCT_SYSTEMS I5, 0.9.0 Bulk 2): four each for rest, growth and
 * letting go, only with paper, pen, water, a window or the breath. Six are free; the six marked
 * `premium` belong to ARCANA Premium and are shown only with the right `edition.*` (Bulk 5).
 * Structure only; the texts live in the content module `moon`.
 */
export type RitualFamily = 'rest' | 'grow' | 'release';

export interface MoonRitual {
  id: string;
  family: RitualFamily;
  premium: boolean;
}

export const MOON_RITUALS: readonly MoonRitual[] = [
  { id: 'still-water', family: 'rest', premium: false },
  { id: 'dark-window', family: 'rest', premium: false },
  { id: 'evening-list', family: 'rest', premium: true },
  { id: 'long-exhale', family: 'rest', premium: true },
  { id: 'seed-sentence', family: 'grow', premium: false },
  { id: 'first-step', family: 'grow', premium: false },
  { id: 'morning-window', family: 'grow', premium: true },
  { id: 'letter-to-full', family: 'grow', premium: true },
  { id: 'release-note', family: 'release', premium: false },
  { id: 'thank-list', family: 'release', premium: false },
  { id: 'washing-hands', family: 'release', premium: true },
  { id: 'crossed-line', family: 'release', premium: true },
];

export const RITUAL_FAMILIES: readonly RitualFamily[] = ['rest', 'grow', 'release'];

/** Which rituals fit a phase: the dark moon rests, the waxing moon grows, the full and waning moon let go. */
export function ritualFamily(phase: MoonPhaseId): RitualFamily {
  switch (phase) {
    case 'new':
    case 'waning-crescent':
      return 'rest';
    case 'waxing-crescent':
    case 'first-quarter':
    case 'waxing-gibbous':
      return 'grow';
    default:
      return 'release';
  }
}

/** The rituals a person can see: all twelve with Premium, otherwise the six free ones. */
export function visibleRituals(premium: boolean): MoonRitual[] {
  return MOON_RITUALS.filter((r) => premium || !r.premium);
}

/**
 * The ritual of a day for its phase: one of the visible rituals of the family, the same all day,
 * changing from day to day (date key as a simple seed, no randomness).
 */
export function ritualOfDay(phase: MoonPhaseId, dayKey: string, premium: boolean): MoonRitual {
  const family = ritualFamily(phase);
  const pool = visibleRituals(premium).filter((r) => r.family === family);
  const seed = [...dayKey].reduce((n, ch) => n + ch.charCodeAt(0), 0);
  return pool[seed % pool.length]!;
}
