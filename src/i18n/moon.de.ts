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
  intention: 'Neumond-Intention',
  intentionToday: 'Heute ist Neumond, ein neuer Zyklus beginnt. Wenn du magst, halte eine Intention fest; zum Vollmond am {full} schaust du auf sie zurück.',
  intentionOpen: 'Seit dem Neumond am {date} läuft ein neuer Zyklus. Wenn du magst, halte eine Intention fest; zum Vollmond am {full} schaust du auf sie zurück.',
  intentionStart: 'Intention festhalten',
  intentionField: 'Deine Intention',
  intentionYours: 'Deine Intention für diesen Zyklus',
  intentionThen: 'Zum Vollmond am {date} kannst du auf sie zurückschauen.',
  reflection: 'Vollmond-Reflexion',
  reflectionToday: 'Heute ist Vollmond. Wenn du magst, schau auf diesen Zyklus zurück.',
  reflectionOpen: 'Am {date} war Vollmond. Wenn du magst, schau auf diesen Zyklus zurück.',
  reflectionStart: 'Zurückschauen',
  reflectionField: 'Deine Reflexion',
  reflectionYours: 'Deine Reflexion zu diesem Zyklus',
  intentionWas: 'Deine Intention vom Neumond',
  nextCycle: 'Am {date} beginnt mit dem Neumond ein neuer Zyklus.',
  step: 'Schritt {n} von 3',
  next: 'Weiter',
  back: 'Zurück',
  cancel: 'Abbrechen',
  save: 'Festhalten',
  saved: 'Im Tagebuch gespeichert',
  toJournal: 'Im Tagebuch ansehen',
};

export type MoonMessages = Widen<typeof moonDe>;
