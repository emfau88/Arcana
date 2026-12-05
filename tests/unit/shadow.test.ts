import { describe, expect, it } from 'vitest';
import { CONTENT } from '../../src/content/index.ts';
import { texts as de } from '../../src/content/modules/shadow.de.ts';
import { texts as en } from '../../src/content/modules/shadow.en.ts';
import { texts as minorDe } from '../../src/content/modules/minor-shadow.de.ts';
import { texts as minorEn } from '../../src/content/modules/minor-shadow.en.ts';
import { MINOR_CARDS } from '../../src/content/minor.ts';
import { milestoneAt } from '../../src/domain/progress.ts';
import { isShadowSampleDay, shadowKey, shadowSampleDue } from '../../src/domain/shadow.ts';
import { EDITION_FIRST_KEY, EDITION_HINT_DAYS } from '../../src/domain/shop.ts';
import { ARCHETYPE_ORDER } from '../../src/domain/types.ts';

describe('shadow of the daily card (0.9.3)', () => {
  it('has one text per archetype and card in both languages', () => {
    for (const a of ARCHETYPE_ORDER)
      for (const c of CONTENT.cards) {
        expect(de[shadowKey(a, c.id)], `${a} ${c.id} de`).toBeTruthy();
        expect(en[shadowKey(a, c.id)], `${a} ${c.id} en`).toBeTruthy();
      }
    expect(Object.keys(de)).toHaveLength(ARCHETYPE_ORDER.length * CONTENT.cards.length);
  });

  it('has one text per archetype and minor in both languages, each its own (KA8)', () => {
    for (const a of ARCHETYPE_ORDER)
      for (const c of MINOR_CARDS) {
        expect(minorDe[shadowKey(a, c.id)], `${a} ${c.id} de`).toBeTruthy();
        expect(minorEn[shadowKey(a, c.id)], `${a} ${c.id} en`).toBeTruthy();
      }
    for (const table of [minorDe, minorEn]) {
      expect(Object.keys(table)).toHaveLength(ARCHETYPE_ORDER.length * 56);
      expect(new Set(Object.values(table)).size).toBe(ARCHETYPE_ORDER.length * 56);
    }
  });

  it('offers the reading sample once a week, from day 9, never beside the Premium hint', () => {
    const days = Array.from({ length: 40 }, (_, i) => i + 1).filter(isShadowSampleDay);
    expect(days).toEqual([9, 16, 23, 30, 37]);
    for (const d of EDITION_HINT_DAYS) expect(isShadowSampleDay(d)).toBe(false);
    // The first sample days carry no milestone; day 30 does and stays without (the screen passes `otherHint`).
    expect(milestoneAt(9)).toBeNull();
    expect(milestoneAt(16)).toBeNull();
    expect(milestoneAt(30)).not.toBeNull();
  });

  it('shows the sample only after the reveal, where Premium can be bought, and alone', () => {
    const base = { canBuy: true, revealed: true, journeyDay: 9, seen: [], otherHint: false, todayKey: '2026-12-20' };
    expect(shadowSampleDue(base)).toBe(true);
    expect(shadowSampleDue({ ...base, canBuy: false })).toBe(false);
    expect(shadowSampleDue({ ...base, revealed: false })).toBe(false);
    expect(shadowSampleDue({ ...base, otherHint: true })).toBe(false);
    expect(shadowSampleDue({ ...base, journeyDay: 10 })).toBe(false);
    const shownToday = [{ key: EDITION_FIRST_KEY, seenAt: new Date(2026, 11, 20, 9).toISOString() }];
    expect(shadowSampleDue({ ...base, seen: shownToday })).toBe(false);
  });
});
