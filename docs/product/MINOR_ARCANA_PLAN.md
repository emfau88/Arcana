# MINOR_ARCANA_PLAN · Die 56 Karten der Kleinen Arkana

**Stand:** 04.12.2026 · **Status:** Plan, **nicht freigegeben** (D-122, S-120). Gebaut wird erst nach der Stilprobe der Bilder und einem Zuruf des Eigentümers. Bilder: `docs/assets/minor-arcana-prompts.md` (Bulk B9). Reihenfolge gegenüber den anderen Aufgaben: `docs/TODO.md`.

`[x]` heißt: erledigt, geprüft und gepusht.

## 1 · Warum

- Wer nach „Tarot“ sucht, erwartet oft 78 Karten. Mit 22 drohen Bewertungen wie „nur die Großen Arkana“.
- Der Store-Eintrag darf dann wahr „78 Tarotkarten“ und „Kleine Arkana“ sagen. Das hilft bei der Suche und bei der Einordnung als Tarot-App.
- Legungen mit fünf bis sieben Karten werden abwechslungsreicher; das Grimoire bekommt mehr zu entdecken.

## 2 · Grundsätze (Vorschlag)

| Punkt | Vorschlag | Grund |
|---|---|---|
| Preis | **kostenlos**, Teil der freien App | Wissen wird nie gesperrt (Produktvision V2); die Karten sollen Bewertungen und Reichweite verbessern, nicht Umsatz bringen |
| Rückgrat | Die 22 Großen Arkana bleiben das Rückgrat: Narrenreise, Sternkarte, Lebenskarte, Resonanz der Archetypen bleiben unverändert | diese Systeme sind auf 22 Karten gebaut und stimmig |
| Auslieferung | **alle vier Farben in einem Release**, in drei Ausbaustufen (§4) | erst mit 78 Karten stimmt das Versprechen; ein Deck mit 36 Karten wäre in Legungen schief |
| Tageskarte | bleibt zunächst bei den Großen Arkana; ab Stufe 2 wählbar „Große Arkana“ oder „alle 78“ | die Tageskarte hängt an Reise und Linse; so bleibt auch ein gekauftes Zusatzdeck (22 Karten) täglich sichtbar |
| Kennungen | `cups-01` … `cups-10`, `cups-page`, `cups-knight`, `cups-queen`, `cups-king`; ebenso `wands-`, `swords-`, `coins-`; Bilder `card-<kennung>` | lesbar, sortierbar, stabil; die Großen behalten `major-00-fool` … |
| Namen | DE Kelche, Stäbe, Schwerter, Münzen; Ass, Zwei … Zehn, Bube, Ritter, Königin, König. EN Cups, Wands, Swords, Pentacles; Ace … Ten, Page, Knight, Queen, King | die geläufigen Namen, wichtig für die Suche |

## 3 · Was sich im Code ändert

- **Schema, additiv (D-09):** `CardContent` bekommt `arcana` (`major` oder `minor`), `suit` und `rank`. Gespeicherte Einträge bleiben unverändert; alte Sicherungen bleiben lesbar.
- **Nicht ins Start-JS.** Der Kern mit den 22 Karten wird statisch geladen, das Start-JS liegt bei 150,9 von 160 kB. Die 56 Karten kommen als Module je Farbe und Sprache (`minor-cups.de` …), jedes unter 40 kB gzip, geladen im Leerlauf und bei Bedarf.
- **Ziehen:** `drawSpread` zieht aus allen Karten, deren Rollentexte R1–R8 geladen sind; fehlt ein Modul (offline direkt nach dem Update), zieht es aus den Großen. `drawDailyCardId` bleibt bis Stufe 2 bei den Großen.
- **Rahmen:** Das Medaillon zeigt bei den Großen die römische Zahl. Für die Kleinen braucht es ein Muster (E25): Zahl 1–10 und ein kleines Zeichen der Farbe, bei Hofkarten nur das Zeichen.
- **Grimoire:** Kapitel „Karten“ mit fünf Abschnitten (Große Arkana und vier Farben), Kopfzahl „x von 78 entdeckt“, Kartenseite wie bisher. Stufen und Kartenstudium für die Kleinen erst ab Stufe 3.
- **Entdecken und Suche:** Kartennamen der Kleinen in der Suche; Verweise im Symbol-Lexikon (Kelch, Stab, Schwert, Münze).
- **Bilder:** `scripts/assets/export-cards.py` um die 56 Kennungen und die hellen Karten (`LIGHT_FRAMES`) erweitern. Erwartet: rund 7 bis 8 MB mehr im APK (heute 15,0 MB, Grenze 25 MB).
- **Sicherung:** Der Prüfer beim Wiederherstellen kennt die neuen Kennungen. Eine Sicherung aus 1.1 in einer älteren App-Version wird mit klarer Meldung abgelehnt (prüfen, ob das heute schon so ist).
- **Zusatzdeck:** Ein Zusatzdeck mit 22 Bildern ersetzt nur die Großen Arkana; die Kleinen zeigen das Standarddeck. Das steht ehrlich auf der Kaufseite des Decks.

## 4 · Ausbaustufen

Texte je Karte und Sprache; insgesamt 56 Karten.

