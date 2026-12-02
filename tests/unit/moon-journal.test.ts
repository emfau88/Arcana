import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { parsePath } from '../../src/app/router.ts';
import { CONTENT } from '../../src/content/index.ts';
import { bookChapters } from '../../src/domain/book.ts';
import { availableFilters, journalItems, newJournalEntry } from '../../src/domain/journal.ts';
import { cycleNewMoon, moonCycles, moonJournalDay } from '../../src/domain/moon-journal.ts';
import { journeyDays } from '../../src/domain/progress.ts';
import type { JournalEntry } from '../../src/domain/types.ts';
import { createBackup, parseBackup, restoreCatalog, serializeBackup } from '../../src/platform/storage/backup.ts';
import type { Snapshot } from '../../src/platform/storage/repository.ts';

/* 0.9.0 Bulk 4: Neumond-Intention and Vollmond-Reflexion as journal entries (PRODUCT_SYSTEMS I4). */

const ORIGINAL_TZ = process.env.TZ;
beforeEach(() => {
  process.env.TZ = 'Europe/Berlin';
});
afterEach(() => {
  process.env.TZ = ORIGINAL_TZ;
});

let n = 0;
const entry = (kind: JournalEntry['kind'], dateKey: string, moonCycle: string | undefined, extra: Partial<JournalEntry> = {}): JournalEntry => ({
  id: `m${++n}`,
  kind,
  dateKey,
  text: `${kind} ${dateKey}`,
  refs: moonCycle ? { moonCycle } : {},
  createdAt: `${dateKey}T20:00:00.000Z`,
  updatedAt: `${dateKey}T20:00:00.000Z`,
  ...extra,
});

describe('moon windows (Berlin, December 2026: new moon 9 Dec 01:51, full moon 24 Dec 02:28)', () => {
  it('invites the intention from the new moon day to the day before the full moon', () => {
    for (const key of ['2026-12-09', '2026-12-17', '2026-12-23']) {
      const d = moonJournalDay(key, []);
      expect(d.window, key).toBe('intention');
      expect(d.cycle.id).toBe('2026-12-09');
      expect([d.newMoonKey, d.fullMoonKey, d.nextNewMoonKey]).toEqual(['2026-12-09', '2026-12-24', '2027-01-07']);
    }
  });

  it('invites the reflection from the full moon day to the day before the next new moon', () => {
    for (const key of ['2026-12-24', '2027-01-01', '2027-01-06']) {
      const d = moonJournalDay(key, []);
      expect(d.window, key).toBe('reflection');
      expect(d.cycle.id).toBe('2026-12-09');
    }
    expect(moonJournalDay('2027-01-07', []).cycle.id).toBe('2027-01-07');
    expect(moonJournalDay('2027-01-07', []).window).toBe('intention');
    expect(moonJournalDay('2026-12-08', []).window).toBe('reflection');
    expect(moonJournalDay('2026-12-08', []).cycle.id).toBe('2026-11-09');
  });

  it('keeps the same cycle id in every time zone, also where the new moon falls on the day before', () => {
    process.env.TZ = 'Pacific/Honolulu';
    const d = moonJournalDay('2026-12-08', []);
    expect(d.newMoonKey).toBe('2026-12-08');
    expect(d.cycle.id).toBe('2026-12-09');
    expect(d.window).toBe('intention');
  });

  it('finds the intention and reflection of the same cycle only, and treats deleted words as not written', () => {
    const intention = entry('moon-intention', '2026-12-10', '2026-12-09');
    const old = entry('moon-intention', '2026-11-10', '2026-11-09');
    const erased = entry('moon-reflection', '2026-12-24', '2026-12-09', { text: '', deletedAt: '2026-12-24T21:00:00.000Z' });
    const d = moonJournalDay('2026-12-25', [old, intention, erased]);
    expect(d.intention?.id).toBe(intention.id);
    expect(d.reflection).toBeNull();
  });
});

