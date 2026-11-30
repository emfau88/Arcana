/**
 * Where an offer of the Edition may stand (V08.4, MONETIZATION_CONCEPT §2.3, "Nie"): never between
 * drawing and the message, in a running reading, a ritual, a milestone moment, a review or the
 * backup. The offer parts live in two files; this test pins which screens may place them, and
 * where inside the oracle and "Heute" they stand.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';

const SRC = join(process.cwd(), 'src');
const walk = (dir: string): string[] => readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)]));
const files = walk(SRC).filter((f) => /\.tsx?$/.test(f));
const rel = (f: string) => relative(SRC, f).replace(/\\/g, '/');
const read = (path: string) => readFileSync(join(SRC, path), 'utf8');
const importers = (pattern: RegExp) => files.filter((f) => pattern.test(readFileSync(f, 'utf8'))).map(rel).sort();

/** The source of one top-level function, up to the next top-level declaration. */
function body(source: string, name: string): string {
  const start = source.indexOf(`function ${name}(`);
  expect(start, name).toBeGreaterThan(-1);
  const next = source.slice(start + 1).search(/\n(?:export )?function /);
  return next === -1 ? source.slice(start) : source.slice(start, start + 1 + next);
}

describe('places of the Edition offers', () => {
  it('only these screens place Edition parts', () => {
    expect(importers(/\/edition\/Edition\.tsx'/)).toEqual([
      'app/App.tsx',
      'features/discover/Discover.tsx',
      'features/identity/Identity.tsx',
      'features/onboarding/Onboarding.tsx',
      'features/oracle/Oracle.tsx',
      'features/profile/Profile.tsx',
    ]);
    expect(importers(/EditionHint\.tsx'/)).toEqual(['features/today/Today.tsx']);
  });

  it('none in the milestone moment, the journey, reviews, rituals, the book, the backup or a card page', () => {
    for (const path of [
      'features/journey/MilestoneMoment.tsx',
      'features/journey/JourneyScreens.tsx',
      'features/grimoire/Book.tsx',
      'features/grimoire/Grimoire.tsx',
      'features/profile/Backup.tsx',
      'features/cards/CardLayers.tsx',
      'features/cards/CardStudy.tsx',
    ]) {
      expect(read(path), path).not.toMatch(/edition\.canBuy|Edition(?:Line|Spreads|Teaser|Entry|Hint|Link)|\/me\/edition/);
    }
  });

  it('oracle: at the choice of the spread and after a saved reading, never in a running one', () => {
    const oracle = read('features/oracle/Oracle.tsx');
    expect(body(oracle, 'OracleEntry')).toContain('<EditionSpreads');
    expect(body(oracle, 'SavedReading')).toContain('<EditionLine');
    for (const name of ['DraftReading', 'Spread', 'Interpretation']) expect(body(oracle, name), name).not.toMatch(/Edition/);
  });

  it('"Heute": the hint stands after the message of the day and never beside a milestone moment', () => {
    const today = read('features/today/Today.tsx');
    const hint = today.indexOf('<EditionHint');
    expect(hint).toBeGreaterThan(today.indexOf('today.content.message'));
    expect(hint).toBeGreaterThan(today.indexOf('today.content.ritual'));
    expect(today.slice(hint - 200, hint)).toContain('!moment && hints.edition');
  });
});
