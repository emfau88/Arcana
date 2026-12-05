# MINOR_ARCANA_PLAN · Die 56 Karten der Kleinen Arkana

**Stand:** 05.12.2026 · **Status:** Stufe 1 und Stufe 2 sind **auf dem Branch gebaut, Pull Request offen, nicht gemergt** (D-129; freigegeben mit D-128): Branch `feature/ka-kleine-arkana`, Bulks KA0 bis KA9 in §5. **Nichts wird bei Google hochgeladen, nichts gemergt, keine Version vergeben**; das sind eigene Freigaben. Stufe 3 ist ein späteres Paket. Bilder: alle 56 liegen als Master vor und sind geprüft (`docs/assets/minor-arcana-prompts.md`, Bulk B9). Reihenfolge gegenüber den anderen Aufgaben: `docs/TODO.md`.

`[x]` heißt: erledigt, geprüft und gepusht.

## 1 · Warum

- Wer nach „Tarot“ sucht, erwartet oft 78 Karten. Mit 22 drohen Bewertungen wie „nur die Großen Arkana“.
- Der Store-Eintrag darf dann wahr „78 Tarotkarten“ und „Kleine Arkana“ sagen. Das hilft bei der Suche und bei der Einordnung als Tarot-App.
- Legungen mit fünf bis sieben Karten werden abwechslungsreicher; das Grimoire bekommt mehr zu entdecken.
- Eine App mit „Tageskarte“ wird daran gemessen, ob die Tageskarte aus dem ganzen Deck kommen kann. Darum folgt Stufe 2 direkt auf Stufe 1.

## 2 · Grundsätze

| Punkt | Festlegung | Grund |
|---|---|---|
| Aufbau | Das klassische Tarot: 22 Große Arkana und 56 Kleine in vier Farben, je Ass bis Zehn, Bube, Ritter, Königin, König, mit den überlieferten Bedeutungen | wer Tarot kennt, findet jede Karte wieder (Abweichungen: §8) |
| Preis | **kostenlos**, Teil der freien App (E27, Vorschlag; bis zum Widerspruch des Eigentümers so gebaut) | Wissen wird nie gesperrt (Produktvision V2); die Karten sollen Bewertungen und Reichweite verbessern |
| Rückgrat | Die 22 Großen Arkana bleiben das Rückgrat: Narrenreise, Sternkarte, Lebenskarte, Resonanz und Linse der Archetypen bleiben unverändert | diese Systeme sind auf 22 Karten gebaut und stimmig |
| Auslieferung | **alle vier Farben in einem Release**; Stufe 1 und Stufe 2 zusammen oder direkt nacheinander | erst mit 78 Karten stimmt das Versprechen; ein Deck mit 36 Karten wäre in Legungen schief |
| Tageskarte | Stufe 1: aus den Großen. Stufe 2: Einstellung „Tageskarte aus: Große Arkana / alle 78 Karten“ | die Tageskarte hängt an Reise, Linse und Premium-Schatten; mit der Einstellung verliert niemand etwas |
| Premium | Premium bietet an keinem Tag weniger als heute. „Dein Schatten in dieser Karte“ gibt es auch an Tagen mit einer Kleinen (Bulk KA8) | sonst fiele der tägliche Premium-Teil an rund 70 % der Tage weg |
| Kennungen | `cups-01` … `cups-10`, `cups-page`, `cups-knight`, `cups-queen`, `cups-king`; ebenso `wands-`, `swords-`, `coins-`; Bilder `card-<kennung>` | lesbar, sortierbar, stabil; die Großen behalten `major-00-fool` … |
| Namen | DE Kelche, Stäbe, Schwerter, Münzen; Ass, Zwei … Zehn, Bube, Ritter, Königin, König („Zwei der Kelche“). EN Cups, Wands, Swords, Pentacles; Ace … Ten, Page, Knight, Queen, King („Two of Cups“) | die geläufigen Namen, wichtig für die Suche |
| Größe | Die App darf größer als 25 MB werden (Eigentümer, 05.12.2026, D-128). Die Größe wird weiter gemessen und berichtet | erwartet rund 23 MB |
| Leistung | Die festen Obergrenzen für Start und „Heute“ gelten unverändert. Kein Text der Kleinen im Start-JS | `MASTER_ROADMAP_V2.md` §6 |

