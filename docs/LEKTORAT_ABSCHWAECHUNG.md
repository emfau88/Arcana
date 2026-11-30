# Lektorat 0.7.2: abgeschwächte Aussagen über andere Menschen

**Stand:** 30.11.2026 · **Anlass:** Freigabe von Pull Request #16. Der Eigentümer hat den Merge freigegeben, aber gefragt, ob die Aussagen darüber, wie andere Menschen dich sehen, zu stark abgeschwächt wurden. · **Status:** entschieden am 30.11.2026 (D-93). Die acht mit ⚠ markierten Stellen (A3, A4, A5, A7, A9, A10, A11, A13) tragen seit 0.8.1 die stärkere Variante in DE und EN. Die übrigen sechs Stellen aus Teil A und Teil B bleiben. Die Spalte „nachher“ unten zeigt den Stand von 0.7.2.

## Worum es geht

Im Lektorat 0.7.2 (D-85, S-83) wurden Sätze umgeschrieben, die als Tatsache behaupten, was andere über dich denken oder fühlen, zum Beispiel „Menschen erleben dich oft als …“ oder „Viele schätzen deinen Rat“. Grund dafür ist die Regel „keine Aussagen über Gedanken anderer“ (`AGENTS.md`, CONTENT_MASTERPLAN §7). Die neue Fassung beschreibt dich selbst („Oft bist du die Person, die …“) oder setzt ein „vielleicht“ bzw. „kann“ davor.

Die Liste nennt **jede** solche Stelle, mit Modul, Schlüssel und beiden Fassungen in Deutsch und Englisch. Die Vorher-Fassung ist der Stand von `v0.7.1`.

- **14 Stellen** über andere Menschen, also 28 Textzeilen in DE und EN (Teil A).
- **8 davon** sind mit ⚠ markiert: Hier bin ich selbst unsicher, ob zu viel Wärme oder Bestätigung verloren ging. Für diese Stellen gibt es eine **stärkere Variante** als Vorschlag. Sie behauptet nichts über die Gedanken anderer, ist aber wärmer als die aktuelle Fassung.
- Dazu kommen **6 weitere Stellen**, an denen eine Aussage über dich selbst vorsichtiger wurde, meist um keine Vorhersage zu machen (Teil B). Sie haben keinen Bezug zu anderen Menschen und sind nur der Vollständigkeit halber aufgeführt.

**So entscheidest du:** Nenne die Nummern, die wieder stärker werden sollen, zum Beispiel „A7, A10 nehmen“. Ohne weitere Angabe kommt die stärkere Variante; du kannst stattdessen auch die alte Fassung wünschen. Das wird dann ein kleines Textpaket mit eigenem Pull Request.

Archetypen im Code: `seeker` Suchende, `guardian` Hütende, `alchemist` Verwandelnde, `wanderer` Wandernde, `creator` Schaffende, `sage` Weise, `renewer` Erneuernde.

## Teil A · Aussagen über andere Menschen (14 Stellen)

| Nr. | Modul · Schlüssel | Wo in der App | ⚠ |
|---|---|---|---|
| A1 | `archetypes` · `guardian.description` | Archetyp-Profil Hütende, Beschreibung | |
| A2 | `archetypes` · `creator.description` | Archetyp-Profil Schaffende, Beschreibung | |
| A3 | `archetypes` · `creator.strengths[1]` | Archetyp-Profil Schaffende, 2. Stärke | ⚠ |
| A4 | `archetypes` · `sage.description` | Archetyp-Profil Weise, Beschreibung | ⚠ |
| A5 | `archetypes` · `sage.strengths[2]` | Archetyp-Profil Weise, 3. Stärke | ⚠ |
| A6 | `chapters` · `seeker.connections` | Grimoire-Kapitel Suchende, „Verbindungen“ | |
| A7 | `chapters` · `guardian.gift` | Grimoire-Kapitel Hütende, „Gabe“ | ⚠ |
| A8 | `chapters` · `alchemist.connections` | Grimoire-Kapitel Verwandelnde, „Verbindungen“ | |
| A9 | `chapters` · `wanderer.connections` | Grimoire-Kapitel Wandernde, „Verbindungen“ | ⚠ |
| A10 | `chapters` · `creator.connections` | Grimoire-Kapitel Schaffende, „Verbindungen“ | ⚠ |
| A11 | `chapters` · `sage.connections` | Grimoire-Kapitel Weise, „Verbindungen“ | ⚠ |
| A12 | `chapters` · `renewer.connections` | Grimoire-Kapitel Erneuernde, „Verbindungen“ | |
| A13 | `numbers` · `number.1.life` | Zahlen, Lebenszahl 1 | ⚠ |
| A14 | `numbers` · `number.4.life` | Zahlen, Lebenszahl 4 | |

