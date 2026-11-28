/**
 * Share models (V04.7, PRODUCT_SYSTEMS J, IA §6 data classes). Each template has its own model
 * that is built only from published content and an archetype id or a number, never from the
 * profile or the personal record.
 * Answers, scores, notes and the birth date cannot be part of a model: the types have no such
 * fields, a type-level check below fails the build if one is added, and a unit test checks the
 * runtime objects against a whitelist.
 */
import type { ContentPack } from '../content/schema.ts';
import type { LifeNumber } from '../domain/numerology.ts';
import type { ArchetypeId, Locale } from '../domain/types.ts';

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

/** Every share model (J1, J3, J5, J6 join in V07.1). */
export type ShareModel = ArchetypeShareModel | LifeNumberShareModel;

/** Fields that must never reach a share image (IA §6: private class). */
export type PrivateField = 'answers' | 'scores' | 'note' | 'notes' | 'birthDate' | 'profile' | 'journal' | 'secondaryArchetypeId';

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
};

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

/** A model is complete when no text is empty (module loaded). */
export function isComplete(model: ShareModel): boolean {
  const texts = model.template === 'archetype' ? [model.name, model.essence, ...model.strengths] : [model.label, model.name, model.essence];
  return texts.every((s) => s.trim().length > 0);
}
