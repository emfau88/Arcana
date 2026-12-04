import { describe, expect, it } from 'vitest';
import { RATING_FROM_DAY, RATING_PAUSE_DAYS, ratingAskKey } from '../../src/domain/rating.ts';

const now = new Date(2026, 11, 20, 10, 0, 0);
const daysAgo = (n: number) => new Date(now.getTime() - n * 86_400_000).toISOString();

describe('rating request (0.9.3)', () => {
  it('waits for journey day 5', () => {
    expect(ratingAskKey({ journeyDay: RATING_FROM_DAY - 1, seen: [], now })).toBeNull();
    expect(ratingAskKey({ journeyDay: RATING_FROM_DAY, seen: [], now })).toBe('rating:asked:2026-12-20');
    expect(ratingAskKey({ journeyDay: Number.NaN, seen: [], now })).toBeNull();
  });

  it('asks at most once in 60 days, counted from the latest request', () => {
    const seen = [
      { key: 'rating:asked:2026-08-01', seenAt: daysAgo(141) },
      { key: 'rating:asked:2026-10-22', seenAt: daysAgo(RATING_PAUSE_DAYS - 1) },
    ];
    expect(ratingAskKey({ journeyDay: 40, seen, now })).toBeNull();
    expect(ratingAskKey({ journeyDay: 40, seen: [{ key: 'rating:asked:2026-10-21', seenAt: daysAgo(RATING_PAUSE_DAYS) }], now })).toBe('rating:asked:2026-12-20');
  });

  it('ignores other seen flags and stays quiet after a clock set back', () => {
    expect(ratingAskKey({ journeyDay: 9, seen: [{ key: 'offer:edition-day-8', seenAt: daysAgo(1) }], now })).not.toBeNull();
    expect(ratingAskKey({ journeyDay: 9, seen: [{ key: 'rating:asked:2027-01-05', seenAt: daysAgo(-16) }], now })).toBeNull();
  });
});
