/**
 * The moon page `#/discover/moon` (0.9.0 Bulk 3, PRODUCT_SYSTEMS I1–I3) in variant A "Mondtor"
 * (D-101): the painted gate is the stage and the app draws today's moon into its opening. Below
 * it the astronomy, kept apart from the symbolic meaning (L5), and the moon calendar of the month.
 * Everything is calculated on the device (Meeus, S-96); nothing is stored. Its own chunk.
 */
import { useMemo, useState } from 'react';
import { navigate, originOf, type ParsedRoute } from '../../app/router.ts';
import { useApp } from '../../app/store.tsx';
import { useModules } from '../../app/useModules.ts';
import { southernSky } from '../../domain/hemisphere.ts';
import { moonDay, moonMonth, moonPhase, type MoonPhaseId } from '../../domain/moon.ts';
import type { Locale } from '../../domain/types.ts';
import { fmt } from '../../i18n/index.ts';
import { useMoonText, type MoonMessages } from '../../i18n/moon.ts';
import { Flank } from '../../ui/Ornaments.tsx';
import { DetailHeader } from '../grimoire/DetailShell.tsx';
import { MoonDisc } from './MoonDisc.tsx';
import { MoonJournal } from './MoonJournal.tsx';
import { MoonRituals } from './MoonRituals.tsx';
import './moon.css';

const tag = (locale: Locale) => (locale === 'de' ? 'de-DE' : 'en-GB');

/** Date and time formats of one language, made once per language. */
function formats(locale: Locale) {
  const l = tag(locale);
  return {
    long: new Intl.DateTimeFormat(l, { day: 'numeric', month: 'long' }),
    short: new Intl.DateTimeFormat(l, { weekday: 'short', day: 'numeric', month: 'short' }),
    full: new Intl.DateTimeFormat(l, { weekday: 'long', day: 'numeric', month: 'long' }),
    dayMonth: new Intl.DateTimeFormat(l, { day: 'numeric', month: 'short' }),
    time: new Intl.DateTimeFormat(l, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }),
    month: new Intl.DateTimeFormat(l, { month: 'long', year: 'numeric' }),
  };
}
type Formats = ReturnType<typeof formats>;

const pct = (f: number) => Math.round(f * 100);
const NBSP = String.fromCharCode(0xa0);
const noonOf = (key: string) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y!, m! - 1, d!, 12);
};

