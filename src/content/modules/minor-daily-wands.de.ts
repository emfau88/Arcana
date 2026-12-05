/**
 * Modul minor-daily-wands, Deutsch (KA6): die Stäbe, Stufe 2. Je Karte sechs Themenbotschaften,
 * eine Reflexionsfrage und ein kleines Ritual für den Tag. Rituale nennen nur, was alle haben
 * (das Tagesmodul vermeidet auch das Wort für das Element der Stäbe, siehe FORBIDDEN_RITUAL).
 */
import { minorDailyTable } from './minor-tables.ts';
import type { TextTable } from './registry.ts';

export const texts: TextTable = minorDailyTable('wands', {
  '01': {
    themes: {
      love: 'Ein neuer Funke darf heute aufleuchten. Zeig jemandem deine Begeisterung, statt sie zurückzuhalten. Lebendigkeit ist anziehend.',
      career: 'Eine frische Idee verdient einen ersten Schritt. Mach heute etwas sichtbar, statt nur darüber nachzudenken. Der Anfang ist die halbe Kraft.',
      change: 'Veränderung beginnt mit einem Impuls. Spür nach, was dich gerade antreibt, und folge ihm ein kleines Stück. Bewegung erzeugt Bewegung.',
      balance: 'Viel Energie braucht auch eine Richtung. Wähle heute eine Sache, in die du deine Kraft lenkst. Der Rest darf warten.',
      creativity: 'Die erste Idee ist oft die lebendigste. Halte sie heute fest, bevor der Kopf sie zerredet. Ein Skizzenblatt reicht.',
      self: 'In dir steckt mehr Antrieb, als du manchmal glaubst. Erinnere dich an etwas, das dich früher begeistert hat. Dieser Funke ist noch da.',
    },
    reflection: 'Wofür brennt heute mein Herz, wenn ich ehrlich bin?',
    ritual: 'Steh auf, streck die Arme weit nach oben und atme dreimal kräftig aus. Dann schreib den ersten Einfall auf, der kommt.',
  },
  '02': {
    themes: {
      love: 'Was wünschst du dir eigentlich von einer Verbindung? Nimm dir heute Zeit, das klar zu benennen. Wer seine Richtung kennt, kann sie auch teilen.',
      career: 'Bevor du losgehst, schau auf die Karte. Überleg heute, wohin dich dein nächster beruflicher Schritt führen soll. Ein klares Ziel spart Umwege.',
      change: 'Zwischen dem Vertrauten und dem Neuen liegt eine Entscheidung. Wäge ab, aber bleib nicht zu lange auf der Mauer. Irgendwann darf aus dem Blick ein Schritt werden.',
      balance: 'Planung schafft Ruhe, wenn sie zu einem Entschluss führt. Schreib heute auf, was dir wichtig ist, und streich, was es nicht ist.',
      creativity: 'Große Vorhaben beginnen mit einer Skizze. Mal dir heute aus, wie dein Projekt in einem Jahr aussehen könnte. Das Bild gibt Richtung.',
      self: 'Du hast schon viel erreicht. Von hier aus darfst du weiter schauen. Frag dich, welcher Horizont dich gerade ruft.',
    },
    reflection: 'Welche Richtung möchte ich wählen, wenn ich mich nicht mehr hinter Sicherheit verstecke?',
    ritual: 'Zeichne auf ein Blatt einen Kreis für dein Jetzt und einen Pfeil dorthin, wo du hinwillst. Schreib ein Wort an die Spitze.',
  },
  '03': {
    themes: {
      love: 'Gib einer Verbindung Raum, sich zu entfalten. Nicht alles muss heute entschieden werden. Vertrauen wächst mit dem Blick in die Weite.',
      career: 'Was du angestoßen hast, ist unterwegs. Prüf heute, was schon zurückkommt, und plane den nächsten Abschnitt. Geduld und Weitblick gehören zusammen.',
      change: 'Du stehst an einer Schwelle und siehst schon weiter. Lass dich von der Aussicht ermutigen. Der erste Teil des Weges ist geschafft.',
      balance: 'Warten kann Kraft kosten oder Ruhe schenken. Wähle heute die Ruhe und vertrau auf das, was du in Gang gesetzt hast.',
      creativity: 'Zeig, was du begonnen hast, auch wenn es noch nicht fertig ist. Rückmeldung von außen kann neue Wege öffnen. Teile heute einen Zwischenstand.',
      self: 'Du darfst stolz sein auf den Mut, mit dem du aufgebrochen bist. Schau heute einmal zurück und dann nach vorn. Beides gibt Kraft.',
    },
    reflection: 'Was habe ich schon auf den Weg gebracht, das ich mehr würdigen darf?',
    ritual: 'Schau eine Minute lang so weit in die Ferne, wie es von deinem Fenster aus geht, und atme dabei ruhig.',
  },
  '04': {
    themes: {
      love: 'Feiere heute etwas, das euch verbindet, auch wenn es klein ist. Gemeinsame Freude schafft Geborgenheit. Ein liebevoll gedeckter Tisch kann reichen.',
      career: 'Ein Etappenziel ist erreicht. Gönn dir und anderen heute einen Moment der Anerkennung. Wer feiert, findet neue Kraft.',
      change: 'Auch inmitten von Veränderung gibt es Orte, an denen du ankommst. Such dir heute so einen Ort und ruh dich dort aus.',
      balance: 'Ein stabiles Fundament macht Leichtigkeit möglich. Schau heute, was dir Halt gibt, und sag danke dafür.',
      creativity: 'Schmück etwas. Ein Raum, ein Tisch oder eine Seite im Heft darf heute festlich werden. Freude ist auch Gestaltung.',
      self: 'Du darfst dich zu Hause fühlen, in deinem Leben und bei dir. Benenne heute einen Ort, an dem du ganz du sein kannst.',
    },
    reflection: 'Was möchte ich heute feiern, und mit wem?',
    ritual: 'Stell eine Blume, einen Zweig oder etwas Grünes an einen Platz, an dem du es heute oft siehst.',
  },
  '05': {
    themes: {
      love: 'Reibung gehört zu jeder lebendigen Beziehung. Streitet heute fair und hört einander zu. Unterschiede dürfen sein, ohne dass jemand verliert.',
      career: 'Viele Meinungen prallen aufeinander. Bring deine Sicht klar ein und such dann das Gemeinsame. Wettbewerb kann beflügeln, wenn er fair bleibt.',
      change: 'Wo vieles durcheinandergeht, entsteht manchmal Neues. Halte das Chaos heute einen Moment aus, bevor du ordnest.',
      balance: 'Nicht jede Auseinandersetzung braucht deine Kraft. Wähle heute, wofür du eintreten willst, und lass den Rest ziehen.',
      creativity: 'Lass verschiedene Ideen gegeneinander antreten. Aus dem Ringen kann etwas Besseres entstehen als aus jeder einzelnen.',
      self: 'Innere Stimmen können sich widersprechen. Hör heute allen kurz zu, ohne sofort zu entscheiden. Klarheit kommt aus dem Zuhören.',
    },
    reflection: 'Welche Auseinandersetzung ist mir die Kraft wert, und welche nicht?',
    ritual: 'Schreib zwei gegensätzliche Gedanken auf, die dich gerade beschäftigen, und daneben einen dritten, der beide verbindet.',
  },
  '06': {
    themes: {
      love: 'Anerkennung tut einer Beziehung gut. Sag heute jemandem, was du an ihm oder ihr bewunderst. Gesehen werden stärkt beide.',
      career: 'Dein Einsatz wird sichtbar. Nimm Lob heute an, ohne es kleinzureden. Erfolg darf sich gut anfühlen.',
      change: 'Ein gelungener Schritt macht Mut für den nächsten. Erinnere dich heute an einen Sieg, der dich getragen hat.',
      balance: 'Erfolg braucht auch Bescheidenheit. Freu dich über das Erreichte und denk an die, die dich unterstützt haben.',
      creativity: 'Zeig heute etwas, das dir gelungen ist. Deine Arbeit verdient ein Publikum, auch ein kleines.',
      self: 'Du darfst dich selbst anerkennen. Klopf dir heute innerlich auf die Schulter für etwas, das du geschafft hast.',
    },
    reflection: 'Für welchen Erfolg darf ich mich heute selbst anerkennen?',
    ritual: 'Schreib einen Satz auf, der mit „Ich habe geschafft …“ beginnt, und lies ihn dir laut vor.',
  },
  '07': {
    themes: {
      love: 'Steh zu dem, was dir in einer Beziehung wichtig ist. Klare Grenzen schaffen Vertrauen. Du darfst deinen Platz behaupten.',
      career: 'Gegenwind zeigt, dass du etwas bewegst. Bleib heute bei deiner Überzeugung, aber prüf, ob jeder Kampf nötig ist.',
      change: 'Veränderung ruft manchmal Widerstand hervor. Halte an dem fest, was dir wirklich wichtig ist. Den Rest darfst du loslassen.',
      balance: 'Ständige Verteidigung erschöpft. Gönn dir heute einen Moment, in dem du nichts beweisen musst.',
      creativity: 'Deine Idee darf anders sein als die der anderen. Verteidige sie heute gegen den inneren Kritiker.',
      self: 'Du stehst auf festem Grund. Erinnere dich, warum du dort stehst. Selbstbewusstsein ist auch eine Entscheidung.',
    },
    reflection: 'Wofür lohnt es sich heute, standzuhalten?',
    ritual: 'Stell dich barfuß hin, beide Füße fest auf dem Boden, und spür eine Minute lang, wie er dich trägt.',
  },
  '08': {
    themes: {
      love: 'Eine Nachricht kann heute viel bewegen. Schreib jemandem, an den du denkst, ohne lange zu zögern.',
      career: 'Die Dinge kommen in Fahrt. Nutze den Schwung und erledige heute, was schon lange liegt.',
      change: 'Wenn sich etwas plötzlich beschleunigt, darfst du mitgehen. Vertrau dem Tempo, aber behalte die Richtung im Blick.',
      balance: 'Hohes Tempo braucht Pausen. Plane heute bewusst kleine Stopps ein, damit du nicht außer Atem gerätst.',
      creativity: 'Ideen fliegen heute schnell. Fang sie ein, notiere sie, sortiere später. Jetzt ist die Zeit fürs Sammeln.',
      self: 'Du bist in Bewegung, und das ist gut. Frag dich zwischendurch, ob du noch dorthin unterwegs bist, wo du hinwillst.',
    },
    reflection: 'Was darf heute endlich in Bewegung kommen?',
    ritual: 'Erledige heute eine kleine Sache, die schon lange wartet, in einem Zug und ohne Unterbrechung.',
  },
  '09': {
    themes: {
      love: 'Alte Verletzungen können vorsichtig machen. Erlaube dir heute, ein kleines Stück Vertrauen zu schenken, ohne deine Grenzen aufzugeben.',
      career: 'Du hast schon viel durchgestanden. Halte noch ein wenig durch, aber hol dir Unterstützung, wo es geht.',
      change: 'Die letzte Strecke ist oft die schwerste. Erinnere dich daran, wie weit du schon gekommen bist.',
      balance: 'Wachsamkeit ist gut, Dauerspannung nicht. Gönn dir heute eine echte Atempause, in der du nicht auf der Hut sein musst.',
      creativity: 'Bring heute ein angefangenes Projekt einen Schritt weiter, auch wenn die Kraft knapp ist. Ein kleiner Schritt zählt.',
      self: 'Deine Ausdauer ist bewundernswert. Sei heute stolz darauf, dass du noch stehst, und gönn dir Fürsorge.',
    },
    reflection: 'Wo darf ich heute meine Wachsamkeit ein wenig lockern?',
    ritual: 'Leg eine Hand auf eine Stelle deines Körpers, die müde ist, und atme fünfmal ruhig dorthin.',
  },
  '10': {
    themes: {
      love: 'Nicht jede Last in einer Beziehung musst du allein tragen. Sprich heute an, was dir zu viel wird.',
      career: 'Du trägst viel Verantwortung. Prüf heute, welche Aufgabe du abgeben oder verschieben kannst.',
      change: 'Bevor Neues kommen kann, darf Altes leichter werden. Leg heute eine Pflicht bewusst ab.',
      balance: 'Weniger ist manchmal mehr. Streich heute einen Punkt von deiner Liste, ohne schlechtes Gewissen.',
      creativity: 'Ein überfülltes Projekt erstickt die Freude. Vereinfache heute etwas, damit es wieder atmen kann.',
      self: 'Du musst nicht alles allein schaffen. Bitte heute um Hilfe, auch wenn es ungewohnt ist.',
    },
    reflection: 'Welche Last gehört eigentlich nicht mir?',
    ritual: 'Schreib alles auf, was du gerade trägst, und streich eine Sache durch, die du heute ablegen darfst.',
  },
  page: {
    themes: {
      love: 'Neugier hält eine Verbindung lebendig. Frag heute jemanden etwas, das du noch nie gefragt hast.',
      career: 'Eine neue Idee will ausprobiert werden. Probier heute etwas Ungewohntes aus, einfach um zu lernen.',
      change: 'Abenteuer beginnen klein. Geh heute einen neuen Weg, iss etwas Neues oder sprich jemand Neues an.',
      balance: 'Begeisterung gibt Kraft, solange sie nicht überfordert. Wähle heute eine neue Sache und bleib bei ihr.',
      creativity: 'Spiel mit einer Idee, ohne Druck. Die Lust am Entdecken ist wichtiger als das Ergebnis.',
      self: 'Du bist ein Mensch, der gern entdeckt. Gönn dir heute ein kleines Abenteuer, das nur dir gehört.',
    },
    reflection: 'Was möchte ich heute zum ersten Mal ausprobieren?',
    ritual: 'Geh heute ein Stück eines Weges, den du noch nie gegangen bist, und achte auf eine Sache, die dich überrascht.',
  },
  knight: {
    themes: {
      love: 'Leidenschaft darf sich zeigen. Überrasch heute jemanden mit einer spontanen Geste, aber achte darauf, wie sie ankommt.',
      career: 'Dein Tatendrang ist heute ein Gewinn. Pack eine Aufgabe mutig an, und plane kurz, bevor du losstürmst.',
      change: 'Ein Aufbruch liegt in der Luft. Nutze den Schwung, aber lauf nicht vor etwas weg, sondern auf etwas zu.',
      balance: 'Viel Energie will heraus. Beweg dich heute kräftig, damit Ungeduld nicht in Unruhe umschlägt.',
      creativity: 'Lass dich heute von deinem Schwung tragen. Schaff etwas in einem Zug, und überarbeite es später.',
      self: 'Mut steht dir gut. Frag dich, wofür du heute einen Schritt wagen möchtest.',
    },
    reflection: 'Wohin möchte ich heute mit meinem Schwung, und wovon laufe ich vielleicht weg?',
    ritual: 'Geh oder lauf ein paar Minuten zügig, bis du deinen Herzschlag spürst, und bleib dann still stehen.',
  },
  queen: {
    themes: {
      love: 'Deine Wärme zieht andere an. Zeig dich heute so, wie du bist, mit allem, was dich lebendig macht.',
      career: 'Dein Selbstvertrauen wirkt. Übernimm heute bewusst eine Aufgabe, in der du strahlen kannst.',
      change: 'Wer sich selbst vertraut, geht leichter durch Veränderung. Erinnere dich heute an deine Stärken.',
      balance: 'Wer immer strahlt, braucht auch Schatten. Gönn dir heute einen Moment für dich allein, an dem niemand etwas von dir will.',
      creativity: 'Deine Ausstrahlung ist eine kreative Kraft. Gestalte heute etwas, das deine Persönlichkeit zeigt.',
      self: 'Du darfst dich mögen, so wie du bist. Schau heute in den Spiegel und sag dir etwas Anerkennendes.',
    },
    reflection: 'Wie möchte ich mich heute zeigen, wenn ich mich nicht kleiner mache?',
    ritual: 'Setz dich für zwei Minuten ins Sonnenlicht oder an ein helles Fenster und lass die Wärme auf dein Gesicht fallen.',
  },
  king: {
    themes: {
      love: 'Führung in einer Beziehung heißt, Raum für beide zu schaffen. Bring heute eine Idee ein, die euch gemeinsam weiterbringt.',
      career: 'Deine Vision kann andere mitreißen. Teile heute deinen Plan mit jemandem und lade zur Mitarbeit ein.',
      change: 'Veränderung braucht jemanden, der die Richtung hält. Behalte heute das große Ziel im Blick.',
      balance: 'Große Pläne brauchen Geduld mit anderen. Gib heute jemandem mehr Zeit, als du eigentlich willst.',
      creativity: 'Denk heute groß. Skizziere ein Vorhaben, das dich wirklich begeistert, und schreib den ersten Schritt dazu.',
      self: 'Du kannst führen, auch dich selbst. Triff heute eine Entscheidung, die deinem Weitblick folgt.',
    },
    reflection: 'Welche Vision möchte ich heute ein kleines Stück näher bringen?',
    ritual: 'Schreib dein großes Ziel in einem Satz auf und darunter den einen Schritt, den du heute dafür tust.',
  },
});
