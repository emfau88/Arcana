import { drawableIds, getArchetype, getCard, getTheme, resolveTheme } from '../content/index.ts';
import type { ContentPack } from '../content/schema.ts';
import { localDateKey, type Clock } from './clock.ts';
import { LENS_VARIANT, lensSourceForDay } from './lens.ts';
import type { Facts } from './progress.ts';
import { drawWithoutReplacement, newId, type Rng } from './random.ts';
import { CLASSIC_SPREAD, composeSpread, drawSpread, getSpread, spreadTheme, type SpreadId, type SpreadTexts } from './spreads.ts';
import {
  POSITIONS,
  type ArchetypeId,
  type CardId,
  type CollectionEntry,
  type DailyContent,
  type DailyRecord,
  type Locale,
  type Reading,
  type ReadingContent,
  type ReadingDraft,
  type ThemeId,
} from './types.ts';

/* ------------------------------------------------------------------ Daily */

/**
 * Pick today's card. Avoids repeating the most recent card when the deck allows it,
 * so consecutive days never show the same card twice in a row.
 * KA7: from every card of the pack it is given. The store hands over the majors alone, or with the
 * setting "all 78" the majors plus every minor whose texts are loaded; majors come first, so a pack
 * without minors draws exactly as before.
 */
export function drawDailyCardId(pack: ContentPack, previousCardId: CardId | null, rng: Rng): CardId {
  const ids = drawableIds(pack);
  const pool = ids.length > 1 && previousCardId ? ids.filter((id) => id !== previousCardId) : ids;
  const [picked] = drawWithoutReplacement(pool, 1, rng);
  if (!picked) throw new Error('Deck is empty');
  return picked;
}

export function composeDaily(
  pack: ContentPack,
  cardId: CardId,
  themeId: ThemeId,
  archetypeId: ArchetypeId | null,
  locale: Locale,
  /** Rendered lens (V04.3). Undefined = the archetype's general lens from core (before V04.3). */
  lens?: string | null,
): DailyContent {
  const card = getCard(pack, cardId);
  const theme = resolveTheme(pack, themeId);
  const message = card.themes[theme]?.[locale];
  if (!message) throw new Error(`Missing ${theme} text for ${cardId}`);
  return {
    cardId,
    cardOrder: card.order,
    cardTitle: card.title[locale],
    essence: card.essence[locale],
    message,
    lens: lens !== undefined ? lens : archetypeId ? getArchetype(pack, archetypeId).lens[locale] : null,
    reflection: card.reflection[locale],
    ritual: card.ritual[locale],
    themeLabel: getTheme(pack, theme).label[locale],
  };
}

export interface DailyInput {
  pack: ContentPack;
  clock: Clock;
  rng: Rng;
  themeId: ThemeId;
  archetypeId: ArchetypeId | null;
  locale: Locale;
  previousCardId: CardId | null;
  /**
   * V04.3 lens per archetype × card. When given, the record also stores the variant and the
   * complement; without it the record keeps the shape of 0.2/0.3 (general lens from core).
   */
  lens?: {
    /** Journey day the card is drawn on (decides the complement day). */
    journeyDay: number;
    complementId: ArchetypeId | null;
    /** Text of the content module, undefined if the module is not loaded. */
    text: (archetypeId: ArchetypeId, cardId: CardId) => string | undefined;
  };
  /**
   * A4 (V05.1) rotating reflection and ritual. `encounters` counts the earlier days with the card
   * (daily card or saved reading); `deep` gives reflections 2–3 and ritual 2 of the module
   * cards-deep, or nothing when it is not loaded. Without it the record keeps variant 0.
   */
  variety?: {
    encounters: (cardId: CardId) => number;
    deep: (cardId: CardId) => { reflections: readonly [string, string]; ritual: string } | null | undefined;
  };
}

/** A4 (V05.1): three reflections (1 from core, 2–3 from cards-deep) and two rituals (1 core, 2 cards-deep). */
export const REFLECTION_VARIANTS = 3;
export const RITUAL_VARIANTS = 2;

/**
 * Variant indices for a card met `encounters` times before (A4). Both counters advance together, so
 * the six combinations of reflection and ritual all come up before the first one returns.
 */
export function varietyFor(encounters: number): { reflection: number; ritual: number } {
  const n = Number.isFinite(encounters) && encounters > 0 ? Math.floor(encounters) : 0;
  return { reflection: n % REFLECTION_VARIANTS, ritual: n % RITUAL_VARIANTS };
}

/** Reflection and ritual of the day: variant 0 is core; higher variants need the deep texts. */
function pickVariety(input: DailyInput, cardId: CardId, content: DailyContent): { content: DailyContent; reflection: number; ritual: number } {
  const deep = input.variety?.deep(cardId);
  // Without the module (not loaded, older content) the core texts stay, stored as variant 0.
  if (!input.variety || !deep) return { content, reflection: 0, ritual: 0 };
  const v = varietyFor(input.variety.encounters(cardId));
  const reflection = v.reflection === 0 ? content.reflection : deep.reflections[v.reflection - 1];
  const ritual = v.ritual === 0 ? content.ritual : deep.ritual;
  if (!reflection || !ritual) return { content, reflection: 0, ritual: 0 };
  return { content: { ...content, reflection, ritual }, reflection: v.reflection, ritual: v.ritual };
}