Die Dateien liegen unter `src/content/modules/<modul>.de.ts` und `<modul>.en.ts`. Zitiert ist jeweils nur der betroffene Satz.

### A1 · Hütende, Beschreibung (`archetypes` · `guardian.description`)

| | vorher | nachher |
|---|---|---|
| DE | Menschen spüren in deiner Nähe, dass etwas verlässlich bleibt, auch wenn ringsum vieles in Bewegung ist. | In deiner Nähe bleibt etwas verlässlich, auch wenn ringsum vieles in Bewegung ist. |
| EN | People sense that something stays reliable around you, even when much else is in motion. | Around you, something stays reliable, even when much else is in motion. |

Einschätzung: Die Aussage über dich bleibt gleich stark, nur der Blick der anderen fehlt. Unbedenklich.

### A2 · Schaffende, Beschreibung (`archetypes` · `creator.description`)

| | vorher | nachher |
|---|---|---|
| DE | Du hast Freude am Gestalten und steckst andere oft mit deiner Begeisterung an. | Du gestaltest gern und kannst andere mit deiner Begeisterung anstecken. |
| EN | You enjoy shaping things and often carry others along with your enthusiasm. | You enjoy shaping things and can carry others along with your enthusiasm. |

Einschätzung: „oft“ wurde zu „kann“, das ist etwa gleich vorsichtig. Hängt mit A3 zusammen: Im Profil stehen beide Sätze untereinander. Wird A3 wieder stärker, kann A2 so bleiben.

### A3 ⚠ · Schaffende, 2. Stärke (`archetypes` · `creator.strengths[1]`)

| | vorher | nachher |
|---|---|---|
| DE | Deine Begeisterung steckt an und bringt andere dazu, selbst etwas zu wagen. | Deine Begeisterung kann anstecken und andere ermutigen, selbst etwas zu wagen. |
| EN | Your enthusiasm is contagious and encourages others to dare something themselves. | Your enthusiasm can be contagious and encourage others to dare something themselves. |

Einschätzung: Eine Stärke sollte bestätigen. Mit „kann“ klingt sie wie eine Möglichkeit, nicht wie eine Gabe.
Stärkere Variante: DE „Deine Begeisterung steckt an und ermutigt andere, selbst etwas zu wagen.“ · EN „Your enthusiasm is contagious and encourages others to dare something themselves.“

### A4 ⚠ · Weise, Beschreibung (`archetypes` · `sage.description`)

| | vorher | nachher |
|---|---|---|
| DE | Viele schätzen deinen ruhigen Rat und deine Fähigkeit, das Wesentliche zu benennen. | Dein ruhiger Rat und deine Fähigkeit, das Wesentliche zu benennen, sind oft gefragt. |
| EN | Many value your calm advice and your ability to name what matters. | Your calm advice and your ability to name what matters are often sought. |

Einschätzung: „gefragt“ ist kühler als „geschätzt“. Die Wertschätzung ging verloren, übrig blieb nur die Nachfrage.
Stärkere Variante: DE „… sind oft gefragt und geschätzt.“ · EN „… are often sought and valued.“

### A5 ⚠ · Weise, 3. Stärke (`archetypes` · `sage.strengths[2]`)

| | vorher | nachher |
|---|---|---|
| DE | Andere vertrauen deinem Rat, weil du ehrlich bist, auch wenn es unbequem ist. | Dein Rat ist ehrlich, auch wenn das unbequem ist, und gerade darum verlässlich. |
| EN | Others trust your advice because you are honest, even when it is uncomfortable. | Your advice is honest, even when that is uncomfortable, and that is what makes it reliable. |

Einschätzung: Die Bestätigung „andere vertrauen dir“ fehlt ganz. Die Stärke beschreibt jetzt den Rat, nicht mehr die Beziehung.
Stärkere Variante: DE „Dein ehrlicher Rat ist ein Halt, auf den andere bauen können, auch wenn er unbequem ist.“ · EN „Your honest advice is something others can build on, even when it is uncomfortable.“

### A6 · Suchende, Verbindungen (`chapters` · `seeker.connections`)

| | vorher | nachher |
|---|---|---|
| DE | Menschen erleben dich oft als jemanden, der zuhört und nachfragt, der wissen möchte, wie die Welt aus einem anderen Blickwinkel aussieht. | Oft bist du die Person, die zuhört und nachfragt, die gern wissen möchte, wie die Welt aus einem anderen Blickwinkel aussieht. |
| EN | People often experience you as someone who listens and asks, who wants to know how the world looks from another angle. | You are often the one who listens and asks, who wants to know how the world looks from another angle. |

