# BACKLOG

Offene Einzelpunkte. Umfang und Reihenfolge kommen seit 26.11.2026 aus der Produktvision V2 (`docs/product/MASTER_ROADMAP_V2.md`), nicht mehr aus der P0/P1/P2-Liste von G2. Neue Funktionen nur nach Freigabe des Eigentümers.

> **Seit 26.11.2026 gilt die Produktvision V2.** Neue Funktionen, Pakete und ihre Reihenfolge stehen in `docs/product/MASTER_ROADMAP_V2.md` (Bulks mit „Fertig, wenn“). Diese Liste führt nur noch offene Einzelpunkte aus G2/G3 und dem Design-Feinschliff; sie werden in den passenden Bulk übernommen (G3-Härtung → V07.5, IndexedDB-Upgrade → V03.1, Grimoire-Hervorhebung → V05.3, Fragebogen → V04.1).

> **Seit 04.12.2026:** Was als Nächstes dran ist, steht nach Dringlichkeit in `docs/TODO.md` (D-122). Diese Datei bleibt die Sammlung der Einzelpunkte.

## G2 (erledigt)

- [x] S06: 19 Karten (Illustration + DE/EN-Texte), 4 Themen, 126 neue Karte×Thema-Botschaften. Validator-Stufe `p0` grün.
- [x] S07: Profil bearbeiten, neu bestimmen oder Archetyp selbst wählen. Alle 8 Typen im UI erreichbar.
- [x] S08: Datumsgrenze um Mitternacht bei offener App (E2E-Test). Die Rückkehr aus dem Hintergrund prüft den Tag ebenfalls neu (`onResume`).
- [x] S09: alle 6 Themen im Orakel, Verwerfen-Pfad, Detailansicht je Position.
- [x] S10: leere und Fehlerzustände, Sprach- und Bewegungseinstellungen, Prototyp-Hinweise entfernt.

## Härtung (G3)

- [x] Release-Modus-Testbuild mit zulässiger Testsignatur, SHA-256, Größe, Startup, Reveal und Scroll. Testbuild, Signatur, SHA-256 und Größe erledigt (V05.6, S-59, `docs/TESTPAKET.md`). Startup im Release-Build (V07.5, S-76; QG-V07 Median 857 ms auf dem Endstand). Enthüllung 58,8 fps mit einem Frame von 100 ms, Scrollen mit echten Wischgesten 59,7–60 fps ohne Frame über 50 ms; der erste Lauf direkt nach der Installation hatte einzelne Frames bis 283 ms (QG-V07, S-80, `scripts/android-scroll.mjs`).
- [ ] TalkBack von Hand mit echten Wischgesten und Doppeltipp, auf einem echten Gerät (prüft der Eigentümer selbst, D-76; der Agent nutzt kein physisches Handy). Der Grundcheck in QG-V05 (Namen, Lesereihenfolge, Fokus nach dem Wechsel, S-61) lief auf dem Emulator; Gesten lassen sich dort per adb nicht einspielen, und die Tastaturnavigation von TalkBack erreichte nur die Tab-Leiste. Auf dem Gerät prüfen, ob der Inhalt per Wischen in der richtigen Reihenfolge erreichbar ist.
- [x] Upgrade-Pfad der IndexedDB (Schema-Version 2) testen: Unit-Tests mit drei Fixtures (V03.1) und Android 0.2.0 → 0.3.0 mit echtem Datenbestand, 9/9 PASS (QG-V03, `scripts/android-migration.mjs`).
- [ ] Zeitzonenwechsel bei laufender App und Tageswechsel im Hintergrund (Android) gezielt testen. Zonenwechsel und Tageswechsel beim Zurückkehren sind als Unit-Test abgedeckt (F-08, `tests/unit/timezones.test.tsx`); offen ist der Tageswechsel im Hintergrund auf Android, zusammen mit der Erinnerung (V07.2).
- [ ] Optionaler PWA-Cache (Service Worker) prüfen: Offline auch im Browser.
- [x] Dauerhafter Speicher im Browser (Audit F-20): Ab der ersten gespeicherten Tageskarte bittet die Web-Version einmal um `navigator.storage.persist()`, die Android-App nicht (0.7.1, S-82).
- [x] GitHub Actions auf feste Commit-Hashes der bisherigen Versionen (Audit F-21, 0.7.1, S-82).
- [x] Lizenzliste der Abhängigkeiten: `docs/THIRD_PARTY_LICENSES.md`, erzeugt mit `scripts/licenses.mjs` (V07.5, S-76).
- [x] Q01–Q16-Matrix als versionierte Datei mit Zuordnung zu Tests und Skripten: `docs/QA_MATRIX.md` (F-23, S-76).
- [x] Q01–Q16-Matrix vollständig PASS oder begründet NOT RUN: Bericht zu QG-V07 in `docs/GATE_REPORTS.md` (Q11 TalkBack mit Gesten NOT RUN, echtes Gerät; Q14 Billing N/A).
- [x] B-16 (S-71): bei 320 px und 130 % Schrift lagen Lesetexte über hellen, festen Teilen der Welt unter dem Mindestkontrast, älter als V06. Behoben in V07.5 (D-80, S-79) mit dem weichen Hof der Orakel-Beschriftungen und einem engeren Halo; Kontrast 320 × 640 bei 130 % in DE und EN 0 Verstöße, „Heute“ mit allen 22 Karten in beiden Sprachen. 320 × 640 bei 130 % ist jetzt Prüfgröße (`docs/QA_MATRIX.md` Q11).
- [x] B-18 (S-71): Platzhalter im Suchfeld von „Entdecken“ bei 200 % Systemschrift abgeschnitten. Behoben in V07.5 (D-80, S-79): Passt der Platzhalter nicht ins Feld, wird er ausgeblendet statt abgeschnitten (gemessen, auf dem Emulator bei 100, 130 und 200 % geprüft); Beschriftung und Beispielzeile bleiben.

