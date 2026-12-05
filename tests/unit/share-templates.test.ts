/**
 * Share templates of V07.1 (J1, J3, J5) and the template table (audit F-06): a whitelist of keys
 * per template, no text the person wrote and no birth date in any model, built by the same
 * `build` the preview page uses, and every card fits in both formats and languages.
 */
import { describe, expect, it } from 'vitest';
import { CONTENT } from '../../src/content/index.ts';
import { texts as angelsDe } from '../../src/content/modules/angels.de.ts';
import { texts as angelsEn } from '../../src/content/modules/angels.en.ts';
import { texts as archetypesDe } from '../../src/content/modules/archetypes.de.ts';
import { texts as archetypesEn } from '../../src/content/modules/archetypes.en.ts';
import { texts as minorCoinsDe } from '../../src/content/modules/minor-coins.de.ts';
import { texts as minorCoinsEn } from '../../src/content/modules/minor-coins.en.ts';
import { findMinor } from '../../src/content/minor.ts';
import { texts as moonDe } from '../../src/content/modules/moon.de.ts';
import { texts as moonEn } from '../../src/content/modules/moon.en.ts';
import { texts as numbersDe } from '../../src/content/modules/numbers.de.ts';
import { texts as numbersEn } from '../../src/content/modules/numbers.en.ts';
import type { ModuleId } from '../../src/content/modules/registry.ts';
import { texts as symbolsDe } from '../../src/content/modules/symbols.de.ts';
import { texts as symbolsEn } from '../../src/content/modules/symbols.en.ts';
import { LEXICON_SYMBOL_IDS } from '../../src/content/symbols.ts';
import { CURATED_SEQUENCES, lookupAngel } from '../../src/domain/angel.ts';
import { dateFromKey, localDateKey } from '../../src/domain/clock.ts';
import { MOON_PHASES } from '../../src/domain/moon.ts';
import { numerology } from '../../src/domain/numerology.ts';
import type { DailyRecord, JournalEntry, Locale, Reading } from '../../src/domain/types.ts';
import { screensDe } from '../../src/i18n/screens.de.ts';
import { screensEn } from '../../src/i18n/screens.en.ts';
import {
  brandingShare,
  fitsDay,
  fitsRecord,
  fitsSign,
  layoutDayCard,
  layoutRecordCard,
  layoutSignCard,
  recordView,
  SYMBOL_PICTURE_MAX,
  type Measure,
} from '../../src/share/layout.ts';
import {
  shortMeaning,
  isComplete,
  SHARE_MODEL_IS_PRIVATE_SAFE,
  SHARE_MODEL_KEYS,
  SHARE_ROW_LABEL_KEYS,
  SHARE_SIZE,
  type DayCardShareModel,
  type ExLibrisShareModel,
  type JourneyShareModel,
  type MoonShareModel,
  type NoPrivateFields,
  type ShareModel,
  type SignShareModel,
} from '../../src/share/model.ts';
import { TEMPLATES, type BuildContext } from '../../src/share/templates.ts';
import { SHARE_TEMPLATES } from '../../src/app/router.ts';

const measure: Measure = (text, font) => {
  const size = Number(/(\d+)px/.exec(font)?.[1] ?? 16);
  return text.length * size * (font.includes('Manrope') ? 0.56 : 0.5);
};

const TABLES: Record<Locale, Partial<Record<ModuleId, Readonly<Record<string, string>>>>> = {
  de: { archetypes: archetypesDe, numbers: numbersDe, angels: angelsDe, symbols: symbolsDe, moon: moonDe, 'minor-coins': minorCoinsDe },
  en: { archetypes: archetypesEn, numbers: numbersEn, angels: angelsEn, symbols: symbolsEn, moon: moonEn, 'minor-coins': minorCoinsEn },
};

/** Markers in every field the person writes or that is private; none may reach a share model. */
const MARK = 'PRIVAT-MARKER';
const BIRTH = '1987-03-14';
const TODAY = '2026-11-29';
const addDays = (key: string, n: number) => {
  const d = dateFromKey(key);
  d.setDate(d.getDate() + n);
  return localDateKey(d);
};

