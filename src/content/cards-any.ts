/**
 * Looking up any of the 78 cards (KA2, MINOR_ARCANA_PLAN §3.3): picture, title, numeral and tone of
 * a stored card id, for every screen that shows one (journal, history, reviews, share images,
 * restore). Comes from core alone, so it never waits for a text module.
 */
import type { Locale } from '../domain/types.ts';
import { toRoman } from '../i18n/index.ts';
import { findMinor, isCourt, MINOR_CARDS } from './minor.ts';
import type { CardFace, ContentPack } from './schema.ts';

export type { CardFace };

/** The face of a major from the pack or of a minor from core; undefined for an unknown id. */
export function cardFace(pack: ContentPack, id: string): CardFace | undefined {
  return pack.cards.find((c) => c.id === id) ?? findMinor(id);
}

/** All 78 card ids: the majors in deck order, then the four suits (cups, wands, swords, coins). */
export function allCardIds(pack: ContentPack): string[] {
  return [...pack.cards.map((c) => c.id), ...MINOR_CARDS.map((c) => c.id)];
}

export const isMinorFace = (card: Pick<CardFace, 'suit'>): boolean => card.suit !== undefined;

/**
 * The numeral as plain text, for accessible names and share images: Roman for a major; for a minor
 * nothing (its title already names the number, "Two of Cups").
 */
export function numeralText(card: Pick<CardFace, 'order' | 'suit'>): string {
  return card.suit ? '' : toRoman(card.order);
}

/** "VI · The Lovers" for a major, "Two of Cups" for a minor (accessible names, captions). */
export function cardLabel(card: Pick<CardFace, 'order' | 'suit' | 'title'>, locale: Locale): string {
  const n = numeralText(card);
  return n ? `${n} · ${card.title[locale]}` : card.title[locale];
}

/** The same for a stored card: id, stored number and stored title (history keeps its own words). */
export function storedCardLabel(id: string, order: number, title: string): string {
  return findMinor(id) ? title : `${toRoman(order)} · ${title}`;
}

/** Ranks 11–14 of a minor are court cards; majors never are. */
export const isCourtFace = (card: Pick<CardFace, 'suit' | 'rank'>): boolean => card.suit !== undefined && isCourt(card.rank ?? 0);
