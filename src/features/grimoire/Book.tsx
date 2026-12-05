/**
 * The Grimoire as a book (V05.3, PRODUCT_SYSTEMS E, S-55): the cover with the names of one's
 * archetypes, the Ex Libris (E4, V06.6) and the contents, then a page per chapter. Cards, symbols,
 * journal, rituals, numbers and the moon (0.9.0) live here; archetypes and journey keep their pages
 * from V04.
 * Everything shown is derived from stored facts. Loaded as its own chunk.
 */
import { cardFace } from '../../content/cards-any.ts';
import { MINOR_CARDS, MINOR_SUITS, minorsOfSuit } from '../../content/minor.ts';
import type { CardFace } from '../../content/schema.ts';
import { CardNumeral } from '../../ui/SuitGlyph.tsx';
import { memo, useEffect, useMemo, useRef, useState, type JSX } from 'react';
import { RING_RADII, STARMAP_VIEW, starMapModel } from '../../domain/starmap.ts';
import { navigate, type BookPage, type ParsedRoute } from '../../app/router.ts';
import { factsOf, useApp } from '../../app/store.tsx';
import { useModules } from '../../app/useModules.ts';
import { getArchetype } from '../../content/index.ts';
import { LEXICON_SYMBOL_IDS, type LexiconSymbolId } from '../../content/symbols.ts';
import { encounterCounts, lookupAngel } from '../../domain/angel.ts';
import { BOOK_OPENED, bookChapters, CHAPTER_PATH, metRituals, newCardLevels, type BookChapterId } from '../../domain/book.ts';
import { dateFromKey } from '../../domain/clock.ts';
import { availableFilters, indexJournal, journalItems, queryJournal, type JournalFilter, type JournalItem } from '../../domain/journal.ts';
import { cycleNewMoon, isMoonKind, moonCycles } from '../../domain/moon-journal.ts';
import { numerology } from '../../domain/numerology.ts';
import { cardEncounters, cardLevel, journeyDays, journeyDayToday, levelCounts } from '../../domain/progress.ts';
import { discoveredSymbols, PERSONAL_SYMBOL_DAY, personalSymbol } from '../../domain/symbol-discovery.ts';
import { LEVEL_PHASE } from '../../domain/study.ts';
import type { DailyRecord, Reading } from '../../domain/types.ts';
import { availableChapters, availableReviews, unseenKeys } from '../../domain/unlocks.ts';
import { fmt, formatDate, toRoman } from '../../i18n/index.ts';
import { useScreenText } from '../../i18n/screens.ts';
import { ConfirmDialog, useToast } from '../../ui/feedback.tsx';
import { Medallion } from '../../ui/Medallion.tsx';
import { MoonPhase } from '../../ui/MoonPhase.tsx';
import { Flank } from '../../ui/Ornaments.tsx';
import { OracleCard } from '../../ui/OracleCard.tsx';
import { PillarCard } from '../pillar/Pillar.tsx';
import { DetailHeader } from './DetailShell.tsx';
import './book.css';

const base = import.meta.env.BASE_URL;
const vignette = (name: BookChapterId | 'tailpiece') => `${base}world/vignettes/${name}.webp`;
/** Numerals follow the chapters shown: the moon chapter appears with the first moon entry. */
const numberOf = (id: BookChapterId, shown: readonly BookChapterId[]) => toRoman(shown.indexOf(id) + 1);
const symbolThumb = (id: LexiconSymbolId) => `${base}symbols/thumbs/${id}.webp`;

/* ------------------------------------------------------------------ Cover */