| Stufe | Release | Nutzer sieht | Texte je Karte | Summe je Sprache | Sitzungen |
|---|---|---|---|---|---|
| **1 · Legungen mit 78 Karten** | 1.1 | alle 78 im Orakel, Kartenseiten im Grimoire, Suche | Titel, Essenz, 3 Schlagworte, Rollen R1–R8, „Was das Bild zeigt“ = 14 | 784 | 5–6 |
| **2 · Tageskarte aus 78** | 1.1.x | Einstellung „Tageskarte aus: Große Arkana / alle 78“; Botschaft je Thema | 6 Themenbotschaften, Reflexion, Ritual = 8 | 448 | 2–3 |
| **3 · Vertiefung** | 1.2 | Stufen, Kartenstudium und wechselnde Reflexion auch für die Kleinen; Linse je Archetyp | Licht, Schatten, Schlagwort, 2 Studien, Frage, 2 Reflexionen, Ritual 2 = 9; Linse 8 | 504 + 448 | 4–5 |

Bis Stufe 3 gilt für die Kleinen: Auf „Heute“ steht statt der Linse je Karte die allgemeine Linse des Archetyps (gibt es schon, `ArchetypeContent.lens`).

## 5 · Ablauf

### Bilder (Eigentümer, Bulk B9)

- [x] Stilprobe: vier Karten (`card-cups-01`, `card-swords-03`, `card-coins-10`, `card-wands-knight`), als Master geliefert am 04.12.2026 und mit Rahmen geprüft (`docs/evidence/b9-stilprobe/`)
- [ ] Stilprobe geprüft gegen Deck v2 (Kontaktbogen neben den 22 Karten), Freigabe; Hofkarten-System bestätigt (E24)
- [x] Kelche (14): als Master geliefert am 04.12.2026, nachgezählt und mit Rahmen angesehen (`docs/evidence/b9-kelche/`); Durchsicht durch den Eigentümer offen
- [x] Stäbe (14): als Master geliefert am 04.12.2026, nachgezählt und mit Rahmen angesehen (`docs/evidence/b9-staebe/`, Befund in `docs/assets/minor-arcana-prompts.md`); Durchsicht durch den Eigentümer offen
- [x] Schwerter (14): als Master geliefert am 04.12.2026, nachgezählt und mit Rahmen angesehen (`docs/evidence/b9-schwerter/`); Durchsicht durch den Eigentümer offen
- [ ] Münzen (14): die Zehn liegt vor (Stilprobe), 13 fehlen, laut Eigentümer in Arbeit
- [ ] Export als WebP mit Rahmen, Kontaktbogen aller 78, Eintrag in `docs/ASSET_LICENSES.md`

### Stufe 1 · Legungen mit 78 Karten (1.1)

- [ ] Muster: Medaillon und Titelplakette für die Kleinen, Abschnitte im Kapitel „Karten“ (Screenshots, Freigabe; E25)
- [ ] Schema, Module je Farbe, Laden im Leerlauf, Rückfall auf die Großen
- [ ] Texte Stufe 1 in DE und EN, gegen die gelieferten Bilder geschrieben; Content-Gate (Längen, Verbotslisten, Abwechslung)
- [ ] Orakel zieht aus 78; Kartenseiten, Grimoire-Abschnitte, Suche
- [ ] Sicherung und Wiederherstellung mit den neuen Kennungen
- [ ] Gate: Check, E2E, Kontrast, Leistung gegen `03abb3c`, 320 px, DE/EN, Android; APK-Größe
- [ ] Store-Eintrag: „78 Tarotkarten“, „Kleine Arkana“, ein Screenshot mit einer Legung aus gemischten Karten

### Stufe 2 · Tageskarte aus 78 (1.1.x)

- [ ] Texte Stufe 2 in DE und EN
- [ ] Einstellung für die Tageskarte, Standard nach E26
- [ ] Prüfen: Narrenreise und Reisetag bleiben richtig, wenn die Tageskarte eine Kleine ist

### Stufe 3 · Vertiefung (1.2)

- [ ] Texte Stufe 3 in DE und EN, Linsen je Archetyp
- [ ] Stufen, Kartenstudium, wechselnde Reflexion und Ritual für die Kleinen
- [ ] Kopfzahlen und Meilensteine prüfen (nichts wird rückwirkend entwertet)

## 6 · Offene Entscheidungen des Eigentümers

| ID | Frage | Vorschlag |
|---|---|---|
| E24 | Hofkarten ohne Figuren: Bube als Gegenstand, Ritter als Pferd ohne Reiter, Königin als leerer Sitz, König als Thron? | ja, an der Stilprobe entscheiden |
| E25 | Was zeigt das Medaillon bei den Kleinen? | Zahl 1–10 mit kleinem Zeichen der Farbe, Hofkarten nur das Zeichen; als Muster zeigen |
| E26 | Tageskarte ab Stufe 2: Standard „Große Arkana“ oder „alle 78“? | „Große Arkana“ für Bestandsnutzer, Auswahl in den Einstellungen und einmaliger Hinweis |
| E27 | Kleine Arkana kostenlos? | ja (§2) |

## 7 · Risiken

- **Textmenge:** bis zu 2.184 Texte je Sprache über alle Stufen. Stufe 1 hält die Menge klein und ist für sich vollständig.
- **Stil der Bilder:** 56 Bilder aus mehreren Chats können auseinanderlaufen. Darum Stilprobe, Referenzbilder in jedem Chat und ein Kontaktbogen vor dem Einbau.
- **Zählbare Mengen** auf den Karten 7 bis 10: Abnahme je Bild, notfalls neu erzeugen.
- **Leistung:** Die festen Obergrenzen gelten weiter. Kein Text der Kleinen im Start-JS.
