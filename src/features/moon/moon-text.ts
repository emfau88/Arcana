import type { MoonPhaseId } from '../../domain/moon.ts';

/**
 * Proposal texts (muster/mond), German only. The real module `moon` in DE and EN with the
 * content gate comes in Bulk 2; these drafts show length and tone on the screen.
 */
export const PHASE_TEXT: Record<MoonPhaseId, { name: string; keywords: string; meaning: string; question: string; line: string }> = {
  new: {
    name: 'Neumond',
    keywords: 'Anfang · Stille · Samen',
    meaning: 'Traditionell steht der Neumond für den Anfang eines Zyklus. Der Himmel ist dunkel, nichts muss schon sichtbar sein; viele nutzen diese Nacht, um eine Absicht zu formulieren.',
    question: 'Was möchtest du in diesem Zyklus wachsen lassen?',
    line: 'Ein dunkler Himmel, ein neuer Anfang.',
  },
  'waxing-crescent': {
    name: 'Zunehmende Sichel',
    keywords: 'Mut · erste Schritte · Hoffnung',
    meaning: 'Die erste schmale Sichel gilt als Zeichen des Aufbruchs. Was als Absicht begann, bekommt eine erste Form.',
    question: 'Welcher kleine Schritt passt zu deiner Absicht?',
    line: 'Zeit für den ersten kleinen Schritt.',
  },
  'first-quarter': {
    name: 'Erstes Viertel',
    keywords: 'Entscheidung · Kraft · Handeln',
    meaning: 'Halb hell, halb dunkel: Das erste Viertel steht traditionell für den Moment, in dem man sich entscheidet und dranbleibt.',
    question: 'Wo brauchst du gerade eine klare Entscheidung?',
    line: 'Halb im Licht: Zeit, sich zu entscheiden.',
  },
  'waxing-gibbous': {
    name: 'Zunehmender Mond',
    keywords: 'Wachstum · Pflege · Geduld',
    meaning: 'Der Mond nimmt weiter zu, und mit ihm, so die Überlieferung, das, was du pflegst. Eine Zeit zum Nachjustieren statt zum Neuanfangen.',
    question: 'Was braucht noch etwas Pflege, bevor es reif ist?',
    line: 'Pflegen, was schon wächst.',
  },
  full: {
    name: 'Vollmond',
    keywords: 'Fülle · Klarheit · Ernte',
    meaning: 'Der volle Mond steht für Höhepunkt und Sichtbarkeit: Was gewachsen ist, liegt im Licht. Eine Nacht zum Innehalten und Danken.',
    question: 'Was ist in diesem Zyklus sichtbar geworden?',
    line: 'Alles im Licht: Zeit zum Innehalten.',
  },
  'waning-gibbous': {
    name: 'Abnehmender Mond',
    keywords: 'Dank · Teilen · Weitergeben',
    meaning: 'Nach dem Höhepunkt beginnt das Abnehmen. Traditionell eine Zeit, Erfahrungen zu ordnen und weiterzugeben.',
    question: 'Was hast du gelernt, das du weitergeben möchtest?',
    line: 'Ordnen und weitergeben, was du gelernt hast.',
  },
  'last-quarter': {
    name: 'Letztes Viertel',
    keywords: 'Loslassen · Aufräumen · Prüfen',
    meaning: 'Wieder halb hell, halb dunkel, diesmal im Rückgang. Das letzte Viertel gilt als Zeit, Altes zu prüfen und loszulassen.',
    question: 'Was darfst du hinter dir lassen?',
    line: 'Prüfen, was bleiben darf.',
  },
  'waning-crescent': {
    name: 'Abnehmende Sichel',
    keywords: 'Ruhe · Rückzug · Vorbereitung',
    meaning: 'Die letzte schmale Sichel steht für Rückzug und Ruhe vor dem nächsten Anfang. Weniger tun, mehr lauschen.',
    question: 'Wobei möchtest du dir Ruhe gönnen?',
    line: 'Ruhe vor dem nächsten Anfang.',
  },
};

/** One ritual per phase family for the proposal; Bulk 2 writes all twelve. */
export const RITUAL_SAMPLE: Record<'grow' | 'release' | 'rest', { title: string; body: string; needs: string }> = {
  grow: {
    title: 'Ein Satz für den neuen Zyklus',
    body: 'Schreib einen einzigen Satz auf, der mit „Ich lasse wachsen …“ beginnt. Leg den Zettel an einen Ort, an dem du ihn bis zum Vollmond wiedersiehst.',
    needs: 'Papier und Stift',
  },
  release: {
    title: 'Zettel des Loslassens',
    body: 'Schreib auf, was du hinter dir lassen willst. Falte den Zettel zweimal, atme dabei aus und reiß ihn in kleine Stücke.',
    needs: 'Papier und Stift',
  },
  rest: {
    title: 'Stilles Wasser',
    body: 'Stell ein Glas Wasser ans Fenster. Schau drei Atemzüge lang hinein und denk an etwas, das ruhen darf. Gieß das Wasser danach in eine Pflanze.',
    needs: 'ein Glas Wasser, ein Fenster',
  },
};

export const UI = {
  eyebrow: 'Entdecken',
  title: 'Mond',
  today: 'Heute',
  astronomy: 'Astronomie',
  symbolic: 'Symbolische Deutung',
  lit: 'beleuchtet',
  waxing: 'zunehmend',
  waning: 'abnehmend',
  newMoon: 'Neumond',
  fullMoon: 'Vollmond',
  calendar: 'Mondkalender',
  prevMonth: 'Voriger Monat',
  nextMonth: 'Nächster Monat',
  weekdays: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],
  intention: 'Neumond-Intention',
  intentionBefore: (date: string) => `Am ${date} beginnt ein neuer Zyklus. Ab diesem Tag kannst du eine Intention festhalten; sie wartet bis zum Vollmond in deinem Tagebuch.`,
  intentionNow: 'Heute beginnt ein neuer Zyklus. Halte eine Intention fest; zum Vollmond schaust du darauf zurück.',
  intentionButton: 'Intention festhalten',
  reflection: 'Vollmond-Reflexion',
  reflectionBefore: (date: string) => `Zum Vollmond am ${date} schaust du auf deine Intention zurück.`,
  rituals: 'Ritual für diese Phase',
  needs: 'Du brauchst',
  moreRituals: 'Alle Rituale ansehen',
  note: 'Die Mondphasen rechnet die App auf deinem Gerät aus. Die Deutungen sind symbolisch und sagen nichts voraus.',
  hub: 'Mond',
  hubBody: 'Mondphase, Mondkalender und Rituale für den Zyklus',
  hubIntro: 'Zahlen, Engelszahlen, Symbole und der Mond zum Nachschlagen. Alles hier ist jederzeit offen.',
  energyLabel: 'Mond',
  toCalendar: 'Zum Mondkalender',
  phaseOn: 'Phase am',
};
