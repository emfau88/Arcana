// @vitest-environment jsdom
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { act, renderHook, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { AppProvider, useApp } from '../../src/app/store.tsx';
import { CONTENT } from '../../src/content/index.ts';
import { dateFromKey, isValidDateKey, localDateKey, msUntilNextLocalDay } from '../../src/domain/clock.ts';
import { createDailyRecord } from '../../src/domain/oracle.ts';
import { journeyDayKeys, journeyDays, journeyDayToday, readingDateKey } from '../../src/domain/progress.ts';
import { seededRng } from '../../src/domain/random.ts';
import type { DailyRecord, Reading } from '../../src/domain/types.ts';
import { IndexedDbRepository } from '../../src/platform/storage/indexeddb.ts';

/*
 * Audit F-08: the date rules in more than one time zone. Node reads `process.env.TZ` again when it
 * changes, so one test file can walk through several zones (vitest runs each file in its own
 * process). Zones: UTC−10 (Honolulu, no DST), UTC, UTC+14 (Kiritimati, no DST) and Europe/Berlin
 * for the two DST days of 2026. Before the reminder (V07.2) works with clock times.
 */

const ORIGINAL_TZ = process.env.TZ;
afterEach(() => {
  if (ORIGINAL_TZ === undefined) delete process.env.TZ;
  else process.env.TZ = ORIGINAL_TZ;
});

function inZone<T>(tz: string, fn: () => T): T {
  process.env.TZ = tz;
  return fn();
}

const ZONES = [
  { tz: 'Pacific/Honolulu', offsetH: -10 },
  { tz: 'UTC', offsetH: 0 },
  { tz: 'Pacific/Kiritimati', offsetH: 14 },
] as const;

const HOUR = 3_600_000;

describe('date keys in three zones (audit F-08)', () => {
  it('the zone is really switched for each case', () => {
    for (const { tz, offsetH } of ZONES) {
      inZone(tz, () => expect(-new Date(2026, 10, 29, 12).getTimezoneOffset() / 60 + 0).toBe(offsetH));
    }
  });

  it('one moment is the local day of each zone, never the UTC day', () => {
    // 10:30 UTC is 00:30 in Honolulu (same date), 10:30 in UTC and 00:30 of the next day in Kiritimati.
    const moment = new Date(Date.UTC(2026, 10, 29, 10, 30));
    const keys = ZONES.map(({ tz }) => inZone(tz, () => localDateKey(moment)));
    expect(keys).toEqual(['2026-11-29', '2026-11-29', '2026-11-30']);
    // 09:30 UTC is still the evening before in Honolulu.
    expect(inZone('Pacific/Honolulu', () => localDateKey(new Date(Date.UTC(2026, 10, 29, 9, 30))))).toBe('2026-11-28');
  });

  it('local midnight, noon and the time to the next day hold in every zone', () => {
    for (const { tz } of ZONES) {
      inZone(tz, () => {
        expect(localDateKey(new Date(2026, 10, 29, 23, 59, 59))).toBe('2026-11-29');
        expect(localDateKey(new Date(2026, 10, 30, 0, 0, 0))).toBe('2026-11-30');
        expect(localDateKey(new Date(2026, 11, 31, 23, 30))).toBe('2026-12-31');
        expect(localDateKey(new Date(2027, 0, 1, 0, 30))).toBe('2027-01-01');
        const noon = dateFromKey('2026-11-29');
        expect(noon.getHours()).toBe(12);
        expect(localDateKey(noon)).toBe('2026-11-29');
        expect(msUntilNextLocalDay(new Date(2026, 10, 29, 23, 59))).toBe(60_000);
        expect(msUntilNextLocalDay(new Date(2026, 10, 29, 0, 0))).toBe(24 * HOUR);
        expect(isValidDateKey('2028-02-29')).toBe(true);
        expect(isValidDateKey('2026-02-29')).toBe(false);
      });
    }
  });

  it('a daily card drawn late in the evening keeps the local day of its zone', () => {
    for (const { tz } of ZONES) {
      inZone(tz, () => {
        const at = new Date(2026, 10, 29, 23, 45);
        const record = createDailyRecord({ pack: CONTENT, clock: { now: () => at }, rng: seededRng(7), themeId: 'self', archetypeId: null, locale: 'de', previousCardId: null });
        expect(record.dateKey).toBe('2026-11-29');
        expect(record.revealedAt).toBe(at.toISOString());
      });
    }
  });
});

describe('the two DST days of 2026 in Europe/Berlin (audit F-08)', () => {
  it('29 March has 23 hours, 25 October has 25; every hour stays on its day', () => {
    inZone('Europe/Berlin', () => {
      expect(msUntilNextLocalDay(new Date(2026, 2, 29, 0, 0))).toBe(23 * HOUR);
      expect(msUntilNextLocalDay(new Date(2026, 9, 25, 0, 0))).toBe(25 * HOUR);
      // The evening before each switch: the next midnight is a normal one.
      expect(msUntilNextLocalDay(new Date(2026, 2, 28, 23, 0))).toBe(HOUR);
      for (let h = 0; h < 24; h++) {
        expect(localDateKey(new Date(2026, 2, 29, h, 30))).toBe('2026-03-29');
        expect(localDateKey(new Date(2026, 9, 25, h, 30))).toBe('2026-10-25');
      }
      // The repeated hour 02:00–03:00 on 25 October, both times: by UTC instant.
      expect(localDateKey(new Date(Date.UTC(2026, 9, 25, 0, 30)))).toBe('2026-10-25'); // 02:30 CEST
      expect(localDateKey(new Date(Date.UTC(2026, 9, 25, 1, 30)))).toBe('2026-10-25'); // 02:30 CET
      expect(dateFromKey('2026-03-29').getHours()).toBe(12);
      expect(dateFromKey('2026-10-25').getHours()).toBe(12);
    });
  });

  it('a journey across both switch days counts each calendar day once', () => {
    inZone('Europe/Berlin', () => {
      const days = ['2026-03-28', '2026-03-29', '2026-03-30', '2026-10-24', '2026-10-25', '2026-10-26'];
      const dailies = days.map((dateKey) => ({ dateKey }) as DailyRecord);
      expect(journeyDays({ dailies, readings: [] })).toBe(6);
      expect(journeyDayToday({ dailies, readings: [] }, '2026-10-26')).toBe(6);
      expect(journeyDayToday({ dailies, readings: [] }, '2026-10-27')).toBe(7);
    });
  });
});

describe('a change of zone while the app runs (audit F-08)', () => {
  it('stored days never move; "today" follows the zone of the device on the next resume', async () => {
    process.env.TZ = 'Europe/Berlin';
    // 29 Nov 2026, 20:00 in Berlin (19:00 UTC).
    let t = new Date(Date.UTC(2026, 10, 29, 19, 0));
    const repo = new IndexedDbRepository({ factory: new IDBFactory(), name: 'zones' });
    await repo.open();
    await repo.putProfile({ answers: {}, themeId: 'self', archetypeId: 'seeker', profileVersion: 1, updatedAt: '2026-11-26T10:00:00.000Z' });
    repo.close();
    const wrapper = ({ children }: { children: ReactNode }) => (
      <AppProvider repo={repo} clock={{ now: () => new Date(t) }}>
        {children}
      </AppProvider>
    );
    const { result } = renderHook(() => useApp(), { wrapper });
    await waitFor(() => expect(result.current.state.status).toBe('ready'));
    expect(result.current.state.todayKey).toBe('2026-11-29');
    let first: DailyRecord | null = null;
    await act(async () => {
      first = await result.current.actions.revealToday();
    });
    expect(first!.dateKey).toBe('2026-11-29');

    // Six hours later, landed in Honolulu: 01:00 UTC on 30 Nov is still 15:00 on 29 Nov there.
    t = new Date(Date.UTC(2026, 10, 30, 1, 0));
    process.env.TZ = 'Pacific/Honolulu';
    act(() => void document.dispatchEvent(new Event('visibilitychange')));
    expect(result.current.state.todayKey).toBe('2026-11-29');
    let again: DailyRecord | null = null;
    await act(async () => {
      again = await result.current.actions.revealToday();
    });
    // The same day: the card of the morning stays, no second one.
    expect(again).toBe(first);
    expect(result.current.state.dailies).toHaveLength(1);

    // Then on to Kiritimati: the same moment is already 30 Nov there, a new day begins.
    process.env.TZ = 'Pacific/Kiritimati';
    act(() => void document.dispatchEvent(new Event('visibilitychange')));
    expect(result.current.state.todayKey).toBe('2026-11-30');
    await act(async () => void (await result.current.actions.revealToday()));
    expect(result.current.state.dailies.map((d) => d.dateKey).sort()).toEqual(['2026-11-29', '2026-11-30']);
    expect(journeyDays({ dailies: result.current.state.dailies, readings: [] })).toBe(2);
  });
});

describe('old readings without a stored day (audit F-08)', () => {
  const at = '2026-11-29T10:30:00.000Z';
  const old = { id: 'r-old', createdAt: at } as Reading;
  const kept = { id: 'r-new', createdAt: at, dateKey: '2026-11-29' } as Reading;

  it('readings since 0.3 keep their stored day in every zone', () => {
    for (const { tz } of ZONES) inZone(tz, () => expect(readingDateKey(kept)).toBe('2026-11-29'));
  });

  it('readings from 0.2 are read in the zone of the device (accepted, see DECISIONS)', () => {
    const keys = ZONES.map(({ tz }) => inZone(tz, () => readingDateKey(old)));
    expect(keys).toEqual(['2026-11-29', '2026-11-29', '2026-11-30']);
    // So such a reading can fall on the same day as a daily card in one zone and on its own day
    // in another. Only readings saved with 0.2.x are affected; stored days never change.
    const facts = { dailies: [{ dateKey: '2026-11-30' } as DailyRecord], readings: [old] };
    expect(inZone('Pacific/Honolulu', () => journeyDayKeys(facts))).toEqual(['2026-11-29', '2026-11-30']);
    expect(inZone('Pacific/Kiritimati', () => journeyDayKeys(facts))).toEqual(['2026-11-30']);
    expect(readingDateKey({ id: 'r-bad', createdAt: 'nicht-datum' } as Reading)).toBeNull();
  });
});
