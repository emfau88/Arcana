import { localDateKey } from './clock.ts';

/**
 * The moon, computed on the device (PRODUCT_SYSTEMS §I, 0.9.0 Bulk 1). No network, no package.
 *
 * - Main phases after Meeus, Astronomical Algorithms (2nd ed.), ch. 49, with the periodic terms,
 *   the quarter correction W and the 14 planetary arguments of table 49.A. Meeus gives the error
 *   as a few seconds for 1900–2100; ΔT is fixed at 69 s (2026/2027).
 * - Illuminated fraction after ch. 48 (phase angle from the low-accuracy expression, < 1 %).
 * - Days are local calendar days of the device, built like every other date rule in the app
 *   (`localDateKey`, audit F-08). A main phase names the local day its exact moment falls on;
 *   the four in-between phases fill the days between (CONTENT_MASTERPLAN §6).
 */
export type MainPhase = 'new' | 'first-quarter' | 'full' | 'last-quarter';
export type MoonPhaseId = MainPhase | 'waxing-crescent' | 'waxing-gibbous' | 'waning-gibbous' | 'waning-crescent';

export interface MoonEvent {
  phase: MainPhase;
  at: Date;
}

/** The eight phases in their order through one cycle. */
export const MOON_PHASES: readonly MoonPhaseId[] = ['new', 'waxing-crescent', 'first-quarter', 'waxing-gibbous', 'full', 'waning-gibbous', 'last-quarter', 'waning-crescent'];
export const MAIN_PHASES: readonly MainPhase[] = ['new', 'first-quarter', 'full', 'last-quarter'];
export const isMoonPhaseId = (v: string): v is MoonPhaseId => (MOON_PHASES as readonly string[]).includes(v);

const RAD = Math.PI / 180;
const SYNODIC = 29.530588861;
const K0_JDE = 2451550.09766;
/** ΔT = TT − UT, about 69 s around 2026/2027. */
const DELTA_T_DAYS = 69 / 86400;
const DAY_MS = 86_400_000;
const sin = (deg: number) => Math.sin(deg * RAD);
const cos = (deg: number) => Math.cos(deg * RAD);

export const jdeToDate = (jde: number): Date => new Date(Math.round((jde - DELTA_T_DAYS - 2440587.5) * DAY_MS));
export const dateToJde = (d: Date): number => d.getTime() / DAY_MS + 2440587.5 + DELTA_T_DAYS;