## 3 · Was sich im Code ändert (am Code geprüft, 05.12.2026)

**Was heute gilt:**

- Es gibt **eine** Kartenliste, `pack.cards`, mit den 22 Großen. Aus ihr ziehen die Tageskarte (`drawDailyCardId`, `src/domain/oracle.ts`) und die Legungen (`drawSpread`, `src/domain/spreads.ts`).
- Die Reise sucht ihre Stationen über die Kartennummer (`pack.cards.find((c) => c.order === n)`, `JourneyScreens.tsx`, `share/templates.ts`). Linse, Schatten, Resonanz und die Zahlenkarte arbeiten mit den Kennungen der Großen.
- Rund ein Dutzend Dateien schlagen Karten über `pack.cards` oder `getCard` nach (u. a. `journal.ts` für Titel, `review.ts` für den Ton, `Book.tsx` für die Kopfzahl, `Today.tsx` für „gesammelt“, `backup.ts` für die erlaubten Kennungen).
- Gespeicherte Legungen tragen Titel, Essenz und Nummer jeder Karte schon in sich; die Historie ist ohne nachgeladene Texte lesbar.
- Start-JS: 152,1 von 160 kB (gzip). Module: Grenze 40 kB je Modul. Release-APK: 15,0 MB.
- Wiederherstellen prüft jede Kartenkennung gegen `restoreCatalog`. Eine Sicherung wird als „neuer“ abgelehnt, wenn ihre Format- oder Schema-Version höher ist als die der App (`BACKUP_FORMAT_VERSION = 1`, `SCHEMA_VERSION = 2`).

**Was sich ändert:**

1. **`pack.cards` bleibt die Liste der 22 Großen.** So bleiben Reise, Linse, Schatten, Resonanz, Zahlenkarte und die Tageskarte in Stufe 1 unberührt. Die Kleinen kommen **nicht** in diese Liste (ihre Nummern 1 bis 10 würden sonst die Stationen der Reise treffen).
2. **Neu im Kern: die Liste der 56 Kleinen ohne Texte** (Kennung, Farbe, Rang, Ton, Bild), dazu die Namen der Farben und Ränge in `i18n`. Der Titel wird daraus gebildet. Das kostet rund 1 bis 2 kB im Start-JS und sorgt dafür, dass Titel, Bild und Kennung immer bekannt sind, auch bevor ein Textmodul geladen ist.
3. **Eine Nachschlagefunktion für „irgendeine Karte“** (Titel, Bild, Ton, Nummer, Farbe, Rang) für alle Stellen, die eine gespeicherte Kennung anzeigen. Die Stellen aus der Liste oben werden darauf umgestellt.
4. **Schema, additiv (D-09):** keine Änderung an gespeicherten Einträgen, kein neues Feld in alten Daten. Die Nummer einer Kleinen in gespeicherten Legungen ist ihr Rang (1 bis 14).
5. **Texte als Module je Farbe und Sprache**, im Leerlauf geladen und bei Bedarf abgewartet: `minor-<farbe>.<sprache>` (Stufe 1), `minor-daily-<farbe>.<sprache>` (Stufe 2), `minor-shadow.<sprache>` (Premium, bei Bedarf geteilt). Jedes unter 40 kB gzip.
6. **Ziehen:** `drawSpread` zieht aus den Großen und allen Kleinen, deren Textmodul geladen ist; lässt sich ein Modul nicht laden, zieht es aus den Großen. `drawDailyCardId` zieht nach der Einstellung (Stufe 2).
7. **Rahmen:** Das Medaillon zeigt bei den Großen die römische Zahl. Bei den Kleinen: Zahl 1 bis 10 mit einem kleinen Zeichen der Farbe, bei Hofkarten nur das Zeichen (E25, als Muster mit Screenshots).
8. **Grimoire:** Kapitel „Karten“ mit fünf Abschnitten (Große Arkana und vier Farben), Kopfzahl „x von 78 entdeckt“, Kartenseite der Kleinen mit dem, was es in der Stufe gibt. Keine leeren Hüllen für Stufen oder Kartenstudium.
9. **Entdecken und Suche:** Kartennamen der Kleinen in der Suche; Verweise im Symbol-Lexikon (Kelch, Stab, Schwert, Münze).
10. **Bilder:** `scripts/assets/export-cards.py` um die 56 Kennungen und die hellen Karten (`LIGHT_FRAMES`) erweitern; Grenzen je Datei wie bisher (Karte 200 kB, Vorschaubild 35 kB). Erwartet rund 8 MB mehr.
11. **Sicherung:** `restoreCatalog` kennt die 56 Kennungen. `BACKUP_FORMAT_VERSION` steigt auf 2, damit eine ältere App eine neue Sicherung mit klarer Meldung ablehnt, statt Einträge mit unbekannten Karten zu verwerfen. Sicherungen im Format 1 bleiben lesbar.
12. **Zählungen:** Grimoire „x von 78“. „Gesammelt x von 22“ auf „Heute“ zählt weiter die Großen, solange die Tageskarte aus den Großen kommt; mit „alle 78“ zählt es bis 78. Kein Meilenstein wird rückwirkend entwertet.
13. **Zusatzdeck:** Ein Zusatzdeck mit 22 Bildern ersetzt nur die Großen Arkana; die Kleinen zeigen das Standarddeck. Das steht ehrlich auf der Kaufseite des Decks. Nicht Teil dieses Pakets.