export function Book() {
  const { t, pack, state, actions } = useApp();
  const s = useScreenText().book;
  const locale = state.settings.locale;
  const facts = factsOf(state);
  const counts = levelCounts(cardEncounters(facts));
  const journal = journalItems(facts).length;
  const rituals = metRituals(state.dailies, state.events).length;
  const day = journeyDayToday(facts, state.todayKey);
  const journeyNew = unseenKeys([...availableReviews(facts), ...availableChapters(facts, state.profile, pack.questions)], state.seen).size > 0;
  const symbols = discoveredSymbols(facts, state.profile?.archetypeId ?? null).size;
  const year = state.personal?.birthDate ? numerology(state.personal.birthDate, state.todayKey).personalYear.value : null;
  const cardsNew = newCardLevels(facts, state.seen).size > 0;
  const opened = state.seen.some((f) => f.key === BOOK_OPENED);
  const chapters = bookChapters(state.journal);
  const cycles = moonCycles(state.journal).length;

  // The first visit marks the start of the "new" glow (E2), so an update does not light up every card.
  useEffect(() => {
    if (!opened) void actions.markSeen(BOOK_OPENED).catch(() => undefined);
  }, [opened, actions]);

  const profile = state.profile;
  const main = profile?.archetypeId ? getArchetype(pack, profile.archetypeId) : null;
  const second = main && profile?.secondaryArchetypeId ? getArchetype(pack, profile.secondaryArchetypeId) : null;
  const names = [main, second].filter((a) => a !== null && a !== undefined).map((a) => a!.name[locale]);

  const count = (id: BookChapterId): string => {
    switch (id) {
      case 'cards':
        return fmt(s.cardsCount, { n: counts[1], total: pack.cards.length + MINOR_CARDS.length });
      case 'archetypes':
        return s.archetypesCount;
      case 'journal':
        return journal === 0 ? s.journalCountNone : journal === 1 ? s.journalCountOne : fmt(s.journalCount, { n: journal });
      case 'rituals':
        return rituals === 0 ? s.ritualsCountNone : rituals === 1 ? s.ritualsCountOne : fmt(s.ritualsCount, { n: rituals });
      case 'journey':
        return day === 0 ? s.journeyCountNone : fmt(s.journeyCount, { n: day });
      case 'symbols':
        return symbols === 0 ? s.symbolsCountNone : fmt(s.symbolsCount, { n: symbols, total: LEXICON_SYMBOL_IDS.length });
      case 'numbers':
        return year === null ? s.numbersCountNone : fmt(s.numbersCount, { n: year });
      case 'moon':
        return cycles === 1 ? s.moonCountOne : fmt(s.moonCount, { n: cycles });
    }
  };
  const isNew = (id: BookChapterId) => (id === 'cards' && cardsNew) || (id === 'journey' && journeyNew);

  return (
    <div className="screen book">
      <header className="screen-head">
        <Flank className="screen-head__flank">{s.eyebrow}</Flank>
        <h1 className="display h1" tabIndex={-1}>
          {t.grimoire.title}
        </h1>
      </header>

      <figure className="book__cover">
        <img src={`${base}world/grimoire-book.webp`} width={900} height={600} alt="" decoding="async" />
        {names.length ? <figcaption className="book__owner">{names.join(' · ')}</figcaption> : null}
      </figure>

      <StarMapTile day={day} />

      <ExLibris />

      <section className="book-page book__contents" aria-labelledby="book-contents">
        <h2 id="book-contents" className="book-page__title">
          {s.contents}
        </h2>
        <ol className={chapters.length > 7 ? 'book__chapters book__chapters--eight' : 'book__chapters'}>
          {chapters.map((id) => (
            <li key={id}>
              <button type="button" className="book__chapter" onClick={() => navigate(CHAPTER_PATH[id])}>
                <img className="book__vignette" src={vignette(id)} width={52} height={52} alt="" decoding="async" />
                <span className="book__num">{numberOf(id, chapters)}</span>{' '}
                <span className="book__chapter-text">
                  <span className="book__chapter-title">{s.chapters[id]}</span>
                  <span className="book__count">{count(id)}</span>
                </span>
                {isNew(id) ? <span className="chip chip--new book__new">{t.common.new}</span> : null}
                <span className="book__chevron" aria-hidden="true">
                  ›
                </span>
              </button>
            </li>
          ))}
        </ol>
        <img className="book-page__tail" src={vignette('tailpiece')} width={96} height={96} alt="" decoding="async" />
      </section>

      {state.skippedCorrupt > 0 ? <p className="notice notice--error">{fmt(t.errors.corrupt, { n: state.skippedCorrupt })}</p> : null}
    </div>
  );
}

/* --------------------------------------------------------------- Star map */

/**
 * 0.8.1 (D-97): the star map had only one way in, the last chapter of the book. This tile at the
 * top shows it in small, as it stands today, and opens it.
 */
function StarMapTile({ day }: { day: number }) {
  const s = useScreenText().book;
  const map = starMapModel(day);
  const c = STARMAP_VIEW.width / 2;
  return (
    <button type="button" className="book-starmap" onClick={() => navigate('/grimoire/journey?from=/grimoire')}>
      <svg className="book-starmap__map" viewBox={`0 0 ${STARMAP_VIEW.width} ${STARMAP_VIEW.height}`} aria-hidden="true">
        {RING_RADII.map((r) => (
          <circle key={r} cx={c} cy={c} r={r} className="book-starmap__ring" />
        ))}
        {map.nodes.map((n) => (
          <circle key={n.station} cx={n.x} cy={n.y} r={n.state === 'current' ? 13 : 8} className={`book-starmap__star book-starmap__star--${n.state}`} />
        ))}
      </svg>
      <span className="book-starmap__text">
        <span className="book-starmap__title">{s.starMapTitle}</span>
        <span className="book__count">{day === 0 ? s.starMapHint : `${fmt(s.journeyCount, { n: day })} · ${s.starMapHint}`}</span>
      </span>
      <span className="book__chevron" aria-hidden="true">
        ›
      </span>
    </button>
  );
}

/* -------------------------------------------------------------- Ex Libris */