## Audit 28.11.2026 (D-75, S-73, Bericht `docs/audits/AUDIT_FABLE_2026-11-28.md`)

- [x] V07.0 Vorlauf: F-02, F-05, F-03 (B-08), F-12, F-14, F-09 Prüfung je Pull Request (erledigt 29.11.2026, S-74).
- [x] V07.3 Sicherung: F-01 strenge Prüfer und Sicherheitskopie vor dem Ersetzen, F-07 Lücken im Ablauf, F-17 mit 1.000 Einträgen gemessen; das Tagebuch zeichnet seitdem in Schritten (erledigt 29.11.2026, S-75).
- [x] V07.1 Teilen: F-06 Vorlagen als Tabelle, Whitelist und Test je Vorlage, Ex-Libris-Bild nur mit Lebenszahl (D-76); J1, J3, J5 erledigt 29.11.2026 (D-80, S-77).
- [x] Vor V07.2: F-08 Zeitzonen-Tests (S-76); V07.2 Erinnerung nach F-04: nur Android, ungenaue Mitteilungen, Regel „schon gezogen“, Neuplanung nach einer Wiederherstellung (erledigt 29.11.2026, D-80, S-78).
- [x] V07.5 Härtung: F-13, F-15, F-16, F-18, F-19 und F-23 erledigt (29.11.2026, S-76); F-22 Datenschutz und Lizenzen in der App erledigt (D-80, S-79).
- [ ] Aus dem Audit noch offen: F-10 echtes Gerät (macht der Eigentümer ein anderes Mal, D-76), F-20 und F-21 bei Gelegenheit.
- [ ] F-17, Rest: Die Fakten-Ableitungen laufen weiter bei jedem Zeichnen über alle Daten. Mit 1.000 Einträgen je Speicher blieben alle Screens außer dem Tagebuch (behoben) unter 0,4 s, darum kein zentraler Zwischenspeicher. Neu messen, falls ein Screen mit großem Bestand träge wirkt (`scripts/android-large-data.mjs`).
- [x] Eigentümer (D-76): F-11 Auslegung bestätigt; Jubiläen und Tag 50 nach dem Release; E13 ja; Ex-Libris-Bild nur mit Lebenszahl; Prüfung je Pull Request ja; echtes Gerät prüft der Eigentümer ein anderes Mal.