## 4 · Ausbaustufen

Texte je Karte und Sprache; insgesamt 56 Karten. Der Titel wird gebildet und ist kein eigener Text.

| Stufe | Nutzer sieht | Texte je Karte | Summe je Sprache | Bulks |
|---|---|---|---|---|
| **1 · Legungen mit 78 Karten** | alle 78 im Orakel, Kartenseiten im Grimoire, Suche | Essenz, 3 Schlagworte, Rollen R1–R8, „Was das Bild zeigt“ = 13 | 728 | KA0–KA5 |
| **2 · Tageskarte aus 78** | Einstellung für die Tageskarte; Botschaft je Thema, Reflexion, Mini-Ritual; Premium-Schatten | 6 Themenbotschaften, Reflexion, Ritual = 8; dazu Schatten je Archetyp = 8 | 448 + 448 | KA6–KA8 |
| **3 · Vertiefung** (später, eigenes Paket) | Stufen, Kartenstudium und wechselnde Reflexion auch für die Kleinen; Linse je Archetyp | Licht, Schatten, Schlagwort, 2 Studien, Frage, 2 Reflexionen, Ritual 2 = 9; Linse 8 | 504 + 448 | – |

Bis Stufe 3 gilt für die Kleinen: Auf „Heute“ steht statt der Linse je Karte die allgemeine Linse des Archetyps (gibt es schon, `ArchetypeContent.lens`).

## 5 · Ablauf in Bulks

Jeder Bulk endet mit `npm run check` grün, eigenen Commits und einem Push auf den Branch. Die Regeln aus `AGENTS.md` gelten (kleine Slices, ehrliche Nachweise, Doku nach jedem Bulk).

**Beim Bau (05.12.2026):** Die Texte aus KA6 sind vor dem Code aus KA4 entstanden, weil eine Farbe erst gezogen wird, wenn ihre Module für Stufe 1 und Stufe 2 da sind (S-127). Zwei Punkte sind als Abweichung offen und unten markiert: das Teilen-Bild einer Legung (KA4) und der Favorit auf der Kartenseite (KA5); beide gibt es auch für die Großen nicht (S-129).

### Bilder (Eigentümer, Bulk B9) · erledigt