Einschätzung: Gleich warm, nur aus deiner Sicht erzählt. Der Folgesatz „Gespräche mit dir können tiefer gehen als geplant“ bleibt. Unbedenklich.

### A7 ⚠ · Hütende, Gabe (`chapters` · `guardian.gift`)

| | vorher | nachher |
|---|---|---|
| DE | Viele Menschen spüren in deiner Nähe eine Ruhe, die sie selbst gerade nicht aufbringen. | Vielleicht spüren andere in deiner Nähe eine Ruhe, die sie selbst gerade nicht aufbringen. |
| EN | Many people sense a calm near you that they cannot find in themselves just then. | Others may sense a calm near you that they cannot find in themselves just then. |

Einschätzung: Der Satz steht im Kapitel „Gabe“. Mit „vielleicht“ klingt die Gabe unsicher.
Stärkere Variante: DE „In deiner Nähe finden andere oft eine Ruhe, die sie selbst gerade nicht aufbringen.“ · EN „Near you, others often find a calm they cannot find in themselves just then.“

### A8 · Verwandelnde, Verbindungen (`chapters` · `alchemist.connections`)

| | vorher | nachher |
|---|---|---|
| DE | Menschen erleben dich oft als jemanden, mit dem man auch über Schweres sprechen kann, ohne geschont oder bewertet zu werden. | Mit dir kann man oft auch über Schweres sprechen, ohne geschont oder bewertet zu werden. |
| EN | People often experience you as someone with whom heavy things can be talked about too, without being spared or judged. | With you, heavy things can often be talked about too, without anyone being spared or judged. |

Einschätzung: Die Aussage bleibt gleich stark, „oft“ ist geblieben. Unbedenklich.

### A9 ⚠ · Wandernde, Verbindungen (`chapters` · `wanderer.connections`)

| | vorher | nachher |
|---|---|---|
| DE | Viele schätzen an dir, dass du keine schnellen Urteile fällst und Unterschiede eher spannend als bedrohlich findest. | Du fällst keine schnellen Urteile und findest Unterschiede eher spannend als bedrohlich. |
| EN | Many value the fact that you do not make quick judgements and find differences exciting rather than threatening. | You do not make quick judgements, and you find differences exciting rather than threatening. |

Einschätzung: Im Kapitel „Verbindungen“ fehlt jetzt die Wirkung auf andere. Der Satz ist korrekt, aber nüchtern.
Stärkere Variante: DE „Du fällst keine schnellen Urteile und findest Unterschiede eher spannend als bedrohlich, und das tut vielen Begegnungen gut.“ · EN „You do not make quick judgements, and you find differences exciting rather than threatening, which does many encounters good.“

### A10 ⚠ · Schaffende, Verbindungen (`chapters` · `creator.connections`)

| | vorher | nachher |
|---|---|---|
| DE | Deine Begeisterung steckt an, und Menschen fühlen sich in deiner Nähe oft ermutigt, selbst etwas zu wagen. | Deine Begeisterung kann anstecken, und vielleicht fühlen sich Menschen in deiner Nähe ermutigt, selbst etwas zu wagen. |
| EN | Your enthusiasm is contagious, and people near you often feel encouraged to dare something themselves. | Your enthusiasm can be contagious, and people near you may feel encouraged to dare something themselves. |

Einschätzung: Zweimal abgeschwächt („kann“ und „vielleicht“) in einem Satz. Das ist wohl zu viel.
Stärkere Variante: DE „Deine Begeisterung steckt an, und Menschen in deiner Nähe fassen oft Mut, selbst etwas zu wagen.“ · EN „Your enthusiasm is contagious, and people near you often find the courage to dare something themselves.“

### A11 ⚠ · Weise, Verbindungen (`chapters` · `sage.connections`)

| | vorher | nachher |
|---|---|---|
| DE | Menschen schätzen deinen Rat, weil er durchdacht und ehrlich ist. | Dein Rat ist oft gefragt, weil er durchdacht und ehrlich ist. |
| EN | People value your advice because it is thought through and honest. | Your advice is often sought because it is thought through and honest. |

Einschätzung: Wie A4, „gefragt“ ist kühler als „geschätzt“.
Stärkere Variante: DE „Dein Rat ist oft gefragt und geschätzt, weil er durchdacht und ehrlich ist.“ · EN „Your advice is often sought and valued because it is thought through and honest.“

### A12 · Erneuernde, Verbindungen (`chapters` · `renewer.connections`)

| | vorher | nachher |
|---|---|---|
| DE | Menschen erleben dich oft als jemanden, der nach schweren Zeiten den Blick nach vorn richten kann, ohne das Geschehene kleinzureden. | Nach schweren Zeiten kannst du oft den Blick nach vorn richten, ohne das Geschehene kleinzureden. |
| EN | People often experience you as someone who can turn towards the future after hard times without playing down what happened. | After hard times you can often turn towards the future without playing down what happened. |

