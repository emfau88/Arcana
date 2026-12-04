# ARCANA · Prompts für die 56 Karten der Kleinen Arkana (Bulk B9)

**Stand:** 05.12.2026 · **Status:** **alle 56 Bilder liegen als Master vor und sind geprüft** (D-127, D-128, S-124, S-125). Keine Karte muss neu erzeugt werden. Noch nichts in die App eingebaut. Einbau: `docs/product/MINOR_ARCANA_PLAN.md`.

Die 56 Karten sollen aussehen wie die 22 vorhandenen (Deck v2, `docs/assets/deck-overview-v2.webp`): gemalt, ruhig, **ohne Menschen und Gesichter**, ohne Text und Zahlen im Bild. Stilblock und Lichtfamilien sind wörtlich aus `docs/assets/card-prompts.md` übernommen.

## So gehst du vor

1. **Zuerst die Stilprobe, nicht alle 56.** Vier Karten: `card-cups-01`, `card-swords-03`, `card-coins-10`, `card-wands-knight`. Sie decken ein Ass, eine dunkle Karte, eine Karte mit vielen Gegenständen und eine Hofkarte ab. Erst wenn die vier zum Deck passen, den Rest erzeugen.
2. **Ein neuer Chat je Farbe** (14 Bilder). In langen Chats driftet der Stil.
3. Im neuen Chat **drei Referenzbilder anhängen**, aus `%USERPROFILE%\Documents\ARCANA-Assets\deck-v2-masters\png`: `card-magician.png` (zeigt die vier Gegenstände), `card-star.png` (Dämmerung), `card-temperance.png` (Licht). Dann den **Master-Prompt** unten einfügen.
4. Danach je Nachricht **eine Kartenzeile** einfügen (`CARD card-cups-01 …`). ChatGPT erzeugt ein Bild je Nachricht.
5. Jedes Bild gegen die **Abnahme** unten prüfen. Stimmt die Anzahl nicht: „Regenerate. There must be exactly N <Gegenstand>, arranged as described.“
6. Speichern als **PNG mit genau dem Namen der Karte** (`card-cups-01.png`), Hochformat 1024 × 1536 oder größer, in einen Ordner je Farbe. Mir den Pfad nennen; Export, Rahmen und Prüfung übernehme ich.

**Reihenfolge der Lieferung:** Stilprobe (4) → Kelche → Stäbe → Schwerter → Münzen.

## Abnahme je Bild

- Kein Mensch, kein Gesicht, keine Hand, keine Statue einer Person. Tiere nur, wo die Kartenzeile sie nennt.
- Kein Text, keine Buchstaben, keine Zahlen, keine Glyphen, kein Rahmen, kein Wasserzeichen.
- **Anzahl der Gegenstände stimmt genau** und ist auf einen Blick zählbar.
- Die vier Gegenstände sehen aus wie auf der Karte „Der Magier“: flacher Messingkelch, schlanker Holzstab, kurzes gerades Schwert, runde Münze mit einem schlichten Stern.
- Alles Wichtige liegt in der Mitte: innerhalb der mittleren 84 % der Breite und zwischen 15 % und 81 % der Höhe (oben sitzt später das Medaillon, unten die Titelplakette).
- Gleiche Malweise wie die Referenzen: matte Gouache, weiche Verläufe, feine Messinglinien, kein Foto-Look, kein Neon, kein 3D-Rendering.

## Master-Prompt (einmal je Chat, zusammen mit den drei Referenzbildern)