- [x] Stilprobe: vier Karten, mit Rahmen geprüft (`docs/evidence/b9-stilprobe/`)
- [x] Kelche (14), Stäbe (14), Schwerter (14), Münzen (14): alle 56 als Master in `%USERPROFILE%\Documents\ARCANA-Assets\minor-masters\<farbe>`, nachgezählt und mit Rahmen angesehen (`docs/evidence/b9-kelche/`, `b9-staebe/`, `b9-schwerter/`, `b9-muenzen/`). Keine Karte muss neu erzeugt werden
- [ ] Freigabe der Hofkarten ohne Figuren (E24): mit den 56 Bildern so umgesetzt; als Frage für später in §8

### KA0 · Bilder exportieren

- [x] `export-cards.py` um die 56 Kennungen erweitern; helle Karten in `LIGHT_FRAMES` (32 nach einer Helligkeitsregel, S-126)
- [x] 56 Karten und 56 Vorschaubilder als WebP in `public/cards/` (höchstens 153,7 kB und 23,2 kB)
- [x] Kontaktbogen aller 78 Karten in `docs/assets/` (`deck-overview-78.webp`); Eintrag in `docs/ASSET_LICENSES.md` mit Herkunft und Prüfsummen der Master

**Fertig, wenn:** jede Datei unter ihrer Grenze liegt (200 kB und 35 kB), der Kontaktbogen alle 78 im selben Rahmen zeigt und kein Master im Repo liegt.

### KA1 · Muster: Medaillon und Abschnitte im Grimoire (E25)

- [x] Vier kleine Farbzeichen (Kelch, Stab, Schwert, Münze) im Linienstil der vorhandenen Ornamente, an einer Stelle im Code
- [x] Medaillon der Kleinen: Zahl mit Zeichen, Hofkarten nur das Zeichen; Titelplakette mit dem gebildeten Namen
- [x] Screenshots bei 360 und 412 px, hell und dunkel gemalte Karten, in `docs/evidence/` (`docs/evidence/ka/ka1-*`; Titel aller 78 passen, `ka1-card-titles-78.webp`)

**Fertig, wenn:** Zahl und Zeichen in Kartengröße und in Legungsgröße lesbar sind, der Kontrast den Mindestwert hält und der längste Name („Königin der Schwerter“, „Knight of Pentacles“) in die Plakette passt. Das Muster ist eine Gestaltungsentscheidung: gebaut nach dem Vorschlag, mit Screenshots zur Durchsicht des Eigentümers vor dem Merge.

### KA2 · Fundament

- [x] Liste der 56 Kleinen im Kern, Namen der Farben und Ränge in DE und EN, gebildeter Titel
- [x] Nachschlagefunktion für jede Karte; alle Anzeigestellen darauf umgestellt
- [x] Modul-Register für die Textmodule, Laden im Leerlauf, Rückfall auf die Großen
- [x] Content-Gate (`npm run validate:content`) kennt die Module: Vollständigkeit, Längen, Verbotslisten, Abwechslung
- [x] Sicherung: Katalog mit 78 Kennungen, Format 2, Format 1 bleibt lesbar

**Fertig, wenn:** Start-JS ≤ 160 kB, Tests für Nachschlagen, Rückfall und Wiederherstellen (alte Sicherung, neue Sicherung, neue Sicherung in alter Format-Version) grün sind und sich für Nutzer noch nichts ändert.

### KA3 · Texte Stufe 1

- [x] Je Farbe ein Durchgang, DE und EN: Essenz, 3 Schlagworte, Rollen R1–R8, „Was das Bild zeigt“ (728 Texte je Sprache)
- [x] „Was das Bild zeigt“ gegen das gelieferte Bild geschrieben (jedes Bild ansehen)
- [x] Durchsicht beider Sprachen im Ganzen; Bedeutungen nach der Überlieferung (Rider-Waite-Smith), Stimme und Verbote nach `CONTENT_MASTERPLAN.md`

**Fertig, wenn:** das Content-Gate grün ist, jedes Modul unter 40 kB liegt, kein Text etwas vorhersagt oder diagnostiziert und kein Bildtext etwas nennt, das auf dem Bild nicht zu sehen ist.