## Später (Produktvision V2, nach Marktdaten)

- [ ] Virtuelle Talismane und spirituelle Sammelobjekte als **kostenlose** Entdeckungsinhalte (1.3+): gefunden über Reise, Kartenstufen, Meilensteine. Keine Zufallsziehung, keine Lootbox, keine virtuelle Währung, nie käuflich (R6).
- [ ] Premium-Decks als Serie nach dem ersten Deck in 1.2 (R7, `docs/product/MONETIZATION_CONCEPT.md` §2.4).
- [ ] Spirituelle Themenreisen (7–21 Tage) als Einzelkauf oder Abo-Inhalt (R7).
- [ ] Visueller PDF-Export des Grimoires (E6), unabhängig von der Sicherung.

## Design-Feinschliff (später, Eigentümer entscheidet den Zeitpunkt)

- [x] Kartenkunst ersetzt durch Deck v2 (D-26, D-27).
- [ ] Archetyp-Sigillen und App-Icon an das gemalte Deck angleichen (eigener kleiner Auftrag). Bildanfrage A35 App-Icon und A36 Sigillen (optional) steht seit 0.7.1 in `docs/visual/ASSET_REQUESTS.md`, Bulk B8; Einbau nach Lieferung.
- [ ] Zurückgestellt aus 0.7.1 (D-83): gespeicherte Tageskarte nach einem Sprachwechsel ganz in ihrer Sprache (Bulk 2); Hinweis aufs Weiterwischen der Reihen im Orakel und Themenbeschreibung hinter dem festen Knopf bei 360 px (Bulk 5); Positionstexte der klassischen Legung auf zwei Sätze (Bulk 7); langes Profil auf „Ich“ einklappen; B-19 und das Aufteilen von `Discover.tsx` und `Book.tsx`.
- [ ] Optional nachbessern: XII (Baum kein klares T, Lichtkranz schwach), XVII (sieben kleine Sterne fehlen), Rückseite wirkt flacher als die Vorderseiten.
- [x] Grimoire-Sammlung: Am Anfang sind fast alle Karten verdeckt. Entdeckte Karten hervorheben oder filtern. Erledigt mit V05.3: Im Kapitel Karten stehen nur die entdeckten, der Rest ist eine Zeile (Design-Plan Punkt 7, S-55).
- [ ] Lange Kartentitel (Längenklasse `l`, z. B. „Die Hohepriesterin“) sind in der kleinen Rasteransicht klein.
- [x] Lektorat aller Texte (Ton, Rhythmus). XIII und XV dabei ruhig halten. Erledigt in 0.7.2 durch Claude (D-85, S-83); XIII und XV blieben ruhig.
- [ ] **Abschwächung prüfen (Eigentümer, D-86):** Im Lektorat 0.7.2 wurden Aussagen darüber, wie andere Menschen dich sehen, abgeschwächt. Der Eigentümer fragt, ob das zu weit ging. Die Liste in `docs/LEKTORAT_ABSCHWAECHUNG.md` nennt 14 Stellen in DE und EN mit vorher und nachher. 8 sind als unsicher markiert und haben eine stärkere Variante als Vorschlag. Der Eigentümer nennt die Nummern, dann folgt ein kleines Textpaket. Bis dahin bleiben die Texte, wie sie sind.
- [x] Optional 5. oder 6. Frage im Fragebogen. Erledigt in V04.1: sieben Fragen, Ergänzungs-Archetyp, Angebot an Bestandsnutzer (D-53).

## Reise und Identität (nach V04)