```text
You are painting cards for an existing illustrated oracle deck. The three attached images are finished cards from this deck. Match their painting style, light and palette exactly. I will send one card brief per message, starting with "CARD". For each brief, generate exactly one image and nothing else.

STYLE (applies to every card):
Original illustrated oracle card artwork, portrait 2:3, "night observatory" aesthetic: refined painterly illustration with soft gradients, delicate brass-gold line accents, subtle paper grain, soft controlled light, calm and elegant, rich but restrained detail, symbolic scene, centered composition with a strong readable silhouette, full bleed, no border, no frame, no text, no letters, no numbers, no people, no faces.

A single flat edge-to-edge painting for a fine press oracle book. Matte gouache and translucent ink glazes on fine-grained cotton paper, planes of atmospheric color with selectively sharp hand-painted edges and very fine aged-brass highlights. Detail stays concentrated on the main silhouette. Portrait 2:3 master, ideally 1440 by 2160. All important objects fit inside the central 84% of the width, between 15% and 81% of the height. Continue quiet scenery to the edges and leave breathing room at the top and bottom. Original composition. Unmarked objects and surfaces; no glyphs, calligraphy, decorative borders, corner ornaments, plaques, watermark, signature or religious insignia. No human figures, hands, faces, statues of people or silhouettes of people. Animals only when the brief names them.

THE FOUR SUIT OBJECTS (always drawn the same way, as on the attached Magician card):
- CUP: the brass-gold goblet of the attached Temperance card: round bowl, short stem, a faint iris relief. The same goblet on every Cups card.
- WAND: a slim straight wooden staff with a few fresh green leaf buds near the top.
- SWORD: a short straight steel sword with a plain blade and a simple brass cross-guard.
- COIN: a round gold coin stamped only with one simple five-pointed star.

FOLLOW THE BRIEF: paint the scene exactly as the brief describes it. Keep the described arrangement of the suit objects and every object the brief names. Do not add buildings, fountains, extra flowers or other props the brief does not name, and do not frame the corners with foliage. One focal motif, large quiet areas of sky, water or ground.

LIGHT RULE: use the light family the brief names. Do not put a setting sun on the horizon unless the brief asks for it. SHADOW cards are truly dark, with large near-black areas and one small warm light.

FRAME RULE: a card frame is added later. A round medallion covers the top centre and a title plaque covers the bottom centre, and frame lines run along all four edges. So nothing that matters may sit in the top 15%, the bottom 19% or the outer 8% on either side: arches, treetops and the heads of objects end below the top 15%.

SCALE RULE: suit objects have their real-world size in the scene and rest on or in something (ground, stone, wall, branch) unless the brief says they float or fly.

COUNTING RULE: when a brief says "exactly N", paint exactly N of that object, each one fully visible and clearly separate, arranged as described so they can be counted at a glance. No extra copies in the background, in reflections or as ornaments.

SUIT WORLDS:
- Cups: water. Shores, pools, lakes and rivers; pearl, rose, indigo and silver.
- Wands: fire. Dry hills, sunrise, embers and warm wind; amber, ochre, terracotta and fresh green.
- Swords: air. High passes, wind, clouds and cold clear skies; slate blue, silver and pale gold.
- Coins: earth. Walled gardens, vines, wheat and old stone; deep green, umber and gold.

LIGHT FAMILIES (each brief names one):
- LIGHT: Soft overhead light through warm morning haze, honey gold and pale peach with sage or rose accents, muted purplish depths. Shape the light in broad translucent washes, preserve a clear darker silhouette in the middle register.
- TWILIGHT: Indigo and mist violet with cool silver light falling gently from above, dark aubergine and blue-black depth, sparing warm antique brass. Calm, tactile surfaces. In open landscapes the distant horizon sits around the middle to lower middle of the scene.
- SHADOW: Inky midnight blues and restrained deep wine, large areas of genuine near-black, one small source of soft warm gold. Paint the darks in broad translucent layers and reserve the brightest reflective touch for the focal object. Thoughtful and tranquil.

Reply "Ready" and wait for the first CARD brief.
```

## Kelche (Cups)

```text
CARD card-cups-01 · LIGHT. Exactly one cup stands on a flat stone in the middle of a still lotus pool. Clear water wells over its rim in five thin streams and falls into the pool. One white water lily opens beside the stone. Pale dawn sky, gentle rings on the water.
```

```text
CARD card-cups-02 · LIGHT. Exactly two cups stand facing each other on a smooth shore stone, close but not touching. Two flowering vines, one rose and one white, grow from either side and twine together in the air between them. Calm lake and soft hills behind.
```

```text
CARD card-cups-03 · LIGHT. Exactly three cups stand close together in a small triangle on a garden table, rims almost touching. Around them a loose garland of grapes, pears and summer flowers. Late-summer orchard light, a feeling of shared celebration.
```

