/**
 * Content modules (V03.3, CONTENT_MASTERPLAN §1). `core` (cards, themes, structure) stays in
 * the start bundle; every other module is a flat text table per locale, loaded on demand
 * through a dynamic import, so the start bundle does not grow with each world.
 *
 * Keys are stable and meaningful ('question.q-calling.prompt'); structure (ids, weights,
 * references) lives in core or in the domain, never in a text table.
 */
import type { Locale } from '../../domain/types.ts';

export type ModuleId =
  | 'identity'
  | 'archetypes'
  | 'chapters'
  | 'journey'
  | 'cards-deep'
  | 'spreads'
  | 'numbers'
  | 'angels'
  | 'symbols'
  | 'moon'
  | 'edition'
  | 'shadow'
  // Minor arcana (KA2): stage 1 and stage 2 per suit, the Premium shadow for all 56.
  | `minor-${'cups' | 'wands' | 'swords' | 'coins'}`
  | `minor-daily-${'cups' | 'wands' | 'swords' | 'coins'}`
  | 'minor-shadow';
export type TextTable = Readonly<Record<string, string>>;

type Loader = () => Promise<{ texts: TextTable }>;

/** Registered modules with one loader per locale. Vite turns each import into its own chunk. */
export const MODULE_LOADERS: Partial<Record<ModuleId, Record<Locale, Loader>>> = {
  identity: {
    de: () => import('./identity.de.ts'),
    en: () => import('./identity.en.ts'),
  },
  archetypes: {
    de: () => import('./archetypes.de.ts'),
    en: () => import('./archetypes.en.ts'),
  },
  chapters: {
    de: () => import('./chapters.de.ts'),
    en: () => import('./chapters.en.ts'),
  },
  journey: {
    de: () => import('./journey.de.ts'),
    en: () => import('./journey.en.ts'),
  },
  'cards-deep': {
    de: () => import('./cards-deep.de.ts'),
    en: () => import('./cards-deep.en.ts'),
  },
  spreads: {
    de: () => import('./spreads.de.ts'),
    en: () => import('./spreads.en.ts'),
  },
  numbers: {
    de: () => import('./numbers.de.ts'),
    en: () => import('./numbers.en.ts'),
  },
  angels: {
    de: () => import('./angels.de.ts'),
    en: () => import('./angels.en.ts'),
  },
  symbols: {
    de: () => import('./symbols.de.ts'),
    en: () => import('./symbols.en.ts'),
  },
  // 0.9.0: the moon (phases, flows, rituals). Loaded by the moon page and the moon row on "Heute".
  moon: {
    de: () => import('./moon.de.ts'),
    en: () => import('./moon.en.ts'),
  },
  // V08.1: Edition texts. Loaded only where the Edition is shown (MONETIZATION_CONCEPT M6).
  edition: {
    de: () => import('./edition.de.ts'),
    en: () => import('./edition.en.ts'),
  },
  // 0.9.3: the shadow of the daily card per archetype × card (Premium). Loaded by its panel on "Heute".
  shadow: {
    de: () => import('./shadow.de.ts'),
    en: () => import('./shadow.en.ts'),
  },
  // KA8: the shadow of a minor as daily card per archetype × card (Premium), loaded by the same panel.
  'minor-shadow': {
    de: () => import('./minor-shadow.de.ts'),
    en: () => import('./minor-shadow.en.ts'),
  },
  // KA3: the minor arcana, stage 1, one module per suit. Loaded when a reading or a card page needs them.
  'minor-cups': {
    de: () => import('./minor-cups.de.ts'),
    en: () => import('./minor-cups.en.ts'),
  },
  'minor-wands': {
    de: () => import('./minor-wands.de.ts'),
    en: () => import('./minor-wands.en.ts'),
  },
  'minor-swords': {
    de: () => import('./minor-swords.de.ts'),
    en: () => import('./minor-swords.en.ts'),
  },
  'minor-coins': {
    de: () => import('./minor-coins.de.ts'),
    en: () => import('./minor-coins.en.ts'),
  },
  // KA6: the minor arcana, stage 2 (theme messages, reflection, ritual). A suit is drawn only with both.
  'minor-daily-cups': {
    de: () => import('./minor-daily-cups.de.ts'),
    en: () => import('./minor-daily-cups.en.ts'),
  },
  'minor-daily-wands': {
    de: () => import('./minor-daily-wands.de.ts'),
    en: () => import('./minor-daily-wands.en.ts'),
  },
  'minor-daily-swords': {
    de: () => import('./minor-daily-swords.de.ts'),
    en: () => import('./minor-daily-swords.en.ts'),
  },
  'minor-daily-coins': {
    de: () => import('./minor-daily-coins.de.ts'),
    en: () => import('./minor-daily-coins.en.ts'),
  },
};

