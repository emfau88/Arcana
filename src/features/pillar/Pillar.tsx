/**
 * The second pillar of identity (V06.6, PRODUCT_SYSTEMS G9–G13, A5, C10): the numbers on "Ich", the
 * day energy line on "Heute" and the life card mark on its card page. Its own chunk: "Heute" and
 * the card page fetch it only when a birth date exists, so the start bundle does not grow.
 * Everything is derived from the birth date and the local day (D-09); nothing new is stored.
 */
import { lazy, Suspense } from 'react';
import { useApp } from '../../app/store.tsx';
import { useModules } from '../../app/useModules.ts';
import { findCard } from '../../content/index.ts';
import { dayTextKey } from '../../content/modules/numbers-keys.ts';
import { archetypeBond, dayResonance, numerology, type CoreNumbers } from '../../domain/numerology.ts';
import { deriveCollection } from '../../domain/oracle.ts';
import type { CardId } from '../../domain/types.ts';
import { useDiscoverText } from '../../i18n/discover.ts';
import { fmt, toRoman } from '../../i18n/index.ts';
import { Medallion } from '../../ui/Medallion.tsx';
import { OracleCard } from '../../ui/OracleCard.tsx';
import './pillar.css';

/** The moon under the day number (0.9.0 Bulk 5, A5, I7): its own chunk, shared with "Heute" without a birth date. */
const MoonRow = lazy(() => import('../moon/MoonToday.tsx').then((m) => ({ default: m.MoonRow })));

/**
 * Forward navigation, the same as `navigate` in app/router.ts without `replace` (setting the hash
 * it already has changes nothing). Importing the router here made Rolldown split the start bundle
 * into eight chunks once "Heute" loads this chunk (+2.9 kB gzip, S-69), so the three lines live here.
 */
const navigate = (path: string): void => {
  if (window.location.hash !== `#${path}`) window.location.hash = path;
};

/** Core numbers of today, or null without a birth date. */
function useCore(): CoreNumbers | null {
  const { state } = useApp();
  const birthDate = state.personal?.birthDate;
  return birthDate ? numerology(birthDate, state.todayKey) : null;
}

/* --------------------------------------------------------- "Ich": numbers */

/** A card of the pillar; a card already met opens its page (same rule as everywhere in the app). */
export function PillarCard({ id, label, from }: { id: CardId; label: string; from: string }) {
  const { pack, state } = useApp();
  const locale = state.settings.locale;
  const card = findCard(pack, id);
  if (!card) return null;
  const met = deriveCollection(state.dailies, state.readings).has(id);
  const inner = (
    <>
      <OracleCard card={card} locale={locale} faceUp size="grid" label="" />
      <span className="pillar-card__text">
        <span className="eyebrow">{label}</span>
        <span className="pillar-card__name">
          <span className="pillar-card__num">{toRoman(card.order)}</span> {card.title[locale]}
        </span>
      </span>
    </>
  );
  return met ? (
    <button type="button" className="pillar-card" onClick={() => navigate(`/grimoire/card/${id}?from=${from}`)}>
      {inner}
    </button>
  ) : (
    <div className="pillar-card">{inner}</div>
  );
}

/**
 * The numbers pillar beside the archetype pillar (C10): life path number with its bond to the main
 * archetype (G10), life card (G9), card of the year (G12). Without a birth date it is an
 * invitation, never an empty frame (G13).
 */
