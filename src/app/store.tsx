import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from 'react';
import { CONTENT } from '../content/index.ts';
import { deepCard } from '../content/modules/cards-deep-keys.ts';
import { MINOR_MODULES, withMinors } from '../content/modules/minor-keys.ts';
import { loadModules, ModuleLoadError, STARTUP_MODULES, text, type LoadedModules, type ModuleId } from '../content/modules/registry.ts';
import type { ContentPack } from '../content/schema.ts';
import { PROFILE_VERSION, QUESTIONNAIRE_VERSION, scoreArchetype } from '../domain/archetypes.ts';
import { localDateKey, msUntilNextLocalDay, systemClock, type Clock } from '../domain/clock.ts';
import {
  createDailyRecord,
  createSpreadDraft,
  finalizeReading,
  previousDailyCard,
  revealAll,
  revealPosition,
} from '../domain/oracle.ts';
import type { CardBackId } from '../domain/cardbacks.ts';
import { isPlausibleBirthDate } from '../domain/numerology.ts';
import { isReminderTime } from '../domain/reminder.ts';
import { editedEntry, erasedEntry, newJournalEntry, type JournalItem, type WritableKind } from '../domain/journal.ts';
import { lensKey } from '../domain/lens.ts';
import { cardEncounters, journeyDayToday, type Facts } from '../domain/progress.ts';
import { studyFacts, type StudyPart } from '../domain/study.ts';
import { CLASSIC_SPREAD, type SpreadId, type SpreadTexts } from '../domain/spreads.ts';
import { cryptoRng, newId, type Rng } from '../domain/random.ts';
import type {
  ActivityEvent,
  Answers,
  ArchetypeId,
  CardId,
  DailyRecord,
  EntitlementCache,
  Favorite,
  FavoriteKind,
  JournalEntry,
  JournalRefs,
  Locale,
  MotionPreference,
  PersonalData,
  Profile,
  Reading,
  ReadingDraft,
  ReminderSetting,
  SeenFlag,
  DailyDeck,
  Settings,
  ThemeId,
} from '../domain/types.ts';
import { detectLocale, MESSAGES, type Messages } from '../i18n/index.ts';
import { onResume } from '../platform/native.ts';
import { askToKeepStorage } from '../platform/persist.ts';
import { CoreOnlyProvider, EDITION_RIGHTS, type EntitlementProvider, type Right } from '../domain/entitlements.ts';
import { cacheFor, canBuy, NO_SHOP_STATE, NoShop, settle, type Offer, type PurchaseResult, type Shop, type ShopState } from '../domain/shop.ts';
import { IndexedDbRepository } from '../platform/storage/indexeddb.ts';
import type { Snapshot, StorageRepository, StoreData } from '../platform/storage/repository.ts';

export interface AppState {
  /** 'stale' = a newer version of the app took over the database in another tab. */
  status: 'loading' | 'ready' | 'error' | 'stale';
  settings: Settings;
  profile: Profile | null;
  dailies: DailyRecord[];
  readings: Reading[];
  /** Own journal entries, deleted ones included (they keep the fact of their day, S-49). */
  journal: JournalEntry[];
  /** Append-only activities such as a finished study part (V05.1). */
  events: ActivityEvent[];
  /** Voluntary birth date (V06, G1): local only, deletable on its own, never shared. */
  personal: PersonalData | null;
  /** Saved angel numbers and symbols (V06, H4). */
  favorites: Favorite[];
  draft: ReadingDraft | null;
  /** Gesehen-Markierungen (e.g. a dismissed offer). Facts only, never counters. */
  seen: SeenFlag[];
  skippedCorrupt: number;
  /** Why the start failed: the local database or the texts of a content module. */
  errorKind: 'storage' | 'content';
  /** Lazy content modules of the current locale (startup set, see content/modules). */
  modules: LoadedModules;
  todayKey: string;
  /** In-memory answers while the questionnaire is open (not persisted until finished). */
  pendingAnswers: Answers;
  pendingTheme: ThemeId | null;
}

type Action =
  | { type: 'loaded'; state: Partial<AppState> }
  | { type: 'error'; kind: 'storage' | 'content' }
  | { type: 'stale' }
  | { type: 'settings'; settings: Settings; modules?: LoadedModules }
  | { type: 'modules'; modules: LoadedModules; locale: Locale }
  | { type: 'profile'; profile: Profile }
  | { type: 'daily'; record: DailyRecord }
  | { type: 'draft'; draft: ReadingDraft | null }
  | { type: 'reading'; reading: Reading }
  | { type: 'journal'; entry: JournalEntry }
  | { type: 'event'; event: ActivityEvent }
  | { type: 'personal'; personal: PersonalData | null }
  | { type: 'favorite'; favorite: Favorite; on: boolean }
  | { type: 'seen'; flag: SeenFlag }
  | { type: 'today'; key: string }
  | { type: 'pending'; answers: Answers; theme: ThemeId | null }
  | { type: 'cleared'; settings: Settings; modules: LoadedModules };

