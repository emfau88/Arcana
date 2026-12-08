# TODO · Aufgabenliste nach Dringlichkeit

**Stand:** 06.12.2026 · **Live:** 0.9.3 bei Google Play (seit 06.12.2026) · **Bei Google in Prüfung:** 1.0.0 mit den Kleinen Arkana (Produktion, Roll-out 100 %, eingereicht am 06.12.2026, D-133; Branch `release/v100`, noch nicht gemergt).

Diese Liste ist die **eine geordnete Arbeitsliste** aus dem Audit vom 04.12.2026 (D-122, S-120). Sie sagt, was als Nächstes dran ist und warum. Einzelheiten stehen in den verlinkten Plänen; die Checklisten je Paket bleiben in `docs/product/MASTER_ROADMAP_V2.md` §0.1.

`[x]` heißt: erledigt, geprüft und gepusht. **Wer:** E = Eigentümer, A = Agent. Gebaut wird nur, was der Eigentümer freigibt; diese Liste ist eine Reihenfolge, keine Freigabe.

## Ziel

Downloads, Nutzer, Verkäufe. Der Weg dorthin: zuerst sicher verkaufen können und Bewertungen sammeln, dann Premium täglich spürbar machen und ein zweites Produkt anbieten, dann kostenlose Reichweite, erst mit eigenen Zahlen über bezahlte Werbung entscheiden.

## Stufe A · Sofort (diese Woche, klein)

Ohne diese Punkte lohnt keine Reichweite.

- [x] **Echter Kauf getestet** (E, 04.12.2026: „ein Testkauf hat geklappt“)
- [ ] **Rest des Kauftests** (E): Wiederherstellen nach Neuinstallation, Erstattung, Start ohne Netz nach dem Kauf. Je ein Satz zum Ergebnis genügt
- [ ] **Händlerstatus in der Play Console** prüfen und erklären (E, Frist 1. Februar 2027). Im Store-Eintrag stehen Name und Anschrift schon; in der Console nachsehen, ob die Erklärung damit erledigt ist
- [x] **0.9.3 eingereicht** (04.12.2026, D-126, S-123): Produktion, Roll-out 100 % auf Wunsch des Eigentümers statt gestaffelt; signiertes Bundle vorher im Emulator durchgeklickt (S-122). **Live seit 06.12.2026**
- [x] **1.0.0 eingereicht** (06.12.2026, D-133, S-135): mit den Kleinen Arkana, versionCode 24, Produktion, Roll-out 100 % auf Wunsch des Eigentümers; das signierte Bundle vorher als Update über 0.9.3 im Emulator geprüft; die Beschreibung nennt auf Deutsch und Englisch „78 Tarotkarten“. Offen: Ergebnis der Prüfung durch Google, danach Merge von `release/v100` und Tag `v1.0.0` auf Zuruf
- [x] **„Neuerungen“ auf Deutsch** im deutschen Store-Eintrag (A, 04.12.2026): mit 0.9.3 auf Deutsch und Englisch eingetragen (`docs/store/STORE_LISTING.md`, Abschnitt „Neuerungen 0.9.3“)
- [x] **Bewertungsbitte** gebaut (A, 04.12.2026, D-123, S-121): der Bewertungsdialog von Google Play direkt in der App
  - [ ] Den Dialog im internen Test bei Google Play ansehen (E): er erscheint nur, wenn die App aus Google Play installiert ist
  - Moment: nach etwas Gelungenem, frühestens ab Reisetag 5: nach einer gespeicherten Legung, einem geteilten Bild oder einem geschlossenen Meilenstein; nie in der ersten Sitzung, nie vor oder während einer Legung
  - Höchstens einmal je 60 Tage; Google begrenzt die Anzeige zusätzlich selbst
  - Keine Vorfrage wie „Gefällt dir die App?“ (Google verbietet das Vorsortieren)
  - Neue Abhängigkeit: die Review-Bibliothek von Google Play (kein Laufzeitdienst, keine Kosten); im Web und ohne Play Store unsichtbar
  - Dazu ein ruhiger Eintrag „Arcana bewerten“ unter Ich › Einstellungen › „Über diese Version“
