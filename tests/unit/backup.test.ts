import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { describe, expect, it } from 'vitest';
import { CONTENT } from '../../src/content/index.ts';
import { backupFileName, createBackup, MAX_BACKUP_BYTES, parseBackup as parseWith, restoreCatalog, serializeBackup, type BackupFile } from '../../src/platform/storage/backup.ts';
import { IndexedDbRepository } from '../../src/platform/storage/indexeddb.ts';
import { SCHEMA_VERSION, type Snapshot } from '../../src/platform/storage/repository.ts';
import full from '../fixtures/db-v1-full.json';
import frozen from '../fixtures/backup-f1-s2.json';

/** A device with everything: the frozen v0.2 data set plus one record in every v2 store. */
async function deviceWithData(): Promise<IndexedDbRepository> {
  const repo = new IndexedDbRepository({ factory: new IDBFactory(), name: 'backup-src' });
  await repo.open();
  await repo.putSettings(full.kv.settings as never);
  await repo.putProfile(full.kv.profile as never);
  await repo.putDraft(full.kv.draft as never);
  for (const d of full.daily) await repo.addDailyIfAbsent(d as never);
  for (const r of full.readings) await repo.saveReading(r as never);
  await repo.putPersonal({ birthDate: '1990-01-01', savedAt: '2026-11-26T20:00:00.000Z' });
  await repo.putEntitlements({ rights: ['core.daily'], checkedAt: '2026-11-26T20:00:00.000Z' });
  await repo.putJournalEntry({ id: 'j1', kind: 'study', dateKey: '2026-11-26', text: 'Synthetisch', refs: { cardId: 'major-11-justice' }, createdAt: '2026-11-26T20:00:00.000Z', updatedAt: '2026-11-26T20:05:00.000Z' });
  await repo.appendEvent({ id: 'e1', type: 'card.studied', dateKey: '2026-11-26', at: '2026-11-26T20:01:00.000Z', refs: { cardId: 'major-11-justice', part: 2 } });
  await repo.putFavorite({ key: 'card:major-11-justice', kind: 'card', id: 'major-11-justice', createdAt: '2026-11-26T20:02:00.000Z' });
  await repo.markSeen('milestone:7', '2026-11-26T20:03:00.000Z');
  return repo;
}

const opts = { appVersion: '0.3.0', createdAt: '2026-11-26T21:00:00.000Z', includePersonal: true };
const parseBackup = (text: string) => parseWith(text, { catalog: restoreCatalog(CONTENT), locale: 'de' });
const backedUp = (s: Snapshot) => ({ ...s, draft: null, entitlements: null });