export function NumbersPillar() {
  const { state, tx } = useApp();
  const d = useDiscoverText();
  const { status } = useModules(['numbers']);
  const ready = status === 'ready';
  const core = useCore();

  if (!core) {
    return (
      <section className="panel panel--brass pillar pillar--invite" aria-labelledby="me-numbers">
        <h2 id="me-numbers" className="panel__label">
          {d.pillar.label}
        </h2>
        <p className="pillar__invite">{ready ? tx('numbers', 'frame.invite') : ' '}</p>
        <button type="button" className="btn btn--primary btn--block" onClick={() => navigate('/me/birthdate?from=/me')}>
          {d.pillar.inviteAction}
        </button>
      </section>
    );
  }

  const life = core.lifePath.value;
  const year = Number(state.todayKey.slice(0, 4));
  const archetypeId = state.profile?.archetypeId ?? null;
  const bond = archetypeId ? archetypeBond(archetypeId, life) : null;
  return (
    <section className="panel panel--brass pillar" aria-labelledby="me-numbers">
      <Medallion label={String(life)} size="l" className="pillar__medallion" />
      <h2 id="me-numbers" className="panel__label">
        {d.pillar.label}
      </h2>
      <p className="display h3">
        {d.pillar.lifePath} {life}
      </p>
      <p className="small pillar__keywords">{ready ? tx('numbers', `number.${life}.keywords`) : ' '}</p>

      {bond && ready ? (
        <div className="pillar__bond">
          <p className="eyebrow">
            {d.pillar.bond} · {d.pillar[bond]}
          </p>
          <p className="small">{tx('numbers', `bond.${archetypeId}.${bond}`)}</p>
        </div>
      ) : null}

      <div className="pillar__cards">
        <PillarCard id={core.lifeCard} label={d.pillar.lifeCard} from="/me" />
        <PillarCard id={core.yearCard} label={fmt(d.pillar.year, { year })} from="/me" />
      </div>
      {ready ? <p className="small pillar__frame">{tx('numbers', 'frame.lifeCard')}</p> : null}

      <div className="me__links">
        <button type="button" className="btn btn--ghost" onClick={() => navigate('/discover/numbers?from=/me')}>
          {d.pillar.toNumbers}
        </button>
        <button type="button" className="btn btn--ghost" onClick={() => navigate('/share/number?from=/me')}>
          {d.pillar.share}
        </button>
      </div>
      <button type="button" className="btn btn--quiet btn--block" onClick={() => navigate('/me/birthdate?from=/me')}>
        {d.pillar.edit}
      </button>
    </section>
  );
}

/* ------------------------------------------------------ "Heute": day energy */

/**
 * The day energy line (A5, G6, G11): the personal day number with its text, tappable for how it
 * comes about. When the number matches today's card and no other hint has the day, a short
 * resonance line joins it (A6: at most one hint per day, resonance the quietest). "Heute" decides
 * `otherHint` with `hintForToday`, which lives in the start bundle anyway; importing it here made
 * the bundler split the start code into more chunks (S-69).
 */
export function DayEnergy({ cardOrder, otherHint }: { cardOrder: number; otherHint: boolean }) {
  const { state, tx } = useApp();
  const d = useDiscoverText();
  const { status } = useModules(['numbers']);
  const ready = status === 'ready';
  const core = useCore();
  if (!core) return null;

  const pd = core.personalDay;
  const calendarDay = Number(state.todayKey.slice(8, 10));
  const resonance = !otherHint && dayResonance(pd.value, cardOrder);
  const [month, day] = pd.parts;

  return (
    <section className="panel day-energy day-energy--with-moon" aria-labelledby="day-energy">
      <Medallion label={String(pd.value)} size="s" />
      <div className="day-energy__text">
        <h3 id="day-energy" className="panel__label">
          {d.energy.label} · {d.energy.dayNumber} {pd.value}
        </h3>
        <p className="day-energy__day">{ready ? tx('numbers', dayTextKey(pd.value, calendarDay)) : ' '}</p>
        {resonance && ready ? (
          <p className="small day-energy__resonance">
            <span className="chip day-energy__chip">{d.energy.resonance}</span> {tx('numbers', 'frame.resonance')}
          </p>
        ) : null}
        <details className="pillar-details">
          <summary>{d.energy.how}</summary>
          {ready ? <p className="small">{tx('numbers', 'frame.dayNumber')}</p> : null}
          <p className="small pillar-path">
            {d.energy.personalMonth} {month!.value} + {d.numbers.partDay} {day!.chain.join(' → ')} = {pd.chain.join(' → ')}
          </p>
          <button type="button" className="text-link" onClick={() => navigate('/discover/numbers?from=/today')}>
            {d.pillar.toNumbers} <span aria-hidden="true">›</span>
          </button>
        </details>
      </div>
      <Suspense fallback={null}>
        <MoonRow />
      </Suspense>
    </section>
  );
}

/* ---------------------------------------------------- Card page: life card */

/**
 * On the page of one's life card, its own entry "Deine Lebenskarte" above the encounters (G9).
 * A mark only: the card level still comes from real encounters (S-69).
 */
export function LifeCardMark({ id }: { id: string }) {
  const { tx } = useApp();
  const d = useDiscoverText();
  const { status } = useModules(['numbers']);
  const core = useCore();
  if (!core || core.lifeCard !== id) return null;
  return (
    <li className="life-mark">
      <Medallion label={String(core.lifePath.value)} size="s" />
      <span className="history__text">
        <span className="eyebrow">{d.pillar.lifeCard}</span>
        <span className="small">{status === 'ready' ? tx('numbers', 'frame.lifeCard') : ' '}</span>
      </span>
    </li>
  );
}
