/**
 * Modul minor-coins, Deutsch (KA3): die Münzen, Stufe 1. Je Karte Essenz, drei Schlagworte, die acht
 * Rollen der Legungen und „Was das Bild zeigt“. Bedeutungen nach der Überlieferung (Rider-Waite-Smith),
 * beschrieben wird das gemalte Bild dieses Decks: keine Menschen, nur Gegenstände, Orte, Tiere und
 * Spuren. Keine Geld- oder Anlageratschläge: Münzen stehen für Boden, Körper, Arbeit und Wert.
 */
import { minorTable } from './minor-tables.ts';
import type { TextTable } from './registry.ts';

export const texts: TextTable = minorTable('coins', {
  '01': {
    essence: 'Ein greifbarer Anfang: eine Chance, die Boden unter den Füßen hat.',
    keywords: 'Chance · Boden · Gedeihen',
    roles: {
      situation: 'Eine konkrete Möglichkeit liegt vor dir, ganz handfest und erreichbar.',
      challenge: 'Eine gute Gelegenheit nützt wenig, wenn sie nur bewundert und nie aufgehoben wird.',
      impulse: 'Tu heute einen praktischen Schritt, der einer guten Idee Boden gibt.',
      light: 'Du kannst Chancen erkennen und ihnen eine Form geben. Was du anfängst, darf wachsen.',
      shadow: 'Sicherheit kann so wichtig werden, dass kein Wagnis mehr Platz hat. Was würdest du säen, wenn du keine Garantie bräuchtest?',
      root: 'Ein solider Boden, den du dir geschaffen hast, macht diesen Anfang möglich.',
      possibility: 'Durch den Bogen führt ein Weg, auf dem etwas Beständiges entstehen könnte.',
      bridge: 'Das Ass der Münzen verbindet Idee und Wirklichkeit. Die Münze liegt im Gras, der Weg führt weiter.',
    },
    image:
      'Eine große goldene Münze mit einem Stern liegt im leuchtenden Gras. Hinter ihr wölbt sich ein Bogen aus dichtem Grün, durch den ein Weg zu fernen Bergen führt. Weiße Lilien blühen zu beiden Seiten.',
  },
  '02': {
    essence: 'Im Gleichgewicht bleiben, während sich vieles bewegt.',
    keywords: 'Balance · Wendigkeit · Jonglieren',
    roles: {
      situation: 'Mehrere Aufgaben wollen gleichzeitig gehalten werden, und du jonglierst.',
      challenge: 'Wer alles in der Luft hält, kommt selten zur Ruhe.',
      impulse: 'Entscheide, welche zwei Dinge heute Vorrang haben, und lass den Rest kurz liegen.',
      light: 'Du bist beweglich und findest auch in unruhigen Zeiten einen Rhythmus.',
      shadow: 'Ständiges Ausbalancieren kann davon ablenken, dass etwas grundsätzlich zu viel ist. Was dürfte ganz wegfallen?',
      root: 'Erfahrungen mit wechselnden Anforderungen haben dich gewandt gemacht.',
      possibility: 'Wenn du den Wellen mit Leichtigkeit begegnest, könnte sich ein guter Takt einstellen.',
      bridge: 'Die Zwei verbindet Bewegung und Halt. Das Band schwingt, und doch bleiben beide Münzen darin.',
    },
    image:
      'Zwei goldene Münzen schweben in den Schlaufen eines grünen Bandes, das eine liegende Acht bildet. Darunter wogt ein bewegtes Meer, auf dem zwei kleine Segelschiffe auf und ab tanzen. Der Himmel leuchtet rosa.',
  },
  '03': {
    essence: 'Gemeinsam bauen: Können, Plan und Zusammenarbeit.',
    keywords: 'Handwerk · Zusammenarbeit · Können',
    roles: {
      situation: 'Ein Vorhaben gelingt gerade durch Zusammenarbeit und gutes Handwerk.',
      challenge: 'Wer alles allein können will, verpasst, was andere beitragen könnten.',
      impulse: 'Hol dir Rat oder Mitwirkung von jemandem, der etwas kann, was dir fehlt.',
      light: 'Deine Fähigkeiten werden gesehen und gebraucht. Gemeinsam entsteht etwas, das Bestand hat.',
      shadow: 'Perfektionismus kann ein Werk ewig im Gerüst stehen lassen. Wann ist es gut genug, um weiterzugehen?',
      root: 'Geduldiges Lernen und frühere Arbeit sind das Fundament dieses Baus.',
      possibility: 'Aus einem gemeinsamen Plan könnte etwas wachsen, auf das alle stolz sind.',
      bridge: 'Die Drei verbindet Plan und Ausführung. Auf der Werkbank liegen Entwurf und Werkzeug nebeneinander.',
    },
    image:
      'Ein steinerner Spitzbogen ist noch von hölzernem Gerüst umgeben, drei Münzen sind in seine Steine eingelassen. Davor steht eine Werkbank mit Holzhammer, Meißel und einem ausgerollten Bauplan. Dahinter liegen bewaldete Hügel unter einem hellen Himmel.',
  },
  '04': {
    essence: 'Festhalten: Sicherheit, die auch einengen kann.',
    keywords: 'Sicherheit · Festhalten · Kontrolle',
    roles: {
      situation: 'Du hältst gerade fest an dem, was du hast, an Besitz, Gewohnheiten oder Plänen.',
      challenge: 'Wer zu fest hält, lässt auch nichts Neues herein.',
      impulse: 'Lockere den Griff an einer Stelle und schau, was dann geschieht.',
      light: 'Du weißt, was dir wichtig ist, und schützt es. Gute Grenzen geben Halt.',
      shadow: 'Die Angst, etwas zu verlieren, kann eine Truhe zum Gefängnis machen. Was bewahrst du, und was bewahrt dich?',
      root: 'Eine Zeit des Mangels oder der Unsicherheit hat dich vorsichtig gemacht.',
      possibility: 'Mit etwas mehr Offenheit könnte aus Sicherheit Großzügigkeit werden.',
      bridge: 'Die Vier verbindet Bewahren und Teilen. Die Stadt dahinter lebt vom Austausch.',
    },
    image:
      'Eine schwere Holztruhe mit eisernen Beschlägen und Schloss steht auf einer alten Steinmauer. Eine Münze liegt auf dem Deckel, zwei lehnen an den Seiten, eine vierte liegt davor. Im Hintergrund leuchten die Fenster einer Stadt in der Dämmerung.',
  },
  '05': {
    essence: 'Mangel und Kälte und ein Licht, das ganz in der Nähe brennt.',
    keywords: 'Mangel · Ausgeschlossensein · Hilfe',
    roles: {
      situation: 'Du fühlst dich gerade bedürftig, draußen oder vom Glück verlassen.',
      challenge: 'In der Kälte fällt es schwer, das Licht im Fenster zu bemerken.',
      impulse: 'Bitte um Hilfe, auch wenn es dich Überwindung kostet.',
      light: 'Wer Mangel kennt, schätzt Wärme umso mehr. Du weißt, was wirklich zählt.',
      shadow: 'Stolz oder Scham können vor einer Tür stehen lassen, die offen wäre. Wo dürftest du anklopfen?',
      root: 'Eine harte Zeit, finanziell, körperlich oder seelisch, wirkt noch nach.',
      possibility: 'Ganz in der Nähe könnte Unterstützung warten, sobald du dich zeigst.',
      bridge: 'Die Fünf verbindet Not und Zuflucht. Das Fenster leuchtet in dieselbe Nacht.',
    },
    image:
      'An einer verschneiten Steinmauer leuchtet ein Fenster warm in der Nacht, fünf Münzen sind in sein Glas eingesetzt. Eine hölzerne Krücke lehnt an der Wand. Fußspuren führen durch den Schnee am Fenster vorbei.',
  },
  '06': {
    essence: 'Geben und Nehmen im Gleichgewicht.',
    keywords: 'Großzügigkeit · Ausgleich · Teilen',
    roles: {
      situation: 'Es geht gerade um Geben und Empfangen, um Hilfe und um Ausgleich.',
      challenge: 'Großzügigkeit kann zu Abhängigkeit werden, wenn das Gleichgewicht fehlt.',
      impulse: 'Gib etwas weiter, oder nimm Hilfe an, ohne dich klein zu fühlen.',
      light: 'Du kannst teilen, was du hast, und auch annehmen, was dir geschenkt wird.',
      shadow: 'Wer immer gibt, behält auch Macht. Darfst du selbst einmal die leere Schale sein?',
      root: 'Erfahrungen mit Unterstützung, gegeben oder empfangen, prägen deinen Umgang mit Fülle.',
      possibility: 'Ein fairer Austausch könnte eine Beziehung oder Lage ins Lot bringen.',
      bridge: 'Die Sechs verbindet Fülle und Bedürfnis. Die Waage hängt über der leeren Schale.',
    },
    image:
      'Eine Waage hängt an einem waagerechten Ast mit Weinlaub, in jeder Schale liegen drei Münzen. Darunter steht eine leere Holzschale auf einem Steinsims. Hinter allem leuchtet ein warmer Abendhimmel.',
  },
  '07': {
    essence: 'Geduldig sein mit dem, was wächst.',
    keywords: 'Geduld · Wachstum · Zwischenbilanz',
    roles: {
      situation: 'Du hast viel gesät und gepflegt, und nun hältst du inne, um zu sehen, was gewachsen ist.',
      challenge: 'Ungeduld lässt Früchte kleiner wirken, als sie sind.',
      impulse: 'Zieh eine ehrliche Zwischenbilanz: Was gedeiht, was braucht noch Zeit?',
      light: 'Du kannst warten, ohne aufzugeben. Langfristiges Denken ist eine Stärke.',
      shadow: 'Endloses Abwägen kann die Ernte verschieben. Was ist schon reif?',
      root: 'Ausdauernde Arbeit über lange Zeit hat diese Früchte möglich gemacht.',
      possibility: 'Mit etwas Geduld könnte sich zeigen, dass sich die Mühe gelohnt hat.',
      bridge: 'Die Sieben verbindet Arbeit und Warten. Die Hacke lehnt am Baum, bereit für morgen.',
    },
    image:
      'Ein junger, kräftiger Baum mit Weinlaub trägt sieben goldene Münzen wie Früchte. An seinem Stamm lehnt eine Hacke. Hinter ihm erstreckt sich ein bestelltes Feld im Abendlicht.',
  },
  '08': {
    essence: 'Hingabe an das Handwerk: Übung, Sorgfalt, Meisterschaft.',
    keywords: 'Fleiß · Sorgfalt · Übung',
    roles: {
      situation: 'Du arbeitest Schritt für Schritt an etwas, und dein Können wächst dabei.',
      challenge: 'Wiederholung kann eintönig werden, wenn du das Ziel aus den Augen verlierst.',
      impulse: 'Widme einer Sache heute volle Aufmerksamkeit, so gut du kannst.',
      light: 'Deine Sorgfalt zeigt sich im Detail. Mit jeder Münze wächst dein Können.',
      shadow: 'Fleiß kann zur Flucht vor allem anderen werden. Wofür arbeitest du eigentlich so hart?',
      root: 'Geduldige Übung über lange Zeit hat dein Können geformt.',
      possibility: 'Wenn du dranbleibst, könnte aus Fertigkeit echte Meisterschaft werden.',
      bridge: 'Die Acht verbindet Arbeit und Sinn. Die fertigen Münzen hängen am Pfosten, eine liegt noch auf der Bank.',
    },
    image:
      'Unter einem schlichten Vordach mit Ziegeln steht eine Werkbank mit Hammer und Meißel. Sechs fertige Münzen hängen untereinander am Holzpfosten, eine siebte liegt in Arbeit auf der Bank, eine achte lehnt am Tischbein. In der Ferne liegt eine Stadt auf einem Hügel.',
  },
  '09': {
    essence: 'Selbstständigkeit und die Früchte eigener Arbeit genießen.',
    keywords: 'Selbstständigkeit · Genuss · Eleganz',
    roles: {
      situation: 'Du erntest, was du aufgebaut hast, und darfst es in Ruhe genießen.',
      challenge: 'Unabhängigkeit kann einsam werden, wenn sie niemanden mehr braucht.',
      impulse: 'Gönn dir heute etwas Schönes, das du dir selbst ermöglicht hast.',
      light: 'Du hast dir einen eigenen Garten geschaffen. Deine Selbstständigkeit gibt dir Würde.',
      shadow: 'Der eigene Garten kann zur Mauer werden, hinter der niemand mehr zu Besuch kommt. Mit wem teilst du deine Ernte?',
      root: 'Disziplin und Selbstvertrauen haben dir diese Unabhängigkeit erarbeitet.',
      possibility: 'Aus deiner Selbstständigkeit könnte eine stille Zufriedenheit wachsen, die bleibt.',
      bridge: 'Die Neun verbindet Freiheit und Zucht. Der Falke trägt seine Haube und sitzt doch ganz ruhig.',
    },
    image:
      'In einem ummauerten Weingarten hängen schwere Trauben zwischen neun Münzen, die an der Mauer leuchten. Auf einer hölzernen Stange sitzt ein Falke mit Lederhaube. Alles wirkt gepflegt, warm und still.',
  },
  '10': {
    essence: 'Dauerhafte Fülle: Wurzeln, Familie und ein Erbe, das bleibt.',
    keywords: 'Beständigkeit · Familie · Erbe',
    roles: {
      situation: 'Es geht um das, was über dich hinaus Bestand hat: Familie, Zuhause, Werte.',
      challenge: 'Die Erwartungen der Familie oder Tradition können schwerer wiegen als eigene Wünsche.',
      impulse: 'Würdige, was dir mitgegeben wurde, und überleg, was du selbst weitergeben möchtest.',
      light: 'Du hast Wurzeln und ein Zuhause, das trägt. Daraus wächst Großzügigkeit über Generationen.',
      shadow: 'Sicherheit und Tradition können ersticken, was neu wachsen will. Was davon ist wirklich deins?',
      root: 'Herkunft und Familiengeschichte wirken tief in deinen Werten.',
      possibility: 'Was du aufbaust, könnte zu etwas werden, das auch anderen Halt gibt.',
      bridge: 'Die Zehn verbindet Herkunft und Weitergeben. Unter dem Torbogen ruhen die Hunde, das Haus dahinter steht fest.',
    },
    image:
      'Ein steinerner Torbogen ist mit zehn goldenen Münzen besetzt. Darunter liegen zwei helle Hunde zufrieden im Schatten. Durch den Bogen öffnet sich der Blick auf einen Hof mit einem runden Turm, einem alten Haus und einem Olivenbaum im Kübel.',
  },
  page: {
    essence: 'Lernlust und ein konkreter erster Schritt.',
    keywords: 'Lernen · Neugier · Erster Schritt',
    roles: {
      situation: 'Eine neue Fähigkeit oder ein praktisches Vorhaben weckt deine Neugier.',
      challenge: 'Zu viel Planen kann den Anfang immer weiter hinausschieben.',
      impulse: 'Lerne heute etwas Neues, ganz praktisch und mit den Händen.',
      light: 'Du gehst mit Ernst und Freude an Neues heran. Deine Gründlichkeit zahlt sich aus.',
      shadow: 'Wer immer nur lernt, traut sich vielleicht nicht, anzuwenden. Was kannst du schon jetzt?',
      root: 'Eine frühe Freude am Ausprobieren und Begreifen ist noch lebendig.',
      possibility: 'Ein kleines Vorhaben könnte der Same für etwas Größeres sein.',
      bridge: 'Der Bube verbindet Staunen und Anpacken. Die Münze schwebt, aber die Wiese ist echt.',
    },
    image:
      'Eine einzelne goldene Münze schwebt über einer blühenden Frühlingswiese, darunter ein kleiner Schatten im Gras. Junge Bäume stehen zu beiden Seiten. Dahinter liegen sanfte grüne Hügel im Morgenlicht.',
  },
  knight: {
    essence: 'Verlässlichkeit, Ausdauer und das stetige Vorankommen.',
    keywords: 'Verlässlichkeit · Ausdauer · Gründlichkeit',
    roles: {
      situation: 'Eine Aufgabe braucht keinen Sprint, sondern stetige, verlässliche Arbeit.',
      challenge: 'Gründlichkeit kann in Trägheit oder Starrheit übergehen.',
      impulse: 'Mach heute einen weiteren ruhigen Schritt auf deinem Weg, ohne Hast.',
      light: 'Auf dich ist Verlass. Was du anfängst, bringst du zu Ende.',
      shadow: 'Routine kann so bequem werden, dass jede Veränderung stört. Wo darfst du etwas wagen?',
      root: 'Eine Zeit beharrlicher Arbeit hat dir Ausdauer gegeben.',
      possibility: 'Wer stetig weitergeht, könnte am Ende weiter kommen als die Schnellen.',
      bridge: 'Der Ritter verbindet Geduld und Ziel. Das Pferd steht still, und der Acker ist bestellt.',
    },
    image:
      'Ein schwerer schwarzer Rappe ohne Reiter steht ruhig am Rand eines frisch gepflügten Ackers. Auf seinem Sattel mit grüner Decke liegt eine goldene Münze. Alte Eichen säumen das Feld im Abendlicht.',
  },
  queen: {
    essence: 'Fürsorge, die nährt: warm, praktisch und geerdet.',
    keywords: 'Fürsorge · Geborgenheit · Erdung',
    roles: {
      situation: 'Praktische Fürsorge für dich und andere steht gerade im Mittelpunkt.',
      challenge: 'Wer für alle sorgt, vergisst leicht den eigenen Garten.',
      impulse: 'Tu deinem Körper heute etwas Gutes, schlicht und praktisch.',
      light: 'Du schaffst Orte, an denen sich andere wohlfühlen. Deine Wärme ist bodenständig.',
      shadow: 'Fürsorge kann Kontrolle verdecken. Lässt du andere auch selbst für sich sorgen?',
      root: 'Erfahrungen von Nähe und Versorgung haben dein Gespür für das Wesentliche geschärft.',
      possibility: 'Ein Zuhause oder ein Garten könnte noch mehr zu einem Ort der Kraft werden.',
      bridge: 'Die Königin verbindet Fülle und Einfachheit. Der Hase sitzt am Stuhl, als gehöre er dazu.',
    },
    image:
      'Ein hölzerner Gartenstuhl mit hellem Polster und grünem Kissen steht unter einem Bogen aus rosa Rosen. Auf dem Sitz liegt eine goldene Münze. Daneben sitzt ein brauner Hase im Gras.',
  },
  king: {
    essence: 'Gelassener Wohlstand: Erfolg, der auf festem Grund steht.',
    keywords: 'Wohlstand · Verlässlichkeit · Fülle',
    roles: {
      situation: 'Stabilität, Verantwortung und kluger Umgang mit Mitteln sind gefragt.',
      challenge: 'Wer viel besitzt, verwechselt leicht Wert mit Preis.',
      impulse: 'Setz deine Mittel so ein, dass sie dir und anderen langfristig dienen.',
      light: 'Du hast dir Beständigkeit erarbeitet und kannst sie großzügig teilen.',
      shadow: 'Erfolg kann zur einzigen Messlatte werden. Was ist dir wertvoll, das man nicht zählen kann?',
      root: 'Fleiß, Geduld und Erfahrung haben dir diesen festen Stand gegeben.',
      possibility: 'Was du aufgebaut hast, könnte zu einer Quelle für viele werden.',
      bridge: 'Der König verbindet Besitz und Großzügigkeit. Der Wein wächst über seinen Thron.',
    },
    image:
      'Ein steinerner Thron, dessen Lehne eine Muschel trägt, ist von Weinranken mit dunklen Trauben überwachsen. Auf dem Sitz liegen eine goldene Münze und ein kurzes goldenes Zepter. In der Ferne thront eine Burg auf einem Hügel.',
  },
});