export function MoonPage({ parsed }: { parsed: ParsedRoute }) {
  const { state, t, tx } = useApp();
  const mt = useMoonText();
  const { status, retry } = useModules(['moon']);
  const ready = status === 'ready';
  const locale = state.settings.locale;
  const f = useMemo(() => formats(locale), [locale]);
  const todayKey = state.todayKey;
  // a new day brings a new moment; within the day the page keeps the moment it was opened
  const now = useMemo(() => moonPhase(new Date()), [todayKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const south = useMemo(() => southernSky(), []);
  const [selected, setSelected] = useState(todayKey);
  const phaseText = (id: MoonPhaseId, part: string) => (ready ? tx('moon', `phase.${id}.${part}`) : '');
  const name = phaseText(now.phase, 'name');
  // this page as the origin of the next one, so "back" from there returns here and on to where it came from
  const self = originOf(parsed);

  return (
    <div className="screen moon">
      {/* the back link of the other Entdecken pages (owner, 02.12.2026; the pattern of variant A had none, S-98) */}
      <DetailHeader parsed={parsed} />
      <header className="screen-head moon-head">
        <Flank className="screen-head__flank">{mt.eyebrow}</Flank>
        <h1 className="sr-only" tabIndex={-1}>
          {mt.title}
        </h1>
      </header>
      <div className="moon-stage" aria-hidden="true" />
      {status === 'loading' ? (
        <p className="small moon-note" role="status">
          {mt.loading}
        </p>
      ) : status === 'error' ? (
        <div className="notice">
          <p>{mt.loadFailed}</p>
          <button type="button" className="btn btn--quiet" onClick={retry}>
            {t.common.retry}
          </button>
        </div>
      ) : null}
      <section className="moon-now" aria-labelledby="moon-now">
        <p className="eyebrow">{fmt(mt.today, { date: f.long.format(now.at) })}</p>
        <h2 id="moon-now" className="display h1 moon-now__phase">
          {name}
        </h2>
        <p className="moon-now__line">{phaseText(now.phase, 'impulse')}</p>
        <div className="moon-astro">
          <p className="moon-tag">{mt.astronomy}</p>
          <p className="moon-astro__lit">
            {now.event
              ? fmt(mt.litEvent, { phase: name, time: f.time.format(now.event.at), pct: pct(now.fractionNow) })
              : fmt(mt.lit, { pct: pct(now.fractionNow), direction: now.waxingNow ? mt.waxing : mt.waning })}
          </p>
          <ul className="moon-astro__next">
            <li>
              <MoonDisc fraction={0} waxing size={14} south={south} /> {fmt(mt.nextNew, { date: f.short.format(now.nextNewMoon.at), time: f.time.format(now.nextNewMoon.at) })}
            </li>
            <li>
              <MoonDisc fraction={1} waxing size={14} south={south} /> {fmt(mt.nextFull, { date: f.short.format(now.nextFullMoon.at), time: f.time.format(now.nextFullMoon.at) })}
            </li>
          </ul>
        </div>
      </section>
      {ready ? (
        <section className="panel moon-meaning" aria-labelledby="moon-meaning">
          <h2 id="moon-meaning" className="panel__label">
            {mt.symbolic}
          </h2>
          <p className="moon-meaning__keywords">{phaseText(now.phase, 'keywords')}</p>
          <p>{phaseText(now.phase, 'meaning')}</p>
          <p className="moon-meaning__question">{phaseText(now.phase, 'question')}</p>
          {/* J6 (Bulk 5): the phase and the first sentence of its meaning, nothing personal */}
          <button type="button" className="btn btn--ghost moon-meaning__share" onClick={() => navigate(`/share/moon/${now.phase}?from=${self}`)}>
            {mt.share}
          </button>
        </section>
      ) : null}
      <Calendar todayKey={todayKey} selected={selected} onSelect={setSelected} f={f} mt={mt} name={(id) => phaseText(id, 'name')} south={south} />
      {ready && selected !== todayKey ? <DayDetail dayKey={selected} f={f} mt={mt} text={phaseText} south={south} /> : null}
      {ready ? <MoonJournal mt={mt} long={f.long} south={south} from={self} /> : null}
      {ready ? <MoonRituals mt={mt} phase={now.phase} from={self} /> : null}
      {ready ? (
        <>
          <p className="small moon-note">{tx('moon', 'about.astronomy')}</p>
          <p className="small moon-note">{tx('moon', 'about.symbolic')}</p>
        </>
      ) : null}
    </div>
  );
}

function DayDetail({ dayKey, f, mt, text, south }: { dayKey: string; f: Formats; mt: MoonMessages; text: (id: MoonPhaseId, part: string) => string; south: boolean }) {
  const day = moonDay(dayKey);
  return (
    <section className="panel moon-day" aria-live="polite" aria-labelledby="moon-day">
      <h2 id="moon-day" className="panel__label">
        {fmt(mt.dayOn, { date: f.full.format(noonOf(dayKey)) })}
      </h2>
      <div className="moon-day__head">
        <MoonDisc fraction={day.fraction} waxing={day.waxing} size={40} south={south} />
        <div>
          <p className="display h3 moon-day__name">{text(day.phase, 'name')}</p>
          <p className="small moon-day__astro">
            {day.event ? fmt(mt.dayEvent, { time: f.time.format(day.event.at), pct: pct(day.fraction) }) : fmt(mt.dayLit, { pct: pct(day.fraction) })}
          </p>
        </div>
      </div>
      <p className="moon-tag moon-tag--symbolic">{mt.symbolic}</p>
      <p className="moon-meaning__keywords">{text(day.phase, 'keywords')}</p>
      <p>{text(day.phase, 'meaning')}</p>
      <p className="moon-meaning__question">{text(day.phase, 'question')}</p>
    </section>
  );
}

function Calendar({
  todayKey,
  selected,
  onSelect,
  f,
  mt,
  name,
  south,
}: {
  todayKey: string;
  selected: string;
  onSelect: (key: string) => void;
  f: Formats;
  mt: MoonMessages;
  name: (id: MoonPhaseId) => string;
  south: boolean;
}) {
  const [ty, tm] = todayKey.split('-').map(Number);
  const [ym, setYm] = useState({ y: ty!, m: tm! });
  const days = useMemo(() => moonMonth(ym.y, ym.m), [ym]);
  const lead = (new Date(ym.y, ym.m - 1, 1).getDay() + 6) % 7;
  const shift = (delta: number) => setYm(({ y, m }) => (m + delta < 1 ? { y: y - 1, m: 12 } : m + delta > 12 ? { y: y + 1, m: 1 } : { y, m: m + delta }));
  const title = f.month.format(new Date(ym.y, ym.m - 1, 1));
  const main = days.filter((d) => d.event);
  return (
    <section className="panel moon-cal" aria-labelledby="moon-cal">
      <h2 id="moon-cal" className="panel__label">
        {mt.calendar}
      </h2>
      <div className="moon-cal__bar">
        <button type="button" className="moon-cal__nav" aria-label={mt.prevMonth} onClick={() => shift(-1)}>
          ‹
        </button>
        <p className="display h3 moon-cal__title" aria-live="polite">
          {title}
        </p>
        <button type="button" className="moon-cal__nav" aria-label={mt.nextMonth} onClick={() => shift(1)}>
          ›
        </button>
      </div>
      {/* each day says its date, phase and light in words; the weekday row is only for the eye */}
      <div className="moon-cal__grid" role="group" aria-label={fmt(mt.calendarOf, { month: title })}>
        {mt.weekdays.map((w) => (
          <span key={w} className="moon-cal__wd" aria-hidden="true">
            {w}
          </span>
        ))}
        {Array.from({ length: lead }, (_, i) => (
          <span key={`e${i}`} aria-hidden="true" />
        ))}
        {days.map((d) => {
          const cls = ['moon-cal__day', d.key === todayKey ? 'is-today' : '', d.key === selected ? 'is-selected' : '', d.event ? 'is-main' : ''].filter(Boolean).join(' ');
          const label = fmt(mt.dayLabel, { date: f.full.format(noonOf(d.key)), phase: name(d.phase), pct: pct(d.fraction) });
          return (
            <button
              key={d.key}
              type="button"
              className={cls}
              aria-pressed={d.key === selected}
              aria-current={d.key === todayKey ? 'date' : undefined}
              aria-label={label}
              onClick={() => onSelect(d.key)}
            >
              <span className="moon-cal__num">{d.day}</span>
              <MoonDisc fraction={d.fraction} waxing={d.waxing} size={18} south={south} />
            </button>
          );
        })}
      </div>
      <p className="small moon-cal__legend">
        <span className="sr-only">{fmt(mt.legendLabel, { month: title })}: </span>
        {/* an entry never breaks inside, only between entries */}
        {main.map((d) => fmt(mt.legendItem, { phase: name(d.phase), date: f.dayMonth.format(noonOf(d.key)) }).replace(/ /g, NBSP)).join(' · ')}
      </p>
    </section>
  );
}

/** The moon drawn into the opening of the painted gate (A34: "Kein Mond im Bild"). */
export function GateMoon() {
  const now = useMemo(() => moonPhase(new Date()), []);
  const south = useMemo(() => southernSky(), []);
  return (
    <div className="world-gate-moon">
      <MoonDisc fraction={now.fractionNow} waxing={now.waxingNow} size={200} detailed south={south} />
    </div>
  );
}