### KA4 · Orakel zieht aus 78

- [x] `drawSpread` mit den Kleinen; Rückblick-Legungen; Rollentexte der Kleinen aus den Modulen
- [x] Karte auf dem Tisch, Aufdecken, Benennen, Speichern, Wiederöffnen aus dem Tagebuch
- [ ] Teilen-Bild einer Legung: **Abweichung**, nicht gebaut. Die App hat kein Teilen-Bild für Legungen, auch nicht mit Großen; ein neues wäre neue Gestaltung außerhalb des Plans (S-129). Das Teilen-Bild der Tageskarte kann Kleine (KA7). Frage an den Eigentümer
- [x] Premium-Legungen mit den Kleinen (dieselbe Ziehung, Unit-Test mit „Lebensbogen“)

**Fertig, wenn:** eine Legung mit Kleinen gelegt, gespeichert, nach Neustart wieder geöffnet und geteilt werden kann (E2E), und eine Legung auch dann gelingt, wenn ein Textmodul fehlt.

### KA5 · Grimoire, Kartenseite, Suche

- [x] Kapitel „Karten“ mit fünf Abschnitten, Kopfzahl „x von 78 entdeckt“
- [x] Kartenseite der Kleinen: Bild, Essenz, Schlagworte, „Was das Bild zeigt“, eigene Legungen und Notizen mit dieser Karte. **Abweichung:** kein Favorit, weil auch die Großen keinen haben (S-129); Frage an den Eigentümer
- [x] Suche unter „Entdecken“ findet die Namen in DE und EN; Symbol-Lexikon verweist auf die Farben

**Fertig, wenn:** jede der 56 Karten eine Seite hat, die ohne leere Bereiche auskommt, die Zählungen stimmen (neue Installation, Bestand mit Daten aus 0.9.3) und kein Meilenstein sich für Bestandsnutzer verschiebt. **Damit ist Stufe 1 vollständig.**

### KA6 · Texte Stufe 2

- [x] Je Farbe, DE und EN: sechs Themenbotschaften, Reflexion, Mini-Ritual (448 Texte je Sprache)

**Fertig, wenn:** Content-Gate grün, Module unter 40 kB, Durchsicht beider Sprachen.

### KA7 · Tageskarte aus 78

- [x] Einstellung „Tageskarte aus: Große Arkana / alle 78 Karten“ unter Ich › Einstellungen; Standard nach E26
- [x] „Heute“ mit einer Kleinen: Botschaft, Reflexion, Mini-Ritual, allgemeine Linse des Archetyps; Teilen-Bild; Erinnerung
- [x] Reise und Reisetag bleiben richtig, wenn die Tageskarte eine Kleine ist; „gesammelt“ zählt nach der Einstellung

**Fertig, wenn:** ein Tag mit einer Kleinen vom Aufdecken bis zum Tagebuch vollständig ist (E2E), der Wechsel der Einstellung den heutigen Eintrag nicht ändert (D-09) und die Startzeit von „Heute“ die Obergrenze hält.

### KA8 · Premium: Schatten für die Kleinen

- [x] „Dein Schatten in dieser Karte“ für die 56 Kleinen je Archetyp, zwei Sätze, DE und EN (448 je Sprache), wie die 176 vorhandenen
- [x] Panel und Leseprobe auf „Heute“ an Tagen mit einer Kleinen; Kaufseite und „Über diese Version“ sagen 78 Karten

**Fertig, wenn:** Käufer an jedem Tag ihren Premium-Teil sehen, gleich welche Karte, und die Kaufseite nichts verspricht, was an Tagen mit einer Kleinen nicht stimmt.

### KA9 · Gate und Übergabe