/** Module versions, stored nowhere but reported by the content gate and the build. */
export const MODULE_VERSIONS: Partial<Record<ModuleId, string>> = {
  identity: 'identity-2026-11-27.3',
  archetypes: 'archetypes-2026-11-30.1',
  chapters: 'chapters-2026-11-30.2',
  journey: 'journey-2026-11-27.4',
  'cards-deep': 'cards-deep-2026-11-27.1',
  spreads: 'spreads-2026-12-02.1',
  numbers: 'numbers-2026-11-30.1',
  angels: 'angels-2026-11-28.2',
  symbols: 'symbols-2026-11-28.2',
  moon: 'moon-2026-12-02.1',
  edition: 'edition-2026-12-03.1',
  shadow: 'shadow-2026-12-04.1',
  'minor-shadow': 'minor-shadow-2026-12-05.1',
  'minor-cups': 'minor-cups-2026-12-05.1',
  'minor-wands': 'minor-wands-2026-12-05.1',
  'minor-swords': 'minor-swords-2026-12-05.1',
  'minor-coins': 'minor-coins-2026-12-05.1',
  'minor-daily-cups': 'minor-daily-cups-2026-12-05.1',
  'minor-daily-wands': 'minor-daily-wands-2026-12-05.1',
  'minor-daily-swords': 'minor-daily-swords-2026-12-05.1',
  'minor-daily-coins': 'minor-daily-coins-2026-12-05.1',
};

/** Modules every start needs (onboarding, today). Loaded in parallel with the database. */
export const STARTUP_MODULES: readonly ModuleId[] = ['identity'];

export function registeredModules(): ModuleId[] {
  return Object.keys(MODULE_LOADERS) as ModuleId[];
}

const cache = new Map<string, Promise<TextTable>>();

/** Loads one module for one locale (cached; a failed load is retried next time). */
/** A content module could not be loaded (web offline before first use, or a missing file). */
export class ModuleLoadError extends Error {
  readonly module: string;
  readonly locale: Locale;
  constructor(module: string, locale: Locale, cause?: unknown) {
    super(`Content module could not be loaded: ${module} (${locale})`, { cause });
    this.name = 'ModuleLoadError';
    this.module = module;
    this.locale = locale;
  }
}

export function loadModule(id: ModuleId, locale: Locale): Promise<TextTable> {
  const k = `${id}:${locale}`;
  let p = cache.get(k);
  if (!p) {
    const loader = MODULE_LOADERS[id]?.[locale];
    if (!loader) return Promise.reject(new ModuleLoadError(id, locale));
    p = loader().then(
      (m) => m.texts,
      (e: unknown) => {
        throw new ModuleLoadError(id, locale, e);
      },
    );
    p.catch(() => cache.delete(k));
    cache.set(k, p);
  }
  return p;
}

export type LoadedModules = Partial<Record<ModuleId, TextTable>>;

export async function loadModules(ids: readonly ModuleId[], locale: Locale): Promise<LoadedModules> {
  const tables = await Promise.all(ids.map((id) => loadModule(id, locale)));
  return Object.fromEntries(ids.map((id, i) => [id, tables[i]])) as LoadedModules;
}

/**
 * Text lookup. A module that is not loaded yet gives an empty string (it is on its way).
 * In a loaded module the content gate guarantees completeness, so a missing key is a bug:
 * it shows the key itself (visible in tests) instead of an empty gap.
 */
export function text(modules: LoadedModules, id: ModuleId, key: string): string {
  const table = modules[id];
  if (!table) return '';
  return table[key] ?? key;
}