```text
CARD card-cups-04 · TWILIGHT. Exactly four cups. Three stand in a neat row on the grass at the foot of an old tree. The fourth floats a little above and to the side, held out by a small curl of luminous mist, unnoticed. Still evening, withdrawn and quiet.
```

```text
CARD card-cups-05 · SHADOW. Exactly five cups on a dark riverbank. Three lie tipped over in the foreground, their contents soaked into the earth. Two stand upright and full a step behind them. Beyond the river a small stone bridge leads to a distant lit house.
```

```text
CARD card-cups-06 · LIGHT. Exactly six cups in an old sunlit courtyard garden, each one filled with small white star-shaped flowers. Five stand along a low wall, one smaller cup stands forward on a worn stone step. Warm childhood-afternoon light.
```

```text
CARD card-cups-07 · TWILIGHT. Exactly seven cups float in a bank of rolling cloud, four in an upper row and three in a lower row. Each holds one softly glowing thing: a jewel, a laurel wreath, a tiny castle, a star, a rose, a pearl, and one a veiled light. Dreamlike, undecided.
```

```text
CARD card-cups-08 · SHADOW. Exactly eight cups stacked on a rocky shore, five in the lower row and three on top, leaving one visible gap in the upper row. A narrow path leads away from them between dark hills under a thin waning moon.
```

```text
CARD card-cups-09 · LIGHT. Exactly nine cups stand side by side on a gently curved wooden shelf draped in deep blue cloth. In front of the shelf an empty cushioned bench. Warm evening light, contented and complete.
```

```text
CARD card-cups-10 · LIGHT. Exactly ten cups hang in the sky in one clean rainbow arc. Below the arc a small cottage with a red roof, a winding river and green fields after rain. Clear, grateful, homecoming.
```

```text
CARD card-cups-page · LIGHT. Exactly one cup stands on a wet shore stone at the edge of a rippling sea. A small blue fish looks out over its rim. A light blue ribbon lies beside the cup. Playful, curious, fresh morning.
```

```text
CARD card-cups-knight · TWILIGHT. A calm white horse without rider stands at the edge of a slow river, head slightly bowed, with a plain sea-blue saddle cloth. Exactly one cup stands on a rock in front of it. Distant hills, silver light on the water.
```

```text
CARD card-cups-queen · TWILIGHT. An empty seat shaped like a scallop shell stands on a pebble beach at the water's edge. On the seat rests exactly one cup, more ornate than the others, closed with a small domed lid. A folded pale-blue veil lies over one armrest. Still sea.
```

```text
CARD card-cups-king · TWILIGHT. A plain stone seat stands on a low flat rock surrounded by gently moving sea. On the seat exactly one cup and a short sceptre topped with a lotus bud. A small sailing ship far out on the horizon. Composed and steady amid the waves.
```

## Stäbe (Wands)

```text
CARD card-wands-01 · LIGHT. Exactly one wand stands upright, planted in the crest of a dry sunlit hill, its green buds bright against the sky. A few loose leaves drift in warm wind. Far below a river valley and a small castle on a rise. Dawn.
```

```text
CARD card-wands-02 · LIGHT. Exactly two wands stand upright, fixed to the stone parapet of a high terrace, one at each side. Between them on the parapet rests a small plain globe. Wide view over a bay, fields and far mountains. A plan not yet begun.
```

```text
CARD card-wands-03 · LIGHT. Exactly three wands stand planted on a cliff top, two close together and one a little apart. Far below, three small ships sail away across a golden sea. Long warm light, patient expectation.
```

```text
CARD card-wands-04 · LIGHT. Exactly four wands stand in a square and carry a garland of flowers, grapes and ribbons strung between their tops like a canopy. Behind them a path leads to a small castle gate. Festive, open, welcoming.
```

```text
CARD card-wands-05 · LIGHT. Exactly five wands lean and cross against each other in a restless, uneven tangle on bare dry ground, none of them lying flat. Dust in the air, hard midday light, friction without harm.
```

