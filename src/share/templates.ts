/**
 * The share templates as one table (V07.1, audit F-06): which text modules a template needs, how
 * its model is built, how it is drawn, its file name and its texts. The preview page reads only this
 * table, so a new template is one entry here plus its model, layout and renderer.
 *
 * Every `build` receives the app state but takes from it only ids, the day and counts derived from
 * stored facts (journey day, life path number); the texts come from the published content. A unit
 * test fills every private field of the state (notes, journal, answers, places, the birth date)
 * with marker strings and checks that no model of any template contains one of them.
 */
import type { ShareTemplate } from '../app/router.ts';
import type { AppState } from '../app/store.tsx';
import { getArchetype } from '../content/index.ts';
import { cardFace } from '../content/cards-any.ts';
import { findMinor } from '../content/minor.ts';
import { CARD_KEYWORDS } from '../content/keywords.ts';
import { minorModuleId } from '../content/modules/minor-keys.ts';
import type { ModuleId } from '../content/modules/registry.ts';
import type { ContentPack } from '../content/schema.ts';
import { isLexiconSymbolId } from '../content/symbols.ts';
import { lookupAngel } from '../domain/angel.ts';
import { dateFromKey } from '../domain/clock.ts';
import { southernSky } from '../domain/hemisphere.ts';
import { journeyStation } from '../domain/journey.ts';
import { isMoonPhaseId } from '../domain/moon.ts';
import { numerology } from '../domain/numerology.ts';
import { journeyDayToday } from '../domain/progress.ts';
import { PERSONAL_SYMBOL_DAY, personalSymbol } from '../domain/symbol-discovery.ts';
import { isArchetypeId, type Locale } from '../domain/types.ts';
import { fmt, toRoman } from '../i18n/index.ts';
import type { ScreenMessages } from '../i18n/screens.ts';
import { archetypeShareModel, shortMeaning, lifeNumberShareModel, type ShareFormat, type ShareModel, type ShareRowLabels, type SignShareModel } from './model.ts';
import type * as Render from './render.ts';

type ShareTexts = ScreenMessages['share'];

/** What a template may read: the state (only facts and ids are used), the content, the route id. */
export interface BuildContext {
  state: Pick<AppState, 'settings' | 'profile' | 'dailies' | 'readings' | 'journal' | 'events' | 'personal' | 'todayKey'>;
  pack: ContentPack;
  tx: (module: ModuleId, key: string) => string;
  s: ShareTexts;
  /** The id from the route ('' when the template needs none). */
  id: string;
  /** J1: show the day without the year. */
  showDate: boolean;
}

export interface TemplateDef<M extends ShareModel = ShareModel> {
  /** Content modules the model needs. */
  modules: readonly ModuleId[];
  /** Modules that depend on the state, e.g. the suit of today's card (KA7). */
  moreModules?: (state: BuildContext['state']) => readonly ModuleId[];
  /** A route id the template cannot show: the page answers "not found" instead. */
  invalidId(id: string): boolean;
  /** The model, or null while nothing can be shared yet (no archetype, no birth date, no card today). */
  build(ctx: BuildContext): M | null;
  render(r: typeof Render, model: M, format: ShareFormat): Promise<{ blob: Blob; ms: number }>;
  /** Neutral file name: no name, no date, no text of the person. */
  fileName(model: M, format: ShareFormat): string;
  /** Title of the share sheet next to the app name. */
  shareTitle(model: M, s: ShareTexts): string;
  title(s: ShareTexts): string;
  subtitle?(model: M): string;
  privacy(s: ShareTexts): string;
  unavailable(s: ShareTexts): string;
  alt(model: M, s: ShareTexts): string;
  /** Everything the picture depends on: the same key means the same picture. */
  key(model: M): string;
  /** J1 offers the day without the year. */
  dateOption?: boolean;
}

type ModelOf<T extends ShareModel['template']> = Extract<ShareModel, { template: T }>;

/** Keeps each entry typed with its own model while the table holds the common type. */
const def = <M extends ShareModel>(d: TemplateDef<M>) => d as unknown as TemplateDef;

