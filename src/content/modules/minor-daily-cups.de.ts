/**
 * Modul minor-daily-cups, Deutsch (KA6): die Kelche, Stufe 2. Je Karte sechs Themenbotschaften,
 * eine Reflexionsfrage und ein kleines Ritual für den Tag, wie bei den Großen Arkana. Rituale nennen
 * nur, was alle haben: Atem, Papier, Wasser, ein Fenster, ein paar Schritte.
 */
import { minorDailyTable } from './minor-tables.ts';
import type { TextTable } from './registry.ts';

export const texts: TextTable = minorDailyTable('cups', {
  '01': {
    themes: {
      love: 'Ein Gefühl will gezeigt werden, nicht erst erklärt. Eine kleine Geste der Zuneigung reicht heute völlig. Was aus vollem Herzen kommt, braucht keine Rechtfertigung.',
      career: 'Freude an der Arbeit ist kein Luxus, sondern Antrieb. Achte heute darauf, welche Aufgabe dich wirklich berührt. Dort liegt mehr Kraft, als du denkst.',
      change: 'Ein neuer Anfang beginnt oft im Herzen, lange bevor er sichtbar wird. Nimm wahr, wonach du dich sehnst. Diese Sehnsucht ist eine Richtung.',
      balance: 'Wer viel gibt, braucht auch Zufluss. Gönn dir heute etwas, das dich auffüllt. Ein voller Kelch läuft leichter über als ein leerer.',
      creativity: 'Lass ein Gefühl in etwas fließen, das du gestaltest. Es muss nicht schön werden, nur ehrlich. Aus Empfindung wird so Ausdruck.',
      self: 'Du darfst dir selbst so freundlich begegnen wie einem Menschen, den du liebst. Sprich heute einmal warm mit dir. Das Herz hört zu.',
    },
    reflection: 'Was würde ich heute verschenken, wenn ich ohne Rechnung geben dürfte?',
    ritual: 'Füll ein Glas mit Wasser bis zum Rand, trink es langsam und denk dabei an etwas, das dein Herz weit macht.',
  },
  '02': {
    themes: {
      love: 'Nähe gelingt, wo beide gesehen werden. Frag heute nach, statt anzunehmen. Ein ehrliches Gespräch auf Augenhöhe stärkt mehr als jede große Geste.',
      career: 'Eine gute Zusammenarbeit beginnt mit gegenseitigem Respekt. Würdige heute, was jemand anderes beiträgt. Partnerschaft wächst, wo beide etwas geben.',
      change: 'Eine Veränderung muss nicht allein getragen werden. Such dir einen Menschen, mit dem du den nächsten Schritt besprechen kannst. Geteilte Wege sind leichter.',
      balance: 'Gleichgewicht entsteht im Austausch. Prüfe heute, ob Geben und Nehmen in einer Verbindung im Lot sind. Kleine Korrekturen reichen oft.',
      creativity: 'Zwei Ideen, die sich begegnen, können etwas Drittes hervorbringen. Verbinde heute zwei Dinge, die bisher getrennt waren. Neues entsteht im Dazwischen.',
      self: 'Die wichtigste Verbindung ist die zu dir selbst. Hör heute auf das, was du fühlst, und nimm es ernst. Du bist dein eigenes Gegenüber.',
    },
    reflection: 'Welche Verbindung in meinem Leben möchte ich heute bewusster pflegen?',
    ritual: 'Leg beide Hände auf dein Herz, atme dreimal ruhig und denk an eine Begegnung, für die du dankbar bist.',
  },
  '03': {
    themes: {
      love: 'Freude, die geteilt wird, verbindet. Plane heute etwas Leichtes mit jemandem, der dir nahesteht. Lachen ist auch eine Form von Nähe.',
      career: 'Gemeinsame Erfolge verdienen gemeinsame Anerkennung. Sag heute jemandem, was du an der Zusammenarbeit schätzt. Gute Stimmung trägt durch schwierige Phasen.',
      change: 'Freundschaften geben Halt, wenn sich vieles bewegt. Melde dich bei jemandem, der dich schon lange begleitet. Vertraute Stimmen machen Mut.',
      balance: 'Nicht alles muss ernst sein. Gönn dir heute einen Moment der Leichtigkeit mit anderen. Gemeinschaft kann auffüllen, was Arbeit leert.',
      creativity: 'Ideen wachsen im Gespräch. Teile heute einen Einfall mit Menschen, denen du vertraust. Ihre Freude kann deiner Idee Flügel geben.',
      self: 'Du gehörst dazu, so wie du bist. Erinnere dich heute an einen Kreis, in dem du dich wohlfühlst. Zugehörigkeit beginnt mit dem Gefühl, willkommen zu sein.',
    },
    reflection: 'Mit wem möchte ich heute etwas Schönes teilen?',
    ritual: 'Schreib drei Namen von Menschen auf, die dir guttun, und schick einem davon einen kurzen Gruß.',
  },
  '04': {
    themes: {
      love: 'Vielleicht fühlt sich gerade manches in Beziehungen fade an. Prüf, ob du übersiehst, was dir angeboten wird. Manchmal reicht ein neuer Blick auf Vertrautes.',
      career: 'Wenn eine Aufgabe dich langweilt, lohnt sich die Frage nach dem Warum. Vielleicht liegt eine Gelegenheit direkt vor dir. Heb heute bewusst den Blick.',
      change: 'Rückzug kann eine Vorbereitung sein. Nimm dir Zeit zum Nachdenken, aber verschließ dich nicht. Was neu kommt, braucht eine offene Hand.',
      balance: 'Auch Sättigung ist ein Signal. Vielleicht brauchst du gerade weniger statt mehr. Gönn dir heute eine bewusste Pause von Reizen.',
      creativity: 'Kreative Flauten gehören dazu. Statt zu erzwingen, schau dich um: Was liegt schon bereit, das du nicht beachtet hast? Inspiration kommt oft von der Seite.',
      self: 'Unzufriedenheit kann ein Wegweiser sein. Frag dich ehrlich, was dir wirklich fehlt. Die Antwort ist vielleicht kleiner und näher als gedacht.',
    },
    reflection: 'Was wird mir gerade angeboten, das ich noch nicht wahrgenommen habe?',
    ritual: 'Setz dich für zwei Minuten ans Fenster und benenne still fünf Dinge, die dir bisher nicht aufgefallen sind.',
  },
  '05': {
    themes: {
      love: 'Enttäuschung tut weh und darf gefühlt werden. Gib dir Zeit, bevor du urteilst. Und schau auch auf das, was zwischen euch noch trägt.',
      career: 'Ein Rückschlag ist kein Urteil über deinen Wert. Erkenne an, was nicht gelungen ist, und dann, was geblieben ist. Daraus lässt sich weiterbauen.',
      change: 'Abschied gehört zu jeder Veränderung. Trauere um das, was vorbei ist, ohne dich darin zu verlieren. Hinter dir stehen noch zwei volle Kelche.',
      balance: 'Trauer braucht Raum, aber auch Pausen. Erlaube dir heute einen Moment, in dem es dir einfach gut gehen darf. Beides darf nebeneinander bestehen.',
      creativity: 'Schmerz kann in Ausdruck verwandelt werden. Schreib, mal oder sing, was dich bewegt. Was gestaltet wird, wird leichter zu tragen.',
      self: 'Sei heute besonders sanft mit dir. Verlust zeigt, wie sehr du fühlen kannst. Das ist keine Schwäche, sondern Tiefe.',
    },
    reflection: 'Was ist mir geblieben, auch wenn etwas verloren gegangen ist?',
    ritual: 'Schreib auf ein Blatt, was du betrauerst, und auf die Rückseite, was dir geblieben ist. Leg es mit der zweiten Seite nach oben hin.',
  },
  '06': {
    themes: {
      love: 'Erinnerungen an schöne Momente können eine Verbindung stärken. Erzähl heute von einer gemeinsamen Erinnerung. Vertrautheit wächst aus geteilter Geschichte.',
      career: 'Was dir früher Freude gemacht hat, kann heute Orientierung geben. Erinnere dich, welche Tätigkeit dich als Kind begeistert hat. Vielleicht steckt darin ein Hinweis.',
      change: 'Bevor du weitergehst, schau zurück auf das, was dich geprägt hat. Nimm mit, was dir gut getan hat. Den Rest darfst du dort lassen.',
      balance: 'Einfache Freuden füllen oft am meisten auf. Gönn dir heute etwas, das dich an unbeschwerte Zeiten erinnert. Kindliche Freude kennt keine Pflicht.',
      creativity: 'Spiel ohne Ziel kann der Anfang von etwas Neuem sein. Probier heute etwas aus wie früher, einfach aus Neugier. Ergebnisse sind Nebensache.',
      self: 'Das Kind in dir ist noch da. Frag dich, was es heute bräuchte. Ein bisschen Fürsorge für diese Seite tut gut.',
    },
    reflection: 'Welche Erinnerung möchte ich heute bewusst in mein Leben holen?',
    ritual: 'Schenk heute jemandem etwas Kleines ohne Anlass, eine Blume, ein Lächeln oder ein freundliches Wort.',
  },
  '07': {
    themes: {
      love: 'Wünsche und Wirklichkeit dürfen sich begegnen. Prüfe, ob du einen Menschen siehst oder ein Bild, das du dir gemacht hast. Echtes ist oft schöner als Erträumtes.',
      career: 'Viele Möglichkeiten können lähmen. Wähl heute eine Option aus und mach einen kleinen, konkreten Schritt. So zeigt sich, was wirklich trägt.',
      change: 'Nicht jede Tür muss geöffnet werden. Entscheide, welche Möglichkeit zu dir passt, und lass die anderen ziehen. Klarheit befreit.',
      balance: 'Tagträume sind erholsam, solange sie nicht alles ersetzen. Gönn dir eine Träumerei, dann kehr bewusst zurück. Beides hat seinen Platz.',
      creativity: 'Deine Fantasie ist ein Schatz. Sammle heute Ideen, ohne zu bewerten, und such dir dann eine aus. Die Auswahl macht sie lebendig.',
      self: 'Was wünschst du dir wirklich, jenseits von Glanz und Erwartung? Nimm dir heute Zeit für diese Frage. Ehrliche Wünsche sind leiser.',
    },
    reflection: 'Welcher meiner Wünsche hält dem Tageslicht stand?',
    ritual: 'Schreib sieben Wünsche auf einen Zettel, streich sechs durch und häng den letzten sichtbar auf.',
  },
  '08': {
    themes: {
      love: 'Manchmal braucht eine Beziehung einen ehrlichen Blick darauf, was fehlt. Sprich an, was dich nicht mehr erfüllt, ohne Vorwurf. Ehrlichkeit kann auch Nähe schaffen.',
      career: 'Wenn eine Aufgabe dich leer zurücklässt, darfst du nach mehr Sinn fragen. Das muss nicht sofort ein Abschied sein. Ein erster Schritt ist das Eingeständnis.',
      change: 'Weggehen kann mutig sein. Erlaube dir, Gewohntes hinter dir zu lassen, wenn es dich nicht mehr nährt. Der Weg zeigt sich beim Gehen.',
      balance: 'Wer zu lange bleibt, wo es leer ist, verliert Kraft. Gönn dir heute Abstand zu etwas, das dich auslaugt. Distanz klärt den Blick.',
      creativity: 'Ein altes Projekt darf auch liegen bleiben. Vielleicht ruft dich etwas Neues. Folge der Neugier, auch wenn sie dich wegführt.',
      self: 'Du darfst wachsen, auch über das hinaus, was du dir aufgebaut hast. Frag dich, wonach du eigentlich suchst. Die Suche selbst ist schon wertvoll.',
    },
    reflection: 'Was erfüllt mich nicht mehr, auch wenn es von außen vollständig aussieht?',
    ritual: 'Geh ein paar Schritte in eine Richtung, die du sonst nicht nimmst, und achte darauf, wie sich das anfühlt.',
  },
  '09': {
    themes: {
      love: 'Freu dich an dem, was in deinen Beziehungen gut ist. Sag heute einmal aus, wofür du dankbar bist. Zufriedenheit ist ansteckend.',
      career: 'Du hast etwas erreicht, und das darf gefeiert werden. Gönn dir heute einen Moment des Stolzes. Anerkennung beginnt bei dir selbst.',
      change: 'Auch in Zeiten des Wandels gibt es Momente der Erfüllung. Halte heute einen davon fest. Er gibt Kraft für das, was kommt.',
      balance: 'Genuss ist kein Luxus, sondern Nahrung. Gönn dir heute etwas, das dir wirklich Freude macht, ohne schlechtes Gewissen. Das Herz braucht auch Feste.',
      creativity: 'Sei stolz auf etwas, das du geschaffen hast. Zeig es jemandem oder betrachte es selbst in Ruhe. Würdigung nährt die nächste Idee.',
      self: 'Du darfst zufrieden mit dir sein. Benenne heute drei Dinge, die dir gelungen sind. Erfüllung wächst, wenn sie bemerkt wird.',
    },
    reflection: 'Wofür bin ich heute von Herzen dankbar?',
    ritual: 'Bereite dir etwas zu, das du gern isst oder trinkst, und genieße es ganz bewusst, ohne Ablenkung.',
  },
  '10': {
    themes: {
      love: 'Geborgenheit entsteht aus vielen kleinen Momenten. Schenk heute einem Menschen, der zu deinem Zuhause gehört, deine volle Aufmerksamkeit. Das ist der eigentliche Reichtum.',
      career: 'Ein gutes Arbeitsumfeld fühlt sich ein bisschen wie Zuhause an. Trag heute etwas zu einer freundlichen Atmosphäre bei. Harmonie wirkt weiter.',
      change: 'Auch nach einer Veränderung kannst du ankommen. Frag dich, was dir das Gefühl von Zuhause gibt. Darauf darfst du bauen.',
      balance: 'Harmonie braucht nicht Perfektion. Erlaube heute kleine Unstimmigkeiten, ohne das Ganze in Frage zu stellen. Frieden hält mehr aus, als man denkt.',
      creativity: 'Gestalte heute etwas für einen Ort oder für Menschen, die dir wichtig sind. Kreativität kann ein Geschenk an die Gemeinschaft sein.',
      self: 'Zuhause ist auch ein Gefühl in dir. Spür heute nach, wo du dich bei dir selbst angekommen fühlst. Von dort aus wird vieles leichter.',
    },
    reflection: 'Was gibt mir das Gefühl, angekommen zu sein?',
    ritual: 'Mach einen Ort in deinem Zuhause heute ein kleines bisschen schöner, mit einer Blume, Ordnung oder Licht.',
  },
  page: {
    themes: {
      love: 'Ein zartes Gefühl darf Raum bekommen. Sag oder zeig heute etwas Liebevolles, auch wenn es dir verspielt vorkommt. Leichtigkeit öffnet Herzen.',
      career: 'Eine ungewöhnliche Idee verdient einen zweiten Blick. Nimm einen spontanen Einfall heute ernst und notier ihn. Daraus kann mehr werden.',
      change: 'Veränderung beginnt manchmal mit Staunen. Lass dich heute von etwas überraschen, statt alles zu planen. Neugier macht beweglich.',
      balance: 'Spiel ist Erholung. Gönn dir heute etwas Albernes oder Verträumtes. Das Herz atmet auf, wenn es nicht immer vernünftig sein muss.',
      creativity: 'Deine Fantasie sendet Botschaften. Hör heute genau hin, wenn dir ein Bild oder eine Melodie in den Sinn kommt. Halte es fest.',
      self: 'Deine Gefühle sind Botschafter. Frag heute, was eine Stimmung dir sagen möchte. Meistens steckt etwas Gutes darin.',
    },
    reflection: 'Welches leise Gefühl möchte heute von mir bemerkt werden?',
    ritual: 'Schau eine Minute lang in ein Glas Wasser oder auf eine Wasserfläche und notier das erste Bild, das dir in den Sinn kommt.',
  },
  knight: {
    themes: {
      love: 'Romantik darf sein, gerade heute. Mach eine liebevolle Geste, die von Herzen kommt. Und bleib dabei offen für den echten Menschen, nicht nur für das Bild.',
      career: 'Folge einer Aufgabe, die dich begeistert, mit Hingabe. Achte aber darauf, dass Ideale und Möglichkeiten zusammenpassen. Herz und Plan gehören zusammen.',
      change: 'Eine Einladung des Herzens kann der Beginn eines neuen Weges sein. Nimm sie ernst, aber geh Schritt für Schritt. Sanfte Aufbrüche tragen weit.',
      balance: 'Schwärmen tut gut, solange du den Boden spürst. Gönn dir heute etwas Schönes und kehr dann bewusst in den Alltag zurück. Beides nährt.',
      creativity: 'Lass dich heute von Schönheit leiten. Folge einer Idee, weil sie dich berührt, nicht weil sie nützlich ist. Das Herz kennt seinen Weg.',
      self: 'Deine Ideale sagen viel über dich. Frag dich, welchem davon du heute ein Stück näherkommen möchtest. Kleine Taten zählen.',
    },
    reflection: 'Welcher Einladung meines Herzens möchte ich heute folgen?',
    ritual: 'Schreib einen kurzen, liebevollen Satz auf einen Zettel und leg ihn dorthin, wo du ihn morgen früh findest.',
  },
  queen: {
    themes: {
      love: 'Mitgefühl ist ein Geschenk, wenn es auch dich selbst einschließt. Sei heute aufmerksam für andere, ohne dich zu verlieren. Fürsorge braucht Grenzen, um zu tragen.',
      career: 'Dein Einfühlungsvermögen ist eine Stärke im Beruf. Nutze es heute bewusst, etwa in einem schwierigen Gespräch. Und gönn dir danach eine Pause.',
      change: 'Hör in Zeiten des Wandels auf dein Gespür. Es weiß oft mehr, als du begründen kannst. Vertrau ihm einen Schritt weit.',
      balance: 'Wer viel auffängt, muss auch abgeben dürfen. Frag dich heute, wer für dich sorgt. Lass dir helfen, wenn du Hilfe brauchst.',
      creativity: 'Deine Intuition ist eine Quelle. Lass heute etwas entstehen, ohne zu überlegen, und schau erst danach hin. Gefühl kennt eigene Formen.',
      self: 'Du darfst dich selbst so liebevoll behandeln wie die Menschen, für die du sorgst. Schenk dir heute einen Moment ungeteilter Fürsorge.',
    },
    reflection: 'Was sagt mir mein Gespür heute, wenn ich ihm zuhöre?',
    ritual: 'Wasch dir langsam die Hände mit warmem Wasser und stell dir vor, dass du dabei abgibst, was nicht zu dir gehört.',
  },
  king: {
    themes: {
      love: 'Ruhe in Gefühlsfragen schafft Vertrauen. Begegne heute einer schwierigen Stimmung mit Gelassenheit, ohne sie wegzureden. Ein ruhiges Herz bleibt warm.',
      career: 'Gelassenheit ist eine Führungsqualität. Bleib heute ruhig, wenn andere aufgeregt sind, und hör zu. Deine Besonnenheit trägt.',
      change: 'Wellen kommen und gehen. Halt dich heute an das, was dich innerlich stabil macht. Dann musst du nicht jede Bewegung mitmachen.',
      balance: 'Gefühle zu halten heißt nicht, sie zu verdrängen. Erlaube dir heute, etwas zu spüren, und bleib dabei bei dir. So entsteht echte Gelassenheit.',
      creativity: 'Tiefe Gefühle brauchen eine ruhige Hand, um Form zu finden. Gib heute einer Empfindung Gestalt, ohne Eile. Reife zeigt sich in Klarheit.',
      self: 'Du kannst stark sein und trotzdem fühlen. Gönn dir heute einen ruhigen Moment, um nachzuspüren, was dich bewegt. Herz und Verstand dürfen sich die Hand reichen.',
    },
    reflection: 'Wie kann ich heute ruhig bleiben, ohne mich zu verschließen?',
    ritual: 'Atme so langsam, dass jeder Atemzug wie eine Welle kommt und geht, zehnmal hintereinander.',
  },
});
