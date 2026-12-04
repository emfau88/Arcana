/**
 * The oracle as a stage (design plan point 2, variant A, D-64): the painted observatory (A03),
 * the cards of the chosen spread in a row on the table, the main action at the bottom. After
 * drawing, the cards turn over where they lie. Spreads come from the engine of V05.2; edition
 * spreads stay invisible without their right (no placeholders).
 *
 * Oracle sample (S-103): the choice starts with what is on the person's mind (the theme) and then
 * how to look at it (the spread). Each spread says what its cards ask, so the number of cards
 * explains itself (one card, one question); spreads that suit the theme come first, the rest wait
 * under "More spreads". A sentence before laying gathers the question.
 */
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { navigate, onSceneBack } from '../../app/router.ts';
import { factsOf, useApp } from '../../app/store.tsx';
import { useModules } from '../../app/useModules.ts';
import { useRatingAsk } from '../../app/useRatingAsk.ts';
import { findCard, getTheme, resolveTheme } from '../../content/index.ts';
import { cardFace } from '../../content/cards-any.ts';
import { isMinorId } from '../../content/minor.ts';
import { CardNumeral, StoredCardNumeral } from '../../ui/SuitGlyph.tsx';
import { whenIdle } from '../../ui/warm.ts';
import { composeDraft, isFullyRevealed } from '../../domain/oracle.ts';
import { journeyDayToday } from '../../domain/progress.ts';
import { availableSpreads, CLASSIC_SPREAD, getSpread, SPREADS, spreadsForTheme, type SpreadDef, type SpreadId } from '../../domain/spreads.ts';
import { POSITIONS, type Reading, type ReadingContent, type ReadingDraft, type ThemeId } from '../../domain/types.ts';
import { fmt, toRoman } from '../../i18n/index.ts';
import { ConfirmDialog, Divider, useToast } from '../../ui/feedback.tsx';
import { Flank } from '../../ui/Ornaments.tsx';
import { IconCheck, IconEye, IconSparkle } from '../../ui/Icons.tsx';
import { OracleCard } from '../../ui/OracleCard.tsx';
import { PremiumMark } from '../../ui/PremiumMark.tsx';
import './oracle-stage.css';
import { useReducedMotion } from '../../app/motion.ts';
import { laySeries, moment } from '../../platform/feedback.ts';
import { onRadioGroupKey } from '../../ui/radiogroup.ts';
import { EditionLine, EditionSpreads } from '../edition/Edition.tsx';

/** Number of cards in a row, for the stage layout (cards stand on the painted table). */
/** Cards per row: up to five share one row; seven (Lebensbogen) lie in two rows of four and three. */
const stageStyle = (n: number) => ({ '--n': n > 5 ? 4 : n }) as CSSProperties;

/** Spreads of the theme shown before "More spreads" (oracle sample, S-103); reviews are always shown. */
const MAIN_ROWS = 3;

/** Theme and spread chosen last; kept for "Change selection", a new reading and the way back from the Edition page. */
interface Choice {
  theme: ThemeId;
  spread: SpreadId;
}
/* Oracle sample (S-103): the choice lives in memory while the app runs, never in storage. Before,
   "Change selection" and the way back from an Edition spread started over with three cards and the
   profile theme. */
let lastChoice: Choice | null = null;
const remember = (choice: Choice) => {
  lastChoice = choice;
};

export function Oracle() {
  const { state } = useApp();
  const [savedId, setSavedId] = useState<string | null>(null);
  // Drafts that already existed when this screen opened were restored from storage.
  const [restoredDraftId] = useState(state.draft?.id ?? null);
  const saved = savedId ? state.readings.find((r) => r.id === savedId) : undefined;
  const view = state.draft ? 'draft' : saved ? 'saved' : 'choose';
  // S-104: the choice starts at its title, also after "New reading", "Change selection" or a discarded
  // reading. These change the view without a new route, so App's reset to the top does not run.
  const lastView = useRef(view);
  useEffect(() => {
    if (view === 'choose' && lastView.current !== 'choose') document.getElementById('main')?.scrollTo({ top: 0 });
    lastView.current = view;
  }, [view]);

  if (state.draft) {
    return <DraftReading draft={state.draft} restored={restoredDraftId === state.draft.id} onSaved={setSavedId} onLeave={remember} />;
  }
  if (saved) return <SavedReading reading={saved} onNew={() => setSavedId(null)} />;
  return <OracleEntry initial={lastChoice} />;
}