- [ ] **Store-Tags** in der Play Console prüfen und setzen (E oder A mit Freigabe), siehe „Einordnung als Tarot-App“ unten
- [ ] **Ergebnis der Store-Prüfungen** vom 03. und 04.12. nachsehen (deutsche und englische Bilder, deutsche Grafik, Texte)
- [ ] **KI-Kennzeichnung im Store-Eintrag** (E entscheidet, A setzt um; vermerkt am 04.12.2026, D-127). Der Eigentümer möchte sie wieder los sein
  - Wo sie steht: ein kleines „ⓘ AI“ unten rechts an den Screenshots im Store-Eintrag, auch in der großen Ansicht eines Screenshots; nicht am Namen, am Icon oder in der Beschreibung. Angesehen am 04.12. im englischen Eintrag im Browser; deutscher Eintrag, Suchergebnisse und Play-Store-App auf dem Handy nicht angesehen
  - Woher: die Erklärung zu den Bildern des Eintrags in der Play Console steht auf „Assets als mit KI erstellt oder bearbeitet kennzeichnen“ (gesehen am 03.12., S-117). Am 30.11. stand sie auf Anweisung des Eigentümers auf „nicht kennzeichnen“ (D-90); mit dem Store-Icon am 02.12. wurde sie umgestellt (D-108)
  - [x] **Stelle gefunden** (06.12.2026, S-135): Die Erklärung steht nicht auf der Bearbeiten-Seite, sondern im zweiten Schritt „Bewerten“, der nach „Weiter“ kommt; ohne diesen Schritt geht eine Änderung am Eintrag gar nicht in die Prüfung. Inhalt: In bestimmten Fällen müssen Inhalte mit KI-generierten Assets nach den geltenden Vorschriften gekennzeichnet werden. Zur Wahl stehen „Assets nicht kennzeichnen“ und „Assets als mit KI erstellt oder bearbeitet kennzeichnen“; bei der Kennzeichnung werden danach einzeln App-Symbol, Vorstellungsgrafik und Screenshots angehakt. Gewählt ist die Kennzeichnung; mit der Beschreibung von 1.0.0 blieb sie unverändert
  - [ ] Dann entscheiden (E) und auf Zuruf umstellen, speichern, zur Prüfung senden (A). Nicht, solange 1.0.0 in Prüfung ist: jede Änderung am Eintrag startet die laufende Prüfung neu. Abzuwägen: Die Karten in den Screenshots sind mit KI erzeugt; eine Angabe, die Google für falsch hält, kann zur Ablehnung des Eintrags führen. Wie stark die Kennzeichnung Installationen kostet, ist nicht gemessen
- [x] **Aufräumen** (A): Doku-Pull-Requests #27 und #33 schließen oder mergen; `PROJECT_STATUS.md` oben bereinigen (Kopf nennt 0.9.1, „Orte“ nennt 0.7.2)
  - Stand 05.12.2026: #27, #33 und der Branch `docs/v091-eingereicht` (hatte nie einen Pull Request; darin D-109, D-113 und der Text der Datenschutzerklärung) per Merge auf `docs/aufraeumen` übernommen, Kopf, „Orte“, Gate-Zeile QG-KA und „Nächstes Arbeitspaket“ in `PROJECT_STATUS.md` bereinigt. Gemergt als #43 (`0e1e9c2`, D-131, S-133); GitHub zeigt #27, #33 und #42 als gemergt

## Stufe B · Vor der Reichweite (Ziel: 1.0.0 live vor dem Neumond am 07.01.2027)

Reihenfolge nach Wirkung auf Käufe.

- [x] **Premium täglich spürbar** gebaut (A, 04.12.2026, D-123, S-121; `docs/product/PREMIUM_PLAN.md` §5): „Dein Schatten in dieser Karte“, zwei Sätze je Karte und Archetyp (176 je Sprache), Panel auf „Heute“ nach Reflexion und Mini-Ritual; ohne Premium eine Leseprobe an Reisetag 9 und danach alle sieben Reisetage
  - Entschieden: nicht „Dein Schritt heute“, weil Linse und Mini-Ritual schon zu etwas einladen; der Schatten benennt die Stolperstelle und eine Gegenbewegung
  - [ ] Durchsicht der Texte und des Panels durch den Eigentümer (`docs/evidence/v093-schatten/`)
  - [x] Kaltstart des signierten Builds vor dem Einreichen gemessen (04.12.2026, S-122: 752 bis 1.974 ms über sechs Starts, Grenze 3.000 ms). Die Messung von „Heute“ in der WebView gegen 1.250 ms: NOT RUN
