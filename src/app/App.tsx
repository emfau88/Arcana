import { World, type WorldScene } from '../ui/World.tsx';
import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { activeBack } from '../domain/cardbacks.ts';
import { journeyDays } from '../domain/progress.ts';
import { Welcome } from '../features/onboarding/Welcome.tsx';
import { Today } from '../features/today/Today.tsx';
import { onHardwareBack } from '../platform/native.ts';
import { Sigil } from '../ui/Sigil.tsx';
import { CardBackContext } from '../ui/OracleCard.tsx';
import { TabBar } from '../ui/TabBar.tsx';
import { chunk } from './chunk.tsx';
import { ScreenBoundary } from './ScreenBoundary.tsx';
import { useFeedbackSettings, useMotionClass } from './motion.ts';
import { useReminderSync } from './useReminderSync.ts';
import { muster } from './muster.ts';
import { currentRoute, goBack, navigate, useRoute, type ParsedRoute, type Route } from './router.ts';
import { factsOf, useApp } from './store.tsx';

const FLOW_ROUTES = new Set(['welcome', 'onboarding', 'archetype']);
/** Reachable before the questions too: a new device can read in a backup first (V07.3). */
const OPEN_ROUTES = new Set([...FLOW_ROUTES, 'backup']);

/*
 * Screens away from the first path (V04 step limit: start JS ≤ +8 KB per package) load as their
 * own chunks. They are fetched once the app is idle, so they are ready offline afterwards; inside
 * the Android app they are local files anyway. B-08 (audit F-03): the oracle, the questions with
 * the reveal and the grimoire details joined them; the start carries only Welcome and Today. A
 * screen whose chunk is there renders at once, without the fallback of `React.lazy` (`chunk.tsx`).
 */
const onboardingChunk = chunk(() => import('../features/onboarding/Onboarding.tsx'));
const oracleChunk = chunk(() => import('../features/oracle/Oracle.tsx'));
const grimoireChunk = chunk(() => import('../features/grimoire/Grimoire.tsx'));
const identityChunk = chunk(() => import('../features/identity/Identity.tsx'));
const journeyChunk = chunk(() => import('../features/journey/JourneyScreens.tsx'));
const profileChunk = chunk(() => import('../features/profile/Profile.tsx'));
const shareChunk = chunk(() => import('../features/share/SharePreview.tsx'));
const bookChunk = chunk(() => import('../features/grimoire/Book.tsx'));
const discoverChunk = chunk(() => import('../features/discover/Discover.tsx'));
const pillarChunk = chunk(() => import('../features/pillar/Pillar.tsx'));
const backupChunk = chunk(() => import('../features/profile/Backup.tsx'));
const aboutChunk = chunk(() => import('../features/profile/About.tsx'));
const editionChunk = chunk(() => import('../features/edition/Edition.tsx'));
/** Proposal muster/mond. */
const moonChunk = chunk(() => import('../features/moon/MoonPage.tsx'));
const MoonPage = moonChunk.screen((m) => m.MoonPage);
const Questionnaire = onboardingChunk.screen((m) => m.Questionnaire);
const ArchetypeReveal = onboardingChunk.screen((m) => m.ArchetypeReveal);
const Oracle = oracleChunk.screen((m) => m.Oracle);
const CardDetail = grimoireChunk.screen((m) => m.CardDetail);
const DayDetail = grimoireChunk.screen((m) => m.DayDetail);
const ReadingDetail = grimoireChunk.screen((m) => m.ReadingDetail);
const WhyScreen = identityChunk.screen((m) => m.WhyScreen);
const ArchetypeLibrary = identityChunk.screen((m) => m.ArchetypeLibrary);
const ArchetypeDetail = identityChunk.screen((m) => m.ArchetypeDetail);
const JourneyPage = journeyChunk.screen((m) => m.JourneyPage);
const ReviewDetail = journeyChunk.screen((m) => m.ReviewDetail);
const ChapterDetail = journeyChunk.screen((m) => m.ChapterDetail);
const Profile = profileChunk.screen((m) => m.Profile);
const Settings = profileChunk.screen((m) => m.Settings);
const SharePreview = shareChunk.screen((m) => m.SharePreview);
const Book = bookChunk.screen((m) => m.Book);
const BookChapter = bookChunk.screen((m) => m.BookChapter);
const DiscoverHub = discoverChunk.screen((m) => m.DiscoverHub);
const NumbersPage = discoverChunk.screen((m) => m.NumbersPage);
const NumberPage = discoverChunk.screen((m) => m.NumberPage);
const AngelsPage = discoverChunk.screen((m) => m.AngelsPage);
const AngelPage = discoverChunk.screen((m) => m.AngelPage);
const SymbolsPage = discoverChunk.screen((m) => m.SymbolsPage);
const SymbolPage = discoverChunk.screen((m) => m.SymbolPage);
const BirthdatePage = discoverChunk.screen((m) => m.BirthdatePage);
const BackupPage = backupChunk.screen((m) => m.BackupPage);
const PrivacyPage = aboutChunk.screen((m) => m.PrivacyPage);
const LicensesPage = aboutChunk.screen((m) => m.LicensesPage);
const EditionPage = editionChunk.screen((m) => m.EditionPage);
const PairingPage = editionChunk.screen((m) => m.PairingPage);

