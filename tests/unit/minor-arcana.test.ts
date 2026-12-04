/**
 * Minor arcana, foundation (KA2): the list in core, looking up any card, the module structure,
 * drawing with and without the minor texts, and backups of format 1 and 2.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { allCardIds, cardFace, cardLabel, storedCardLabel } from '../../src/content/cards-any.ts';
import { CONTENT, drawableIds, findCard, getCard } from '../../src/content/index.ts';
import { findMinor, MINOR_CARDS, MINOR_SUITS, minorsOfSuit } from '../../src/content/minor.ts';
import {
  MINOR_MODULES,
  minorDailyKeys,
  minorDailyModuleId,
  minorKeys,
  minorModuleId,
  minorShadowKeys,
  withMinors,
} from '../../src/content/modules/minor-keys.ts';
import type { LoadedModules, TextTable } from '../../src/content/modules/registry.ts';
import { MODULE_RULES, validateModule } from '../../src/content/modules/validate.ts';
import { createDraft } from '../../src/domain/oracle.ts';
import { cardLevel, cardEncounters } from '../../src/domain/progress.ts';
import { seededRng } from '../../src/domain/random.ts';
import { drawSpread, getSpread, roleText } from '../../src/domain/spreads.ts';
import { BACKUP_FORMAT_VERSION, createBackup, parseBackup, restoreCatalog, serializeBackup } from '../../src/platform/storage/backup.ts';
import type { Snapshot } from '../../src/platform/storage/repository.ts';
import frozen from '../fixtures/backup-f1-s2.json';

const root = join(import.meta.dirname, '..', '..');

/** A plain table that satisfies the structure: every key of a suit with a short text. */
function fakeTable(keys: readonly string[], locale: 'de' | 'en'): TextTable {
  return Object.fromEntries(
    keys.map((k, i) => {
      if (k.startsWith('keywords.')) return [k, locale === 'de' ? 'Gefühl · Fluss · Nähe' : 'Feeling · Flow · Closeness'];
      if (k.startsWith('reflection.')) return [k, locale === 'de' ? `Was berührt mich heute (${k})?` : `What moves me today (${k})?`];
      if (k.startsWith('image.')) return [k, locale === 'de' ? `Ein Kelch steht am Ufer (${k}). Das Wasser ist still.` : `A cup stands on the shore (${k}). The water is still.`];
      return [k, locale === 'de' ? `Satz ${i} zu ${k}. Er bleibt bei dir.` : `Sentence ${i} on ${k}. It stays with you.`];
    }),
  );
}

function modulesFor(suits: readonly (typeof MINOR_SUITS)[number][], locale: 'de' | 'en' = 'de', daily = true): LoadedModules {
  const out: Record<string, TextTable> = {};
  for (const s of suits) {
    out[minorModuleId(s)] = fakeTable(minorKeys(s), locale);
    if (daily) out[minorDailyModuleId(s)] = fakeTable(minorDailyKeys(s), locale);
  }
  return out as LoadedModules;
}

describe('minor arcana in core', () => {
  it('lists 56 cards, 14 per suit, with stable ids, assets and built titles', () => {
    expect(MINOR_CARDS).toHaveLength(56);
    for (const s of MINOR_SUITS) expect(minorsOfSuit(s)).toHaveLength(14);
    expect(new Set(MINOR_CARDS.map((c) => c.id)).size).toBe(56);
    expect(findMinor('cups-02')?.title).toEqual({ de: 'Zwei der Kelche', en: 'Two of Cups' });
    expect(findMinor('swords-queen')?.title).toEqual({ de: 'Königin der Schwerter', en: 'Queen of Swords' });
    expect(findMinor('coins-knight')?.title).toEqual({ de: 'Ritter der Münzen', en: 'Knight of Pentacles' });
    expect(findMinor('wands-01')?.title.de).toBe('Ass der Stäbe');
    expect(findMinor('coins-king')).toMatchObject({ rank: 14, order: 14, assetId: 'card-coins-king' });
    // The ids never collide with a major and never reach the list of the journey.
    expect(CONTENT.cards).toHaveLength(22);
    expect(CONTENT.cards.some((c) => findMinor(c.id))).toBe(false);
  });

  it('has a picture and a thumbnail for each of the 56', () => {
    for (const c of MINOR_CARDS) {
      expect(existsSync(join(root, 'public', 'cards', `${c.assetId}.webp`)), c.assetId).toBe(true);
      expect(existsSync(join(root, 'public', 'cards', 'thumbs', `${c.assetId}.webp`)), c.assetId).toBe(true);
    }
  });

  it('looks up the face of any of the 78 cards, without a module', () => {
    expect(allCardIds(CONTENT)).toHaveLength(78);
    expect(cardFace(CONTENT, 'major-06-lovers')?.title.en).toBe('The Lovers');
    expect(cardFace(CONTENT, 'cups-02')).toMatchObject({ suit: 'cups', rank: 2, assetId: 'card-cups-02' });
    expect(cardFace(CONTENT, 'nonsense')).toBeUndefined();
    expect(cardLabel(cardFace(CONTENT, 'major-06-lovers')!, 'en')).toBe('VI · The Lovers');
    expect(cardLabel(cardFace(CONTENT, 'cups-02')!, 'de')).toBe('Zwei der Kelche');
    expect(storedCardLabel('cups-10', 10, 'Zehn der Kelche')).toBe('Zehn der Kelche');
    expect(storedCardLabel('major-10-wheel', 10, 'Rad des Schicksals')).toBe('X · Rad des Schicksals');
    // Texts exist only once the modules are loaded.
    expect(findCard(CONTENT, 'cups-02')).toBeUndefined();
  });
});

