/**
 * ARCANA Edition (V08.2, V08.4; MONETIZATION_CONCEPT §2.2, §2.3): the Edition page (K9), its
 * one-time form right after the reveal (K2), the pairing of two archetypes (K4) and the small
 * parts other screens place: reading samples (K1, K3, K6) and the quiet lines (K5, K7).
 *
 * Rules every part follows:
 * - An offer is rendered only while `edition.canBuy` is true (M6). In the browser and in builds
 *   without billing nothing here is visible, and the routes answer "not found".
 * - A reading sample is real Edition text, never a placeholder; free content carries no lock.
 * - Edition text is rendered only with its right (`has`). Buying happens on the Edition page only.
 */
import { useEffect, useState, type ReactNode } from 'react';
import { moment } from '../../platform/feedback.ts';
import { navigate, type ParsedRoute } from '../../app/router.ts';
import { useApp } from '../../app/store.tsx';
import { useModules } from '../../app/useModules.ts';
import { getArchetype } from '../../content/index.ts';
import { pairId } from '../../content/modules/edition-keys.ts';
import { personalMonth, personalYear, type LifeNumber } from '../../domain/numerology.ts';
import { EDITION_FIRST_KEY } from '../../domain/shop.ts';
import type { SpreadDef } from '../../domain/spreads.ts';
import { isArchetypeId, type ArchetypeId } from '../../domain/types.ts';
import { fmt } from '../../i18n/index.ts';
import { useScreenText } from '../../i18n/screens.ts';
import { useToast } from '../../ui/feedback.tsx';
import { Medallion } from '../../ui/Medallion.tsx';
import { Flank, StarGlyph } from '../../ui/Ornaments.tsx';
import { PremiumMark } from '../../ui/PremiumMark.tsx';
import { Sigil } from '../../ui/Sigil.tsx';
import { DetailHeader, NotFound } from '../grimoire/DetailShell.tsx';
import './edition.css';

export { EDITION_FIRST_KEY };

/** Where each part of the Edition lives, in the order of `edition.items`. */
const ITEM_PATHS = ['/me', '/me/pairing', '/today', '/me', '/oracle', '/discover/numbers', '/discover/moon', '/me/settings'] as const;

function useBuy(onBought?: () => void) {
  const { edition } = useApp();
  const s = useScreenText();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const buy = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const result = await edition.buy();
      if (result === 'purchased') {
        moment('milestone');
        toast(s.edition.thanks);
        onBought?.();
      } else if (result === 'pending') toast(s.edition.pending);
      else if (result === 'failed') toast(s.edition.failed, 'error');
    } catch {
      toast(s.edition.failed, 'error');
    } finally {
      setBusy(false);
    }
  };
  return { buy, busy };
}

/** The way to the Edition page from a reading sample or a quiet line. */
function EditionLink({ from, children }: { from: string; children: ReactNode }) {
  return (
    <button type="button" className="text-link" onClick={() => navigate(`/me/edition?from=${from}`)}>
      {children} <span aria-hidden="true">›</span>
    </button>
  );
}

/* ------------------------------------------------------------ Edition page */