/**
 * The personal first page (E4, D-69): archetype, core numbers, the personal symbol from journey day
 * 10, the journey day and the most noted angel number. Rows appear only with their facts; without
 * a birth date the numbers are an invitation, never an empty row (G13).
 */
function ExLibris() {
  const { pack, state, tx, has } = useApp();
  const s = useScreenText().book;
  const locale = state.settings.locale;
  const facts = factsOf(state);
  const archetypeId = state.profile?.archetypeId ?? null;
  const archetype = archetypeId ? getArchetype(pack, archetypeId) : null;
  const core = state.personal?.birthDate ? numerology(state.personal.birthDate, state.todayKey) : null;
  const symbol = journeyDays(facts) >= PERSONAL_SYMBOL_DAY ? personalSymbol(archetypeId) : null;
  const { status } = useModules(symbol ? ['numbers', 'symbols'] : ['numbers']);
  const ready = status === 'ready';
  const angel = encounterCounts(state.journal)[0];
  const rows: Array<{ label: string; value: string; img?: string }> = [];
  if (archetype) rows.push({ label: s.exArchetype, value: archetype.name[locale] });
  if (core) rows.push({ label: s.exLifePath, value: String(core.lifePath.value) }, { label: s.exYear, value: String(core.personalYear.value) });
  if (symbol) rows.push({ label: s.exSymbol, value: ready ? tx('symbols', `symbol.${symbol}.name`) : '\u00a0', img: symbolThumb(symbol) });
  rows.push({ label: s.exDay, value: String(journeyDayToday(facts, state.todayKey)) });
  if (angel) rows.push({ label: s.exAngel, value: lookupAngel(angel.sequence)?.display ?? angel.sequence });

  return (
    <section className="book-page book__exlibris" aria-labelledby="book-exlibris">
      <h2 id="book-exlibris" className="book-page__title">
        {s.exLibris}
      </h2>
      <p className="book__exlibris-intro">{ready ? tx('numbers', 'frame.exLibris') : '\u00a0'}</p>
      <dl className="book__exlibris-list">
        {rows.map((r) => (
          <div key={r.label} className="book__exlibris-row">
            <dt>{r.label}</dt>
            <dd>
              {r.img ? <img src={r.img} alt="" width={28} height={28} decoding="async" /> : null}
              {r.value}
            </dd>
          </div>
        ))}
      </dl>
      {/* V08: the seal of the ARCANA Edition, drawn in code; only with the right. */}
      {has('edition.identity') ? (
        <p className="book__seal">
          <svg className="book__seal-mark" viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
            <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="24" cy="24" r="17.5" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="1.2 2.6" />
            <path fill="currentColor" d="M24 9c.5 7.8 1.6 11.7 3.6 13.4 1.4 1.2 3.6 1.5 6.4 1.6-2.8.1-5 .4-6.4 1.6C25.600 27.3 24.500 31.200 24 39c-.5-7.800-1.600-11.700-3.600-13.400-1.400-1.200-3.600-1.500-6.400-1.600 2.800-.1 5-.4 6.400-1.600C22.400 20.700 23.500 16.800 24 9z" />
          </svg>
          <span>{s.exSeal}</span>
        </p>
      ) : null}
      {core ? null : (
        <button type="button" className="text-link book__exlibris-invite" onClick={() => navigate('/me/birthdate?from=/grimoire')}>
          {s.exBirthdate}
        </button>
      )}
      <button type="button" className="text-link book__exlibris-share" onClick={() => navigate('/share/ex-libris?from=/grimoire')}>
        {s.exShare}
      </button>
    </section>
  );
}

/* --------------------------------------------------------------- Chapters */

function ChapterHead({ id, count, intro }: { id: BookChapterId; count: string; intro: string }) {
  const s = useScreenText().book;
  const { state } = useApp();
  return (
    <header className="chapter-head">
      <img className="chapter-head__vignette" src={vignette(id)} width={96} height={96} alt="" decoding="async" />
      <p className="chapter-head__num">{fmt(s.chapterNum, { n: numberOf(id, bookChapters(state.journal)) })}</p>
      <h1 className="display h1" tabIndex={-1}>
        {s.chapters[id]}
      </h1>
      <p className="chapter-head__count">{count}</p>
      <p className="chapter-head__intro">{intro}</p>
    </header>
  );
}

export function BookChapter({ chapter, parsed }: { chapter: BookPage; parsed: ParsedRoute }) {
  const Page = CHAPTER_PAGES[chapter];
  return (
    <div className="screen book-chapter">
      <DetailHeader parsed={parsed} />
      <Page />
    </div>
  );
}

/* ------------------------------------------------------------ I · Cards */

