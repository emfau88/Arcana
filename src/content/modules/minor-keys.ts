/**
 * Structure of the minor-arcana modules (KA2, MINOR_ARCANA_PLAN §3.5 and §4):
 *
 * - `minor-<suit>` (stage 1): per card `essence.<id>`, `keywords.<id>` (three words joined by " · "),
 *   `role.<role>.<id>` for the eight spread roles R1–R8 and `image.<id>` ("what the picture shows").
 * - `minor-daily-<suit>` (stage 2): per card `theme.<themeId>.<id>` for the six themes,
 *   `reflection.<id>` and `ritual.<id>`.
 * - `minor-shadow` (Premium, stage 2): `shadow.<archetypeId>.<id>`, the same key as in `shadow`.
 *
 * Authors write one object per card, keyed by rank slug; the helpers in `minor-tables.ts` turn it
 * into the flat key table every module uses. `withMinors` builds the card contents of the suits whose stage 1 and
 * stage 2 modules are both loaded: only then can a minor take any position of a spread (its theme
 * text and reflection carry the synthesis, S-126) and be the card of the day.
 */
import { ALL_THEME_IDS, ARCHETYPE_ORDER, ROLES, type RoleId, type ThemeId } from '../../domain/types.ts';
import { DECK_ID } from '../define.ts';
import { MINOR_CARDS, MINOR_SUITS, minorsOfSuit, type MinorCard, type MinorSuit } from '../minor.ts';
import type { CardContent, ContentPack, Localized } from '../schema.ts';
import type { LoadedModules, ModuleId, TextTable } from './registry.ts';

export const minorModuleId = (suit: MinorSuit): ModuleId => `minor-${suit}`;
export const minorDailyModuleId = (suit: MinorSuit): ModuleId => `minor-daily-${suit}`;
export const MINOR_SHADOW_MODULE: ModuleId = 'minor-shadow';

/** The modules a minor needs to be drawn: stage 1 and stage 2 of every suit. */
export const MINOR_MODULES: readonly ModuleId[] = MINOR_SUITS.flatMap((s) => [minorModuleId(s), minorDailyModuleId(s)]);

export function minorKeys(suit: MinorSuit): string[] {
  return minorsOfSuit(suit).flatMap((c) => [`essence.${c.id}`, `keywords.${c.id}`, ...ROLES.map((r) => `role.${r}.${c.id}`), `image.${c.id}`]);
}

export function minorDailyKeys(suit: MinorSuit): string[] {
  return minorsOfSuit(suit).flatMap((c) => [...ALL_THEME_IDS.map((t) => `theme.${t}.${c.id}`), `reflection.${c.id}`, `ritual.${c.id}`]);
}

export function minorShadowKeys(): string[] {
  return ARCHETYPE_ORDER.flatMap((a) => MINOR_CARDS.map((c) => `shadow.${a}.${c.id}`));
}

/** The texts a card page of a minor shows (stage 1), or null while its module is not loaded. */
export function minorPage(table: TextTable | undefined, id: string): { essence: string; keywords: string; image: string } | null {
  if (!table || table[`essence.${id}`] === undefined) return null;
  return { essence: table[`essence.${id}`] ?? '', keywords: table[`keywords.${id}`] ?? '', image: table[`image.${id}`] ?? '' };
}

/**
 * Card content of one minor from its two loaded tables. The texts exist only in `locale`, so both
 * slots of a `Localized` hold them; the pack is rebuilt whenever the loaded modules change (a
 * language switch replaces them). The title stays the real pair from core.
 */
function minorContent(card: MinorCard, stage1: TextTable, daily: TextTable): CardContent | null {
  const same = (key: string, table: TextTable): Localized | null => {
    const v = table[key];
    return v ? { de: v, en: v } : null;
  };
  const essence = same(`essence.${card.id}`, stage1);
  const reflection = same(`reflection.${card.id}`, daily);
  const ritual = same(`ritual.${card.id}`, daily);
  if (!essence || !reflection || !ritual) return null;
  const roles: Partial<Record<RoleId, Localized>> = {};
  for (const r of ROLES) {
    const v = same(`role.${r}.${card.id}`, stage1);
    if (!v) return null;
    roles[r] = v;
  }
  const themes: Partial<Record<ThemeId, Localized>> = {};
  for (const t of ALL_THEME_IDS) {
    const v = same(`theme.${t}.${card.id}`, daily);
    if (v) themes[t] = v;
  }
  return {
    id: card.id,
    deckId: DECK_ID,
    order: card.rank,
    assetId: card.assetId,
    tone: card.tone,
    title: card.title,
    suit: card.suit,
    rank: card.rank,
    essence,
    themes,
    positions: { situation: roles.situation as Localized, challenge: roles.challenge as Localized, impulse: roles.impulse as Localized },
    reflection,
    ritual,
    keywords: same(`keywords.${card.id}`, stage1) ?? undefined,
    roles,
  };
}

const built = new WeakMap<TextTable, WeakMap<TextTable, CardContent[]>>();

/**
 * The pack with the minors of every suit whose stage 1 and stage 2 modules are loaded (all in the
 * language of `modules`). Without any such suit the pack is returned unchanged.
 */
export function withMinors(pack: ContentPack, modules: LoadedModules): ContentPack {
  const minor: CardContent[] = [];
  for (const suit of MINOR_SUITS) {
    const a = modules[minorModuleId(suit)];
    const b = modules[minorDailyModuleId(suit)];
    if (!a || !b) continue;
    let byDaily = built.get(a);
    if (!byDaily) built.set(a, (byDaily = new WeakMap()));
    let cards = byDaily.get(b);
    if (!cards) {
      cards = minorsOfSuit(suit)
        .map((c) => minorContent(c, a, b))
        .filter((c): c is CardContent => c !== null);
      byDaily.set(b, cards);
    }
    minor.push(...cards);
  }
  return minor.length > 0 ? { ...pack, minor } : pack;
}

/** For tests and the content gate: whether a locale's tables make every minor drawable. */
export function drawableMinors(pack: ContentPack, modules: LoadedModules): number {
  return withMinors(pack, modules).minor?.length ?? 0;
}