/** Build (not persist) the record for the current local day. Persistence decides uniqueness. */
export function createDailyRecord(input: DailyInput): DailyRecord {
  const now = input.clock.now();
  const cardId = drawDailyCardId(input.pack, input.previousCardId, input.rng);
  const themeId = resolveTheme(input.pack, input.themeId);
  const base = {
    dateKey: localDateKey(now),
    deckId: input.pack.deckId,
    cardId,
    themeId,
    archetypeId: input.archetypeId,
    locale: input.locale,
    contentVersion: input.pack.version,
    revealedAt: now.toISOString(),
    note: '',
  };
  const l = input.lens;
  if (!l) {
    const content = composeDaily(input.pack, cardId, themeId, input.archetypeId, input.locale);
    if (!input.variety) return { ...base, content };
    const v = pickVariety(input, cardId, content);
    return { ...base, content: v.content, variant: { lens: LENS_VARIANT.main, reflection: v.reflection, ritual: v.ritual } };
  }
  const complementId = input.archetypeId ? l.complementId : null;
  const source = lensSourceForDay(l.journeyDay, complementId);
  const lensArchetype = source === 'complement' ? complementId : input.archetypeId;
  // Missing module text: the archetype's general lens, never an empty panel.
  const lens = lensArchetype ? (l.text(lensArchetype, cardId) ?? getArchetype(input.pack, lensArchetype).lens[input.locale]) : null;
  const v = pickVariety(input, cardId, composeDaily(input.pack, cardId, themeId, input.archetypeId, input.locale, lens));
  return {
    ...base,
    content: v.content,
    variant: { lens: LENS_VARIANT[source], reflection: v.reflection, ritual: v.ritual },
    secondaryArchetypeId: complementId,
  };
}

/* ---------------------------------------------------------------- Reading */

export function createDraft(pack: ContentPack, themeId: ThemeId, clock: Clock, rng: Rng): ReadingDraft {
  // KA4: from the majors and every minor whose texts are loaded.
  const ids = drawWithoutReplacement(drawableIds(pack), 3, rng);
  const [a, b, c] = ids;
  if (!a || !b || !c) throw new Error('A reading needs at least three cards');
  return {
    id: newId(rng),
    deckId: pack.deckId,
    themeId: resolveTheme(pack, themeId),
    cardIds: [a, b, c],
    revealed: [false, false, false],
    createdAt: clock.now().toISOString(),
  };
}

/**
 * A draft for any spread (V05.2). The classic spread gives exactly the draft of `createDraft`;
 * review spreads need the facts for the own cards of the period.
 */
export function createSpreadDraft(pack: ContentPack, spreadId: SpreadId, themeId: ThemeId, clock: Clock, rng: Rng, facts?: Facts): ReadingDraft {
  const spread = getSpread(spreadId);
  if (spread.id === CLASSIC_SPREAD) return createDraft(pack, themeId, clock, rng);
  const drawn = drawSpread(pack, spread, rng, facts);
  return {
    id: newId(rng),
    deckId: pack.deckId,
    themeId: spreadTheme(pack, spread, themeId),
    cardIds: drawn.cardIds,
    revealed: drawn.revealed,
    createdAt: clock.now().toISOString(),
    spreadId: spread.id,
    ...(drawn.past ? { past: drawn.past } : {}),
  };
}

export function revealPosition(draft: ReadingDraft, index: number): ReadingDraft {
  if (index < 0 || index >= draft.cardIds.length || draft.revealed[index]) return draft;
  const revealed = draft.cardIds.map((_, i) => i === index || draft.revealed[i] === true);
  return { ...draft, revealed };
}

export function revealAll(draft: ReadingDraft): ReadingDraft {
  return isFullyRevealed(draft) ? draft : { ...draft, revealed: draft.cardIds.map(() => true) };
}

export function isFullyRevealed(draft: ReadingDraft): boolean {
  return draft.cardIds.every((_, i) => draft.revealed[i] === true);
}

/**
 * Curated, coherent interpretation:
 * - each position gets the card's own position impulse,
 * - the synthesis is the impulse card read through the chosen theme,
 * - the shared reflection question comes from the impulse card.
 */
export function composeReading(
  pack: ContentPack,
  cardIds: readonly CardId[],
  themeId: ThemeId,
  locale: Locale,
): ReadingContent {
  const theme = getTheme(pack, resolveTheme(pack, themeId));
  const positions = POSITIONS.map((position, i) => {
    const card = getCard(pack, cardIds[i] as CardId);
    return {
      position,
      positionLabel: pack.positionLabels[position][locale],
      cardId: card.id,
      cardOrder: card.order,
      cardTitle: card.title[locale],
      essence: card.essence[locale],
      text: card.positions[position][locale],
    };
  });
  const impulseCard = getCard(pack, cardIds[2] as CardId);
  const synthesis = impulseCard.themes[theme.id]?.[locale];
  if (!synthesis) throw new Error(`Missing ${theme.id} text for ${impulseCard.id}`);
  return {
    themeLabel: theme.label[locale],
    intro: theme.readingIntro[locale],
    positions,
    synthesisTitle: impulseCard.title[locale],
    synthesis,
    reflection: impulseCard.reflection[locale],
  };
}