function Contents({ linked }: { linked: boolean }) {
  const s = useScreenText();
  return (
    <section className="panel panel--brass" aria-labelledby="ed-items">
      <h2 id="ed-items" className="panel__label">
        {s.edition.includes}
      </h2>
      <ul className="edition-items">
        {s.edition.items.map((item, i) => (
          <li key={item.title}>
            <StarGlyph size={10} className="star-list__mark" />
            <span className="edition-items__text">
              <span className="edition-items__title">{item.title}</span>
              <span className="small">{item.body}</span>
              {linked ? (
                <button type="button" className="text-link" onClick={() => navigate(ITEM_PATHS[i] ?? '/me')}>
                  {s.edition.goto} <span aria-hidden="true">›</span>
                </button>
              ) : null}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function EditionPage({ parsed, first }: { parsed: ParsedRoute; first: boolean }) {
  const { actions, edition, state, pack, tx } = useApp();
  const s = useScreenText();
  const toast = useToast();
  // The offer names the own archetype where there is one; an open profile reads the plain lead.
  const own = state.profile?.archetypeId;
  const name = own ? getArchetype(pack, own).name[state.settings.locale] : null;
  const offerLead = name ? fmt(first ? s.edition.welcomeLead : s.edition.leadNamed, { name }) : s.edition.lead;
  const toToday = () => navigate('/today', { replace: true });
  const { buy, busy } = useBuy(first ? toToday : undefined);
  const [restoring, setRestoring] = useState(false);
  const offered = edition.canBuy;
  // 0.9.3 (PREMIUM_PLAN §2): the beginning of the own relationship pattern as a reading sample.
  // Not right after the reveal (K2): the same sentences stood on the page before.
  const sampled = offered && !edition.owned && !first && Boolean(own);
  const sample = useModules(sampled ? ['edition'] : []).status === 'ready' && sampled;

  // K2 is shown once: the flag is set when the page appears, whatever the person does next.
  useEffect(() => {
    if (first && offered) void actions.markSeen(EDITION_FIRST_KEY).catch(() => undefined);
  }, [first, offered, actions]);
  // Opened where nothing can be bought (or after the purchase): the first card waits.
  useEffect(() => {
    if (first && !offered) toToday();
  }, [first, offered]);

  if (first && !offered) return null;
  if (!offered && !edition.owned) return <NotFound parsed={parsed} />;

  const restore = async () => {
    if (restoring) return;
    setRestoring(true);
    try {
      toast((await edition.restore()) ? s.edition.restored : s.edition.restoreNone);
    } catch {
      toast(s.edition.failed, 'error');
    } finally {
      setRestoring(false);
    }
  };
  const price = edition.offer?.price ?? '';

  return (
    <div className={`screen detail edition-page${first ? ' edition-page--first' : ''}`}>
      {first ? null : <DetailHeader parsed={parsed} />}
      <header className="screen-head">
        <Flank className="screen-head__flank">{s.edition.eyebrow}</Flank>
        <h1 className="display h1" tabIndex={-1}>
          {edition.owned ? s.edition.ownedTitle : first ? s.edition.welcomeTitle : s.edition.title}
        </h1>
        <p className="lead edition-page__lead">{edition.owned ? s.edition.ownedLead : offerLead}</p>
      </header>
      <div className="panel-stack">
        {sample && own ? (
          <section className="panel edition-sample" aria-labelledby="ed-sample">
            <h2 id="ed-sample" className="panel__label">
              {s.edition.sample} · {s.edition.relation}
            </h2>
            <p>{tx('edition', `relation.${own}.1`)}</p>
            <p className="small">{s.edition.sampleRest}</p>
          </section>
        ) : null}
        <Contents linked={edition.owned} />
        {edition.owned ? null : (
          <section className="panel edition-page__terms">
            <p>{s.edition.oneTime}</p>
            <p className="small">{s.edition.free}</p>
          </section>
        )}
      </div>
      {edition.owned ? null : first ? (
        /* K2 (D-88): buying and "later" are two buttons of the same size, one tap each. */
        <div className="sticky-action edition-page__choice">
          <button type="button" className="btn btn--primary btn--block" onClick={buy} disabled={busy}>
            {fmt(s.edition.buy, { price })}
          </button>
          <button type="button" className="btn btn--ghost btn--block" onClick={toToday}>
            {s.edition.later}
          </button>
        </div>
      ) : (
        <div className="btn-stack edition-page__actions">
          <button type="button" className="btn btn--primary btn--block" onClick={buy} disabled={busy}>
            {fmt(s.edition.buy, { price })}
          </button>
          <button type="button" className="btn btn--quiet btn--block" onClick={restore} disabled={restoring}>
            {s.edition.restore}
          </button>
        </div>
      )}
    </div>
  );
}

/** "Ich": the way to the Edition page (K9) and to the pairing (K4). Nothing without a shop. */
export function EditionEntry() {
  const { edition, has, state } = useApp();
  const s = useScreenText();
  if (!edition.canBuy && !edition.owned) return null;
  const pairing = state.profile?.archetypeId && (edition.canBuy || has('edition.identity'));
  return (
    <section className="panel edition-entry" aria-labelledby="ed-entry">
      <h2 id="ed-entry" className="panel__label">
        {s.edition.entry}
      </h2>
      <p className="small">{edition.owned ? s.edition.entryOwned : s.edition.entryBody}</p>
      <div className="me__links">
        <button type="button" className="btn btn--ghost" onClick={() => navigate('/me/edition?from=/me')}>
          {s.edition.open}
        </button>
        {pairing ? (
          <button type="button" className="btn btn--ghost" onClick={() => navigate('/me/pairing?from=/me')}>
            {s.edition.pairingEntry}
          </button>
        ) : null}
      </div>
    </section>
  );
}

/* ------------------------------------------------------- Profile (K1, K3) */

/** K1, under the reveal: two real sentences from the own relationship pattern. */
export function EditionTeaser({ id }: { id: ArchetypeId }) {
  const { edition, tx } = useApp();
  const s = useScreenText();
  const { status } = useModules(edition.canBuy ? ['edition'] : []);
  if (!edition.canBuy || status !== 'ready') return null;
  return (
    <section className="panel edition-sample" aria-labelledby="ed-teaser">
      <h2 id="ed-teaser" className="panel__label">
        {s.edition.teaserTitle}
      </h2>
      <p className="eyebrow">
        {s.edition.relation} · {s.edition.sample}
      </p>
      <p>{tx('edition', `relation.${id}.1`)}</p>
      <EditionLink from="/archetype">{s.edition.open}</EditionLink>
    </section>
  );
}

/**
 * End of a profile: relationship pattern, inner tensions and the ritual series. With the right,
 * in full for every archetype. Without it, on the own profile only and only where the Edition can
 * be bought, the beginning of the first two as a reading sample (K3).
 */
export function ProfileDepth({ id, from }: { id: ArchetypeId; from: string }) {
  const { edition, has, state, tx, pack } = useApp();
  const s = useScreenText();
  const full = has('edition.identity');
  const own = state.profile?.archetypeId === id;
  const sample = !full && edition.canBuy && own;
  const { status } = useModules(full || sample ? ['edition'] : []);
  if (!(full || sample) || status !== 'ready') return null;
  const m = (key: string) => tx('edition', key);
  const second = own && state.profile?.secondaryArchetypeId ? state.profile.secondaryArchetypeId : null;
  const mark = sample ? ` · ${s.edition.sample}` : '';
  const uid = `ed-${id}`;
  return (
    <>
      <section className="panel edition-depth" aria-labelledby={`${uid}-rel`}>
        <h2 id={`${uid}-rel`} className="panel__label">
          {s.edition.relation}
          {mark}
          {full ? <PremiumMark /> : null}
        </h2>
        <p>{m(`relation.${id}.1`)}</p>
        {full ? <p>{m(`relation.${id}.2`)}</p> : null}
      </section>
      <section className="panel edition-depth" aria-labelledby={`${uid}-ten`}>
        <h2 id={`${uid}-ten`} className="panel__label">
          {s.edition.tensions}
          {mark}
          {full ? <PremiumMark /> : null}
        </h2>
        <p>{m(`tension.${id}.1`)}</p>
        {full ? <p>{m(`tension.${id}.2`)}</p> : <EditionLink from={from}>{s.edition.continues}</EditionLink>}
      </section>
      {full && second ? (
        <section className="panel edition-depth" aria-labelledby={`${uid}-sec`}>
          <h2 id={`${uid}-sec`} className="panel__label">
            {s.edition.complementDeep}
            <PremiumMark />
          </h2>
          <p className="eyebrow">{getArchetype(pack, second).name[state.settings.locale]}</p>
          <p>{m(`complementDeep.${second}`)}</p>
        </section>
      ) : null}
      {full && has('edition.rituals') ? (
        <section className="panel edition-depth" aria-labelledby={`${uid}-rit`}>
          <h2 id={`${uid}-rit`} className="panel__label">
            {s.edition.rituals}
            <PremiumMark />
          </h2>
          <ol className="edition-steps">
            {[1, 2, 3].map((n) => (
              <li key={n}>
                <span className="eyebrow">{fmt(s.edition.ritualStep, { n })}</span>
                <span>{m(`ritual.${id}.${n}`)}</span>
              </li>
            ))}
          </ol>
        </section>
      ) : null}
    </>
  );
}

/* ------------------------------------------------------------- Pairing (K4) */

export function PairingPage({ parsed, other }: { parsed: ParsedRoute; other: string }) {
  const { edition, has, state, pack, t, tx } = useApp();
  const s = useScreenText();
  const full = has('edition.identity');
  const visible = full || edition.canBuy;
  const { status, retry } = useModules(visible && other ? ['edition'] : []);
  const locale = state.settings.locale;
  const own = state.profile?.archetypeId ?? null;
  if (!visible || (other && !isArchetypeId(other))) return <NotFound parsed={parsed} />;
  const name = (id: ArchetypeId) => getArchetype(pack, id).name[locale];

  if (!own) {
    return (
      <div className="screen detail pairing">
        <DetailHeader parsed={parsed} />
        <div className="empty">
          <h1 className="display h2" tabIndex={-1}>
            {s.edition.pairingEyebrow}
          </h1>
          <p className="muted">{s.edition.pairingNoOwn}</p>
          <button type="button" className="btn btn--ghost" onClick={() => navigate('/me', { replace: true })}>
            {t.nav.profile}
          </button>
        </div>
      </div>
    );
  }

  if (!other) {
    return (
      <div className="screen detail pairing">
        <DetailHeader parsed={parsed} />
        <header className="screen-head">
          <Flank className="screen-head__flank">{s.edition.pairingEyebrow}</Flank>
          <h1 className="display h1" tabIndex={-1}>
            {s.edition.pairingTitle}
          </h1>
          <p className="muted pairing__intro">{s.edition.pairingIntro}</p>
        </header>
        <section aria-labelledby="pair-choose">
          <h2 id="pair-choose" className="panel__label">
            {s.edition.pairingChoose}
          </h2>
          <ul className="choice-list pairing__list">
            {pack.archetypes.map((a) => (
              <li key={a.id}>
                <button type="button" className="choice choice--sigil" onClick={() => navigate(`/me/pairing/${a.id}`)}>
                  <Sigil archetype={a.id} size={40} />
                  <span className="choice__text">
                    <span>{a.name[locale]}</span>
                    <span className="choice__sub">{a.id === own ? s.edition.pairingSame : a.essence[locale]}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    );
  }

  const pair = pairId(own, other as ArchetypeId);
  const m = (part: string) => tx('edition', `pair.${pair}.${part}`);
  return (
    <div className="screen detail pairing">
      <DetailHeader parsed={parsed} />
      <header className="screen-head">
        <Flank className="screen-head__flank">{s.edition.pairingEyebrow}</Flank>
        <div className="pairing__two">
          <span className="pairing__side">
            <Sigil archetype={own} size={56} />
            <span className="eyebrow">{s.edition.pairingYou}</span>
            <span className="display pairing__name">{name(own)}</span>
          </span>
          <StarGlyph size={14} className="pairing__join" />
          <span className="pairing__side">
            <Sigil archetype={other as ArchetypeId} size={56} />
            <span className="eyebrow">{s.edition.pairingOther}</span>
            <span className="display pairing__name">{name(other as ArchetypeId)}</span>
          </span>
        </div>
        {status === 'ready' ? (
          <h1 className="display h1" tabIndex={-1}>
            {m('title')}
          </h1>
        ) : (
          <h1 className="sr-only" tabIndex={-1}>
            {s.edition.pairingEyebrow}
          </h1>
        )}
        {full ? (
          <p className="pairing__mark">
            <PremiumMark inline />
          </p>
        ) : null}
      </header>
      {status === 'loading' ? (
        <p className="small" role="status">
          {s.me.loading}
        </p>
      ) : null}
      {status === 'error' ? (
        <div className="notice">
          <p>{s.me.loadFailed}</p>
          <button type="button" className="btn btn--quiet" onClick={retry}>
            {t.common.retry}
          </button>
        </div>
      ) : null}
      {status === 'ready' ? (
        <div className="panel-stack">
          <section className="panel panel--brass edition-depth">
            <p className="lead">{m('lead')}</p>
            {full ? null : <EditionLink from="/me/pairing">{s.edition.continues}</EditionLink>}
          </section>
          {full ? (
            <>
              <section className="panel" aria-labelledby="pair-gift">
                <h2 id="pair-gift" className="panel__label">
                  {s.edition.gift}
                </h2>
                <p>{m('gift')}</p>
              </section>
              <section className="panel" aria-labelledby="pair-friction">
                <h2 id="pair-friction" className="panel__label">
                  {s.edition.friction}
                </h2>
                <p>{m('friction')}</p>
              </section>
              <section className="panel" aria-labelledby="pair-help">
                <h2 id="pair-help" className="panel__label">
                  {s.edition.help}
                </h2>
                <p>{m('help')}</p>
              </section>
              <section className="panel" aria-labelledby="pair-question">
                <h2 id="pair-question" className="panel__label">
                  {s.edition.question}
                </h2>
                <p className="italic-serif">{m('question')}</p>
              </section>
            </>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/* ----------------------------------------------------------- Oracle (K5, K7) */

/**
 * K5: the Edition spreads that suit the chosen theme, in the list of spreads right under the free
 * ones (oracle sample, S-103). Each row says what its cards ask and carries a quiet "Premium"; a
 * tap opens the Edition page. Before, all four stood in a panel of their own before the main
 * action and looked choosable without being so.
 */
export function EditionSpreads({ texts, spreads }: { texts: Readonly<Record<string, string>> | undefined; spreads: readonly SpreadDef[] }) {
  const { edition } = useApp();
  const s = useScreenText();
  if (!edition.canBuy || !texts || spreads.length === 0) return null;
  return (
    <ul className="spread-list edition-spreads">
      {spreads.map((sp) => (
        <li key={sp.id}>
          <button type="button" className="spread-row spread-row--premium" onClick={() => navigate('/me/edition?from=/oracle')}>
            <span className="spread-row__name">{texts[`spread.${sp.id}.name`]}</span>
            <span className="spread-row__premium">
              {s.edition.spreadTag} <span aria-hidden="true">›</span>
            </span>
            <span className="spread-row__asks">{texts[`spread.${sp.id}.asks`]}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/** K7: one line under a finished free reading. */
export function EditionLine() {
  const { edition } = useApp();
  const s = useScreenText();
  if (!edition.canBuy) return null;
  return (
    <p className="small edition-line">
      {s.edition.spreadsMore} <EditionLink from="/oracle">{s.edition.open}</EditionLink>
    </p>
  );
}

/* ---------------------------------------------------------------- Numbers (K6) */

/**
 * The months of the personal year. With the right: how the year colours its months and all
 * twelve. Without it, where the Edition can be bought: the running month in full (K6).
 */
export function YearCourse({ birthDate, todayKey, from }: { birthDate: string; todayKey: string; from: string }) {
  const { edition, has, state, tx } = useApp();
  const s = useScreenText();
  const full = has('edition.numbers');
  const visible = full || edition.canBuy;
  const { status } = useModules(visible ? ['numbers', 'edition'] : []);
  if (!visible || status !== 'ready') return null;
  const year = Number(todayKey.slice(0, 4));
  const now = Number(todayKey.slice(5, 7));
  const py = personalYear(birthDate, year).value;
  const monthName = new Intl.DateTimeFormat(state.settings.locale === 'de' ? 'de-DE' : 'en-GB', { month: 'long', timeZone: 'UTC' });
  const months = (full ? Array.from({ length: 12 }, (_, i) => i + 1) : [now]).map((month) => ({
    month,
    name: monthName.format(new Date(Date.UTC(year, month - 1, 1))),
    n: personalMonth(py, month).value,
  }));
  return (
    <section className="panel edition-year" aria-labelledby="ed-year">
      <h2 id="ed-year" className="panel__label">
        {fmt(s.edition.yearTitle, { year })}
        {full ? <PremiumMark /> : null}
      </h2>
      {full ? <p>{tx('edition', `yearArc.${py}`)}</p> : null}
      <ol className="edition-year__months">
        {months.map((x) => (
          <li key={x.month} className={x.month === now ? 'is-now' : undefined}>
            <Medallion label={String(x.n)} size="s" />
            <span className="edition-year__text">
              <span className="edition-items__title">
                {x.name}
                {x.month === now ? <span className="chip edition-year__now">{s.edition.monthNow}</span> : null}
              </span>
              <span className="small">{tx('numbers', `month.${x.n}`)}</span>
            </span>
          </li>
        ))}
      </ol>
      {full ? null : (
        <p className="small edition-line">
          {s.edition.yearRest} <EditionLink from={from}>{s.edition.open}</EditionLink>
        </p>
      )}
    </section>
  );
}

/** The challenge of a life path number in full (Edition, beside the three short questions). */
export function ChallengeDeep({ n }: { n: LifeNumber }) {
  const { has, tx } = useApp();
  const full = has('edition.numbers');
  const { status } = useModules(full ? ['edition'] : []);
  if (!full || status !== 'ready') return null;
  return <p className="edition-challenge">{tx('edition', `challengeDeep.${n}`)}</p>;
}
