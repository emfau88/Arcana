// @vitest-environment jsdom
/**
 * QG-V07: the head start loads the pictures of the likely first screen, and only those, before the
 * stored state is read. Welcome without a database, the painting of "Heute" with one.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { headStartImages } from '../../src/app/head-start.ts';

const small = (matches: boolean) =>
  vi.stubGlobal('matchMedia', (query: string) => ({ matches, media: query, addEventListener() {}, removeEventListener() {} }));

describe('head start (QG-V07)', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('loads the welcome painting and both card backs on a first launch', () => {
    small(true);
    expect(headStartImages([], '')).toEqual(['/world/bg-welcome-720.webp', '/cards/thumbs/card-back.webp', '/cards/card-back.webp']);
    expect(headStartImages(['someone-else'], '#/today')).toHaveLength(3);
  });

  it('picks the same painting size as the <picture> of the world', () => {
    small(false);
    expect(headStartImages([], '')[0]).toBe('/world/bg-welcome.webp');
    expect(headStartImages(['personal-oracle'], '#/today')).toEqual(['/world/bg-today.webp']);
  });

  it('loads the painting of "Heute" for a returning visit that starts there, and nothing for other addresses', () => {
    small(true);
    for (const hash of ['', '#', '#/', '#/today']) expect(headStartImages(['personal-oracle'], hash)).toEqual(['/world/bg-today-720.webp']);
    for (const hash of ['#/me', '#/grimoire/journal', '#/discover/symbols', '#/todayx']) expect(headStartImages(['personal-oracle'], hash)).toEqual([]);
  });
});