const rowLabels = (s: ShareTexts): ShareRowLabels => ({ day: s.rowDay, station: s.rowStation, archetype: s.rowArchetype, symbol: s.rowSymbol, lifeNumber: s.rowLifeNumber, exLibris: s.rowExLibris });

/** "29. November" / "November 29": the day without the year (J1). */
export function dayWithoutYear(dateKey: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'de' ? 'de-DE' : 'en-GB', { day: 'numeric', month: 'long' }).format(dateFromKey(dateKey));
}

const factsOf = (state: BuildContext['state']) => ({ dailies: state.dailies, readings: state.readings, journal: state.journal, events: state.events });

/** The personal symbol from journey day 10 (V06.6), with its name from the module `symbols`. */
function symbolOf(ctx: BuildContext, day: number) {
  const id = day >= PERSONAL_SYMBOL_DAY ? personalSymbol(ctx.state.profile?.archetypeId ?? null) : null;
  return { symbolId: id, symbolName: id ? ctx.tx('symbols', `symbol.${id}.name`) : null };
}

export const TEMPLATES: Readonly<Record<ShareTemplate, TemplateDef>> = {
  archetype: def<ModelOf<'archetype'>>({
    modules: ['archetypes'],
    invalidId: (id) => id !== '' && !isArchetypeId(id),
    build: ({ state, pack, tx, id }) => {
      const archetypeId = id === '' ? (state.profile?.archetypeId ?? null) : isArchetypeId(id) ? id : null;
      return archetypeId ? archetypeShareModel(pack, archetypeId, state.settings.locale, (k) => tx('archetypes', k)) : null;
    },
    render: (r, m, f) => r.renderArchetypeCard(m, f),
    fileName: (m, f) => `arcana-${m.archetypeId}-${f}.png`,
    shareTitle: (m) => m.name,
    title: (s) => s.title,
    subtitle: (m) => m.name,
    privacy: (s) => s.privacy,
    unavailable: (s) => s.unavailable,
    alt: (m, s) => fmt(s.previewAlt, { name: m.name }),
    key: (m) => `${m.archetypeId}|${m.locale}`,
  }),

  number: def<ModelOf<'life-number'>>({
    modules: ['numbers'],
    invalidId: (id) => id !== '',
    build: ({ state, tx, s }) => {
      const birthDate = state.personal?.birthDate;
      if (!birthDate) return null;
      // Only the reduced life path number leaves the calculation, never the date (J4).
      const n = numerology(birthDate, state.todayKey).lifePath.value;
      return lifeNumberShareModel(n, state.settings.locale, n > 9 ? s.masterLabel : s.numberLabel, (k) => tx('numbers', k));
    },
    render: (r, m, f) => r.renderLifeNumberCard(m, f),
    fileName: (m, f) => `arcana-life-number-${m.number}-${f}.png`,
    shareTitle: (m, s) => `${s.numberLabel} ${m.number}`,
    title: (s) => s.numberTitle,
    privacy: (s) => s.numberPrivacy,
    unavailable: (s) => s.numberUnavailable,
    alt: (m, s) => fmt(s.numberPreviewAlt, { n: m.number }),
    key: (m) => `${m.number}|${m.locale}`,
  }),

  day: def<ModelOf<'day'>>({
    modules: [],
    // KA7: on a day with a minor, the module of its suit (essence and keywords of the card).
    moreModules: (state) => {
      const today = state.dailies.find((d) => d.dateKey === state.todayKey);
      const suit = today ? findMinor(today.cardId)?.suit : undefined;
      return suit ? [minorModuleId(suit)] : [];
    },
    invalidId: (id) => id !== '',
    build: ({ state, pack, tx, s, showDate }) => {
      const locale = state.settings.locale;
      // Only the card id and the day leave the record; its note and texts stay behind (F-06).
      const today = state.dailies.find((d) => d.dateKey === state.todayKey);
      const major = today ? pack.cards.find((c) => c.id === today.cardId) : undefined;
      // KA7: a minor shows its number and suit sign; essence and keywords come from its suit module
      // (`moreModules`), never from the stored record (F-06).
      const minor = today && !major ? cardFace(pack, today.cardId) : undefined;
      if (!today || !(major ?? minor)) return null;
      const face = (major ?? minor)!;
      const minorText = (part: 'essence' | 'keywords') => {
        if (!minor?.suit) return '';
        const key = `${part}.${minor.id}`;
        const v = tx(minorModuleId(minor.suit), key);
        return v === key ? '' : v;
      };
      const rank = minor?.rank ?? 0;
      return {
        template: 'day',
        cardId: face.id,
        assetId: face.assetId,
        numeral: major ? toRoman(major.order) : rank <= 10 ? String(rank) : '',
        suit: minor?.suit ?? null,
        locale,
        label: s.dayLabel,
        date: showDate ? dayWithoutYear(today.dateKey, locale) : '',
        name: face.title[locale],
        keywords: major ? (CARD_KEYWORDS[major.assetId]?.[locale] ?? '') : minorText('keywords'),
        essence: major ? major.essence[locale] : minorText('essence'),
      };
    },
    render: (r, m, f) => r.renderDayCard(m, f),
    fileName: (m, f) => `arcana-day-${m.assetId.replace(/^card-/, '')}-${f}.png`,
    shareTitle: (m) => m.name,
    title: (s) => s.dayTitle,
    subtitle: (m) => m.name,
    privacy: (s) => s.dayPrivacy,
    unavailable: (s) => s.dayUnavailable,
    alt: (m, s) => fmt(s.dayPreviewAlt, { name: m.name }),
    key: (m) => `${m.cardId}|${m.locale}|${m.date}`,
    dateOption: true,
  }),

  angel: def<SignShareModel>({
    modules: ['angels'],
    // Only the 22 sequences with their own text have a name and a question (J3).
    invalidId: (id) => !lookupAngel(id)?.curated,
    build: ({ state, tx, s, id }) => {
      const l = lookupAngel(id);
      if (!l?.curated) return null;
      const t = (part: string) => tx('angels', `seq.${l.curated}.${part}`);
      return { template: 'angel' as const, signId: l.curated, display: l.display, locale: state.settings.locale, label: s.angelLabel, name: t('title'), meaning: shortMeaning(t('meaning')), question: t('reflection') };
    },
    render: (r, m, f) => r.renderSignCard(m, f),
    fileName: (m, f) => `arcana-angel-${m.display.replace(':', '')}-${f}.png`,
    shareTitle: (m, s) => `${s.angelTitle} ${m.display}`,
    title: (s) => s.angelTitle,
    subtitle: (m) => m.display,
    privacy: (s) => s.angelPrivacy,
    unavailable: (s) => s.angelUnavailable,
    alt: (m, s) => fmt(s.angelPreviewAlt, { n: m.display }),
    key: (m) => `${m.display}|${m.locale}`,
  }),

  symbol: def<SignShareModel>({
    modules: ['symbols'],
    invalidId: (id) => !isLexiconSymbolId(id),
    build: ({ state, tx, s, id }) => {
      if (!isLexiconSymbolId(id)) return null;
      const t = (part: string) => tx('symbols', `symbol.${id}.${part}`);
      return { template: 'symbol' as const, signId: id, display: '', locale: state.settings.locale, label: s.symbolLabel, name: t('name'), meaning: shortMeaning(t('meaning')), question: t('reflection') };
    },
    render: (r, m, f) => r.renderSignCard(m, f),
    fileName: (m, f) => `arcana-symbol-${m.signId}-${f}.png`,
    shareTitle: (m) => m.name,
    title: (s) => s.symbolTitle,
    subtitle: (m) => m.name,
    privacy: (s) => s.symbolPrivacy,
    unavailable: (s) => s.symbolPrivacy,
    alt: (m, s) => fmt(s.symbolPreviewAlt, { name: m.name }),
    key: (m) => `${m.signId}|${m.locale}`,
  }),

  journey: def<ModelOf<'journey'>>({
    modules: ['symbols'],
    invalidId: (id) => id !== '',
    build: (ctx) => {
      const { state, pack, s } = ctx;
      const locale = state.settings.locale;
      const day = journeyDayToday(factsOf(state), state.todayKey);
      const station = journeyStation(day).station;
      const card = pack.cards.find((c) => c.order === station);
      const archetypeId = state.profile?.archetypeId ?? null;
      return {
        template: 'journey',
        locale,
        label: s.journeyLabel,
        day,
        station: fmt(s.stationValue, { k: toRoman(station), card: card ? card.title[locale] : '' }),
        archetype: archetypeId ? getArchetype(pack, archetypeId).name[locale] : null,
        ...symbolOf(ctx, day),
        labels: rowLabels(s),
      };
    },
    render: (r, m, f) => r.renderRecordCard(m, f),
    fileName: (m, f) => `arcana-journey-day-${m.day}-${f}.png`,
    shareTitle: (m, s) => `${s.rowDay} ${m.day}`,
    title: (s) => s.journeyTitle,
    privacy: (s) => s.journeyPrivacy,
    unavailable: (s) => s.journeyPrivacy,
    alt: (m, s) => fmt(s.journeyPreviewAlt, { n: m.day }),
    key: (m) => `${m.day}|${m.station}|${m.archetype ?? ''}|${m.symbolId ?? ''}|${m.locale}`,
  }),

  'ex-libris': def<ModelOf<'ex-libris'>>({
    modules: ['symbols'],
    invalidId: (id) => id !== '',
    build: (ctx) => {
      const { state, pack, s } = ctx;
      const locale = state.settings.locale;
      const day = journeyDayToday(factsOf(state), state.todayKey);
      const archetypeId = state.profile?.archetypeId ?? null;
      const birthDate = state.personal?.birthDate;
      return {
        template: 'ex-libris',
        locale,
        label: s.exLibrisLabel,
        day,
        archetype: archetypeId ? getArchetype(pack, archetypeId).name[locale] : null,
        // Of the numbers only the life path number (D-76): birthday number and personal year stay out.
        lifeNumber: birthDate ? numerology(birthDate, state.todayKey).lifePath.value : null,
        ...symbolOf(ctx, day),
        labels: rowLabels(s),
      };
    },
    render: (r, m, f) => r.renderRecordCard(m, f),
    fileName: (_m, f) => `arcana-ex-libris-${f}.png`,
    shareTitle: (_m, s) => s.exLibrisTitle,
    title: (s) => s.exLibrisTitle,
    privacy: (s) => s.exLibrisPrivacy,
    unavailable: (s) => s.exLibrisPrivacy,
    alt: (_m, s) => s.exLibrisPreviewAlt,
    key: (m) => `${m.day}|${m.archetype ?? ''}|${m.lifeNumber ?? ''}|${m.symbolId ?? ''}|${m.locale}`,
  }),

  moon: def<ModelOf<'moon'>>({
    modules: ['moon'],
    // The id is a phase, never a date: the picture stands for the phase (J6, 0.9.0 Bulk 5).
    invalidId: (id) => !isMoonPhaseId(id),
    build: ({ state, tx, s, id }) => {
      if (!isMoonPhaseId(id)) return null;
      const t = (part: string) => tx('moon', `phase.${id}.${part}`);
      return { template: 'moon' as const, phase: id, south: southernSky(), locale: state.settings.locale, label: s.moonLabel, name: t('name'), meaning: shortMeaning(t('meaning')) };
    },
    render: (r, m, f) => r.renderMoonCard(m, f),
    fileName: (m, f) => `arcana-moon-${m.phase}-${f}.png`,
    shareTitle: (m) => m.name,
    title: (s) => s.moonTitle,
    subtitle: (m) => m.name,
    privacy: (s) => s.moonPrivacy,
    unavailable: (s) => s.moonPrivacy,
    alt: (m, s) => fmt(s.moonPreviewAlt, { name: m.name }),
    key: (m) => `${m.phase}|${m.south}|${m.locale}`,
  }),
};
