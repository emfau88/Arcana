import type { ContentPack } from '../../content/schema.ts';
import { MINOR_CARDS } from '../../content/minor.ts';
import { SPREADS } from '../../domain/spreads.ts';
import {
  ROLES,
  type ActivityEvent,
  type DailyRecord,
  type Favorite,
  type JournalEntry,
  type Locale,
  type PersonalData,
  type Profile,
  type Reading,
  type SeenFlag,
  type Settings,
} from '../../domain/types.ts';
import { scrubErased } from '../../domain/journal.ts';
import { SCHEMA_VERSION, type Snapshot, type StoreData } from './repository.ts';
import {
  isArchetypeOrNull,
  isDailyRecord,
  normalizeProfile,
  isReading,
  normalizeSettings,
  normalizeEvent,
  normalizeFavorite,
  normalizeJournalEntry,
  normalizePersonal,
  normalizeSeen,
} from './validate.ts';

/**
 * Backup file (IA §5.7): a local JSON file the person keeps. No purchase rights, no draft.
 * The birth date is only included when the person ticks it explicitly.
 * Format since V03.1; the screens to create and restore came with V07.3.
 */
export const BACKUP_FORMAT = 'arcana-backup';
/**
 * 2 since the minor arcana (KA2, MINOR_ARCANA_PLAN §3.11): a file may name the 56 minors, so an
 * older app has to refuse it as "newer" instead of skipping those entries as unreadable. The
 * layout is unchanged, so files of format 1 stay readable.
 */
export const BACKUP_FORMAT_VERSION = 2;

/**
 * Largest file a restore reads (audit F-01). A thousand days and a thousand readings come to about
 * 6 MB, so years of use stay far below; a larger file is refused before it is read.
 */
export const MAX_BACKUP_BYTES = 20 * 1024 * 1024;

export interface BackupFile {
  format: typeof BACKUP_FORMAT;
  /** 1 or 2 when read; a new file is always written as the current version. */
  formatVersion: number;
  /** IndexedDB schema at the time of the backup. */
  schemaVersion: number;
  appVersion: string;
  createdAt: string;
  /** Birth date included? */
  includesPersonal: boolean;
  stores: StoreData;
}

export function backupFileName(dateKey: string): string {
  return `arcana-sicherung-${dateKey}.json`;
}

export function createBackup(
  snapshot: Snapshot,
  options: { appVersion: string; createdAt: string; includePersonal: boolean },
): BackupFile {
  const personal = options.includePersonal ? snapshot.personal : null;
  const kv: StoreData['kv'] = {};
  if (snapshot.profile) kv.profile = snapshot.profile;
  if (snapshot.settings) kv.settings = snapshot.settings;
  if (personal) kv.personal = personal;
  return {
    format: BACKUP_FORMAT,
    formatVersion: BACKUP_FORMAT_VERSION,
    schemaVersion: SCHEMA_VERSION,
    appVersion: options.appVersion,
    createdAt: options.createdAt,
    includesPersonal: personal !== null,
    stores: {
      kv,
      daily: snapshot.dailies,
      readings: snapshot.readings,
      // Audit F-05: deleted entries leave no own words in the file, also ones deleted before 0.7.
      journal: snapshot.journal.map(scrubErased),
      events: snapshot.events,
      favorites: snapshot.favorites,
      seen: snapshot.seen,
    },
  };
}

export function serializeBackup(file: BackupFile): string {
  return `${JSON.stringify(file, null, 2)}\n`;
}

/** Why a file cannot be restored. Nothing is changed in any of these cases. */
export type BackupProblem =
  | 'not-json'
  /** Valid JSON, but not an ARCANA backup. */
  | 'not-backup'
  /** Written by a newer app: "update the app first". */
  | 'newer'
  /** The frame of the file is broken (missing or wrong top-level fields). */
  | 'invalid'
  /** Larger than MAX_BACKUP_BYTES (F-01). */
  | 'too-large';

export type StoreKey = 'profile' | 'settings' | 'personal' | 'daily' | 'readings' | 'journal' | 'events' | 'favorites' | 'seen';

export interface BackupMeta {
  appVersion: string;
  createdAt: string;
  schemaVersion: number;
  includesPersonal: boolean;
}

export type ParsedBackup =
  | {
      ok: true;
      meta: BackupMeta;
      /** Normalised to the current schema, ready for StorageRepository.replaceAll. */
      data: StoreData;
      /** Unreadable or duplicate entries per store: skipped and named, never guessed (D-05). */
      skipped: Partial<Record<StoreKey, number>>;
      skippedTotal: number;
    }
  | { ok: false; problem: BackupProblem };

