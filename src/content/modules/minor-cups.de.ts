/**
 * Modul minor-cups, Deutsch (KA3): die Kelche, Stufe 1. Je Karte Essenz, drei Schlagworte, die acht
 * Rollen der Legungen und „Was das Bild zeigt“. Bedeutungen nach der Überlieferung (Rider-Waite-Smith),
 * beschrieben wird das gemalte Bild dieses Decks: keine Menschen, nur Gegenstände, Orte und Spuren.
 */
import { minorTable } from './minor-tables.ts';
import type { TextTable } from './registry.ts';

export const texts: TextTable = minorTable('cups', {
  '01': {
    essence: 'Ein Herz, das überfließt, und der leise Anfang einer neuen Nähe.',
    keywords: 'Gefühl · Fülle · Neubeginn',
    roles: {
      situation: 'Ein Gefühl ist frisch erwacht und sucht seinen Weg nach außen.',
      challenge: 'Du hältst vielleicht zurück, was eigentlich fließen möchte.',
      impulse: 'Lass eine Zuneigung sichtbar werden, im Kleinen und ohne Bedingung.',
      light: 'Deine Wärme hat Raum zum Überfließen. Wer schenkt, ohne zu rechnen, fühlt sich oft selbst beschenkt.',
      shadow: 'Ein überfließender Kelch kann auch leer laufen. Achte darauf, dass du dir selbst etwas übrig lässt.',
      root: 'Ein Moment echter Zuwendung klingt nach, einer, in dem dein Herz weit wurde.',
      possibility: 'Eine neue Verbindung könnte sich öffnen, zu einem Menschen, einer Sache oder zu dir selbst.',
      bridge: 'Das Ass verbindet Geben und Empfangen. Beides kommt aus derselben Quelle.',
    },
    image:
      'Eine weite goldene Schale steht auf einem flachen Stein mitten in einem stillen Teich. Über ihren Rand fallen fünf dünne Wasserfäden ins Becken, daneben öffnet sich eine weiße Seerose. Das Wasser hört nicht auf zu fließen, und der Teich nimmt es ruhig auf.',
  },
  '02': {
    essence: 'Zwei Herzen, die sich begegnen: Verbindung auf Augenhöhe.',
    keywords: 'Verbindung · Gegenseitigkeit · Nähe',
    roles: {
      situation: 'Zwischen dir und etwas oder jemandem entsteht eine Verbindung auf Augenhöhe.',
      challenge: 'Nähe braucht beide Seiten. Vielleicht gibst du mehr, als zurückkommt, oder umgekehrt.',
      impulse: 'Sag offen, was dir diese Verbindung bedeutet, und hör ebenso offen zu.',
      light: 'Gegenseitiger Respekt trägt diese Begegnung. Zwei Eigene können sich verbinden, ohne sich aufzugeben.',
      shadow: 'Die Sehnsucht nach Einklang kann Unterschiede verwischen, die wichtig wären. Bleib bei dir, auch in der Nähe.',
      root: 'Eine frühere Verbindung, in der du dich gesehen gefühlt hast, prägt, was du heute suchst.',
      possibility: 'Aus einem ersten Schritt aufeinander zu könnte eine Partnerschaft wachsen, beruflich oder persönlich.',
      bridge: 'Die Zwei der Kelche verbindet Nähe und Eigenständigkeit. Die Ranken umschlingen sich, die Kelche bleiben zwei.',
    },
    image:
      'Zwei Kelche stehen einander zugewandt auf einem glatten Uferstein, nah, aber ohne sich zu berühren. Von beiden Seiten wachsen Ranken empor, eine mit rosa Rosen, eine mit weißen Blüten, und verflechten sich in der Luft über ihnen. Dahinter liegen ein stiller See und weiche Hügel.',
  },
  '03': {
    essence: 'Geteilte Freude, Freundschaft und das Feiern dessen, was gelungen ist.',
    keywords: 'Freundschaft · Feier · Gemeinschaft',
    roles: {
      situation: 'Gemeinschaft und gute Verbindungen tragen gerade mehr, als du allein könntest.',
      challenge: 'Im Trubel des Feierns kann untergehen, was einzelne von euch eigentlich bewegt.',
      impulse: 'Teile etwas Gutes mit Menschen, die dir wohlgesinnt sind.',
      light: 'Freude wächst, wenn sie geteilt wird. Freundschaften geben dir Rückhalt und Leichtigkeit zugleich.',
      shadow: 'Wo ausschließlich gefeiert wird, bleibt manches Gespräch ungeführt. Wartet etwas unter der guten Stimmung?',
      root: 'Gemeinsam Erreichtes und alte Freundschaften bilden einen Boden, auf dem du stehst.',
      possibility: 'Ein Kreis von Menschen, mit denen du lachen und planen kannst, könnte sich weiten.',
      bridge: 'Die Drei verbindet das Eigene mit dem Gemeinsamen. Jeder Kelch bleibt voll, und doch stehen sie Rand an Rand.',
    },
    image:
      'Drei Kelche stehen dicht beisammen auf einem runden Steintisch im Obstgarten, ihre Ränder berühren sich fast. Um sie liegt ein lockerer Kranz aus Trauben, Birnen und Blüten. Durch das Laub fällt Licht in Flecken, wie an einem warmen Spätsommertag.',
  },
  '04': {
    essence: 'Rückzug und Überdruss, die den Blick für ein neues Angebot trüben.',
    keywords: 'Rückzug · Überdruss · Besinnung',
    roles: {
      situation: 'Etwas Vertrautes hat seinen Reiz verloren, und du ziehst dich innerlich zurück.',
      challenge: 'Im Grübeln über das, was fehlt, kann ein Angebot unbemerkt an dir vorbeiziehen.',
      impulse: 'Heb den Blick und prüf, ob dir gerade etwas gereicht wird, das du übersehen hast.',
      light: 'Rückzug kann klug sein. Wer innehält, merkt, was wirklich nährt und was nur gewohnt ist.',
      shadow: 'Aus Besinnung kann Abwehr werden, die nichts Neues mehr hereinlässt. Was würdest du sehen, wenn du dich umdrehst?',
      root: 'Eine Zeit der Sättigung oder Enttäuschung liegt hinter dieser Zurückhaltung.',
      possibility: 'Etwas, das dir schon angeboten wird, könnte neuen Geschmack in den Alltag bringen.',
      bridge: 'Die Vier verbindet Rückzug und Offenheit. Du darfst unter deinem Baum sitzen bleiben und trotzdem hinschauen.',
    },
    image:
      'Am Fuß eines alten Baumes stehen drei Kelche in einer Reihe im Gras. Ein vierter schwebt etwas abseits in der Luft, getragen von einem leuchtenden Nebelstreif, als würde er gereicht. Eine schmale Mondsichel steht am Abendhimmel, und über allem liegt die Stille eines Abends, an dem nichts drängt.',
  },
  '05': {
    essence: 'Trauer um das Verschüttete und zwei Kelche, die noch stehen.',
    keywords: 'Verlust · Trauer · Was bleibt',
    roles: {
      situation: 'Etwas ist verloren gegangen oder anders gekommen, und das tut weh.',
      challenge: 'Der Blick auf das Verschüttete kann verdecken, was noch da ist.',
      impulse: 'Gib der Trauer ihren Raum und dreh dich dann zu dem, was geblieben ist.',
      light: 'Trauer zeigt, wie viel dir etwas bedeutet hat. Wer sie zulässt, kann sie mit der Zeit tragen.',
      shadow: 'Bedauern kann zur Gewohnheit werden, die keinen Trost mehr hereinlässt. Was steht hinter dir, das du noch nicht angesehen hast?',
      root: 'Ein Verlust oder eine Enttäuschung wirkt nach und färbt den Blick.',
      possibility: 'Über die Brücke führt ein Weg zu einem Licht, das schon brennt. Er beginnt, sobald du bereit bist.',
      bridge: 'Die Fünf verbindet Abschied und Weitergehen. Beides darf nebeneinander bestehen.',
    },
    image:
      'Am dunklen Flussufer liegen drei Kelche umgestoßen im Vordergrund, ihr Inhalt ist in die Erde gesickert. Zwei stehen aufrecht und voll ein Stück dahinter. Über den Fluss führt eine kleine Steinbrücke zu einem fernen, erleuchteten Haus.',
  },
  '06': {
    essence: 'Erinnerung, Kindheit und die einfache Freude am Schenken.',
    keywords: 'Erinnerung · Unschuld · Großzügigkeit',
    roles: {
      situation: 'Erinnerungen werden lebendig und erzählen von dem, was dir einmal wichtig war.',
      challenge: 'Der Glanz der Vergangenheit kann die Gegenwart blasser erscheinen lassen, als sie ist.',
      impulse: 'Schenk etwas Kleines ohne Anlass, so wie früher.',
      light: 'In dir lebt eine kindliche Freude, die keine Gründe braucht. Sie macht dich offen und freundlich.',
      shadow: 'Die Sehnsucht nach früher kann zu einem Ort werden, an dem man sich versteckt. Was davon gehört ins Heute?',
      root: 'Eine frühe Erfahrung von Geborgenheit und Spiel trägt dich bis heute.',
      possibility: 'Eine alte Freundschaft oder ein vergessenes Talent könnte wieder Raum bekommen.',
      bridge: 'Die Sechs verbindet das Kind, das du warst, mit dem Menschen, der du bist.',
    },
    image:
      'In einem alten, sonnigen Hof stehen fünf Kelche auf einer niedrigen Mauer, jeder gefüllt mit kleinen weißen Sternblüten. Ein sechster steht vorn auf einer abgetretenen Steinstufe. Weinlaub rankt über die Mauer, und das Licht fällt warm wie an einem Nachmittag aus Kindertagen.',
  },
  '07': {
    essence: 'Viele verlockende Möglichkeiten und die Frage, welche davon trägt.',
    keywords: 'Wünsche · Wahl · Tagtraum',
    roles: {
      situation: 'Viele Möglichkeiten glänzen gleichzeitig, und keine ist schon entschieden.',
      challenge: 'Im Schwärmen von allem kann die eine Entscheidung ausbleiben, die du brauchst.',
      impulse: 'Wähl eine Möglichkeit aus und prüf sie an einem konkreten Schritt.',
      light: 'Deine Vorstellungskraft ist reich. Sie zeigt dir, was alles möglich wäre.',
      shadow: 'Manches Leuchten ist nur Nebel. Welche deiner Wünsche halten auch bei Tageslicht?',
      root: 'Ein Wunsch, der lange Traum geblieben ist, wirkt in deinen Möglichkeiten mit.',
      possibility: 'Wenn sich der Nebel lichtet, könnte eine Wahl klar werden, die zu dir passt.',
      bridge: 'Die Sieben verbindet Träumen und Wählen. Erst beides zusammen macht einen Wunsch greifbar.',
    },
    image:
      'Sieben Kelche schweben in einer Wolkenbank, vier in der oberen Reihe, drei in der unteren. In jedem liegt etwas Leuchtendes: ein Edelstein, ein Lorbeerkranz, eine kleine Burg, ein Stern, eine Rose, eine Perle und ein Licht unter einem Schleier. Nichts davon ist gewählt, und alles lockt.',
  },
  '08': {
    essence: 'Weggehen von dem, was nicht mehr erfüllt, auf der Suche nach mehr Sinn.',
    keywords: 'Aufbruch · Loslassen · Sinnsuche',
    roles: {
      situation: 'Etwas Aufgebautes erfüllt dich nicht mehr, auch wenn es von außen vollständig wirkt.',
      challenge: 'Weggehen fällt schwer, wenn so viel Mühe in dem steckt, was zurückbleibt.',
      impulse: 'Erlaube dir, einen Schritt fortzugehen und zu sehen, was dir fehlt.',
      light: 'Du spürst, wenn etwas nicht mehr stimmt. Diese Ehrlichkeit mit dir selbst ist mutig.',
      shadow: 'Nicht jede Lücke verlangt, alles zurückzulassen. Fehlt wirklich das Ganze oder ein bestimmtes Stück?',
      root: 'Eine Phase, in der du viel aufgebaut hast, hat dich hierher gebracht.',
      possibility: 'Auf dem Weg durch die Hügel könnte sich zeigen, wonach du eigentlich suchst.',
      bridge: 'Die Acht verbindet Dankbarkeit für das Gewesene mit dem Mut, weiterzugehen.',
    },
    image:
      'Acht Kelche sind an einem felsigen Ufer gestapelt, fünf unten und drei darüber, mit einer sichtbaren Lücke in der oberen Reihe. Ein schmaler Weg führt zwischen dunklen Hügeln von ihnen fort. Darüber steht eine dünne Mondsichel.',
  },
  '09': {
    essence: 'Zufriedenheit, Genuss und das Gefühl, dass ein Wunsch sich erfüllt hat.',
    keywords: 'Zufriedenheit · Genuss · Erfüllung',
    roles: {
      situation: 'Vieles ist gut, wie es ist, und du darfst es genießen.',
      challenge: 'Zufriedenheit kippt leicht in Selbstgefälligkeit, wenn sie sich vor allem nach außen zeigt.',
      impulse: 'Freu dich ausdrücklich an etwas, das dir gelungen ist.',
      light: 'Du weißt, was dir guttut, und kannst es dir gönnen. Genuss ohne schlechtes Gewissen ist eine Stärke.',
      shadow: 'Eine volle Reihe kann auch eine Fassade sein. Erfüllt dich das, was du zeigst, auch im Stillen?',
      root: 'Geduld und frühere Mühe haben dir diese Fülle möglich gemacht.',
      possibility: 'Ein lang gehegter Wunsch könnte greifbar werden, wenn du ihn klar aussprichst.',
      bridge: 'Die Neun verbindet Genießen und Dankbarkeit. Wer dankt, genießt doppelt.',
    },
    image:
      'Neun Kelche stehen nebeneinander auf einem geschwungenen Holzbord, über das ein tiefblaues Tuch fällt. Davor wartet eine leere, gepolsterte Bank. Warmes Abendlicht wirft den Schatten eines Fensters an die Wand.',
  },
  '10': {
    essence: 'Harmonie, Zugehörigkeit und ein Zuhause, in dem das Herz ruht.',
    keywords: 'Harmonie · Familie · Heimkommen',
    roles: {
      situation: 'Verbundenheit und ein Gefühl von Zuhause prägen diese Lage.',
      challenge: 'Das Ideal vom vollkommenen Glück kann Druck machen, wo kleine Unstimmigkeiten dazugehören.',
      impulse: 'Verbring bewusst Zeit mit den Menschen, bei denen du dich zu Hause fühlst.',
      light: 'Du weißt, wo du hingehörst. Dieses Wissen gibt dir Halt und macht dich großzügig.',
      shadow: 'Harmonie um jeden Preis kann wichtige Gespräche verschieben. Wo braucht euer Frieden ein ehrliches Wort?',
      root: 'Erfahrungen von Familie, Freundschaft oder Gemeinschaft prägen, was du unter Zuhause verstehst.',
      possibility: 'Nach einer unruhigen Zeit könnte ein Gefühl von Ankommen wachsen.',
      bridge: 'Die Zehn verbindet das eigene Glück mit dem der anderen. Der Regenbogen spannt sich über alle.',
    },
    image:
      'Zehn Kelche hängen in einem klaren Bogen am Himmel, über einem Regenbogen. Darunter liegen ein kleines Haus mit rotem Dach, ein gewundener Fluss und grüne Felder nach dem Regen. Alles im Bild erzählt vom Ankommen.',
  },
  page: {
    essence: 'Ein spielerisches Gefühl, eine Ahnung oder eine zarte Botschaft des Herzens.',
    keywords: 'Neugier · Gefühl · Botschaft',
    roles: {
      situation: 'Eine überraschende Empfindung oder Idee taucht auf und möchte ernst genommen werden.',
      challenge: 'Ein zartes Gefühl wird leicht als kindisch abgetan, bevor es sich zeigen durfte.',
      impulse: 'Begegne dem Unerwarteten mit Neugier statt mit Urteil.',
      light: 'Du bist offen für Zeichen und Stimmungen. Diese Empfänglichkeit macht dich kreativ.',
      shadow: 'Gefühle, die nur gespielt werden, bleiben flach. Wo nimmst du deine Empfindungen nicht ganz ernst?',
      root: 'Eine frühe Freude an Fantasie und Spiel ist noch in dir lebendig.',
      possibility: 'Eine kleine Überraschung, ein Fisch im Kelch, könnte dir einen neuen Zugang zu deinen Gefühlen zeigen.',
      bridge: 'Der Bube verbindet Gefühl und Neugier. Er lernt das Herz kennen, indem er hineinschaut.',
    },
    image:
      'Ein Kelch steht auf einem nassen Uferstein am Rand des bewegten Meeres. Über seinen Rand schaut ein kleiner blauer Fisch. Neben dem Kelch liegt ein hellblaues Band, und der Morgen ist frisch.',
  },
  knight: {
    essence: 'Dem Herzen folgen: Romantik, Ideale und ein sanfter Aufbruch.',
    keywords: 'Romantik · Ideal · Hingabe',
    roles: {
      situation: 'Ein Angebot, eine Einladung oder ein Gefühl drängt dich, dem Herzen zu folgen.',
      challenge: 'Ideale können schöner sein als die Wirklichkeit, der sie begegnen.',
      impulse: 'Folge deinem Gefühl, aber geh den Weg Schritt für Schritt.',
      light: 'Du begegnest der Welt mit Wärme und Fantasie. Dein Idealismus kann andere berühren.',
      shadow: 'Wer nur nach dem schönen Bild sucht, übersieht leicht das Echte. Liebst du gerade einen Menschen oder eine Vorstellung?',
      root: 'Ein Traum von Nähe oder Schönheit begleitet dich schon lange.',
      possibility: 'Eine Einladung des Herzens könnte dich an einen Fluss führen, den du noch nicht kennst.',
      bridge: 'Der Ritter verbindet Gefühl und Bewegung. Er trägt den Kelch, ohne etwas zu verschütten.',
    },
    image:
      'Ein ruhiges weißes Pferd ohne Reiter steht am Ufer eines langsamen Flusses, den Kopf leicht gesenkt, mit einer meerblauen Satteldecke. Vor ihm steht ein Kelch auf einem Stein. Hügel liegen in der Ferne, und silbernes Licht glänzt auf dem Wasser.',
  },
  queen: {
    essence: 'Mitgefühl, Intuition und eine Fürsorge, die nicht ertrinkt.',
    keywords: 'Mitgefühl · Intuition · Geborgenheit',
    roles: {
      situation: 'Gefühlstiefe und Einfühlung sind gerade gefragt, bei dir und um dich.',
      challenge: 'Wer alles mitfühlt, verliert leicht die eigene Grenze.',
      impulse: 'Hör auf dein Gespür und schütze, was in dir wertvoll ist.',
      light: 'Du kannst Gefühle halten, ohne von ihnen fortgerissen zu werden. Andere finden bei dir einen sicheren Ort.',
      shadow: 'Fürsorge kann zur Last werden, wenn sie nie zurückfließt. Wer sorgt gerade für dich?',
      root: 'Erfahrungen, in denen du für andere da warst, haben dein Mitgefühl geformt.',
      possibility: 'Wenn du deinem inneren Wissen traust, könnte eine stille Klarheit entstehen.',
      bridge: 'Die Königin verbindet Offenheit und Schutz. Ihr Kelch hat einen Deckel, und das ist gut so.',
    },
    image:
      'Ein leerer Sitz in Form einer Muschel steht auf einem Kieselstrand direkt am Wasser. Auf dem Polster ruht ein besonders verzierter Kelch, mit einem kleinen gewölbten Deckel verschlossen. Über einer Armlehne liegt ein gefaltetes blassblaues Tuch, und das Meer ist still.',
  },
  king: {
    essence: 'Gefühle, die tief sind und doch gelassen getragen werden.',
    keywords: 'Gelassenheit · Reife · Diplomatie',
    roles: {
      situation: 'Um dich herum bewegt sich viel, und Ruhe im Gefühl ist gefragt.',
      challenge: 'Gelassenheit kann zur Maske werden, hinter der du Gefühle wegschiebst.',
      impulse: 'Bleib ruhig, ohne kalt zu werden, und sprich aus, was dich bewegt.',
      light: 'Du kannst Wellen aushalten, ohne unterzugehen. Deine ruhige Wärme schafft Vertrauen.',
      shadow: 'Wer seine Gefühle immer im Griff hat, lässt sie manchmal nicht mehr zu. Wann hast du zuletzt etwas wirklich gespürt?',
      root: 'Stürmische Zeiten haben dich gelehrt, fest zu bleiben, wenn das Wasser steigt.',
      possibility: 'Aus deiner Ruhe könnte eine Aufgabe wachsen, in der du andere durch bewegte Zeiten begleitest.',
      bridge: 'Der König verbindet Herz und Verstand. Kelch und Zepter liegen nebeneinander auf demselben Sitz.',
    },
    image:
      'Ein schlichter Steinsitz steht auf einem flachen Felsen, umgeben von sanft bewegtem Meer. Auf dem Sitz liegen ein Kelch und ein kurzes Zepter mit einer Lotosknospe. Weit draußen am Horizont fährt ein kleines Segelschiff.',
  },
});