- [ ] **Zwei Premium-Legungen ohne festes Thema** (`PREMIUM_PLAN.md` §4), damit Premium bei jedem Thema etwas bringt
- [ ] **Zweites Kaufprodukt: Zusatzdeck „Sternenwerkstatt“** (Bulk B7, 23 Dateien in `%USERPROFILE%\Pictures\Arcana\B7-Sternenwerkstatt`). **Entschieden am 04.12.2026 (D-124): nach 0.9.3 als eigenes Update auf einem eigenen Branch**, damit die Bewertungsbitte nicht auf den Kauftest wartet
  - [x] Bilder angesehen (A, 04.12.2026, nur geprüft): 22 Karten und ein Rücken, alle 1024 × 1536, einheitlicher Stil (Messinginstrumente auf einer Werkbank, keine Menschen, keine Schrift); probeweise im Rahmen passen alle 22. Rund 3,5 MB mehr in der App
  - [ ] Bilder exportieren, Kontaktbogen ins Repo, Eintrag in `docs/ASSET_LICENSES.md` (A)
  - [ ] **Neu gefunden:** je Karte beschreiben zwei Texte das Bild des Standarddecks („Was das Bild zeigt“ und Kartenstudium Teil 1). Für das Zusatzdeck 44 neue Texte je Sprache schreiben, gegen die Bilder
  - [ ] Symbol-Lexikon bleibt beim Standarddeck (es verweist auf Dinge in dessen Bildern); dort dazuschreiben
  - [ ] Preis und Name festlegen (E; Konzept: 2,99–3,99 € einmalig), Produkt in der Play Console anlegen (E oder A mit Freigabe)
  - [ ] Kauf-Plugin auf mehrere Produkte erweitern (heute fest auf `arcana_edition`); das Recht `deck.<id>` gibt es schon
  - [ ] Deckwahl in den Einstellungen nach dem Muster der Kartenrücken, der Rücken des Decks als wählbarer Kartenrücken, Kaufseite des Decks als Muster; ehrlich: reine Ästhetik, 22 Karten, mit den Kleinen Arkana liegt es später gemischt neben dem Standarddeck
  - [ ] Kauftest mit Lizenztester (E), vor dem Ausliefern: Premium kaufen, Premium wiederherstellen, Deck kaufen. Der Kauf-Code wird angefasst, ein Agent kann keinen Kauf testen
  - Gibt es das Produkt bei Google nicht, zeigt die App kein Angebot; der Code kann also vor dem Produkt in der App sein
- [x] **Version 1.0.0** (A baut, E gibt frei): „0.9“ wirkt wie eine Beta. Am 06.12.2026 mit den Kleinen Arkana eingereicht, Roll-out 100 % statt gestaffelt auf Wunsch des Eigentümers (D-133, S-135)
- [ ] **Icon als Store-Experiment** (E entscheidet): das jetzige gegen eine Variante im gemalten Stil der Karten, in der Play Console gemessen statt geschätzt
- [ ] **Kurzes Store-Video** (optional, 15–30 s): Karte aufdecken, Orakel, Mond
- [ ] **Option: Karte der Station im Reisetag-Bild** (optional; E entscheidet, A baut; vermerkt am 05.12.2026). Das Teilen-Bild „Reisetag“ (Sternkarte › „Reisetag teilen“) zeigt im Ring bis Reisetag 9 nur das Emblem der App und wirkt dadurch leer. So ist es vorgegeben (`docs/product/PRODUCT_SYSTEMS.md` J5, S-77), also kein Fehler. Die Option: statt des Emblems die Karte der heutigen Station, mit Rahmen wie bei der Tageskarte; ab Reisetag 10 das Symbol nur noch als Textzeile; das Ex Libris bleibt, wie es ist. Sichtbare Änderung
  - Betroffen: `src/share/templates.ts` (Kennung des Kartenbilds der Station), `src/share/render.ts` und `src/share/layout.ts` (Karte statt Ring, im Format 4:5 kleiner), der Datenschutz-Satz unter der Vorschau auf Deutsch und Englisch, die Vorgabe J5
  - Prüfen: Vergleichsbilder der Teilen-Tests auf Deutsch und Englisch, Test gegen private Daten im Bild, Zeit bis zum fertigen Bild auf dem Emulator (≤ 1,5 s)
  - Kommt frühestens mit der nächsten Version. Dabei auch die offene Frage „Passen Aufbau und Ton der fünf Bilder?“ aus V07 beantworten (`docs/SELF_DECISIONS.md`, „Nachprüfen“)

## Stufe C · Reichweite (ab 1.0.0, kostenlos)