```text
CARD card-wands-06 · LIGHT. Exactly six wands. One stands tall in front and carries a green laurel wreath tied with a red ribbon on its top. The other five stand in an even row behind it. Bright open road, quiet triumph.
```

```text
CARD card-wands-07 · TWILIGHT. Exactly seven wands. One stands firmly planted on a rocky height. Six others rise from below the ledge, their tips pointing up toward it at different angles. Windy dusk, holding one's ground.
```

```text
CARD card-wands-08 · LIGHT. Exactly eight wands fly through open sky in one tight parallel group, slanting downward from upper left to lower right. Below them a wide river and green country. Fast, clear, nothing in the way.
```

```text
CARD card-wands-09 · TWILIGHT. Exactly nine wands. Eight stand upright in a row like a fence. The ninth leans in front of them, its upper part wrapped in a strip of linen bandage. Evening on a hill, tired but watchful.
```

```text
CARD card-wands-10 · SHADOW. Exactly ten wands tied together with rope into one heavy bundle, lying across a worn path. The path leads on toward the small lit windows of a distant town. Last light of day, a burden near its end.
```

```text
CARD card-wands-page · LIGHT. Exactly one wand stands planted in warm desert sand, fresh buds at its top. A small feathered cap hangs from the top and a short ochre travelling cloak is knotted around the shaft. Three far sand hills. Eager, about to set out.
```

```text
CARD card-wands-knight · LIGHT. A chestnut horse without rider gallops across sunlit dunes, mane flying, with a flame-coloured saddle cloth. Exactly one wand is strapped upright behind the saddle. Dust rising, restless forward drive.
```

```text
CARD card-wands-queen · LIGHT. An empty garden seat with a high back stands among tall sunflowers. Exactly one wand leans against its armrest. A black cat sits upright in front of the seat. Warm, confident afternoon.
```

```text
CARD card-wands-king · LIGHT. A broad wooden throne stands on a low stone dais in dry open land. Exactly one wand leans upright against it, and a plain gold circlet rests on the seat. A small salamander basks on the step. Commanding, generous warmth.
```

## Schwerter (Swords)

```text
CARD card-swords-01 · TWILIGHT. Exactly one sword stands upright, point up, above bare mountain peaks. Around its tip hangs a small plain crown, with one olive twig on the left and one palm frond on the right. Thin clear air, a decisive clarity.
```

```text
CARD card-swords-02 · TWILIGHT. Exactly two swords are crossed in a balanced X, resting on a stone bench at the edge of a still sea. A folded white blindfold cloth lies on the bench below the crossing. Thin crescent moon, small rocks in the water.
```

```text
CARD card-swords-03 · SHADOW. One heart of deep red glass, as large as the sword hilts are wide, hangs in the air in the centre of the picture. Exactly three swords pass through it, points down: the middle sword straight, the other two slanting in from upper left and upper right, so the three blades cross inside the heart. Behind it heavy grey rain clouds and fine falling rain, no landscape, no sun. Sorrow stated plainly and calmly.
```

```text
CARD card-swords-04 · TWILIGHT. Exactly four swords in a quiet stone chapel. Three hang side by side on the wall, points down. The fourth lies flat along the edge of an empty stone resting bench below. Soft coloured light from a plain window. Rest and recovery.
```

```text
CARD card-swords-05 · SHADOW. Exactly five swords on a windswept shore. Three are gathered together, stuck upright in the sand. Two lie abandoned on the ground a few steps away. Torn ragged clouds over a grey sea. A hollow win.
```

```text
CARD card-swords-06 · TWILIGHT. A small flat ferry boat glides across water, with exactly six swords standing upright in its bow. The water is rough on the near side and smooth on the far side. A calm wooded shore ahead. Leaving for quieter ground.
```

```text
CARD card-swords-07 · TWILIGHT. Exactly seven swords at the edge of a camp of striped tents. Five lie bundled in a cloth on the ground, half carried off. Two remain stuck upright in the earth near the tents. Early grey morning, stealth and half-measures.
```