/* -------------------------------------------------------------------- Entry */

function OracleEntry({ initial }: { initial: Choice | null }) {
  const { t, pack, state, actions, has } = useApp();
  const toast = useToast();
  const locale = state.settings.locale;
  const [theme, setTheme] = useState<ThemeId>(initial?.theme ?? resolveTheme(pack, state.profile?.themeId ?? pack.defaultTheme));
  const [chosen, setChosen] = useState<SpreadId>(initial?.spread ?? CLASSIC_SPREAD);
  const [moreOpen, setMoreOpen] = useState<boolean | null>(null);
  // Only a choice made here is kept; untouched, the entry follows the profile theme.
  const [touched, setTouched] = useState(initial !== null);
  const [busy, setBusy] = useState(false);
  // Names, questions and position names of the spreads (module `spreads`). Until it is there, or
  // offline without it, the classic three cards are offered as before.
  const { status } = useModules(['spreads']);
  const texts = status === 'ready' ? state.modules.spreads : undefined;
  // KA2: the texts of the minor arcana load while the person chooses, so the deck of 78 is ready.
  useEffect(() => whenIdle(() => void actions.preloadMinors().catch(() => undefined), 1500), [actions]);
  const facts = factsOf(state);
  const offered = texts ? availableSpreads({ has, journeyDay: journeyDayToday(facts, state.todayKey), facts }) : [];
  // Only spreads that can be read in the chosen theme, best fit first: the theme never jumps.
  const listed = spreadsForTheme(offered, theme);
  const spread: SpreadDef = listed.find((s) => s.id === chosen) ?? listed[0] ?? getSpread(CLASSIC_SPREAD);
  // The best three for the theme are shown, then the reviews: a milestone announced them, so they
  // never wait folded away. The rest waits under "More spreads".
  const ranked = listed.filter((s) => !s.review);
  const main = [...ranked.slice(0, MAIN_ROWS), ...listed.filter((s) => s.review)];
  const more = ranked.slice(MAIN_ROWS);
  // "More spreads" opens by itself when the chosen spread waits there (a kept choice).
  const showMore = moreOpen ?? more.some((s) => s.id === spread.id);
  // K5: Edition spreads of this theme, where the Edition can be bought and is not owned yet.
  const premium = texts && !has('edition.spreads') ? spreadsForTheme(SPREADS.filter((s) => s.right === 'edition.spreads'), theme) : [];
  // A review lays the thread card face up; only the new card is drawn.
  const toDraw = spread.review ? 1 : spread.roles.length;
  const drawLabel = toDraw === 3 ? t.oracle.draw : t.oracle.drawCount[toDraw as 1 | 4 | 5 | 7];
  const cardCount = (s: SpreadDef) => (s.review ? t.oracle.cardsReview : fmt(t.oracle.cards.n, { n: s.roles.length }));
  useEffect(() => {
    if (texts && touched) remember({ theme, spread: spread.id });
  }, [texts, touched, theme, spread.id]);
  const toggleMore = () => {
    // Folding the list away never hides the chosen spread: the choice goes back to the first one.
    if (showMore && more.some((s) => s.id === spread.id) && main[0]) setChosen(main[0].id);
    setMoreOpen(!showMore);
  };

  const draw = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await actions.startReading(theme, spread.id);
    } catch {
      toast(t.errors.writeFailed, 'error');
    } finally {
      setBusy(false);
    }
  };

  const row = (s: SpreadDef) => (
    <button
      key={s.id}
      type="button"
      role="radio"
      aria-checked={spread.id === s.id}
      className="spread-row"
      onClick={() => {
        setChosen(s.id);
        setTouched(true);
      }}
    >
      <span className="spread-row__name">{texts?.[`spread.${s.id}.name`]}</span>
      <span className="spread-row__count">
        {cardCount(s)}
        {s.right === 'edition.spreads' ? <PremiumMark inline /> : null}
      </span>
      <span className="spread-row__asks">{texts?.[`spread.${s.id}.asks`]}</span>
    </button>
  );

  return (
    // Oracle sample, step 2 (S-104): the choice is its own scene, right under the title. The empty
    // places on the table are gone (the line of questions tells the number of cards); the painting
    // waits zoomed on the moon window and dimmed, and moves down to the table once the cards are laid
    // (`oracle-stage--choose` in oracle-stage.css).
    <div className="screen oracle oracle-stage oracle-stage--choose">
      <div className="oracle-stage__top">
        <header className="screen-head">
          <Flank className="screen-head__flank">{t.oracle.eyebrow}</Flank>
          <h1 className="display h2" tabIndex={-1}>
            {t.oracle.title}
          </h1>
        </header>
      </div>

      {state.readings.length === 0 ? <p className="oracle-stage__intro">{t.oracle.intro}</p> : null}

      <section className="oracle-step">
        <h2 className="oracle-step__label">{t.oracle.stepTheme}</h2>
        <div className="theme-grid" role="radiogroup" onKeyDown={onRadioGroupKey} aria-label={t.oracle.chooseTheme}>
          {pack.themes.map((th) => (
            <button
              key={th.id}
              type="button"
              role="radio"
              aria-checked={theme === th.id}
              className="theme-pill"
              onClick={() => {
                setTheme(th.id);
                setTouched(true);
              }}
            >
              {th.label[locale]}
            </button>
          ))}
        </div>
        <p className="oracle-stage__theme">{getTheme(pack, theme).description[locale]}</p>
      </section>

      {listed.length > 1 || premium.length > 0 ? (
        <section className="oracle-step">
          <h2 className="oracle-step__label">{t.oracle.stepSpread}</h2>
          <div className="spread-list" role="radiogroup" onKeyDown={onRadioGroupKey} aria-label={t.oracle.chooseSpread}>
            {main.map(row)}
            {showMore ? more.map(row) : null}
          </div>
          {more.length > 0 ? (
            <button type="button" className="spread-more" aria-expanded={showMore} onClick={toggleMore}>
              {showMore ? t.oracle.fewerSpreads : fmt(t.oracle.moreSpreads, { n: more.length })}
              <span className="spread-more__chevron" aria-hidden="true">
                ›
              </span>
            </button>
          ) : null}
          {/* K5 (V08): the Edition spreads of this theme, only where the Edition can be bought. */}
          <EditionSpreads texts={texts} spreads={premium} />
        </section>
      ) : null}

      <div className="sticky-action oracle-stage__action">
        <p className="oracle-stage__prompt">{texts?.[`spread.${spread.id}.prompt`] ?? t.oracle.prompt}</p>
        <button type="button" className="btn btn--primary btn--block oracle__draw" onClick={draw} disabled={busy}>
          <IconSparkle size={18} /> {drawLabel}
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- Draft view */

function DraftReading({
  draft,
  restored,
  onSaved,
  onLeave,
}: {
  draft: ReadingDraft;
  restored: boolean;
  onSaved(id: string): void;
  /** Called with the draft's theme and spread before it is discarded, so the choice stays. */
  onLeave(choice: Choice): void;
}) {
  const { t, pack, state, actions } = useApp();
  const toast = useToast();
  const askForRating = useRatingAsk();
  const locale = state.settings.locale;
  // The names and questions of the spread, also for a draft restored after a restart.
  useModules(['spreads']);
  const spreadId = (draft.spreadId ?? CLASSIC_SPREAD) as SpreadId;
  const [confirm, setConfirm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [justRevealed, setJustRevealed] = useState<Set<number>>(new Set());
  // 0.8.1: cards that lay face down when this view opened. A new draft deals them onto the table.
  const [startHidden] = useState(() => draft.revealed.filter((r) => !r).length);
  const [deal] = useState(() => !restored && startHidden > 0);
  const [lastTurned, setLastTurned] = useState<number | null>(null);
  // A spread lays its cards face down, a review its thread card face up (V05.2). While no other card is
  // turned, the selection can still be changed without a question. S-105: counted on the draft itself,
  // so a draft restored after a restart with a turned card is no longer taken as untouched (before,
  // "Change selection" then discarded it without asking).
  const laidUp = getSpread(spreadId).review ? 1 : 0;
  const untouched = draft.revealed.filter(Boolean).length === laidUp && draft.revealed.some((r) => !r);
  const reduced = useReducedMotion();
  // Each card is felt and heard as it lands (timed to the deal in oracle-stage.css, which waits for the
  // camera since S-104); once without motion.
  useEffect(() => {
    if (!deal) return;
    return laySeries(reduced ? 1 : startHidden, reduced ? 0 : 820, 150);
  }, [deal, reduced, startHidden]);
  const next = draft.revealed.findIndex((r) => !r);
  const allUp = isFullyRevealed(draft);
  // A draft with minors (also one restored after a restart) waits for their texts before it is read.
  const withMinors = draft.cardIds.some(isMinorId);
  useEffect(() => {
    if (withMinors) void actions.preloadMinors().catch(() => undefined);
  }, [withMinors, actions]);
  const textsReady = draft.cardIds.every((id) => findCard(pack, id));
  const content = allUp && textsReady ? composeDraft(pack, draft, locale, { spreads: state.modules.spreads, deep: state.modules['cards-deep'] }) : null;
  // Position names of spreads other than the classic one come from the module (V05.2).
  const labels =
    draft.spreadId && draft.spreadId !== CLASSIC_SPREAD ? draft.cardIds.map((_, i) => state.modules.spreads?.[`pos.${draft.spreadId}.${i + 1}.label`] ?? '') : undefined;
  const themeLabel = getTheme(pack, draft.themeId).label[locale];
  // The sample names the classic spread as well ("Überblick"), instead of the general eyebrow.
  const spreadName = state.modules.spreads?.[`spread.${spreadId}.name`];
  const positionOf = (i: number) => labels?.[i] ?? pack.positionLabels[POSITIONS[i] ?? 'situation'][locale];
  const turnedCard = lastTurned !== null ? findCard(pack, draft.cardIds[lastTurned] ?? '') : undefined;
  const turned =
    turnedCard && lastTurned !== null
      ? {
          position: positionOf(lastTurned),
          title: turnedCard.title[locale],
          essence: turnedCard.essence[locale],
        }
      : null;
  // Oracle sample (S-103): the card that glows next, with the question it answers.
  const upcoming =
    next >= 0 && !allUp
      ? {
          n: toRoman(next + 1),
          position: positionOf(next),
          question: state.modules.spreads?.[`pos.${spreadId}.${next + 1}.question`],
        }
      : null;

  const flip = async (i: number) => {
    if (draft.revealed[i]) return;
    setJustRevealed((s) => new Set(s).add(i));
    setLastTurned(i);
    moment('turn');
    try {
      await actions.revealReadingCard(i);
    } catch {
      toast(t.errors.writeFailed, 'error');
    }
  };
  const flipAll = async () => {
    setJustRevealed(new Set(draft.cardIds.map((_, i) => i).filter((i) => !draft.revealed[i])));
    moment('turn');
    try {
      await actions.revealAllReading();
    } catch {
      toast(t.errors.writeFailed, 'error');
    }
  };
  const save = async () => {
    if (saving) return;
    setSaving(true);
    try {
      const reading = await actions.saveReading();
      onSaved(reading.id);
      // 0.9.3: a saved reading is a good moment for the rating request (never before or inside one).
      askForRating();
    } catch {
      toast(t.errors.writeFailed, 'error');
      setSaving(false);
    }
  };
  const discard = async () => {
    setConfirm(false);
    onLeave({ theme: draft.themeId, spread: spreadId });
    try {
      await actions.discardReading();
    } catch {
      toast(t.errors.writeFailed, 'error');
    }
  };
  // S-105: Android back on the table. An open question closes first. While no card is turned, back is
  // "Change selection" and the camera moves up to the choice. Once a card is turned the reading waits
  // and back leaves the tab as before; going back to the choice would mean discarding it.
  useEffect(() =>
    onSceneBack(() => {
      if (confirm) setConfirm(false);
      else if (untouched) void discard();
      else return false;
      return true;
    }),
  );

  return (
    <div className="screen oracle oracle-stage oracle-stage--laid" style={stageStyle(draft.cardIds.length)}>
      <div className="oracle-stage__top">
        <header className="screen-head">
          <Flank className="screen-head__flank">{spreadName ?? t.oracle.eyebrow}</Flank>
          <h1 className="display h2" tabIndex={-1}>
            {themeLabel}
          </h1>
        </header>
        {restored ? <p className="notice oracle__resumed">{t.oracle.resumed}</p> : null}
      </div>

      <Spread
        cardIds={draft.cardIds}
        revealed={draft.revealed}
        labels={labels}
        animated={justRevealed}
        onFlip={allUp ? undefined : flip}
        deal={deal}
        next={allUp ? undefined : next}
      />

      {!allUp ? (
        <div className="oracle__controls">
          {turned ? (
            // The card turned last: its essence, until the full reading stands below. Its name
            // already stands under the card; screen readers hear it here once.
            <p className="oracle__turned" aria-live="polite">
              <span className="eyebrow">
                {t.oracle.turned} · {turned.position}
              </span>
              <span className="sr-only">{turned.title}: </span>
              <span className="italic-serif">{turned.essence}</span>
            </p>
          ) : null}
          {upcoming ? (
            // Oracle sample (S-103): what the glowing card answers, before it is turned.
            <p className="oracle__next">
              <span className="eyebrow">
                {t.oracle.nextCard} · {upcoming.n} · {upcoming.position}
              </span>
              {upcoming.question ? <span className="oracle__next-question">{upcoming.question}</span> : null}
              <span className="oracle__next-hint">{t.oracle.tapToReveal}</span>
            </p>
          ) : null}
          {/* "Reveal all" is a quiet way out, no longer a button as large as the cards' invitation. */}
          <div className="oracle__links">
            <button type="button" className="btn btn--quiet" onClick={flipAll}>
              {t.oracle.revealAll}
            </button>
            {untouched ? (
              <button type="button" className="btn btn--quiet" onClick={discard}>
                {t.oracle.change}
              </button>
            ) : (
              <button type="button" className="btn btn--quiet" onClick={() => setConfirm(true)}>
                {t.oracle.discard}
              </button>
            )}
          </div>
        </div>
      ) : null}

      {content ? (
        <>
          <Interpretation content={content} />
          <div className="btn-stack oracle__actions rise rise-5">
            <button type="button" className="btn btn--primary btn--block" onClick={save} disabled={saving}>
              {t.oracle.save}
            </button>
            <button type="button" className="btn btn--quiet" onClick={() => setConfirm(true)} disabled={saving}>
              {t.oracle.discard}
            </button>
          </div>
        </>
      ) : null}

      <ConfirmDialog
        open={confirm}
        title={t.oracle.discardTitle}
        body={t.oracle.discardBody}
        confirmLabel={t.oracle.discardConfirm}
        cancelLabel={t.common.cancel}
        danger
        onConfirm={discard}
        onCancel={() => setConfirm(false)}
      />
    </div>
  );
}

/* -------------------------------------------------------------- Saved view */

function SavedReading({ reading, onNew }: { reading: Reading; onNew(): void }) {
  const { t, state } = useApp();
  // S-105: Android back after saving goes back to the choice, like "New reading".
  useEffect(() =>
    onSceneBack(() => {
      onNew();
      return true;
    }),
  );
  // Classic readings store no spread name; the sample names them like the others.
  const classicName = !reading.spreadId || reading.spreadId === CLASSIC_SPREAD ? state.modules.spreads?.[`spread.${CLASSIC_SPREAD}.name`] : undefined;
  return (
    <div className="screen oracle oracle-stage oracle-stage--laid" style={stageStyle(reading.cardIds.length)}>
      <div className="oracle-stage__top">
        <header className="screen-head">
          <Flank className="screen-head__flank">{reading.content.spreadName ?? classicName ?? t.oracle.eyebrow}</Flank>
          <h1 className="display h2" tabIndex={-1}>
            {reading.content.themeLabel}
          </h1>
        </header>
      </div>
      <Spread {...savedSpread(reading)} />
      <div className="notice oracle__saved" role="status">
        <IconCheck size={18} />
        <span>{t.oracle.saved}</span>
        <button type="button" className="btn btn--ghost oracle__saved-open" onClick={() => navigate(`/grimoire/reading/${reading.id}?from=/oracle`)}>
          {t.oracle.openSaved}
        </button>
      </div>
      <Interpretation content={reading.content} />
      {/* K7 (V08): one line, after the reading is finished and saved. */}
      <EditionLine />
      <div className="btn-stack oracle__actions">
        <button type="button" className="btn btn--primary btn--block" onClick={onNew}>
          {t.oracle.newReading}
        </button>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- Shared UI */

/** Props of a saved reading's spread: all cards face up, stored position names for V05.2 spreads. */
export function savedSpread(reading: Reading): { cardIds: readonly string[]; revealed: readonly boolean[]; labels?: readonly string[] } {
  return {
    cardIds: reading.cardIds,
    revealed: reading.cardIds.map(() => true),
    labels: reading.spreadId ? reading.content.positions.map((p) => p.positionLabel) : undefined,
  };
}

export function Spread({
  cardIds,
  revealed,
  labels,
  animated,
  onFlip,
  deal,
  next,
}: {
  cardIds: readonly string[];
  revealed: readonly boolean[];
  /** Position names; missing = the classic positions in the current language. */
  labels?: readonly string[];
  animated?: Set<number>;
  onFlip?: (i: number) => void;
  /** 0.8.1: the face-down cards are dealt onto the table one after another (a new draft only). */
  deal?: boolean;
  /** 0.8.1: the face-down card that invites the next tap; it glows. */
  next?: number;
}) {
  const { t, pack, state } = useApp();
  const locale = state.settings.locale;
  return (
    <ol className={`spread${deal ? ' spread--deal' : ''}`} data-n={cardIds.length} style={stageStyle(cardIds.length)}>
      {cardIds.map((cardId, idx) => {
        const card = cardFace(pack, cardId) ?? null;
        const up = revealed[idx] === true;
        const posLabel = labels?.[idx] ?? pack.positionLabels[POSITIONS[idx] ?? 'situation'][locale];
        const title = card ? card.title[locale] : '';
        return (
          <li key={idx} className={`spread__slot${next === idx && !up ? ' is-next' : ''}`} style={{ '--i': idx } as CSSProperties}>
            <span className="spread__pos">{posLabel}</span>
            <OracleCard
              card={card}
              locale={locale}
              faceUp={up}
              size="spread"
              // Oracle sample (S-103): with up to three cards in the row a card is about as wide as
              // the card of the day on a small phone, so it carries its name and numeral too.
              inscription={cardIds.length <= 3}
              animated={animated?.has(idx) ?? false}
              label={up ? fmt(t.oracle.cardShown, { position: posLabel, title }) : fmt(t.oracle.cardHidden, { position: posLabel })}
              onActivate={onFlip && !up ? () => onFlip(idx) : undefined}
            />
            <span className={`spread__name ${up ? 'is-shown' : ''}`} aria-hidden={!up}>
              {up && card ? (
                <>
                  <span className="spread__num">
                    <CardNumeral card={card} />
                    {/* The numeral stands on its own line; without this TalkBack read "VIThe Lovers" (QG-V05). */}
                    <span className="sr-only">, </span>
                  </span>{' '}
                  {title}
                </>
              ) : (
                <span className="spread__placeholder">◇</span>
              )}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function Interpretation({ content }: { content: ReadingContent }) {
  const { t, pack, state } = useApp();
  const locale = state.settings.locale;
  return (
    <article className="interpretation">
      <p className="lead interpretation__intro rise">{content.intro}</p>
      <Divider />
      {content.past && content.past.cards.length > 0 ? (
        // Reviews begin with the person's own cards of the period (V05.2, S-47), stored with the reading.
        <section className="panel past-cards rise">
          <h3 className="panel__label">{content.past.title}</h3>
          <ul className="past-cards__list">
            {content.past.cards.map((c) => (
              <li key={c.cardId} className="past-cards__item">
                <OracleCard card={cardFace(pack, c.cardId) ?? null} locale={locale} faceUp size="mini" label={c.cardTitle} />
                <div>
                  <p className="past-cards__title">
                    <span className="past-cards__num">
                      <StoredCardNumeral id={c.cardId} order={c.cardOrder} />
                    </span>{' '}
                    {c.cardTitle}
                  </p>
                  <p className="small italic-serif past-cards__essence">{c.essence}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <ol className="panel-stack interpretation__positions">
        {content.positions.map((pos, i) => {
          const card = cardFace(pack, pos.cardId) ?? null;
          return (
            <li key={pos.position} className={`panel interpretation__pos rise rise-${i + 1}`}>
              <OracleCard card={card} locale={locale} faceUp size="mini" label={pos.cardTitle} />
              <div>
                <p className="eyebrow">
                  {toRoman(i + 1)} · {pos.positionLabel}
                </p>
                {pos.question ? <p className="interpretation__ask">{pos.question}</p> : null}
                <h3 className="display h3">{pos.cardTitle}</h3>
                <p className="italic-serif interpretation__essence">{pos.essence}</p>
                <p>{pos.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <section className="panel panel--brass interpretation__synthesis rise rise-4">
        <h3 className="panel__label">
          <IconSparkle size={16} /> {t.oracle.synthesis}
        </h3>
        <p className="small interpretation__via">{content.synthesisTitle}</p>
        <p>{content.synthesis}</p>
      </section>
      <section className="panel rise rise-5">
        <h3 className="panel__label">
          <IconEye size={16} /> {t.oracle.sharedReflection}
        </h3>
        <p className="italic-serif interpretation__question">{content.reflection}</p>
      </section>
    </article>
  );
}
