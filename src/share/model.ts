/**
 * Share models (V04.7, PRODUCT_SYSTEMS J, IA §6 data classes). Each template has its own model
 * that is built only from published content and an archetype id or a number, never from the
 * profile or the personal record.
 * Answers, scores, notes and the birth date cannot be part of a model: the types have no such
 * fields, a type-level check below fails the build if one is added, and a unit test checks the
 * runtime objects against a whitelist.
 */
import type { MinorSuit } from '../content/minor.ts';
import type { ContentPack } from '../content/schema.ts';
import type { LexiconSymbolId } from '../content/symbols.ts';
import type { MoonPhaseId } from '../domain/moon.ts';
import type { LifeNumber } from '../domain/numerology.ts';
import type { ArchetypeId, CardId, Locale } from '../domain/types.ts';

export type ShareFormat = 'story' | 'feed';
export const SHARE_SIZE: Readonly<Record<ShareFormat, { width: number; height: number }>> = {
  story: { width: 1080, height: 1920 },
  feed: { width: 1080, height: 1350 },
};

/** J2 archetype card: portrait, name, essence, three strengths. */
export interface ArchetypeShareModel {
  readonly template: 'archetype';
  readonly archetypeId: ArchetypeId;
  readonly locale: Locale;
  readonly name: string;
  readonly essence: string;
  readonly strengths: readonly [string, string, string];
}

/**
 * J4 life path number (V06.6): the number, its keywords as its name, its essence. The birth date
 * and the calculation never reach it: the number alone does not reveal the date.
 */
export interface LifeNumberShareModel {
  readonly template: 'life-number';
  readonly number: LifeNumber;
  readonly locale: Locale;
  /** "Lebenszahl" or "Lebenszahl · Meisterzahl". */
  readonly label: string;
  readonly name: string;
  readonly essence: string;
}

/**
 * J1 daily card (V07.1): card art, name, keywords and essence of the card, optionally the day
 * without the year. Built from the card id and the day only, never from the stored record (which
 * also holds the note, F-06).
 */
export interface DayCardShareModel {
  readonly template: 'day';
  readonly cardId: CardId;
  readonly assetId: string;
  /**
   * The numeral in the medallion of the card frame ('II'), as the app draws it over the art. For a
   * minor its number 1–10, for a court card '' (KA7).
   */
  readonly numeral: string;
  /** A minor: the sign of its suit beside the number, or alone on a court card (E25); null for a major. */
  readonly suit: MinorSuit | null;
  readonly locale: Locale;
  /** "Meine Tageskarte". */
  readonly label: string;
  /** "29. November" without the year, or '' when the person leaves the date out. */
  readonly date: string;
  readonly name: string;
  readonly keywords: string;
  readonly essence: string;
}

/**
 * J3 angel number or symbol (V07.1): the sign, its name, a short meaning (the first sentence of the
 * published meaning, which names the tradition) and the reflection question. Encounters, places and
 * notes never reach it.
 */
export interface SignShareModel {
  readonly template: 'angel' | 'symbol';
  /** Curated sequence ('111') or lexicon symbol ('eye'). */
  readonly signId: string;
  /** As shown in the medallion ('11:11', '111'); '' for a symbol, whose picture is drawn instead. */
  readonly display: string;
  readonly locale: Locale;
  /** "Engelszahl · symbolische Deutung". */
  readonly label: string;
  readonly name: string;
  readonly meaning: string;
  readonly question: string;
}

/**
 * J6 moon phase (0.9.0 Bulk 5): the phase drawn in its typical look, its name and the first
 * sentence of its meaning, which names the tradition. Only the phase leaves the app: no date, no
 * intention, no reflection, no note.
 */
export interface MoonShareModel {
  readonly template: 'moon';
  readonly phase: MoonPhaseId;
  /** South of the tropics the moon is drawn upside down, as it is seen there (S-98). */
  readonly south: boolean;
  readonly locale: Locale;
  /** "Mondphase · symbolische Deutung". */
  readonly label: string;
  readonly name: string;
  readonly meaning: string;
}

/** Row labels of the journey and Ex Libris cards (UI text, the same for everyone). */
export interface ShareRowLabels {
  readonly day: string;
  readonly station: string;
  readonly archetype: string;
  readonly symbol: string;
  readonly lifeNumber: string;
  /** Title of the Ex Libris card ("Ex Libris"). */
  readonly exLibris: string;
}

/**
 * J5 journey day (V07.1): the day of the journey, today's station, the main archetype and, from day
 * 10, the personal symbol. Counted from stored facts, never from texts the person wrote.
 */
export interface JourneyShareModel {
  readonly template: 'journey';
  readonly locale: Locale;
  readonly label: string;
  readonly day: number;
  /** "XII · Der Gehängte". */
  readonly station: string;
  readonly archetype: string | null;
  readonly symbolId: LexiconSymbolId | null;
  readonly symbolName: string | null;
  readonly labels: ShareRowLabels;
}

/**
 * J5 Ex Libris (V07.1, D-76): archetype, personal symbol, journey day and of the numbers only the
 * life path number. Never the birthday number or the personal year: together with the life path
 * number they would narrow down the date of birth.
 */
export interface ExLibrisShareModel {
  readonly template: 'ex-libris';
  readonly locale: Locale;
  readonly label: string;
  readonly day: number;
  readonly archetype: string | null;
  readonly lifeNumber: LifeNumber | null;
  readonly symbolId: LexiconSymbolId | null;
  readonly symbolName: string | null;
  readonly labels: ShareRowLabels;
}

