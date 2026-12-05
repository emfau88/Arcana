/**
 * Modul minor-daily-coins, Deutsch (KA6): die Münzen, Stufe 2. Je Karte sechs Themenbotschaften,
 * eine Reflexionsfrage und ein kleines Ritual für den Tag. Keine Geld- oder Anlageratschläge:
 * Münzen sprechen von Boden, Körper, Arbeit und Wert. Rituale nennen nur, was alle haben.
 */
import { minorDailyTable } from './minor-tables.ts';
import type { TextTable } from './registry.ts';

export const texts: TextTable = minorDailyTable('coins', {
  '01': {
    themes: {
      love: 'Liebe zeigt sich auch im Praktischen. Tu heute etwas Konkretes für einen Menschen, der dir wichtig ist. Kleine Taten sagen viel.',
      career: 'Eine handfeste Gelegenheit liegt vor dir. Greif heute zu, mit einem ersten, praktischen Schritt.',
      change: 'Veränderung braucht Boden. Fang heute mit etwas an, das du anfassen, planen oder messen kannst.',
      balance: 'Dein Körper ist dein Zuhause. Gönn ihm heute etwas Gutes: Bewegung, frische Luft oder eine nahrhafte Mahlzeit.',
      creativity: 'Eine Idee wird lebendig, wenn sie Form bekommt. Bau, nähe, koche oder skizziere heute etwas Greifbares.',
      self: 'Du bist es wert, gut für dich zu sorgen. Leg heute einen kleinen Grundstein für etwas, das dir langfristig guttut.',
    },
    reflection: 'Welche Gelegenheit liegt heute greifbar vor mir?',
    ritual: 'Nimm einen kleinen Gegenstand in die Hand, einen Stein oder eine Münze, spür sein Gewicht und atme dabei dreimal ruhig.',
  },
  '02': {
    themes: {
      love: 'Beziehungen leben vom Ausgleich. Achte heute darauf, dass Zeit füreinander neben allem anderen Platz hat.',
      career: 'Viele Aufgaben wollen gleichzeitig erledigt werden. Leg heute fest, was Vorrang hat, und bleib beweglich.',
      change: 'In bewegten Zeiten hilft ein leichter Schritt. Nimm die Wellen heute, wie sie kommen, und finde deinen Takt.',
      balance: 'Gleichgewicht ist kein Zustand, sondern Bewegung. Gönn dir heute Pausen zwischen den Aufgaben.',
      creativity: 'Jonglier mit zwei Ideen und schau, wie sie sich gegenseitig beeinflussen. Spielerisches Ausprobieren löst Knoten.',
      self: 'Du musst nicht alles gleichzeitig schaffen. Erlaube dir heute, eine Sache bewusst liegen zu lassen.',
    },
    reflection: 'Was darf ich heute loslassen, um besser im Gleichgewicht zu bleiben?',
    ritual: 'Stell dich auf ein Bein, zähl langsam bis zehn, dann wechsle. Spür, wie dein Körper das Gleichgewicht findet.',
  },
  '03': {
    themes: {
      love: 'Gemeinsam etwas aufzubauen verbindet. Plant heute ein kleines gemeinsames Vorhaben, und sei es nur ein Essen.',
      career: 'Gute Arbeit entsteht im Zusammenspiel. Bitte heute jemanden um eine ehrliche Meinung zu deinem Projekt.',
      change: 'Veränderung gelingt leichter mit einem Plan und mit Verbündeten. Such dir heute Unterstützung.',
      balance: 'Teile Aufgaben, statt alles selbst zu machen. Gemeinsam ist vieles leichter.',
      creativity: 'Dein Können wächst mit jedem Werkstück. Arbeite heute sorgfältig an einem Detail.',
      self: 'Du darfst stolz sein auf das, was du kannst. Benenne heute eine Fähigkeit, die du dir erarbeitet hast.',
    },
    reflection: 'Wen könnte ich heute in mein Vorhaben einbeziehen?',
    ritual: 'Zeichne einen einfachen Plan für ein kleines Vorhaben auf ein Blatt, mit drei Schritten.',
  },
  '04': {
    themes: {
      love: 'Nähe braucht Offenheit. Prüf heute, ob du etwas festhältst, das eine Beziehung einengt.',
      career: 'Sicherheit ist wichtig, aber Stillstand nicht. Wage heute eine kleine Neuerung in deiner Arbeit.',
      change: 'Festhalten gibt Halt, kann aber Entwicklung verhindern. Lockere heute deinen Griff an einer Stelle.',
      balance: 'Was du bewahrst, darf dich nicht einsperren. Räum heute etwas aus, das du nicht mehr brauchst.',
      creativity: 'Teile eine Idee, statt sie zu horten. Was geteilt wird, kann wachsen.',
      self: 'Du darfst dich sicher fühlen und trotzdem offen bleiben. Frag dich heute, was du wirklich festhalten musst.',
    },
    reflection: 'Was halte ich fest, das ich lockerer lassen dürfte?',
    ritual: 'Ball beide Hände fest zu Fäusten, halte kurz, und öffne sie dann langsam. Spür den Unterschied.',
  },
  '05': {
    themes: {
      love: 'In schwierigen Zeiten ist Nähe besonders wertvoll. Lass heute jemanden wissen, dass du Unterstützung brauchst.',
      career: 'Ein Engpass ist kein Dauerzustand. Such heute nach einer Hilfe, die du bisher übersehen hast.',
      change: 'Auch in kargen Zeiten gibt es Licht in der Nähe. Schau dich heute um, wo du anklopfen kannst.',
      balance: 'Wenn es knapp ist, zählt jede Fürsorge. Gönn dir heute etwas Wärmendes, auch wenn es klein ist.',
      creativity: 'Mangel kann erfinderisch machen. Gestalte heute etwas aus dem, was schon da ist.',
      self: 'Du bist nicht allein, auch wenn es sich so anfühlt. Erlaube dir heute, Hilfe anzunehmen.',
    },
    reflection: 'Wo könnte ich heute um Hilfe bitten?',
    ritual: 'Wärme deine Hände an einer Tasse oder unter warmem Wasser und denk dabei an einen Ort, an dem du willkommen bist.',
  },
  '06': {
    themes: {
      love: 'Geben und Nehmen halten Beziehungen lebendig. Nimm heute etwas Liebevolles an, ohne gleich etwas zurückzugeben.',
      career: 'Teile dein Wissen mit jemandem, der es brauchen kann. Großzügigkeit stärkt auch dich.',
      change: 'In Zeiten des Wandels hilft gegenseitige Unterstützung. Biete heute jemandem deine Hilfe an.',
      balance: 'Prüf heute, ob Geben und Empfangen in deinem Leben im Lot sind. Kleine Korrekturen wirken.',
      creativity: 'Verschenke etwas, das du gemacht hast. Freude am Geben ist auch eine schöpferische Kraft.',
      self: 'Du darfst empfangen, ohne dich klein zu fühlen. Sag heute einfach danke.',
    },
    reflection: 'Was möchte ich heute geben, und was darf ich annehmen?',
    ritual: 'Gib heute etwas Kleines weiter, ein Buch, eine Pflanze oder deine Zeit, ohne etwas dafür zu erwarten.',
  },
  '07': {
    themes: {
      love: 'Beziehungen wachsen langsam. Schau heute mit Geduld auf das, was zwischen euch schon gewachsen ist.',
      career: 'Langfristige Arbeit braucht Zwischenbilanzen. Prüf heute, was schon Früchte trägt.',
      change: 'Veränderung braucht Zeit. Gönn dir heute Geduld mit dem, was noch nicht so weit ist.',
      balance: 'Arbeit und Warten gehören zusammen. Leg heute bewusst die Hacke beiseite und schau, was gedeiht.',
      creativity: 'Ein Projekt reift im eigenen Tempo. Schau heute auf deinen Fortschritt, nicht auf das, was fehlt.',
      self: 'Du wächst, auch wenn du es nicht jeden Tag siehst. Erinnere dich heute daran, wie weit du schon gekommen bist.',
    },
    reflection: 'Was ist in meinem Leben schon gewachsen, das ich würdigen möchte?',
    ritual: 'Gieß eine Pflanze oder schau eine Weile einen Baum an und denk an etwas, das bei dir langsam wächst.',
  },
  '08': {
    themes: {
      love: 'Liebe ist auch Übung. Tu heute etwas Aufmerksames, das du dir vorgenommen hast.',
      career: 'Sorgfalt zahlt sich aus. Widme heute einer Aufgabe deine volle Aufmerksamkeit.',
      change: 'Neue Fertigkeiten machen Veränderung leichter. Übe heute etwas, das du lernen willst.',
      balance: 'Konzentrierte Arbeit kann beruhigen. Gönn dir heute eine Stunde ohne Ablenkung.',
      creativity: 'Meisterschaft wächst mit Wiederholung. Mach heute eine kleine Übung, auch wenn sie unscheinbar wirkt.',
      self: 'Mit jeder Übung wächst deine Sicherheit. Sei heute stolz auf deinen Fleiß.',
    },
    reflection: 'Welcher Sache möchte ich heute meine ganze Sorgfalt schenken?',
    ritual: 'Erledige eine kleine Handarbeit ganz langsam und genau, zum Beispiel Wäsche falten oder etwas aufräumen.',
  },
  '09': {
    themes: {
      love: 'Unabhängigkeit und Nähe schließen sich nicht aus. Lade heute jemanden in deinen Garten ein, im Bild oder ganz wörtlich.',
      career: 'Deine Arbeit trägt Früchte. Genieße heute bewusst einen Moment des Erfolgs.',
      change: 'Du hast dir einen eigenen Platz geschaffen. Von dort aus kannst du Veränderungen gelassener begegnen.',
      balance: 'Gönn dir heute etwas Schönes, das du dir selbst ermöglicht hast. Genuss ist Teil eines guten Lebens.',
      creativity: 'Pflege dein Werk mit Freude. Schönheit entsteht oft in der Ruhe.',
      self: 'Du darfst stolz auf deine Selbstständigkeit sein. Genieße heute das, was du dir aufgebaut hast.',
    },
    reflection: 'Was habe ich mir selbst aufgebaut, das ich heute genießen möchte?',
    ritual: 'Mach einen kurzen Spaziergang durch einen Garten oder Park und such dir eine Pflanze aus, die dir besonders gefällt.',
  },
  '10': {
    themes: {
      love: 'Familie und Zugehörigkeit geben Halt. Verbring heute Zeit mit Menschen, die zu deinem Leben gehören.',
      career: 'Was du aufbaust, kann über dich hinaus wirken. Denk heute an den langfristigen Wert deiner Arbeit.',
      change: 'Auch in Veränderung tragen Wurzeln. Erinnere dich heute an etwas, das dir mitgegeben wurde.',
      balance: 'Beständigkeit gibt Ruhe. Pflege heute ein Ritual, das dir und anderen Halt gibt.',
      creativity: 'Erzähl eine Familiengeschichte oder halte eine Erinnerung fest. So wird Erbe lebendig.',
      self: 'Du bist Teil von etwas Größerem. Spür heute nach, welche Werte du weitertragen möchtest.',
    },
    reflection: 'Was möchte ich weitergeben von dem, was mir mitgegeben wurde?',
    ritual: 'Schau dir ein altes Foto oder einen Gegenstand mit Geschichte an und erinnere dich, woher er kommt.',
  },
  page: {
    themes: {
      love: 'Interesse ist ein Geschenk. Lerne heute etwas Neues über einen Menschen, der dir nahesteht.',
      career: 'Eine neue Fähigkeit öffnet Türen. Mach heute einen ersten Schritt, etwas Neues zu lernen.',
      change: 'Veränderung beginnt mit Neugier. Probier heute etwas Praktisches aus, das du noch nicht kannst.',
      balance: 'Lernen darf Freude machen. Wähle heute etwas, das dich interessiert, nicht etwas, das du musst.',
      creativity: 'Fang klein an. Ein erster Versuch ist mehr wert als ein perfekter Plan.',
      self: 'Du bist nie zu alt, um Neues zu lernen. Gönn dir heute die Freude eines Anfangs.',
    },
    reflection: 'Was möchte ich heute lernen, einfach weil es mich interessiert?',
    ritual: 'Schreib eine Sache auf, die du lernen möchtest, und daneben den allerersten, kleinsten Schritt dazu.',
  },
  knight: {
    themes: {
      love: 'Verlässlichkeit ist eine Form der Liebe. Halte heute ein Versprechen, auch ein kleines.',
      career: 'Stetige Arbeit bringt dich weiter. Mach heute einen weiteren ruhigen Schritt an deinem Projekt.',
      change: 'Auch Veränderung kann Schritt für Schritt geschehen. Bleib heute geduldig auf deinem Weg.',
      balance: 'Routine kann tragen, solange sie nicht erstarrt. Bring heute eine kleine Abwechslung in deinen Tag.',
      creativity: 'Beharrlichkeit führt zum Ziel. Arbeite heute eine feste Zeit an deinem Vorhaben, ohne Ablenkung.',
      self: 'Auf dich ist Verlass, auch für dich selbst. Tu heute etwas, das du dir schon lange vorgenommen hast.',
    },
    reflection: 'Welchen ruhigen Schritt kann ich heute auf meinem Weg gehen?',
    ritual: 'Geh zehn langsame, bewusste Schritte und spür bei jedem, wie dein Fuß den Boden berührt.',
  },
  queen: {
    themes: {
      love: 'Fürsorge zeigt sich im Alltag. Bereite heute jemandem eine kleine praktische Freude.',
      career: 'Eine angenehme Umgebung fördert gute Arbeit. Mach heute deinen Arbeitsplatz ein wenig gemütlicher.',
      change: 'In Zeiten des Wandels braucht es einen sicheren Ort. Schaffe dir heute einen Rückzugsort.',
      balance: 'Dein Körper braucht Zuwendung. Koch dir heute etwas Nahrhaftes oder gönn dir Ruhe.',
      creativity: 'Gestalte heute etwas für dein Zuhause. Schönheit im Alltag nährt die Seele.',
      self: 'Du darfst gut für dich sorgen, ganz praktisch. Tu heute deinem Körper etwas Gutes.',
    },
    reflection: 'Wie kann ich heute ganz praktisch für mich sorgen?',
    ritual: 'Bereite dir ein warmes Getränk zu und trink es an einem Ort, an dem du dich wohlfühlst, ganz ohne Eile.',
  },
  king: {
    themes: {
      love: 'Großzügigkeit stärkt Verbindungen. Teile heute etwas von deiner Zeit oder Aufmerksamkeit.',
      career: 'Verantwortung braucht Weitblick. Triff heute eine Entscheidung, die auch langfristig trägt.',
      change: 'Ein fester Stand hilft durch Veränderung. Besinn dich heute auf das, was du dir aufgebaut hast.',
      balance: 'Erfolg ist mehr als Zahlen. Frag dich heute, was dir wirklich wertvoll ist.',
      creativity: 'Gib deinem Werk Beständigkeit. Bring heute etwas zu einem guten Abschluss.',
      self: 'Du hast dir einen festen Grund geschaffen. Sei heute großzügig, mit anderen und mit dir.',
    },
    reflection: 'Was ist mir wirklich wertvoll, jenseits von dem, was man zählen kann?',
    ritual: 'Schreib drei Dinge auf, die du besitzt und die man nicht kaufen kann, und lies sie langsam.',
  },
});
