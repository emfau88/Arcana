/**
 * The moon on "Heute" (0.9.0 Bulk 5, PRODUCT_SYSTEMS A5, I7) as in the chosen muster (S-95): one
 * row with the moon of the moment, its phase and short line; the whole row leads to the moon page.
 * With a birth date it sits in the day energy under the day number (at most two entries, A5);
 * without one it is a small panel of its own at the same place. Its own chunk with the module
 * `moon`, fetched after the card is shown; the start bundle does not grow.
 */
import { useMemo } from 'react';
import { useApp } from '../../app/store.tsx';
import { useModules } from '../../app/useModules.ts';
import { southernSky } from '../../domain/hemisphere.ts';
import { moonPhase } from '../../domain/moon.ts';
import { useMoonText } from '../../i18n/moon.ts';
import { MoonDisc } from './MoonDisc.tsx';
import './moon-row.css';

/** Forward navigation without importing the router, as in Pillar.tsx (S-69: keeps the start bundle whole). */
const navigate = (path: string): void => {
  if (window.location.hash !== `#${path}`) window.location.hash = path;
};

function useMoonNow() {
  const { state } = useApp();
  const { status } = useModules(['moon']);
  // within a day the row keeps the moment "Heute" was opened, like the moon page
  const now = useMemo(() => moonPhase(new Date()), [state.todayKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const south = useMemo(() => southernSky(), []);
  return { ready: status === 'ready', now, south };
}

/** The row itself; nothing until the module is there, so no empty line flashes. */
export function MoonRow() {
  const { tx } = useApp();
  const mt = useMoonText();
  const { ready, now, south } = useMoonNow();
  if (!ready) return null;
  return (
    <button type="button" className="moon-row" onClick={() => navigate('/discover/moon?from=/today')}>
      <MoonDisc fraction={now.fractionNow} waxing={now.waxingNow} size={44} detailed south={south} />
      <span className="moon-row__text">
        <span className="panel__label moon-row__label">
          {mt.rowLabel} · {tx('moon', `phase.${now.phase}.name`)}
        </span>
        <span className="moon-row__line">{tx('moon', `phase.${now.phase}.impulse`)}</span>
        <span className="small moon-row__link">
          {mt.toCalendar} <span aria-hidden="true">›</span>
        </span>
      </span>
    </button>
  );
}

/** "Heute" without a birth date: the day energy holds only the moon. */
export function MoonPanel() {
  const mt = useMoonText();
  const { ready } = useMoonNow();
  if (!ready) return null;
  return (
    <section className="panel day-energy day-energy--moon" aria-label={mt.rowLabel}>
      <MoonRow />
    </section>
  );
}