/** Instant (JDE, dynamical time) of the main phase k: integer = new, +.25 first quarter, +.5 full, +.75 last quarter. */
export function phaseJde(k: number): number {
  const T = k / 1236.85;
  const T2 = T * T;
  const T3 = T2 * T;
  const T4 = T3 * T;
  let jde = K0_JDE + SYNODIC * k + 0.00015437 * T2 - 0.00000015 * T3 + 0.00000000073 * T4;
  const E = 1 - 0.002516 * T - 0.0000074 * T2;
  const M = 2.5534 + 29.1053567 * k - 0.0000014 * T2 - 0.00000011 * T3;
  const Mp = 201.5643 + 385.81693528 * k + 0.0107582 * T2 + 0.00001238 * T3 - 0.000000058 * T4;
  const F = 160.7108 + 390.67050284 * k - 0.0016118 * T2 - 0.00000227 * T3 + 0.000000011 * T4;
  const Om = 124.7746 - 1.56375588 * k + 0.0020672 * T2 + 0.00000215 * T3;
  const q = ((Math.round((k - Math.floor(k)) * 4) % 4) + 4) % 4;

  if (q === 0 || q === 2) {
    const nw = q === 0;
    jde +=
      (nw ? -0.4072 : -0.40614) * sin(Mp) +
      (nw ? 0.17241 : 0.17302) * E * sin(M) +
      (nw ? 0.01608 : 0.01614) * sin(2 * Mp) +
      (nw ? 0.01039 : 0.01043) * sin(2 * F) +
      (nw ? 0.00739 : 0.00734) * E * sin(Mp - M) +
      (nw ? -0.00514 : -0.00515) * E * sin(Mp + M) +
      (nw ? 0.00208 : 0.00209) * E * E * sin(2 * M) -
      0.00111 * sin(Mp - 2 * F) -
      0.00057 * sin(Mp + 2 * F) +
      0.00056 * E * sin(2 * Mp + M) -
      0.00042 * sin(3 * Mp) +
      0.00042 * E * sin(M + 2 * F) +
      0.00038 * E * sin(M - 2 * F) -
      0.00024 * E * sin(2 * Mp - M) -
      0.00017 * sin(Om) -
      0.00007 * sin(Mp + 2 * M) +
      0.00004 * sin(2 * Mp - 2 * F) +
      0.00004 * sin(3 * M) +
      0.00003 * sin(Mp + M - 2 * F) +
      0.00003 * sin(2 * Mp + 2 * F) -
      0.00003 * sin(Mp + M + 2 * F) +
      0.00003 * sin(Mp - M + 2 * F) -
      0.00002 * sin(Mp - M - 2 * F) -
      0.00002 * sin(3 * Mp + M) +
      0.00002 * sin(4 * Mp);
  } else {
    jde +=
      -0.62801 * sin(Mp) +
      0.17172 * E * sin(M) -
      0.01183 * E * sin(Mp + M) +
      0.00862 * sin(2 * Mp) +
      0.00804 * sin(2 * F) +
      0.00454 * E * sin(Mp - M) +
      0.00204 * E * E * sin(2 * M) -
      0.0018 * sin(Mp - 2 * F) -
      0.0007 * sin(Mp + 2 * F) -
      0.0004 * sin(3 * Mp) -
      0.00034 * E * sin(2 * Mp - M) +
      0.00032 * E * sin(M + 2 * F) +
      0.00032 * E * sin(M - 2 * F) -
      0.00028 * E * E * sin(Mp + 2 * M) +
      0.00027 * E * sin(2 * Mp + M) -
      0.00017 * sin(Om) -
      0.00005 * sin(Mp - M - 2 * F) +
      0.00004 * sin(2 * Mp + 2 * F) -
      0.00004 * sin(Mp + M + 2 * F) +
      0.00004 * sin(Mp - 2 * M) +
      0.00003 * sin(Mp + M - 2 * F) +
      0.00003 * sin(3 * M) +
      0.00002 * sin(2 * Mp - 2 * F) +
      0.00002 * sin(Mp - M + 2 * F) -
      0.00002 * sin(3 * Mp + M);
    const W = 0.00306 - 0.00038 * E * cos(M) + 0.00026 * cos(Mp) - 0.00002 * cos(Mp - M) + 0.00002 * cos(Mp + M) + 0.00002 * cos(2 * F);
    jde += q === 1 ? W : -W;
  }

  // Table 49.A: the planetary arguments A1–A14.
  jde +=
    0.000325 * sin(299.77 + 0.107408 * k - 0.009173 * T2) +
    0.000165 * sin(251.88 + 0.016321 * k) +
    0.000164 * sin(251.83 + 26.651886 * k) +
    0.000126 * sin(349.42 + 36.412478 * k) +
    0.00011 * sin(84.66 + 18.206239 * k) +
    0.000062 * sin(141.74 + 53.303771 * k) +
    0.00006 * sin(207.14 + 2.453732 * k) +
    0.000056 * sin(154.84 + 7.30686 * k) +
    0.000047 * sin(34.52 + 27.261239 * k) +
    0.000042 * sin(207.19 + 0.121824 * k) +
    0.00004 * sin(291.34 + 1.844379 * k) +
    0.000037 * sin(161.72 + 24.198154 * k) +
    0.000035 * sin(239.56 + 25.513099 * k) +
    0.000023 * sin(331.55 + 3.592518 * k);
  return jde;
}

/** All main phases with `from <= at < to`, in time order. */
export function moonEvents(from: Date, to: Date): MoonEvent[] {
  const lunation = (d: Date) => (dateToJde(d) - K0_JDE) / SYNODIC;
  const out: MoonEvent[] = [];
  for (let k = Math.floor(lunation(from)) - 1; k <= Math.ceil(lunation(to)) + 1; k++) {
    for (let q = 0; q < 4; q++) {
      const at = jdeToDate(phaseJde(k + q / 4));
      if (at >= from && at < to) out.push({ phase: MAIN_PHASES[q]!, at });
    }
  }
  return out.sort((a, b) => a.at.getTime() - b.at.getTime());
}

/** Lit share of the disc at `at`, 0…1 (Meeus 48.4 with the phase angle of 48.4's low-accuracy form). */
export function illuminatedFraction(at: Date): number {
  const T = (dateToJde(at) - 2451545) / 36525;
  const D = 297.8501921 + 445267.1114034 * T - 0.0018819 * T * T + (T * T * T) / 545868;
  const M = 357.5291092 + 35999.0502909 * T - 0.0001536 * T * T;
  const Mp = 134.9633964 + 477198.8675055 * T + 0.0087414 * T * T + (T * T * T) / 69699;
  const i = 180 - D - 6.289 * sin(Mp) + 2.1 * sin(M) - 1.274 * sin(2 * D - Mp) - 0.658 * sin(2 * D) - 0.214 * sin(2 * Mp) - 0.11 * sin(D);
  return (1 + cos(i)) / 2;
}