- [x] `npm run check`, E2E, Kontrast (Mindestwert) auf den neuen Screens, 320 px, DE und EN (QG-KA in `docs/GATE_REPORTS.md`)
- [x] Leistung gegen `main` @ `03abb3c` mit den festen Obergrenzen; Bundle-Report. Gemessen; Übertragung „Heute“ mit aufgedeckter Karte zuerst FAIL wie in v0.9.3 (932 gegen 910 KB, Grenze 900), dann unsichtbar behoben: höchstens 798 KB (S-131)
- [x] Android-Emulator (`Arcana_API36`): Kernablauf 13/13, eine Legung mit Kleinen, ein Tag mit einer Kleinen (6/6); APK Release unsigniert 21,9 MB
- [x] Entwurf für den Store-Eintrag in `docs/store/STORE_LISTING.md` („78 Tarotkarten“, „Kleine Arkana“, „Neuerungen“ in DE und EN), **nur als Text im Repo**
- [x] Doku: `PROJECT_STATUS.md`, `DECISIONS.md`, `SELF_DECISIONS.md`, `TODO.md`, Roadmap; Pull Request nach `main`, **nicht gemergt**

**Fertig, wenn:** alle Nachweise mit PASS, FAIL, BLOCKED oder NOT RUN ehrlich im Projektstatus stehen und der Pull Request offen ist. Version, signiertes Bundle, Upload und Store-Eintrag folgen erst auf Zuruf des Eigentümers.

### Später · Stufe 3 (eigenes Paket)

- [ ] Texte Stufe 3 in DE und EN, Linsen je Archetyp
- [ ] Stufen, Kartenstudium, wechselnde Reflexion und Ritual für die Kleinen
- [ ] Kopfzahlen und Meilensteine prüfen (nichts wird rückwirkend entwertet)

## 6 · Entscheidungen des Eigentümers

| ID | Frage | Stand |
|---|---|---|
| E24 | Hofkarten ohne Figuren: Bube als Gegenstand, Ritter als Pferd ohne Reiter, Königin als leerer Sitz, König als Thron? | so geliefert und gebaut; Grundsatzfrage für später in §8.1 |
| E25 | Was zeigt das Medaillon bei den Kleinen? | Vorschlag wird gebaut: Zahl 1–10 mit kleinem Zeichen der Farbe, Hofkarten nur das Zeichen; Durchsicht an den Screenshots aus KA1 |
| E26 | Tageskarte: Standard „Große Arkana“ oder „alle 78“? | Vorschlag wird gebaut: Bestandsnutzer behalten „Große Arkana“, neue Installationen beginnen mit „Große Arkana“, weil die erste Woche an Reise und Linse hängt; die Einstellung ist sichtbar und wird einmal ruhig erwähnt |
| E27 | Kleine Arkana kostenlos? | Vorschlag wird gebaut: ja |
| E28 | Menschen auf den Karten? | offen, für später (§8.1) |
| E29 | Umgekehrte Karten als Einstellung? | offen, für später (§8.2) |
| E30 | Keltisches Kreuz und weitere klassische Legungen? | offen, für später (§8.4) |

## 7 · Risiken

- **Textmenge:** Stufe 1 und 2 zusammen 1.624 Texte je Sprache. Darum je Farbe ein Durchgang mit Content-Gate, und Stufe 1 ist für sich vollständig.
- **Bild und Text:** „Was das Bild zeigt“ muss zum gelieferten Bild passen, nicht zur klassischen Karte (unsere Bilder zeigen keine Menschen).
- **Leistung:** Die festen Obergrenzen gelten weiter. Start-JS hat 7,9 kB Luft.
- **Premium an Tagen mit einer Kleinen:** ohne Bulk KA8 verlöre Premium seinen täglichen Teil; KA7 wird nicht ohne KA8 ausgeliefert.
- **Sicherungen zwischen Versionen:** eine neue Sicherung in einer alten App muss sauber abgelehnt werden (Format 2).
- **Gestaltung:** Medaillon und Grimoire-Abschnitte sind neu; sie werden vor dem Merge gezeigt.

## 8 · Wo wir vom klassischen Tarot abweichen (vermerkt für später, D-128)

Der Aufbau ist klassisch. Vier Dinge sind es nicht. Keines davon wird in diesem Paket geändert; hier steht, was es wäre, welche Karten es träfe und woran man die Entscheidung festmacht.

