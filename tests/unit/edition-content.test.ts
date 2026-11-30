import { describe, expect, it } from 'vitest';
import { editionKeys, pairId, pairIds } from '../../src/content/modules/edition-keys.ts';
import { loadModule } from '../../src/content/modules/registry.ts';
import { FORBIDDEN_OTHERS } from '../../src/content/modules/validate.ts';

describe('edition content (V08.1)', () => {
  it('has 36 unordered pairs and a stable pair id', () => {
    expect(pairIds()).toHaveLength(36);
    expect(pairId('sage', 'seeker')).toBe('seeker.sage');
    expect(pairId('seeker', 'sage')).toBe('seeker.sage');
    expect(pairId('renewer', 'renewer')).toBe('renewer.renewer');
  });

  it('every key has a text in both languages', async () => {
    for (const locale of ['de', 'en'] as const) {
      const t = await loadModule('edition', locale);
      for (const k of editionKeys()) expect(t[k], `${locale} ${k}`).toBeTruthy();
    }
  });

  it('rejects statements about the inner life of another person', () => {
    const hit = (s: string) => FORBIDDEN_OTHERS.some((f) => f.test(s));
    expect(hit('Die andere Person denkt oft an dich.')).toBe(true);
    expect(hit('Insgeheim wünscht sich das Gegenüber mehr Nähe.')).toBe(true);
    expect(hit('The other person secretly wants more.')).toBe(true);
    expect(hit('Das eine Muster hält, das andere verändert.')).toBe(false);
    expect(hit('One pattern holds, the other changes.')).toBe(false);
  });
});