/** Every share model (J6 since 0.9.0). */
export type ShareModel = ArchetypeShareModel | LifeNumberShareModel | DayCardShareModel | SignShareModel | JourneyShareModel | ExLibrisShareModel | MoonShareModel;

/** Fields that must never reach a share image (IA §6: private class). */
export type PrivateField =
  | 'answers'
  | 'scores'
  | 'note'
  | 'notes'
  | 'notedAt'
  | 'birthDate'
  | 'birthdayNumber'
  | 'personalYear'
  | 'profile'
  | 'personal'
  | 'journal'
  | 'text'
  | 'place'
  | 'secondaryArchetypeId';

/** Compile-time guard for one model: a private field makes it `never`. */
export type NoPrivateFields<T> = Extract<keyof T, PrivateField> extends never ? true : never;
/** Members of a model union that carry a private field (`never` when all are safe). */
type Leaky<T> = T extends unknown ? (Extract<keyof T, PrivateField> extends never ? never : T) : never;
/** The guard over every member of the union (`keyof` of a union would only see shared keys). */
export type EveryModelPrivateSafe<T> = [Leaky<T>] extends [never] ? true : never;
/** Adding a private field to any share model breaks the build. */
export const SHARE_MODEL_IS_PRIVATE_SAFE: EveryModelPrivateSafe<ShareModel> = true;

/** Keys a share model may carry at runtime (unit test). */
export const SHARE_MODEL_KEYS: Readonly<Record<ShareModel['template'], readonly string[]>> = {
  archetype: ['template', 'archetypeId', 'locale', 'name', 'essence', 'strengths'],
  'life-number': ['template', 'number', 'locale', 'label', 'name', 'essence'],
  day: ['template', 'cardId', 'assetId', 'numeral', 'suit', 'locale', 'label', 'date', 'name', 'keywords', 'essence'],
  angel: ['template', 'signId', 'display', 'locale', 'label', 'name', 'meaning', 'question'],
  symbol: ['template', 'signId', 'display', 'locale', 'label', 'name', 'meaning', 'question'],
  journey: ['template', 'locale', 'label', 'day', 'station', 'archetype', 'symbolId', 'symbolName', 'labels'],
  'ex-libris': ['template', 'locale', 'label', 'day', 'archetype', 'lifeNumber', 'symbolId', 'symbolName', 'labels'],
  moon: ['template', 'phase', 'south', 'locale', 'label', 'name', 'meaning'],
};

/** Keys of the row labels of J5 (unit test). */
export const SHARE_ROW_LABEL_KEYS: readonly (keyof ShareRowLabels)[] = ['day', 'station', 'archetype', 'symbol', 'lifeNumber', 'exLibris'];

/**
 * Builds the archetype card from content only. `text` reads the module `archetypes`
 * (`strength.<id>.<n>`); a missing module gives empty strengths, which the caller must not share.
 */
export function archetypeShareModel(pack: ContentPack, archetypeId: ArchetypeId, locale: Locale, text: (key: string) => string): ArchetypeShareModel {
  const a = pack.archetypes.find((x) => x.id === archetypeId);
  if (!a) throw new Error(`Unknown archetype ${archetypeId}`);
  return {
    template: 'archetype',
    archetypeId,
    locale,
    name: a.name[locale],
    essence: a.essence[locale],
    strengths: [text(`strength.${archetypeId}.1`), text(`strength.${archetypeId}.2`), text(`strength.${archetypeId}.3`)],
  };
}

/**
 * Builds the life path number card from the number and content only. `text` reads the module
 * `numbers` (`number.<n>.keywords|essence`); a missing module gives empty texts.
 */
export function lifeNumberShareModel(n: LifeNumber, locale: Locale, label: string, text: (key: string) => string): LifeNumberShareModel {
  return { template: 'life-number', number: n, locale, label, name: text(`number.${n}.keywords`), essence: text(`number.${n}.essence`) };
}

/** The sentence of a meaning that names what the sign stands for (in DE and EN alike). */
const MEANING_SENTENCE = /traditionell|traditionally|steht\b.*\bfür|stands for/i;

/**
 * The short meaning of J3: the first sentence of a published meaning that says what the sign
 * stands for in the tradition ("Die 111 gilt traditionell als …", "Traditionell steht sie für …").
 * Most meanings open with it; a few open with the form of the number ("Die 1234 ist eine Treppe"),
 * and then the next such sentence is taken. A test checks all 22 sequences and 24 symbols in DE and EN.
 */
export function shortMeaning(text: string): string {
  const sentences = text.trim().match(/[^.!?]+[.!?]+(?=\s|$)/g)?.map((s) => s.trim()) ?? [text.trim()];
  return sentences.find((s) => MEANING_SENTENCE.test(s)) ?? sentences[0]!;
}

/** A model is complete when no text is empty (module loaded). */
export function isComplete(model: ShareModel): boolean {
  const texts = ((): string[] => {
    switch (model.template) {
      case 'archetype':
        return [model.name, model.essence, ...model.strengths];
      case 'life-number':
        return [model.label, model.name, model.essence];
      case 'day':
        return [model.label, model.name, model.keywords, model.essence];
      case 'angel':
      case 'symbol':
        return [model.label, model.name, model.meaning, model.question];
      case 'journey':
        return [model.label, model.station, ...(model.symbolId ? [model.symbolName ?? ''] : [])];
      case 'ex-libris':
        return [model.label, ...(model.symbolId ? [model.symbolName ?? ''] : [])];
      case 'moon':
        return [model.label, model.name, model.meaning];
    }
  })();
  return texts.every((s) => s.trim().length > 0);
}
