/**
 * Keys of the content module `moon` (0.9.0 Bulk 2, PRODUCT_SYSTEMS I, CONTENT_MASTERPLAN §3):
 * five texts per phase, two short explanations (astronomy and meaning), the two guided flows and
 * the twelve rituals. Structure only; phases come from `src/domain/moon.ts`, rituals from
 * `src/domain/moon-rituals.ts`.
 */
import { MOON_PHASES, type MoonPhaseId } from '../../domain/moon.ts';
import { MOON_RITUALS } from '../../domain/moon-rituals.ts';
import type { TextTable } from './registry.ts';

export const PHASE_PARTS = ['name', 'keywords', 'meaning', 'question', 'impulse'] as const;
export type PhasePart = (typeof PHASE_PARTS)[number];
export const RITUAL_PARTS = ['title', 'body', 'needs'] as const;
export type RitualPart = (typeof RITUAL_PARTS)[number];

/** Steps of the two flows: three steps and a close; the reflection has a first step for a cycle without intention. */
export const FLOW_KEYS = [
  'flow.intention.1',
  'flow.intention.2',
  'flow.intention.3',
  'flow.intention.close',
  'flow.reflection.1',
  'flow.reflection.1.none',
  'flow.reflection.2',
  'flow.reflection.3',
  'flow.reflection.close',
] as const;
export const ABOUT_KEYS = ['about.astronomy', 'about.symbolic'] as const;

export function moonKeys(): string[] {
  return [
    ...MOON_PHASES.flatMap((p) => PHASE_PARTS.map((part) => `phase.${p}.${part}`)),
    ...ABOUT_KEYS,
    ...FLOW_KEYS,
    ...MOON_RITUALS.flatMap((r) => RITUAL_PARTS.map((part) => `ritual.${r.id}.${part}`)),
  ];
}

export interface MoonTexts {
  phases: Readonly<Record<MoonPhaseId, Readonly<Record<PhasePart, string>>>>;
  about: Readonly<Record<(typeof ABOUT_KEYS)[number], string>>;
  flows: Readonly<Record<(typeof FLOW_KEYS)[number], string>>;
  rituals: Readonly<Record<string, Readonly<Record<RitualPart, string>>>>;
}

/** Builds the flat table from one record per phase and ritual (keeps the text files readable). */
export function moonTable(t: MoonTexts): TextTable {
  const out: Record<string, string> = {};
  for (const p of MOON_PHASES) for (const part of PHASE_PARTS) out[`phase.${p}.${part}`] = t.phases[p][part];
  for (const k of ABOUT_KEYS) out[k] = t.about[k];
  for (const k of FLOW_KEYS) out[k] = t.flows[k];
  for (const [id, r] of Object.entries(t.rituals)) for (const part of RITUAL_PARTS) out[`ritual.${id}.${part}`] = r[part];
  return out;
}
