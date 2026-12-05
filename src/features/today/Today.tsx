import { cardFace, storedCardLabel } from '../../content/cards-any.ts';
import { StoredCardNumeral } from '../../ui/SuitGlyph.tsx';
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { moment as feedback } from '../../platform/feedback.ts';
import { flushSync } from 'react-dom';
import { navigate } from '../../app/router.ts';
import { factsOf, useApp } from '../../app/store.tsx';
import { getTheme, resolveTheme } from '../../content/index.ts';
import { cardKeywords } from '../../content/keywords.ts';
import { MINOR_CARDS } from '../../content/minor.ts';
import { minorModuleId, minorPage } from '../../content/modules/minor-keys.ts';
import { useModules } from '../../app/useModules.ts';
import { dateFromKey } from '../../domain/clock.ts';
import { deriveCollection, journeyPosition } from '../../domain/oracle.ts';
import { lensArchetypeOf } from '../../domain/lens.ts';
import { BACKUP_HINT_EVERY, backupHintKey, journeyDaysSinceBackup } from '../../domain/backup-reminder.ts';
import { BUILD_FEATURES, hintForToday, levelUpsToday } from '../../domain/hints.ts';
import { journeyDayToday } from '../../domain/progress.ts';
import { EDITION_HINT_DAYS, editionHintKey } from '../../domain/shop.ts';
import { isShadowSampleDay, shadowSampleDue } from '../../domain/shadow.ts';
import { reminderOfferDue } from '../../domain/reminder.ts';
import { reminderSupported } from '../../platform/native.ts';
import { milestoneMoment } from '../../domain/unlocks.ts';
import { MilestoneMoment } from '../journey/MilestoneMoment.tsx';
import { fmt, formatLongDate } from '../../i18n/index.ts';
import { useToast } from '../../ui/feedback.tsx';
import { IconCandle, IconCheck, IconEye, IconQuill, IconSparkle } from '../../ui/Icons.tsx';
import { OracleCard } from '../../ui/OracleCard.tsx';
import { Sigil } from '../../ui/Sigil.tsx';
import { CardStage } from '../../ui/CardStage.tsx';
import { Brand, CrescentDivider, Flank, OrnatePanel, StarGlyph } from '../../ui/Ornaments.tsx';
import { Journey } from '../../ui/Journey.tsx';
import { useReducedMotion } from '../../app/motion.ts';

/** The day energy line (V06.6, A5): its own chunk, fetched only with a birth date. */
const DayEnergy = lazy(() => import('../pillar/Pillar.tsx').then((m) => ({ default: m.DayEnergy })));
/** The moon in the day energy (0.9.0 Bulk 5, A5, I7): without a birth date a small panel of its own. */
const MoonPanel = lazy(() => import('../moon/MoonToday.tsx').then((m) => ({ default: m.MoonPanel })));
/** The backup hint (V07.3): its own chunk, it shows at most once per 30 journey days. */
const BackupHint = lazy(() => import('./BackupHint.tsx').then((m) => ({ default: m.BackupHint })));
const ReminderOffer = lazy(() => import('./ReminderOffer.tsx').then((m) => ({ default: m.ReminderOffer })));
const EditionHint = lazy(() => import('./EditionHint.tsx').then((m) => ({ default: m.EditionHint })));
/** 0.9.3: the shadow of the daily card (Premium) and its weekly reading sample; one chunk, fetched only where shown. */
const DailyShadow = lazy(() => import('./DailyShadow.tsx').then((m) => ({ default: m.DailyShadow })));
const DailyShadowSample = lazy(() => import('./DailyShadow.tsx').then((m) => ({ default: m.DailyShadowSample })));

type Phase = 'hidden' | 'drawing' | 'flipping' | 'shown';

