/**
 * Content module `edition`, German (V08.1). Profile depth per archetype and the 36 pairings.
 * Voice: "du", calm, symbolic, no diagnosis, no prediction. Pairings describe what two patterns
 * do with each other, never what the other person thinks or feels. Archetype names do not appear
 * in running text (D-08, S-32): the screens show them as headings. Keys: see edition-keys.ts.
 */
import { editionTable } from './edition-keys.ts';
import type { TextTable } from './registry.ts';

export const texts: TextTable = editionTable(
  {
    seeker: {
      relation: [
        'In Beziehungen bist du oft die Person, die fragt, statt anzunehmen. Du willst wissen, wie es dem anderen wirklich geht, und gibst dich mit einem „passt schon“ selten zufrieden.',
        'Nähe entsteht für dich im Gespräch, im gemeinsamen Entdecken, im Weiterdenken. Schwierig wird es, wenn jemand von dir Festlegung braucht, bevor du so weit bist. Dann hilft es, klar zu sagen, was schon sicher ist, auch wenn anderes offen bleibt. Wer dich begleitet, bekommt keinen fertigen Plan, aber echtes Interesse.',
      ],
      tensions: [
        'Zwischen Offenheit und Verbindlichkeit: Du hältst dir gern Wege frei und wünschst dir zugleich, irgendwo wirklich dazuzugehören. Beides ist echt. Die Spannung löst sich selten auf, sie möchte gehalten werden.',
        'Zwischen Suchen und Finden: Eine gefundene Antwort fühlt sich manchmal wie ein Verlust an, weil die Frage so lebendig war. Frag dich dann, ob du weitersuchst, weil etwas fehlt, oder weil das Suchen vertraut ist.',
      ],
      complementDeep:
        'Mit dieser zweiten Stimme trägst du eine leise Unruhe in dir, die gut für dich arbeitet. Sie meldet sich, wenn etwas zu selbstverständlich geworden ist. Du musst ihr nicht immer folgen. Es genügt oft, die Frage zu hören, die sie stellt.',
      rituals: [
        'Schreibe eine Frage auf, die dich seit Längerem begleitet. Nur die Frage, keine Antwort.',
        'Trage diese Frage drei Tage mit dir. Notiere jeden Abend einen Satz dazu, was dir aufgefallen ist.',
        'Lies deine drei Sätze am Stück. Formuliere die Frage neu, so wie sie heute für dich klingt.',
      ],
    },
    guardian: {
      relation: [
        'In Beziehungen bist du verlässlich da. Du merkst dir, was dem anderen wichtig ist, und sorgst dafür, oft bevor jemand darum bittet.',
        'Nähe zeigt sich für dich in Taten: da sein, sich kümmern, Wort halten. Schwer fällt es dir, selbst etwas zu brauchen und das auch zu sagen. Dabei macht gerade das eine Beziehung gegenseitig. Wer dir nah ist, darf auch für dich sorgen, wenn du es zulässt.',
      ],
      tensions: [
        'Zwischen Geben und Brauchen: Du gibst leicht und nimmst schwer. Auf Dauer entsteht so ein Ungleichgewicht, das niemand gewollt hat. Ein ausgesprochener Wunsch ist kein Vorwurf.',
        'Zwischen Schützen und Loslassen: Was du liebst, möchtest du bewahren. Manchmal braucht das Geliebte aber Raum, um zu wachsen, und dein Vertrauen schützt es dann besser als deine Hand.',
      ],
      complementDeep:
        'Diese zweite Stimme fragt in jeder Lage, was hier Halt gibt. Sie macht dich aufmerksam für das, was gepflegt werden will: einen Ort, eine Freundschaft, deinen eigenen Rhythmus. Hör auf sie, wenn alles zu schnell geht. Sie kennt den Wert des Bleibens.',
      rituals: [
        'Geh durch deinen Raum und wähle einen Platz, an dem du gern zur Ruhe kommst. Richte ihn so her, dass er dich einlädt.',
        'Setz dich an drei Tagen für einige Minuten an diesen Platz. Tu nichts für andere, nur dasitzen und atmen.',
        'Schreibe am dritten Tag einen Wunsch auf, den du für dich selbst hast. Sag ihn einem Menschen, dem du vertraust, oder sprich ihn laut aus.',
      ],
    },
    visionary: {
      relation: [
        'In Beziehungen nimmst du oft wahr, wie die Stimmung ist, bevor ein Wort gefallen ist. Zwischentöne entgehen dir selten.',
        'Nähe heißt für dich, gemeinsam still sein zu können und trotzdem verbunden zu bleiben. Heikel wird es, wenn du eine Ahnung für Gewissheit hältst und danach handelst, ohne nachzufragen. Dein Gespür ist ein guter Anfang für ein Gespräch, kein Ersatz dafür. Frag nach, was du zu spüren meinst.',
      ],
      tensions: [
        'Zwischen Spüren und Wissen: Dein Gespür ist fein, und es kann sich irren. Die Kunst liegt darin, ihm zu trauen und es trotzdem zu prüfen.',
        'Zwischen Offenheit und Abgrenzung: Du nimmst viel auf, auch was nicht zu dir gehört. Rückzug ist für dich deshalb keine Flucht, sondern Pflege.',
      ],
      complementDeep:
        'Diese zweite Stimme spricht in Bildern, Träumen und plötzlichen Einfällen. Sie drängt sich nicht auf und geht im Lärm leicht unter. Gib ihr ruhige Minuten, dann zeigt sie dir, was unter der Oberfläche liegt. Nimm ihre Hinweise als Einladung zum Hinsehen.',
      rituals: [
        'Lege abends Papier und Stift neben dein Bett. Schreibe morgens ein Bild oder ein Wort auf, das noch da ist.',
        'Wiederhole das an drei Morgen. Deute nichts, sammle nur.',
        'Sieh dir deine drei Notizen an. Schreibe einen Satz dazu, was sie verbindet.',
      ],
    },
    alchemist: {
      relation: [
        'In Beziehungen hältst du auch schwierige Momente aus. Wo andere das Thema wechseln, bleibst du da und fragst, was darunter liegt.',
        'Nähe wächst für dich dort, wo man einander etwas zumuten darf. Anstrengend wird es, wenn du in jedem Konflikt eine Aufgabe siehst, die gelöst werden muss. Manches will nicht verwandelt, sondern nur ausgehalten oder belächelt werden. Leichtigkeit ist kein Ausweichen.',
      ],
      tensions: [
        'Zwischen Tiefe und Leichtigkeit: Du suchst das Wesentliche und übersiehst dabei manchmal das Einfache. Ein unbeschwerter Nachmittag verändert oft mehr als ein schweres Gespräch.',
        'Zwischen Verändern und Annehmen: Du weißt, dass sich fast alles wandeln lässt. Gerade deshalb ist es eine eigene Übung, etwas so zu lassen, wie es ist.',
      ],
      complementDeep:
        'Mit dieser zweiten Stimme siehst du in Schwierigkeiten einen Rohstoff. Sie fragt nicht, warum etwas geschehen ist, sondern was daraus werden kann. Das gibt dir Kraft in Umbrüchen. Achte nur darauf, dir vor dem Verwandeln Zeit zum Fühlen zu lassen.',
      rituals: [
        'Schreibe etwas Schweres aus der letzten Zeit in einem Satz auf ein Blatt.',
        'Schreibe darunter, was du dadurch gelernt oder an dir entdeckt hast. Ein Satz genügt.',
        'Falte das Blatt und lege es an einen Ort, den du selten öffnest. Sag dir dabei, dass beides wahr sein darf.',
      ],
    },
    wanderer: {
      relation: [
        'In Beziehungen bringst du Bewegung mit. Du schlägst vor, etwas zu unternehmen, einen anderen Weg zu nehmen, etwas zum ersten Mal zu tun.',
        'Nähe entsteht für dich im gemeinsamen Erleben, weniger im langen Reden. Du brauchst Luft, und das ist kein Zeichen von Distanz. Schwierig wird es, wenn dein Freiraum als Rückzug missverstanden wird. Sag, wann du wiederkommst, dann fällt das Gehen allen leichter.',
      ],
      tensions: [
        'Zwischen Freiheit und Zugehörigkeit: Du willst gehen können und trotzdem erwartet werden. Das ist kein Widerspruch, aber es braucht Absprachen.',
        'Zwischen Aufbruch und Ankommen: Unterwegs fühlst du dich lebendig, und am Ziel meldet sich schnell die Unruhe. Ankommen lässt sich üben, in kleinen Schritten.',
      ],
      complementDeep:
        'Diese zweite Stimme wird laut, wenn es eng wird. Sie rät dir zu einem Schritt vor die Tür, zu einem anderen Blickwinkel, zu frischer Luft. Oft reicht schon ein kurzer Weg, damit sich ein Gedanke löst. Bewegung ist ihre Art, nachzudenken.',
      rituals: [
        'Geh einen Weg, den du kennst, bewusst langsam. Achte auf drei Dinge, die dir bisher nicht aufgefallen sind.',
        'Nimm am nächsten Tag eine andere Strecke zum selben Ziel.',
        'Bleib am dritten Tag an einer Stelle des Weges einige Minuten stehen. Schreibe danach auf, was sich gezeigt hat, als du nicht weitergegangen bist.',
      ],
    },
    creator: {
      relation: [
        'In Beziehungen willst du etwas gemeinsam entstehen lassen. Ein Plan, ein Vorhaben, ein schön gedeckter Tisch: Du zeigst Zuneigung, indem du gestaltest.',
        'Nähe heißt für dich, zusammen an etwas zu bauen. Wenn dich ein Vorhaben packt, verschwindest du allerdings leicht darin. Von außen kann das wie Abwesenheit aussehen, auch wenn du es nicht so meinst. Lade Menschen in deine Werkstatt ein, statt die Tür zu schließen.',
      ],
      tensions: [
        'Zwischen Idee und Vollendung: Der Anfang beflügelt dich, das Fertigmachen kostet Kraft. Nicht jede Idee muss zu Ende gebracht werden, aber manche verdient es.',
        'Zwischen Anspruch und Freude: Du siehst genau, wie etwas sein könnte, und misst dein Werk daran. Erlaube dir Dinge, die einfach Spaß machen und nichts werden müssen.',
      ],
      complementDeep:
        'Mit dieser zweiten Stimme juckt es dich in den Fingern, sobald du eine Möglichkeit siehst. Verstehen genügt ihr nicht, sie möchte etwas machen. Gib ihr kleine Aufgaben, wenn die großen fehlen. Schon ein umgestelltes Regal stimmt sie zufrieden.',
      rituals: [
        'Nimm ein Blatt und zeichne oder schreibe zehn Minuten, ohne Ziel und ohne zu bewerten.',
        'Mach am nächsten Tag dort weiter, wo du aufgehört hast. Ändere nichts, füge nur hinzu.',
        'Gib dem Blatt am dritten Tag einen Titel. Zeig es einem Menschen, oder hänge es für eine Woche auf.',
      ],
    },
    sage: {
      relation: [
        'In Beziehungen hörst du zu, bevor du sprichst. Du urteilst nicht vorschnell, und das macht es leicht, dir etwas anzuvertrauen.',
        'Nähe entsteht für dich im Verstehen. Du möchtest wissen, wie ein Mensch denkt und was ihn geprägt hat. Schwer wird es, wenn jemand keinen Rat sucht, sondern nur Mitgefühl. Dann ist dein Dasein mehr wert als deine Einsicht.',
      ],
      tensions: [
        'Zwischen Verstehen und Fühlen: Du ordnest gern ein, was geschieht, und hältst es dir damit manchmal vom Leib. Ein Gefühl muss nicht erst verstanden sein, um da sein zu dürfen.',
        'Zwischen Rückzug und Teilhabe: Stille tut dir gut, und zu viel davon macht einsam. Dein Wissen wird lebendig, wenn du es teilst.',
      ],
      complementDeep:
        'Diese zweite Stimme bittet dich um einen Moment Abstand, bevor du handelst. Sie fragt, was hier eigentlich vor sich geht, und gibt sich mit der ersten Erklärung nicht zufrieden. Das schützt dich vor Übereilung. Vertraue ihr, wenn alles nach Eile aussieht.',
      rituals: [
        'Wähle einen Satz, der dir wichtig ist, aus einem Buch oder aus deinem Leben. Schreibe ihn von Hand ab.',
        'Lies den Satz an drei Tagen je einmal am Morgen. Lass ihn wirken, ohne ihn zu erklären.',
        'Schreibe am dritten Abend darunter, was der Satz dir heute sagt.',
      ],
    },
    renewer: {
      relation: [
        'In Beziehungen kannst du verzeihen und neu ansetzen. Ein Streit von gestern muss für dich heute nicht mehr gelten.',
        'Nähe heißt für dich, einander immer wieder frisch zu begegnen. Dabei gehst du manchmal schneller weiter, als es zu zweit möglich ist. Was für dich abgeschlossen ist, braucht vielleicht noch ein Gespräch. Bleib einen Moment länger beim Alten, bevor du die Seite umblätterst.',
      ],
      tensions: [
        'Zwischen Loslassen und Dranbleiben: Du spürst früh, wenn etwas vorbei ist. Manchmal ist es aber nur schwierig und nicht vorbei, und dann lohnt sich Geduld.',
        'Zwischen Abschied und Würdigung: Der Blick nach vorn fällt dir leicht. Ein Ende, das nicht gewürdigt wurde, meldet sich jedoch gern später wieder.',
      ],
      complementDeep:
        'Mit dieser zweiten Stimme weißt du, dass kaum etwas endgültig ist. Sie zeigt dir die Tür, wenn du dich festgefahren fühlst, und erinnert dich daran, dass du neu beginnen darfst. Nutze sie für kleine Neuanfänge im Alltag. Nicht jeder Wandel muss ein großer Schnitt sein.',
      rituals: [
        'Schreibe drei Dinge auf, die in der letzten Zeit zu Ende gegangen sind, große oder kleine.',
        'Schreibe zu jedem einen Satz des Dankes, auch wenn der Abschied schwer war.',
        'Notiere darunter einen kleinen Anfang für diese Woche. Fang noch heute damit an.',
      ],
    },
  },
  {
    'seeker.seeker': {
      title: 'Zwei offene Fragen',
      lead: 'Zwei Fragende halten ein Gespräch selten für beendet. Zwischen euch darf vieles offen bleiben, und gerade das fühlt sich oft nach Freiheit an.',
      gift: 'Ihr könnt gemeinsam staunen, ohne dass jemand recht behalten muss.',
      friction: 'Wenn beide weiterziehen wollen, bleibt leicht ungeklärt, was eigentlich gelten soll.',
      question: 'Welche Frage würdest du gern einmal gemeinsam zu Ende gehen?',
    },
    'seeker.guardian': {
      title: 'Frage und Halt',
      lead: 'Neugier trifft hier auf Verlässlichkeit. Das eine Muster öffnet Türen, das andere sorgt dafür, dass es ein Zuhause gibt, in das man zurückkehren kann.',
      gift: 'Aus dieser Mischung entsteht Mut mit Boden: Neues lässt sich wagen, weil etwas Festes bleibt.',
      friction: 'Schwierig wird es, wenn Offenheit wie Unruhe wirkt und Beständigkeit wie Enge.',
      question: 'Wo tut dir gerade Halt gut, und wo eine neue Frage?',
    },
    'seeker.visionary': {
      title: 'Suchen und Ahnen',
      lead: 'Fragen und Ahnungen ergänzen sich wie Lampe und Dämmerlicht. Die eine Seite will benennen, die andere spürt schon eine Richtung.',
      gift: 'Gemeinsam findet ihr Worte für Dinge, die sonst im Ungefähren blieben.',
      friction: 'Reibung entsteht, wenn zu viel Nachfragen ein zartes Gefühl zerredet.',
      question: 'Welche Ahnung verdient zuerst Stille und erst danach eine Frage?',
    },
    'seeker.alchemist': {
      title: 'Frage und Wandlung',
      lead: 'Hier begegnet Neugier der Bereitschaft, Schweres anzufassen. Fragen bekommen Tiefe, und Wandlung bekommt eine Richtung.',
      gift: 'Ihr könnt einander helfen, hinter eine Schwierigkeit zu schauen, statt um sie herumzugehen.',
      friction: 'Anstrengend wird es, wenn alles Bedeutung haben soll und nichts einfach leicht sein darf.',
      question: 'Was dürfte zwischen euch heute einfach leicht bleiben?',
    },
    'seeker.wanderer': {
      title: 'Zwei, die losgehen',
      lead: 'Neugier und Bewegung zünden einander an. Kaum ist eine Frage gestellt, liegt schon ein Weg vor euch.',
      gift: 'Mit dieser Verbindung wird die Welt größer, und kaum ein Tag gleicht dem anderen.',
      friction: 'Offen bleibt dabei leicht, wo ihr ankommt und wer sich um das Bleiben kümmert.',
      question: 'Welcher Ort oder welche Gewohnheit könnte euer gemeinsamer Rastplatz sein?',
    },
    'seeker.creator': {
      title: 'Frage und Form',
      lead: 'Die eine Seite fragt, die andere baut. So wird aus einem losen Einfall etwas, das man anfassen kann.',
      gift: 'Ideen bleiben bei euch nicht in der Luft hängen, und Werke bleiben nicht ohne Sinn.',
      friction: 'Es hakt, wenn die nächste Frage schon kommt, bevor das Angefangene fertig ist.',
      question: 'Welche Idee verdient es, erst einmal fertig zu werden?',
    },
    'seeker.sage': {
      title: 'Fragen und Verstehen',
      lead: 'Neugier findet hier ein ruhiges Gegenüber. Fragen werden nicht abgewehrt, sondern gewogen.',
      gift: 'Zusammen wächst Wissen, das lebendig bleibt, weil es immer wieder befragt wird.',
      friction: 'Eng wird es, wenn Gespräche nur noch im Kopf stattfinden und das Herz draußen wartet.',
      question: 'Was möchtest du nicht verstehen, sondern einfach erzählen?',
    },
    'seeker.renewer': {
      title: 'Aufbruch auf Aufbruch',
      lead: 'Wer fragt und wer neu beginnt, schaut in dieselbe Richtung: nach vorn. Altes hält euch selten lange fest.',
      gift: 'Diese Verbindung macht es leicht, etwas hinter sich zu lassen und frisch anzusetzen.',
      friction: 'Übersehen wird dabei manchmal, was das Vergangene noch zu sagen hätte.',
      question: 'Was aus der letzten Zeit möchtest du mitnehmen, bevor du weitergehst?',
    },
    'guardian.guardian': {
      title: 'Doppelter Halt',
      lead: 'Zwei, die gut für andere sorgen, bauen schnell ein sicheres Nest. Verlässlichkeit ist hier keine Frage, sondern Grundton.',
      gift: 'In dieser Verbindung darf man sich fallen lassen und weiß, dass jemand da ist.',
      friction: 'Unausgesprochen bleibt leicht, wer selbst gerade etwas braucht, weil beide lieber geben.',
      question: 'Worum könntest du heute bitten, statt es zu geben?',
    },
    'guardian.visionary': {
      title: 'Halt und Ahnung',
      lead: 'Feines Gespür findet hier einen geschützten Raum. Was nur geahnt ist, darf erst einmal da sein, ohne erklärt zu werden.',
      gift: 'Die eine Seite schenkt Sicherheit, die andere Tiefe, und beides ergänzt sich gut.',
      friction: 'Mühsam wird es, wenn Fürsorge festhalten will, was sich gerade erst zeigen möchte.',
      question: 'Welches Gefühl braucht bei dir eher Raum als Schutz?',
    },
    'guardian.alchemist': {
      title: 'Bewahren und Verwandeln',
      lead: 'Das eine Muster hält, das andere verändert. Zwischen diesen Polen entsteht die Frage, was bleiben soll und was sich wandeln darf.',
      gift: 'Veränderung geschieht hier behutsam, und Beständigkeit bleibt beweglich.',
      friction: 'Es reibt, wenn Wandel wie Bedrohung wirkt oder Schutz wie Stillstand.',
      question: 'Was soll bleiben, gerade weil sich anderes ändert?',
    },
    'guardian.wanderer': {
      title: 'Zuhause und Weite',
      lead: 'Hier begegnen sich Bleiben und Gehen. Das klingt nach Gegensatz, und doch braucht jede Reise einen Ort, von dem sie ausgeht.',
      gift: 'Die Weite bekommt ein Zuhause, und das Zuhause bekommt frische Luft.',
      friction: 'Schwer wird es, wenn Nähe als Leine erlebt wird und Freiheit als Abschied.',
      question: 'Wie viel Weite und wie viel Zuhause brauchst du in dieser Woche?',
    },
    'guardian.creator': {
      title: 'Raum für Werke',
      lead: 'Gestalten braucht einen Boden, und hier ist er da. Aus Fürsorge und Schaffenskraft wird etwas, das Bestand hat.',
      gift: 'Ideen finden in dieser Verbindung Zeit, Ruhe und Rückhalt.',
      friction: 'Übersehen wird leicht, dass auch die sorgende Seite eigene Ideen hat.',
      question: 'Welches eigene Vorhaben stellst du gerade zurück?',
    },
    'guardian.sage': {
      title: 'Ruhe und Rat',
      lead: 'Zwei ruhige Muster treffen aufeinander. Verlässlichkeit und Verstehen ergeben eine Verbindung, die wenig Lärm braucht.',
      gift: 'Vieles wird in dieser Verbindung einfacher, weil niemand etwas beweisen muss.',
      friction: 'Bewegung fehlt manchmal, denn beide Muster warten gern ab, bis jemand anders den ersten Schritt macht.',
      question: 'Welchen kleinen ersten Schritt könntest du selbst machen?',
    },
    'guardian.renewer': {
      title: 'Halten und Loslassen',
      lead: 'Bewahren trifft auf Neubeginn. Die Spannung zwischen beidem ist kein Fehler, sondern das Thema dieser Verbindung.',
      gift: 'Ihr könnt voneinander lernen, wann Festhalten trägt und wann Loslassen befreit.',
      friction: 'Verletzend wird es, wenn Neues wie Verrat am Alten aussieht.',
      question: 'Was darf gehen, ohne dass etwas Wichtiges fehlt?',
    },
    'visionary.visionary': {
      title: 'Zwei feine Antennen',
      lead: 'Vieles versteht sich hier ohne Worte. Stimmungen wandern zwischen euch hin und her, oft schneller als Gedanken.',
      gift: 'Selten fühlt man sich so mühelos gesehen wie in dieser Verbindung.',
      friction: 'Ungeprüfte Ahnungen können sich gegenseitig verstärken, bis niemand mehr nachfragt.',
      question: 'Welche Ahnung könntest du heute aussprechen und prüfen lassen?',
    },
    'visionary.alchemist': {
      title: 'Ahnen und Wandeln',
      lead: 'Tiefe trifft auf Tiefe. Die eine Seite spürt, was sich zeigen will, die andere weiß, wie man damit arbeitet.',
      gift: 'Aus einem vagen Gefühl kann in dieser Verbindung echte Veränderung werden.',
      friction: 'Leichtigkeit kommt dabei manchmal zu kurz, weil alles bedeutsam erscheint.',
      question: 'Was würde euch beiden einfach Freude machen?',
    },
    'visionary.wanderer': {
      title: 'Innere und äußere Wege',
      lead: 'Das eine Muster reist nach innen, das andere nach außen. Beide kommen mit Bildern zurück, die sich zu teilen lohnen.',
      gift: 'Unterwegs wird mehr wahrgenommen, und im Stillen wird mehr erlebt.',
      friction: 'Tempo ist die Hürde: Der eine Rhythmus braucht Pausen, der andere Strecke.',
      question: 'Welches Tempo passt heute zu dir?',
    },
    'visionary.creator': {
      title: 'Bild und Werk',
      lead: 'Aus Ahnungen werden hier Formen. Was die eine Seite innerlich sieht, kann die andere sichtbar machen.',
      gift: 'Diese Verbindung bringt Dinge hervor, die Sinn und Schönheit zugleich haben.',
      friction: 'Empfindlich wird es, wenn ein inneres Bild zu früh in eine feste Form gedrängt wird.',
      question: 'Welche Idee braucht noch Zeit, bevor sie Gestalt annimmt?',
    },
    'visionary.sage': {
      title: 'Gespür und Einsicht',
      lead: 'Ahnung und Verstehen schauen von zwei Seiten auf dasselbe. Gefühl liefert den Hinweis, Nachdenken die Ordnung.',
      gift: 'Zusammen entsteht ein Urteil, das weder kalt noch verschwommen ist.',
      friction: 'Streit gibt es, wenn ein Gefühl erst gelten darf, sobald es begründet ist.',
      question: 'Wo vertraust du eher deinem Gespür, wo eher deinem Verstand?',
    },
    'visionary.renewer': {
      title: 'Gespür und Neubeginn',
      lead: 'Wer Veränderungen früh spürt und wer gern neu beginnt, erkennt Wendepunkte schnell. Übergänge sind euer gemeinsames Gelände.',
      gift: 'Ihr merkt rechtzeitig, wann etwas zu Ende geht, und findet einen guten Anfang danach.',
      friction: 'Unruhig wird es, wenn jede Stimmung schon als Zeichen für einen Neustart gilt.',
      question: 'Was ist gerade nur eine Stimmung, und was ein echter Wendepunkt?',
    },
    'alchemist.alchemist': {
      title: 'Doppelte Tiefe',
      lead: 'Zwei, die Schweres nicht scheuen, kommen schnell zum Wesentlichen. Oberfläche hält sich zwischen euch selten lange.',
      gift: 'Hier darf alles auf den Tisch, auch das, was anderswo keinen Platz hat.',
      friction: 'Erschöpfend wird es, wenn jede Begegnung zur Arbeit an sich selbst gerät.',
      question: 'Wann hast du mit diesem Menschen zuletzt einfach gelacht?',
    },
    'alchemist.wanderer': {
      title: 'Wandlung unterwegs',
      lead: 'Veränderung innen und Bewegung außen gehören hier zusammen. Ein Ortswechsel bringt oft in Gang, was im Inneren schon bereitlag.',
      gift: 'Festgefahrenes löst sich in dieser Verbindung leichter, weil immer etwas in Bewegung ist.',
      friction: 'Flüchtig wird es, wenn Weitergehen das Durcharbeiten ersetzt.',
      question: 'Was würde sich zeigen, wenn du diesmal bleibst, statt weiterzugehen?',
    },
    'alchemist.creator': {
      title: 'Stoff und Gestalt',
      lead: 'Die eine Seite verwandelt, die andere formt. Aus Erfahrung, auch aus schwerer, wird hier etwas, das man zeigen kann.',
      gift: 'Schmerz bleibt nicht stumm, er findet einen Ausdruck.',
      friction: 'Heikel wird es, wenn ein Werk fertig sein soll, bevor die Wandlung abgeschlossen ist.',
      question: 'Was in dir ist noch im Werden und braucht keinen Abschluss?',
    },
    'alchemist.sage': {
      title: 'Erfahrung und Einsicht',
      lead: 'Wandlung liefert die Erfahrung, Verstehen die Worte dafür. So wird aus dem, was geschehen ist, etwas, das man weitergeben kann.',
      gift: 'Krisen bekommen in dieser Verbindung nachträglich einen Sinn, ohne schöngeredet zu werden.',
      friction: 'Distanz entsteht, wenn die eine Seite noch mitten im Gefühl ist und die andere es schon einordnet.',
      question: 'Brauchst du gerade Verständnis oder eine Erklärung?',
    },
    'alchemist.renewer': {
      title: 'Ende und Anfang',
      lead: 'Verwandeln und neu beginnen sind zwei Hälften derselben Bewegung. Was die eine Seite abschließt, eröffnet die andere.',
      gift: 'Kaum eine Verbindung kommt so gut durch Umbrüche wie diese.',
      friction: 'Ruhe fehlt, wenn auf jede Wandlung sofort der nächste Anfang folgt.',
      question: 'Was möchte erst ausklingen, bevor etwas Neues beginnt?',
    },
    'wanderer.wanderer': {
      title: 'Zwei auf dem Weg',
      lead: 'Bewegung ist eure gemeinsame Sprache. Pläne dürfen sich ändern, und ein Umweg gilt als Gewinn.',
      gift: 'Mit dieser Verbindung fühlt sich Freiheit nicht einsam an.',
      friction: 'Fraglich bleibt, wer den Faden hält, wenn beide gleichzeitig losziehen.',
      question: 'Was verbindet euch auch dann, wenn jeder eigene Wege geht?',
    },
    'wanderer.creator': {
      title: 'Weg und Werk',
      lead: 'Eindrücke von unterwegs werden hier zu Material. Die eine Seite sammelt, die andere baut daraus etwas.',
      gift: 'Erlebtes verfliegt nicht, es bekommt eine Form, die bleibt.',
      friction: 'Knirschen kann es, weil ein Werk Sitzfleisch verlangt und der Weg weiterruft.',
      question: 'Was aus deinen letzten Wegen möchtest du festhalten?',
    },
    'wanderer.sage': {
      title: 'Erfahren und Verstehen',
      lead: 'Ein Muster lernt im Gehen, das andere im Stillwerden. Beide suchen dasselbe: begreifen, wie die Dinge zusammenhängen.',
      gift: 'Erfahrung bekommt Tiefe, und Wissen bekommt Bodenkontakt.',
      friction: 'Ungeduld meldet sich, wenn die eine Seite schon los will und die andere noch nachdenkt.',
      question: 'Was hast du zuletzt nur verstanden, weil du es ausprobiert hast?',
    },
    'wanderer.renewer': {
      title: 'Immer wieder neu',
      lead: 'Weite und Neubeginn machen diese Verbindung leicht und schnell. Stillstand ist hier kaum zu befürchten.',
      gift: 'Neue Kapitel beginnen in dieser Verbindung ohne großes Zögern.',
      friction: 'Tiefe braucht Zeit, und die fehlt, wenn ständig etwas Neues lockt.',
      question: 'Was würde wachsen, wenn du noch eine Weile dabeibleibst?',
    },
    'creator.creator': {
      title: 'Zwei Werkstätten',
      lead: 'Zwei Schaffende stecken einander an. Aus einem Einfall werden schnell drei, und der Tisch ist nie leer.',
      gift: 'Hier wird verstanden, warum ein Vorhaben manchmal wichtiger ist als der Feierabend.',
      friction: 'Vergleich schleicht sich leicht ein, wenn zwei Werke nebeneinander entstehen.',
      question: 'Was ließe sich zusammen bauen, statt nebeneinander?',
    },
    'creator.sage': {
      title: 'Werk und Maß',
      lead: 'Gestaltungskraft trifft auf ein prüfendes, ruhiges Auge. Ideen werden hier nicht gebremst, sondern geklärt.',
      gift: 'Was entsteht, hat Hand und Fuß, weil Begeisterung und Überlegung zusammenarbeiten.',
      friction: 'Kränkend wirkt es, wenn eine Rückmeldung kommt, bevor die Idee laufen gelernt hat.',
      question: 'Welche Idee braucht gerade Zuspruch und welche einen klaren Blick?',
    },
    'creator.renewer': {
      title: 'Neues in die Welt',
      lead: 'Schaffen und neu beginnen sind verwandt. Beide Muster lieben den Moment, in dem etwas zum ersten Mal da ist.',
      gift: 'Anfänge gelingen in dieser Verbindung mit Schwung und Zuversicht.',
      friction: 'Die Mühe der Mitte, wenn ein Vorhaben zäh wird, liegt keinem der beiden Muster besonders.',
      question: 'Welches angefangene Vorhaben verdient einen zweiten Anlauf?',
    },
    'sage.sage': {
      title: 'Zwei stille Lampen',
      lead: 'Gespräche zwischen euch gehen schnell in die Tiefe und lassen sich Zeit. Schweigen ist hier kein Problem, sondern Teil des Gesprächs.',
      gift: 'Selten wird so gründlich und so ruhig miteinander nachgedacht.',
      friction: 'Gefühle geraten leicht an den Rand, wenn Verstehen wichtiger wird als Zeigen.',
      question: 'Was fühlst du gerade, ganz ohne Erklärung?',
    },
    'sage.renewer': {
      title: 'Rückblick und Aufbruch',
      lead: 'Verstehen schaut gern zurück, Neubeginn nach vorn. Zusammen ergibt das einen ganzen Blick auf die Zeit.',
      gift: 'Neuanfänge werden klüger, und Einsichten bleiben nicht folgenlos.',
      friction: 'Es stockt, wenn die eine Seite noch auswertet und die andere schon unterwegs ist.',
      question: 'Welche Einsicht wartet darauf, endlich etwas zu verändern?',
    },
    'renewer.renewer': {
      title: 'Zwei neue Seiten',
      lead: 'Zwei, die gern frisch beginnen, geben einander immer wieder eine neue Chance. Nachtragen fällt hier schwer.',
      gift: 'Fehler dürfen vorbei sein, und Zuversicht kehrt schnell zurück.',
      friction: 'Wiederholungen bleiben unbemerkt, wenn auf jedes Stolpern gleich ein Neustart folgt.',
      question: 'Welches Muster möchtest du diesmal ansehen, bevor du neu beginnst?',
    },
  },
  {
    challengeDeep: {
      1: 'Die Schattenseite der Eins ist traditionell der Alleingang. Wer früh den eigenen Weg kennt, wartet ungern auf andere und hält Hilfe leicht für eine Bremse. Achte auf Momente, in denen du schneller entscheidest, als du zuhörst. Ein Anfang, den andere mittragen, verliert nichts von seiner Kraft.',
      2: 'Die Zwei gilt traditionell als Zahl des Feingefühls, und genau darin liegt ihre Aufgabe. Wer Stimmungen so genau wahrnimmt, stellt die eigene leicht zurück, bis kaum noch zu spüren ist, was man selbst möchte. Übe, einen Wunsch auszusprechen, bevor du weißt, wie er ankommt. Klarheit ist in einer Verbindung kein Bruch, sie gibt ihr Boden.',
      3: 'Bei der Drei liegt die Herausforderung traditionell in der Fülle. Vieles lockt gleichzeitig, und Leichtigkeit kann zu einem Mantel werden, unter dem Ernstes verschwindet. Bleib bei einer Sache einen Schritt länger, als es bequem ist. Was du zu Ende bringst, zeigt mehr von dir als zehn gute Anfänge.',
      4: 'Die Vier steht traditionell für Ordnung, und ihre Aufgabe beginnt dort, wo Ordnung eng wird. Pläne geben Halt, aber sie können auch verhindern, dass etwas Unerwartetes Platz findet. Prüfe ab und zu, welche Regel dir noch dient und welche nur noch Gewohnheit ist. Ein Fundament ist dafür da, dass darauf gelebt wird.',
      5: 'Die Fünf gilt traditionell als Zahl der Freiheit, und ihre Aufgabe ist das Bleiben. Wenn es schwierig wird, liegt der nächste Aufbruch oft näher als das Gespräch. Frag dich an solchen Stellen, wovon du weggehst und wohin. Freiheit zeigt sich auch darin, etwas zu wählen und dabeizubleiben.',
      6: 'Bei der Sechs liegt die Aufgabe traditionell im Maß der Fürsorge. Wer gern für andere da ist, übernimmt leicht mehr, als gut ist, und fühlt sich verantwortlich für Dinge, die anderen gehören. Unterscheide zwischen Helfen und Abnehmen. Manche Unterstützung besteht darin, jemandem etwas zuzutrauen.',
      7: 'Die Sieben steht traditionell für die Tiefe, und ihre Herausforderung ist der Rückzug. Im eigenen Kopf ist es sicher, aber eine Erkenntnis, die niemand hört, bleibt halb. Teile einen Gedanken, bevor er fertig ist. Vertrauen wächst, wenn andere auch deine offenen Fragen sehen dürfen.',
      8: 'Die Acht gilt traditionell als Zahl der Wirksamkeit, und ihre Aufgabe ist das Maß. Leistung trägt weit, kann aber zum einzigen Maßstab für den eigenen Wert werden. Achte darauf, wie du mit dir sprichst, wenn etwas nicht gelingt. Stärke zeigt sich auch darin, etwas ruhen zu lassen.',
      9: 'Bei der Neun liegt die Herausforderung traditionell im Loslassen. Wer das große Ganze sieht, hält an alten Geschichten manchmal länger fest, als sie tragen, aus Treue oder aus Mitgefühl. Frag dich, was wirklich noch deins ist. Ein Abschluss macht nichts ungeschehen, er macht Platz.',
      11: 'Die Elf gilt traditionell als Zahl der feinen Wahrnehmung, und ihre Aufgabe ist die Erdung. Viele Eindrücke kommen gleichzeitig an, und innere Bilder können stärker wirken als das, was vor dir liegt. Gib einer Eingebung eine kleine, greifbare Form, etwa einen Satz oder eine Skizze. So wird aus Unruhe etwas, womit du arbeiten kannst.',
      22: 'Die Zweiundzwanzig steht traditionell für das große Bauen, und ihre Herausforderung ist das Gewicht des Anspruchs. Wenn das Vorhaben riesig ist, wirkt jeder kleine Schritt zu klein. Miss einen Tag an dem Stein, den du gesetzt hast, und nicht am fertigen Haus. Große Pläne gelingen in Etappen und mit anderen.',
      33: 'Bei der Dreiunddreißig liegt die Aufgabe traditionell in der Grenze des Gebens. Mitgefühl kennt kein natürliches Ende, und so wird das Wohl anderer leicht zur eigenen Pflicht. Achte auf Erschöpfung als ehrliches Signal. Wer gut für sich sorgt, hat länger etwas zu geben.',
    },
    yearArc: {
      1: 'Traditionell färbt das Jahr Eins jeden seiner Monate mit der Frage nach dem Anfang. Ein Monat der Ordnung zeigt dann, welches Fundament das Neue braucht, ein Monat der Stille prüft die Richtung. Lies die Monate als Stationen eines Aufbruchs, die aufeinander aufbauen.',
      2: 'Im Jahr Zwei stehen traditionell alle Monate im Zeichen von Geduld und Verbindung. Auch ein tatkräftiger Monat fragt dann eher nach dem Miteinander als nach dem Alleingang. Lies die Monate als Gespräch, in dem mal du sprichst und mal zuhörst.',
      3: 'Das Jahr Drei gibt traditionell jedem Monat etwas Spielerisches mit. Ein Monat der Ordnung hilft dann, einer Idee Form zu geben, ein Monat des Abschlusses räumt die Bühne für Neues frei. Lies die Monate als Skizzen, von denen einige zu Bildern werden dürfen.',
      4: 'Im Jahr Vier fragt traditionell jeder Monat nach dem, was trägt. Selbst ein bewegter Monat prüft dann, ob das Fundament die Veränderung aushält. Lies die Monate wie Lagen einer Mauer: Jede ruht auf der vorigen, und keine muss allein das Haus sein.',
      5: 'Das Jahr Fünf bringt traditionell Bewegung in alle Monate. Ein stiller Monat ist dann eine Rast unterwegs, ein Monat der Fürsorge erinnert daran, wer dich auf dem Weg begleitet. Lies die Monate als Etappen einer Reise, deren Ziel sich unterwegs klärt.',
      6: 'Im Jahr Sechs steht traditionell jeder Monat im Licht von Fürsorge und Verantwortung. Ein Monat der Anfänge fragt dann, wem dein Neubeginn guttut, ein Monat der Tatkraft, für wen du dich einsetzt. Lies die Monate als Jahreskreis eines Hauses, in dem auch du wohnst.',
      7: 'Das Jahr Sieben gibt traditionell allen Monaten eine nachdenkliche Farbe. Selbst ein geselliger Monat lässt dann Raum für die Frage dahinter. Lies die Monate als Kapitel eines Buches, das du langsam liest und in dem die Randnotizen zählen.',
      8: 'Im Jahr Acht fragt traditionell jeder Monat nach Wirkung und Maß. Ein Monat der Geduld zeigt dann, wo Kraft durch Warten wächst, ein Monat der Freude, wofür sich der Einsatz lohnt. Lies die Monate als Arbeitsgänge eines Vorhabens, zu dem auch die Pausen gehören.',
      9: 'Das Jahr Neun legt traditionell über jeden Monat die Frage, was abgeschlossen werden darf. Ein Monat der Anfänge bereitet dann eher vor, als dass er schon beginnt. Lies die Monate als Aufräumen Raum für Raum, bis am Ende Platz für einen neuen Kreis ist.',
    },
  },
);
