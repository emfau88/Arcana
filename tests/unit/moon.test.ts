import { afterEach, describe, expect, it } from 'vitest';
import { cycleId, illuminatedFraction, jdeToDate, MAIN_PHASES, moonCycle, moonDay, moonEvents, moonMonth, moonPhase, MOON_PHASES, phaseJde, type MainPhase } from '../../src/domain/moon.ts';
import usno from '../fixtures/usno-moon-phases-2026-2027.json';

/*
 * 0.9.0 Bulk 1: the moon after Meeus, checked against Meeus' own examples and the published
 * phase table of the U.S. Naval Observatory for 2026 and 2027 (UT, to the minute). Local days in
 * UTC−10, UTC and UTC+14 as in audit F-08: Node reads `process.env.TZ` again when it changes.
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

const MIN = 60_000;
const table = (usno.phases as [string, MainPhase][]).map(([iso, phase]) => ({ at: new Date(iso), phase }));

describe('main phases (Meeus ch. 49)', () => {
  it('matches Meeus example 49.a: new moon of February 1977, JDE 2443192.65118', () => {
    expect(phaseJde(-283)).toBeCloseTo(2443192.65118, 5);
  });

  it('matches Meeus example 49.b: last quarter of January 2044, JDE 2467636.49186', () => {
    expect(phaseJde(544.75)).toBeCloseTo(2467636.49186, 5);
  });

  it('finds every phase of the USNO table 2026/2027 within 10 minutes, in the same order', () => {
    const found = moonEvents(new Date('2026-01-01T00:00:00Z'), new Date('2028-01-01T00:00:00Z'));
    expect(found.map((e) => e.phase)).toEqual(table.map((e) => e.phase));
    const worst = Math.max(...found.map((e, i) => Math.abs(e.at.getTime() - table[i]!.at.getTime())));
    expect(worst).toBeLessThanOrEqual(10 * MIN);
    // Meeus is good to seconds; the table is rounded to the minute.
    expect(worst).toBeLessThanOrEqual(2 * MIN);
  });

  it('keeps the four main phases in their order through the cycle', () => {
    const found = moonEvents(new Date('2026-01-01T00:00:00Z'), new Date('2027-01-01T00:00:00Z'));
    for (let i = 1; i < found.length; i++) {
      const prev = MAIN_PHASES.indexOf(found[i - 1]!.phase);
      expect(MAIN_PHASES.indexOf(found[i]!.phase)).toBe((prev + 1) % 4);
    }
  });

  it('converts JDE to UT with ΔT', () => {
    // 49.a: 1977 Feb 18, 3h37m42s TD; with ΔT 69 s this is 3h36m33s UT (5 decimals of JDE ≈ 1 s).
    expect(Math.abs(jdeToDate(2443192.65118).getTime() - Date.parse('1977-02-18T03:36:33Z'))).toBeLessThan(1000);
  });
});

describe('illuminated fraction (Meeus ch. 48)', () => {
  it('is full at the full moons and dark at the new moons', () => {
    for (const e of table) {
      const f = illuminatedFraction(e.at);
      if (e.phase === 'full') expect(f).toBeGreaterThan(0.99);
      if (e.phase === 'new') expect(f).toBeLessThan(0.01);
      if (e.phase === 'first-quarter' || e.phase === 'last-quarter') expect(Math.abs(f - 0.5)).toBeLessThan(0.03);
    }
  });
});

describe('the phase of a local day', () => {
  for (const { tz, offsetH } of ZONES) {
    it(`names the local day of every main phase 2026/2027 in ${tz}`, () => {
      inZone(tz, () => {
        for (const e of table) {
          const local = new Date(e.at.getTime() + offsetH * 3_600_000);
          const minutes = local.getUTCHours() * 60 + local.getUTCMinutes();
          if (minutes < 3 || minutes > 24 * 60 - 3) continue; // the table's rounding can cross midnight
          const key = local.toISOString().slice(0, 10);
          const day = moonDay(key);
          expect(day.phase, `${e.phase} ${key}`).toBe(e.phase);
          expect(day.event?.phase).toBe(e.phase);
        }
      });
    });
  }

  it('moves a phase near midnight to another day in another zone', () => {
    // New moon 2026-12-09 00:51 UT: 8 December in Honolulu, 9 December in UTC and Kiritimati.
    expect(inZone('Pacific/Honolulu', () => moonDay('2026-12-08').phase)).toBe('new');
    expect(inZone('Pacific/Honolulu', () => moonDay('2026-12-09').phase)).toBe('waxing-crescent');
    expect(inZone('UTC', () => moonDay('2026-12-09').phase)).toBe('new');
    expect(inZone('Pacific/Kiritimati', () => moonDay('2026-12-09').phase)).toBe('new');
    expect(inZone('Pacific/Kiritimati', () => moonDay('2026-12-08').phase)).toBe('waning-crescent');
  });

  it('fills the days between the main phases with the in-between phase', () => {
    inZone('Europe/Berlin', () => {
      expect(moonDay('2026-12-02').phase).toBe('waning-crescent');
      expect(moonDay('2026-12-14').phase).toBe('waxing-crescent');
      expect(moonDay('2026-12-20').phase).toBe('waxing-gibbous');
      expect(moonDay('2026-12-27').phase).toBe('waning-gibbous');
      expect(moonDay('2026-12-24').phase).toBe('full');
    });
  });
});

describe('the month calendar', () => {
  for (const { tz } of ZONES) {
    it(`walks through December 2026 and January 2027 without a gap in ${tz}`, () => {
      inZone(tz, () => {
        const days = [...moonMonth(2026, 12), ...moonMonth(2027, 1)];
        expect(days).toHaveLength(62);
        expect(days[0]!.key).toBe('2026-12-01');
        expect(days[31]!.key).toBe('2027-01-01');
        // Each day is the phase of the day before or the next one in the cycle.
        for (let i = 1; i < days.length; i++) {
          const a = MOON_PHASES.indexOf(days[i - 1]!.phase);
          const b = MOON_PHASES.indexOf(days[i]!.phase);
          expect([a, (a + 1) % 8], `${days[i]!.key}`).toContain(b);
        }
        // Every main phase falls on exactly one day.
        const mains = days.filter((d) => d.event);
        expect(new Set(mains.map((d) => d.event!.at.getTime())).size).toBe(mains.length);
      });
    });
  }

  it('matches the day-by-day rule for every day of 2026 and 2027', () => {
    inZone('Europe/Berlin', () => {
      for (const year of [2026, 2027]) {
        for (let month = 1; month <= 12; month++) {
          for (const d of moonMonth(year, month)) {
            const single = moonDay(d.key);
            expect(d.phase, d.key).toBe(single.phase);
          }
        }
      }
    });
  });

  it('knows February in a leap year and the last day of a year', () => {
    expect(moonMonth(2028, 2)).toHaveLength(29);
    expect(moonMonth(2027, 2)).toHaveLength(28);
    expect(moonMonth(2026, 12).at(-1)!.key).toBe('2026-12-31');
  });

  it('computes a month in under 5 ms', () => {
    for (let i = 0; i < 5; i++) moonMonth(2026, 12);
    const runs: number[] = [];
    for (let i = 0; i < 21; i++) {
      const t = performance.now();
      moonMonth(2027, (i % 12) + 1);
      runs.push(performance.now() - t);
    }
    runs.sort((a, b) => a - b);
    expect(runs[10]!).toBeLessThan(5);
  });
});

describe('moonPhase and the cycle', () => {
  it('gives the sky now and the next main phases', () => {
    inZone('Europe/Berlin', () => {
      const now = moonPhase(new Date('2026-12-02T11:00:00Z'));
      expect(now.phase).toBe('waning-crescent');
      expect(now.waxingNow).toBe(false);
      expect(Math.round(now.fractionNow * 100)).toBe(37);
      expect(now.nextNewMoon.at.toISOString().slice(0, 16)).toBe('2026-12-09T00:51');
      expect(now.nextFullMoon.at.toISOString().slice(0, 16)).toBe('2026-12-24T01:28');
      const waxing = moonPhase(new Date('2026-12-14T12:00:00Z'));
      expect(waxing.waxingNow).toBe(true);
      expect(waxing.nextFullMoon.at > waxing.at).toBe(true);
    });
  });

  it('names the next new moon from the moment, also on the new moon day itself', () => {
    const after = moonPhase(new Date('2026-12-09T06:00:00Z'));
    expect(after.nextNewMoon.at.toISOString().slice(0, 10)).toBe('2027-01-07');
  });

  it('gives every device the same cycle id, whatever its zone', () => {
    const at = new Date('2026-12-09T03:00:00Z');
    const ids = ZONES.map(({ tz }) => inZone(tz, () => moonCycle(at).id));
    expect(new Set(ids)).toEqual(new Set(['2026-12-09']));
    expect(cycleId(new Date('2027-01-07T20:24:00Z'))).toBe('2027-01-07');
  });

  it('orders the four main phases of a cycle', () => {
    const c = moonCycle(new Date('2026-12-20T12:00:00Z'));
    expect(c.id).toBe('2026-12-09');
    const order = [c.newMoon, c.firstQuarter, c.fullMoon, c.lastQuarter, c.nextNewMoon];
    expect(order.map((e) => e.phase)).toEqual(['new', 'first-quarter', 'full', 'last-quarter', 'new']);
    for (let i = 1; i < order.length; i++) expect(order[i]!.at > order[i - 1]!.at).toBe(true);
  });
});
