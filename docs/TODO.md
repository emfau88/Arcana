# TODO · Aufgabenliste nach Dringlichkeit

**Stand:** 04.12.2026 · **Live:** 0.9.2 bei Google Play · **Auf `main`, noch nicht ausgeliefert:** Premium-Vertiefung (#32).

Diese Liste ist die **eine geordnete Arbeitsliste** aus dem Audit vom 04.12.2026 (D-122, S-120). Sie sagt, was als Nächstes dran ist und warum. Einzelheiten stehen in den verlinkten Plänen; die Checklisten je Paket bleiben in `docs/product/MASTER_ROADMAP_V2.md` §0.1.

`[x]` heißt: erledigt, geprüft und gepusht. **Wer:** E = Eigentümer, A = Agent. Gebaut wird nur, was der Eigentümer freigibt; diese Liste ist eine Reihenfolge, keine Freigabe.

## Ziel

Downloads, Nutzer, Verkäufe. Der Weg dorthin: zuerst sicher verkaufen können und Bewertungen sammeln, dann Premium täglich spürbar machen und ein zweites Produkt anbieten, dann kostenlose Reichweite, erst mit eigenen Zahlen über bezahlte Werbung entscheiden.

## Stufe A · Sofort (diese Woche, klein)

Ohne diese Punkte lohnt keine Reichweite.

- [x] **Echter Kauf getestet** (E, 04.12.2026: „ein Testkauf hat geklappt“)
- [ ] **Rest des Kauftests** (E): Wiederherstellen nach Neuinstallation, Erstattung, Start ohne Netz nach dem Kauf. Je ein Satz zum Ergebnis genügt
- [ ] **Händlerstatus in der Play Console** prüfen und erklären (E, Frist 1. Februar 2027). Im Store-Eintrag stehen Name und Anschrift schon; in der Console nachsehen, ob die Erklärung damit erledigt ist
- [ ] **0.9.3 ausliefern** (A baut, E gibt frei): alles dafür ist gemergt (#37, #38, D-125). Version 0.9.3 (versionCode 23) liegt auf `release/v093`, das signierte Bundle ist gebaut und im Emulator durchgeklickt (S-122). **Fehlt nur noch die Freigabe zum Hochladen.** Neu dabei: gestaffelter Roll-out (20 % → 100 %) und das signierte Bundle einmal im Emulator durchklicken, bevor es eingereicht wird
- [ ] **„Neuerungen“ auf Deutsch** im deutschen Store-Eintrag (A), mit 0.9.3; heute steht dort englischer Text; der Text ist geschrieben (`docs/store/STORE_LISTING.md`, Abschnitt „Neuerungen 0.9.3“) und kommt beim Hochladen in die Play Console
- [x] **Bewertungsbitte** gebaut (A, 04.12.2026, D-123, S-121): der Bewertungsdialog von Google Play direkt in der App
  - [ ] Den Dialog im internen Test bei Google Play ansehen (E): er erscheint nur, wenn die App aus Google Play installiert ist
  - Moment: nach etwas Gelungenem, frühestens ab Reisetag 5: nach einer gespeicherten Legung, einem geteilten Bild oder einem geschlossenen Meilenstein; nie in der ersten Sitzung, nie vor oder während einer Legung
  - Höchstens einmal je 60 Tage; Google begrenzt die Anzeige zusätzlich selbst
  - Keine Vorfrage wie „Gefällt dir die App?“ (Google verbietet das Vorsortieren)
  - Neue Abhängigkeit: die Review-Bibliothek von Google Play (kein Laufzeitdienst, keine Kosten); im Web und ohne Play Store unsichtbar
  - Dazu ein ruhiger Eintrag „Arcana bewerten“ unter Ich › Einstellungen › „Über diese Version“
- [ ] **Store-Tags** in der Play Console prüfen und setzen (E oder A mit Freigabe), siehe „Einordnung als Tarot-App“ unten
- [ ] **Ergebnis der Store-Prüfungen** vom 03. und 04.12. nachsehen (deutsche und englische Bilder, deutsche Grafik, Texte)
- [ ] **KI-Kennzeichnung** entscheiden (E): Der englische Eintrag zeigt „AI“, festgehalten war „nicht kennzeichnen“ (D-90). Empfehlung: gekennzeichnet lassen, es ist wahr und vermeidet Ärger mit Google
- [ ] **Aufräumen** (A): Doku-Pull-Requests #27 und #33 schließen oder mergen; `PROJECT_STATUS.md` oben bereinigen (Kopf nennt 0.9.1, „Orte“ nennt 0.7.2)

## Stufe B · Vor der Reichweite (Ziel: 1.0.0 live vor dem Neumond am 07.01.2027)

Reihenfolge nach Wirkung auf Käufe.

- [x] **Premium täglich spürbar** gebaut (A, 04.12.2026, D-123, S-121; `docs/product/PREMIUM_PLAN.md` §5): „Dein Schatten in dieser Karte“, zwei Sätze je Karte und Archetyp (176 je Sprache), Panel auf „Heute“ nach Reflexion und Mini-Ritual; ohne Premium eine Leseprobe an Reisetag 9 und danach alle sieben Reisetage
  - Entschieden: nicht „Dein Schritt heute“, weil Linse und Mini-Ritual schon zu etwas einladen; der Schatten benennt die Stolperstelle und eine Gegenbewegung
  - [ ] Durchsicht der Texte und des Panels durch den Eigentümer (`docs/evidence/v093-schatten/`)
  - [ ] Startzeit von „Heute“ auf dem Emulator gegen die festen Obergrenzen messen (vor dem Einreichen; die Bundle-Grenzen sind eingehalten)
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
- [ ] **Version 1.0.0** (A baut, E gibt frei): „0.9“ wirkt wie eine Beta. Mit gestaffeltem Roll-out
- [ ] **Icon als Store-Experiment** (E entscheidet): das jetzige gegen eine Variante im gemalten Stil der Karten, in der Play Console gemessen statt geschätzt
- [ ] **Kurzes Store-Video** (optional, 15–30 s): Karte aufdecken, Orakel, Mond

## Stufe C · Reichweite (ab 1.0.0, kostenlos)

- [ ] **Messpunkt festlegen** (E mit A): wöchentlich aus der Play Console notieren: Besucher des Eintrags, Installationen, Quote Eintrag → Installation, Käufe, Bewertungen. Ziel zum Start: Quote ≥ 25 %, Käufer ≥ 2 % der Installationen
- [ ] **Kurzvideos und Bilder** auf TikTok, Instagram und Pinterest (E): Tageskarte, Mondphase, Archetyp. Die Teilen-Bilder der App sind das Material; A kann Vorlagen und Texte zuliefern
- [ ] **Anlässe nutzen**: Neumond 07.01.2027 (Mond-Funktion), danach jeder Neu- und Vollmond
- [ ] **Nach 300–500 Installationen** über bezahlte Werbung und den Preis (Test mit 6,99–7,99 €) entscheiden. Vorher nicht: Bei 4,99 € einmalig trägt eine bezahlte Installation sich rechnerisch nicht

## Stufe D · Kleine Arkana (läuft parallel, beginnt mit den Bildern)

Plan: `docs/product/MINOR_ARCANA_PLAN.md`. Prompts: `docs/assets/minor-arcana-prompts.md`.

- [ ] **Stilprobe** mit vier Karten erzeugen (E, ChatGPT)
- [ ] Stilprobe prüfen und freigeben, Hofkarten ohne Figuren bestätigen (E mit A)
- [ ] Die übrigen 52 Bilder in vier Lieferungen (E): Kelche, Stäbe, Schwerter, Münzen
- [ ] **Stufe 1** · alle 78 Karten im Orakel und im Grimoire (1.1, 5–6 Sitzungen)
- [ ] Store-Eintrag: „78 Tarotkarten“, „Kleine Arkana“
- [ ] **Stufe 2** · Tageskarte wahlweise aus 78 (1.1.x)
- [ ] **Stufe 3** · Vertiefung und Linsen für die Kleinen (1.2)

## Stufe E · Danach, nach Zahlen

- [ ] **Apple App Store**: erst, wenn Android zeigt, dass gekauft wird. Braucht 99 USD im Jahr, einen Mac oder Cloud-Build, ein Kauf-Plugin für StoreKit und Tests auf dem iPhone; Risiko: Apple nennt Wahrsage-Apps als übersättigte Kategorie (Richtlinie 4.3)
- [ ] Weitere Zusatzdecks, wenn das erste trägt (Konzept: ≥ 20 % der Premium-Käufer)
- [ ] Mondreise über 29 Tage, visueller PDF-Export, Jubiläen und Reisetag 50
- [ ] Repo auf privat stellen prüfen (alle Premium-Texte sind öffentlich; die Pages-Vorschau bräuchte dann einen anderen Ort)
- [ ] Echtes Gerät: TalkBack mit Wischgesten (E, seit V05 offen)
- [ ] Menschliche Durchsicht der Texte der ersten Sitzung und der Kaufseite durch je eine Muttersprachlerin oder einen Muttersprachler (DE, EN)

## Feste Regeln ab jetzt (aus dem Audit)

- Jeder Release geht **gestaffelt** live und das **signierte Bundle** wird vorher einmal im Emulator durchgeklickt.
- Kein Merge mit rotem E2E.
- „NOT RUN“ bei Android und Kontrast ist für reine Text- und Doku-Änderungen in Ordnung, nicht für Releases.

## Einordnung als Tarot-App bei Google

Google Play hat keine Kategorie „Tarot“. „Lifestyle“ ist richtig; dort stehen die meisten Tarot-Apps. Unter „Ähnliche Apps“ stehen heute Tagebuch- und Persönlichkeits-Apps, weil der Eintrag bis zum 01.12. „Heartvia“ in der Kategorie „Dating“ war und erst rund 30 Menschen die neue App installiert haben. Google ordnet nach drei Signalen ein:

1. **Text des Eintrags.** Name, Kurzbeschreibung und Beschreibung nennen seit dem 03.12. Tarot, Tageskarte, Legung, Numerologie, Engelszahlen, Mond. Das ist erledigt; mit den Kleinen Arkana kommt „78 Tarotkarten“ dazu. Nicht mit Suchwörtern überladen, das verstößt gegen die Richtlinien.
2. **Tags** (Play Console › Präsenz im Play Store › Store-Einstellungen, bis zu fünf). Welche Tags es gibt, habe ich nicht nachgesehen; passend wären solche zu Tarot, Astrologie, Horoskop, Spiritualität oder Tagebuch. Noch offen (Stufe A).
3. **Verhalten der Nutzer.** Wer nach „Tarot“ sucht, die App installiert und behält, und welche anderen Apps diese Menschen nutzen. Das ist das stärkste Signal und kommt nur mit Installationen aus Tarot-Suchen und über Wochen. Bewertungen, in denen „Tarot“ vorkommt, helfen mit.

Messen (wöchentlich, Stufe C): in der Play Console die Suchbegriffe unter „Nutzergewinnung“, im Store die Liste „Ähnliche Apps“ und der Platz bei „Tarot Tageskarte“ und „daily tarot“. Realistisch ändert sich die Liste „Ähnliche Apps“ nach einigen Wochen mit den ersten hundert Installationen aus der Suche.