const AFTER: Record<MainPhase, MoonPhaseId> = {
  new: 'waxing-crescent',
  'first-quarter': 'waxing-gibbous',
  full: 'waning-gibbous',
  'last-quarter': 'waning-crescent',
};
const WAXING: ReadonlySet<MoonPhaseId> = new Set(['new', 'waxing-crescent', 'first-quarter', 'waxing-gibbous']);

export interface MoonDay {
  /** Local date key `YYYY-MM-DD`. */
  key: string;
  phase: MoonPhaseId;
  /** The main phase whose exact moment falls on this local day. */
  event: MoonEvent | null;
  /** From the new moon to the day before the full moon. */
  waxing: boolean;
  /** Lit share at local noon. */
  fraction: number;
}

function noonOf(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y!, m! - 1, d!, 12, 0, 0, 0);
}

/** Phase of each local day in `keys` from one list of events (a month costs one event search). */
function daysFrom(keys: readonly string[], events: readonly MoonEvent[]): MoonDay[] {
  const tagged = events.map((e) => ({ e, key: localDateKey(e.at) }));
  return keys.map((key) => {
    const on = tagged.find((t) => t.key === key)?.e ?? null;
    let phase: MoonPhaseId;
    if (on) phase = on.phase;
    else {
      let before: MoonEvent | null = null;
      for (const t of tagged) if (t.key < key) before = t.e;
      phase = before ? AFTER[before.phase] : 'waxing-crescent';
    }
    return { key, phase, event: on, waxing: WAXING.has(phase), fraction: illuminatedFraction(noonOf(key)) };
  });
}

/** The phase of one local calendar day. */
export function moonDay(key: string): MoonDay {
  const noon = noonOf(key);
  const events = moonEvents(new Date(noon.getTime() - 12 * DAY_MS), new Date(noon.getTime() + 2 * DAY_MS));
  return daysFrom([key], events)[0]!;
}

/** Every day of a month (`month` 1–12) with its phase and its lit share at local noon. */
export function moonMonth(year: number, month: number): (MoonDay & { day: number })[] {
  const length = new Date(year, month, 0).getDate();
  const keys = Array.from({ length }, (_, i) => localDateKey(new Date(year, month - 1, i + 1, 12)));
  const first = new Date(year, month - 1, 1);
  const events = moonEvents(new Date(first.getTime() - 12 * DAY_MS), new Date(first.getTime() + (length + 2) * DAY_MS));
  return daysFrom(keys, events).map((d, i) => ({ ...d, day: i + 1 }));
}

/** The cycle `at` belongs to: from its new moon up to the next new moon. */
export interface MoonCycle {
  /** Stable id for `refs.moonCycle`: the UTC date of the opening new moon (same on every device). */
  id: string;
  newMoon: MoonEvent;
  firstQuarter: MoonEvent;
  fullMoon: MoonEvent;
  lastQuarter: MoonEvent;
  nextNewMoon: MoonEvent;
}

export function cycleId(newMoon: Date): string {
  return newMoon.toISOString().slice(0, 10);
}

/** The cycle whose new moon is the last one at or before `at`. */
export function moonCycle(at: Date): MoonCycle {
  const events = moonEvents(new Date(at.getTime() - 31 * DAY_MS), new Date(at.getTime() + 31 * DAY_MS));
  let i = 0;
  events.forEach((e, j) => {
    if (e.phase === 'new' && e.at <= at) i = j;
  });
  const [nm, fq, fm, lq, nn] = events.slice(i, i + 5);
  return { id: cycleId(nm!.at), newMoon: nm!, firstQuarter: fq!, fullMoon: fm!, lastQuarter: lq!, nextNewMoon: nn! };
}

/** The moon at a moment, for the screens: the phase of the local day plus the sky right now. */
export interface MoonNow extends MoonDay {
  at: Date;
  /** Lit share at `at` (not at noon). */
  fractionNow: number;
  /** The lit side grows: the last main phase was the new moon or the first quarter. */
  waxingNow: boolean;
  nextNewMoon: MoonEvent;
  nextFullMoon: MoonEvent;
  cycle: MoonCycle;
}

/** `moonPhase(date)` of INFORMATION_ARCHITECTURE §5; the zone is the device's, as for every date rule. */
export function moonPhase(at: Date): MoonNow {
  const day = moonDay(localDateKey(at));
  const ahead = moonEvents(at, new Date(at.getTime() + 31 * DAY_MS));
  const next = ahead[0]!;
  return {
    ...day,
    at,
    fractionNow: illuminatedFraction(at),
    waxingNow: next.phase === 'first-quarter' || next.phase === 'full',
    nextNewMoon: ahead.find((e) => e.phase === 'new')!,
    nextFullMoon: ahead.find((e) => e.phase === 'full')!,
    cycle: moonCycle(at),
  };
}