```text
CARD card-swords-08 · SHADOW. Exactly eight swords stand stuck in marshy ground, forming a loose ring around an empty patch of earth. A dropped strip of white binding cloth lies in the middle. There are clear gaps between the swords. A small castle far off.
```

```text
CARD card-swords-09 · SHADOW. Exactly nine swords hang horizontally, one above the other, on a dark bedroom wall. Below them an empty bed with a rumpled plain quilt and one candle burning low on a stool. Deep night, sleepless worry.
```

```text
CARD card-swords-10 · SHADOW. Exactly ten swords stand stuck upright in cracked dark earth in one close cluster. Black sky above, and along the horizon a thin band of clear gold dawn over still water. The worst is over.
```

```text
CARD card-swords-page · TWILIGHT. Exactly one sword stands planted on a windy hilltop, a long pale ribbon tied to its hilt streaming sideways. Fast clouds and a small flock of birds high above. Alert, quick, watchful.
```

```text
CARD card-swords-knight · TWILIGHT. A grey horse without rider gallops at full stretch across a ridge, past trees bent by a strong wind, with a slate-blue saddle cloth. Exactly one sword is strapped along the saddle. Racing clouds, headlong speed.
```

```text
CARD card-swords-queen · TWILIGHT. An empty stone seat stands on a height above a sea of clouds. Exactly one sword stands upright beside it, resting against the armrest. A single bird flies high in a clear pale sky. Clear-sighted, honest, alone but not lonely.
```

```text
CARD card-swords-king · TWILIGHT. A tall stone throne with a straight high back stands among drifting clouds. Exactly one sword leans against it, tilted slightly to one side. Two birds fly side by side far above. Cool judgement, firm word.
```

## Münzen (Coins)

```text
CARD card-coins-01 · LIGHT. Exactly one coin, large and glowing softly, rests upright in the grass of a flowering garden. Behind it an arched gap in a tall hedge opens on a path toward far mountains. White lilies along the path. A solid beginning.
```

```text
CARD card-coins-02 · LIGHT. Exactly two coins hang in the air, joined by one green ribbon that loops around them in a horizontal figure of eight. Behind them a rolling sea with two small ships riding high waves. Light-footed balance.
```

```text
CARD card-coins-03 · TWILIGHT. Exactly three coins are set into the stone of a half-built pointed arch, arranged in a triangle. On a workbench below lie a mallet, a chisel and an unrolled blank sheet. Scaffolding and cool daylight. Craft built together.
```

```text
CARD card-coins-04 · TWILIGHT. A small iron-bound chest stands closed on a stone ledge. Exactly four coins: one lies on its lid, one leans against each side, one lies in front of it. Behind, the roofs of a town. Held tight, perhaps too tight.
```

```text
CARD card-coins-05 · SHADOW. A snowy night street. In a tall plain window glow exactly five round panes of gold glass, each showing one simple star like a coin. Below, a line of footprints passes in deep snow and a wooden crutch leans against the wall. Warmth close by, not yet reached.
```

```text
CARD card-coins-06 · LIGHT. A brass balance scale hangs level from a beam. Exactly six coins: three lie in the left pan and three in the right pan. An empty wooden bowl waits on the table beneath. Fair giving and fair receiving.
```

```text
CARD card-coins-07 · LIGHT. Exactly seven coins grow like fruit among the leaves of one bushy green vine in a tended field. A hoe leans against the vine. Long afternoon light, patient waiting for what has been planted.
```

```text
CARD card-coins-08 · LIGHT. A craftsman's bench in an open workshop. Exactly eight coins: six hang finished in a column on a wooden post, one lies on the bench between a small hammer and a chisel, one leans at the foot of the bench. A town far behind. Steady practice.
```

```text
CARD card-coins-09 · LIGHT. A walled garden heavy with ripe grapes. Exactly nine coins rest among the vine leaves, six on the left and three on the right. A hooded falcon sits on a wooden perch between them. Golden evening, earned ease.
```