describe('minor texts and the deck to draw from', () => {
  it('a suit joins the deck only with its stage 1 and stage 2 modules', () => {
    expect(withMinors(CONTENT, {})).toBe(CONTENT);
    expect(withMinors(CONTENT, modulesFor(['cups'], 'de', false)).minor).toBeUndefined();
    const pack = withMinors(CONTENT, modulesFor(['cups', 'coins']));
    expect(pack.minor).toHaveLength(28);
    expect(pack.cards).toHaveLength(22);
    expect(drawableIds(pack)).toHaveLength(50);
    const two = getCard(pack, 'cups-02');
    expect(two.title.de).toBe('Zwei der Kelche');
    expect(two.essence.de).toContain('essence.cups-02');
    expect(two.themes.love?.de).toContain('theme.love.cups-02');
    expect(roleText(pack, undefined, 'possibility', 'cups-02', 'de')).toContain('role.possibility.cups-02');
    expect(roleText(pack, undefined, 'situation', 'cups-02', 'de')).toContain('role.situation.cups-02');
  });

  it('draws from the 22 majors alone when no minor module is there (fallback)', () => {
    for (let seed = 1; seed <= 40; seed++) {
      const d = drawSpread(CONTENT, getSpread('life-arc-7'), seededRng(seed));
      expect(d.cardIds.every((id) => CONTENT.cards.some((c) => c.id === id))).toBe(true);
      expect(createDraft(CONTENT, 'self', { now: () => new Date('2026-12-05T10:00:00') }, seededRng(seed)).cardIds.every((id) => !findMinor(id))).toBe(true);
    }
  });

  it('draws minors once all four suits are loaded, still never a card twice', () => {
    const pack = withMinors(CONTENT, modulesFor(MINOR_SUITS));
    expect(drawableIds(pack)).toHaveLength(78);
    let minors = 0;
    for (let seed = 1; seed <= 60; seed++) {
      const d = drawSpread(pack, getSpread('life-arc-7'), seededRng(seed));
      expect(new Set(d.cardIds).size).toBe(7);
      minors += d.cardIds.filter((id) => findMinor(id)).length;
    }
    // 56 of 78 cards are minors: most drawn cards are.
    expect(minors).toBeGreaterThan(200);
  });

  it('the modules a minor needs are the eight of stage 1 and 2', () => {
    expect(MINOR_MODULES).toEqual(['minor-cups', 'minor-daily-cups', 'minor-wands', 'minor-daily-wands', 'minor-swords', 'minor-daily-swords', 'minor-coins', 'minor-daily-coins']);
    expect(minorKeys('cups')).toHaveLength(14 * 11);
    expect(minorDailyKeys('cups')).toHaveLength(14 * 8);
    expect(minorShadowKeys()).toHaveLength(56 * 8);
  });

  it('a minor is discovered, never higher: levels come with stage 3', () => {
    const daily = (dateKey: string, cardId: string) => ({ dateKey, cardId, themeId: 'self', note: 'x', revealedAt: `${dateKey}T08:00:00.000Z` }) as never;
    const facts = { dailies: [daily('2026-12-01', 'cups-02'), daily('2026-12-02', 'cups-02'), daily('2026-12-03', 'cups-02'), daily('2026-12-04', 'cups-02')], readings: [] };
    expect(cardLevel(cardEncounters(facts).get('cups-02'))).toBe(1);
    const major = { dailies: facts.dailies.map((d) => ({ ...(d as object), cardId: 'major-00-fool' }) as never), readings: [] };
    expect(cardLevel(cardEncounters(major).get('major-00-fool'))).toBe(4);
  });
});