Einschätzung: Die Aussage über dich bleibt gleich stark. Unbedenklich.

### A13 ⚠ · Lebenszahl 1 (`numbers` · `number.1.life`)

| | vorher | nachher |
|---|---|---|
| DE | Andere folgen dir oft, ohne dass du darum bittest, weil du losgehst, wo sie noch zögern. | Vielleicht folgen dir andere, ohne dass du darum bittest, weil du losgehst, wo sie noch zögern. |
| EN | Others often follow you without being asked, because you set out where they still hesitate. | Others may follow you without your asking, because you set out where they still hesitate. |

Einschätzung: Das Führen ist der Kern der Eins. „Vielleicht“ nimmt dem Satz die Kraft, obwohl „oft“ schon vorsichtig war.
Stärkere Variante: DE „Andere folgen dir oft, ohne dass du darum bittest, …“ (alte Fassung) · EN „Others often follow you without your asking, …“

### A14 · Lebenszahl 4 (`numbers` · `number.4.life`)

| | vorher | nachher |
|---|---|---|
| DE | … und andere verlassen sich oft auf dich, gerade wenn es unruhig wird. | … und andere können sich auf dich verlassen, gerade wenn es unruhig wird. |
| EN | … and others often rely on you, especially when things get unsettled. | … and others can rely on you, especially when things get unsettled. |

Einschätzung: „können sich auf dich verlassen“ bestätigt deine Verlässlichkeit weiterhin. Unbedenklich.

## Teil B · Vorsichtiger formulierte Aussagen über dich selbst (6 Stellen, ohne Bezug auf andere)

Diese Änderungen folgen der Regel „keine Vorhersagen“ oder gleichen EN an DE an. Sie gehören nicht zur Frage des Eigentümers und stehen nur hier, damit die Liste vollständig ist. Zurücknehmen geht ebenfalls, dann aber gegen die Regel.

| Nr. | Modul · Schlüssel | vorher | nachher |
|---|---|---|---|
| B1 | `cards-c` (Tageskarte) · `judgement.themes.change` | DE „Ein Kapitel ist durchdacht, ein neues kann beginnen.“ · EN „One chapter has been thought through; a new one can begin.“ | DE „Vielleicht ist ein Kapitel durchlebt, und ein neues kann beginnen.“ · EN „Perhaps one chapter has been lived through, and a new one can begin.“ |
| B2 | `chapters` · `wanderer.connections` | DE „Auf deinem Weg wirst du immer wieder an Weggabelungen kommen …“ · EN „On your path you will come to crossroads …“ | DE „Auf deinem Weg kommst du vielleicht immer wieder an Weggabelungen …“ · EN „On your path you may come to crossroads …“ |
| B3 | `chapters` · `creator.path` | DE „Deine Handschrift wird mit der Zeit klarer …“ · EN „Your signature grows clearer over time …“ | DE „Deine Handschrift kann mit der Zeit klarer werden …“ · EN „Your signature can grow clearer over time …“ |
| B4 | `identity-lens` · `seeker` × XVI Der Turm | DE „Deine suchende Seite findet heute gerade dort Halt.“ · EN unverändert | DE „Deine suchende Seite kann heute gerade dort Halt finden.“ (an EN „can find its footing“ angeglichen) |
| B5 | `identity-lens` · `alchemist` × XVII Der Stern | DE „Nach jeder Verwandlung kommt eine Zeit der Erneuerung.“ · EN „After every transformation comes a time of renewal.“ | DE „Nach einer Verwandlung darf eine Zeit der Erneuerung kommen.“ · EN „After a transformation, a time of renewal may follow.“ |
| B6 | `themes` (Kern, `src/content/themes.ts`) · `self.description` (Thema „Selbstentdeckung“) | DE unverändert · EN „Who you are and who you are becoming.“ | EN „Who you are and who you would like to become.“ (an DE angeglichen) |

## Herkunft

Die Stellen stammen aus dem vollständigen Diff `v0.7.1..v0.7.2` über `src/content` und `src/i18n` (204 geänderte Textzeilen). Gesucht wurde nach Sätzen über andere Menschen (Menschen, andere, viele, people, others, many …) und nach neuen Abschwächungen (vielleicht, kann, may, can). Jede Fundstelle wurde von Hand geprüft. Nicht aufgeführt sind reine Grammatik- und Stilkorrekturen an Sätzen über andere, die nichts abschwächen, zum Beispiel `numbers` `bond.guardian.amplifying` oder `cards-deep` `major-04-emperor.roles.light`.