describe('backup format', () => {
  it('round trip: back up → check → restore on a new device gives identical data', async () => {
    const source = await deviceWithData();
    const before = await source.loadAll();
    source.close();
    const text = serializeBackup(createBackup(before, opts));

    const parsed = parseBackup(text);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.skippedTotal).toBe(0);
    expect(parsed.meta).toEqual({ appVersion: '0.3.0', createdAt: opts.createdAt, schemaVersion: SCHEMA_VERSION, includesPersonal: true });

    const target = new IndexedDbRepository({ factory: new IDBFactory(), name: 'backup-dst' });
    await target.open();
    await target.replaceAll(parsed.data);
    const after = await target.loadAll();
    target.close();
    const sortReadings = (s: Snapshot) => ({ ...s, readings: [...s.readings].sort((a, b) => a.id.localeCompare(b.id)) });
    expect(sortReadings(after)).toStrictEqual(sortReadings(backedUp(before)));
  });

  it('serialise → parse returns the stores unchanged', async () => {
    const repo = await deviceWithData();
    const file = createBackup(await repo.loadAll(), opts);
    repo.close();
    const parsed = parseBackup(serializeBackup(file));
    expect(parsed.ok && parsed.data).toStrictEqual(file.stores);
  });

  it('leaves the birth date out unless it is ticked, and never carries purchases or the draft', async () => {
    const repo = await deviceWithData();
    const snap = await repo.loadAll();
    repo.close();
    const file = createBackup(snap, { ...opts, includePersonal: false });
    const text = serializeBackup(file);
    expect(file.includesPersonal).toBe(false);
    expect(text).not.toContain('birthDate');
    expect(text).not.toContain('core.daily');
    expect(text).not.toContain('entitlements');
    expect(text).not.toContain('"revealed"');
    // A hand-edited file that says "not included" but carries a birth date: ignored.
    const edited = JSON.parse(text) as BackupFile;
    edited.stores.kv.personal = { birthDate: '1990-01-01', savedAt: 'x' };
    const parsed = parseBackup(JSON.stringify(edited));
    expect(parsed.ok && parsed.data.kv.personal).toBeUndefined();
  });

  it('rejects a file from a newer app and changes nothing', async () => {
    const repo = await deviceWithData();
    const snap = await repo.loadAll();
    const file = createBackup(snap, opts);
    expect(parseBackup(JSON.stringify({ ...file, schemaVersion: SCHEMA_VERSION + 1 }))).toEqual({ ok: false, problem: 'newer' });
    expect(parseBackup(JSON.stringify({ ...file, formatVersion: 3 }))).toEqual({ ok: false, problem: 'newer' });
    expect(await repo.loadAll()).toStrictEqual(snap);
    repo.close();
  });

  it('rejects files that are not a backup or whose frame is broken', () => {
    const base = createBackup(
      { settings: null, profile: null, dailies: [], readings: [], draft: null, personal: null, entitlements: null, journal: [], events: [], favorites: [], seen: [], skippedCorrupt: 0 },
      opts,
    );
    expect(parseBackup('{not json')).toEqual({ ok: false, problem: 'not-json' });
    expect(parseBackup('[]')).toEqual({ ok: false, problem: 'not-backup' });
    expect(parseBackup(JSON.stringify({ ...base, format: 'other' }))).toEqual({ ok: false, problem: 'not-backup' });
    expect(parseBackup(JSON.stringify({ ...base, stores: { ...base.stores, daily: {} } }))).toEqual({ ok: false, problem: 'invalid' });
    expect(parseBackup(JSON.stringify({ ...base, stores: { daily: [] } }))).toEqual({ ok: false, problem: 'invalid' });
    expect(parseBackup(JSON.stringify({ ...base, createdAt: 5 }))).toEqual({ ok: false, problem: 'invalid' });
  });

  it('skips and names unreadable or duplicate entries instead of guessing', async () => {
    const repo = await deviceWithData();
    const file = createBackup(await repo.loadAll(), opts);
    repo.close();
    const edited = JSON.parse(serializeBackup(file)) as { stores: { daily: unknown[]; journal: unknown[]; kv: Record<string, unknown> } };
    edited.stores.daily.push({ dateKey: '2026-11-01', cardId: 42 }, edited.stores.daily[0]);
    edited.stores.journal.push({ id: 'j2', kind: 'gossip' });
    edited.stores.kv.profile = { themeId: 'nonsense' };
    const parsed = parseBackup(JSON.stringify(edited));
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.skipped).toEqual({ daily: 2, journal: 1, profile: 1 });
    expect(parsed.skippedTotal).toBe(4);
    expect(parsed.data.daily).toHaveLength(3);
    expect(parsed.data.kv.profile).toBeUndefined();
  });

  it('brings an older backup (schema 1, no v2 stores) to the current schema', () => {
    const old = {
      format: 'arcana-backup',
      formatVersion: 1,
      schemaVersion: 1,
      appVersion: '0.2.1',
      createdAt: '2026-11-26T21:00:00.000Z',
      includesPersonal: false,
      stores: { kv: { settings: full.kv.settings, profile: full.kv.profile }, daily: full.daily, readings: full.readings },
    };
    const parsed = parseBackup(JSON.stringify(old));
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.data.daily).toStrictEqual(full.daily);
    expect([parsed.data.journal, parsed.data.events, parsed.data.favorites, parsed.data.seen]).toEqual([[], [], [], []]);
    expect(parsed.meta.schemaVersion).toBe(1);
  });

  it('leaves no own words of deleted entries in the file (audit F-05)', () => {
    const empty: Snapshot = { settings: null, profile: null, dailies: [], readings: [], draft: null, personal: null, entitlements: null, journal: [], events: [], favorites: [], seen: [], skippedCorrupt: 0 };
    const base = { kind: 'number-encounter' as const, dateKey: '2026-11-20', text: 'alt', refs: { sequence: '111', place: 'Bahnhof' }, createdAt: '2026-11-20T08:00:00.000Z', updatedAt: '2026-11-21T08:00:00.000Z' };
    const deleted = { ...base, id: 'e1', deletedAt: '2026-11-21T08:00:00.000Z' };
    const living = { ...base, id: 'e2' };
    const file = createBackup({ ...empty, journal: [deleted, living] }, opts);
    expect(file.stores.journal[0]).toMatchObject({ id: 'e1', text: '', refs: { sequence: '111' } });
    expect(file.stores.journal[0]?.refs.place).toBeUndefined();
    expect(file.stores.journal[1]).toEqual(living);
  });

  it('names the file after the local day', () => {
    expect(backupFileName('2026-11-26')).toBe('arcana-sicherung-2026-11-26.json');
  });
});

