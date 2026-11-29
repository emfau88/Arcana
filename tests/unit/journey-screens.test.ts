import { describe, expect, it } from 'vitest';
import { CONTENT } from '../../src/content/index.ts';
import type { Clock } from '../../src/domain/clock.ts';
import { createDailyRecord } from '../../src/domain/oracle.ts';
import { seededRng } from '../../src/domain/random.ts';
import { RING_RADII, STARMAP_VIEW, starMapModel, starPosition, wayPath } from '../../src/domain/starmap.ts';
import type { DailyRecord, Profile } from '../../src/domain/types.ts';
import { availableChapters, availableReviews, builtRewards, milestoneListEntry, milestoneMoment, milestoneTextShown, unseenKeys } from '../../src/domain/unlocks.ts';
import { milestoneAt } from '../../src/domain/progress.ts';

const clock: Clock = { now: () => new Date(2026, 10, 1, 9) };
const base = createDailyRecord({ pack: CONTENT, clock, rng: seededRng(1), themeId: 'self', archetypeId: null, locale: 'de', previousCardId: null });

function key(n: number): string {
  const d = new Date(2026, 0, 1);
  d.setDate(d.getDate() + n - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
const days = (n: number): { dailies: DailyRecord[]; readings: [] } => ({
  dailies: Array.from({ length: n }, (_, i) => ({ ...base, dateKey: key(i + 1), revealedAt: `${key(i + 1)}T08:00:00.000Z` })),
  readings: [],
});
const profile = (p: Partial<Profile>): Profile => ({ answers: {}, themeId: 'self', archetypeId: 'seeker', profileVersion: 1, updatedAt: '2026-11-01T00:00:00.000Z', ...p });

describe('star map (V04.5)', () => {
  it('always draws the 21 stations of the current round, whatever the journey day', () => {
    for (const d of [0, 1, 7, 21, 22, 400, 4000]) {
      const m = starMapModel(d);
      expect(m.nodes).toHaveLength(21);
      expect(m.nodes.filter((n) => n.state === 'current')).toHaveLength(1);
    }
  });

  it('marks reached, current and ahead stations and counts finished rounds', () => {
    const m = starMapModel(9);
    expect(m.round).toBe(1);
    expect(m.reached).toBe(9);
    expect(m.nodes.slice(0, 8).every((n) => n.state === 'reached')).toBe(true);
    expect(m.nodes[8]!.state).toBe('current');
    expect(m.nodes.slice(9).every((n) => n.state === 'ahead')).toBe(true);
    expect(starMapModel(20).completedRounds).toBe(0);
    expect(starMapModel(21).completedRounds).toBe(1);
    expect(starMapModel(22)).toMatchObject({ round: 2, reached: 1, completedRounds: 1 });
    expect(starMapModel(400).completedRounds).toBe(19);
  });

  it('sets the three paths on three rings and leads the way inwards (D-64, variant A)', () => {
    const c = STARMAP_VIEW.width / 2;
    const dist = (s: number) => Math.hypot(starPosition(s).x - c, starPosition(s).y - c);
    for (let s = 1; s <= 21; s++) {
      const p = starPosition(s);
      expect(p.path).toBe(Math.floor((s - 1) / 7));
      expect(dist(s)).toBeCloseTo(RING_RADII[p.path], 0);
      expect(p.x).toBeGreaterThan(10);
      expect(p.x).toBeLessThan(STARMAP_VIEW.width - 10);
      expect(p.y).toBeGreaterThan(10);
      expect(p.y).toBeLessThan(STARMAP_VIEW.height - 10);
    }
    // Station 1 at the top; each path starts half a step after the last star of the one before.
    expect(starPosition(1)).toMatchObject({ x: c, y: c - RING_RADII[0] });
    const angle = (s: number) => (Math.atan2(starPosition(s).y - c, starPosition(s).x - c) * 180) / Math.PI;
    const half = 360 / 14;
    expect(((angle(8) - angle(7) + 360) % 360)).toBeCloseTo(half, 0);
    expect(((angle(15) - angle(14) + 360) % 360)).toBeCloseTo(half, 0);
    // No two stars closer than a tap target apart (radius 18 in the drawing).
    for (let a = 1; a <= 21; a++)
      for (let b = a + 1; b <= 21; b++)
        expect(Math.hypot(starPosition(a).x - starPosition(b).x, starPosition(a).y - starPosition(b).y)).toBeGreaterThan(36);
  });

  it('draws the way as arcs along a ring and straight steps between rings', () => {
    expect(wayPath(1)).toMatch(/^M[\d.]+ [\d.]+$/);
    const full = wayPath(21);
    expect(full.match(/A/g)).toHaveLength(18);
    expect(full.match(/L/g)).toHaveLength(2);
    expect(wayPath(9).match(/L/g)).toHaveLength(1);
    expect(wayPath(99)).toBe(full);
  });
});

describe('what the journey has opened (V04.4/V04.5)', () => {
  it('opens a review once all its journey days exist, newest first', () => {
    expect(availableReviews(days(6))).toEqual([]);
    expect(availableReviews(days(7)).map((r) => r.key)).toEqual(['review:week:1']);
    const at30 = availableReviews(days(30)).map((r) => r.key);
    expect(at30[0]).toBe('review:month:1');
    expect(at30).toContain('review:week:4');
    expect(at30).toHaveLength(5);
    const at210 = availableReviews(days(210));
    expect(at210[0]).toMatchObject({ kind: 'month', index: 7, day: 210 });
    expect(at210[1]).toMatchObject({ kind: 'week', index: 30, day: 210 });
  });

  it('opens chapters only with a main archetype, on days 3, 21, 42, 63', () => {
    expect(availableChapters(days(30), profile({ archetypeId: null }), CONTENT.questions)).toEqual([]);
    expect(availableChapters(days(2), profile({}), CONTENT.questions)).toEqual([]);
    expect(availableChapters(days(21), profile({}), CONTENT.questions).map((c) => c.id)).toEqual(['1', '2']);
    expect(availableChapters(days(99), profile({}), CONTENT.questions).map((c) => c.id)).toEqual(['1', '2', '3', '4']);
  });

  it('names the day-100 chapter after the second voice, or the archetype with the second most points', () => {
    const withSecond = availableChapters(days(100), profile({ secondaryArchetypeId: 'sage' }), CONTENT.questions).at(-1)!;
    expect(withSecond).toMatchObject({ id: 'second-voice', archetypeId: 'sage', variant: 'two-voices' });
    // Answers: first answer of every question, so there is a clear runner-up.
    const answers = Object.fromEntries(CONTENT.questions.map((q) => [q.id, q.answers[0]!.id]));
    const other = availableChapters(days(100), profile({ answers, secondaryArchetypeId: null }), CONTENT.questions).at(-1)!;
    expect(other.variant).toBe('other-side');
    expect(other.archetypeId).not.toBe('seeker');
    // Chosen by hand without any answers: no runner-up, no invented chapter.
    expect(availableChapters(days(100), profile({ archetypeSource: 'manual' }), CONTENT.questions).map((c) => c.id)).not.toContain('second-voice');
  });

  it('marks opened entries as new until they are seen', () => {
    const reviews = availableReviews(days(14));
    expect([...unseenKeys(reviews, [])].sort()).toEqual(['review:week:1', 'review:week:2']);
    expect([...unseenKeys(reviews, [{ key: 'review:week:1' }])]).toEqual(['review:week:2']);
  });

  it('milestone list: a day text only when all its rewards exist, otherwise only what is built (audit F-02, D-76)', () => {
    const entry = (d: number) => milestoneListEntry(milestoneAt(d)!);
    // Day 1: the book exists since V05.3, so its text stays although day 1 has no moment (S-55).
    expect(entry(1)).toMatchObject({ showText: true, rewards: [] });
    // Day 7: the weekly review and the review spread (V05.6) both exist.
    expect(entry(7)).toMatchObject({ showText: true });
    expect(entry(21)?.showText).toBe(true);
    // Day 50: gilding and dedication page are not built, the day is left out.
    expect(entry(50)).toBeNull();
    // Day 100: only the new chapter exists; the hundred-day review and its constellation are not named.
    expect(entry(100)).toMatchObject({ showText: false });
    expect(entry(100)?.rewards.map((r) => r.id)).toEqual(['archetype-chapter:second-voice']);
    // Day 150: the jubilee is not built, the monthly review is.
    expect(entry(150)).toMatchObject({ showText: false });
    expect(entry(150)?.rewards.map((r) => r.id)).toEqual(['review:month:5']);
    // Day 365: the yearbook alone, not built.
    expect(entry(365)).toBeNull();
  });

  it('one text rule for the moment on "Today" and the journey list; day 7 keeps its text (0.7.1 Bulk 1)', () => {
    // Day 7 opens the weekly review (built) and the review spread (present without a moment of its
    // own); the moment used to count only the built one and showed no text (review 29.11.2026).
    expect(milestoneMoment(days(7), true, [])?.rewards.map((r) => r.id)).toEqual(['review:week:1']);
    expect(milestoneTextShown(milestoneAt(7)!)).toBe(true);
    for (let d = 1; d <= 400; d++) {
      const m = milestoneAt(d);
      if (m) expect(milestoneTextShown(m), `day ${d}`).toBe(milestoneListEntry(m)?.showText ?? false);
    }
  });

  it('shows the milestone moment once, only when today is recorded and it opens something built', () => {
    const seen: { key: string }[] = [];
    expect(milestoneMoment(days(3), false, seen)).toBeNull();
    expect(milestoneMoment(days(3), true, seen)?.rewards.map((r) => r.id)).toEqual(['archetype-chapter:1']);
    expect(milestoneMoment(days(3), true, [{ key: 'milestone:3' }])).toBeNull();
    // Day 2 holds the first card back (V05.5) and the numerology introduction (V06.6): both are named.
    expect(milestoneMoment(days(2), true, seen)?.rewards.map((r) => r.id)).toEqual(['cardback:crescent', 'world-intro:numerology']);
    // Day 4, 6 and 10: the angel numbers, the symbol lexicon, the personal symbol with the golden wheel (V06.6).
    expect(milestoneMoment(days(4), true, seen)?.rewards.map((r) => r.id)).toEqual(['world-intro:angel-numbers']);
    expect(milestoneMoment(days(6), true, seen)?.rewards.map((r) => r.id)).toEqual(['world-intro:symbols']);
    expect(milestoneMoment(days(10), true, seen)?.rewards.map((r) => r.id).sort()).toEqual(['cardback:golden-wheel', 'personal-symbol']);
    // Day 1 holds the grimoire cover (V05): no moment yet.
    expect(milestoneMoment(days(1), true, seen)).toBeNull();
    // Day 21: chapter II, week 3 and the first constellation.
    expect(milestoneMoment(days(21), true, seen)?.rewards.map((r) => r.id).sort()).toEqual(['archetype-chapter:2', 'constellation:1', 'review:week:3']);
    // Day 100: the hundred-day review and its constellation are not built yet.
    expect(builtRewards(milestoneAt(100)!).map((r) => r.id)).toEqual(['archetype-chapter:second-voice']);
  });
});
