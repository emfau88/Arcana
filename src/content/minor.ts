/**
 * The 56 cards of the minor arcana (KA2, MINOR_ARCANA_PLAN §3). Core holds only what every screen
 * needs before a text module is loaded: id, suit, rank, tone and image. The title is built from the
 * names of rank and suit (i18n `minor`), so a stored card id always has a title and a picture, also
 * offline and before any module (journal, history, restore).
 *
 * The minors are kept out of `pack.cards` on purpose: the journey finds its stations by card number
 * there, and lens, shadow, resonance and the number card are built on the 22 majors (S-125).
 * Texts live in the modules `minor-<suit>` (stage 1), `minor-daily-<suit>` (stage 2) and
 * `minor-shadow` (Premium), one per locale.
 */
import { MESSAGES, fmt } from '../i18n/index.ts';
import type { CardTone, Localized } from './schema.ts';

export const MINOR_SUITS = ['cups', 'wands', 'swords', 'coins'] as const;
export type MinorSuit = (typeof MINOR_SUITS)[number];

/** Rank slugs in the order of the suit: ace (01) to ten, then page, knight, queen, king. */
export const MINOR_RANK_SLUGS = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', 'page', 'knight', 'queen', 'king'] as const;
/** Ranks 11–14 are the court cards. */
export const COURT_FROM = 11;

export interface MinorCard {
  /** `<suit>-<rank slug>`, e.g. `cups-02`, `coins-queen`. Stable, never renamed. */
  id: string;
  suit: MinorSuit;
  /** 1 (ace) to 14 (king). The number a stored reading keeps for this card (plan §3.4). */
  rank: number;
  /** Same as rank, so a minor is a card face like a major (`CardFace.order`). */
  order: number;
  /** `card-<id>` (public/cards/card-<id>.webp). */
  assetId: string;
  tone: CardTone;
  title: Localized;
}

/**
 * Tone per suit, in rank order: the light family each card was ordered in (docs/assets/minor-arcana-prompts.md).
 * L light, T twilight, S shadow. Used for a varied deck and the tone of a review, as with the majors.
 */
const TONES: Readonly<Record<MinorSuit, string>> = {
  cups: 'LLLTSLTSLLLTTT',
  wands: 'LLLLLLTLTSLLLL',
  swords: 'TTSTSTTSSSTTTT',
  coins: 'LLTTSLLLLLLTLL',
};
const TONE_OF: Readonly<Record<string, CardTone>> = { L: 'light', T: 'twilight', S: 'shadow' };

export function minorTitle(suit: MinorSuit, rank: number): Localized {
  const of = (locale: 'de' | 'en') => {
    const m = MESSAGES[locale].minor;
    return fmt(m.title, { rank: m.ranks[rank - 1] ?? String(rank), suit: m.suits[suit] });
  };
  return { de: of('de'), en: of('en') };
}

export const MINOR_CARDS: readonly MinorCard[] = MINOR_SUITS.flatMap((suit) =>
  MINOR_RANK_SLUGS.map((slug, i) => {
    const id = `${suit}-${slug}`;
    const rank = i + 1;
    return { id, suit, rank, order: rank, assetId: `card-${id}`, tone: TONE_OF[TONES[suit][i] ?? 'T'] ?? 'twilight', title: minorTitle(suit, rank) };
  }),
);

const BY_ID = new Map(MINOR_CARDS.map((c) => [c.id, c]));

export function findMinor(id: string): MinorCard | undefined {
  return BY_ID.get(id);
}

export const isMinorId = (id: string): boolean => BY_ID.has(id);

export const isCourt = (rank: number): boolean => rank >= COURT_FROM;

export function minorsOfSuit(suit: MinorSuit): MinorCard[] {
  return MINOR_CARDS.filter((c) => c.suit === suit);
}
