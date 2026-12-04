/**
 * The shadow of the daily card (0.9.3, PREMIUM_PLAN §5): two sentences per archetype × card that
 * say where today's card catches the own pattern and what helps then. The texts live in the
 * content module `shadow`; they belong to ARCANA Premium (`edition.identity`) and are read from
 * the card and the archetype of the stored daily record, so nothing new is stored (D-09).
 *
 * Without Premium, and only where it can be bought, "Heute" shows the text of the day as a reading
 * sample on one journey day per week (K10 in MONETIZATION_CONCEPT §2.3).
 */
import { localDateKey } from './clock.ts';
import { EDITION_FIRST_KEY } from './shop.ts';
import type { ArchetypeId, CardId, SeenFlag } from './types.ts';

export function shadowKey(archetypeId: ArchetypeId, cardId: CardId): string {
  return `shadow.${archetypeId}.${cardId}`;
}

/** First journey day with a reading sample. Days 1 to 7 and 10 carry a milestone, 8 and 12 the quiet Premium hint (K8). */
export const SHADOW_SAMPLE_FROM = 9;
/** One sample day per week: 9, 16, 23, 37 … (a day that carries a milestone, such as 30, stays without). */
export const SHADOW_SAMPLE_EVERY = 7;

export function isShadowSampleDay(journeyDay: number): boolean {
  return Number.isInteger(journeyDay) && journeyDay >= SHADOW_SAMPLE_FROM && (journeyDay - SHADOW_SAMPLE_FROM) % SHADOW_SAMPLE_EVERY === 0;
}

export interface ShadowSampleInput {
  canBuy: boolean;
  /** Today's card is revealed: the sample stands after the whole message of the day. */
  revealed: boolean;
  journeyDay: number;
  seen: readonly SeenFlag[];
  /** Another hint or a milestone speaks today (A6: one hint per day). */
  otherHint: boolean;
  todayKey: string;
}

/**
 * True when "Heute" shows the reading sample today. It needs no flag of its own: the day decides.
 * At most one automatic offer per day, so not on the day the one-time Premium page (K2) was shown.
 */
export function shadowSampleDue({ canBuy, revealed, journeyDay, seen, otherHint, todayKey }: ShadowSampleInput): boolean {
  if (!canBuy || !revealed || otherHint || !isShadowSampleDay(journeyDay)) return false;
  return !seen.some((f) => f.key === EDITION_FIRST_KEY && localDateKey(new Date(f.seenAt)) === todayKey);
}
