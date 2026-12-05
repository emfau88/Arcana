/**
 * Modul minor-swords, Deutsch (KA3): die Schwerter, Stufe 1. Je Karte Essenz, drei Schlagworte, die
 * acht Rollen der Legungen und „Was das Bild zeigt“. Bedeutungen nach der Überlieferung
 * (Rider-Waite-Smith), beschrieben wird das gemalte Bild dieses Decks: keine Menschen, nur
 * Gegenstände, Orte und Spuren. Schwere Karten bleiben ehrlich, aber ohne Drohung.
 */
import { minorTable } from './minor-tables.ts';
import type { TextTable } from './registry.ts';

export const texts: TextTable = minorTable('swords', {
  '01': {
    essence: 'Ein klarer Gedanke, der durch den Nebel schneidet.',
    keywords: 'Klarheit · Wahrheit · Durchbruch',
    roles: {
      situation: 'Ein Gedanke wird plötzlich scharf, und du siehst, worum es wirklich geht.',
      challenge: 'Klarheit kann wehtun, wenn sie eine bequeme Unschärfe beendet.',
      impulse: 'Sprich die eine Wahrheit aus, die du schon kennst.',
      light: 'Dein Verstand ist wach und unbestechlich. Du kannst Wesentliches von Beiwerk trennen.',
      shadow: 'Ein scharfer Gedanke kann verletzen, wenn er ohne Wärme geführt wird. Wofür setzt du deine Klinge ein?',
      root: 'Eine Erkenntnis, die du dir erkämpft hast, gibt dir heute Halt.',
      possibility: 'Ein offenes Wort könnte einen Knoten lösen, der lange festsaß.',
      bridge: 'Das Ass der Schwerter verbindet Wahrheit und Frieden. Olive und Palme hängen zu beiden Seiten der Krone.',
    },
    image:
      'Ein einzelnes Schwert steht aufrecht auf einem Berggipfel, die Spitze zum Himmel, von einer kleinen goldenen Krone umschlossen. Links schwebt ein Olivenzweig, rechts ein Palmwedel. Unter dem Gipfel liegen Nebel und ferne Berge im violetten Licht.',
  },
  '02': {
    essence: 'Eine Entscheidung, die aufgeschoben wird, und ein Herz, das sich abschirmt.',
    keywords: 'Unentschieden · Patt · Abwägen',
    roles: {
      situation: 'Zwei Wege halten sich die Waage, und du hast dich noch nicht entschieden.',
      challenge: 'Wer die Augen verbindet, um nicht wählen zu müssen, bleibt auf der Bank sitzen.',
      impulse: 'Nimm dir Zeit, aber leg eine Frist fest und sieh dir beide Seiten offen an.',
      light: 'Du kannst innehalten, bevor du handelst. Diese Ruhe schützt vor vorschnellen Schritten.',
      shadow: 'Das Gleichgewicht kann zur Starre werden, in der Gefühle keinen Platz haben. Was spürst du, wenn du nicht nachdenkst?',
      root: 'Eine Erfahrung, in der eine Wahl wehgetan hat, macht dich heute vorsichtig.',
      possibility: 'Sobald du das Tuch abnimmst, könnte eine Richtung deutlicher werden, als du denkst.',
      bridge: 'Die Zwei verbindet Verstand und Gefühl. Die Schwerter kreuzen sich, und das Meer dahinter bewegt sich weiter.',
    },
    image:
      'Zwei Schwerter kreuzen sich in der Luft über einer steinernen Bank am Meer. Auf der Bank liegt ein weißes, gefaltetes Tuch wie eine abgelegte Augenbinde. Im dunklen Wasser ragen Felsen auf, und eine schmale Mondsichel spiegelt sich.',
  },
  '03': {
    essence: 'Herzschmerz: eine Wahrheit, die trifft.',
    keywords: 'Schmerz · Kummer · Wahrheit',
    roles: {
      situation: 'Etwas hat dich getroffen, und es schmerzt.',
      challenge: 'Der Wunsch, den Schmerz schnell loszuwerden, kann ihn tiefer verstecken.',
      impulse: 'Erlaub dir zu trauern und sag einem vertrauten Menschen, was dich verletzt hat.',
      light: 'Wer Schmerz ehrlich anschaut, verliert die Angst vor ihm. Auch das gehört zu einem lebendigen Herzen.',
      shadow: 'Eine alte Wunde kann zur Geschichte werden, die man immer wieder erzählt. Was braucht sie, um sich zu schließen?',
      root: 'Eine Enttäuschung oder ein harter Satz klingt noch nach.',
      possibility: 'Nach dem Regen könnte eine stillere, klarere Sicht auf das Geschehene entstehen.',
      bridge: 'Die Drei verbindet Schmerz und Wahrheit. Was wehtut, zeigt auch, was dir wichtig ist.',
    },
    image:
      'Drei Schwerter durchbohren ein rotes Herz, das wie aus Glas wirkt. Regen fällt aus schweren Sturmwolken, Tropfen perlen über die glatte Oberfläche. Nichts im Bild beschönigt den Schmerz, und doch bleibt das Herz ganz.',
  },
  '04': {
    essence: 'Rast nach dem Kampf: Ruhe, damit Kraft zurückkehrt.',
    keywords: 'Ruhe · Erholung · Rückzug',
    roles: {
      situation: 'Du bist erschöpft, und dein Körper und Geist bitten um eine Pause.',
      challenge: 'Ruhe fällt schwer, wenn der Kopf weiterkämpft.',
      impulse: 'Leg eine Aufgabe für heute bewusst beiseite und ruh dich aus.',
      light: 'Rückzug ist keine Schwäche. In der Stille sammelt sich, was dich wieder stark macht.',
      shadow: 'Eine Pause kann zum Versteck werden, aus dem man nicht mehr hervorkommt. Ruhst du, oder weichst du aus?',
      root: 'Eine anstrengende Zeit liegt hinter dir und will verdaut werden.',
      possibility: 'Nach einer echten Rast könnte ein Problem kleiner wirken als heute.',
      bridge: 'Die Vier verbindet Kampf und Erholung. Drei Schwerter hängen an der Wand, eines liegt ruhig auf der Bank.',
    },
    image:
      'In einer stillen Steinkammer hängen drei Schwerter mit der Spitze nach unten an der Wand. Ein viertes liegt flach auf einer Steinbank. Durch ein schmales Bogenfenster fällt violettes Licht in den Raum.',
  },
  '05': {
    essence: 'Ein Sieg, der leer schmeckt: Streit, nach dem keiner gewinnt.',
    keywords: 'Konflikt · Niederlage · Stolz',
    roles: {
      situation: 'Ein Streit ist vorbei, aber das Feld sieht nicht nach Gewinnern aus.',
      challenge: 'Recht behalten zu wollen kann mehr kosten, als es einbringt.',
      impulse: 'Frag dich, ob dieser Kampf es wert ist, und lass ihn notfalls fallen.',
      light: 'Du erkennst, wann ein Sieg zu teuer wird. Diese Einsicht ist eine Form von Stärke.',
      shadow: 'Wer gewinnen muss, verliert manchmal die Menschen um sich. Welcher Kampf ist eigentlich schon vorbei?',
      root: 'Ein früherer Konflikt hat Spuren hinterlassen, die noch im Sand liegen.',
      possibility: 'Ein Schritt zurück könnte Raum für eine ehrliche Versöhnung schaffen.',
      bridge: 'Die Fünf verbindet Stolz und Einsicht. Manche Schwerter darf man liegen lassen.',
    },
    image:
      'An einem grauen Strand stecken drei Schwerter aufrecht im nassen Sand, zwei weitere liegen achtlos davor. Dunkle Sturmwolken hängen über dem aufgewühlten Meer. Es sieht aus wie nach einem Streit, den niemand gewonnen hat.',
  },
  '06': {
    essence: 'Übergang: von unruhigem Wasser zu einem stilleren Ufer.',
    keywords: 'Übergang · Weiterziehen · Beruhigung',
    roles: {
      situation: 'Du verlässt eine schwierige Lage und bist unterwegs zu etwas Ruhigerem.',
      challenge: 'Altes Gepäck fährt mit, auch wenn das Ufer schon wechselt.',
      impulse: 'Lass eine Sorge bewusst zurück und richte den Blick nach vorn.',
      light: 'Du hast den Mut, Unruhe hinter dir zu lassen. Jeder Ruderschlag bringt dich ruhigeren Gewässern näher.',
      shadow: 'Weiterziehen hilft wenig, wenn man die Schwerter überallhin mitnimmt. Was davon darf zurückbleiben?',
      root: 'Eine bewegte Zeit hat dich gelehrt, wann es Zeit ist zu gehen.',
      possibility: 'Am anderen Ufer könnte eine Umgebung warten, in der du wieder durchatmest.',
      bridge: 'Die Sechs verbindet Abschied und Ankommen. Das Wasser wird ruhiger, je näher das Ufer kommt.',
    },
    image:
      'Ein kleines Holzboot treibt auf dem Wasser, sechs Schwerter stehen aufrecht darin. Vorn ist das Wasser noch bewegt, zum bewaldeten Ufer hin wird es glatt. Der Himmel dämmert violett.',
  },
  '07': {
    essence: 'Heimlichkeit und List: etwas wird an anderen vorbei erledigt.',
    keywords: 'List · Strategie · Heimlichkeit',
    roles: {
      situation: 'Etwas geschieht im Verborgenen, vielleicht durch dich, vielleicht um dich herum.',
      challenge: 'Allein durchkommen zu wollen heißt oft, mehr mitzunehmen, als sich tragen lässt.',
      impulse: 'Prüf, ob dein Weg offen sein könnte, statt heimlich.',
      light: 'Du kannst klug und strategisch handeln, wenn der direkte Weg versperrt ist.',
      shadow: 'Eine Abkürzung kann Vertrauen kosten, auch dein eigenes. Was müsstest du verbergen, und warum?',
      root: 'Eine Erfahrung, in der Offenheit dir geschadet hat, macht dich vorsichtig.',
      possibility: 'Ein klügerer, ehrlicher Weg könnte sich zeigen, wenn du nicht alles allein lösen willst.',
      bridge: 'Die Sieben verbindet Geschick und Aufrichtigkeit. Zwei Schwerter bleiben stehen, als Zeichen dafür, was nicht mitgenommen wurde.',
    },
    image:
      'Vor gestreiften Zelten stecken zwei Schwerter im Gras. Im Vordergrund liegen fünf weitere in einem gestreiften Tuch zusammengeschnürt, wie eilig fortgetragen und abgelegt. Nebel liegt über dem Lager im frühen Morgen.',
  },
  '08': {
    essence: 'Sich gefangen fühlen, obwohl der Weg hinaus offen ist.',
    keywords: 'Enge · Gedankenkreis · Ausweg',
    roles: {
      situation: 'Du fühlst dich eingeengt, und jede Richtung scheint versperrt.',
      challenge: 'Die Gedanken kreisen so eng, dass die Lücken im Kreis unsichtbar werden.',
      impulse: 'Such einen einzigen kleinen Schritt, der heute möglich ist.',
      light: 'Wer erkennt, dass die Enge auch im Kopf entsteht, hat schon ein Stück Freiheit gewonnen.',
      shadow: 'Die Hilflosigkeit kann vertraut werden und Schutz vor Entscheidungen bieten. Welches Schwert steht dir wirklich im Weg?',
      root: 'Alte Überzeugungen über das, was du kannst oder darfst, ziehen ihre Kreise.',
      possibility: 'Ein Perspektivwechsel könnte die Lücke zeigen, durch die du gehen kannst.',
      bridge: 'Die Acht verbindet Gefangensein und Freiheit. Das Tuch liegt bereits am Boden.',
    },
    image:
      'Acht Schwerter stecken in einem lockeren Kreis im sumpfigen Boden, mit Lücken zwischen ihnen. In der Mitte liegt ein weißes Tuch im feuchten Gras. In der Ferne zeichnet sich eine Burg mit einem einzelnen Licht ab.',
  },
  '09': {
    essence: 'Nächtliche Sorgen, die größer wirken als am Tag.',
    keywords: 'Sorge · Schlaflosigkeit · Grübeln',
    roles: {
      situation: 'Sorgen halten dich wach und wiegen schwerer als sonst.',
      challenge: 'Das Grübeln nährt sich selbst und malt Bilder, die größer sind als die Lage.',
      impulse: 'Schreib deine Sorgen auf, und frag dich bei jeder, was davon jetzt wirklich ist.',
      light: 'Du nimmst Dinge ernst und fühlst tief. Diese Sorgfalt ist eine Kraft, wenn sie Grenzen bekommt.',
      shadow: 'Angst lebt gern im Dunkeln und im Alleinsein. Mit wem könntest du teilen, was dich wach hält?',
      root: 'Eine Last, die du lange allein getragen hast, meldet sich in stillen Stunden.',
      possibility: 'Bei Tageslicht und im Gespräch könnte eine Sorge ihre Schärfe verlieren.',
      bridge: 'Die Neun verbindet Nacht und Morgen. Die Kerze brennt, auch wenn der Raum dunkel ist.',
    },
    image:
      'An einer dunklen Wand hängen neun Schwerter waagerecht übereinander, wie Gedanken in einer langen Nacht. Darunter steht ein schmales Bett mit zerwühlter Decke. Auf einem Hocker daneben brennt eine kleine Kerze.',
  },
  '10': {
    essence: 'Ein schmerzhaftes Ende, das den Tiefpunkt markiert.',
    keywords: 'Ende · Tiefpunkt · Neuanfang',
    roles: {
      situation: 'Etwas ist an sein Ende gekommen, endgültiger, als du wolltest.',
      challenge: 'Im Schmerz des Endes ist schwer zu sehen, dass es nicht tiefer gehen muss.',
      impulse: 'Erkenne an, dass etwas vorbei ist, und gönn dir Zeit, dich zu sammeln.',
      light: 'Ein Tiefpunkt hat auch etwas Befreiendes. Von hier aus führt jeder Weg nach oben.',
      shadow: 'Manches Ende wird größer gemacht, als es ist. Ist wirklich alles vorbei oder ein bestimmter Teil?',
      root: 'Eine lange Belastung hat sich bis zu diesem Punkt zugespitzt.',
      possibility: 'Am Horizont liegt schon ein Streifen Licht, und mit ihm die Möglichkeit eines neuen Tages.',
      bridge: 'Die Zehn verbindet Ende und Anfang. Hinter den Schwertern beginnt der Morgen.',
    },
    image:
      'Zehn Schwerter stecken tief in rissigem, dunklem Boden. Der Himmel darüber ist schwarz, doch am Horizont leuchtet ein goldener Streifen, wo das Licht zurückkehrt. Die Nacht weicht schon, auch wenn sie noch über dem Land liegt.',
  },
  page: {
    essence: 'Ein wacher, neugieriger Geist, der Fragen stellt.',
    keywords: 'Wachheit · Neugier · Wahrheitssuche',
    roles: {
      situation: 'Neue Gedanken und Fragen wirbeln auf, und du willst verstehen.',
      challenge: 'Neugier kann in Misstrauen kippen, wenn jede Antwort nur neue Zweifel weckt.',
      impulse: 'Stell eine Frage, die du bisher nicht zu stellen gewagt hast.',
      light: 'Dein Geist ist hellwach und beweglich. Du merkst schnell, wenn etwas nicht stimmt.',
      shadow: 'Scharfe Worte können schneller sein als das Nachdenken. Wo hilft heute eher ein Zuhören?',
      root: 'Eine frühe Lust am Fragen und Wissen ist noch immer dein Werkzeug.',
      possibility: 'Eine Nachricht oder Idee könnte frischen Wind in festgefahrene Gedanken bringen.',
      bridge: 'Der Bube verbindet Neugier und Wachsamkeit. Das Band flattert, das Schwert steht still.',
    },
    image:
      'Auf einem windigen Hügel steht ein Schwert aufrecht im Fels, an seinem Griff flattert ein helles Band. Vögel ziehen über einen bewegten Himmel. Das Gras biegt sich im Wind, und alles ist in Bewegung, nur die Klinge nicht.',
  },
  knight: {
    essence: 'Schnelles Denken, schnelles Handeln: ein Sturm mit Ziel.',
    keywords: 'Entschlossenheit · Tempo · Direktheit',
    roles: {
      situation: 'Eine Lage verlangt rasches, entschlossenes Handeln.',
      challenge: 'Im Sturm des Tuns bleiben Feingefühl und Folgen leicht auf der Strecke.',
      impulse: 'Handle entschlossen, aber prüf vorher, ob du in die richtige Richtung reitest.',
      light: 'Du kannst klar und furchtlos handeln, wenn andere noch zögern.',
      shadow: 'Direktheit ohne Rücksicht hinterlässt Spuren. Wem bist du in deinem Eifer zu nahe gekommen?',
      root: 'Erfahrungen, in denen Zögern teuer war, treiben dich heute an.',
      possibility: 'Mit deiner Entschlossenheit könnte ein festgefahrenes Thema in Bewegung kommen.',
      bridge: 'Der Ritter verbindet Wind und Richtung. Der Baum biegt sich, das Pferd hält Kurs.',
    },
    image:
      'Ein grauweißes Pferd ohne Reiter springt im Galopp über einen windigen Hang, mit blauer Satteldecke und einem Schwert am Sattel. Ein einzelner Baum biegt sich am Rand im Sturm. Wolken jagen über die fernen Berge.',
  },
  queen: {
    essence: 'Klare Sicht und ehrliche Worte, gewonnen aus Erfahrung.',
    keywords: 'Klarheit · Unabhängigkeit · Ehrlichkeit',
    roles: {
      situation: 'Ein klarer Blick und ehrliche Worte sind gerade wichtiger als Gefälligkeit.',
      challenge: 'Klarheit kann kühl wirken, wenn ihr die Wärme fehlt.',
      impulse: 'Sag freundlich, aber deutlich, was du siehst.',
      light: 'Du lässt dich nicht täuschen, auch nicht von dir selbst. Deine Ehrlichkeit schafft Vertrauen.',
      shadow: 'Erfahrene Enttäuschung kann zu einem Panzer werden, der niemanden mehr hereinlässt. Wo darfst du weicher sein?',
      root: 'Schwierige Erfahrungen haben deinen Blick geschärft und deine Unabhängigkeit geformt.',
      possibility: 'Ein offenes, klares Gespräch könnte eine Lage befreien, die lange unausgesprochen war.',
      bridge: 'Die Königin verbindet Schärfe und Weite. Der Himmel über ihrem Thron ist hell und offen.',
    },
    image:
      'Ein schlichter Steinthron steht auf einem Felsen hoch über einem Wolkenmeer. An seiner Armlehne lehnt ein Schwert. Der Himmel ist hell und klar, und ein einzelner Vogel zieht seine Kreise.',
  },
  king: {
    essence: 'Urteilskraft: ein klarer Verstand, der gerecht entscheidet.',
    keywords: 'Urteilskraft · Autorität · Fairness',
    roles: {
      situation: 'Eine Entscheidung braucht einen klaren Kopf und faire Maßstäbe.',
      challenge: 'Strenge Logik kann vergessen, dass hinter jeder Frage auch Menschen stehen.',
      impulse: 'Wäge die Fakten ab und entscheide dann, ohne lange zu zögern.',
      light: 'Du kannst Dinge nüchtern betrachten und gerecht urteilen. Andere verlassen sich auf deine Klarheit.',
      shadow: 'Autorität kann starr werden, wenn sie keinen Widerspruch mehr zulässt. Wann hast du dich zuletzt umstimmen lassen?',
      root: 'Lange Erfahrung im Abwägen hat dir deine Urteilskraft gegeben.',
      possibility: 'Eine klare, faire Entscheidung könnte Ordnung in eine unübersichtliche Lage bringen.',
      bridge: 'Der König verbindet Verstand und Verantwortung. Sein Thron steht hoch, und die Wolken liegen unter ihm.',
    },
    image:
      'Ein hoher, strenger Steinthron steht auf einem Felsen, umgeben von ziehenden Wolken. Ein Schwert lehnt aufrecht am Sitz. Zwei Vögel fliegen über den dunkelvioletten Himmel.',
  },
});