/**
 * What a restored record may name (audit F-01): the deck, its 78 cards and the spreads of this app.
 * A record naming anything else could not be shown and is skipped like an unreadable one.
 */
export interface RestoreCatalog {
  deckId: string;
  cardIds: ReadonlySet<string>;
  spreadIds: ReadonlySet<string>;
}

export function restoreCatalog(pack: Pick<ContentPack, 'deckId' | 'cards'>): RestoreCatalog {
  const cardIds = new Set([...pack.cards.map((c) => c.id), ...MINOR_CARDS.map((c) => c.id)]);
  return { deckId: pack.deckId, cardIds, spreadIds: new Set(SPREADS.map((s) => s.id)) };
}

export interface ParseOptions {
  catalog: RestoreCatalog;
  /** Language for settings rebuilt from a profile when the file carries none (F-07). */
  locale: Locale;
}

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const isStr = (v: unknown): v is string => typeof v === 'string';
const isOptStr = (v: unknown) => v === undefined || isStr(v);
const isNum = (v: unknown) => typeof v === 'number' && Number.isFinite(v);
const isRole = (v: unknown) => isStr(v) && (ROLES as readonly string[]).includes(v);
const allStr = (o: Obj, keys: readonly string[]) => keys.every((k) => isStr(o[k]));

/* ------------------------------------------------------------ Strict checks for a restore (F-01)
 * The guards in validate.ts decide what the app can read from its own database. A file from
 * outside gets more: every text the screens show must be there with its type, and every card,
 * spread and archetype must exist. Optional fields that the app has added over time stay optional.
 */

function strictDaily(d: DailyRecord, c: RestoreCatalog): boolean {
  const k = d.content as unknown as Obj;
  const v = d.variant as unknown;
  return (
    d.deckId === c.deckId &&
    c.cardIds.has(d.cardId) &&
    k.cardId === d.cardId &&
    isNum(k.cardOrder) &&
    allStr(k, ['cardTitle', 'essence', 'message', 'reflection', 'ritual', 'themeLabel']) &&
    (k.lens === null || isStr(k.lens)) &&
    (v === undefined || (isObj(v) && ['lens', 'reflection', 'ritual'].every((f) => Number.isInteger(v[f]) && (v[f] as number) >= 0))) &&
    (d.secondaryArchetypeId === undefined || isArchetypeOrNull(d.secondaryArchetypeId))
  );
}

function strictPast(v: unknown, c: RestoreCatalog): boolean {
  return (
    isObj(v) &&
    isStr(v.title) &&
    Array.isArray(v.cards) &&
    v.cards.every((p) => isObj(p) && isStr(p.cardId) && c.cardIds.has(p.cardId) && isNum(p.cardOrder) && allStr(p, ['cardTitle', 'essence']))
  );
}

function strictReading(r: Reading, c: RestoreCatalog): boolean {
  const k = r.content as unknown as Obj;
  const roles = r.roles as unknown;
  return (
    r.deckId === c.deckId &&
    r.cardIds.every((id) => c.cardIds.has(id)) &&
    (r.spreadId === undefined || c.spreadIds.has(r.spreadId)) &&
    (roles === undefined || (Array.isArray(roles) && roles.length === r.cardIds.length && roles.every(isRole))) &&
    allStr(k, ['themeLabel', 'intro', 'synthesisTitle', 'synthesis', 'reflection']) &&
    isOptStr(k.spreadName) &&
    (k.past === undefined || strictPast(k.past, c)) &&
    // Each position on its own: its role, its texts, and the card drawn for it.
    (k.positions as unknown[]).every(
      (p, i) =>
        isObj(p) &&
        isRole(p.position) &&
        isOptStr(p.question) &&
        p.cardId === r.cardIds[i] &&
        isNum(p.cardOrder) &&
        allStr(p, ['positionLabel', 'cardTitle', 'essence', 'text']),
    )
  );
}

/** Known reference fields with their type; unknown ones are kept as they are (written later). */
function refsOk(refs: Obj, c: RestoreCatalog, numbers: Readonly<Record<string, readonly number[]>> = {}): boolean {
  return Object.entries(refs).every(([key, value]) => {
    if (value === undefined) return true;
    if (key === 'cardId') return isStr(value) && c.cardIds.has(value);
    // 0.9.0: a moon entry names its cycle by the UTC date of its new moon
    if (key === 'moonCycle') return isStr(value) && /^\d{4}-\d{2}-\d{2}$/.test(value);
    if (numbers[key]) return numbers[key].includes(value as number);
    return isStr(value);
  });
}