- [ ] **Messpunkt festlegen** (E mit A): wöchentlich aus der Play Console notieren: Besucher des Eintrags, Installationen, Quote Eintrag → Installation, Käufe, Bewertungen. Ziel zum Start: Quote ≥ 25 %, Käufer ≥ 2 % der Installationen
- [ ] **Kurzvideos und Bilder** auf TikTok, Instagram und Pinterest (E): Tageskarte, Mondphase, Archetyp. Die Teilen-Bilder der App sind das Material; A kann Vorlagen und Texte zuliefern
- [ ] **Anlässe nutzen**: Neumond 07.01.2027 (Mond-Funktion), danach jeder Neu- und Vollmond
- [ ] **Nach 300–500 Installationen** über bezahlte Werbung und den Preis (Test mit 6,99–7,99 €) entscheiden. Vorher nicht: Bei 4,99 € einmalig trägt eine bezahlte Installation sich rechnerisch nicht

## Stufe D · Kleine Arkana (Stufe 1 und 2 zum Bauen freigegeben am 05.12.2026, D-128)

Plan mit Bulks KA0 bis KA9: `docs/product/MINOR_ARCANA_PLAN.md`. Prompts und Befund der Bilder: `docs/assets/minor-arcana-prompts.md`. Gebaut auf `feature/ka-kleine-arkana`, **gemergt nach `main` am 05.12.2026 als #41 (`02a04de`, D-130)**; mit 1.0.0 am 06.12.2026 bei Google eingereicht (D-133).

- [x] **Stilprobe** mit vier Karten erzeugt und mit Rahmen geprüft (04.12.2026, `docs/evidence/b9-stilprobe/`)
- [ ] Stilprobe und Hofkarten ohne Figuren freigeben (E, E24); Empfehlung: ja. Mit den 43 gelieferten Karten ist das System schon durchgehend so umgesetzt
- [x] Die übrigen 52 Bilder in vier Lieferungen (E): **alle 56 liegen vor und sind geprüft** (05.12.2026, D-127, D-128, S-124, S-125); keine Karte muss neu
  - [x] Kelche (14): geliefert, nachgezählt, mit Rahmen angesehen (`docs/evidence/b9-kelche/`)
  - [x] Stäbe (14): geliefert, nachgezählt, mit Rahmen angesehen (`docs/evidence/b9-staebe/`); verwendbar, keine Karte muss neu
  - [x] Schwerter (14): geliefert, nachgezählt, mit Rahmen angesehen (`docs/evidence/b9-schwerter/`); verwendbar, keine Karte muss neu
  - [x] Münzen (14): geliefert, nachgezählt, mit Rahmen angesehen (`docs/evidence/b9-muenzen/`)
  - Befund je Karte und die kleinen Abweichungen: `docs/assets/minor-arcana-prompts.md`, Abschnitte „Stand der …“
- [ ] Durchsicht der gelieferten Karten durch den Eigentümer (die vier Kontaktbögen genügen); wahlweise den Ritter der Schwerter neu erzeugen
- [x] **Stufe 1** · alle 78 Karten im Orakel und im Grimoire (Bulks KA0 bis KA5), auf `feature/ka-kleine-arkana` (S-126, S-127, S-129); zwei Abweichungen offen: kein Teilen-Bild für Legungen, kein Favorit (beides gibt es auch für die Großen nicht)
- [x] **Stufe 2** · Tageskarte wahlweise aus 78, Premium-Schatten für die Kleinen (Bulks KA6 bis KA8), auf demselben Branch (S-128, S-129)
- [x] Gate und Pull Request (KA9): Ergebnis in `docs/PROJECT_STATUS.md`
- [x] Merge nach `main`: #41 als `02a04de` (Eigentümer 05.12.2026, D-130); kein Tag, weil keine neue Version (S-132)
- [x] Eigentümer: Version, signiertes Bundle, Upload und Store-Eintrag „78 Tarotkarten“, jeweils auf Zuruf: am 06.12.2026 als 1.0.0 (versionCode 24) eingereicht, Roll-out 100 %, Beschreibung auf Deutsch und Englisch umgestellt, Kurzbeschreibung unverändert (D-133, S-135). Der signierte Build lief vorher auf dem Emulator, „Heute“ vor und nach dem Aufdecken PASS. Offen: Tag `v1.0.0` nach dem Merge
- [ ] Eigentümer, wenn gewünscht: Rückmeldung zu Medaillon, Kapitel „Karten“, Einstellung und Texten (`docs/evidence/ka/`); gemergt wurde ohne eigenes Wort dazu
- [x] **Kontrolle auf `main` nach dem Merge** (A, 05.12.2026): PASS, kein Fehler, Leistung reicht (`docs/audits/KONTROLLE_KA_2026-12-05.md`). Daraus offen:
  - [ ] Zwei Sätze im Lektorat ansehen (E oder Lektor): „Andere spüren deinen Schwung“ (Ass der Stäbe) und „Andere folgen dir gern“ (König der Stäbe) sagen, was andere fühlen
  - [ ] Kapitel „Karten“ bei jeder Messung mitprüfen (A): mit allen 78 entdeckten Karten 883 KB beim Öffnen, Grenze 900
  - [ ] Zeiten bei der nächsten Version wieder gegen `03abb3c` und v0.9.3 messen (A): Erststart diesmal +4 % gegenüber v0.9.3
