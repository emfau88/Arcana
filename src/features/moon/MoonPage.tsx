import { useMemo, useState } from 'react';
import { muster, musterNow } from '../../app/muster.ts';
import type { ParsedRoute } from '../../app/router.ts';
import { dayKey, illuminatedFraction, moonDay, moonMonth, nextMain, type MoonPhaseId } from '../../domain/moon.ts';
import { Flank } from '../../ui/Ornaments.tsx';
import { MoonDisc } from './MoonDisc.tsx';
import { PHASE_TEXT, RITUAL_SAMPLE, UI } from './moon-text.ts';
import './moon.css';

const dateShort = new Intl.DateTimeFormat('de-DE', { weekday: 'short', day: 'numeric', month: 'short' });
const dateLong = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long' });
const time = new Intl.DateTimeFormat('de-DE', { hour: '2-digit', minute: '2-digit' });
const monthName = new Intl.DateTimeFormat('de-DE', { month: 'long', year: 'numeric' });

function ritualFor(phase: MoonPhaseId) {
  if (phase === 'waning-crescent') return RITUAL_SAMPLE.rest;
  if (phase === 'full' || phase === 'waning-gibbous' || phase === 'last-quarter') return RITUAL_SAMPLE.release;
  return RITUAL_SAMPLE.grow;
}

/** The moon page `#/discover/moon` as a proposal: variant A "Mondtor", variant B "Almanach". */
export function MoonPage({ parsed: _parsed }: { parsed: ParsedRoute }) {
  const variant = muster('moon') === 'b' ? 'b' : 'a';
  const now = useMemo(() => musterNow(), []);
  const todayKey = dayKey(now);
  const today = moonDay(todayKey);
  const fraction = illuminatedFraction(now);
  const next = nextMain(now);
  const [selected, setSelected] = useState(todayKey);
  const text = PHASE_TEXT[today.phase];

  const astro = (
    <div className="moon-astro">
      <p className="moon-tag">{UI.astronomy}</p>
      <p className="moon-astro__lit">
        {today.event
          ? `${text.name} um ${time.format(today.event.at)} Uhr · ${Math.round(fraction * 100)} % ${UI.lit}`
          : `${Math.round(fraction * 100)} % ${UI.lit}, ${today.waxing ? UI.waxing : UI.waning}`}
      </p>
      <ul className="moon-astro__next">
        <li>
          <MoonDisc fraction={0} waxing size={14} /> {UI.newMoon} · {dateShort.format(next.newMoon.at)}, {time.format(next.newMoon.at)}
        </li>
        <li>
          <MoonDisc fraction={1} waxing size={14} /> {UI.fullMoon} · {dateShort.format(next.fullMoon.at)}, {time.format(next.fullMoon.at)}
        </li>
      </ul>
    </div>
  );

  const meaning = (
    <section className="panel moon-meaning" aria-labelledby="moon-meaning">
      <h2 id="moon-meaning" className="panel__label">
        {UI.symbolic}
      </h2>
      <p className="moon-meaning__keywords">{text.keywords}</p>
      <p>{text.meaning}</p>
      <p className="moon-meaning__question">{text.question}</p>
    </section>
  );

  const ritual = ritualFor(today.phase);
  const intentionDate = dateLong.format(next.newMoon.at);
  const rest = (
    <>
      <section className="panel panel--brass moon-intention" aria-labelledby="moon-intention">
        <h2 id="moon-intention" className="panel__label">
          <MoonDisc fraction={0} waxing size={18} /> {UI.intention}
        </h2>
        <p>{today.phase === 'new' ? UI.intentionNow : UI.intentionBefore(intentionDate)}</p>
        {today.phase === 'new' ? (
          <button type="button" className="btn btn--primary btn--block">
            {UI.intentionButton}
          </button>
        ) : (
          <p className="small moon-intention__then">{UI.reflectionBefore(dateLong.format(nextMain(next.newMoon.at).fullMoon.at))}</p>
        )}
      </section>
      <section className="panel moon-ritual" aria-labelledby="moon-ritual">
        <h2 id="moon-ritual" className="panel__label">
          {UI.rituals}
        </h2>
        <h3 className="display h3 moon-ritual__title">{ritual.title}</h3>
        <p>{ritual.body}</p>
        <p className="small moon-ritual__needs">
          {UI.needs}: {ritual.needs}
        </p>
        <button type="button" className="text-link">
          {UI.moreRituals} <span aria-hidden="true">›</span>
        </button>
      </section>
      <p className="small moon-note">{UI.note}</p>
    </>
  );

  if (variant === 'b') {
    return (
      <div className="screen moon moon--b">
        <header className="screen-head moon-head">
          <Flank className="screen-head__flank">{UI.eyebrow}</Flank>
          <h1 className="sr-only">{UI.title}</h1>
        </header>
        <section className="panel moon-now moon-now--compact" aria-labelledby="moon-now">
          <MoonDisc fraction={fraction} waxing={today.waxing} size={76} detailed />
          <div>
            <p className="eyebrow">
              {UI.today}, {dateLong.format(now)}
            </p>
            <h2 id="moon-now" className="display h3 moon-now__phase">
              {text.name}
            </h2>
            {astro}
          </div>
        </section>
        <Calendar todayKey={todayKey} selected={selected} onSelect={setSelected} large />
        <DayDetail keyOf={selected} todayKey={todayKey} />
        {rest}
      </div>
    );
  }

  return (
    <div className="screen moon moon--a">
      <header className="screen-head moon-head">
        <Flank className="screen-head__flank">{UI.eyebrow}</Flank>
        <h1 className="sr-only">{UI.title}</h1>
      </header>
      <div className="moon-stage" aria-hidden="true" />
      <section className="moon-now" aria-labelledby="moon-now">
        <p className="eyebrow">
          {UI.today}, {dateLong.format(now)}
        </p>
        <h2 id="moon-now" className="display h1 moon-now__phase">
          {text.name}
        </h2>
        <p className="moon-now__line">{text.line}</p>
        {astro}
      </section>
      {meaning}
      <Calendar todayKey={todayKey} selected={selected} onSelect={setSelected} />
      {selected !== todayKey ? <DayDetail keyOf={selected} todayKey={todayKey} /> : null}
      {rest}
    </div>
  );
}