- [ ] Nach dem Release als Update (D-76), dazu Goldschnitt und Widmung an Reisetag 50: Hundert-Tage- und Jubiläums-Rückblicke, Jahrbuch, Sternbild „Hundert“: eigener Bereich `jubilees`, noch nicht gebaut; danach in `BUILD_FEATURES` eintragen (S-22).
- [x] B-07: die vom Eigentümer gewählte Variante B eingebaut (Panel unter der Fußzeile, D-59).
- [ ] Optional: Willkommen als „Buch als Bühne“ neu anordnen, damit A06 unabgedunkelt wirkt (S-27).
- [ ] V07.5, echtes Gerät: Bildschirmwechsel auf bildreiche Screens (Enthüllung, „Heute“, Grimoire) mit `scripts/android-trace.mjs` messen; auf dem Emulator bleibt ein langer Frame von 100–230 ms (B-13, S-31).
- [ ] V07.5, echtes Gerät: Das Android-WebView holt `favicon.svg` bei jeder Navigation und liest es als SVG-Dokument (38–54 ms Hauptthread). Auf dem Emulator ohne messbare Wirkung auf die Frames; auf dem Gerät prüfen, ob sich das Entfernen in der App lohnt (S-31).

## Leistung (B-08, in V07.0 behoben, Endmessung in QG-V07)

- [x] Option 1 umgesetzt in V07.0 (S-74): Endstand „Heute“ sichtbar normiert 1.166 ms, Erststart 1.561 ms, beide unter der Grenze, der Erststart mit 1–2,5 % Abstand. Ursprüngliche Beschreibung, kleine Variante (unsichtbar, ≈ 1,5–2 h mit Messung): Orakel, Willkommen mit Fragebogen und die Detailteile des Grimoires als eigene Chunks laden und im Leerlauf vorladen; die Identität erst nach dem ersten Bild berechnen. Ziel: „Heute“ sichtbar ≤ 1.250 ms, Erststart ≤ 1.600 ms (`docs/visual/PERFORMANCE.md` „V05“).
- [x] Endmessung (QG-V07, S-80): Der Erststart lag nach V07.1 bis V07.5 bei 1.604–1.634 ms. Option 2 wurde zuerst als Probe gemessen (ohne alle englischen Texte nur 21 ms schneller) und nicht gebaut. Stattdessen lädt ein Vorlauf die Bilder des ersten Screens, sobald das Start-JS läuft (unsichtbar). Endstand: Erststart 1.505–1.518 ms, „Heute“ 1.115–1.208 ms, LCP 987–1.122 ms.
- [ ] Nur falls eine spätere Messung wieder über die Grenze geht: Option 2 (nur die aktive Sprache im Start-JS, ≈ 20 ms laut Probe) oder das Raumbild auf „Heute“ nach der Karte laden (sichtbar, nur nach Rückfrage).

## Bekannte Kleinigkeiten

- [ ] GitHub-Prüfung `check.yml`: `actions/checkout`, `actions/setup-node` und `actions/upload-artifact` auf die Versionen für Node 24 heben, sobald geprüft ist, welche das sind. GitHub meldet Node 20 als veraltet und erzwingt Node 24; der Lauf ist grün (29.11.2026).

- [ ] Capacitor-Bridge loggt im Debug-Build `[object Object]`-Zeilen in Logcat (Bridge-eigenes Logging, kein App-Fehler). In Release-Builds prüfen.
- [ ] Der erste Kaltstart direkt nach `pm clear` ist langsam (~7 s bis zum ersten Screen im Emulator, WebView-Initialisierung). Spätere Starts liegen im Median bei 2,4 s. Auf einem echten Gerät in G3 messen.
- [ ] Android-Build braucht lokal `ANDROID_HOME` (oder `android/local.properties`, nicht versioniert), siehe README.

## Später (nur nach separater Freigabe)

- Finaler Name, App-ID, Store-Entwürfe (G4)
- Premium/Billing (G5, siehe Billing-Notiz in `DECISIONS.md`)
- Weitere Decks, umgekehrte Karten (Benachrichtigungen seit D-76 in V07.2, E13)