const strictJournal = (j: JournalEntry, c: RestoreCatalog) => refsOk(j.refs as Obj, c);
const strictEvent = (e: ActivityEvent, c: RestoreCatalog) => refsOk(e.refs as Obj, c, { part: [1, 2] });
const strictFavorite = (f: Favorite, c: RestoreCatalog) => f.kind !== 'card' || c.cardIds.has(f.id);

/**
 * Checks a backup file and brings it to the current schema. Older files run through the same
 * additive rules as the database (missing stores = empty, missing optional fields = defaults).
 */
export function parseBackup(text: string, options: ParseOptions): ParsedBackup {
  if (text.length > MAX_BACKUP_BYTES) return { ok: false, problem: 'too-large' };
  const { catalog } = options;
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return { ok: false, problem: 'not-json' };
  }
  if (!isObj(raw) || raw.format !== BACKUP_FORMAT) return { ok: false, problem: 'not-backup' };
  const { formatVersion, schemaVersion } = raw;
  if (!Number.isInteger(formatVersion) || !Number.isInteger(schemaVersion) || (formatVersion as number) < 1 || (schemaVersion as number) < 1) {
    return { ok: false, problem: 'invalid' };
  }
  if ((formatVersion as number) > BACKUP_FORMAT_VERSION || (schemaVersion as number) > SCHEMA_VERSION) return { ok: false, problem: 'newer' };
  const { appVersion, createdAt, includesPersonal, stores } = raw;
  if (typeof appVersion !== 'string' || typeof createdAt !== 'string' || typeof includesPersonal !== 'boolean' || !isObj(stores) || !isObj(stores.kv)) {
    return { ok: false, problem: 'invalid' };
  }

  const skipped: Partial<Record<StoreKey, number>> = {};
  const skip = (key: StoreKey) => (skipped[key] = (skipped[key] ?? 0) + 1);
  let frameBroken = false;

  const list = <T>(
    key: Exclude<StoreKey, 'profile' | 'settings' | 'personal'>,
    normalize: (v: unknown) => T | null,
    strict: (item: T, c: RestoreCatalog) => boolean,
    id: (item: T) => string,
  ): T[] => {
    const value = (stores as Obj)[key];
    if (value === undefined) return []; // store did not exist in that schema
    if (!Array.isArray(value)) {
      frameBroken = true;
      return [];
    }
    const seen = new Set<string>();
    const out: T[] = [];
    for (const item of value) {
      const n = normalize(item);
      if (n === null || !strict(n, catalog) || seen.has(id(n))) {
        skip(key);
        continue;
      }
      seen.add(id(n));
      out.push(n);
    }
    return out;
  };
  const guarded =
    <T>(guard: (v: unknown) => v is T) =>
    (v: unknown): T | null =>
      guard(v) ? v : null;
  const single = <T>(key: 'profile' | 'settings' | 'personal', normalize: (v: unknown) => T | null): T | undefined => {
    const value = (stores.kv as Obj)[key];
    if (value === undefined) return undefined;
    const n = normalize(value);
    if (n === null) skip(key);
    return n ?? undefined;
  };

  const kv: StoreData['kv'] = {};
  const profile = single<Profile>('profile', normalizeProfile);
  // F-07: a file without settings but with a profile belongs to someone who had started; without
  // settings the restore would send them back to the welcome and the questions.
  const settings: Settings | undefined =
    single<Settings>('settings', normalizeSettings) ?? (profile ? { locale: options.locale, motion: 'system', onboardingDone: true } : undefined);
  // The birth date is only taken when the file says it was included on purpose.
  const personal = includesPersonal ? single<PersonalData>('personal', normalizePersonal) : undefined;
  if (profile) kv.profile = profile;
  if (settings) kv.settings = settings;
  if (personal) kv.personal = personal;

  const always = () => true;
  const data: StoreData = {
    kv,
    daily: list<DailyRecord>('daily', guarded(isDailyRecord), strictDaily, (d) => d.dateKey),
    readings: list<Reading>('readings', guarded(isReading), strictReading, (r) => r.id),
    journal: list<JournalEntry>('journal', normalizeJournalEntry, strictJournal, (j) => j.id),
    events: list<ActivityEvent>('events', normalizeEvent, strictEvent, (e) => e.id),
    favorites: list<Favorite>('favorites', normalizeFavorite, strictFavorite, (f) => f.key),
    seen: list<SeenFlag>('seen', normalizeSeen, always, (s) => s.key),
  };
  if (frameBroken) return { ok: false, problem: 'invalid' };

  const skippedTotal = Object.values(skipped).reduce((a, b) => a + (b ?? 0), 0);
  return {
    ok: true,
    meta: { appVersion, createdAt, schemaVersion: schemaVersion as number, includesPersonal: personal !== undefined },
    data,
    skipped,
    skippedTotal,
  };
}