function DayDetail({ keyOf, todayKey }: { keyOf: string; todayKey: string }) {
  const day = moonDay(keyOf);
  const [y, m, d] = keyOf.split('-').map(Number);
  const at = new Date(y!, m! - 1, d!, 12);
  const t = PHASE_TEXT[day.phase];
  return (
    <section className="panel moon-day" aria-live="polite" aria-labelledby="moon-day">
      <h2 id="moon-day" className="panel__label">
        {keyOf === todayKey ? UI.today : `${UI.phaseOn} ${dateShort.format(at)}`}
      </h2>
      <div className="moon-day__head">
        <MoonDisc fraction={illuminatedFraction(at)} waxing={day.waxing} size={40} />
        <div>
          <p className="display h3 moon-day__name">{t.name}</p>
          <p className="small moon-day__astro">
            {day.event ? `${time.format(day.event.at)} Uhr · ` : ''}
            {Math.round(illuminatedFraction(at) * 100)} % {UI.lit}
          </p>
        </div>
      </div>
      <p className="moon-tag moon-tag--symbolic">{UI.symbolic}</p>
      <p className="moon-meaning__keywords">{t.keywords}</p>
      <p>{t.meaning}</p>
      <p className="moon-meaning__question">{t.question}</p>
    </section>
  );
}

