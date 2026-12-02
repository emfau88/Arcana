/**
 * The moon, computed on the device (PRODUCT_SYSTEMS I1, Bulk 1 of 0.9.0). Main phases after
 * Meeus, Astronomical Algorithms, ch. 49 (with the planetary corrections of table 49.A),
 * illuminated fraction after ch. 48 (low accuracy, < 1 %). No network, no package.
 *
 * Proposal state (muster/mond): the formulas are complete; the tests against Meeus example 49.a
 * and published tables (±10 min) and the three time zones come with Bulk 1.
 */
export type MainPhase = 'new' | 'first-quarter' | 'full' | 'last-quarter';
export type MoonPhaseId = MainPhase | 'waxing-crescent' | 'waxing-gibbous' | 'waning-gibbous' | 'waning-crescent';
export interface MoonEvent {
  phase: MainPhase;
  at: Date;
}

/** The eight phases in their order through one cycle. */
export const PHASES: readonly MoonPhaseId[] = ['new', 'waxing-crescent', 'first-quarter', 'waxing-gibbous', 'full', 'waning-gibbous', 'last-quarter', 'waning-crescent'];

const RAD = Math.PI / 180;
/** ΔT = TT − UT, about 69 s around 2026/2027. */
const DELTA_T_DAYS = 69 / 86400;
const sin = (deg: number) => Math.sin(deg * RAD);
const cos = (deg: number) => Math.cos(deg * RAD);

const jdeToDate = (jde: number) => new Date((jde - DELTA_T_DAYS - 2440587.5) * 86400000);
const dateToJde = (d: Date) => d.getTime() / 86400000 + 2440587.5 + DELTA_T_DAYS;

/** Instant (JDE) of the main phase k + 0 / .25 / .5 / .75 (Meeus 49.1 and the periodic terms). */
export function phaseJde(k: number): number {
  const T = k / 1236.85;
  const T2 = T * T;
  const T3 = T2 * T;
  const T4 = T3 * T;
  let jde = 2451550.09766 + 29.530588861 * k + 0.00015437 * T2 - 0.00000015 * T3 + 0.00000000073 * T4;
  const E = 1 - 0.002516 * T - 0.0000074 * T2;
  const M = 2.5534 + 29.1053567 * k - 0.0000014 * T2 - 0.00000011 * T3;
  const Mp = 201.5643 + 385.81693528 * k + 0.0107582 * T2 + 0.00001238 * T3 - 0.000000058 * T4;
  const F = 160.7108 + 390.67050284 * k - 0.0016118 * T2 - 0.00000227 * T3 + 0.000000011 * T4;
  const Om = 124.7746 - 1.56375588 * k + 0.0020672 * T2 + 0.00000215 * T3;
  const q = Math.round((k - Math.floor(k)) * 4) % 4;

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

  const A: readonly (readonly [number, number])[] = [
    [299.77 + 0.107408 * k - 0.009173 * T2, 0.000325],
    [251.88 + 0.016321 * k, 0.000165],
    [251.83 + 26.651886 * k, 0.000164],
    [349.42 + 36.412478 * k, 0.000126],
    [84.66 + 18.206239 * k, 0.00011],
    [141.74 + 53.303771 * k, 0.000062],
    [207.14 + 2.453732 * k, 0.00006],
    [154.84 + 7.30686 * k, 0.000056],
    [34.52 + 27.261239 * k, 0.000047],
    [207.19 + 0.121824 * k, 0.000042],
    [291.34 + 1.844379 * k, 0.00004],
    [161.72 + 24.198154 * k, 0.000037],
    [239.56 + 25.513099 * k, 0.000035],
    [331.55 + 3.592518 * k, 0.000023],
  ];
  for (const [arg, c] of A) jde += c * sin(arg);
  return jde;
}

const MAIN: readonly MainPhase[] = ['new', 'first-quarter', 'full', 'last-quarter'];

