/**
 * Authoring helpers of the minor-arcana text modules (KA2): one object per card, keyed by rank
 * slug, becomes the flat key table every module uses. Kept apart from `minor-keys.ts` on purpose
 * (QG-KA): the text modules import only this file and `domain/types.ts`, so the start does not need
 * a shared file with the interface texts, and nothing of the minors lies in the start.
 */
import { MINOR_RANK_SLUGS, MINOR_SUITS, ROLES, ALL_THEME_IDS, type ArchetypeId, type MinorSuit, type RoleId, type ThemeId } from '../../domain/types.ts';
import type { TextTable } from './registry.ts';

export type MinorRankSlug = (typeof MINOR_RANK_SLUGS)[number];

export interface MinorCardTexts {
  /** One line, like the essence of a major. */
  essence: string;
  /** Three key words joined by " · ". */
  keywords: string;
  /** One text per spread role R1–R8 (situation, challenge, impulse, light, shadow, root, possibility, bridge). */
  roles: Readonly<Record<RoleId, string>>;
  /** What this deck's painting shows (no people; only what is to be seen), 2–3 sentences. */
  image: string;
}

export interface MinorDailyTexts {
  themes: Readonly<Record<ThemeId, string>>;
  /** First person question, like the reflection of a major. */
  reflection: string;
  ritual: string;
}

const idOf = (suit: MinorSuit, slug: string) => `${suit}-${slug}`;
/** The 56 ids in deck order: cups, wands, swords, coins; ace … king (as `MINOR_CARDS`). */
const MINOR_IDS: readonly string[] = MINOR_SUITS.flatMap((suit) => MINOR_RANK_SLUGS.map((slug) => idOf(suit, slug)));

function checkSlugs(suit: MinorSuit, cards: Readonly<Record<string, unknown>>, what: string) {
  const got = Object.keys(cards);
  if (got.length !== MINOR_RANK_SLUGS.length || MINOR_RANK_SLUGS.some((s) => !(s in cards))) {
    throw new Error(`${what} ${suit}: expected the 14 ranks, got ${got.join(', ')}`);
  }
}

/** Authoring objects of one suit (stage 1) → flat key table. Throws when a rank is missing. */
export function minorTable(suit: MinorSuit, cards: Readonly<Record<MinorRankSlug, MinorCardTexts>>): TextTable {
  checkSlugs(suit, cards, 'minor');
  const out: Record<string, string> = {};
  for (const [slug, c] of Object.entries(cards)) {
    const id = idOf(suit, slug);
    out[`essence.${id}`] = c.essence;
    out[`keywords.${id}`] = c.keywords;
    for (const r of ROLES) out[`role.${r}.${id}`] = c.roles[r];
    out[`image.${id}`] = c.image;
  }
  return out;
}

/** Authoring objects of one suit (stage 2) → flat key table. Throws when a rank is missing. */
export function minorDailyTable(suit: MinorSuit, cards: Readonly<Record<MinorRankSlug, MinorDailyTexts>>): TextTable {
  checkSlugs(suit, cards, 'minor-daily');
  const out: Record<string, string> = {};
  for (const [slug, c] of Object.entries(cards)) {
    const id = idOf(suit, slug);
    for (const t of ALL_THEME_IDS) out[`theme.${t}.${id}`] = c.themes[t];
    out[`reflection.${id}`] = c.reflection;
    out[`ritual.${id}`] = c.ritual;
  }
  return out;
}

/** One list of 56 texts per archetype (cups, wands, swords, coins; ace … king) → flat table. */
export function minorShadowTable(byArchetype: Readonly<Record<ArchetypeId, readonly string[]>>): TextTable {
  const out: Record<string, string> = {};
  for (const [archetypeId, list] of Object.entries(byArchetype)) {
    if (list.length !== MINOR_IDS.length) throw new Error(`minor-shadow.${archetypeId}: ${list.length} texts, expected ${MINOR_IDS.length}`);
    list.forEach((t, i) => {
      out[`shadow.${archetypeId}.${MINOR_IDS[i]}`] = t;
    });
  }
  return out;
}