### 8.1 · Bilder ohne Menschen (E28)

**Klassisch (Rider-Waite-Smith, 1909):** Fast jede Karte zeigt Menschen oder menschliche Gestalten: 20 der 22 Großen (ohne: Rad des Schicksals, Mond) und 50 der 56 Kleinen (ohne: die vier Asse, auf denen nur eine Hand zu sehen ist, Drei der Schwerter, Acht der Stäbe).

**Bei uns:** kein Mensch, kein Gesicht, keine Hand, auf allen 78 Karten. Das ist seit Deck v2 ein Grundsatz des Decks (`docs/assets/card-prompts.md`), nicht nur der Kleinen. Die Motive folgen der überlieferten Bildsprache, die Menschen sind durch Gegenstände, Orte und Spuren ersetzt.

**Welche Karten es am stärksten trifft:**

| Gruppe | Karten | Klassisch | Bei uns |
|---|---|---|---|
| **A · Hofkarten (16)** | Bube, Ritter, Königin, König jeder Farbe | sind Personen; sie werden als Mensch im eigenen Leben oder als Seite der eigenen Person gelesen | Bube: der Gegenstand an einem Ort des Aufbruchs; Ritter: Pferd ohne Reiter; Königin: leerer Sitz; König: Thron |
| **B · Karten, deren Bedeutung an einer Haltung oder Handlung hängt (28)** | Schwerter 2, 5, 6, 7, 8, 9, 10 · Münzen 2, 4, 5, 6, 9, 10 · Kelche 2, 3, 4, 5, 6, 8, 9, 10 · Stäbe 2, 3, 5, 6, 7, 9, 10 | z. B. die Frau mit Augenbinde (Schwerter 2), die Gefesselte (Schwerter 8), der Schlaflose (Schwerter 9), die zwei Armen im Schnee (Münzen 5), der Trauernde (Kelche 5), der Lastträger (Stäbe 10) | die Spur davon: Augenbinde auf der Bank, Binde im Ring der Schwerter, leeres Bett mit Kerze, Fußspuren und Krücke, umgestoßene Kelche, Bündel auf dem Weg |
| **C · Große Arkana, die eine Gestalt zeigen (18)** | Narr, Magier, Hohepriesterin, Herrscherin, Herrscher, Hierophant, Liebende, Wagen, Kraft, Eremit, Gerechtigkeit, Gehängter, Tod, Mäßigkeit, Teufel, Stern, Gericht, Welt | die Figur ist die Karte | Gegenstand oder Ort der Figur (Tisch des Magiers, Laterne des Eremiten, Ketten des Teufels) |
| **D · Kaum betroffen (16)** | die vier Asse, Schwerter 3 und 4, Stäbe 4 und 8, Münzen 3, 7 und 8, Kelche 7, Rad, Mond, Turm, Sonne | Gegenstände tragen die Bedeutung, Figuren sind Beiwerk | sehr nah am Vorbild |

Die Einordnung in B und D ist mein Urteil, keine feste Lehre.

**Was dafür spricht, es zu lassen:** ein eigener, ruhiger Stil, der das ganze Deck zusammenhält; keine verzeichneten Gesichter und Hände, wie sie bei erzeugten Bildern häufig sind; die ältesten Decks (Marseille) zeigen auf den Zahlenkarten auch nur die Gegenstände; es gibt verbreitete moderne Decks ohne Menschen.

**Was dagegen spricht:** Wer Tarot mit dem Rider-Waite-Deck gelernt hat, erkennt die Hofkarten und die Karten der Gruppe B nicht auf den ersten Blick; der Name unter der Karte und der Text müssen das tragen.

**Wege, falls es geändert werden soll (keiner ist beschlossen):**

