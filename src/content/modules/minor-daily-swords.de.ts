/**
 * Modul minor-daily-swords, Deutsch (KA6): die Schwerter, Stufe 2. Je Karte sechs Themenbotschaften,
 * eine Reflexionsfrage und ein kleines Ritual für den Tag. Schwere Karten bleiben freundlich und
 * ohne Drohung. Rituale nennen nur, was alle haben: Atem, Papier, Wasser, ein Fenster.
 */
import { minorDailyTable } from './minor-tables.ts';
import type { TextTable } from './registry.ts';

export const texts: TextTable = minorDailyTable('swords', {
  '01': {
    themes: {
      love: 'Klarheit kann Nähe schaffen. Sag heute freundlich, was du wirklich denkst. Ein ehrliches Wort klärt mehr als viele vorsichtige.',
      career: 'Ein klarer Gedanke bringt dich weiter als zehn halbe. Nimm dir heute Zeit, ein Problem auf den Punkt zu bringen. Die Lösung beginnt mit der richtigen Frage.',
      change: 'Eine Erkenntnis kann alles in neues Licht rücken. Lass zu, was du heute klarer siehst. Wahrheit ist manchmal unbequem und doch befreiend.',
      balance: 'Ein klarer Kopf braucht Ruhe. Räum heute gedanklich auf, indem du aufschreibst, was dich beschäftigt.',
      creativity: 'Schärfe deine Idee, bis sie einfach wird. Streich heute alles, was nicht wesentlich ist. Klarheit ist auch eine Form von Schönheit.',
      self: 'Du darfst dir selbst die Wahrheit sagen, freundlich und klar. Was weißt du eigentlich schon längst? Heute ist ein guter Tag, es anzuerkennen.',
    },
    reflection: 'Welche Wahrheit kenne ich schon, die ich mir heute eingestehen darf?',
    ritual: 'Schreib einen einzigen klaren Satz über das auf, was dich gerade am meisten beschäftigt. Lies ihn laut.',
  },
  '02': {
    themes: {
      love: 'Vielleicht weichst du einer Entscheidung aus, um niemanden zu verletzen. Hör heute auf dein Gefühl, nicht nur auf deinen Kopf.',
      career: 'Zwei Optionen halten sich die Waage. Sammle heute die fehlenden Informationen, und setz dir dann eine Frist.',
      change: 'Stillstand kann Schutz sein, aber auch Starre. Nimm das Tuch von den Augen und schau dir beide Wege offen an.',
      balance: 'Wer ständig abwägt, kommt nicht zur Ruhe. Gönn dir heute eine Pause vom Entscheiden, und dann einen klaren Entschluss.',
      creativity: 'Wenn du zwischen zwei Ideen schwankst, probier beide im Kleinen aus. Das Tun entscheidet oft leichter als das Denken.',
      self: 'Nicht zu entscheiden ist auch eine Entscheidung. Frag dich heute, wovor du dich schützt. Die Antwort ist ein erster Schritt.',
    },
    reflection: 'Was spüre ich, wenn ich für einen Moment aufhöre abzuwägen?',
    ritual: 'Schließ für eine Minute die Augen, atme ruhig und frag dich dann, welche Seite sich leichter anfühlt.',
  },
  '03': {
    themes: {
      love: 'Herzschmerz braucht Raum und Zeit. Sei heute behutsam mit dir und sprich mit jemandem, dem du vertraust.',
      career: 'Eine harte Rückmeldung kann wehtun. Nimm dir Zeit, den Kern darin zu finden, und lass den Rest los.',
      change: 'Manche Veränderung tut weh, bevor sie Erleichterung bringt. Erlaub dir den Schmerz, ohne dich von ihm bestimmen zu lassen.',
      balance: 'Kummer zehrt. Gönn dir heute etwas Tröstliches: eine warme Tasse, Ruhe, ein vertrautes Lied.',
      creativity: 'Was wehtut, darf eine Form finden. Schreib es auf oder male es, nur für dich.',
      self: 'Dein Herz ist verletzlich, und das macht es lebendig. Behandle dich heute so, wie du jemanden trösten würdest, den du gern hast.',
    },
    reflection: 'Was braucht mein Herz heute, um sich ein wenig getröstet zu fühlen?',
    ritual: 'Halte eine warme Tasse in beiden Händen, trink langsam und erlaube dir, einfach traurig zu sein, wenn du es bist.',
  },
  '04': {
    themes: {
      love: 'Auch Beziehungen brauchen Ruhepausen. Ein stiller gemeinsamer Abend kann mehr verbinden als viele Worte.',
      career: 'Erholung ist Teil guter Arbeit. Plane heute eine echte Pause ein, in der du nichts erledigst.',
      change: 'Nach einer bewegten Zeit darf Stille einkehren. Sammle Kraft, bevor du den nächsten Schritt gehst.',
      balance: 'Ruhe ist keine verlorene Zeit. Leg dich heute für ein paar Minuten hin und lass die Gedanken ziehen.',
      creativity: 'Ideen reifen in der Stille. Lass ein Projekt heute bewusst ruhen und schau morgen frisch darauf.',
      self: 'Du darfst dich ausruhen, ohne es dir zu verdienen. Gönn dir heute Stille, ganz ohne Rechtfertigung.',
    },
    reflection: 'Wovon brauche ich heute am dringendsten eine Pause?',
    ritual: 'Leg dich fünf Minuten flach auf den Rücken, die Hände auf dem Bauch, und zähl deine Atemzüge bis zwanzig.',
  },
  '05': {
    themes: {
      love: 'Recht behalten ist nicht dasselbe wie verbunden bleiben. Frag dich heute, was dir wichtiger ist.',
      career: 'Ein Konflikt hat Spuren hinterlassen. Prüf, ob ein klärendes Gespräch mehr bringt als ein weiterer Sieg.',
      change: 'Nicht jeder Kampf muss zu Ende gefochten werden. Lass heute eine alte Auseinandersetzung bewusst ruhen.',
      balance: 'Streit kostet Kraft, auch wenn man gewinnt. Gönn dir heute Frieden, wo er möglich ist.',
      creativity: 'Kritik kann verletzen. Nimm heraus, was dir hilft, und lass den Rest am Strand liegen.',
      self: 'Du musst nicht jeden Kampf gewinnen. Stärke zeigt sich auch darin, aufzuhören.',
    },
    reflection: 'Welchen Kampf darf ich heute loslassen?',
    ritual: 'Schreib auf, worüber du dich gerade ärgerst, zerknüll das Blatt und wirf es in den Papierkorb.',
  },
  '06': {
    themes: {
      love: 'Manchmal braucht eine Beziehung ruhigeres Wasser. Gönnt euch heute etwas Entspannendes, ohne schwierige Themen.',
      career: 'Ein Übergang ist im Gange. Konzentrier dich heute auf den nächsten ruhigen Schritt, nicht auf alles auf einmal.',
      change: 'Du bist unterwegs zu einem stilleren Ufer. Lass bewusst etwas zurück, das du nicht mehr mitnehmen willst.',
      balance: 'Nach unruhigen Zeiten darfst du dich treiben lassen. Such dir heute einen ruhigen Ort und verweile dort.',
      creativity: 'Ein Ortswechsel kann neue Gedanken bringen. Arbeite heute an einem anderen Platz als sonst.',
      self: 'Du darfst weiterziehen, wenn ein Ort dir nicht mehr guttut. Frag dich, wo du heute aufatmen kannst.',
    },
    reflection: 'Was darf ich heute zurücklassen, um leichter weiterzukommen?',
    ritual: 'Lass Wasser über deine Hände laufen und stell dir vor, wie eine Sorge mit ihm davonfließt.',
  },
  '07': {
    themes: {
      love: 'Ehrlichkeit ist die Grundlage von Vertrauen. Prüf heute, ob du etwas verschweigst, das gesagt werden möchte.',
      career: 'Kluge Strategie ist gut, Heimlichkeit kostet Vertrauen. Such heute einen Weg, der offen und trotzdem klug ist.',
      change: 'Nicht alles muss allein gelöst werden. Bitte um Hilfe, statt dich heimlich durchzumogeln.',
      balance: 'Geheimnisse wiegen schwer. Erleichtere dich heute, indem du etwas Kleines ehrlich aussprichst.',
      creativity: 'Lass dich inspirieren, aber gib dem Ganzen deine eigene Handschrift. Echtheit macht ein Werk stark.',
      self: 'Bist du ehrlich mit dir selbst? Frag dich heute, wo du dir etwas vormachst.',
    },
    reflection: 'Wo könnte ich heute offener sein, statt heimlich zu handeln?',
    ritual: 'Schreib einen Satz auf, den du dir bisher nicht eingestanden hast, und lies ihn dir still vor.',
  },
  '08': {
    themes: {
      love: 'Vielleicht fühlst du dich in einer Situation gefangen. Frag dich, welcher kleine Schritt dir heute mehr Freiheit gibt.',
      career: 'Einschränkungen sind manchmal weniger fest, als sie scheinen. Such heute nach einer Lücke im Kreis.',
      change: 'Der Weg hinaus beginnt oft mit einem neuen Gedanken. Stell eine Überzeugung infrage, die dich festhält.',
      balance: 'Kreisende Gedanken engen ein. Unterbrich sie heute bewusst durch Bewegung oder ein Gespräch.',
      creativity: 'Regeln können Freiheit schaffen oder sie verhindern. Brich heute eine kleine selbstgemachte Regel.',
      self: 'Du bist freier, als du dich gerade fühlst. Benenne einen Schritt, der heute möglich ist, und tu ihn.',
    },
    reflection: 'Welche Lücke im Kreis habe ich bisher übersehen?',
    ritual: 'Geh einmal langsam durch deinen Raum und öffne dabei ein Fenster oder eine Tür, so weit es geht.',
  },
  '09': {
    themes: {
      love: 'Sorgen werden in der Nacht oft größer. Teile heute eine Angst mit jemandem, dem du vertraust.',
      career: 'Grübeln löst keine Aufgabe. Schreib deine Sorgen auf und plane für eine davon einen konkreten Schritt.',
      change: 'Angst vor dem Neuen ist menschlich. Frag dich, was davon wirklich ist und was Vorstellung.',
      balance: 'Ruhiger Schlaf beginnt am Abend. Leg heute das Handy früh weg und gönn dir einen stillen Ausklang.',
      creativity: 'Ängste können sich in Bilder verwandeln, die man ansehen kann. Gib einer Sorge heute eine Form auf Papier.',
      self: 'Du bist mit deinen Sorgen nicht allein. Sei heute so geduldig mit dir, wie du es mit einem lieben Menschen wärst.',
    },
    reflection: 'Welche meiner Sorgen ist heute wirklich, und welche ist ein Bild in meinem Kopf?',
    ritual: 'Schreib vor dem Schlafen jede Sorge auf einen eigenen Zettel und leg die Zettel in eine Schublade.',
  },
  '10': {
    themes: {
      love: 'Wenn etwas zu Ende gegangen ist, darf es betrauert werden. Gib dir heute Raum für Abschied und Trost.',
      career: 'Ein Kapitel schließt sich. Erkenne an, was vorbei ist, und sammle Kraft für das, was danach kommt.',
      change: 'Ein Tiefpunkt kann auch ein Wendepunkt sein. Schau heute, wo schon ein erster Streifen Licht ist.',
      balance: 'Nach einem Ende braucht es Ruhe. Erwarte heute nicht zu viel von dir und sei freundlich mit dir.',
      creativity: 'Manche Idee muss sterben, damit eine neue wachsen kann. Lass heute etwas Unfertiges los.',
      self: 'Du hast schon schwere Zeiten überstanden. Auch diese Zeit darf sich verwandeln. Am Horizont ist schon Licht.',
    },
    reflection: 'Was ist vorbei, und was darf jetzt neu beginnen?',
    ritual: 'Schau morgen früh aus dem Fenster in das erste Licht und sag dir still: Ein neuer Tag.',
  },
  page: {
    themes: {
      love: 'Neugier kann eine Beziehung beleben. Stell heute eine ehrliche Frage, und hör dir die Antwort ganz an.',
      career: 'Ein wacher Geist entdeckt, was andere übersehen. Hinterfrag heute eine Routine, die keiner mehr prüft.',
      change: 'Neue Gedanken brauchen frische Luft. Lies, hör oder lerne heute etwas, das deinen Horizont weitet.',
      balance: 'Ein wacher Kopf braucht auch Pausen. Wechsle heute bewusst zwischen Nachdenken und Abschalten.',
      creativity: 'Sammle Fragen statt Antworten. Eine gute Frage kann ein ganzes Projekt öffnen.',
      self: 'Deine Wachheit ist ein Geschenk. Achte heute darauf, sie freundlich einzusetzen, bei anderen und bei dir.',
    },
    reflection: 'Welche Frage möchte ich heute endlich stellen?',
    ritual: 'Öffne ein Fenster, atme die frische Luft tief ein und schreib danach eine Frage auf, die dich beschäftigt.',
  },
  knight: {
    themes: {
      love: 'Direktheit ist ehrlich, aber nicht immer sanft. Sag heute, was du meinst, und achte darauf, wie es ankommt.',
      career: 'Schnelles Handeln ist heute gefragt. Prüf kurz die Richtung, dann geh entschlossen voran.',
      change: 'Wenn etwas festgefahren ist, braucht es Entschlossenheit. Setz heute einen klaren Impuls.',
      balance: 'Tempo braucht Ausgleich. Gönn dir nach einem schnellen Tag einen ruhigen Abend.',
      creativity: 'Arbeite heute schnell und mutig, ohne zu zögern. Feinschliff kann später kommen.',
      self: 'Dein Mut ist eine Stärke. Achte nur darauf, dass du auf dem Weg niemanden überrennst, auch dich selbst nicht.',
    },
    reflection: 'Wo brauche ich heute Entschlossenheit, und wo eher Feingefühl?',
    ritual: 'Atme kräftig durch die Nase ein und durch den Mund aus, fünfmal, und triff danach eine kleine Entscheidung.',
  },
  queen: {
    themes: {
      love: 'Klare Worte und ein warmes Herz schließen sich nicht aus. Sag heute ehrlich, was du brauchst.',
      career: 'Deine klare Sicht ist wertvoll. Bring sie heute in ein Gespräch ein, freundlich und unbeirrt.',
      change: 'Erfahrung schärft den Blick. Nutze heute, was du aus schwierigen Zeiten gelernt hast.',
      balance: 'Klarheit braucht auch Weichheit. Gönn dir heute einen Moment, in dem du nichts beurteilen musst.',
      creativity: 'Schneide weg, was überflüssig ist. Ein klarer Ausdruck berührt oft tiefer als ein reicher.',
      self: 'Du lässt dich nicht täuschen, auch nicht von dir selbst. Sei heute ehrlich und freundlich zugleich mit dir.',
    },
    reflection: 'Wie kann ich heute klar sein, ohne hart zu werden?',
    ritual: 'Schau eine Minute in den Himmel, so weit wie möglich, und lass deinen Blick dabei ganz ruhig werden.',
  },
  king: {
    themes: {
      love: 'Fairness ist auch in Beziehungen wichtig. Hör heute beide Seiten an, auch deine eigene.',
      career: 'Eine Entscheidung wartet. Wäge die Fakten ab, und entscheide dann klar und gerecht.',
      change: 'Veränderung braucht klare Regeln. Leg heute fest, woran du dich in dieser Zeit halten willst.',
      balance: 'Kopf und Herz dürfen gemeinsam entscheiden. Lass heute beiden eine Stimme.',
      creativity: 'Struktur kann Kreativität tragen. Gib deinem Projekt heute einen klaren Rahmen.',
      self: 'Du darfst dir selbst ein fairer Richter sein. Beurteile dich heute so gerecht, wie du andere beurteilst.',
    },
    reflection: 'Welche Entscheidung kann ich heute klar und fair treffen?',
    ritual: 'Schreib eine Entscheidung auf, zwei Gründe dafür und zwei dagegen, und unterstreiche dann deine Wahl.',
  },
});