function Calendar({ todayKey, selected, onSelect, large = false }: { todayKey: string; selected: string; onSelect: (key: string) => void; large?: boolean }) {
  const [ty, tm] = todayKey.split('-').map(Number);
  const [ym, setYm] = useState({ y: ty!, m: tm! });
  const days = useMemo(() => moonMonth(ym.y, ym.m), [ym]);
  const lead = (new Date(ym.y, ym.m - 1, 1).getDay() + 6) % 7;
  const shift = (delta: number) => setYm(({ y, m }) => (m + delta < 1 ? { y: y - 1, m: 12 } : m + delta > 12 ? { y: y + 1, m: 1 } : { y, m: m + delta }));
  const title = monthName.format(new Date(ym.y, ym.m - 1, 1));
  return (
    <section className={`panel moon-cal ${large ? 'moon-cal--large' : ''}`} aria-labelledby="moon-cal">
      <h2 id="moon-cal" className="panel__label">
        {UI.calendar}
      </h2>
      <div className="moon-cal__bar">
        <button type="button" className="moon-cal__nav" aria-label={UI.prevMonth} onClick={() => shift(-1)}>
          ‹
        </button>
        <p className="display h3 moon-cal__title" aria-live="polite">
          {title}
        </p>
        <button type="button" className="moon-cal__nav" aria-label={UI.nextMonth} onClick={() => shift(1)}>
          ›
        </button>
      </div>
      <div className="moon-cal__grid" role="grid" aria-label={`${UI.calendar} ${title}`}>
        {UI.weekdays.map((w) => (
          <span key={w} className="moon-cal__wd" role="columnheader">
            {w}
          </span>
        ))}
        {Array.from({ length: lead }, (_, i) => (
          <span key={`e${i}`} />
        ))}
        {days.map((d) => {
          const cls = ['moon-cal__day', d.key === todayKey ? 'is-today' : '', d.key === selected ? 'is-selected' : '', d.event ? 'is-main' : ''].join(' ');
          return (
            <button key={d.key} type="button" className={cls} aria-pressed={d.key === selected} aria-label={`${d.day}. ${PHASE_TEXT[d.phase].name}, ${Math.round(d.fraction * 100)} Prozent`} onClick={() => onSelect(d.key)}>
              <span className="moon-cal__num">{d.day}</span>
              <MoonDisc fraction={d.fraction} waxing={d.waxing} size={large ? 22 : 18} />
            </button>
          );
        })}
      </div>
      <p className="small moon-cal__legend">
        {days
          .filter((d) => d.event)
          .map((d) => `${PHASE_TEXT[d.phase].name} ${d.day}.`)
          .join(' · ')}
      </p>
    </section>
  );
}

/** The moon drawn into the opening of the painted gate (A34: "Kein Mond im Bild"). */
export function GateMoon() {
  const now = musterNow();
  const day = moonDay(dayKey(now));
  return (
    <div className="world-gate-moon">
      <MoonDisc fraction={illuminatedFraction(now)} waxing={day.waxing} size={200} detailed />
    </div>
  );
}

/** The moon row of the day energy on "Heute" (A5, I7): one row, tappable to the moon page. */
export function MoonRow({ onOpen }: { onOpen: () => void }) {
  const now = musterNow();
  const day = moonDay(dayKey(now));
  const t = PHASE_TEXT[day.phase];
  return (
    <button type="button" className="moon-row" onClick={onOpen}>
      <MoonDisc fraction={illuminatedFraction(now)} waxing={day.waxing} size={44} detailed />
      <span className="moon-row__text">
        <span className="panel__label moon-row__label">
          {UI.energyLabel} · {t.name}
        </span>
        <span className="moon-row__line">{t.line}</span>
        <span className="small moon-row__link">
          {UI.toCalendar} <span aria-hidden="true">›</span>
        </span>
      </span>
    </button>
  );
}

/** "Heute" without a birth date: the day energy panel holds only the moon row. */
export function MoonPanel({ onOpen }: { onOpen: () => void }) {
  return (
    <section className="panel day-energy day-energy--moon" aria-label={UI.energyLabel}>
      <MoonRow onOpen={onOpen} />
    </section>
  );
}