function state(locale: Locale, days = 12): BuildContext['state'] {
  const dailies: DailyRecord[] = Array.from({ length: days }, (_, i) => {
    const dateKey = addDays(TODAY, i - days + 1);
    const card = CONTENT.cards[(i * 5) % CONTENT.cards.length]!;
    return {
      dateKey,
      deckId: card.deckId,
      cardId: card.id,
      themeId: 'self',
      archetypeId: 'seeker',
      locale,
      contentVersion: 'test',
      content: { cardId: card.id, cardOrder: card.order, cardTitle: `${MARK}-title`, essence: `${MARK}-essence`, message: `${MARK}-message`, lens: `${MARK}-lens`, reflection: `${MARK}-q`, ritual: `${MARK}-r`, themeLabel: `${MARK}-theme` },
      revealedAt: `${dateKey}T08:00:00.000Z`,
      note: `${MARK}-note-${i}`,
      notedAt: `${dateKey}T09:00:00.000Z`,
    } as DailyRecord;
  });
  const journal = [
    { id: 'j1', kind: 'free', dateKey: TODAY, text: `${MARK}-journal`, refs: {}, createdAt: `${TODAY}T10:00:00.000Z`, updatedAt: `${TODAY}T10:00:00.000Z` },
    { id: 'j2', kind: 'number-encounter', dateKey: TODAY, text: `${MARK}-encounter`, refs: { sequence: '111', place: `${MARK}-place` }, createdAt: `${TODAY}T11:00:00.000Z`, updatedAt: `${TODAY}T11:00:00.000Z` },
    { id: 'j3', kind: 'moon-intention', dateKey: TODAY, text: `${MARK}-intention`, refs: { moonCycle: '2026-11-09' }, createdAt: `${TODAY}T12:00:00.000Z`, updatedAt: `${TODAY}T12:00:00.000Z` },
    { id: 'j4', kind: 'moon-reflection', dateKey: TODAY, text: `${MARK}-reflection`, refs: { moonCycle: '2026-11-09' }, createdAt: `${TODAY}T13:00:00.000Z`, updatedAt: `${TODAY}T13:00:00.000Z` },
  ] as JournalEntry[];
  const readings = [{ id: 'r1', note: `${MARK}-reading-note`, createdAt: `${TODAY}T12:00:00.000Z`, dateKey: TODAY } as unknown as Reading];
  return {
    settings: { locale, motion: 'system', onboardingDone: true },
    profile: { answers: { q1: `${MARK}-answer` } as never, themeId: 'self', archetypeId: 'seeker', secondaryArchetypeId: 'sage', scores: { seeker: 9 } as never },
    dailies,
    readings,
    journal,
    events: [],
    personal: { birthDate: BIRTH, savedAt: `${TODAY}T07:00:00.000Z` },
    todayKey: TODAY,
  } as unknown as BuildContext['state'];
}

const ctx = (locale: Locale, id = '', extra: Partial<BuildContext> = {}): BuildContext => ({
  state: state(locale),
  pack: CONTENT,
  tx: (m, k) => TABLES[locale][m]?.[k] ?? '',
  s: (locale === 'de' ? screensDe : screensEn).share,
  id,
  showDate: true,
  ...extra,
});

const ID: Record<string, string> = { archetype: '', number: '', day: '', angel: '11:11', symbol: 'eye', journey: '', 'ex-libris': '', moon: 'waxing-crescent' };