describe('content gate for the minor modules', () => {
  const both = (keys: string[]) => ({ de: fakeTable(keys, 'de'), en: fakeTable(keys, 'en') });

  it('accepts a complete suit and names what is missing or forbidden', () => {
    expect(validateModule('minor-cups', MODULE_RULES['minor-cups'], CONTENT, both(minorKeys('cups'))).errors).toEqual([]);
    expect(validateModule('minor-daily-cups', MODULE_RULES['minor-daily-cups'], CONTENT, both(minorDailyKeys('cups'))).errors).toEqual([]);

    const tables = both(minorKeys('wands'));
    delete (tables.de as Record<string, string>)['essence.wands-03'];
    (tables.en as Record<string, string>)['image.wands-05'] = 'A man holds five wands. The dust rises.';
    (tables.de as Record<string, string>)['keywords.wands-01'] = 'Funke · Mut';
    (tables.de as Record<string, string>)['role.possibility.wands-02'] = 'Du wirst bald aufbrechen.';
    const errors = validateModule('minor-wands', MODULE_RULES['minor-wands'], CONTENT, tables).errors.join('\n');
    expect(errors).toContain('missing essence.wands-03');
    expect(errors).toContain('image.wands-05: forbidden phrasing');
    expect(errors).toContain('keywords.wands-01: expected 3 parts');
    expect(errors).toContain('role.possibility.wands-02: forbidden phrasing');
  });

  it('keeps candles and fire out of the rituals of stage 2', () => {
    const tables = both(minorDailyKeys('swords'));
    (tables.de as Record<string, string>)['ritual.swords-09'] = 'Zünde eine Kerze an und atme.';
    expect(validateModule('minor-daily-swords', MODULE_RULES['minor-daily-swords'], CONTENT, tables).errors.join('\n')).toContain('ritual.swords-09: forbidden phrasing');
  });
});

describe('backups with the minor arcana (format 2)', () => {
  const empty: Snapshot = { settings: null, profile: null, dailies: [], readings: [], draft: null, personal: null, entitlements: null, journal: [], events: [], favorites: [], seen: [], skippedCorrupt: 0 };
  const opts = { appVersion: '0.9.3', createdAt: '2026-12-05T10:00:00.000Z', includePersonal: false };
  const parse = (text: string) => parseBackup(text, { catalog: restoreCatalog(CONTENT), locale: 'de' });

  it('knows all 78 cards when restoring', () => {
    expect(restoreCatalog(CONTENT).cardIds.size).toBe(78);
  });

  it('restores an old backup of format 1 unchanged', () => {
    const parsed = parse(JSON.stringify(frozen));
    expect(parsed.ok).toBe(true);
    if (parsed.ok) expect(parsed.skippedTotal).toBe(0);
  });

  it('writes format 2 and restores a reading and a day with minors', () => {
    const reading = {
      ...(frozen as { stores: { readings: Array<Record<string, unknown>> } }).stores.readings[0],
    } as Record<string, unknown> & { content: { positions: Array<Record<string, unknown>> }; cardIds: string[] };
    const ids = ['cups-02', 'major-17-star', 'coins-queen'];
    const withMinor = {
      ...reading,
      id: 'r-minor',
      cardIds: ids,
      content: { ...reading.content, positions: reading.content.positions.map((p, i) => ({ ...p, cardId: ids[i], cardOrder: [2, 17, 13][i] })) },
    };
    const file = createBackup({ ...empty, readings: [withMinor as never] }, opts);
    expect(file.formatVersion).toBe(2);
    expect(BACKUP_FORMAT_VERSION).toBe(2);
    const parsed = parse(serializeBackup(file));
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.skippedTotal).toBe(0);
    expect(parsed.data.readings[0]?.cardIds).toEqual(ids);
  });

  it('an app that knows only format 1 refuses a new backup as newer (clear message, nothing skipped)', () => {
    // The check of 0.9.3: formatVersion above its own (1) is "newer". A new file is above it.
    const file = createBackup(empty, opts);
    expect(file.formatVersion > 1).toBe(true);
    // And this app refuses a file of a later format in the same way.
    expect(parse(JSON.stringify({ ...file, formatVersion: 3 }))).toEqual({ ok: false, problem: 'newer' });
  });
});
