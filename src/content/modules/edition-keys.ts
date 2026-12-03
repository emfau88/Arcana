/**
 * Keys of the content module `edition` (V08.1, MONETIZATION_CONCEPT §2.2): the texts only the
 * ARCANA Edition shows in full.
 *
 * - Profile depth per archetype: relationship pattern in two parts (part 1 is the free reading
 *   sample, K3), two inner tensions, the deeper text as second voice, a ritual series of three steps.
 * - Pairing ("Zusammenspiel", PRODUCT_SYSTEMS C11): 36 unordered pairs of archetypes. The texts
 *   describe what the two patterns do with each other, never what the other person thinks or
 *   feels (content gate: FORBIDDEN_OTHERS). The lead is the free reading sample (K4).
 * - Numbers (PRODUCT_SYSTEMS G): the challenge of each life path number in full, and how a personal
 *   year colours its months (`yearArc`, shown above the twelve months of the year).
 *
 * The module is loaded on demand and only where a purchase is possible (M6: no dummies).
 */
import { CYCLE_NUMBERS, LIFE_NUMBERS, type CycleNumber, type LifeNumber } from '../../domain/numerology.ts';
import { ARCHETYPE_ORDER, type ArchetypeId } from '../../domain/types.ts';
import type { TextTable } from './registry.ts';

export interface DepthTexts {
  /** Relationship pattern: [reading sample, rest]. */
  relation: readonly [string, string];
  tensions: readonly [string, string];
  /** The deeper text when this archetype is someone's second voice. */
  complementDeep: string;
  /** Ritual series: three steps that build on each other. */
  rituals: readonly [string, string, string];
}

export interface PairTexts {
  title: string;
  /** Free reading sample. */
  lead: string;
  gift: string;
  friction: string;
  /** 0.9.3: what helps this pair, two or three sentences. */
  help: string;
  question: string;
}

export interface NumberTexts {
  challengeDeep: Readonly<Record<LifeNumber, string>>;
  yearArc: Readonly<Record<CycleNumber, string>>;
}

export const PAIR_PARTS = ['title', 'lead', 'gift', 'friction', 'help', 'question'] as const;
export type PairPart = (typeof PAIR_PARTS)[number];

/** Stable id of an unordered pair: the archetype that comes first in ARCHETYPE_ORDER leads. */
export function pairId(a: ArchetypeId, b: ArchetypeId): string {
  const [x, y] = ARCHETYPE_ORDER.indexOf(a) <= ARCHETYPE_ORDER.indexOf(b) ? [a, b] : [b, a];
  return `${x}.${y}`;
}

/** All 36 pair ids, including an archetype with itself. */
export function pairIds(): string[] {
  const ids: string[] = [];
  ARCHETYPE_ORDER.forEach((a, i) => ARCHETYPE_ORDER.slice(i).forEach((b) => ids.push(`${a}.${b}`)));
  return ids;
}

export function editionTable(depth: Readonly<Record<ArchetypeId, DepthTexts>>, pairs: Readonly<Record<string, PairTexts>>, numbers: NumberTexts): TextTable {
  const out: Record<string, string> = {};
  for (const id of ARCHETYPE_ORDER) {
    const d = depth[id];
    d.relation.forEach((s, i) => (out[`relation.${id}.${i + 1}`] = s));
    d.tensions.forEach((s, i) => (out[`tension.${id}.${i + 1}`] = s));
    out[`complementDeep.${id}`] = d.complementDeep;
    d.rituals.forEach((s, i) => (out[`ritual.${id}.${i + 1}`] = s));
  }
  for (const [id, p] of Object.entries(pairs)) for (const part of PAIR_PARTS) out[`pair.${id}.${part}`] = p[part];
  for (const n of LIFE_NUMBERS) out[`challengeDeep.${n}`] = numbers.challengeDeep[n];
  for (const n of CYCLE_NUMBERS) out[`yearArc.${n}`] = numbers.yearArc[n];
  return out;
}

/** Every key the module must contain (content gate). */
export function editionKeys(): string[] {
  const keys: string[] = [];
  for (const id of ARCHETYPE_ORDER) {
    keys.push(`relation.${id}.1`, `relation.${id}.2`, `tension.${id}.1`, `tension.${id}.2`, `complementDeep.${id}`);
    for (const n of [1, 2, 3]) keys.push(`ritual.${id}.${n}`);
  }
  for (const id of pairIds()) for (const part of PAIR_PARTS) keys.push(`pair.${id}.${part}`);
  for (const n of LIFE_NUMBERS) keys.push(`challengeDeep.${n}`);
  for (const n of CYCLE_NUMBERS) keys.push(`yearArc.${n}`);
  return keys;
}
