/**
 * Modul moon, Deutsch (0.9.0 Bulk 2). Acht Phasen mit Name, Schlagworten, Deutung, Frage und
 * kleinem Impuls; zwei Sätze dazu, was Astronomie und was Deutung ist; die Abläufe
 * Neumond-Intention und Vollmond-Reflexion; zwölf Rituale. Jede Deutung nennt die Überlieferung
 * („traditionell“, „gilt als“), nie eine Wirkung des Mondes. Rituale brauchen nur Papier, Stift,
 * Wasser, ein Fenster oder den Atem.
 */
import { moonTable } from './moon-keys.ts';
import type { TextTable } from './registry.ts';

export const texts: TextTable = moonTable({
  phases: {
    new: {
      name: 'Neumond',
      keywords: 'Anfang · Stille · Samen',
      meaning:
        'Traditionell steht der Neumond für den Anfang eines Zyklus. Der Himmel ist dunkel, und nichts muss schon sichtbar sein. In vielen Traditionen ist das die Zeit, still zu werden und eine Absicht zu säen, wie einen Samen in dunkle Erde. Was daraus wächst, braucht noch keine Form.',
      question: 'Was möchtest du in diesem Zyklus wachsen lassen?',
      impulse: 'Ein dunkler Himmel, ein neuer Anfang.',
    },
    'waxing-crescent': {
      name: 'Zunehmende Sichel',
      keywords: 'Mut · erste Schritte · Hoffnung',
      meaning:
        'Die erste schmale Sichel gilt traditionell als Zeichen des Aufbruchs. Was am Neumond eine Absicht war, bekommt eine erste, noch zarte Form. Die Überlieferung sieht hier die Zeit für kleine, ehrliche Schritte statt großer Pläne. Auch ein Anfang, der noch unsicher wirkt, ist schon ein Anfang.',
      question: 'Welcher kleine Schritt passt zu deiner Absicht?',
      impulse: 'Zeit für den ersten kleinen Schritt.',
    },
    'first-quarter': {
      name: 'Erstes Viertel',
      keywords: 'Entscheidung · Kraft · Dranbleiben',
      meaning:
        'Halb hell, halb dunkel: Das erste Viertel steht traditionell für den Moment der Entscheidung. Der erste Schwung ist vorbei, und es zeigt sich, was Mühe kostet. In der Überlieferung ist das eine Zeit, Hindernisse ernst zu nehmen und trotzdem dranzubleiben. Eine klare Entscheidung kann jetzt mehr tragen als viele neue Ideen.',
      question: 'Wo brauchst du gerade eine klare Entscheidung?',
      impulse: 'Halb im Licht: Zeit, dich zu entscheiden.',
    },
    'waxing-gibbous': {
      name: 'Zunehmender Mond',
      keywords: 'Wachstum · Pflege · Geduld',
      meaning:
        'Der Mond ist schon fast voll, und traditionell steht diese Phase für Pflege und Geduld. Was du begonnen hast, braucht jetzt weniger Neues als Aufmerksamkeit. Viele Traditionen sehen hier die Zeit zum Nachjustieren: ein wenig mehr hiervon, ein wenig weniger davon. Reifen lässt sich nicht erzwingen.',
      question: 'Was braucht noch etwas Pflege, bevor es reif ist?',
      impulse: 'Pflegen, was schon wächst.',
    },
    full: {
      name: 'Vollmond',
      keywords: 'Fülle · Klarheit · Ernte',
      meaning:
        'Der volle Mond gilt traditionell als Höhepunkt des Zyklus. Was gewachsen ist, liegt sichtbar im Licht, das Gelungene wie das Unfertige. In vielen Traditionen ist der Vollmond eine Nacht zum Innehalten, Danken und ehrlichen Hinschauen. Er lädt auch dazu ein, zu bemerken, was zu viel geworden ist.',
      question: 'Was ist in diesem Zyklus sichtbar geworden?',
      impulse: 'Alles im Licht: Zeit zum Innehalten.',
    },
    'waning-gibbous': {
      name: 'Abnehmender Mond',
      keywords: 'Dank · Teilen · Weitergeben',
      meaning:
        'Nach dem Höhepunkt beginnt das Licht abzunehmen. Traditionell steht diese Phase für Dankbarkeit und für das Weitergeben dessen, was man gelernt hat. Die Überlieferung sieht hier eine Zeit zum Ordnen: Erfahrungen bekommen Worte, und Fülle darf geteilt werden. Nicht alles muss festgehalten werden, um wertvoll zu bleiben.',
      question: 'Was hast du gelernt, das du weitergeben möchtest?',
      impulse: 'Ordnen und teilen, was du gelernt hast.',
    },
    'last-quarter': {
      name: 'Letztes Viertel',
      keywords: 'Loslassen · Aufräumen · Prüfen',
      meaning:
        'Wieder halb hell, halb dunkel, diesmal im Rückgang. Das letzte Viertel gilt traditionell als Zeit, Altes zu prüfen und loszulassen. Gewohnheiten, Pläne oder Dinge, die nicht mehr passen, dürfen gehen. In der Überlieferung schafft dieses Aufräumen Platz für den nächsten Anfang.',
      question: 'Was darfst du hinter dir lassen?',
      impulse: 'Prüfen, was bleiben darf.',
    },
    'waning-crescent': {
      name: 'Abnehmende Sichel',
      keywords: 'Ruhe · Rückzug · Vorbereitung',
      meaning:
        'Die letzte schmale Sichel steht traditionell für Rückzug und Ruhe vor dem nächsten Anfang. Der Zyklus klingt aus, und es muss nichts mehr begonnen werden. Viele Traditionen sehen hier die Zeit, weniger zu tun und mehr zu lauschen. Erholung ist in diesem Bild kein Stillstand, sondern Vorbereitung.',
      question: 'Wobei möchtest du dir Ruhe gönnen?',
      impulse: 'Ruhe vor dem nächsten Anfang.',
    },
  },
  about: {
    'about.astronomy':
      'Die Astronomie beschreibt, was am Himmel geschieht: wie viel vom Mond beleuchtet ist und wann die Hauptphasen eintreten. ARCANA rechnet das auf deinem Gerät aus, ohne Internet.',
    'about.symbolic':
      'Die Deutung erzählt, wofür die Mondphasen in alten Überlieferungen stehen. Sie ist ein Bild zum Nachdenken, keine Vorhersage und keine Wirkung des Mondes.',
  },
  flows: {
    'flow.intention.1':
      'Setz dich bequem hin und atme dreimal langsam aus, länger als du einatmest. Der Neumond ist ein Anfang, und für einen Anfang braucht es nichts Fertiges.',
    'flow.intention.2': 'Denk an die nächsten vier Wochen. Was möchtest du pflegen, beginnen oder stärken? Wähle eine Sache, nicht drei.',
    'flow.intention.3': 'Schreib deine Intention in einem Satz auf. Er darf mit „Ich lasse wachsen …“ beginnen und so klein sein, wie er sich ehrlich anfühlt.',
    'flow.intention.close': 'Deine Intention steht jetzt in deinem Tagebuch. Zum Vollmond am {date} kannst du auf sie zurückschauen.',
    'flow.reflection.1': 'Lies deine Intention vom Neumond in Ruhe. Du musst nichts bewerten, nur wahrnehmen, wie sie heute auf dich wirkt.',
    'flow.reflection.1.none': 'Für diesen Zyklus hast du keine Intention festgehalten, und das ist in Ordnung. Du kannst einfach auf die letzten zwei Wochen schauen.',
    'flow.reflection.2': 'Was ist seit dem Neumond sichtbar geworden? Denk an Kleines wie an Großes, an Gelungenes wie an Unfertiges.',
    'flow.reflection.3': 'Schreib auf, was du aus diesem Zyklus mitnimmst und was gehen darf. Ein oder zwei Sätze genügen.',
    'flow.reflection.close': 'Deine Reflexion steht jetzt in deinem Tagebuch. Mit dem nächsten Neumond beginnt ein neuer Zyklus, ganz ohne Eile.',
  },
  rituals: {
    'still-water': {
      title: 'Stilles Wasser',
      body: 'Stell ein Glas Wasser ans Fenster und setz dich davor. Schau drei Atemzüge lang hinein und denk an etwas, das ruhen darf. Trink das Wasser danach langsam oder gieß es in eine Pflanze.',
      needs: 'ein Glas Wasser, ein Fenster',
    },
    'dark-window': {
      title: 'Das dunkle Fenster',
      body: 'Mach am Abend das Licht aus und stell dich ans Fenster. Lass deinen Blick am Himmel ruhen, ohne etwas zu suchen. Zähl zehn ruhige Atemzüge und sag dir danach still: Für heute ist es genug.',
      needs: 'ein Fenster, dein Atem',
    },
    'evening-list': {
      title: 'Genug für heute',
      body: 'Schreib am Abend drei Dinge auf, die heute genug waren, auch wenn sie klein sind. Lies die Liste einmal laut. Leg den Zettel weg und nimm dir für den Rest des Abends nichts Neues mehr vor.',
      needs: 'Papier und Stift',
    },
    'long-exhale': {
      title: 'Der lange Atem',
      body: 'Leg eine Hand auf dein Brustbein. Atme vier Zählzeiten lang ein und sechs lang aus, sieben Runden. Spür nach jeder Runde, wie deine Schultern ein wenig sinken dürfen.',
      needs: 'dein Atem',
    },
    'seed-sentence': {
      title: 'Ein Satz zum Wachsen',
      body: 'Schreib einen einzigen Satz auf, der mit „Ich lasse wachsen …“ beginnt. Leg den Zettel an einen Ort, an dem du ihn jeden Tag siehst. Lies ihn bis zum Vollmond einmal am Tag, ohne etwas daran zu ändern.',
      needs: 'Papier und Stift',
    },
    'first-step': {
      title: 'Der kleinste Schritt',
      body: 'Schreib den kleinsten Schritt auf, der zu deiner Absicht passt, so klein, dass er in zehn Minuten getan ist. Tu ihn heute oder morgen. Mal danach einen Haken auf den Zettel und heb ihn auf.',
      needs: 'Papier und Stift',
    },
    'morning-window': {
      title: 'Das Morgenfenster',
      body: 'Öffne am Morgen ein Fenster und atme dreimal die frische Luft ein. Denk dabei an das, was in diesem Zyklus wachsen darf. Gib dir einen Satz für den Tag mit, bevor du das Fenster wieder schließt.',
      needs: 'ein Fenster, dein Atem',
    },
    'letter-to-full': {
      title: 'Brief an den Vollmond',
      body: 'Schreib dir einen kurzen Brief, den du erst am Vollmond liest. Erzähl darin, was du dir für diesen Zyklus wünschst und wie es dir gerade geht. Falte ihn und schreib das Datum des Vollmonds darauf.',
      needs: 'Papier und Stift',
    },
    'release-note': {
      title: 'Zettel des Loslassens',
      body: 'Schreib auf, was du hinter dir lassen willst: eine Sorge, eine Gewohnheit, einen alten Plan. Falte den Zettel zweimal und atme bei jedem Falten aus. Reiß ihn dann in kleine Stücke und wirf sie weg.',
      needs: 'Papier und Stift',
    },
    'thank-list': {
      title: 'Ernte des Zyklus',
      body: 'Schreib drei Dinge auf, die in diesem Zyklus gewachsen sind, auch kleine. Danke für jedes, still oder laut. Leg den Zettel zu deiner Intention vom Neumond, wenn du eine hast.',
      needs: 'Papier und Stift',
    },
    'washing-hands': {
      title: 'Wasser über den Händen',
      body: 'Halte deine Hände eine Weile unter kühles, fließendes Wasser. Benenne dabei in Gedanken, was gehen darf. Trockne die Hände langsam ab und atme einmal tief aus.',
      needs: 'fließendes Wasser',
    },
    'crossed-line': {
      title: 'Eine Zeile streichen',
      body: 'Nimm eine Liste, die dich begleitet: Aufgaben, Pläne oder Vorsätze. Lies sie in Ruhe und streich eine Zeile, die nicht mehr zu dir gehört. Schreib daneben, was dadurch frei wird.',
      needs: 'Papier und Stift',
    },
  },
});