```text
CARD card-coins-10 · LIGHT. An old stone gateway seen from the front opens onto a family courtyard with a tower. The arch is built of exactly ten wedge-shaped stones, five on the left half and five on the right half, with a plain joint and no stone at the very top. Exactly ten coins are inlaid in the arch, one coin in each stone: five on the left, five on the right. The whole arch, pillars included, sits inside the central 80% of the width, and its highest point lies clearly below the top fifth of the picture, with open sky above it. No coins float. Two white dogs lie on the paving in the gateway. Late light, lasting wealth and belonging.
```

```text
CARD card-coins-page · LIGHT. Exactly one coin floats a hand's breadth above a freshly green field scattered with small flowers. Behind it a grove of young trees and soft hills. Quiet spring morning, the wish to learn.
```

```text
CARD card-coins-knight · TWILIGHT. A heavy black horse without rider stands completely still at the edge of a ploughed field, with a dark green saddle cloth. Exactly one coin rests on the saddle. Oak trees and furrows behind. Reliable, unhurried.
```

```text
CARD card-coins-queen · LIGHT. An empty garden seat stands under a bower of climbing roses. On its cushion rests exactly one coin. A small brown rabbit sits in the grass beside the seat. Rich green garden, caring abundance.
```

```text
CARD card-coins-king · LIGHT. A broad stone throne overgrown with grapevines stands in a garden before a distant castle. On the seat rest exactly one coin and a short sceptre topped with a small orb. Late-summer light, generous security.
```

## Stand der Stilprobe (04.12.2026)

**Alle vier Karten liegen als PNG-Master vor** (1024 × 1536) in `%USERPROFILE%\Documents\ARCANA-Assets\minor-masters\<farbe>`, geprüft mit Rahmen: `docs/evidence/b9-stilprobe/stilprobe-master-im-rahmen.webp`. Die Runden davor: `vergleich-3-von-4.webp`, `vergleich-runde-2.webp`, `coins-10-runde-2-oben.webp`.

| Karte | Befund am Master | Urteil |
|---|---|---|
| `card-cups-01` | neu erzeugt: fünf Wasserfäden, eine Seerose, stiller Teich, wie in der Kartenzeile; ruhiger und etwas blasser als die drei anderen. Das Gefäß ist eine weite flache Schale mit Iris-Relief, nicht der Pokal von „Mäßigkeit“ | **passt** als Ass; **nicht** als Vorlage für den Kelch der übrigen 13 Karten (dafür gilt „Mäßigkeit“) |
| `card-swords-03` | Herz aus rotem Glas, drei Schwerter, Regen, wirklich dunkel | **passt** |
| `card-wands-knight` | Pferd ohne Reiter, Satteldecke, ein Stab mit Knospen | **passt**; das System der Hofkarten trägt |
| `card-coins-10` | zehn Münzen (fünf links, fünf rechts), Bogen unter dem Medaillon, alle Münzen innerhalb der Rahmenlinien; die Pfeiler reichen bis an den Rand, das stört nicht | **passt**, kein schmalerer Bogen nötig |

In den Master-Prompt übernommen: Kartenzeile wörtlich umsetzen, Lichtfamilie einhalten, Gegenstände in echter Größe (Runde 1); Rahmenregel (Runde 2).

**Offen:** die Freigabe der Stilprobe und der Hofkarten ohne Figuren durch den Eigentümer (E24); Empfehlung: ja.

## Stand der Kelche (04.12.2026)

**Alle 14 Kelch-Karten liegen als PNG-Master vor** (1024 × 1536) in `%USERPROFILE%\Documents\ARCANA-Assets\minor-masters\cups`, mit Rahmen angesehen: `docs/evidence/b9-kelche/kelche-14-im-rahmen.webp`.

Der Agent des Eigentümers (Codex mit der Bilderzeugung von ChatGPT) hat 20 Bilder erzeugt, sie aber vor seinem Nutzungslimit nicht mehr abgelegt. Sie lagen unbenannt in `%USERPROFILE%\.codex\generated_images`. Zugeordnet, nachgezählt und unter den Kartennamen in den Zielordner **kopiert** (die Originale bleiben, wo sie sind).