describe('moon entries in the journal, the journey and the book', () => {
  it('needs the cycle for a moon entry', () => {
    const now = new Date(2026, 11, 9, 12);
    expect(() => newJournalEntry('moon-intention', 'Ich lasse wachsen …', {}, now, 'x')).toThrow(/cycle/);
    const e = newJournalEntry('moon-intention', '  Ich lasse Ruhe wachsen.  ', { moonCycle: '2026-12-09' }, now, 'x');
    expect(e).toMatchObject({ kind: 'moon-intention', dateKey: '2026-12-09', text: 'Ich lasse Ruhe wachsen.', refs: { moonCycle: '2026-12-09' } });
  });

  it('counts a moon entry as a day of the journey and files it under the filter "moon"', () => {
    const facts = { dailies: [], readings: [], journal: [entry('moon-intention', '2026-12-09', '2026-12-09'), entry('moon-reflection', '2026-12-24', '2026-12-09')] };
    expect(journeyDays(facts)).toBe(2);
    const items = journalItems(facts);
    expect(items.map((i) => i.filter)).toEqual(['moon', 'moon']);
    expect(availableFilters(items)).toEqual(['moon']);
  });

  it('shows the chapter "Mond" from the first moon entry on and keeps it when its words are deleted', () => {
    expect(bookChapters([])).not.toContain('moon');
    expect(bookChapters([entry('free', '2026-12-01', undefined)])).not.toContain('moon');
    const erased = entry('moon-intention', '2026-12-10', '2026-12-09', { text: '', deletedAt: '2026-12-11T10:00:00.000Z' });
    const shown = bookChapters([erased]);
    expect(shown).toEqual(['cards', 'archetypes', 'symbols', 'journal', 'rituals', 'numbers', 'moon', 'journey']);
    expect(parsePath('#/grimoire/moon').route).toEqual({ name: 'bookChapter', chapter: 'moon' });
  });

  it('groups the cycles newest first, with intention and reflection side by side', () => {
    const cycles = moonCycles([
      entry('moon-intention', '2026-11-10', '2026-11-09'),
      entry('moon-intention', '2026-12-09', '2026-12-09'),
      entry('moon-reflection', '2026-12-24', '2026-12-09'),
      entry('moon-reflection', '2027-01-03', '2026-12-09', { text: '', deletedAt: '2027-01-03T10:00:00.000Z' }),
    ]);
    expect(cycles.map((c) => [c.id, c.intention?.dateKey ?? null, c.reflection?.dateKey ?? null])).toEqual([
      ['2026-12-09', '2026-12-09', '2026-12-24'],
      ['2026-11-09', '2026-11-10', null],
    ]);
    expect(Math.abs(cycleNewMoon('2026-12-09').getTime() - Date.parse('2026-12-09T00:51:00Z'))).toBeLessThan(2 * 60_000);
  });

  it('survives a backup and refuses a cycle id that is not a date', () => {
    const journal = [entry('moon-intention', '2026-12-09', '2026-12-09'), entry('moon-reflection', '2026-12-24', '2026-12-09')];
    const snap = { profile: null, settings: null, personal: null, dailies: [], readings: [], journal, events: [], favorites: [], seen: [], draft: null, entitlements: null } as unknown as Snapshot;
    const opts = { appVersion: '0.9.0', createdAt: '2026-12-25T10:00:00.000Z', includePersonal: false };
    const parse = (text: string) => parseBackup(text, { catalog: restoreCatalog(CONTENT), locale: 'de' });
    const parsed = parse(serializeBackup(createBackup(snap, opts)));
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.data.journal).toEqual(journal);
    const bad = createBackup({ ...snap, journal: [entry('moon-intention', '2026-12-09', 'neumond')] } as Snapshot, opts);
    const refused = parse(serializeBackup(bad));
    expect(refused.ok && refused.data.journal).toEqual([]);
  });
});