/** All main phases with `from <= at < to`, in order. */
export function moonEvents(from: Date, to: Date): MoonEvent[] {
  const lunation = (d: Date) => ((dateToJde(d) - 2451550.09766) / 29.530588861);
  const k0 = Math.floor(lunation(from)) - 1;
  const k1 = Math.ceil(lunation(to)) + 1;
  const out: MoonEvent[] = [];
  for (let k = k0; k <= k1; k++) {
    for (let q = 0; q < 4; q++) {
      const at = jdeToDate(phaseJde(k + q / 4));
      if (at >= from && at < to) out.push({ phase: MAIN[q]!, at });
    }
  }
  return out.sort((a, b) => a.at.getTime() - b.at.getTime());
}

/** Illuminated fraction of the disc at `at` (0…1), Meeus 48.4 with the phase angle of 48 (low accuracy). */
export function illuminatedFraction(at: Date): number {
  const T = (dateToJde(at) - 2451545) / 36525;
  const D = 297.8501921 + 445267.1114034 * T - 0.0018819 * T * T + (T * T * T) / 545868;
  const M = 357.5291092 + 35999.0502909 * T - 0.0001536 * T * T;
  const Mp = 134.9633964 + 477198.8675055 * T + 0.0087414 * T * T + (T * T * T) / 69699;
  const i = 180 - D - 6.289 * sin(Mp) + 2.1 * sin(M) - 1.274 * sin(2 * D - Mp) - 0.658 * sin(2 * D) - 0.214 * sin(2 * Mp) - 0.11 * sin(D);
  return (1 + cos(i)) / 2;
}

/** `YYYY-MM-DD` of `d` in the time zone `tz` (default: the device's). */
export function dayKey(d: Date, tz?: string): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}

const AFTER: Record<MainPhase, MoonPhaseId> = {
  new: 'waxing-crescent',
  'first-quarter': 'waxing-gibbous',
  full: 'waning-gibbous',
  'last-quarter': 'waning-crescent',
};

export interface MoonDay {
  key: string;
  phase: MoonPhaseId;
  /** The main phase that falls on this local day, with its exact time. */
  event: MoonEvent | null;
  waxing: boolean;
}

/**
 * The phase of a local calendar day (CONTENT_MASTERPLAN §6): a main phase names the local day
 * its exact moment falls on; the four in-between phases fill the days between.
 */
export function moonDay(key: string, tz?: string): MoonDay {
  const mid = new Date(`${key}T12:00:00Z`);
  const events = moonEvents(new Date(mid.getTime() - 20 * 86400000), new Date(mid.getTime() + 20 * 86400000));
  const on = events.find((e) => dayKey(e.at, tz) === key) ?? null;
  if (on) return { key, phase: on.phase, event: on, waxing: on.phase === 'new' || on.phase === 'first-quarter' };
  const before = [...events].reverse().find((e) => dayKey(e.at, tz) < key);
  const phase = before ? AFTER[before.phase] : 'waxing-crescent';
  return { key, phase, event: null, waxing: phase === 'waxing-crescent' || phase === 'waxing-gibbous' };
}

/** Every day of a month (`month` 1–12) with its phase and its lit share at local noon. */
export function moonMonth(year: number, month: number, tz?: string): (MoonDay & { day: number; fraction: number })[] {
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return Array.from({ length: days }, (_, i) => {
    const key = `${year}-${String(month).padStart(2, '0')}-${String(i + 1).padStart(2, '0')}`;
    const noon = new Date(year, month - 1, i + 1, 12);
    return { ...moonDay(key, tz), day: i + 1, fraction: illuminatedFraction(noon) };
  });
}

/** The next new and full moon after `at`. */
export function nextMain(at: Date): { newMoon: MoonEvent; fullMoon: MoonEvent } {
  const events = moonEvents(at, new Date(at.getTime() + 32 * 86400000));
  return { newMoon: events.find((e) => e.phase === 'new')!, fullMoon: events.find((e) => e.phase === 'full')! };
}