/** A file as the app writes it, as plain JSON to break on purpose. */
type Stores = { kv: Record<string, unknown>; daily: unknown[]; readings: unknown[]; journal: unknown[]; events: unknown[]; favorites: unknown[]; seen: unknown[] };
async function fileJson(): Promise<{ stores: Stores } & Record<string, unknown>> {
  const repo = await deviceWithData();
  const file = createBackup(await repo.loadAll(), opts);
  repo.close();
  return JSON.parse(serializeBackup(file)) as never;
}

describe('restore checks every field the screens need (audit F-01)', () => {
  it('skips and names daily records with a missing text, a foreign card or deck, or a wrong variant', async () => {
    const f = await fileJson();
    const good = f.stores.daily[0] as { content: Record<string, unknown> } & Record<string, unknown>;
    f.stores.daily = [
      { ...good, dateKey: '2026-10-01', content: { ...good.content, message: undefined } },
      { ...good, dateKey: '2026-10-02', content: { ...good.content, reflection: 7 } },
      { ...good, dateKey: '2026-10-03', cardId: 'minor-99-nothing', content: { ...good.content, cardId: 'minor-99-nothing' } },
      { ...good, dateKey: '2026-10-04', deckId: 'other-deck' },
      { ...good, dateKey: '2026-10-05', content: { ...good.content, cardId: 'major-00-fool' } },
      { ...good, dateKey: '2026-10-06', variant: { lens: -1, reflection: 0, ritual: 0 } },
      { ...good, dateKey: '2026-10-07', content: { ...good.content, lens: null } },
    ];
    const parsed = parseBackup(JSON.stringify(f));
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.skipped.daily).toBe(6);
    expect(parsed.data.daily.map((d) => d.dateKey)).toEqual(['2026-10-07']);
  });

  it('checks each position of a reading on its own, and the spread, roles and past cards', async () => {
    const f = await fileJson();
    const good = f.stores.readings[0] as { content: { positions: Array<Record<string, unknown>> } & Record<string, unknown> } & Record<string, unknown>;
    const pos = good.content.positions;
    const variant = (id: string, change: Record<string, unknown>, content: Record<string, unknown> = {}) => ({ ...good, id, ...change, content: { ...good.content, ...content } });
    f.stores.readings = [
      variant('r1', {}, { positions: [pos[0], { ...pos[1], text: undefined }, pos[2]] }),
      variant('r2', {}, { positions: [pos[1], pos[0], pos[2]] }),
      variant('r3', {}, { positions: [pos[0], { ...pos[1], position: 'gossip' }, pos[2]] }),
      variant('r4', { spreadId: 'no-such-spread' }),
      variant('r5', { roles: ['situation', 'challenge'] }),
      variant('r6', {}, { synthesis: null }),
      variant('r7', {}, { past: { title: 'Rueckblick', cards: [{ cardId: 'minor-99', cardOrder: 1, cardTitle: 'x', essence: 'y' }] } }),
      variant('r8', { cardIds: [pos[0]!.cardId, pos[1]!.cardId, 'minor-01'] }, { positions: [pos[0], pos[1], { ...pos[2], cardId: 'minor-01' }] }),
      variant('r9', { roles: ['situation', 'challenge', 'impulse'], spreadId: 'classic-3' }),
    ];
    const parsed = parseBackup(JSON.stringify(f));
    expect(parsed.ok && parsed.skipped.readings).toBe(8);
    expect(parsed.ok && parsed.data.readings.map((r) => r.id)).toEqual(['r9']);
  });

  it('checks the references of entries, activities and favourites', async () => {
    const f = await fileJson();
    const entry = f.stores.journal[0] as Record<string, unknown>;
    const event = f.stores.events[0] as Record<string, unknown>;
    f.stores.journal = [
      { ...entry, id: 'j-ok' },
      { ...entry, id: 'j-card', refs: { cardId: 'minor-99' } },
      { ...entry, id: 'j-type', refs: { place: 7 } },
      { ...entry, id: 'j-later', refs: { cardId: 'major-11-justice', mood: 'a field of a later version stays' } },
    ];
    f.stores.events = [
      { ...event, id: 'e-ok' },
      { ...event, id: 'e-part', refs: { cardId: 'major-11-justice', part: 3 } },
      { ...event, id: 'e-card', refs: { cardId: 'nope', part: 1 } },
    ];
    f.stores.favorites = [
      { key: 'card:nope', kind: 'card', id: 'nope', createdAt: '2026-11-26T20:02:00.000Z' },
      { key: 'angel:111', kind: 'angel', id: '111', createdAt: '2026-11-26T20:02:00.000Z' },
    ];
    const parsed = parseBackup(JSON.stringify(f));
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.skipped).toEqual({ journal: 2, events: 2, favorites: 1 });
    expect(parsed.data.journal.map((j) => j.id)).toEqual(['j-ok', 'j-later']);
    expect(parsed.data.favorites.map((x) => x.key)).toEqual(['angel:111']);
  });

  it('refuses a file larger than the limit before reading it', () => {
    expect(parseBackup(' '.repeat(MAX_BACKUP_BYTES + 1))).toEqual({ ok: false, problem: 'too-large' });
  });

  it('rebuilds the settings of a file with a profile but without settings, so the restore does not start over (F-07)', async () => {
    const f = await fileJson();
    delete f.stores.kv.settings;
    const parsed = parseWith(JSON.stringify(f), { catalog: restoreCatalog(CONTENT), locale: 'en' });
    expect(parsed.ok && parsed.data.kv.settings).toEqual({ locale: 'en', motion: 'system', onboardingDone: true });
    delete f.stores.kv.profile;
    const empty = parseBackup(JSON.stringify(f));
    expect(empty.ok && empty.data.kv.settings).toBeUndefined();
  });

  it('reads the frozen file of format 1, schema 2 (written by 0.7) unchanged', () => {
    const parsed = parseBackup(JSON.stringify(frozen));
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.skippedTotal).toBe(0);
    expect(parsed.data).toStrictEqual(frozen.stores);
  });

  it('round trip with a thousand entries in each store keeps every record', async () => {
    const f = await fileJson();
    const day = f.stores.daily[0] as Record<string, unknown>;
    const reading = f.stores.readings[0] as Record<string, unknown>;
    const entry = f.stores.journal[0] as Record<string, unknown>;
    const key = (i: number) => {
      const d = new Date(2020, 0, 1 + i, 12);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    };
    f.stores.daily = Array.from({ length: 1000 }, (_, i) => ({ ...day, dateKey: key(i) }));
    f.stores.readings = Array.from({ length: 1000 }, (_, i) => ({ ...reading, id: `r${i}`, dateKey: key(i) }));
    f.stores.journal = Array.from({ length: 1000 }, (_, i) => ({ ...entry, id: `j${i}`, dateKey: key(i) }));
    const text = JSON.stringify(f, null, 2);
    expect(text.length).toBeLessThan(MAX_BACKUP_BYTES / 2);
    const parsed = parseBackup(text);
    expect(parsed.ok && parsed.skippedTotal).toBe(0);
    if (!parsed.ok) return;
    const target = new IndexedDbRepository({ factory: new IDBFactory(), name: 'backup-1000' });
    await target.open();
    await target.replaceAll(parsed.data);
    const after = await target.loadAll();
    target.close();
    expect([after.dailies.length, after.readings.length, after.journal.length]).toEqual([1000, 1000, 1000]);
  });
});
