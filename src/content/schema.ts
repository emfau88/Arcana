import type { ArchetypeId, Locale, PositionId, RoleId, ThemeId } from '../domain/types.ts';
import type { MinorSuit } from './minor.ts';

/** Every user-facing text exists in all locales. The validator enforces it. */
export type Localized = Readonly<Record<Locale, string>>;

/** Visual/semantic tone of a card. Used for art direction and for a varied deck. */
export type CardTone = 'light' | 'twilight' | 'shadow';

/**
 * What every screen needs to show any of the 78 cards (KA2): picture, title, numeral, tone.
 * Known from core for every card id, also before a text module is loaded.
 */
export interface CardFace {
  id: string;
  /** Major: the traditional number 0–21. Minor: its rank 1–14 (ace … king, MINOR_ARCANA_PLAN §3.4). */
  order: number;
  assetId: string;
  tone: CardTone;
  title: Localized;
  /** Minor arcana only (KA2); a major has neither. */
  suit?: MinorSuit;
  rank?: number;
}

export interface CardContent extends CardFace {
  /** Stable id, never renamed silently. */
  id: string;
  deckId: string;
  /** Traditional major-arcana number (0–21); a minor's rank (1–14). Rendered by the UI, never baked into art. */
  order: number;
  assetId: string;
  tone: CardTone;
  title: Localized;
  /** One-line core meaning. */
  essence: Localized;
  /** Theme-specific message (2–4 sentences). Partial in G1, complete for P0. */
  themes: Readonly<Partial<Record<ThemeId, Localized>>>;
  /** Position impulses for the three-card spread. */
  positions: Readonly<Record<PositionId, Localized>>;
  reflection: Localized;
  ritual: Localized;
  /**
   * Minor arcana (KA2): their three key words and the spread roles R4–R8 come with their module
   * (a major keeps them in keywords.ts and cards-deep). A minor's texts are bound to the locale
   * its modules were loaded in (see `withMinors`).
   */
  keywords?: Localized;
  roles?: Readonly<Partial<Record<RoleId, Localized>>>;
}

export interface ThemeContent {
  id: ThemeId;
  label: Localized;
  description: Localized;
  /** Framing sentence at the top of a three-card reading. */
  readingIntro: Localized;
}

export interface ArchetypeContent {
  id: ArchetypeId;
  name: Localized;
  essence: Localized;
  strength: Localized;
  /** Phrased as an open question, never as a verdict. */
  shadow: Localized;
  growth: Localized;
  reflection: Localized;
  /** Short personal lens shown with the daily card. */
  lens: Localized;
}

/** Texts: module `identity`, key `question.<questionId>.<answerId>`. */
export interface AnswerContent {
  id: string;
  /** Explicit weights: primary +2, secondary +1 (see domain/archetypes.ts). */
  primary: ArchetypeId;
  secondary: ArchetypeId;
}

/** Texts: module `identity`, key `question.<questionId>.prompt`. */
export interface QuestionContent {
  id: string;
  answers: readonly AnswerContent[];
}

export interface ContentPack {
  /** Content version is stored with every record so history is never rewritten. */
  version: string;
  deckId: string;
  /** Target deck size of the P0 product. */
  targetDeckSize: number;
  /** Themes that have content in this pack (subset of all six while in G1). */
  availableThemes: readonly ThemeId[];
  defaultTheme: ThemeId;
  /** The 22 major arcana. Journey, lens, shadow, resonance and the number card are built on them. */
  cards: readonly CardContent[];
  /**
   * Minor arcana whose text modules are loaded in the current locale (KA2, `withMinors`). Missing
   * or empty: only the majors are drawn. Never part of the stored content of a record.
   */
  minor?: readonly CardContent[];
  themes: readonly ThemeContent[];
  archetypes: readonly ArchetypeContent[];
  questions: readonly QuestionContent[];
  positionLabels: Readonly<Record<PositionId, Localized>>;
}