function upsert<T>(list: T[], item: T, same: (a: T) => boolean): T[] {
  const i = list.findIndex(same);
  if (i === -1) return [...list, item];
  const next = list.slice();
  next[i] = item;
  return next;
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'loaded':
      return { ...state, ...action.state, status: 'ready' };
    case 'error':
      return { ...state, status: 'error', errorKind: action.kind };
    case 'stale':
      return { ...state, status: 'stale' };
    case 'settings':
      return { ...state, settings: action.settings, modules: action.modules ?? state.modules };
    case 'modules':
      // A late background load must not overwrite the texts of a language switched to meanwhile.
      return action.locale === state.settings.locale ? { ...state, modules: { ...state.modules, ...action.modules } } : state;
    case 'profile':
      return { ...state, profile: action.profile };
    case 'daily':
      return { ...state, dailies: upsert(state.dailies, action.record, (d) => d.dateKey === action.record.dateKey) };
    case 'draft':
      return { ...state, draft: action.draft };
    case 'reading':
      return { ...state, readings: upsert(state.readings, action.reading, (r) => r.id === action.reading.id) };
    case 'journal':
      return { ...state, journal: upsert(state.journal, action.entry, (j) => j.id === action.entry.id) };
    case 'event':
      return { ...state, events: upsert(state.events, action.event, (e) => e.id === action.event.id) };
    case 'seen':
      return { ...state, seen: upsert(state.seen, action.flag, (s) => s.key === action.flag.key) };
    case 'personal':
      return { ...state, personal: action.personal };
    case 'favorite': {
      const rest = state.favorites.filter((f) => f.key !== action.favorite.key);
      return { ...state, favorites: action.on ? [...rest, action.favorite] : rest };
    }
    case 'today':
      return state.todayKey === action.key ? state : { ...state, todayKey: action.key };
    case 'pending':
      return { ...state, pendingAnswers: action.answers, pendingTheme: action.theme };
    case 'cleared':
      return {
        ...state,
        settings: action.settings,
        modules: action.modules,
        profile: null,
        dailies: [],
        readings: [],
        journal: [],
        events: [],
        personal: null,
        favorites: [],
        draft: null,
        seen: [],
        skippedCorrupt: 0,
        pendingAnswers: {},
        pendingTheme: null,
      };
  }
}