/**
 * `texts` loads content modules the first path needs later (the reveal after the questions).
 * B-08: starts only after the page has loaded and then at the next idle moment, so fetching and
 * running the chunks never competes with the first screen (it used to start while the database
 * was still opening).
 */
function prefetchScreens(texts: () => Promise<unknown>): () => void {
  let idle = 0;
  let timer = 0;
  const go = () =>
    void Promise.all([
      onboardingChunk.load(),
      oracleChunk.load(),
      grimoireChunk.load(),
      identityChunk.load(),
      journeyChunk.load(),
      profileChunk.load(),
      shareChunk.load(),
      bookChunk.load(),
      discoverChunk.load(),
      pillarChunk.load(),
      backupChunk.load(),
      // 0.8.1: the sounds are computed in their own small chunk; fetched here, it is there offline.
      import('../platform/sound.ts'),
      texts(),
    ]).catch(() => undefined);
  const schedule = () => {
    if (typeof window.requestIdleCallback === 'function') idle = window.requestIdleCallback(go, { timeout: 4000 });
    else timer = window.setTimeout(go, 1500);
  };
  if (document.readyState === 'complete') schedule();
  else window.addEventListener('load', schedule, { once: true });
  return () => {
    window.removeEventListener('load', schedule);
    if (idle) window.cancelIdleCallback(idle);
    window.clearTimeout(timer);
  };
}

/** A lazy screen moves focus to its heading once it is there (same rule as App for loaded screens). */
function FocusHeading({ enabled }: { enabled: boolean }) {
  useEffect(() => {
    if (enabled) document.querySelector<HTMLElement>('#main h1[tabindex="-1"]')?.focus({ preventScroll: true });
  }, [enabled]);
  return null;
}

/** Painted world behind each screen (V04.6: A06 welcome, A05 reveal and "Ich", A19 star map). */
function sceneOf(route: Route): WorldScene {
  switch (route.name) {
    case 'today':
    case 'notfound':
      return 'today';
    case 'welcome':
    case 'onboarding':
      return 'welcome';
    case 'archetype':
    case 'profile':
      return 'profile';
    case 'why':
    case 'share':
    case 'birthdate':
    case 'edition':
    case 'pairing':
      // Sub-pages of "Ich": the same room, dimmed like the calm screens (long text, lists).
      return 'profile-calm';
    case 'journey':
    case 'review':
    case 'chapter':
      return 'starmap';
    case 'grimoire':
    case 'bookChapter':
    case 'card':
    case 'day':
    case 'reading':
      // B3 (V05.3): the book lies in the grimoire library (A04), dimmed for its long pages.
      return 'grimoire';
    case 'oracle':
      // V05.6 (D-64 point 2 A): the oracle is a stage in the painted observatory (A03).
      return 'oracle';
    case 'discover':
      // V06.5 (B4): the hall of knowledge (A32); its sub-pages dim it for their long texts.
      return 'discover';
    case 'numbers':
    case 'number':
    case 'angels':
    case 'angel':
    case 'symbols':
    case 'symbol':
      return 'discover-calm';
    case 'moon':
      return muster('moon') === 'b' ? 'moon-calm' : 'moon';
    default:
      return 'calm';
  }
}

