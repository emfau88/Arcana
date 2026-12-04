/**
 * Builds the keys of the content module `shadow` (0.9.3, PREMIUM_PLAN §5): the shadow of the
 * daily card per archetype × card, key `shadow.<archetypeId>.<cardId>` (`shadowKey` in
 * domain/shadow.ts). Same card order as the lens table (deck order of core).
 */
import type { ArchetypeId } from '../../domain/types.ts';
import { LENS_CARD_IDS } from './lens-keys.ts';
import type { TextTable } from './registry.ts';

/** One list of 22 texts (deck order) per archetype → flat text table. Throws on a wrong count. */
export function shadowTable(byArchetype: Readonly<Record<ArchetypeId, readonly string[]>>): TextTable {
  const out: Record<string, string> = {};
  for (const [archetypeId, list] of Object.entries(byArchetype)) {
    if (list.length !== LENS_CARD_IDS.length) throw new Error(`shadow.${archetypeId}: ${list.length} texts, expected ${LENS_CARD_IDS.length}`);
    list.forEach((t, i) => {
      out[`shadow.${archetypeId}.${LENS_CARD_IDS[i]}`] = t;
    });
  }
  return out;
}