export interface AppActions {
  retryOpen(): void;
  /** Loads the startup content modules of the current locale if they are missing (rejects offline). */
  ensureModules(): Promise<void>;
  /** Loads further content modules of the current locale on demand (screens that need them). */
  loadModules(ids: readonly ModuleId[]): Promise<void>;
  /**
   * Loads the texts of the minor arcana in the background (KA2, oracle screen). Best effort: a suit
   * whose module cannot load stays out of the draw, the majors are always there.
   */
  preloadMinors(): Promise<void>;
  setPending(answers: Answers, theme: ThemeId | null): void;
  completeOnboarding(answers: Answers, themeId: ThemeId): Promise<Profile>;
  skipOnboarding(): Promise<void>;
  setTheme(themeId: ThemeId): Promise<void>;
  /** Manual correction: pick an archetype or leave the profile open (null). Answers stay stored. */
  setArchetype(archetypeId: ArchetypeId | null): Promise<void>;
  setLocale(locale: Locale): Promise<void>;
  setMotion(motion: MotionPreference): Promise<void>;
  /** Chooses the back of face-down cards (V05.5). Only open backs are offered. */
  setCardBack(id: CardBackId): Promise<void>;
  revealToday(): Promise<DailyRecord>;
  /** Starts a spread (default: the classic three cards). Other spreads load their texts first. */
  startReading(themeId: ThemeId, spreadId?: SpreadId): Promise<ReadingDraft>;
  revealReadingCard(index: number): Promise<void>;
  revealAllReading(): Promise<void>;
  saveReading(): Promise<Reading>;
  discardReading(): Promise<void>;
  updateDailyNote(dateKey: string, note: string): Promise<void>;
  updateReadingNote(id: string, note: string): Promise<void>;
  /** Writes an own entry into the journal (V05.4). Empty text is refused. */
  writeJournalEntry(kind: WritableKind, text: string, refs?: JournalRefs): Promise<JournalEntry>;
  /** New text for an entry; empty text deletes it (S-49). */
  editJournalEntry(id: string, text: string): Promise<void>;
  /**
   * Deletes the own words of a journal item (S-49): an entry is erased, the note of a daily card
   * or a reading is emptied. The card or reading itself stays, as does the day on the journey.
   */
  deleteJournalItem(item: Pick<JournalItem, 'source' | 'id'>): Promise<void>;
  /** A finished study part (V05.1): the event, and with an answer a journal entry of kind 'study'. */
  studyCard(cardId: CardId, part: StudyPart, answer: string): Promise<void>;
  /** Marks a ritual as done today (V05.3, chapter Rituals). Once per ritual and day; not a journey day. */
  markRitualDone(ritualId: string): Promise<void>;
  clearAllData(): Promise<void>;
  /** Records that something was seen or dismissed (idempotent, the first time wins). */
  markSeen(key: string): Promise<void>;
  /** Saves the voluntary birth date (V06, G1). Refuses a date that is not a plausible birth date. */
  setBirthDate(birthDate: string): Promise<void>;
  /** Deletes the birth date on its own (G1); nothing else changes. */
  deleteBirthDate(): Promise<void>;
  /** Adds or removes a favourite (angel number or symbol, H4). Returns whether it is now a favourite. */
  toggleFavorite(kind: FavoriteKind, id: string): Promise<boolean>;
  /** Notes an angel number encounter as a journal entry (H3); it counts as a day of the journey. */
  recordEncounter(raw: string, note: string, place: string): Promise<JournalEntry>;
  /** Everything stored, read fresh from the database, for a backup file (V07.3, app/backup.ts). */
  loadSnapshot(): Promise<Snapshot>;
  /** A new 'backup.created' event, not stored yet: it goes into the file it describes. */
  newBackupEvent(): ActivityEvent;
  /** Stores that event once the file was handed over (saved or downloaded). */
  recordBackup(event: ActivityEvent): Promise<void>;
  /**
   * Restore (V07.3): replaces all backed-up data in one transaction, then loads the app state
   * again from the database, so every screen shows the restored data (F-07).
   */
  restoreBackup(data: StoreData): Promise<void>;
  /** Switches the quiet backup hint on "Heute" on or off (V07.3). */
  setBackupReminder(on: boolean): Promise<void>;
  /** Touch feedback on or off (0.8.1). */
  setHaptics(on: boolean): Promise<void>;
  /** Sounds on or off (0.8.1). */
  setSounds(on: boolean): Promise<void>;
  /** Daily card from the majors or from all 78 cards (KA7); applies from the next daily card. */
  setDailyDeck(deck: DailyDeck): Promise<void>;
  /** Saves the daily reminder choice (V07.2); the planning follows it (`useReminderSync`). */
  setReminder(reminder: ReminderSetting): Promise<void>;
}

interface AppContextValue {
  state: AppState;
  actions: AppActions;
  pack: ContentPack;
  t: Messages;
  /** Text from a lazy content module of the current locale. */
  tx: (module: ModuleId, key: string) => string;
  /** The only way the UI learns about rights (never the purchase state itself, D-48). */
  has: (right: Right) => boolean;
  /** The ARCANA Edition (V08): whether it can be bought here, and the purchase itself. */
  edition: EditionAccess;
  today: DailyRecord | null;
}

export interface EditionAccess {
  /** Price and product from the store; null where nothing can be bought (browser, no billing). */
  offer: Offer | null;
  owned: boolean;
  /** Purchase surfaces are shown only while this is true (M6: no dummies). */
  canBuy: boolean;
  buy(): Promise<PurchaseResult>;
  /** Asks the store again; true when the Edition is owned afterwards. */
  restore(): Promise<boolean>;
}

const AppContext = createContext<AppContextValue | null>(null);

export interface AppProviderProps {
  children: ReactNode;
  repo?: StorageRepository;
  clock?: Clock;
  rng?: Rng;
  pack?: ContentPack;
  /** Rights source. Default: the free core only (no billing). Tests pass a `TestProvider`. */
  entitlements?: EntitlementProvider;
  /** Where the Edition is sold. Default: nowhere (`NoShop`); the Android app passes Play Billing. */
  shop?: Shop;
}

/** Everything the derivations read (journey, card levels, reviews, journal). */
export function factsOf(s: Pick<AppState, 'dailies' | 'readings' | 'journal' | 'events'>): Facts {
  return { dailies: s.dailies, readings: s.readings, journal: s.journal, events: s.events };
}

function defaultSettings(): Settings {
  return { locale: detectLocale(), motion: 'system', onboardingDone: false };
}