- **Anzahl der Kelche:** bei allen 14 richtig. Von der Zehn gab es einen ersten Versuch mit zwölf Kelchen; genommen ist der zweite mit zehn.
- **Bei sieben Karten gab es zwei Fassungen.** Genommen ist jeweils die spätere, in der die Kelche weiter vom Rand weg stehen (Fünf, Sechs, Sieben, Neun, Zehn, Königin). Ausnahme: beim Ritter die erste, weil der Kelch dort erkennbar groß ist (mit einem Vollmond, den die Kartenzeile nicht nennt). Die nicht genommenen Fassungen liegen in `cups\_varianten`.
- **Derselbe Kelch auf 13 Karten** (der Pokal von „Mäßigkeit“). Nur das Ass zeigt eine weite flache Schale.
- **Lichtfamilien eingehalten:** Fünf und Acht sind dunkel, Vier, Sieben und die drei Hofkarten in der Dämmerung, kein Sonnenuntergang als Standard.
- **Kein Mensch, kein Text.** Auf der Drei ragt oben links Laub mit Früchten in die Ecke; das verdeckt der Rahmen.
- **Klein dargestellt** sind die Kelche auf Sechs, Sieben, Neun und Zehn. In Kartengröße zählbar, in einer Legung auf dem Handy nicht; dort steht der Name unter der Karte.

**Offen:** Durchsicht durch den Eigentümer; ob das Ass mit dem Pokal der anderen Karten neu erzeugt werden soll (Empfehlung: lassen).

## Stand der Stäbe und Schwerter (04.12.2026, D-127, S-124)

**Alle 14 Stab-Karten und alle 14 Schwert-Karten liegen als PNG-Master vor**, vom Eigentümer unter den Kartennamen abgelegt in `%USERPROFILE%\Documents\ARCANA-Assets\minor-masters\wands` und `…\swords`. Nur geprüft, nichts eingebaut. Mit Rahmen angesehen: `docs/evidence/b9-staebe/staebe-14-im-rahmen.webp`, `docs/evidence/b9-schwerter/schwerter-14-im-rahmen.webp`.

**Technisch (alle 28):** PNG, 1024 × 1536, RGB ohne Transparenz, 2,1 bis 2,9 MB, richtige Dateinamen, keine Dublette (SHA-256 verglichen), keine Signatur und kein Wasserzeichen in den Ecken.

**Inhalt (alle 28 einzeln im Rahmen angesehen, sechs Karten in der Vergrößerung nachgezählt):**

- **Anzahl der Gegenstände:** bei allen 28 richtig, auch bei Stäbe 5, 7, 8 und 10 und Schwerter 6 und 7.
- **Kein Mensch, kein Gesicht, kein Text.** Tiere nur, wo die Kartenzeile sie nennt (Pferde, Katze, Salamander, Vögel).
- **Gegenstände einheitlich:** der Stab mit grünen Knospen auf allen 14 Karten; das Schwert auf allen 14 mit rundem Messingknauf, umwickeltem Griff und Messing-Parierstange.
- **Rahmen:** Medaillon und Titelplakette verdecken bei keiner Karte etwas Wichtiges.
- **Stil:** passt zum Deck v2 und zu den Kelchen (nebeneinander in Legungsgröße verglichen).

**Kleine Abweichungen, keine davon ein Grund zum Neu-Erzeugen:**

| Karte | Befund | Urteil |
|---|---|---|
| `card-wands-10` | Als SHADOW bestellt, gemalt ist eine Abenddämmerung (2 % fast schwarze Fläche, die übrigen dunklen Karten haben 27 bis 77 %). Die Stäbe sind dicker als auf den anderen Karten, eher Rundhölzer | verwendbar; die dunkelste Karte der Stäbe bleibt sie |
| `card-swords-queen` | Als TWILIGHT bestellt, gemalt ist ein heller Morgenhimmel („clear pale sky“ steht in der Kartenzeile). Die einzige helle Karte der Schwerter | verwendbar, passt zur Bedeutung |
| `card-swords-knight` | Das Pferd ist klein im Bild (rund die Hälfte der Breite), viel kleiner als bei Stäben und Kelchen; das Schwert am Sattel ist in Legungsgröße kaum zu sehen | verwendbar; wer die drei Ritter gleich groß will, erzeugt diesen neu |
| `card-swords-04` | Das Fenster sitzt am linken Rand, die Rahmenlinien laufen darüber | verwendbar |
| `card-wands-04` | Die Bänder links reichen bis unter den Rahmen | verwendbar |
| `card-swords-06`, `card-swords-08` | Schwerter klein dargestellt; in Kartengröße zählbar, in einer Legung auf dem Handy nicht (wie Kelche 6, 7, 9, 10). Dort steht der Name unter der Karte | verwendbar |
| Stäbe insgesamt | Elf der 14 Karten haben denselben pfirsich-violetten Himmel; in Legungsgröße unterscheiden sie sich vor allem durch die Anordnung der Stäbe | verwendbar, die Farbe ist dadurch gut erkennbar |