describe('share template table (V07.1, F-06)', () => {
  it('has an entry for every route template, and every entry builds a complete model', () => {
    expect(Object.keys(TEMPLATES).sort()).toEqual([...SHARE_TEMPLATES].sort());
    for (const t of SHARE_TEMPLATES)
      for (const locale of ['de', 'en'] as const) {
        const m = TEMPLATES[t].build(ctx(locale, ID[t]));
        expect(m, `${t} ${locale}`).not.toBeNull();
        expect(isComplete(m!), `${t} ${locale}`).toBe(true);
      }
  });

  it('holds only the whitelisted keys of its template', () => {
    for (const t of SHARE_TEMPLATES) {
      const m = TEMPLATES[t].build(ctx('de', ID[t]))!;
      expect(Object.keys(m).sort(), t).toEqual([...SHARE_MODEL_KEYS[m.template]].sort());
      if ('labels' in m) expect(Object.keys(m.labels).sort()).toEqual([...SHARE_ROW_LABEL_KEYS].sort());
    }
  });

  it('never contains a note, journal text, place, answer, stored day text or the birth date', () => {
    const birth = numerology(BIRTH, TODAY);
    for (const t of SHARE_TEMPLATES)
      for (const locale of ['de', 'en'] as const)
        for (const showDate of [true, false]) {
          const json = JSON.stringify(TEMPLATES[t].build(ctx(locale, ID[t], { showDate })));
          expect(json, t).not.toContain(MARK);
          expect(json, t).not.toMatch(/1987|03-14|14\.03|14\. März|March 14/);
          // Ex Libris (D-76): of the numbers only the life path number, never birthday number or personal year.
          expect(json).not.toMatch(/birthday|personalYear/i);
          if (t === 'ex-libris') expect((TEMPLATES[t].build(ctx(locale)) as ExLibrisShareModel).lifeNumber).toBe(birth.lifePath.value);
        }
  });

  it('cannot carry a free text field at type level either (F-06 a)', () => {
    expect(SHARE_MODEL_IS_PRIVATE_SAFE).toBe(true);
    // @ts-expect-error a daily card with a text field must not type-check
    const a: NoPrivateFields<DayCardShareModel & { text: string }> = true;
    // @ts-expect-error an Ex Libris with the birthday number must not type-check
    const b: NoPrivateFields<ExLibrisShareModel & { birthdayNumber: number }> = true;
    // @ts-expect-error a sign card with a place must not type-check
    const c: NoPrivateFields<SignShareModel & { place: string }> = true;
    expect([a, b, c]).toHaveLength(3);
  });

  it('builds the daily card from the card id and the day only, with the day optional and without the year', () => {
    const on = TEMPLATES.day.build(ctx('de')) as DayCardShareModel;
    const off = TEMPLATES.day.build(ctx('de', '', { showDate: false })) as DayCardShareModel;
    expect(on.date).toBe('29. November');
    expect((TEMPLATES.day.build(ctx('en')) as DayCardShareModel).date).toBe('29 November');
    expect(off.date).toBe('');
    const card = CONTENT.cards.find((c) => c.id === on.cardId)!;
    expect([on.name, on.essence]).toEqual([card.title.de, card.essence.de]);
    expect(TEMPLATES.day.key(on)).not.toBe(TEMPLATES.day.key(off));
    // Not drawn today: nothing to share.
    const before = ctx('de');
    before.state = { ...before.state, dailies: before.state.dailies.filter((d) => d.dateKey !== TODAY) };
    expect(TEMPLATES.day.build(before)).toBeNull();
  });

  it('KA7: a day with a minor shares its number, suit sign and texts of its suit module, never the stored ones', () => {
    const minorDay = (locale: Locale, cardId: string): BuildContext => {
      const c = ctx(locale);
      const card = findMinor(cardId)!;
      const dailies = c.state.dailies.map((d) =>
        d.dateKey === TODAY ? { ...d, cardId, content: { ...d.content, cardId, cardOrder: card.rank } } : d,
      );
      return { ...c, state: { ...c.state, dailies } };
    };
    expect(TEMPLATES.day.moreModules!(minorDay('de', 'coins-07').state)).toEqual(['minor-coins']);
    expect(TEMPLATES.day.moreModules!(state('de'))).toEqual([]);
    for (const locale of ['de', 'en'] as const) {
      const seven = TEMPLATES.day.build(minorDay(locale, 'coins-07')) as DayCardShareModel;
      expect(seven).toMatchObject({ cardId: 'coins-07', assetId: 'card-coins-07', numeral: '7', suit: 'coins', name: findMinor('coins-07')!.title[locale] });
      expect(seven.essence).toBe(TABLES[locale]['minor-coins']!['essence.coins-07']);
      expect(seven.keywords).toBe(TABLES[locale]['minor-coins']!['keywords.coins-07']);
      expect(isComplete(seven)).toBe(true);
      expect(JSON.stringify(seven)).not.toContain(MARK);
      expect(Object.keys(seven).sort()).toEqual([...SHARE_MODEL_KEYS.day].sort());
      for (const format of ['story', 'feed'] as const) expect(fitsDay(layoutDayCard(seven, format, measure)), `${locale} ${format}`).toBe(true);
      // A court card shows the sign alone.
      const king = TEMPLATES.day.build(minorDay(locale, 'coins-king')) as DayCardShareModel;
      expect([king.numeral, king.suit]).toEqual(['', 'coins']);
      const face = layoutDayCard(king, 'story', measure).face;
      expect(face.sign).toMatchObject({ suit: 'coins', gap: 0 });
    }
    // Without its module the model stays incomplete (nothing is drawn), it never borrows the record.
    const bare = { ...minorDay('de', 'coins-07'), tx: () => '' };
    const m = TEMPLATES.day.build(bare) as DayCardShareModel;
    expect([m.essence, m.keywords]).toEqual(['', '']);
    expect(isComplete(m)).toBe(false);
  });

  it('shares only the 22 angel numbers with their own reading, and only lexicon symbols', () => {
    expect(TEMPLATES.angel.invalidId('11:11')).toBe(false);
    expect(TEMPLATES.angel.invalidId('1111')).toBe(false);
    expect(TEMPLATES.angel.invalidId('4729')).toBe(true);
    expect(TEMPLATES.angel.invalidId('')).toBe(true);
    expect(TEMPLATES.symbol.invalidId('eye')).toBe(false);
    expect(TEMPLATES.symbol.invalidId('dragon')).toBe(true);
    expect(TEMPLATES.number.build({ ...ctx('de'), state: { ...state('de'), personal: null } })).toBeNull();
  });

  it('J6 (0.9.0): shares a moon phase by its name, never a date, and only the phase and its meaning', () => {
    for (const phase of MOON_PHASES) expect(TEMPLATES.moon.invalidId(phase), phase).toBe(false);
    for (const id of ['', '2026-12-24', 'blue-moon', 'Full']) expect(TEMPLATES.moon.invalidId(id), id).toBe(true);
    const m = TEMPLATES.moon.build(ctx('de', 'full')) as MoonShareModel;
    expect([m.name, m.label]).toEqual(['Vollmond', 'Mondphase · symbolische Deutung']);
    expect(moonDe['phase.full.meaning']!.startsWith(m.meaning)).toBe(true);
    expect((TEMPLATES.moon.build(ctx('en', 'full')) as MoonShareModel).name).toBe('Full Moon');
    expect(TEMPLATES.moon.key(m)).toBe(`full|${m.south}|de`);
  });

  it('shows the personal symbol only from journey day 10, and leaves rows without a fact out', () => {
    const early = { ...ctx('de'), state: state('de', 5) };
    const j = TEMPLATES.journey.build(early) as JourneyShareModel;
    expect([j.day, j.symbolId]).toEqual([5, null]);
    expect(recordView(j).rows.map((r) => r.label)).toEqual(['Station', 'Archetyp']);
    const late = TEMPLATES.journey.build(ctx('de')) as JourneyShareModel;
    expect(late.day).toBe(12);
    expect(late.symbolId).not.toBeNull();
    const neutral = { ...ctx('en'), state: { ...state('en'), profile: null, personal: null } };
    const ex = TEMPLATES['ex-libris'].build(neutral) as ExLibrisShareModel;
    expect(recordView(ex).rows.map((r) => r.label)).toEqual(['Journey day']);
    expect(recordView(ex).title).toBe('Ex libris');
  });

  it('takes the sentence of each meaning that names the tradition as the short meaning', () => {
    for (const [tables, word] of [
      [[angelsDe, symbolsDe], /traditionell|steht\b.*\bfür/i],
      [[angelsEn, symbolsEn], /traditionally|stands for/i],
    ] as const) {
      const meanings = [...CURATED_SEQUENCES.map((s) => tables[0][`seq.${s}.meaning`]!), ...LEXICON_SYMBOL_IDS.map((id) => tables[1][`symbol.${id}.meaning`]!)];
      for (const m of meanings) {
        const short = shortMeaning(m);
        expect(short.length, short).toBeGreaterThanOrEqual(40);
        expect(short.length, short).toBeLessThanOrEqual(200);
        expect(short, short).toMatch(word);
        expect(short, short).toMatch(/[.!?]$/);
        expect(m.includes(short)).toBe(true);
      }
    }
    // J6 (0.9.0): every phase in both languages; its first sentence already names the tradition.
    for (const [table, word] of [
      [moonDe, /traditionell|steht\b.*\bfür/i],
      [moonEn, /traditionally|stands for/i],
    ] as const)
      for (const phase of MOON_PHASES) {
        const m = table[`phase.${phase}.meaning`]!;
        const short = shortMeaning(m);
        expect(short, short).toMatch(word);
        expect(short.length, short).toBeLessThanOrEqual(200);
        expect(m.includes(short), short).toBe(true);
      }
    // The form of the number is not its meaning: the next sentence is taken (1234, 666).
    expect(shortMeaning(angelsDe['seq.1234.meaning']!)).toMatch(/^Traditionell steht sie für Fortschritt/);
    expect(shortMeaning(angelsEn['seq.666.meaning']!)).toMatch(/^Six stands for care/);
  });
});