/** The app state from a fresh read of the database (start and restore). */
function loadedState(snap: Snapshot, settings: Settings, now: Date): Partial<AppState> {
  return {
    settings,
    profile: snap.profile,
    dailies: snap.dailies,
    readings: snap.readings,
    journal: snap.journal,
    events: snap.events,
    personal: snap.personal,
    favorites: snap.favorites,
    draft: snap.draft,
    seen: snap.seen,
    skippedCorrupt: snap.skippedCorrupt,
    todayKey: localDateKey(now),
  };
}

export function AppProvider({ children, repo: repoProp, clock = systemClock, rng = cryptoRng, pack = CONTENT, entitlements = CoreOnlyProvider, shop = NoShop }: AppProviderProps) {
  const repo = useMemo(() => repoProp ?? new IndexedDbRepository(), [repoProp]);
  const [state, dispatch] = useReducer(reducer, undefined, (): AppState => ({
    status: 'loading',
    settings: defaultSettings(),
    profile: null,
    dailies: [],
    readings: [],
    journal: [],
    events: [],
    personal: null,
    favorites: [],
    draft: null,
    seen: [],
    skippedCorrupt: 0,
    errorKind: 'storage',
    modules: {},
    todayKey: localDateKey(clock.now()),
    pendingAnswers: {},
    pendingTheme: null,
  }));
  const stateRef = useRef(state);
  stateRef.current = state;
  const inflightDaily = useRef<Promise<DailyRecord> | null>(null);
  const busy = useRef(false);
  const [openAttempt, bumpOpen] = useReducer((n: number) => n + 1, 0);
  const [shopState, setShopState] = useState<ShopState>(NO_SHOP_STATE);

  /** Last state a real store confirmed (kv 'entitlements'); counts only while that store cannot answer. */
  const entitlementCache = useRef<EntitlementCache | null>(null);
  const ready = state.status === 'ready';

  /** Takes an answer of the shop: shows it, and keeps a verified answer of a real store for offline starts. */
  const takeShopAnswer = useCallback(
    (answer: ShopState): ShopState => {
      const next = settle(shop.kind, answer, entitlementCache.current);
      setShopState(next);
      const cache = cacheFor(shop.kind, answer, clock.now().toISOString());
      if (cache) {
        entitlementCache.current = cache;
        void repo.putEntitlements(cache).catch(() => undefined);
      }
      return next;
    },
    [shop, repo, clock],
  );

  // The shop answers on its own time; until then nothing is offered and nothing is owned. It is
  // asked once storage is open (the last known state lives there), again when the app comes back
  // to the foreground, and when the store reports a change (a pending purchase was paid).
  useEffect(() => {
    if (!ready) return;
    let cancelled = false;
    const ask = () =>
      void shop.load().then((s) => {
        if (!cancelled) takeShopAnswer(s);
      });
    ask();
    const offChange = shop.onChange?.(ask);
    const offResume = shop.kind === 'play-billing' ? onResume(ask) : undefined;
    return () => {
      cancelled = true;
      offChange?.();
      offResume?.();
    };
  }, [shop, ready, takeShopAnswer]);

  // Open storage and load everything once (and on explicit retry).
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        repo.onVersionChange(() => dispatch({ type: 'stale' }));
        // Content modules for the likely locale load in parallel with the database.
        const guess = defaultSettings().locale;
        const early = loadModules(STARTUP_MODULES, guess);
        early.catch(() => undefined);
        await repo.open();
        const snap = await repo.loadAll();
        entitlementCache.current = snap.entitlements;
        const settings = snap.settings ?? defaultSettings();
        const pending = settings.locale === guess ? early : loadModules(STARTUP_MODULES, settings.locale);
        // B-08: neither "Heute" nor the welcome needs module text, so nobody waits for it. The
        // texts arrive in the background; the questions show them once they are there and load
        // them again on demand if this load failed (audit F-03: the first start waited for them).
        pending.then(
          (m) => {
            if (!cancelled) dispatch({ type: 'modules', modules: m, locale: settings.locale });
          },
          () => undefined, // loaded again on demand (ensureModules)
        );
        if (cancelled) return;
        dispatch({ type: 'loaded', state: { ...loadedState(snap, settings, clock.now()), modules: {} } });
      } catch (e) {
        if (!cancelled) dispatch({ type: 'error', kind: e instanceof ModuleLoadError ? 'content' : 'storage' });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [repo, clock, openAttempt]);

  // Keep "today" correct across midnight and when the app returns from the background.
  useEffect(() => {
    const refresh = () => dispatch({ type: 'today', key: localDateKey(clock.now()) });
    let timer = window.setTimeout(function tick() {
      refresh();
      timer = window.setTimeout(tick, msUntilNextLocalDay(clock.now()));
    }, msUntilNextLocalDay(clock.now()));
    const off = onResume(refresh);
    return () => {
      window.clearTimeout(timer);
      off();
    };
  }, [clock]);

  const persistSettings = useCallback(
    async (next: Settings) => {
      await repo.putSettings(next);
      dispatch({ type: 'settings', settings: next });
    },
    [repo],
  );

  /**
   * Minor arcana (KA2, MINOR_ARCANA_PLAN §3.6): the stage 1 and stage 2 modules of every suit, each
   * on its own; one that cannot load leaves its suit out. Returns the pack to draw from: the majors
   * plus every minor whose two modules are there, in the current language.
   */
  const minorPack = useCallback(async (): Promise<ContentPack> => {
    const locale = stateRef.current.settings.locale;
    const have = stateRef.current.modules;
    const missing = MINOR_MODULES.filter((id) => !have[id]);
    if (missing.length === 0) return withMinors(pack, have);
    const fresh: LoadedModules = Object.assign({}, ...(await Promise.all(missing.map((id) => loadModules([id], locale).catch(() => ({}))))));
    // A language switch while loading drops the tables: texts of a record are in its own language.
    if (stateRef.current.settings.locale !== locale) return withMinors(pack, stateRef.current.modules);
    if (Object.keys(fresh).length > 0) dispatch({ type: 'modules', modules: fresh, locale });
    return withMinors(pack, { ...stateRef.current.modules, ...fresh });
  }, [pack]);

  /** Texts of a spread in the current locale (V05.2): modules spreads and cards-deep, loaded on first use. */
  const loadSpreadTexts = useCallback(async (): Promise<SpreadTexts> => {
    const locale = stateRef.current.settings.locale;
    const have = stateRef.current.modules;
    const missing = (['spreads', 'cards-deep'] as const).filter((id) => !have[id]);
    const loaded: LoadedModules = missing.length > 0 ? await loadModules(missing, locale) : {};
    if (missing.length > 0) dispatch({ type: 'modules', modules: loaded, locale });
    return { spreads: loaded.spreads ?? have.spreads, deep: loaded['cards-deep'] ?? have['cards-deep'] };
  }, []);

  const actions = useMemo<AppActions>(
    () => ({
      retryOpen: () => bumpOpen(),
      async ensureModules() {
        const locale = stateRef.current.settings.locale;
        if (STARTUP_MODULES.every((id) => stateRef.current.modules[id])) return;
        dispatch({ type: 'modules', modules: await loadModules(STARTUP_MODULES, locale), locale });
      },
      async loadModules(ids) {
        const locale = stateRef.current.settings.locale;
        const missing = ids.filter((id) => !stateRef.current.modules[id]);
        if (missing.length === 0) return;
        dispatch({ type: 'modules', modules: await loadModules(missing, locale), locale });
      },
      async preloadMinors() {
        await minorPack();
      },
      setPending: (answers, theme) => dispatch({ type: 'pending', answers, theme }),

      async completeOnboarding(answers, themeId) {
        const result = scoreArchetype(pack.questions, answers);
        const profile: Profile = {
          answers,
          themeId,
          archetypeId: result.archetypeId,
          archetypeSource: 'questions',
          secondaryArchetypeId: result.complementId,
          scores: result.scores,
          questionnaireVersion: QUESTIONNAIRE_VERSION,
          profileVersion: PROFILE_VERSION,
          updatedAt: clock.now().toISOString(),
        };
        await repo.putProfile(profile);
        dispatch({ type: 'profile', profile });
        const s = stateRef.current.settings;
        if (!s.onboardingDone) await persistSettings({ ...s, onboardingDone: true });
        dispatch({ type: 'pending', answers: {}, theme: null });
        return profile;
      },

      async skipOnboarding() {
        const existing = stateRef.current.profile;
        const profile: Profile = existing ?? {
          answers: {},
          themeId: pack.defaultTheme,
          archetypeId: null,
          profileVersion: PROFILE_VERSION,
          updatedAt: clock.now().toISOString(),
        };
        if (!existing) {
          await repo.putProfile(profile);
          dispatch({ type: 'profile', profile });
        }
        await persistSettings({ ...stateRef.current.settings, onboardingDone: true });
      },

      async setTheme(themeId) {
        const p = stateRef.current.profile;
        const profile: Profile = p
          ? { ...p, themeId, updatedAt: clock.now().toISOString() }
          : { answers: {}, themeId, archetypeId: null, profileVersion: PROFILE_VERSION, updatedAt: clock.now().toISOString() };
        await repo.putProfile(profile);
        dispatch({ type: 'profile', profile });
      },

      async setArchetype(archetypeId) {
        const p = stateRef.current.profile;
        const now = clock.now().toISOString();
        // A complement from the questionnaire stays, unless it would now equal the main archetype
        // or the profile is left open (then there is no "second" voice).
        const secondary =
          p?.secondaryArchetypeId === undefined ? {} : { secondaryArchetypeId: archetypeId !== null && p.secondaryArchetypeId !== archetypeId ? p.secondaryArchetypeId : null };
        const profile: Profile = p
          ? { ...p, archetypeId, archetypeSource: 'manual', ...secondary, updatedAt: now }
          : { answers: {}, themeId: pack.defaultTheme, archetypeId, archetypeSource: 'manual', profileVersion: PROFILE_VERSION, updatedAt: now };
        await repo.putProfile(profile);
        dispatch({ type: 'profile', profile });
      },

      async setLocale(locale) {
        // Texts of the new language first, so the switch never shows missing texts.
        const modules = await loadModules(STARTUP_MODULES, locale);
        const next = { ...stateRef.current.settings, locale };
        await repo.putSettings(next);
        dispatch({ type: 'settings', settings: next, modules });
      },
      setMotion: (motion) => persistSettings({ ...stateRef.current.settings, motion }),
      setCardBack: (cardBack) => persistSettings({ ...stateRef.current.settings, cardBack }),

      revealToday() {
        if (inflightDaily.current) return inflightDaily.current;
        const run = (async () => {
          // Audit F-13: the moment of the tap decides the day, also when loading crosses midnight.
          const now = clock.now();
          const key = localDateKey(now);
          const known = stateRef.current.dailies.find((d) => d.dateKey === key);
          if (known) return known;
          // The record is stored for good, so it waits for its texts: the lens per archetype and card
          // (identity; since B-08 the start no longer waits for it) and reflections 2–3 and ritual 2
          // (cards-deep). Each that cannot load falls back on its own: general lens, core texts.
          const locale = stateRef.current.settings.locale;
          const missing = (['identity', 'cards-deep'] as const).filter((id) => !stateRef.current.modules[id]);
          // KA7: with "all 78" the minors' texts load alongside; a suit that cannot load is left out.
          const allCards = stateRef.current.settings.dailyDeck === 'all';
          const [loaded, minorDeck] = await Promise.all([
            Promise.all(missing.map((id) => loadModules([id], locale).catch(() => ({})))),
            allCards ? minorPack() : Promise.resolve(pack),
          ]);
          const fresh: LoadedModules = Object.assign({}, ...loaded);
          if (Object.keys(fresh).length > 0) dispatch({ type: 'modules', modules: fresh, locale });
          const s = stateRef.current;
          const existing = s.dailies.find((d) => d.dateKey === key);
          if (existing) return existing;
          // Texts must be in the language of the record (a switch during loading drops them).
          const same = s.settings.locale === locale;
          const identity = same ? (s.modules.identity ?? fresh.identity) : s.modules.identity;
          const deep = same ? (s.modules['cards-deep'] ?? fresh['cards-deep']) : undefined;
          const facts = factsOf(s);
          const record = createDailyRecord({
            // The minors' texts are in the language of the record, or the majors alone are drawn.
            pack: same && stateRef.current.settings.dailyDeck === 'all' ? minorDeck : pack,
            clock: { now: () => now },
            rng,
            themeId: s.profile?.themeId ?? pack.defaultTheme,
            archetypeId: s.profile?.archetypeId ?? null,
            locale: s.settings.locale,
            previousCardId: previousDailyCard(s.dailies, key),
            lens: {
              journeyDay: journeyDayToday(facts, key),
              complementId: s.profile?.secondaryArchetypeId ?? null,
              text: (archetypeId, cardId) => identity?.[lensKey(archetypeId, cardId)],
            },
            variety: {
              encounters: (cardId) => cardEncounters(facts).get(cardId)?.days.size ?? 0,
              deep: (cardId) => deepCard(deep, cardId),
            },
          });
          const stored = await repo.addDailyIfAbsent(record);
          dispatch({ type: 'daily', record: stored });
          dispatch({ type: 'today', key: stored.dateKey });
          // From the first stored card on there is something to keep (F-20, web only).
          askToKeepStorage();
          return stored;
        })();
        inflightDaily.current = run;
        void run.finally(() => {
          inflightDaily.current = null;
        });
        return run;
      },

      async startReading(themeId, spreadId = CLASSIC_SPREAD) {
        const existing = stateRef.current.draft;
        if (existing) return existing; // never silently replace an unfinished reading
        if (busy.current) throw new Error('busy');
        busy.current = true;
        try {
          if (spreadId !== CLASSIC_SPREAD) await loadSpreadTexts();
          // KA4: the deck of 78, minus any suit whose texts cannot load (then the majors alone).
          const deck = await minorPack();
          const s = stateRef.current;
          const draft = createSpreadDraft(deck, spreadId, themeId, clock, rng, factsOf(s));
          await repo.putDraft(draft);
          dispatch({ type: 'draft', draft });
          return draft;
        } finally {
          busy.current = false;
        }
      },

      async revealReadingCard(index) {
        const d = stateRef.current.draft;
        if (!d || d.revealed[index]) return;
        const next = revealPosition(d, index);
        await repo.putDraft(next);
        dispatch({ type: 'draft', draft: next });
      },

      async revealAllReading() {
        const d = stateRef.current.draft;
        if (!d) return;
        const next = revealAll(d);
        if (next === d) return;
        await repo.putDraft(next);
        dispatch({ type: 'draft', draft: next });
      },

      async saveReading() {
        const d = stateRef.current.draft;
        if (!d) throw new Error('No reading to save');
        const texts = d.spreadId && d.spreadId !== CLASSIC_SPREAD ? await loadSpreadTexts() : {};
        // A draft with minors needs their texts in the language of the reading (also after a restart).
        const deck = await minorPack();
        const reading = finalizeReading(deck, d, stateRef.current.settings.locale, clock, texts);
        const stored = await repo.saveReading(reading);
        dispatch({ type: 'reading', reading: stored });
        dispatch({ type: 'draft', draft: null });
        return stored;
      },

      async discardReading() {
        await repo.deleteDraft();
        dispatch({ type: 'draft', draft: null });
      },

      async updateDailyNote(dateKey, note) {
        const record = await repo.updateDailyNote(dateKey, note, clock.now().toISOString());
        dispatch({ type: 'daily', record });
      },

      async updateReadingNote(id, note) {
        const reading = await repo.updateReadingNote(id, note, clock.now().toISOString());
        dispatch({ type: 'reading', reading });
      },

      async writeJournalEntry(kind, text, refs = {}) {
        const entry = newJournalEntry(kind, text, refs, clock.now(), newId(rng));
        await repo.putJournalEntry(entry);
        dispatch({ type: 'journal', entry });
        return entry;
      },

      async editJournalEntry(id, text) {
        const existing = stateRef.current.journal.find((j) => j.id === id);
        if (!existing) throw new Error(`No journal entry ${id}`);
        const entry = editedEntry(existing, text, clock.now());
        await repo.putJournalEntry(entry);
        dispatch({ type: 'journal', entry });
      },

      async deleteJournalItem(item) {
        const now = clock.now().toISOString();
        if (item.source === 'daily') {
          dispatch({ type: 'daily', record: await repo.updateDailyNote(item.id, '', now) });
        } else if (item.source === 'reading') {
          dispatch({ type: 'reading', reading: await repo.updateReadingNote(item.id, '', now) });
        } else {
          const existing = stateRef.current.journal.find((j) => j.id === item.id);
          if (!existing || existing.deletedAt !== undefined) return;
          const entry = erasedEntry(existing, clock.now());
          await repo.putJournalEntry(entry);
          dispatch({ type: 'journal', entry });
        }
      },

      async studyCard(cardId, part, answer) {
        const { event, entry } = studyFacts(cardId, part, answer, clock.now(), () => newId(rng));
        dispatch({ type: 'event', event: await repo.appendEvent(event) });
        if (entry) {
          await repo.putJournalEntry(entry);
          dispatch({ type: 'journal', entry });
        }
      },

      async markRitualDone(ritualId) {
        const now = clock.now();
        const dateKey = localDateKey(now);
        if (stateRef.current.events.some((e) => e.type === 'ritual.done' && e.refs.ritualId === ritualId && e.dateKey === dateKey)) return;
        const event: ActivityEvent = { id: newId(rng), type: 'ritual.done', dateKey, at: now.toISOString(), refs: { ritualId } };
        dispatch({ type: 'event', event: await repo.appendEvent(event) });
      },

      async clearAllData() {
        await repo.clearAll();
        const settings = defaultSettings();
        const modules = settings.locale === stateRef.current.settings.locale ? stateRef.current.modules : await loadModules(STARTUP_MODULES, settings.locale);
        dispatch({ type: 'cleared', settings, modules });
      },

      async markSeen(key) {
        const flag = await repo.markSeen(key, clock.now().toISOString());
        dispatch({ type: 'seen', flag });
      },

      async setBirthDate(birthDate) {
        const now = clock.now();
        if (!isPlausibleBirthDate(birthDate, localDateKey(now))) throw new Error('Not a plausible birth date');
        const personal: PersonalData = { ...stateRef.current.personal, birthDate, savedAt: now.toISOString() };
        await repo.putPersonal(personal);
        dispatch({ type: 'personal', personal });
      },

      async deleteBirthDate() {
        await repo.deletePersonal();
        dispatch({ type: 'personal', personal: null });
      },

      async toggleFavorite(kind, id) {
        const key = `${kind}:${id}`;
        const existing = stateRef.current.favorites.find((f) => f.key === key);
        if (existing) {
          await repo.deleteFavorite(key);
          dispatch({ type: 'favorite', favorite: existing, on: false });
          return false;
        }
        const favorite: Favorite = { key, kind, id, createdAt: clock.now().toISOString() };
        await repo.putFavorite(favorite);
        dispatch({ type: 'favorite', favorite, on: true });
        return true;
      },

      async recordEncounter(raw, note, place) {
        // The angel lookup belongs to the Discover chunk; only that screen records encounters, so
        // the start bundle does not carry it (V06 step limit: start JS at most +2 kB).
        const { newEncounterEntry } = await import('../domain/angel.ts');
        const entry = newEncounterEntry(raw, note, place, clock.now(), newId(rng));
        await repo.putJournalEntry(entry);
        dispatch({ type: 'journal', entry });
        return entry;
      },

      loadSnapshot: () => repo.loadAll(),

      newBackupEvent() {
        const now = clock.now();
        return { id: newId(rng), type: 'backup.created', dateKey: localDateKey(now), at: now.toISOString(), refs: {} };
      },

      async recordBackup(event) {
        dispatch({ type: 'event', event: await repo.appendEvent(event) });
      },

      async restoreBackup(data) {
        await repo.replaceAll(data);
        const snap = await repo.loadAll();
        const settings = snap.settings ?? defaultSettings();
        const prev = stateRef.current;
        // Texts of another language first, as with a switch; offline they load again on demand.
        const modules: LoadedModules =
          settings.locale === prev.settings.locale ? prev.modules : await loadModules(STARTUP_MODULES, settings.locale).catch(() => ({}));
        dispatch({ type: 'loaded', state: { ...loadedState(snap, settings, clock.now()), modules, pendingAnswers: {}, pendingTheme: null } });
      },

      setBackupReminder: (on) => persistSettings({ ...stateRef.current.settings, backupReminder: on }),
      setHaptics: (on) => persistSettings({ ...stateRef.current.settings, haptics: on }),
      setDailyDeck: (dailyDeck) => persistSettings({ ...stateRef.current.settings, dailyDeck }),
      setSounds: (on) => persistSettings({ ...stateRef.current.settings, sounds: on }),

      async setReminder(reminder) {
        if (!isReminderTime(reminder.time)) throw new Error('invalid reminder time');
        await persistSettings({ ...stateRef.current.settings, reminder: { on: reminder.on, time: reminder.time } });
      },
    }),
    [repo, clock, rng, pack, persistSettings, loadSpreadTexts, minorPack],
  );

  const t = MESSAGES[state.settings.locale];
  const today = state.dailies.find((d) => d.dateKey === state.todayKey) ?? null;
  const tx = useCallback((module: ModuleId, key: string) => text(state.modules, module, key), [state.modules]);
  const owned = shopState.owned;
  const has = useCallback((right: Right) => entitlements.has(right) || (owned && (EDITION_RIGHTS as readonly string[]).includes(right)), [entitlements, owned]);
  const edition = useMemo<EditionAccess>(
    () => ({
      offer: shopState.offer,
      owned: shopState.owned,
      canBuy: canBuy(shopState),
      async buy() {
        const result = await shop.buy();
        if (result === 'purchased') takeShopAnswer({ ...shopState, owned: true, verified: true });
        return result;
      },
      async restore() {
        return takeShopAnswer(await shop.restore()).owned;
      },
    }),
    [shop, shopState, takeShopAnswer],
  );
  // The screens see the minors whose texts are loaded in the current language (KA2).
  const viewPack = useMemo(() => withMinors(pack, state.modules), [pack, state.modules]);
  const value = useMemo(() => ({ state, actions, pack: viewPack, t, tx, has, edition, today }), [state, actions, viewPack, t, tx, has, edition, today]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp outside AppProvider');
  return ctx;
}