**Offen:** Durchsicht durch den Eigentümer.

## Stand der Münzen (05.12.2026, D-128, S-125)

**Alle 14 Münz-Karten liegen als PNG-Master vor** in `%USERPROFILE%\Documents\ARCANA-Assets\minor-masters\coins`. Nur geprüft, nichts eingebaut. Mit Rahmen angesehen: `docs/evidence/b9-muenzen/muenzen-14-im-rahmen.webp`. Die vier Hofkarten lagen zuerst unbenannt im Ordner des Bildgenerators; der Agent des Eigentümers hat sie abgelegt, die abgelegten Dateien sind dieselben, die ich dort geprüft habe (SHA-256 verglichen).

- **Technisch:** PNG, 1024 × 1536, RGB, richtige Namen, keine Dublette unter allen 56.
- **Anzahl der Münzen:** bei allen 14 richtig (Sieben, Acht und Neun gezählt: sieben im Weinstock; sechs am Pfosten, eine auf der Bank, eine am Fuß; sechs links und drei rechts).
- **Kein Mensch, kein Text.** Tiere wie bestellt: Falke, Hunde, Pferd, Kaninchen.
- **Die Münze ist überall dieselbe:** Gold mit einem fünfzackigen Stern.
- **Lichtfamilien eingehalten:** die Fünf ist wirklich dunkel (45 % fast schwarze Fläche), Vier und Ritter in der Dämmerung.
- **Rahmen:** Medaillon und Titelplakette verdecken nichts Wichtiges.
- **Kleine Abweichungen, kein Grund zum Neu-Erzeugen:** die Waage der Sechs hängt an einem Ast mit Weinlaub statt an einem Balken; beim Ritter ist die Münze auf dem Sattel in Legungsgröße kaum zu sehen; von der Acht gibt es eine frühere Fassung im Ordner des Bildgenerators, abgelegt ist die spätere, in der der Pfosten weiter vom Rand steht.

## Gesamturteil über alle 56 (05.12.2026)

Alle 56 Karten sind verwendbar. **Ändern muss man keine.** Wer möchte, erzeugt eine neu: den Ritter der Schwerter (das Pferd ist deutlich kleiner als bei den drei anderen Rittern). Bewusst gelassen: das Ass der Kelche (flache Schale statt Pokal), Stäbe 10 (Dämmerung statt dunkel), Königin der Schwerter (hell statt Dämmerung).

## Hinweise

- **Hofkarten ohne Figuren:** Bube = der Gegenstand selbst an einem Ort des Aufbruchs, Ritter = ein Pferd ohne Reiter, Königin = ein leerer Sitz in der Natur, König = ein Thron. Ob das trägt, zeigt die Stilprobe (`card-wands-knight`); gefällt es nicht, wird das System geändert, bevor die übrigen 15 Hofkarten entstehen.
- **Zählbare Mengen** sind die häufigste Fehlerquelle bei 7 bis 10 Gegenständen. Lieber dreimal neu erzeugen als eine Karte mit falscher Anzahl liefern.
- Die Motive folgen der überlieferten Bildsprache (Rider-Waite-Smith, 1909), sind aber eigene Kompositionen ohne Figuren, wie beim vorhandenen Deck.
- Herkunft und Lizenz trage ich bei der Lieferung in `docs/ASSET_LICENSES.md` ein, die Prüfsummen der Master wie bei Deck v2.