/** Content of a draft in any spread. Spreads other than the classic one need the module tables. */
export function composeDraft(pack: ContentPack, draft: Pick<ReadingDraft, 'spreadId' | 'cardIds' | 'themeId' | 'past'>, locale: Locale, texts: SpreadTexts = {}): ReadingContent {
  const spread = getSpread(draft.spreadId);
  if (spread.id === CLASSIC_SPREAD) return composeReading(pack, draft.cardIds, draft.themeId, locale);
  return composeSpread(pack, spread, draft, locale, texts);
}

export function finalizeReading(pack: ContentPack, draft: ReadingDraft, locale: Locale, clock: Clock, texts: SpreadTexts = {}): Reading {
  if (!isFullyRevealed(draft)) throw new Error('Reveal all cards before saving');
  const spread = getSpread(draft.spreadId);
  if (spread.id !== CLASSIC_SPREAD) {
    return {
      id: draft.id,
      deckId: draft.deckId,
      themeId: draft.themeId,
      cardIds: [...draft.cardIds],
      spreadId: spread.id,
      roles: [...spread.roles],
      locale,
      contentVersion: pack.version,
      content: composeSpread(pack, spread, draft, locale, texts),
      createdAt: clock.now().toISOString(),
      dateKey: localDateKey(clock.now()),
      note: '',
    };
  }
  // The classic spread keeps the record shape of 0.2 (no spreadId, no roles).
  return {
    id: draft.id,
    deckId: draft.deckId,
    themeId: draft.themeId,
    cardIds: draft.cardIds,
    locale,
    contentVersion: pack.version,
    content: composeReading(pack, draft.cardIds, draft.themeId, locale),
    createdAt: clock.now().toISOString(),
    dateKey: localDateKey(clock.now()),
    note: '',
  };
}

/* ------------------------------------------------------------- Collection */

/** Collection is derived, never stored separately: a card counts once, however often it appears. */
export function deriveCollection(dailies: readonly DailyRecord[], readings: readonly Reading[]): Map<CardId, CollectionEntry> {
  const out = new Map<CardId, CollectionEntry>();
  const touch = (cardId: CardId, at: string) => {
    const prev = out.get(cardId);
    if (!prev) out.set(cardId, { cardId, firstSeenAt: at, appearances: 1 });
    else out.set(cardId, { cardId, firstSeenAt: at < prev.firstSeenAt ? at : prev.firstSeenAt, appearances: prev.appearances + 1 });
  };
  for (const d of dailies) touch(d.cardId, d.revealedAt);
  for (const r of readings) for (const id of r.cardIds) touch(id, r.createdAt);
  return out;
}

export type HistoryItem =
  | { kind: 'daily'; at: string; record: DailyRecord }
  | { kind: 'reading'; at: string; reading: Reading };

/** Chronological history, newest first. */
export function buildHistory(dailies: readonly DailyRecord[], readings: readonly Reading[]): HistoryItem[] {
  const items: HistoryItem[] = [
    ...dailies.map((record) => ({ kind: 'daily' as const, at: record.revealedAt, record })),
    ...readings.map((reading) => ({ kind: 'reading' as const, at: reading.createdAt, reading })),
  ];
  return items.sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0));
}

/** Most recent daily card before the given day (for "no repeat on consecutive days"). */
export function previousDailyCard(dailies: readonly DailyRecord[], beforeKey: string): CardId | null {
  let best: DailyRecord | null = null;
  for (const d of dailies) if (d.dateKey < beforeKey && (!best || d.dateKey > best.dateKey)) best = d;
  return best?.cardId ?? null;
}

/* Days of the journey: see progress.ts (derived from all counting facts, V03.2). */

export interface JourneyPosition {
  /** 1-based day of the journey (≥ 1). */
  day: number;
  /** 1-based round through the 21 stations of the Fool's journey. */
  round: number;
  /** 0 outer path (I–VII), 1 inner path (VIII–XIV), 2 higher path (XV–XXI). */
  path: 0 | 1 | 2;
  /** 1-based station within the current path of seven. */
  station: number;
}

/**
 * Places a journey day on the traditional three rows of seven of the Fool's journey.
 * Purely symbolic and monotonic: every day of use moves one station on, pauses move nothing.
 */
export function journeyPosition(day: number): JourneyPosition {
  const d = Math.max(1, Math.floor(day));
  const inRound = (d - 1) % 21;
  return { day: d, round: Math.floor((d - 1) / 21) + 1, path: Math.floor(inRound / 7) as 0 | 1 | 2, station: (inRound % 7) + 1 };
}