export function App() {
  const { state, t, actions, has } = useApp();
  const parsed = useRoute();
  const mainRef = useRef<HTMLElement>(null);
  const parsedRef = useRef<ParsedRoute>(parsed);
  const firstRoute = useRef(true);
  const [initialPath] = useState(parsed.path);
  useMotionClass();
  useFeedbackSettings();
  useReminderSync();
  const { dailies, readings, journal, events } = state;
  // V08: the back of the Edition opens with the purchase, not with the journey.
  const editionBack = has('edition.identity');
  const back = useMemo(
    () => activeBack(state.settings.cardBack, journeyDays(factsOf({ dailies, readings, journal, events })), editionBack),
    [state.settings.cardBack, dailies, readings, journal, events, editionBack],
  );

  // The archetype texts (reveal sentence, second voice) come along, so the reveal is complete offline
  // too. Only once the first screen is there (B-08).
  const ready = state.status === 'ready';
  useEffect(() => (ready ? prefetchScreens(() => actions.loadModules(['archetypes'])) : undefined), [ready, actions]);

  useEffect(() => {
    parsedRef.current = parsed;
  }, [parsed]);

  useEffect(() => {
    document.documentElement.lang = state.settings.locale;
    document.title = `${t.common.appName} · ${t.common.appSubtitle}`;
  }, [state.settings.locale, t]);

  // Route guards: first run goes through the welcome; finished onboarding opens on Today.
  // B-08: the screen below already shows the guard's target, so the guard runs after the paint. It
  // reads the address as it is now: a navigation since this render (a tap, a deep link) must not be
  // overwritten by the late redirect.
  useEffect(() => {
    if (state.status !== 'ready') return;
    const name = currentRoute().route.name;
    if (!state.settings.onboardingDone && !OPEN_ROUTES.has(name)) navigate('/welcome', { replace: true });
    else if (state.settings.onboardingDone && name === 'welcome') navigate('/today', { replace: true });
  }, [state.status, state.settings.onboardingDone, parsed.route.name]);

  // Android back gesture / button follows the same rules as the in-app back links.
  useEffect(() => onHardwareBack(() => goBack(parsedRef.current)), []);

  // New screen: start at the top and move focus to its heading for screen readers.
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
    if (firstRoute.current) {
      firstRoute.current = false;
      return;
    }
    const heading = mainRef.current?.querySelector<HTMLElement>('h1[tabindex="-1"]');
    heading?.focus({ preventScroll: true });
  }, [parsed.path]);

  if (state.status === 'loading') {
    return (
      <div className="stage stage--no-nav">
        <main className="stage__main loading" aria-busy="true">
          <Sigil archetype={null} size={96} className="loading__sigil" />
          <p className="small">{t.common.loading}</p>
        </main>
      </div>
    );
  }

  if (state.status === 'stale') {
    return (
      <div className="stage stage--no-nav">
        <main className="stage__main">
          <div className="screen screen--center">
            <div className="empty">
              <h1 className="display h2">{t.errors.staleTitle}</h1>
              <p className="muted">{t.errors.staleBody}</p>
              <button type="button" className="btn btn--primary" onClick={() => window.location.reload()}>
                {t.common.reload}
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (state.status === 'error') {
    return (
      <div className="stage stage--no-nav">
        <main className="stage__main">
          <div className="screen screen--center">
            <div className="empty">
              <h1 className="display h2">{state.errorKind === 'content' ? t.errors.contentTitle : t.errors.storageTitle}</h1>
              <p className="muted">{state.errorKind === 'content' ? t.errors.contentBody : t.errors.storageBody}</p>
              <button type="button" className="btn btn--primary" onClick={actions.retryOpen}>
                {t.common.retry}
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // B-08: while the route guard above corrects the address, render its target at once. A first
  // start used to render and commit all of "Heute" (requesting its room and card) before the
  // redirect to the welcome; the URL change itself stays with the guard.
  const route: Route = !state.settings.onboardingDone && !OPEN_ROUTES.has(parsed.route.name)
    ? { name: 'welcome' }
    : state.settings.onboardingDone && parsed.route.name === 'welcome'
      ? { name: 'today' }
      : parsed.route;
  // K2 (V08): the one-time Edition page after the reveal still belongs to the first path.
  const showNav = !FLOW_ROUTES.has(route.name) && !(route.name === 'edition' && route.first) && state.settings.onboardingDone;

  let screen: ReactNode;
  switch (route.name) {
    case 'welcome':
      screen = <Welcome />;
      break;
    case 'onboarding':
      screen = <Questionnaire key={route.step} step={route.step} />;
      break;
    case 'archetype':
      screen = <ArchetypeReveal parsed={parsed} />;
      break;
    case 'today':
      screen = <Today />;
      break;
    case 'oracle':
      screen = <Oracle />;
      break;
    case 'grimoire':
      screen = <Book />;
      break;
    case 'bookChapter':
      screen = <BookChapter key={route.chapter} chapter={route.chapter} parsed={parsed} />;
      break;
    case 'card':
      screen = <CardDetail key={route.id} id={route.id} parsed={parsed} />;
      break;
    case 'day':
      screen = <DayDetail key={route.dateKey} dateKey={route.dateKey} parsed={parsed} />;
      break;
    case 'reading':
      screen = <ReadingDetail key={route.id} id={route.id} parsed={parsed} />;
      break;
    case 'why':
      screen = <WhyScreen parsed={parsed} />;
      break;
    case 'profile':
      screen = <Profile />;
      break;
    case 'edition':
      screen = <EditionPage key={String(route.first)} parsed={parsed} first={route.first} />;
      break;
    case 'pairing':
      screen = <PairingPage key={route.other} parsed={parsed} other={route.other} />;
      break;
    case 'settings':
      screen = <Settings parsed={parsed} />;
      break;
    case 'backup':
      screen = <BackupPage parsed={parsed} />;
      break;
    case 'privacy':
      screen = <PrivacyPage parsed={parsed} />;
      break;
    case 'licenses':
      screen = <LicensesPage parsed={parsed} />;
      break;
    case 'archetypes':
      screen = <ArchetypeLibrary parsed={parsed} />;
      break;
    case 'archetypeDetail':
      screen = <ArchetypeDetail key={route.id} id={route.id} parsed={parsed} />;
      break;
    case 'journey':
      screen = <JourneyPage parsed={parsed} />;
      break;
    case 'review':
      screen = <ReviewDetail key={`${route.kind}-${route.index}`} kind={route.kind} index={route.index} parsed={parsed} />;
      break;
    case 'chapter':
      screen = <ChapterDetail key={route.id} id={route.id} parsed={parsed} />;
      break;
    case 'share':
      screen = <SharePreview key={`${route.template}:${route.id}`} template={route.template} id={route.id} parsed={parsed} />;
      break;
    case 'birthdate':
      screen = <BirthdatePage parsed={parsed} />;
      break;
    case 'discover':
      screen = <DiscoverHub parsed={parsed} />;
      break;
    case 'numbers':
      screen = <NumbersPage parsed={parsed} />;
      break;
    case 'number':
      screen = <NumberPage key={route.n} n={route.n} parsed={parsed} />;
      break;
    case 'angels':
      screen = <AngelsPage parsed={parsed} />;
      break;
    case 'angel':
      screen = <AngelPage key={route.raw} raw={route.raw} parsed={parsed} />;
      break;
    case 'symbols':
      screen = <SymbolsPage parsed={parsed} />;
      break;
    case 'symbol':
      screen = <SymbolPage key={route.id} id={route.id} parsed={parsed} />;
      break;
    case 'moon':
      screen = <MoonPage parsed={parsed} />;
      break;
    case 'notfound':
      screen = <Today />;
      break;
  }

  const scene = sceneOf(route);
  return (
    <>
      <div className={`stage stage--scene-${scene} ${showNav ? '' : 'stage--no-nav'}`}>
        <World scene={scene} />
        <main ref={mainRef} className="stage__main" id="main">
          <ScreenBoundary
            key={route.name}
            load={{ title: t.errors.contentTitle, body: t.errors.contentBody, action: t.common.reload }}
            other={{ title: t.errors.screenTitle, body: t.errors.screenBody, action: t.errors.screenAction }}
            atHome={route.name === 'today'}
            onHome={() => navigate('/today')}
          >
            <CardBackContext.Provider value={back}>
              <Suspense fallback={<div className="screen" aria-busy="true" />}>
                {screen}
                <FocusHeading enabled={parsed.path !== initialPath} />
              </Suspense>
            </CardBackContext.Provider>
          </ScreenBoundary>
        </main>
        {showNav ? <TabBar route={route} /> : null}
      </div>
      <p className="world__caption" aria-hidden="true">
        {t.common.appName}
      </p>
    </>
  );
}