- [ ] **Stufe 3** · Vertiefung und Linsen für die Kleinen (später, eigenes Paket)
- Für später vermerkt, nicht beschlossen (`MINOR_ARCANA_PLAN.md` §8): **Menschen auf den Karten** (E28; träfe vor allem die 16 Hofkarten und 28 Karten, deren Bedeutung klassisch an einer Figur hängt), **umgekehrte Karten** als Einstellung (E29), **Keltisches Kreuz** (E30), Tageskarte standardmäßig aus 78 nach Stufe 3

## Stufe E · Danach, nach Zahlen

- [ ] **Apple App Store**: erst, wenn Android zeigt, dass gekauft wird. Braucht 99 USD im Jahr, einen Mac oder Cloud-Build, ein Kauf-Plugin für StoreKit und Tests auf dem iPhone; Risiko: Apple nennt Wahrsage-Apps als übersättigte Kategorie (Richtlinie 4.3)
- [ ] Weitere Zusatzdecks, wenn das erste trägt (Konzept: ≥ 20 % der Premium-Käufer)
- [ ] Mondreise über 29 Tage, visueller PDF-Export, Jubiläen und Reisetag 50
- [ ] Repo auf privat stellen prüfen (alle Premium-Texte sind öffentlich; die Pages-Vorschau bräuchte dann einen anderen Ort)
- [ ] Echtes Gerät: TalkBack mit Wischgesten (E, seit V05 offen)
- [ ] Menschliche Durchsicht der Texte der ersten Sitzung und der Kaufseite durch je eine Muttersprachlerin oder einen Muttersprachler (DE, EN)

## Feste Regeln ab jetzt (aus dem Audit)

- Jeder Release geht **gestaffelt** live und das **signierte Bundle** wird vorher einmal im Emulator durchgeklickt. Ausnahmen: 0.9.3 (D-126) und 1.0.0 (D-133) gingen auf Wunsch des Eigentümers mit 100 % hinaus.
- Kein Merge mit rotem E2E.
- „NOT RUN“ bei Android und Kontrast ist für reine Text- und Doku-Änderungen in Ordnung, nicht für Releases.

## Einordnung als Tarot-App bei Google

Google Play hat keine Kategorie „Tarot“. „Lifestyle“ ist richtig; dort stehen die meisten Tarot-Apps. Unter „Ähnliche Apps“ stehen heute Tagebuch- und Persönlichkeits-Apps, weil der Eintrag bis zum 01.12. „Heartvia“ in der Kategorie „Dating“ war und erst rund 30 Menschen die neue App installiert haben. Google ordnet nach drei Signalen ein:

1. **Text des Eintrags.** Name, Kurzbeschreibung und Beschreibung nennen seit dem 03.12. Tarot, Tageskarte, Legung, Numerologie, Engelszahlen, Mond. Das ist erledigt; seit 1.0.0 nennt die Beschreibung „78 Tarotkarten“ (eingereicht am 06.12.2026), die Kurzbeschreibung behält das Suchwort (D-133). Nicht mit Suchwörtern überladen, das verstößt gegen die Richtlinien.
2. **Tags** (Play Console › Präsenz im Play Store › Store-Einstellungen, bis zu fünf). Welche Tags es gibt, habe ich nicht nachgesehen; passend wären solche zu Tarot, Astrologie, Horoskop, Spiritualität oder Tagebuch. Noch offen (Stufe A).
3. **Verhalten der Nutzer.** Wer nach „Tarot“ sucht, die App installiert und behält, und welche anderen Apps diese Menschen nutzen. Das ist das stärkste Signal und kommt nur mit Installationen aus Tarot-Suchen und über Wochen. Bewertungen, in denen „Tarot“ vorkommt, helfen mit.

Messen (wöchentlich, Stufe C): in der Play Console die Suchbegriffe unter „Nutzergewinnung“, im Store die Liste „Ähnliche Apps“ und der Platz bei „Tarot Tageskarte“ und „daily tarot“. Realistisch ändert sich die Liste „Ähnliche Apps“ nach einigen Wochen mit den ersten hundert Installationen aus der Suche.
