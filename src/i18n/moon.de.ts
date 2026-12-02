/**
 * Interface texts of the moon page (0.9.0 Bulk 3). The phase texts themselves live in the content
 * module `moon`; only the moon chunk imports these, so they stay out of the start bundle.
 * Placeholders: {date}, {time}, {pct}, {phase}, {direction}, {month}.
 */
import type { Widen } from './de.ts';

export const moonDe = {
  loading: 'Texte werden geladen …',
  loadFailed: 'Die Texte konnten gerade nicht geladen werden. Es wurde nichts verändert.',
  eyebrow: 'Entdecken',
  title: 'Mond',
  today: 'Heute, {date}',
  astronomy: 'Astronomie',
  symbolic: 'Symbolische Deutung',
  lit: '{pct}\u00a0% beleuchtet, {direction}',
  litEvent: '{phase} um {time}\u00a0Uhr · {pct}\u00a0% beleuchtet',
  waxing: 'zunehmend',
  waning: 'abnehmend',
  nextNew: 'Neumond · {date}, {time}',
  nextFull: 'Vollmond · {date}, {time}',
  calendar: 'Mondkalender',
  calendarOf: 'Mondkalender {month}',
  prevMonth: 'Voriger Monat',
  nextMonth: 'Nächster Monat',
  weekdays: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],
  dayLabel: '{date}: {phase}, {pct}\u00a0% beleuchtet',
  dayOn: 'Am {date}',
  dayEvent: '{time}\u00a0Uhr · {pct}\u00a0% beleuchtet',
  dayLit: '{pct}\u00a0% beleuchtet',
  legendItem: '{phase} {date}',
  legendLabel: 'Hauptphasen im {month}',
};

export type MoonMessages = Widen<typeof moonDe>;
