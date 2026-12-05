/**
 * Modul minor-wands, Deutsch (KA3): die Stäbe, Stufe 1. Je Karte Essenz, drei Schlagworte, die acht
 * Rollen der Legungen und „Was das Bild zeigt“. Bedeutungen nach der Überlieferung (Rider-Waite-Smith),
 * beschrieben wird das gemalte Bild dieses Decks: keine Menschen, nur Gegenstände, Orte und Spuren.
 */
import { minorTable } from './minor-tables.ts';
import type { TextTable } from './registry.ts';

export const texts: TextTable = minorTable('wands', {
  '01': {
    essence: 'Ein zündender Funke: Lust, etwas Neues anzufangen.',
    keywords: 'Funke · Tatkraft · Anfang',
    roles: {
      situation: 'Eine Idee hat Feuer gefangen und will in Bewegung kommen.',
      challenge: 'Begeisterung verpufft schnell, wenn sie keinen ersten Schritt findet.',
      impulse: 'Gib deinem Einfall heute eine kleine, sichtbare Form.',
      light: 'In dir steckt frische Energie, die Dinge ins Rollen bringt. Andere spüren deinen Schwung.',
      shadow: 'Nicht jeder Funke muss sofort ein Feuer werden. Welche Idee ist wirklich deine?',
      root: 'Eine alte Leidenschaft oder ein früher Traum gibt dieser Lust ihre Kraft.',
      possibility: 'Aus einem kühnen Anfang könnte ein Weg werden, der dich lange begleitet.',
      bridge: 'Das Ass der Stäbe verbindet Wollen und Tun. Der Spross treibt aus, weil der Stab im Boden steht.',
    },
    image:
      'Ein einzelner Stab steht aufrecht auf einer grasigen Anhöhe, frische Blätter treiben an seiner Spitze. Ein paar lose Blätter wirbeln im Morgenwind davon. Tief unten im Tal geht die Sonne auf, ein Fluss windet sich zu einer Burg auf dem Hügel.',
  },
  '02': {
    essence: 'Die Welt im Blick und die Frage, wohin der eigene Weg führen soll.',
    keywords: 'Planung · Weitblick · Entscheidung',
    roles: {
      situation: 'Du stehst an einem sicheren Ort und schaust auf das, was möglich wäre.',
      challenge: 'Wer nur plant, bleibt auf der Mauer stehen, während die Welt draußen wartet.',
      impulse: 'Schreib auf, wohin du willst, und wähl eine Richtung.',
      light: 'Du denkst weiter als bis morgen. Dein Weitblick hilft dir, Kräfte klug einzusetzen.',
      shadow: 'Sicherheit kann sich wie ein Käfig anfühlen, wenn sie nie verlassen wird. Was hält dich hinter der Mauer?',
      root: 'Etwas, das du schon erreicht hast, gibt dir den Boden für den nächsten Plan.',
      possibility: 'Eine Entscheidung für einen größeren Rahmen könnte neue Horizonte öffnen.',
      bridge: 'Die Zwei verbindet Bewahren und Aufbrechen. Ein Stab bleibt stehen, der andere zeigt hinaus.',
    },
    image:
      'Zwei Stäbe stehen in Messinghaltern auf einer Steinbrüstung, zwischen ihnen eine kleine Weltkugel auf einem Ständer. Hinter der Mauer öffnet sich der Blick über eine Bucht, grüne Hänge und ferne Berge. Alles liegt da wie eine Karte, die noch gelesen werden will.',
  },
  '03': {
    essence: 'Ausschau halten: Erste Pläne sind unterwegs, der Horizont weitet sich.',
    keywords: 'Ausblick · Wachstum · Unterwegs',
    roles: {
      situation: 'Erste Schritte sind getan, und nun zeigt sich, was daraus wächst.',
      challenge: 'Warten auf Ergebnisse macht ungeduldig, wenn die Schiffe noch auf dem Meer sind.',
      impulse: 'Schau, was bereits unterwegs ist, und plane den nächsten Abschnitt.',
      light: 'Du hast etwas auf den Weg gebracht und siehst weiter als zuvor. Vertrauen in das Begonnene gibt dir Ruhe.',
      shadow: 'Ständiges Ausschauhalten kann den Moment übersehen lassen, in dem es auf dich ankommt. Wo bist du gerade?',
      root: 'Mut zu einem früheren Aufbruch hat dich auf diese Klippe gebracht.',
      possibility: 'Neue Kontakte oder Wege über Grenzen hinweg könnten sich auftun.',
      bridge: 'Die Drei verbindet Geduld und Aufbruchsgeist. Die Stäbe stehen fest, während die Schiffe segeln.',
    },
    image:
      'Drei Stäbe stehen am Rand einer hohen Klippe über dem Meer, umweht von trockenem Gras. Draußen auf dem goldenen Wasser segeln drei Schiffe der tief stehenden Sonne entgegen. Die Küste zieht sich weit in die Ferne.',
  },
  '04': {
    essence: 'Ankommen und feiern: ein Fest der Geborgenheit und des Erreichten.',
    keywords: 'Feier · Stabilität · Zuhause',
    roles: {
      situation: 'Ein Abschnitt ist geschafft, und es ist Zeit, das gemeinsam zu würdigen.',
      challenge: 'Im Weiterwollen kann das Feiern zu kurz kommen.',
      impulse: 'Lade jemanden ein, um etwas Gelungenes zu feiern, groß oder klein.',
      light: 'Du hast dir einen sicheren Ort geschaffen. Von hier aus darfst du dich freuen und durchatmen.',
      shadow: 'Ein Fest kann auch zur Bühne werden, auf der Fragen verstummen. Feierst du, was ist, oder was sein sollte?',
      root: 'Rückhalt in Familie, Freundschaft oder einem festen Ort trägt dich bis hierher.',
      possibility: 'Ein Gefühl von Zuhause könnte sich vertiefen, an einem Ort oder in einer Gemeinschaft.',
      bridge: 'Die Vier verbindet Ankommen und Weitergehen. Der Weg durch das Tor bleibt offen.',
    },
    image:
      'Vier Stäbe stehen paarweise auf einer Wiese, zwischen ihnen hängen Girlanden aus Weinlaub, Trauben und weißen Blüten mit roten Bändern. Ein heller Weg führt hindurch zu einem steinernen Burgtor. Das Licht ist warm und feierlich.',
  },
  '05': {
    essence: 'Reibung und Wettstreit: viele Kräfte, die sich aneinander messen.',
    keywords: 'Reibung · Wettstreit · Vielfalt',
    roles: {
      situation: 'Verschiedene Meinungen und Kräfte stoßen aufeinander, ohne klare Richtung.',
      challenge: 'Im Gerangel um den eigenen Standpunkt geht das gemeinsame Ziel leicht verloren.',
      impulse: 'Sag deine Sicht klar und hör dir eine andere bis zum Ende an.',
      light: 'Reibung kann Funken schlagen, die alle weiterbringen. Du hast Lust, dich zu messen.',
      shadow: 'Aus Wettstreit wird schnell Streit um des Streitens willen. Worum geht es dir eigentlich?',
      root: 'Frühere Auseinandersetzungen haben dich gelehrt, für deine Ideen einzustehen.',
      possibility: 'Wenn die Stäbe sich ordnen, könnte aus dem Durcheinander eine gemeinsame Kraft entstehen.',
      bridge: 'Die Fünf verbindet Eigensinn und Zusammenspiel. Jeder Stab stützt einen anderen.',
    },
    image:
      'Fünf Stäbe stehen kreuz und quer auf einer staubigen, trockenen Ebene, aneinander gelehnt und gegeneinander verkantet. Keiner gibt die Richtung vor. Am Himmel ziehen helle Wolken, und Staub liegt in der Luft.',
  },
  '06': {
    essence: 'Anerkennung: ein Erfolg, der gesehen wird.',
    keywords: 'Erfolg · Anerkennung · Zuversicht',
    roles: {
      situation: 'Deine Mühe trägt Früchte, und andere bemerken es.',
      challenge: 'Lob von außen kann wichtiger werden als die eigene Freude an der Sache.',
      impulse: 'Nimm Anerkennung an, ohne sie kleinzureden.',
      light: 'Du darfst stolz sein auf das, was du geschafft hast. Zuversicht steht dir gut.',
      shadow: 'Wer nur für den Kranz arbeitet, braucht immer den nächsten. Was würdest du tun, wenn niemand zusähe?',
      root: 'Ausdauer und frühere Siege haben dir dieses Selbstvertrauen gegeben.',
      possibility: 'Ein Erfolg könnte dir die Tür zu einer größeren Aufgabe öffnen.',
      bridge: 'Die Sechs verbindet eigenen Erfolg und gemeinsamen Weg. Die anderen Stäbe säumen den Pfad.',
    },
    image:
      'Ein hoher Stab steht mitten auf einem sonnigen Weg, an seiner Spitze ein Lorbeerkranz mit einem roten Band, das im Wind flattert. Fünf kleinere Stäbe säumen den Weg dahinter wie ein Spalier. Die Hügel leuchten im Abendlicht.',
  },
  '07': {
    essence: 'Standhalten: den eigenen Platz verteidigen, auch gegen viele.',
    keywords: 'Standhaftigkeit · Mut · Behauptung',
    roles: {
      situation: 'Du verteidigst einen Standpunkt, und von unten wird Druck gemacht.',
      challenge: 'Ständige Verteidigung kostet Kraft und macht misstrauisch.',
      impulse: 'Prüf, welche Stellung dir wirklich wichtig ist, und halte genau diese.',
      light: 'Du hast den Mut, für deine Überzeugung einzustehen. Dein Platz ist es wert.',
      shadow: 'Nicht jeder Stab, der sich nähert, ist ein Angriff. Wo verteidigst du dich, obwohl niemand kämpft?',
      root: 'Ein hart erarbeiteter Erfolg hat dir diesen erhöhten Platz gebracht.',
      possibility: 'Wer standhält, gewinnt an Ansehen und an innerer Festigkeit.',
      bridge: 'Die Sieben verbindet Festigkeit und Offenheit. Oben steht ein Stab, und der Felsen trägt ihn.',
    },
    image:
      'Auf der Spitze eines Felsens steht ein einzelner Stab. Sechs andere ragen von beiden Seiten des Hangs zu ihm herauf, schräg und unruhig. Dunkle Wolken jagen über einen violetten Himmel, und das Gras biegt sich im Wind.',
  },
  '08': {
    essence: 'Schnelle Bewegung: Dinge kommen in Fahrt, Nachrichten fliegen.',
    keywords: 'Tempo · Bewegung · Nachricht',
    roles: {
      situation: 'Vieles kommt gleichzeitig in Bewegung, schneller als erwartet.',
      challenge: 'In der Eile kann der Überblick verloren gehen.',
      impulse: 'Nutz den Rückenwind und antworte auf das, was gerade ankommt.',
      light: 'Wenn alles fließt, kannst du viel bewegen. Deine Entschlossenheit trägt weit.',
      shadow: 'Tempo kann ein Weg sein, nicht nachzudenken. Wohin fliegen deine Stäbe eigentlich?',
      root: 'Lange Vorbereitung entlädt sich jetzt in Bewegung.',
      possibility: 'Ein Hindernis, das lange da war, könnte sich plötzlich auflösen.',
      bridge: 'Die Acht verbindet Richtung und Schwung. Alle Stäbe fliegen parallel, deshalb tragen sie weit.',
    },
    image:
      'Acht Stäbe fliegen parallel und schräg durch einen weiten Himmel, alle in dieselbe Richtung. Unter ihnen liegt eine grüne Landschaft mit einem Fluss und fernen Hügeln. Die Luft ist klar, und nichts hält sie auf.',
  },
  '09': {
    essence: 'Wachsam und erschöpft und doch bereit, noch einmal standzuhalten.',
    keywords: 'Ausdauer · Wachsamkeit · Grenze',
    roles: {
      situation: 'Du hast viel durchgestanden und bist noch auf der Hut.',
      challenge: 'Alte Verletzungen können dich vorsichtiger machen, als die Lage verlangt.',
      impulse: 'Schütz, was dir wichtig ist, und gönn dir eine Atempause.',
      light: 'Deine Ausdauer ist bemerkenswert. Du stehst noch, und das zählt.',
      shadow: 'Wachsamkeit kann zur Dauerhaltung werden, die keine Ruhe mehr kennt. Wovor schützt du dich gerade?',
      root: 'Frühere Kämpfe haben dich gelehrt, deine Grenzen zu kennen und zu halten.',
      possibility: 'Wenn du dein Ziel klar vor Augen hast, könnte die letzte Strecke leichter werden.',
      bridge: 'Die Neun verbindet Stärke und Verletzlichkeit. Der verbundene Stab gehört dazu.',
    },
    image:
      'Acht Stäbe stehen aufrecht in einer Reihe wie ein Zaun. Davor lehnt ein neunter schräg im Gras, um seinen Schaft ist ein heller Verband gewickelt. Das Licht der Dämmerung liegt violett über dem Land.',
  },
  '10': {
    essence: 'Eine schwere Last, die fast am Ziel ist.',
    keywords: 'Last · Verantwortung · Ziel',
    roles: {
      situation: 'Du trägst viel, vielleicht mehr, als dir zusteht.',
      challenge: 'Unter der Last verlierst du den Blick für das Ziel und für Hilfe.',
      impulse: 'Leg eine Aufgabe ab oder gib sie weiter.',
      light: 'Du bist bereit, Verantwortung zu tragen. Das Ziel ist näher, als es sich anfühlt.',
      shadow: 'Alles allein zu tragen kann eine Art sein, keine Hilfe anzunehmen. Welche Last gehört gar nicht dir?',
      root: 'Ein früherer Erfolg hat Pflichten mit sich gebracht, die sich gesammelt haben.',
      possibility: 'Wenn das Bündel leichter wird, könnte neue Freude an deinem Weg entstehen.',
      bridge: 'Die Zehn verbindet Verantwortung und Entlastung. Der Weg führt zu einem Haus mit Licht.',
    },
    image:
      'Ein Bündel aus zehn Stäben liegt, mit einem Seil fest verschnürt, quer auf einem Feldweg. Der Weg steigt weiter den Hügel hinauf zu einem Dorf, in dem ein Fenster leuchtet. Die Dämmerung ist schon da.',
  },
  page: {
    essence: 'Abenteuerlust, Neugier und die Botschaft einer neuen Idee.',
    keywords: 'Neugier · Entdeckung · Begeisterung',
    roles: {
      situation: 'Eine aufregende Idee taucht auf und lockt dich auf Entdeckungsreise.',
      challenge: 'Viele Anfänge, wenig Durchhalten: Die Begeisterung springt schnell weiter.',
      impulse: 'Probier etwas Neues aus, einfach um zu sehen, was passiert.',
      light: 'Deine Neugier ist ansteckend. Du gehst auf Unbekanntes zu, statt davor zurückzuweichen.',
      shadow: 'Immer wieder neu anzufangen erspart die Frage, was man durchhält. Welche Idee verdient deine Treue?',
      root: 'Eine frühe Lust am Entdecken ist noch immer dein Antrieb.',
      possibility: 'Eine Nachricht oder ein Einfall könnte dich an einen Ort führen, den du nicht geplant hast.',
      bridge: 'Der Bube verbindet Fernweh und erste Schritte. Hut und Umhang sind schon bereit.',
    },
    image:
      'Ein Stab steckt in einer weiten Sandlandschaft. An seiner Spitze hängt ein Hut mit Feder, um den Schaft ist ein orangefarbener Umhang geschlungen, der im Wind flattert. Dünen ziehen sich bis zu fernen Bergen.',
  },
  knight: {
    essence: 'Ungestüm, mutig und voller Tatendrang: Aufbruch im Galopp.',
    keywords: 'Tatendrang · Mut · Ungestüm',
    roles: {
      situation: 'Energie und Ungeduld drängen nach vorn, ein Aufbruch liegt in der Luft.',
      challenge: 'Im Galopp bleiben Planung und Rücksicht leicht im Staub zurück.',
      impulse: 'Nutz deinen Schwung für eine Sache und bring sie ein gutes Stück voran.',
      light: 'Du hast Feuer und Mut, und andere lassen sich davon mitreißen.',
      shadow: 'Ungestüm kann zu Flucht werden, die wie Abenteuer aussieht. Läufst du gerade auf etwas zu oder vor etwas weg?',
      root: 'Eine Zeit voller Bewegung und Wagnis hat deinen Mut geschult.',
      possibility: 'Ein mutiger Schritt könnte eine Reise oder einen Wechsel in Gang setzen.',
      bridge: 'Der Ritter verbindet Leidenschaft und Richtung. Der Stab ist fest am Sattel geschnallt.',
    },
    image:
      'Ein fuchsrotes Pferd ohne Reiter galoppiert über eine trockene Ebene und wirbelt Staub auf. Seine Mähne fliegt, die Satteldecke trägt ein Muster wie Flammen. Am Sattel ist ein grünender Stab festgeschnallt.',
  },
  queen: {
    essence: 'Warme Ausstrahlung, Selbstvertrauen und lebendige Kraft.',
    keywords: 'Ausstrahlung · Selbstvertrauen · Wärme',
    roles: {
      situation: 'Deine Wärme und Tatkraft werden gerade gebraucht und gesehen.',
      challenge: 'Wer immer strahlt, gönnt sich selten einen Schatten.',
      impulse: 'Zeig dich so, wie du bist, mit allem Feuer.',
      light: 'Du kannst begeistern und gleichzeitig für andere sorgen. Dein Selbstvertrauen wirkt einladend.',
      shadow: 'Die Lust, im Mittelpunkt zu stehen, kann andere klein wirken lassen. Wem schenkst du heute dein Licht?',
      root: 'Gelebte Unabhängigkeit hat dir dein Selbstvertrauen gegeben.',
      possibility: 'Wenn du dich zeigst, könnten Menschen auf dich zukommen, die dein Feuer teilen.',
      bridge: 'Die Königin verbindet Wärme und Eigenständigkeit. Die Katze sitzt vor dem Stuhl, wachsam und frei.',
    },
    image:
      'Ein geschnitzter Holzstuhl mit hellem Polster steht zwischen hohen Sonnenblumen. An seiner Armlehne lehnt ein grünender Stab. Davor sitzt eine schwarze Katze auf den sonnigen Steinplatten und schaut aufmerksam zur Seite.',
  },
  king: {
    essence: 'Vision und Führung: Feuer, das eine Richtung hat.',
    keywords: 'Vision · Führung · Unternehmergeist',
    roles: {
      situation: 'Eine klare Vision und die Kraft, sie umzusetzen, sind gefragt.',
      challenge: 'Große Pläne werden zur Last, wenn niemand mitgenommen wird.',
      impulse: 'Gib einer Idee Richtung und lade andere ein, mitzugehen.',
      light: 'Du siehst das große Ganze und traust dich, voranzugehen. Andere folgen dir gern.',
      shadow: 'Führung kann in Ungeduld umschlagen, wenn andere langsamer sind. Wo darfst du jemandem mehr Zeit geben?',
      root: 'Erfahrung mit Wagnissen und Verantwortung hat deinen Blick geschärft.',
      possibility: 'Aus deiner Vision könnte ein Vorhaben wachsen, das andere begeistert.',
      bridge: 'Der König verbindet Feuer und Beständigkeit. Der Salamander ruht auf dem Stein, der Stab steht bereit.',
    },
    image:
      'Ein wuchtiger Holzthron steht auf breiten Steinstufen in einer sonnigen Hügellandschaft. Auf dem Sitz liegt ein goldener Reif, ein grünender Stab lehnt an der Armlehne. Auf der obersten Stufe sonnt sich ein kleiner Salamander.',
  },
});