describe('share card layouts of V07.1 fit (J1, J3, J5)', () => {
  const formats = ['story', 'feed'] as const;

  it('daily card: all 22 cards, both languages and formats, with and without the day', () => {
    for (const card of CONTENT.cards)
      for (const locale of ['de', 'en'] as const)
        for (const format of formats)
          for (const date of ['', locale === 'de' ? '30. September' : '30 September']) {
            const l = layoutDayCard({ numeral: 'XVIII', label: (locale === 'de' ? screensDe : screensEn).share.dayLabel, date, name: card.title[locale], keywords: 'Aufbruch · Vertrauen · Neugier', essence: card.essence[locale] }, format, measure);
            expect(fitsDay(l), `${card.id} ${locale} ${format} ${date}`).toBe(true);
            expect([l.width, l.height]).toEqual([SHARE_SIZE[format].width, SHARE_SIZE[format].height]);
            expect(brandingShare(l)).toBeLessThanOrEqual(0.06);
            expect(l.art.width).toBeLessThanOrEqual(720);
          }
  });

  it('angel numbers and symbols: all 22 and all 24, both languages and formats', () => {
    for (const locale of ['de', 'en'] as const) {
      const models: ShareModel[] = [
        ...CURATED_SEQUENCES.map((seq) => TEMPLATES.angel.build(ctx(locale, lookupAngel(seq)!.display))!),
        ...LEXICON_SYMBOL_IDS.map((id) => TEMPLATES.symbol.build(ctx(locale, id))!),
      ];
      for (const m of models as SignShareModel[])
        for (const format of formats) {
          const l = layoutSignCard(m, format, measure);
          expect(fitsSign(l), `${m.signId} ${locale} ${format} ${l.scale}`).toBe(true);
          expect(brandingShare(l)).toBeLessThanOrEqual(0.06);
          if (m.display) expect(l.numeral?.text).toBe(m.display);
          else expect(l.picture!.width).toBeLessThanOrEqual(SYMBOL_PICTURE_MAX);
        }
    }
  });

  it('J6 moon phase: all eight phases, both languages and formats, with the drawn moon and no question', () => {
    for (const locale of ['de', 'en'] as const)
      for (const phase of MOON_PHASES) {
        const m = TEMPLATES.moon.build(ctx(locale, phase)) as MoonShareModel;
        for (const format of formats) {
          const l = layoutSignCard({ display: '', label: m.label, name: m.name, meaning: m.meaning, question: '' }, format, measure);
          expect(fitsSign(l), `${phase} ${locale} ${format} ${l.scale}`).toBe(true);
          expect(brandingShare(l)).toBeLessThanOrEqual(0.06);
          expect(l.numeral).toBeNull();
          expect(l.picture!.width).toBeLessThanOrEqual(SYMBOL_PICTURE_MAX);
          expect(l.question.lines).toEqual([]);
          // nothing below the meaning but the panel's own margin
          expect(l.panel.y + l.panel.height - (l.meaning.box.y + l.meaning.box.height)).toBeLessThanOrEqual(60);
        }
      }
  });

  it('journey day and Ex Libris: early and late, with and without archetype, number and symbol', () => {
    for (const locale of ['de', 'en'] as const)
      for (const days of [1, 9, 10, 40])
        for (const neutral of [false, true]) {
          const c = ctx(locale);
          c.state = { ...state(locale, days), ...(neutral ? { profile: null, personal: null } : {}) };
          for (const m of [TEMPLATES.journey.build(c) as JourneyShareModel, TEMPLATES['ex-libris'].build(c) as ExLibrisShareModel])
            for (const format of formats) {
              const l = layoutRecordCard(recordView(m), format, measure);
              expect(fitsRecord(l), `${m.template} ${locale} ${days} ${neutral} ${format}`).toBe(true);
              expect(brandingShare(l)).toBeLessThanOrEqual(0.06);
              expect(l.picture === null).toBe(m.symbolId === null);
            }
        }
  });

  it('every file name is neutral: no name, no date, no text of the person', () => {
    for (const t of SHARE_TEMPLATES)
      for (const format of formats) {
        const name = TEMPLATES[t].fileName(TEMPLATES[t].build(ctx('de', ID[t]))!, format);
        expect(name).toMatch(/^arcana-[a-z0-9-]+-(story|feed)\.png$/);
        expect(name).not.toMatch(/2026|1987|privat/i);
      }
  });
});

describe('dates for the fixtures', () => {
  it('uses local calendar days', () => {
    expect(localDateKey(new Date(2026, 10, 29, 12))).toBe(TODAY);
  });
});