function CardsChapter() {
  const { t, pack, state } = useApp();
  const s = useScreenText().book;
  const levels = useScreenText().card.levelNames;
  const locale = state.settings.locale;
  const facts = factsOf(state);
  const encounters = cardEncounters(facts);
  const counts = levelCounts(encounters);
  const fresh = newCardLevels(facts, state.seen);
  // KA5: five sections, the majors first, then the four suits; each lists what is discovered.
  const sections: { id: string; name: string; cards: readonly CardFace[] }[] = [
    { id: 'major', name: s.majorArcana, cards: pack.cards },
    ...MINOR_SUITS.map((suit) => ({ id: suit, name: t.minor.suits[suit], cards: minorsOfSuit(suit) })),
  ];
  const total = sections.reduce((n, x) => n + x.cards.length, 0);
  const foundCount = sections.reduce((n, x) => n + x.cards.filter((c) => cardLevel(encounters.get(c.id)) > 0).length, 0);
  const waiting = total - foundCount;
  const from = '/grimoire/cards';

  return (
    <>
      <ChapterHead id="cards" count={fmt(s.cardsCount, { n: counts[1], total })} intro={s.cardsIntro} />
      {counts[1] > 0 ? (
        <p className="book-chapter__levels">{fmt(s.levels, { a: counts[1], b: counts[2], c: counts[3], d: counts[4] })}</p>
      ) : (
        <div className="book-page book-empty">
          <p className="book-empty__text">{s.cardsEmpty}</p>
          <button type="button" className="btn btn--ghost" onClick={() => navigate('/today', { replace: true })}>
            {t.grimoire.toToday}
          </button>
        </div>
      )}
      {/* Design plan point 7 (D-63): what is discovered comes first, the rest is one quiet line. */}
      {foundCount > 0
        ? sections.map((section) => {
            const found = section.cards.filter((c) => cardLevel(encounters.get(c.id)) > 0);
            return (
              <section key={section.id} className="collection-section" aria-labelledby={`cards-${section.id}`}>
                <h2 id={`cards-${section.id}`} className="panel__label collection-section__title">
                  <span>{section.name}</span>
                  <span className="collection-section__count">{fmt(s.sectionCount, { n: found.length, total: section.cards.length })}</span>
                </h2>
                {found.length === 0 ? <p className="small collection-section__empty">{s.sectionEmpty}</p> : null}
                <ul className="collection">
                  {found.map((card) => {
                    const level = cardLevel(encounters.get(card.id));
                    const isNew = fresh.has(card.id);
                    const cls = `collection__item${level === 4 ? ' collection__item--gold' : ''}${isNew ? ' collection__item--new' : ''}`;
                    return (
                      <li key={card.id} className={cls}>
                        <button type="button" className="collection__link" onClick={() => navigate(`/grimoire/card/${card.id}?from=${from}`)}>
                          <OracleCard card={card} locale={locale} faceUp size="grid" label="" />
                          <span className="collection__name">
                            <span className="collection__num">
                              <CardNumeral card={card} />
                            </span>
                            {card.title[locale]}
                          </span>
                          <span className="collection__level">
                            <MoonPhase phase={LEVEL_PHASE[level]} size={16} />
                            {levels[level]}
                          </span>
                          {isNew ? <span className="chip chip--new">{t.common.new}</span> : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })
        : null}
      {foundCount > 0 && waiting > 0 ? (
        <p className="book-chapter__waiting">{waiting === 1 ? s.waitingOne : fmt(s.waiting, { n: waiting })}</p>
      ) : null}
      {/* KA7 (E26): the one quiet mention of the setting, where all 78 cards are counted. */}
      {foundCount > 0 && state.settings.dailyDeck !== 'all' ? (
        <p className="small collection__deck-note">
          {s.dailyDeckNote}{' '}
          <button type="button" className="text-link" onClick={() => navigate(`/me/settings?from=${from}`)}>
            {s.toSettings} <span aria-hidden="true">›</span>
          </button>
        </p>
      ) : null}
    </>
  );
}

/* ---------------------------------------------------------- III · Journal */

/**
 * Rows the journal draws at first and adds each time the end of the list comes near (audit F-17).
 * With 1,000 days, readings and entries the full list was 3,000 rows, 8,000 card images and a
 * 3-second block on the emulator; drawn in steps it looks the same and opens at once. Without
 * IntersectionObserver (old engines, jsdom) everything is drawn at once as before.
 */
const JOURNAL_STEP = typeof IntersectionObserver === 'undefined' ? Number.POSITIVE_INFINITY : 50;

function JournalChapter() {
  const { t, pack, state, actions } = useApp();
  const s = useScreenText().book;
  const toast = useToast();
  const locale = state.settings.locale;
  const { dailies, readings, journal, events } = state;
  const items = useMemo(() => journalItems({ dailies, readings, journal, events }), [dailies, readings, journal, events]);
  const index = useMemo(() => indexJournal(items, pack, locale), [items, pack, locale]);
  const filters = useMemo(() => availableFilters(items), [items]);
  const [text, setText] = useState('');
  const [filter, setFilter] = useState<JournalFilter | null>(null);
  const [written, setWritten] = useState(false);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [doomed, setDoomed] = useState<JournalItem | null>(null);
  const shown = useMemo(() => queryJournal(index, { text, filters: filter ? [filter] : [], written }), [index, text, filter, written]);
  const searching = text.trim().length > 0 || filter !== null || written;
  const dailyByKey = useMemo(() => new Map(dailies.map((d) => [d.dateKey, d])), [dailies]);
  const readingById = useMemo(() => new Map(readings.map((r) => [r.id, r])), [readings]);
  // Every change of search or filter starts again with the first rows, also when it returns to an
  // earlier one (otherwise clearing the search would draw all rows of the long list at once).
  const query = JSON.stringify([text, filter, written]);
  const [page, setPage] = useState({ query, limit: JOURNAL_STEP });
  if (page.query !== query) setPage({ query, limit: JOURNAL_STEP });
  const limit = page.query === query ? page.limit : JOURNAL_STEP;
  const visible = shown.length > limit ? shown.slice(0, limit) : shown;
  const hasMore = visible.length < shown.length;
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = end.current;
    if (!hasMore || !el) return;
    const grow = () => setPage((p) => ({ query, limit: (p.query === query ? p.limit : JOURNAL_STEP) + JOURNAL_STEP }));
    // The app scrolls inside its main area, so that is the root; the margin draws the next rows
    // well before the end of the list comes into view.
    const root = el.closest('main');
    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && grow(), { root, rootMargin: '1200px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, query, visible.length]);
  const count = items.length === 0 ? s.journalCountNone : items.length === 1 ? s.journalCountOne : fmt(s.journalCount, { n: items.length });

  const save = async () => {
    setBusy(true);
    try {
      await actions.writeJournalEntry('free', draft);
      setDraft('');
      toast(s.saved);
    } catch {
      toast(t.errors.writeFailed, 'error');
    } finally {
      setBusy(false);
    }
  };
  const remove = async () => {
    const item = doomed;
    setDoomed(null);
    if (!item) return;
    try {
      await actions.deleteJournalItem(item);
      toast(s.deleted);
    } catch {
      toast(t.errors.writeFailed, 'error');
    }
  };

  return (
    <>
      <ChapterHead id="journal" count={count} intro={s.journalIntro} />

      <div className="panel journal-write">
        <label className="panel__label" htmlFor="journal-write">
          {s.write}
        </label>
        <textarea
          id="journal-write"
          className="note__field"
          value={draft}
          maxLength={2000}
          rows={3}
          placeholder={t.detail.notePlaceholder}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button type="button" className="btn btn--ghost journal-write__save" onClick={save} disabled={busy || draft.trim().length === 0}>
          {s.save}
        </button>
      </div>

      {items.length === 0 ? (
        <div className="book-page book-empty">
          <p className="book-empty__text">{s.journalEmpty}</p>
          <button type="button" className="btn btn--ghost" onClick={() => navigate('/today', { replace: true })}>
            {t.grimoire.toToday}
          </button>
        </div>
      ) : (
        <>
          <div className="journal-tools">
            <input
              type="search"
              className="journal-tools__search"
              value={text}
              aria-label={s.search}
              placeholder={s.searchPlaceholder}
              onChange={(e) => setText(e.target.value)}
            />
            <div className="journal-tools__filters" role="group" aria-label={s.filterLabel}>
              <button type="button" className="chip journal-tools__chip" aria-pressed={filter === null} onClick={() => setFilter(null)}>
                {s.filterAll}
              </button>
              {filters.map((f) => (
                <button key={f} type="button" className="chip journal-tools__chip" aria-pressed={filter === f} onClick={() => setFilter(filter === f ? null : f)}>
                  {s.filters[f]}
                </button>
              ))}
              <button type="button" className="chip journal-tools__chip" aria-pressed={written} onClick={() => setWritten(!written)}>
                {s.written}
              </button>
            </div>
          </div>
          <p className="journal-tools__result" aria-live="polite">
            {searching ? (shown.length === 0 ? s.noResults : shown.length === 1 ? s.resultsOne : fmt(s.results, { n: shown.length })) : ''}
          </p>
          <ul className="history journal">
            {visible.map((item) => (
              <JournalRow
                key={item.key}
                item={item}
                daily={item.source === 'daily' ? dailyByKey.get(item.id) : undefined}
                reading={item.source === 'reading' ? readingById.get(item.id) : undefined}
                onDelete={setDoomed}
              />
            ))}
          </ul>
          {hasMore ? <div ref={end} aria-hidden="true" /> : null}
        </>
      )}

      <ConfirmDialog
        open={doomed !== null}
        title={s.deleteTitle}
        body={s.deleteBody}
        confirmLabel={s.deleteConfirm}
        cancelLabel={s.deleteCancel}
        danger
        onConfirm={remove}
        onCancel={() => setDoomed(null)}
      />
    </>
  );
}

/** Memoised: while the list grows in steps, rows already drawn are not drawn again. */
const JournalRow = memo(function JournalRow({
  item,
  daily,
  reading,
  onDelete,
}: {
  item: JournalItem;
  daily?: DailyRecord;
  reading?: Reading;
  onDelete(item: JournalItem): void;
}) {
  const { t, pack, state } = useApp();
  const s = useScreenText().book;
  const locale = state.settings.locale;
  const from = '/grimoire/journal';
  const date = formatDate(dateFromKey(item.dateKey), locale);
  const cards = item.cardIds.map((id) => cardFace(pack, id)).filter((c) => c !== undefined);
  const titles = cards.map((c) => c!.title[locale]).join(' · ');
  let eyebrow: string;
  let title: string;
  let to: string | null;
  if (item.source === 'daily') {
    eyebrow = t.grimoire.daily;
    title = daily?.content.cardTitle ?? titles;
    to = `/grimoire/day/${item.id}?from=${from}`;
  } else if (item.source === 'reading') {
    eyebrow = item.spreadName ?? t.grimoire.reading;
    title = reading?.content.themeLabel ?? titles;
    to = `/grimoire/reading/${item.id}?from=${from}`;
  } else {
    const kind = item.kind ?? 'free';
    eyebrow = s.kinds[kind === 'study' || kind === 'reflection' || isMoonKind(kind) ? kind : 'free'];
    title = titles;
    to = cards[0] ? `/grimoire/card/${cards[0].id}?from=${from}` : isMoonKind(kind) ? `/grimoire/moon?from=${from}` : null;
  }
  const sub = item.source === 'daily' ? (daily?.content.themeLabel ?? '') : item.source === 'reading' ? titles : '';
  const body = (
    <>
      {cards.length ? (
        <span className={`history__cards history__cards--${cards.length}`} aria-hidden="true">
          {cards.map((c) => (
            <OracleCard key={c!.id} card={c!} locale={locale} faceUp size="mini" label="" />
          ))}
        </span>
      ) : null}
      <span className="history__text">
        <span className="eyebrow">{eyebrow}</span>
        {title ? <span className="history__title">{title}</span> : null}
        <span className="small">{sub ? `${date} · ${sub}` : date}</span>
      </span>
    </>
  );
  return (
    <li className="journal__item">
      {to ? (
        <button type="button" className="history__row" onClick={() => navigate(to)}>
          {body}
        </button>
      ) : (
        <div className="history__row history__row--static">{body}</div>
      )}
      {item.text ? (
        <div className="journal__words">
          <p className="italic-serif journal__text">{item.text}</p>
          <button type="button" className="text-link journal__delete" onClick={() => onDelete(item)}>
            {s.delete}
          </button>
        </div>
      ) : null}
    </li>
  );
});

/* ------------------------------------------------------------ IV · Rituals */

function RitualsChapter() {
  const { t, pack, state, actions } = useApp();
  const s = useScreenText().book;
  const toast = useToast();
  const locale = state.settings.locale;
  const rituals = metRituals(state.dailies, state.events);
  const today = state.todayKey;
  const count = rituals.length === 0 ? s.ritualsCountNone : rituals.length === 1 ? s.ritualsCountOne : fmt(s.ritualsCount, { n: rituals.length });
  // Before the first daily card: three simple rituals to begin with (PRODUCT_SYSTEMS E, chapter V).
  const starters = [0, 17, 19].map((order) => pack.cards.find((c) => c.order === order)).filter((c) => c !== undefined);

  const mark = async (id: string) => {
    try {
      await actions.markRitualDone(id);
      toast(s.doneToast);
    } catch {
      toast(t.errors.writeFailed, 'error');
    }
  };

  return (
    <>
      <ChapterHead id="rituals" count={count} intro={s.ritualsIntro} />
      {rituals.length === 0 ? (
        <div className="book-page book-empty">
          <p className="book-empty__text">{s.ritualsEmpty}</p>
          <ul className="ritual-list ritual-list--starters">
            {starters.map((c) => (
              <li key={c!.id} className="ritual-list__starter">
                <p className="ritual-list__from">{fmt(s.ritualFrom, { card: c!.title[locale] })}</p>
                <p>{c!.ritual[locale]}</p>
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn--ghost" onClick={() => navigate('/today', { replace: true })}>
            {t.grimoire.toToday}
          </button>
        </div>
      ) : (
        <ul className="ritual-list">
          {rituals.map((r) => {
            const card = cardFace(pack, r.cardId);
            const doneToday = r.doneKeys.includes(today);
            const times = r.doneKeys.length;
            return (
              <li key={r.id} className="panel ritual">
                <p className="panel__label">{fmt(s.ritualFrom, { card: card ? card.title[locale] : r.cardId })}</p>
                <p className="ritual__text">{r.text}</p>
                <p className="small muted">
                  {fmt(s.ritualMet, { date: formatDate(dateFromKey(r.lastKey), locale) })}
                  {times > 0 ? ` · ${times === 1 ? s.ritualDoneOne : fmt(s.ritualDone, { n: times })}` : ''}
                </p>
                <button type="button" className="btn btn--ghost ritual__mark" onClick={() => mark(r.id)} disabled={doneToday} aria-pressed={doneToday}>
                  {doneToday ? s.doneToday : s.markDone}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

const CHAPTER_PAGES: Readonly<Record<BookPage, () => JSX.Element>> = {
  cards: CardsChapter,
  symbols: SymbolsChapter,
  journal: JournalChapter,
  rituals: RitualsChapter,
  numbers: NumbersChapter,
  moon: MoonChapter,
};

/* ------------------------------------------------------------ III · Symbols */

/**
 * The symbols a person has found (V06.6, PRODUCT_SYSTEMS E chapter III): through a deepened card or
 * as the personal symbol. The rest stay readable in the lexicon at any time, never locked (L4).
 */
function SymbolsChapter() {
  const { pack, state, tx } = useApp();
  const s = useScreenText().book;
  const { status } = useModules(['symbols']);
  const ready = status === 'ready';
  const locale = state.settings.locale;
  const found = discoveredSymbols(factsOf(state), state.profile?.archetypeId ?? null);
  const open = LEXICON_SYMBOL_IDS.filter((id) => !found.has(id));
  const from = '/grimoire/symbols';
  const name = (id: LexiconSymbolId) => (ready ? tx('symbols', `symbol.${id}.name`) : '\u00a0');
  const count = found.size === 0 ? s.symbolsCountNone : fmt(s.symbolsCount, { n: found.size, total: LEXICON_SYMBOL_IDS.length });

  return (
    <>
      <ChapterHead id="symbols" count={count} intro={s.symbolsIntro} />
      {found.size === 0 ? (
        <div className="book-page book-empty">
          <p className="book-empty__text">{s.symbolsEmpty}</p>
          <button type="button" className="btn btn--ghost" onClick={() => navigate(`/discover/symbols?from=${from}`)}>
            {s.toLexicon}
          </button>
        </div>
      ) : (
        <section className="panel" aria-labelledby="sym-found">
          <h2 id="sym-found" className="panel__label">
            {s.symbolsFound}
          </h2>
          <ul className="book-symbols">
            {[...found].map(([id, via]) => (
              <li key={id}>
                <button type="button" className="book-symbols__item" onClick={() => navigate(`/discover/symbols/${id}?from=${from}`)}>
                  <img src={symbolThumb(id)} alt="" width={48} height={48} loading="lazy" decoding="async" />
                  <span className="book-symbols__text">
                    <span className="book-symbols__name">{name(id)}</span>
                    <span className="small">{via.via === 'personal' ? s.viaPersonal : fmt(s.viaCard, { card: cardFace(pack, via.cardId)?.title[locale] ?? '' })}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      {found.size > 0 && open.length > 0 ? (
        <section className="panel" aria-labelledby="sym-open">
          <h2 id="sym-open" className="panel__label">
            {s.symbolsOpen}
          </h2>
          <p className="small">{s.symbolsOpenNote}</p>
          <ul className="book-symbols book-symbols--open">
            {open.map((id) => (
              <li key={id}>
                <button type="button" className="book-symbols__item" onClick={() => navigate(`/discover/symbols/${id}?from=${from}`)}>
                  <img src={symbolThumb(id)} alt="" width={32} height={32} loading="lazy" decoding="async" />
                  <span className="book-symbols__name">{name(id)}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}

/* ------------------------------------------------------------- VI · Numbers */

/**
 * The numbers over time (V06.6, G6, G12, H): the running personal year with its card and text, the
 * current month, the life path number, then the angel numbers one has noted or saved. Without a
 * birth date the year is an invitation; the angel numbers stand on their own.
 */
function NumbersChapter() {
  const { state, tx } = useApp();
  const s = useScreenText().book;
  const { status } = useModules(['numbers']);
  const ready = status === 'ready';
  const core = state.personal?.birthDate ? numerology(state.personal.birthDate, state.todayKey) : null;
  const year = Number(state.todayKey.slice(0, 4));
  const from = '/grimoire/numbers';
  const counts = encounterCounts(state.journal);
  const noted = new Set(counts.map((c) => c.sequence));
  const saved = state.favorites.filter((f) => f.kind === 'angel' && !noted.has(f.id));
  const text = (key: string) => (ready ? tx('numbers', key) : '\u00a0');

  return (
    <>
      <ChapterHead id="numbers" count={core ? fmt(s.numbersCount, { n: core.personalYear.value }) : s.numbersCountNone} intro={s.numbersIntro} />
      {core ? (
        <div className="panel-stack">
          <section className="panel panel--brass book-number" aria-labelledby="num-year">
            <div className="book-number__head">
              <Medallion label={String(core.personalYear.value)} />
              <h2 id="num-year" className="panel__label">
                {fmt(s.yearTitle, { year })}
              </h2>
            </div>
            <p>{text(`year.${core.personalYear.value}`)}</p>
            <div className="book-number__card">
              <PillarCard id={core.yearCard} label={s.yearCard} from={from} />
              <p className="small">{text('frame.yearCard')}</p>
            </div>
          </section>
          <section className="panel book-number" aria-labelledby="num-month">
            <div className="book-number__head">
              <Medallion label={String(core.personalMonth.value)} size="s" />
              <h2 id="num-month" className="panel__label">
                {s.monthTitle}
              </h2>
            </div>
            <p>{text(`month.${core.personalMonth.value}`)}</p>
          </section>
          <section className="panel book-number" aria-labelledby="num-life">
            <div className="book-number__head">
              <Medallion label={String(core.lifePath.value)} size="s" />
              <h2 id="num-life" className="panel__label">
                {s.lifeTitle}
              </h2>
            </div>
            <p className="small book-number__keywords">{text(`number.${core.lifePath.value}.keywords`)}</p>
            <p>{text(`number.${core.lifePath.value}.essence`)}</p>
            <button type="button" className="text-link" onClick={() => navigate(`/discover/numbers/${core.lifePath.value}?from=${from}`)}>
              {s.toNumbers} <span aria-hidden="true">›</span>
            </button>
          </section>
        </div>
      ) : (
        <div className="book-page book-empty">
          <p className="book-empty__text">{text('frame.invite')}</p>
          <button type="button" className="btn btn--ghost" onClick={() => navigate(`/me/birthdate?from=${from}`)}>
            {s.inviteAction}
          </button>
        </div>
      )}

      <section className="panel book-angels" aria-labelledby="num-angels">
        <h2 id="num-angels" className="panel__label">
          {s.angelsTitle}
        </h2>
        {counts.length + saved.length === 0 ? (
          <p className="small">{s.angelsEmpty}</p>
        ) : (
          <ul className="book-angels__list">
            {counts.map((c) => (
              <li key={c.sequence}>
                <button type="button" className="book-angels__item" onClick={() => navigate(`/discover/angel/${encodeURIComponent(c.sequence)}?from=${from}`)}>
                  <span className="book-angels__seq">{lookupAngel(c.sequence)?.display ?? c.sequence}</span>
                  <span className="small">{c.count === 1 ? s.angelNotedOne : fmt(s.angelNoted, { n: c.count })}</span>
                </button>
              </li>
            ))}
            {saved.map((f) => (
              <li key={f.key}>
                <button type="button" className="book-angels__item" onClick={() => navigate(`/discover/angel/${encodeURIComponent(f.id)}?from=${from}`)}>
                  <span className="book-angels__seq">{lookupAngel(f.id)?.display ?? f.id}</span>
                  <span className="small">{s.favorite}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
        <button type="button" className="btn btn--ghost btn--block" onClick={() => navigate(`/discover/angel?from=${from}`)}>
          {s.toAngels}
        </button>
      </section>
    </>
  );
}

/* --------------------------------------------------------------- VII · Moon */

/**
 * 0.9.0 Bulk 4 (PRODUCT_SYSTEMS E6, I4): the new moon intentions and full moon reflections, one
 * page per cycle, newest first. The entries are the journal's own; nothing is copied.
 */
function MoonChapter() {
  const { state } = useApp();
  const s = useScreenText().book;
  const locale = state.settings.locale;
  const cycles = moonCycles(state.journal);
  return (
    <>
      <ChapterHead id="moon" count={cycles.length === 1 ? s.moonCountOne : fmt(s.moonCount, { n: cycles.length })} intro={s.moonIntro} />
      {cycles.length === 0 ? (
        <div className="book-page book-empty">
          <p className="book-empty__text">{s.moonEmpty}</p>
        </div>
      ) : (
        <ol className="panel-stack book-moon">
          {cycles.map((c) => (
            <li key={c.id} className="panel book-moon__cycle">
              <h2 className="panel__label">{fmt(s.moonCycle, { date: formatDate(cycleNewMoon(c.id), locale) })}</h2>
              {c.intention ? (
                <>
                  <p className="small book-moon__kind">{s.moonIntention}</p>
                  <p className="italic-serif book-moon__text">{c.intention.text}</p>
                </>
              ) : null}
              {c.reflection ? (
                <>
                  <p className="small book-moon__kind">{s.moonReflection}</p>
                  <p className="italic-serif book-moon__text">{c.reflection.text}</p>
                </>
              ) : null}
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
