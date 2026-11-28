import { describe, expect, it } from 'vitest';
import { BUILD_FEATURES, hintForToday, levelUpsToday, rewardFeature, type Feature } from '../../src/domain/hints.ts';
import type { DailyRecord } from '../../src/domain/types.ts';
import { milestonesReached } from '../../src/domain/progress.ts';

const ALL: ReadonlySet<Feature> = new Set<Feature>([
  'archetype-chapters',
  'reviews',
  'jubilees',
  'starmap',
  'review-spread',
  'grimoire-book',
  'cardbacks',
  'worlds',
  'symbols',
  'design-unlocks',
]);

describe('discovery hint of the day (A6)', () => {
  it('maps every reward of two years of milestones to a feature', () => {
    for (const m of milestonesReached(730)) for (const r of m.rewards) expect(rewardFeature(r.id), r.id).not.toBeNull();
    expect(rewardFeature('unknown:thing')).toBeNull();
  });

  it('gives at most one hint per day, the milestone first', () => {
    const h = hintForToday({ journeyDay: 3, features: ALL, levelUps: [{ cardId: 'major-01-magician', level: 2 }] });
    expect(h).toEqual({ kind: 'milestone', id: 'archetype-chapter:1' });
  });

  it('prefers a card level over a world introduction', () => {
    const levelUps = [{ cardId: 'major-01-magician', level: 2 }];
    expect(hintForToday({ journeyDay: 4, features: ALL, levelUps })).toEqual({ kind: 'card-level', id: 'level:major-01-magician:2' });
    expect(hintForToday({ journeyDay: 4, features: ALL })).toEqual({ kind: 'world', id: 'world-intro:angel-numbers' });
    // Day 2 holds a card back (D-66) and the numbers introduction: the card back comes first.
    expect(hintForToday({ journeyDay: 2, features: ALL })).toEqual({ kind: 'milestone', id: 'cardback:crescent' });
  });

  it('never points to a feature the build does not contain', () => {
    // Day 7 holds the review spread (V05) and the first weekly review (V04.5).
    expect(hintForToday({ journeyDay: 7, features: new Set<Feature>(['reviews']) })).toEqual({ kind: 'milestone', id: 'review:week:1' });
    expect(hintForToday({ journeyDay: 7, features: new Set<Feature>() })).toBeNull();
    expect(hintForToday({ journeyDay: 2, features: new Set<Feature>(['reviews']) })).toBeNull();
  });

  it('is quiet on days without milestone or level', () => {
    for (const d of [8, 9, 11, 12, 0, -1]) expect(hintForToday({ journeyDay: d, features: ALL })).toBeNull();
  });

  it('keeps the first reward of a day with several (day 100)', () => {
    expect(hintForToday({ journeyDay: 100, features: ALL })).toEqual({ kind: 'milestone', id: 'review:hundred' });
  });

  it('ships chapters, reviews and the star map (V04), card backs (V05.5), worlds and the personal symbol (V06.6), nothing else', () => {
    for (const f of BUILD_FEATURES) expect(ALL.has(f)).toBe(true);
    expect([...BUILD_FEATURES].sort()).toEqual(['archetype-chapters', 'cardbacks', 'reviews', 'starmap', 'symbols', 'worlds']);
  });

  it('keeps at most one hint per day: the daily resonance (G11) only on a day without anything else', () => {
    // Two years of days: whatever else a day holds, the resonance never comes as a second hint.
    for (let day = 1; day <= 730; day++) {
      const plain = hintForToday({ journeyDay: day, features: BUILD_FEATURES });
      const withResonance = hintForToday({ journeyDay: day, features: BUILD_FEATURES, resonance: true });
      if (plain) expect(withResonance, `day ${day}`).toEqual(plain);
      else expect(withResonance, `day ${day}`).toEqual({ kind: 'resonance', id: 'resonance' });
    }
    // The world introductions of days 2, 4 and 6 and the personal symbol of day 10 now count.
    expect(hintForToday({ journeyDay: 4, features: BUILD_FEATURES, resonance: true })).toEqual({ kind: 'world', id: 'world-intro:angel-numbers' });
    expect(hintForToday({ journeyDay: 6, features: BUILD_FEATURES, resonance: true })).toEqual({ kind: 'world', id: 'world-intro:symbols' });
    expect(hintForToday({ journeyDay: 10, features: BUILD_FEATURES, resonance: true })).toEqual({ kind: 'milestone', id: 'personal-symbol' });
    // A card level still comes before the resonance.
    const levelUps = [{ cardId: 'major-01-magician' as const, level: 2 }];
    expect(hintForToday({ journeyDay: 8, features: BUILD_FEATURES, levelUps, resonance: true })?.kind).toBe('card-level');
    expect(hintForToday({ journeyDay: 8, features: BUILD_FEATURES, resonance: false })).toBeNull();
  });

  it('keeps the hundred-day and jubilee rewards apart until they are built', () => {
    expect(rewardFeature('review:week:3')).toBe('reviews');
    expect(rewardFeature('review:month:2')).toBe('reviews');
    expect(rewardFeature('review:hundred')).toBe('jubilees');
    expect(rewardFeature('review:jubilee:150')).toBe('jubilees');
    expect(rewardFeature('yearbook:1')).toBe('jubilees');
    expect(rewardFeature('constellation:hundred')).toBe('jubilees');
    expect(rewardFeature('constellation:2')).toBe('starmap');
    // With the V04 build, day 100 points to the chapter, not to the hundred-day review.
    expect(hintForToday({ journeyDay: 100, features: BUILD_FEATURES })).toEqual({ kind: 'milestone', id: 'archetype-chapter:second-voice' });
  });
});

describe('card levels reached today (V06.6, for the one hint per day)', () => {
  const day = (dateKey: string, cardId = 'major-01-magician') => ({ dateKey, cardId, themeId: 'clarity' }) as unknown as DailyRecord;

  it('names a card whose level rose with today and nothing else', () => {
    const facts = { dailies: [day('2026-11-20'), day('2026-11-28'), day('2026-11-27', 'major-17-star')], readings: [] };
    // The magician: met on the 20th (level 1), met again today (level 2). The star was met yesterday only.
    expect(levelUpsToday(facts, '2026-11-28')).toEqual([{ cardId: 'major-01-magician', level: 2 }]);
    expect(levelUpsToday(facts, '2026-11-29')).toEqual([]);
  });

  it('counts a first encounter today as level 1', () => {
    expect(levelUpsToday({ dailies: [day('2026-11-28', 'major-17-star')], readings: [] }, '2026-11-28')).toEqual([{ cardId: 'major-17-star', level: 1 }]);
  });
});
