/**
 * Neumond-Intention and Vollmond-Reflexion (0.9.0 Bulk 4, PRODUCT_SYSTEMS I4). Both are ordinary
 * journal entries (`moon-intention`, `moon-reflection`) with `refs.moonCycle` = the id of their
 * cycle (D-09: additive, nothing else is stored). Everything here is derived from the local day
 * and the stored entries:
 *
 * - From the local day of the new moon up to the day before the full moon, an intention can be set.
 * - From the local day of the full moon up to the day before the next new moon, the reflection
 *   looks back on the intention of the same cycle, or on the cycle alone when there was none.
 *
 * Skipping a moon costs nothing: no counter, no reminder of what was not written (L3).
 */
import { localDateKey } from './clock.ts';
import { moonCycle, type MoonCycle } from './moon.ts';
import type { JournalEntry, JournalKind } from './types.ts';

export type MoonWindow = 'intention' | 'reflection';
export const MOON_KINDS: readonly JournalKind[] = ['moon-intention', 'moon-reflection'];
export const isMoonKind = (kind: JournalKind): kind is 'moon-intention' | 'moon-reflection' => kind === 'moon-intention' || kind === 'moon-reflection';

/** The last moment of a local day: the cycle of a day is the one whose new moon fell on it or before. */
function endOfDay(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y!, m! - 1, d!, 23, 59, 59, 999);
}

export interface MoonJournalDay {
  cycle: MoonCycle;
  window: MoonWindow;
  /** Local days of the cycle's new moon, its full moon and the next new moon. */
  newMoonKey: string;
  fullMoonKey: string;
  nextNewMoonKey: string;
  /** The entries of this cycle; deleted ones count as not written here. */
  intention: JournalEntry | null;
  reflection: JournalEntry | null;
}

/** Newest written entry of one kind in one cycle. */
function latest(journal: readonly JournalEntry[], kind: JournalKind, cycleId: string): JournalEntry | null {
  let out: JournalEntry | null = null;
  for (const j of journal) {
    if (j.kind !== kind || j.refs.moonCycle !== cycleId || j.deletedAt !== undefined) continue;
    if (!out || j.createdAt > out.createdAt) out = j;
  }
  return out;
}

export function moonJournalDay(todayKey: string, journal: readonly JournalEntry[]): MoonJournalDay {
  const cycle = moonCycle(endOfDay(todayKey));
  const fullMoonKey = localDateKey(cycle.fullMoon.at);
  return {
    cycle,
    window: todayKey < fullMoonKey ? 'intention' : 'reflection',
    newMoonKey: localDateKey(cycle.newMoon.at),
    fullMoonKey,
    nextNewMoonKey: localDateKey(cycle.nextNewMoon.at),
    intention: latest(journal, 'moon-intention', cycle.id),
    reflection: latest(journal, 'moon-reflection', cycle.id),
  };
}

export interface MoonCycleEntries {
  /** `refs.moonCycle`: the UTC date of the cycle's new moon. */
  id: string;
  intention: JournalEntry | null;
  reflection: JournalEntry | null;
}

/** The cycles with written moon entries, newest first (the Grimoire chapter "Mond"). */
export function moonCycles(journal: readonly JournalEntry[]): MoonCycleEntries[] {
  const ids = new Set<string>();
  for (const j of journal) if (isMoonKind(j.kind) && j.deletedAt === undefined && j.refs.moonCycle) ids.add(j.refs.moonCycle);
  return [...ids]
    .sort((a, b) => (a < b ? 1 : a > b ? -1 : 0))
    .map((id) => ({ id, intention: latest(journal, 'moon-intention', id), reflection: latest(journal, 'moon-reflection', id) }));
}

/** The moment of a cycle's new moon from its id (the UTC date of that new moon). */
export function cycleNewMoon(id: string): Date {
  return moonCycle(new Date(`${id}T23:59:59.999Z`)).newMoon.at;
}