| Weg | Was | Aufwand |
|---|---|---|
| 1 · Lassen | nichts | – |
| 2 · Nur die Hofkarten | 16 Bilder neu, mit einer Gestalt (z. B. Rückenansicht oder ferne Figur, ohne Gesicht) | 16 Bilder, 16 Bildtexte je Sprache |
| 3 · Hofkarten und Gruppe B | 44 Bilder neu | 44 Bilder und Bildtexte; der Stil des Decks ändert sich spürbar |
| 4 · Ein zweites, klassisches Deck zur Wahl | z. B. die Bilder des Rider-Waite-Smith-Decks von 1909 als wählbares Deck „Klassisch“ neben unserem; die Deckwahl entsteht ohnehin mit dem Zusatzdeck | 78 Bilder aufbereiten, 78 Bildtexte je Sprache; **Rechtslage der Vorlage vor jeder Nutzung prüfen** (nicht geprüft) |

**Regeln, die dann gelten:** Menschen auf Karten sind eine Änderung der Gestaltung und brauchen die Freigabe des Eigentümers; jede neue Karte muss Anzahl, Stil und Rahmen bestehen wie in Bulk B9; „Was das Bild zeigt“ und Kartenstudium Teil 1 beschreiben das Bild und müssen für geänderte Karten neu geschrieben werden.

**Woran entscheiden:** Rezensionen und Rückmeldungen, die fehlende Figuren oder „kein richtiges Tarot“ nennen; die Quote vom Store-Eintrag zur Installation nach dem Wechsel auf „78 Tarotkarten“. Vorher nicht.

### 8.2 · Umgekehrte Karten (E29)

**Klassisch:** Viele legen mit aufrechten und umgekehrten Karten; eine umgekehrte Karte hat eine eigene Bedeutung. Andere legen bewusst ohne. In Apps ist es meist ein Schalter.

**Bei uns:** Karten liegen immer aufrecht. Die dunkle Seite einer Karte steht im Text (Licht und Schatten, bei den Großen im Kartenstudium; bei den Kleinen ab Stufe 3) und in der Rolle „Schatten“ der Legungen.

**Für später:** eine Einstellung „Umgekehrte Karten“, aus als Standard. Braucht: die Lage je Karte in der gespeicherten Legung (additiv), eine Darstellung der gedrehten Karte (Rahmen, Medaillon und Titel bleiben lesbar) und 78 kurze Bedeutungen je Sprache oder die vorhandenen Schatten-Texte. Sinnvoll erst nach Stufe 3.

### 8.3 · Tageskarte

**Klassisch:** aus allen 78.

**Bei uns:** in Stufe 1 aus den 22 Großen, ab Stufe 2 wählbar. Der Grund liegt im System: Linse je Archetyp (176 Texte) und Reise sind auf die Großen gebaut. An Tagen mit einer Kleinen steht die allgemeine Linse des Archetyps; die Linse je Karte kommt mit Stufe 3. Der Premium-Schatten ist ab Stufe 2 für alle 78 da (KA8).

**Für später:** Standard auf „alle 78“ stellen, sobald Stufe 3 die Linsen der Kleinen hat (E26 dann neu fragen).

### 8.4 · Legungen (E30)

**Klassisch:** eine Karte, drei Karten (Vergangenheit, Gegenwart, Zukunft), Keltisches Kreuz mit zehn Karten.

**Bei uns:** eigene Legungen mit zwei bis sieben Karten und eigenen Rollen (Lage, Herausforderung, Impuls, Wurzel, Licht, Schatten, Möglichkeit, Brücke). Drei kostenlose, zwei Rückblicke, vier in Premium. Es gibt bewusst keine Position „Zukunft“ oder „Ergebnis“: Die App sagt nichts vorher (Leitplanke der Produktvision).

**Für später:** ein Keltisches Kreuz ist mit 78 Karten möglich (mit 22 hätte es fast das halbe Deck verbraucht). Offen sind drei Dinge: zwei neue Rollen mit Texten für alle 78 Karten; die Positionen „nahe Zukunft“ und „Ergebnis“ müssen so gefasst werden, dass sie nichts vorhersagen (z. B. „wohin es dich zieht“, „was daraus wachsen kann“); zehn Karten auf einem Handy-Bildschirm brauchen ein eigenes Layout. Der Name wird gesucht; als Premium-Legung denkbar.