export function Today() {
  const { t, pack, state, actions, today, edition, has } = useApp();
  const toast = useToast();
  const reduced = useReducedMotion();
  const locale = state.settings.locale;
  const [rawPhase, setPhase] = useState<Phase>(today ? 'shown' : 'hidden');
  const [announce, setAnnounce] = useState('');
  const timer = useRef<number | null>(null);
  const messageRef = useRef<HTMLElement | null>(null);
  // The full reading below the fold renders after the visible part: when the main thread
  // is idle (at most 600 ms later), or after the reveal choreography when the card was
  // just turned. Nothing visible changes; the first screen and the reveal stay smooth (D-37).
  const [deepReady, setDeepReady] = useState(false);
  const justRevealed = useRef(false);
  // While the card is still covered and the main thread is idle, lay out an invisible,
  // off-screen copy of the reading's text styles once. The browser then already holds the
  // font instances and the glyph fallback for "✦" when the card turns, so the reveal frame
  // stays short (D-41, B-01). Removed again once the full reading is on screen.
  const [warm, setWarm] = useState(false);

  // Derived so a new local day (midnight or resume) shows a face-down card again,
  // and a record created elsewhere (another tab) shows up revealed.
  const phase: Phase = !today ? (rawPhase === 'drawing' ? 'drawing' : 'hidden') : rawPhase === 'hidden' ? 'shown' : rawPhase;

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const reveal = async () => {
    if (phase !== 'hidden') return;
    setPhase('drawing');
    try {
      const record = await actions.revealToday();
      feedback('turn');
      setAnnounce(fmt(t.today.revealedAnnounce, { title: record.content.cardTitle }));
      if (reduced) {
        setPhase('shown');
        return;
      }
      justRevealed.current = true;
      setPhase('flipping');
      timer.current = window.setTimeout(() => setPhase('shown'), 700);
    } catch {
      setPhase('hidden');
      toast(t.errors.writeFailed, 'error');
    }
  };

  const shown = phase === 'shown';
  useEffect(() => {
    if (!shown) return;
    const show = () => setDeepReady(true);
    if (justRevealed.current && !reduced) {
      const to = window.setTimeout(show, 650);
      return () => window.clearTimeout(to);
    }
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(show, { timeout: 600 });
      return () => window.cancelIdleCallback(id);
    }
    const to = window.setTimeout(show, 50);
    return () => window.clearTimeout(to);
  }, [shown, reduced]);

  useEffect(() => {
    if (phase !== 'hidden' || warm) return;
    const go = () => setWarm(true);
    // B-08: warm up after the page has loaded (its fonts no longer delay the first screen),
    // then at the next idle moment; at the latest 2.5 s after mounting.
    let idle = 0;
    let to = 0;
    const whenIdle = () => {
      if (typeof window.requestIdleCallback === 'function') idle = window.requestIdleCallback(go, { timeout: 800 });
      else to = window.setTimeout(go, 200);
    };
    const cap = window.setTimeout(go, 2500);
    if (document.readyState === 'complete') whenIdle();
    else window.addEventListener('load', whenIdle, { once: true });
    return () => {
      window.removeEventListener('load', whenIdle);
      if (idle) window.cancelIdleCallback(idle);
      window.clearTimeout(to);
      window.clearTimeout(cap);
    };
  }, [phase, warm]);

  const skipAnimation = () => {
    if (timer.current) window.clearTimeout(timer.current);
    setPhase('shown');
  };

  const dateLabel = formatLongDate(dateFromKey(state.todayKey), locale);
  const themeId = today?.themeId ?? resolveTheme(pack, state.profile?.themeId ?? pack.defaultTheme);
  const themeLabel = today ? today.content.themeLabel : getTheme(pack, themeId).label[locale];
  // Any of the 78 (KA7): picture and title from core, the texts are stored with the record.
  const card = today ? (cardFace(pack, today.cardId) ?? null) : null;
  // V04.3: on complement days the lens (and its sigil) belongs to the second voice.
  const lensArchetype = today ? lensArchetypeOf(today) : null;
  const faceUp = phase === 'flipping' || phase === 'shown';
  const collection = deriveCollection(state.dailies, state.readings);
  // Today counts as a day of the journey as soon as the person is here, once (E6: never decreases).
  const position = journeyPosition(journeyDayToday(factsOf(state), state.todayKey));
  const pathName = [t.today.pathOuter, t.today.pathInner, t.today.pathHigher][position.path];
  // Full sentence for screen readers; the plaque shows the short form.
  const journeyCaption = [
    fmt(t.today.journeyDay, { n: position.day }),
    pathName,
    position.round > 1 ? fmt(t.today.journeyRound, { n: position.round }) : null,
    fmt(t.today.journeyStation, { k: position.station, total: 7 }),
  ]
    .filter(Boolean)
    .join(' · ');
  const journey = (
    <Journey
      position={position}
      label={t.today.journeyLabel}
      plaque={`${fmt(t.today.journeyDayShort, { n: position.day })} · ${pathName}`}
      caption={journeyCaption}
      onOpen={() => navigate('/grimoire/journey?from=/today')}
      openLabel={t.today.openStarMap}
    />
  );
  // KA7: a minor's keywords are in the module of its suit (a few kB, fetched only on such a day).
  const minorModule = card?.suit ? minorModuleId(card.suit) : null;
  useModules(minorModule ? [minorModule] : []);
  const keywords = card
    ? card.suit
      ? minorPage(minorModule ? state.modules[minorModule] : undefined, card.id)?.keywords || undefined
      : cardKeywords(card)?.[locale]
    : undefined;
  // "Collected" counts the deck the daily card comes from (plan §3.12): the 22, or all 78.
  const allCards = state.settings.dailyDeck === 'all';
  const collectedTotal = pack.cards.length + (allCards ? MINOR_CARDS.length : 0);
  const collected = allCards ? collection.size : pack.cards.filter((c) => collection.has(c.id)).length;
  // A6: the milestone of the day reached today, once, when it opened something in this build.
  const moment = milestoneMoment(factsOf(state), today !== null, state.seen);
  // A6, at most one hint per day: milestone, card level and world first, then the backup hint
  // (V07.3), the reminder offer (V07.2), the resonance of the day energy last.
  const { dailies, readings, journal, events, seen, todayKey } = state;
  const backupReminder = state.settings.backupReminder;
  const reminder = state.settings.reminder;
  const revealed = today !== null;
  const withBirthDate = state.personal?.birthDate !== undefined;
  const canBuyEdition = edition.canBuy;
  const hints = useMemo(() => {
    const facts = factsOf({ dailies, readings, journal, events });
    // The other hints are only asked when something below them could speak: the backup hint after
    // 30 journey days without a backup, the reminder offer in the Android app until it is answered,
    // the resonance with a birth date.
    const due = revealed && backupReminder !== false && journeyDaysSinceBackup(facts) >= BACKUP_HINT_EVERY;
    const offerOpen = revealed && reminder === undefined && reminderSupported();
    const editionOpen = revealed && canBuyEdition && EDITION_HINT_DAYS.includes(journeyDayToday(facts, todayKey));
    const sampleOpen = revealed && canBuyEdition && isShadowSampleDay(journeyDayToday(facts, todayKey));
    if (!due && !offerOpen && !editionOpen && !sampleOpen && !(revealed && withBirthDate)) return { other: false, backup: null, offer: false, edition: null, sample: false };
    const journeyDay = journeyDayToday(facts, todayKey);
    // The backup hint yields to what "Heute" shows of the day: the milestone moment (incl. worlds).
    const milestone = hintForToday({ journeyDay, features: BUILD_FEATURES }) !== null;
    const backup = due ? backupHintKey({ facts, settings: { backupReminder }, seen, otherHint: milestone, todayKey }) : null;
    const offer = offerOpen && reminderOfferDue({ supported: true, revealed, journeyDay, reminder, seen, todayKey, otherHint: milestone || backup !== null });
    const other = milestone || (withBirthDate && hintForToday({ journeyDay, features: BUILD_FEATURES, levelUps: levelUpsToday(facts, todayKey) }) !== null);
    // K8 (V08): the quiet Edition hint yields to the other panels of the day (its days carry no milestone).
    const edition = editionOpen ? editionHintKey({ canBuy: true, revealed, journeyDay, seen, todayKey, otherHint: milestone || backup !== null || offer }) : null;
    // K10 (0.9.3): the weekly reading sample of the daily shadow, under the same rule as the hint.
    const sample = sampleOpen && shadowSampleDue({ canBuy: true, revealed, journeyDay, seen, todayKey, otherHint: milestone || backup !== null || offer });
    return { other, backup, offer, edition, sample };
  }, [revealed, withBirthDate, dailies, readings, journal, events, seen, todayKey, backupReminder, reminder, canBuyEdition]);

  /** "Continue your journey": the next content is the full message of the day. */
  const continueJourney = () => {
    if (!deepReady) flushSync(() => setDeepReady(true));
    const target = messageRef.current;
    if (!target) return;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    target.querySelector<HTMLElement>('#today-message-title')?.focus({ preventScroll: true });
  };

  return (
    <div className="screen today">
      <header className="screen-head today__head">
        <Brand name={t.common.appName} />
        <Flank as="h1" className="today__heading" tabIndex={-1}>
          {t.today.eyebrow}
        </Flank>
        <p className="today__meta">
          <span>{dateLabel}</span>
          <span aria-hidden="true" className="today__dot">
            ✦
          </span>
          <span>{themeLabel}</span>
        </p>
      </header>

      <CardStage revealing={phase === 'flipping'} revealed={faceUp}>
        <OracleCard
          card={card}
          locale={locale}
          faceUp={faceUp}
          size="hero"
          animated={phase === 'flipping'}
          label={today ? `${storedCardLabel(today.cardId, today.content.cardOrder, today.content.cardTitle)}${phase === 'shown' ? ` · ${t.today.viewCard}` : ''}` : t.today.cardBackLabel}
          onActivate={phase === 'hidden' ? reveal : phase === 'flipping' ? skipAnimation : today ? () => navigate(`/grimoire/card/${today.cardId}?from=/today`) : undefined}
          disabled={phase === 'drawing'}
        />
      </CardStage>

      <p className="sr-only" role="status" aria-live="polite">
        {announce}
      </p>

      {phase === 'hidden' || phase === 'drawing' ? (
        <div className="today__draw">
          <p className="muted today__hint">{t.today.drawHint}</p>
          <button type="button" className="btn btn--ritual today__cta" onClick={reveal} disabled={phase === 'drawing'}>
            <StarGlyph size={14} /> {t.today.draw} <StarGlyph size={14} />
          </button>
          {journey}
        </div>
      ) : null}

      {phase === 'flipping' ? (
        <div className="today__draw">
          <button type="button" className="btn btn--quiet" onClick={skipAnimation}>
            {t.today.skipAnimation}
          </button>
        </div>
      ) : null}

      {phase === 'shown' && today ? (
        <article className="today__reading" aria-labelledby="today-card-title">
          <div className="today__title rise">
            <Flank className="today__oracle-flank">
              {t.today.oracleToday}
              {'\u00a0·\u00a0'}
              <StoredCardNumeral id={today.cardId} order={today.content.cardOrder} />
            </Flank>
            <h2 id="today-card-title" className="display today__name">
              {today.content.cardTitle}
            </h2>
            {keywords ? (
              <p className="today__keywords">
                {keywords.split(' · ').map((k, i) => (
                  <span key={k}>
                    {i > 0 ? (
                      <>
                        {/* TalkBack read the keywords as one word (QG-V05); the pause is for screen readers only. */}
                        <span className="sr-only">, </span>
                        <span className="today__kw-sep" aria-hidden="true">
                          {' ✦ '}
                        </span>
                      </>
                    ) : null}
                    {k}
                  </span>
                ))}
              </p>
            ) : null}
            <p className="italic-serif today__essence">{today.content.essence}</p>
          </div>
          <div className="today__journey rise rise-1">{journey}</div>
          <div className="today__next rise rise-2">
            <button type="button" className="btn btn--ritual today__continue" onClick={continueJourney}>
              {t.today.continueJourney} <span aria-hidden="true">›</span>
            </button>
          </div>
          {moment ? <MilestoneMoment milestone={moment.milestone} rewards={moment.rewards} /> : null}
          {!moment && hints.backup ? (
            <Suspense fallback={null}>
              <BackupHint hintKey={hints.backup} />
            </Suspense>
          ) : null}
          {!moment && !hints.backup && hints.offer ? (
            <Suspense fallback={null}>
              <ReminderOffer />
            </Suspense>
          ) : null}
          {deepReady ? (
            <>
              <div className="panel-stack today__deep">
                <section className="ornate-host" ref={messageRef} aria-labelledby="today-message-title">
                  <OrnatePanel className="today__oracle" as="div">
                    <h3 id="today-message-title" className="panel__label today__oracle-label" tabIndex={-1}>
                      <IconSparkle size={16} /> {t.today.message}
                    </h3>
                    <p className="today__message">{today.content.message}</p>
                  </OrnatePanel>
                </section>
                {today.content.lens && lensArchetype ? (
                  <section className="panel today__lens">
                    <Sigil archetype={lensArchetype} size={44} />
                    <div>
                      <h3 className="panel__label">{lensArchetype === today.archetypeId ? t.today.lens : t.today.lensComplement}</h3>
                      <p>{today.content.lens}</p>
                    </div>
                  </section>
                ) : null}
                {state.personal?.birthDate ? (
                  <Suspense fallback={null}>
                    <DayEnergy cardOrder={card?.suit && today.content.cardOrder > 10 ? 0 : today.content.cardOrder} otherHint={hints.other || hints.backup !== null || hints.offer || hints.edition !== null || hints.sample} />
                  </Suspense>
                ) : (
                  <Suspense fallback={null}>
                    <MoonPanel />
                  </Suspense>
                )}
                <div className="today__pair">
                  <section className="panel">
                    <h3 className="panel__label">
                      <IconEye size={16} /> {t.today.reflection}
                    </h3>
                    <p className="italic-serif today__question">{today.content.reflection}</p>
                  </section>
                  <section className="panel">
                    <h3 className="panel__label">
                      <IconCandle size={16} /> {t.today.ritual}
                    </h3>
                    <p>{today.content.ritual}</p>
                  </section>
                </div>
                {/* 0.9.3: for people who own Premium, after the whole free reading of the day. */}
                {lensArchetype && has('edition.identity') ? (
                  <Suspense fallback={null}>
                    <DailyShadow archetypeId={lensArchetype} cardId={today.cardId} complement={lensArchetype !== today.archetypeId} />
                  </Suspense>
                ) : null}
                <section className="panel today__collected">
                  <span className="today__check" aria-hidden="true">
                    <IconCheck size={18} />
                  </span>
                  <div className="today__collected-text">
                    <p className="today__collected-title">{t.today.collected}</p>
                    <p className="small">{fmt(t.today.collectedCount, { n: collected, total: collectedTotal })}</p>
                  </div>
                  <button type="button" className="btn btn--ghost today__open" onClick={() => navigate('/grimoire', { replace: true })}>
                    {t.today.openGrimoire}
                  </button>
                </section>
                <button
                  type="button"
                  className="btn btn--quiet today__note"
                  onClick={() => navigate(`/grimoire/day/${today.dateKey}?from=/today`)}
                >
                  <IconQuill size={18} /> {today.note ? t.detail.note : t.today.addNote}
                </button>
                <button type="button" className="btn btn--quiet today__share" onClick={() => navigate('/share/day?from=/today')}>
                  {t.today.share}
                </button>
                {/* K8 (V08): after the whole message of the day, never between the card and its message. */}
                {!moment && hints.edition ? (
                  <Suspense fallback={null}>
                    <EditionHint hintKey={hints.edition} />
                  </Suspense>
                ) : null}
                {/* K10 (0.9.3): one journey day per week, the shadow of the day as a reading sample. */}
                {!moment && hints.sample && lensArchetype ? (
                  <Suspense fallback={null}>
                    <DailyShadowSample archetypeId={lensArchetype} cardId={today.cardId} complement={lensArchetype !== today.archetypeId} />
                  </Suspense>
                ) : null}
              </div>
              <CrescentDivider />
              <div className="today__footer-panel">
                <p className="small today__footer">{t.today.journeyNote}</p>
                <p className="small today__footer">{t.today.comeBack}</p>
                {today.locale !== locale ? (
                  <p className="small today__footer">{fmt(t.today.storedLocale, { lang: t.languageNames[today.locale] })}</p>
                ) : null}
              </div>
            </>
          ) : null}
        </article>
      ) : null}

      {warm && !deepReady ? <ReadingWarmup /> : null}
    </div>
  );
}

/**
 * Invisible, off-screen text in the same classes as the revealed reading (D-41). Sample
 * text only: it is never shown, never read out and never focusable. Lies above the
 * viewport so layout probes and tests that look for on-screen text skip it.
 */
function ReadingWarmup() {
  const sample = 'Aa Gg Qq Ää Öö Üü ß';
  return (
    <div className="today__warmup" aria-hidden="true">
      <div className="today__title">
        <Flank className="today__oracle-flank">{sample}</Flank>
        <p className="display today__name">{sample}</p>
        <p className="today__keywords">
          <span>{sample}</span>
          <span className="today__kw-sep">{' ✦ '}</span>
          <span>{sample}</span>
        </p>
        <p className="italic-serif today__essence">{sample}</p>
      </div>
      <div className="today__oracle">
        <p className="today__message">{`${sample} Sternenhimmelsbeobachtungsplattform`}</p>
      </div>
      <p className="italic-serif today__question">{sample}</p>
    </div>
  );
}
