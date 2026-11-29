# Audit ARCANA · 28.11.2026

Geprüft: Arbeitsordner (Git-Worktree) auf Branch `feature/v07-release`, Commit `03bdea6`, Version 0.6.0.
Prüfer: Fable 5.2 als unabhängiger, nicht am Bau beteiligter Prüfer, im Auftrag des Eigentümers (D-75). Einordnung und Nachprüfung durch den bauenden Agenten: `docs/SELF_DECISIONS.md` S-73 (F-01, F-02, F-03 und F-05 im Code bestätigt).
Art: unabhängiges, rein lesendes Audit. Im Projekt wurde nichts geändert (`git status` danach leer; `npm run check` hat nur den ignorierten Ordner `dist/` neu gebaut).

---

## 1 · Kurzfassung in einfacher Sprache

1. Das Projekt ist in gutem Zustand: Der Code ist sauber getrennt, streng geprüft und gut getestet, alle automatischen Prüfungen laufen grün.
2. Die wichtigsten Versprechen hält der Code ein: keine Netzwerkzugriffe, keine Geheimnisse im öffentlichen Repo, Fortschritt wird berechnet statt gezählt, keine Streaks, keine Druckwörter, keine Attrappen für Bezahl-Inhalte.
3. Ich habe keinen kritischen Fehler gefunden, aber drei Punkte mit hoher Bedeutung.
4. Erstens: Die Wiederherstellung einer Sicherung (V07.3) ersetzt alle Daten auf einmal, die Prüfung der eingelesenen Datei ist dafür heute zu grob; das muss vor dem Bau der Oberfläche strenger werden.
5. Zweitens: Die Reise-Seite kündigt ab Reisetag 50 Dinge an, die es nicht gibt (Goldschnitt, Widmungsseite, Hundert-Tage-Rückblick, Jahrbuch); diese Inhalte gehören laut Plan zu 1.0, stehen aber in keinem Paket.
6. Drittens: Das Leistungsproblem B-08 ist beim Erststart größer als „knapp“ (rund 40 % langsamer als die Referenz, erlaubt sind 20 %) und sollte am Anfang von V07 behoben werden, nicht am Ende, weil V07 weiteren Code hinzufügt.
7. Dazu kommen Entscheidungen, die nur der Eigentümer treffen kann: die Erinnerung (E13 ist noch offen und braucht eine neue Abhängigkeit), was im Ex-Libris-Teilen-Bild stehen darf, und ob Prüfungen auf einem echten Handy erlaubt sind (die Regeln verbieten es, der Plan verlangt es).
8. Ein Datenschutz-Detail: Wer eine Engelszahl-Begegnung löscht, löscht die Notiz, aber das selbst getippte Ort-Stichwort bleibt gespeichert und käme in jede Sicherung.
9. Die Dokumentation ist ehrlich, aber an mehreren Stellen veraltet und die Statusdatei ist sehr lang geworden.
10. **Urteil: V07 kann starten, aber nicht sofort mit den neuen Funktionen.** Zuerst ein kurzer Vorlauf (etwa eine Sitzung): die Befunde F-01, F-02, F-03 und F-05 beheben bzw. einplanen und die Entscheidungen E13, Ex Libris und „echtes Gerät“ einholen.
11. Danach ist die Reihenfolge Sicherung → Teilen → Erinnerung → Härtung sinnvoll.

---

## 2 · Was gut ist

- **Architektur:** klare Schichten (`src/domain` reine Logik, `src/platform` Speicher, `src/features` Screens). ESLint verbietet Screens den direkten Zugriff auf Speicher und Rechte (`eslint.config.js:24-47`). Uhr und Zufall sind überall einspeisbar.
- **Typsicherheit:** `strict`, `noUncheckedIndexedAccess`; kein `any`, kein `@ts-ignore` in `src/`; Typumwandlungen nur in den Speicher-Prüfern.
- **Abgeleiteter Fortschritt:** Reisetag, Kartenstufen, Meilensteine, Rückblicke und „Neu“ sind reine Funktionen über gespeicherte Fakten (`src/domain/progress.ts`, `unlocks.ts`); es gibt keinen Zähler im Speicher. Löschen nimmt Worte, nie den Tag.
- **Speicher:** Migration nur additiv (`indexeddb.ts:50-68`), defekte Datensätze werden übersprungen und gemeldet, „eine Karte pro Tag“ ist atomar (`addDailyIfAbsent`), Deutungen werden beim Notieren nicht verändert.
- **Datum:** lokaler Kalendertag aus lokalen Komponenten, nie aus UTC (`clock.ts:14-16`); Tageswechsel per Timer und bei Rückkehr aus dem Hintergrund (`store.tsx:330-342`, `native.ts:22-36`).
- **Datenschutz:** kein `fetch`, kein Service Worker, keine externe URL in `src/`; strenge CSP ohne fremde Quellen (`vite.config.ts:10-20`); Android-Backup und Geräteübertragung aus (`AndroidManifest.xml:5-7`, `data_extraction_rules.xml`); Teilen-Modelle mit Typ-Sperre und Schlüssel-Whitelist (`share/model.ts:46-62`).
- **Öffentliches Repo:** in 691 versionierten Dateien keine Schlüssel, Passwörter, Tokens, E-Mail-Adressen oder Benutzerpfade gefunden; Keystore und `keystore.properties` sind nicht versioniert.
- **Produktregeln:** Edition-Legungen sind ohne Recht unsichtbar (`spreads.ts:101-105`), Zahlen- und Engelsseiten tragen den Hinweis „symbolische Deutung“ (`Discover.tsx:324,425,528,669,699,752`), Verbotslisten im Inhalts-Gate.
- **Ehrlichkeit der Berichte:** `GATE_REPORTS.md` nennt die Leistung offen „FAIL mit Ausnahme“, NOT RUN und BLOCKED sind ausgewiesen.

---

## 3 · Befunde

| ID | Bereich | Schwere | Befund | Beleg (Datei:Zeile) | Empfehlung | Sichtbar für Nutzer? | Sicherheit |
|---|---|---|---|---|---|---|---|
| F-01 | Sicherung (V07.3) | hoch | Die Prüfer für eingelesene Daten sind „minimal“ und für die Datenbank gedacht, nicht für eine fremde Datei. `isDailyRecord` prüft vom Inhalt nur `message` und `cardTitle`; `isReading` prüft nur die Anzahl der Positionen, nicht deren Inhalt; Journal- und Ereignis-Verweise (`refs`) nur als „ist ein Objekt“. Ob Karten-, Legungs- oder Archetyp-IDs existieren, wird nicht geprüft. `replaceAll` leert danach alle Speicher und schreibt diese Daten, ohne vorherige Sicherheitskopie. Eine beschädigte oder von Hand bearbeitete Datei kann so den ganzen Bestand durch Einträge ersetzen, die Screens leer lassen oder abstürzen lassen. | `src/platform/storage/validate.ts:78-116, 148-161`; `indexeddb.ts:372-389`; `backup.ts:102-184` | Vor dem UI: eigene strenge Prüfer für die Wiederherstellung (alle Pflichtfelder des Inhalts, Positionen einzeln, IDs gegen das Deck, Feldtypen in `refs`, Größenlimit der Datei). Vor dem Ersetzen automatisch eine Sicherheitskopie des alten Bestands anbieten. Tests mit absichtlich kaputten Dateien. | ja (im Fehlerfall Datenverlust) | Prüfer und Ablauf geprüft; Absturzfolge Verdacht |
| F-02 | Produktregel / Plan | hoch | Die Liste „Meilensteine“ auf der Reise-Seite zeigt den Text jedes erreichten Meilensteins ohne Prüfung, ob der Inhalt gebaut ist. Ab Reisetag 50 steht dort „Dein Grimoire erhält einen Goldschnitt und eine Widmungsseite“, ab 100 „Dein Rückblick zeigt den Weg seit dem ersten Tag … besonderes Sternbild“, ab 365 das „Jahresbuch“. Nichts davon existiert (`grimoire-book`, `jubilees`, `design-unlocks` fehlen in `BUILD_FEATURES`). Der Meilenstein-Moment auf „Heute“ ist dagegen korrekt abgesichert. Verstoß gegen D-54 („nichts ankündigen, was es nicht gibt“). | `src/features/journey/JourneyScreens.tsx:309-313`; `src/domain/hints.ts:60`; `src/domain/progress.ts:197-206`; `src/content/modules/journey.de.ts:108,110,111,114,115`; Gegenbeispiel `MilestoneMoment.tsx:43-46` | Kurzfristig: in der Liste denselben Schutz wie im Meilenstein-Moment (Text nur, wenn alle Belohnungen gebaut sind). Zusätzlich entscheiden, ob Goldschnitt/Widmung (Tag 50) und Jubiläen in V07 gebaut oder ausdrücklich auf nach 1.0 verschoben werden (siehe Abschnitt 4). | ja (ab Reisetag 50) | geprüft (Code gelesen, nicht im Browser nachgestellt) |
| F-03 | Leistung (B-08) | hoch | Zwei absolute Gate-Grenzen reißen weiter. Der Erststart liegt im selben Lauf roh bei 1.193–1.247 ms gegen 830–850 ms der Referenz, also rund +42 % (erlaubt +20 %); „Heute“ rund +25–28 % (erlaubt +25 %). Die Statusdatei nennt das „knapp“. Start-JS 147,6 von 160 kB; V07 bringt weiteren Code. Der dokumentierte Plan (Option 1: Orakel, Willkommen/Fragebogen, Grimoire-Details später laden; Option 2: nur aktive Sprache) ist fachlich richtig und passt zur Ursache: genau diese Screens sind fest im Start-Bundle, ebenso beide Sprachen. Schwächen des Plans: (a) er steht am Ende von V07 statt am Anfang; (b) Option 1 hilft „Heute“, aber kaum dem Erststart, denn der braucht Willkommen und wartet zusätzlich auf das Textmodul `identity`; (c) die Messung lief jedes Mal auf belastetem Rechner und wird hochgerechnet, der Erststart schwankt dadurch stark. | `docs/visual/PERFORMANCE.md:155-156, 187-188`; `src/app/App.tsx:5-7`; `src/i18n/index.ts:2-5`; `src/app/store.tsx:291-301`; `docs/PROJECT_STATUS.md:36` | B-08 als ersten Schritt von V07 erledigen und einmal auf ruhigem Rechner messen. Für den Erststart zusätzlich prüfen: Willkommen sofort zeigen, `identity` erst zum Fragebogen laden. Option 2 nur, wenn die Messung es verlangt. Hinweis für die Einordnung: In der Android-App liegen die Dateien lokal (Kaltstart 1,72 s bei Grenze 3,0 s); spürbar ist B-08 vor allem in der Web-Vorschau. | kaum (Web-Vorschau), Android nein | Zahlen aus der Doku, Bundle-Aufbau geprüft; Wirkung der Maßnahmen Verdacht |
| F-04 | Erinnerung (V07.2) | mittel | E13 (offizielles Capacitor-Plugin für lokale Benachrichtigungen) ist nur „Empfehlung: ja“, nicht entschieden; `BACKLOG.md` führt Benachrichtigungen noch unter „nur nach separater Freigabe“. Im Code gibt es dafür nichts: kein Plugin, kein Feld in den Einstellungen, keine Berechtigung im Manifest. Ungeklärt ist außerdem: Verhalten im Browser (dort gibt es ohne Dienst keine verlässliche Erinnerung), ob die Erinnerung ausfällt, wenn die Tageskarte schon gezogen ist, und dass eine wiederhergestellte Sicherung die Erinnerung auf einem neuen Gerät neu anmelden muss. | `docs/product/MASTER_ROADMAP_V2.md:466`; `docs/BACKLOG.md:67`; `src/domain/types.ts:72-78`; `android/app/src/main/AndroidManifest.xml:42` | Vor V07.2: E13 ausdrücklich entscheiden lassen; festlegen „nur Android, im Web ausgeblendet“; ungenaue statt exakter Alarme verwenden (Play-Richtlinie); Regel für „schon gezogen“ festlegen. | ja | geprüft (Fehlen im Code), Plattformdetails Verdacht |
| F-05 | Datenschutz | mittel | „Eigene Worte löschen“ leert nur den Text. Bei Engelszahl-Begegnungen bleibt das frei getippte Ort-Stichwort (bis 40 Zeichen) in `refs.place` gespeichert, unsichtbar, und würde mit V07.3 in jede Sicherungsdatei wandern. | `src/domain/journal.ts:161-164`; `src/domain/angel.ts:141-158`; `src/features/discover/Discover.tsx:648` | Beim Löschen auch `refs.place` entfernen (Zahl und Datum als Fakt genügen). Bestehende gelöschte Einträge beim Erstellen einer Sicherung bereinigen. Vor V07.3 erledigen. | nein (aber in der Sicherungsdatei lesbar) | geprüft |
| F-06 | Teilen (V07.1) | mittel | (a) Der Typ-Schutz der Teilen-Modelle arbeitet über Feldnamen (`note`, `birthDate` …). Ein neues Modell mit einem Feld `text`, in das eine Notiz gelangt, würde er nicht bemerken; die Tageskarte (J1) wird aus einem Datensatz gebaut, der die Notiz enthält. (b) Für das Ex Libris widersprechen sich die Vorgaben: Die Seite zeigt Kernzahlen, das Teilen-Bild J5 nennt keine Zahlen. Geburtstagszahl und persönliches Jahr zusammen mit der Lebenszahl grenzen das Geburtsdatum ein. (c) `SharePreview` ist fest auf zwei Vorlagen verdrahtet (`isNumber` an etwa zehn Stellen); drei bis vier weitere Vorlagen machen das unübersichtlich. | `src/share/model.ts:43-62`; `src/features/share/SharePreview.tsx:45-64, 96-102`; `src/app/router.ts:45`; `docs/product/PRODUCT_SYSTEMS.md:151, 266` | Vor V07.1: Vorlagen als kleine Tabelle (Modell bauen, zeichnen, Dateiname, Texte) umbauen; je Vorlage eine Schlüssel-Whitelist plus Test „kein Text aus Notiz/Tagebuch“; Eigentümer entscheidet, ob im Ex-Libris-Bild nur die Lebenszahl oder gar keine Zahl steht. | ja (b), sonst nein | (a), (c) geprüft; (b) Entscheidungsfrage |
| F-07 | Sicherung (V07.3) | mittel | Lücken im heutigen Format bzw. Ablauf: (1) defekte Datensätze fehlen stillschweigend in der Sicherung und gehen beim Wiederherstellen endgültig verloren; (2) fehlt `settings` in der Datei, gilt das Onboarding als nicht erledigt und die Person landet trotz Profil wieder im Willkommen; (3) der Store hat keine Aktion „neu laden nach Wiederherstellung“; (4) eine Sicherung ohne Geburtsdatum löscht beim Wiederherstellen ein vorhandenes Geburtsdatum; (5) für den Hinweis „30 Reisetage ohne Sicherung“ gibt es noch keinen gespeicherten Fakt „zuletzt gesichert am“; (6) das Abnahmekriterium „Sicherungen aus 0.2.0 und 0.4 werden migriert“ ist unklar, denn diese Versionen konnten keine Sicherung schreiben. | `src/platform/storage/backup.ts:39-65, 148-163`; `indexeddb.ts:44, 372-378`; `src/app/App.tsx:162-168`; `src/app/store.tsx:79-96`; `docs/product/MASTER_ROADMAP_V2.md:339` | In V07.3 ausdrücklich lösen: Vorschau nennt übersprungene Einträge und was ersetzt wird (auch das Geburtsdatum); ohne `settings` gilt `onboardingDone` als erledigt, wenn ein Profil da ist; nach dem Ersetzen `retryOpen` oder Neuladen; Fakt „gesichert am“ additiv ablegen; Kriterium umformulieren. | ja | geprüft |
| F-08 | Tests / Datum | mittel | Datumslogik ist nur in einer Zeitzone geprüft (ein E2E mit Europe/Berlin). Der Unit-Test „lokal statt UTC“ hängt von der Zeitzone des Rechners ab. Es fehlen: Zone westlich von UTC, Tag der Zeitumstellung, Zeitzonenwechsel bei laufender App, alte Legungen ohne `dateKey` (Tag wird aus der aktuellen Zeitzone des Geräts berechnet). Die Risikotabelle im Plan nennt „Tests in drei Zeitzonen“ als Gegenmaßnahme; sie existieren noch nicht. | `tests/e2e/flow.spec.ts:254`; `tests/unit/clock-random.test.ts:6`; `src/domain/progress.ts:23-27`; `docs/product/MASTER_ROADMAP_V2.md:449` | Vor der Erinnerung (die mit Uhrzeiten arbeitet) nachholen: Unit-Tests mit gesetzter `TZ` in drei Zonen, ein Fall zur Zeitumstellung, ein Fall für alte Legungen. | nein | geprüft |
| F-09 | Prozess | mittel | Es gibt keine automatische Prüfung je Pull Request. Die beiden Workflows bauen nur die Vorschau; `npm run check` und E2E laufen nur von Hand durch den Agenten. Der Schutz von `main` hängt damit an der Disziplin einer Sitzung. | `.github/workflows/pages.yml`; `.github/workflows/design-preview-trigger.yml:23` | Kleinen Workflow „check“ für Pull Requests nach `main` ergänzen (kostenlos für öffentliche Repos; trotzdem Freigabe einholen). Im Design-Plan steht das schon als Punkt 9, „noch nicht beauftragt“. | nein | geprüft |
| F-10 | Regelkonflikt | mittel | `AGENTS.md` Regel 4 sagt „Kein physisches Handy verwenden“. Der Plan für V07.5 verlangt mehrere Prüfungen auf einem echten Gerät (TalkBack mit Gesten, Kaltstart, B-11, B-13, Favicon). So ist V07.5 nicht vollständig erfüllbar. | `AGENTS.md:8`; `docs/PROJECT_STATUS.md:82, 86, 112`; `docs/BACKLOG.md:21, 49-50` | Eigentümer entscheidet: entweder prüft er diese Punkte selbst nach Anleitung, oder sie bleiben begründet NOT RUN. Im Plan festhalten. | nein | geprüft |
| F-11 | Produktregel | mittel | Spannung zur Regel „keine gesperrten Wissensinhalte“: Eine Kartenseite gibt es erst nach der ersten Begegnung (Stufe 0 zeigt nichts), und Licht, Schatten, Symbolik, alle Themen und Rollen einer Karte erscheinen erst mit Stufe 2–3. Das Studium öffnet die Stufen zwar freiwillig, aber die erste Begegnung hängt am Zufall der Ziehung. Das entspricht dem freigegebenen Progressionsdesign, widerspricht aber dem Wortlaut der Leitplanke. | `src/domain/study.ts:27-43`; `src/features/cards/CardLayers.tsx:41`; `AGENTS.md` (Abschnitt „Feste Regeln aus V2“) | Eigentümer bestätigt die Auslegung („Vertiefung ist keine Sperre“) schriftlich in `DECISIONS.md`, oder unentdeckte Karten bekommen eine Leseseite mit der Kernbedeutung. | ja | Code geprüft; Regelverstoß Verdacht (Auslegung) |
| F-12 | Dokumentation | mittel | `PROJECT_STATUS.md` ist 71 KB groß und mischt Stand und Verlauf; jeder neue Agentenlauf soll sie zuerst lesen. Sie enthält veraltete Sätze (siehe Abschnitt 5). Das erhöht das Risiko, dass ein Agent nach altem Stand arbeitet. | `docs/PROJECT_STATUS.md:3, 93, 195-225` | Vor V07: Verlauf in eine Archivdatei auslagern, Status auf „Stand, offene Punkte, offene Fehler, nächstes Paket“ kürzen. | nein | geprüft |
| F-13 | Korrektheit | niedrig | Beim Ziehen der Tageskarte wartet der Code auf das Modul `cards-deep`, aber nicht auf `identity` (Linse je Archetyp und Karte). Wer sehr schnell nach dem Start tippt, bevor das Modul da ist, bekommt die allgemeine Linse, und die wird unveränderlich gespeichert. Außerdem wird der Tagesschlüssel vor dem Laden bestimmt, das Datum des Datensatzes danach; genau um Mitternacht können beide auseinanderfallen. | `src/app/store.tsx:451-490`; `src/domain/oracle.ts:119-123` | In `revealToday` auch auf `identity` warten (mit Rückfall wie bisher) und Datum einmal bestimmen und weiterreichen. | kaum | geprüft (Code), Eintreten in der Praxis Verdacht |
| F-14 | Inhalts-Gate | niedrig | Die Verbotslisten prüfen Karten- und Modultexte, nicht die Oberflächentexte in `src/i18n/`. Genau dort landen die neuen Texte für Erinnerung und Sicherungshinweis, für die „ohne Druckwörter“ Abnahmekriterium ist. | `scripts/validate-content.ts:5-8`; `src/i18n/de.ts`, `screens.de.ts`, `discover.de.ts` | Gate um die Oberflächentexte erweitern, bevor die V07-Texte geschrieben werden. | nein | geprüft |
| F-15 | Barrierefreiheit | niedrig | Auswahlgruppen sind als `radiogroup` aus Schaltflächen gebaut, ohne Pfeiltasten-Steuerung; Fehlermeldungen im Toast werden nur „höflich“ angesagt. Der TalkBack-Durchgang mit echten Gesten ist weiterhin NOT RUN (bekannt). Positiv: Schriftgrößen in relativen Einheiten, natives `<dialog>`, Fokus auf die Überschrift bei Screenwechsel, reduzierte Bewegung als System- und App-Einstellung. | `src/features/profile/Profile.tsx:176, 213, 289-311`; `src/ui/feedback.tsx:27` | In V07.5: Fehler-Toast als `role="alert"`, Pfeiltasten oder einfache Schaltflächen-Semantik; TalkBack siehe F-10. | ja (Screenreader) | geprüft; Wirkung mit TalkBack nicht geprüft |
| F-16 | Android / Store | niedrig | Das Manifest fordert `INTERNET`, obwohl die App nichts sendet (Capacitor-Standard); im Store-Eintrag kann das zur Aussage „komplett offline“ unpassend wirken. Der FileProvider gibt den ganzen externen Speicher als möglichen Pfad frei, gebraucht wird nur der Cache. Geteilte Bilder bleiben im App-Cache liegen. | `android/app/src/main/AndroidManifest.xml:42`; `android/app/src/main/res/xml/file_paths.xml:3`; `src/share/share.ts:27` | In V07.5 auf dem Emulator prüfen, ob die App ohne `INTERNET` läuft; FileProvider auf `cache-path` begrenzen; Cache-Dateien nach dem Teilen löschen. | nein | Dateien geprüft; Verzicht auf `INTERNET` Verdacht |
| F-17 | Code / Leistung | niedrig | Der gesamte App-Zustand liegt in einem einzigen Kontext; jede Änderung zeichnet alle Abnehmer neu. Ableitungen (`cardEncounters`, `journalItems`, `deriveCollection`) laufen an rund 20 Stellen bei jedem Zeichnen über alle Daten, fast ohne Zwischenspeicher. Heute unkritisch, nach Jahren Nutzung oder mit einer großen wiederhergestellten Sicherung möglich spürbar. | `src/app/store.tsx:665`; `src/features/cards/CardLayers.tsx:38-49`; `src/features/today/Today.tsx:124-126` | Mit dem 1.000-Einträge-Test aus V07.3 gleich mitmessen; bei Bedarf die Fakten-Ableitungen einmal zentral zwischenspeichern. | nein | geprüft (Aufbau), Wirkung Verdacht |
| F-18 | Fehlerbehandlung | niedrig | Die Fehlergrenze um jeden Screen meldet jeden Programmfehler als „Inhalte konnten nicht geladen werden“ mit „Neu laden“. Ein echter Fehler (etwa durch einen kaputten Datensatz) führt so in eine Schleife, ohne dass er erkennbar oder protokolliert wird. | `src/app/App.tsx:70-92` | Ladefehler und sonstige Fehler unterscheiden; bei sonstigen einen Weg zurück zu „Heute“ anbieten und `console.error` schreiben. | ja (im Fehlerfall) | geprüft |
| F-19 | Korrektheit | niedrig | Eine verstellte Geräteuhr erzeugt Datensätze an künftigen Tagen; sie zählen als Reisetage. Offline nicht zu verhindern und ohne Folgen für andere, aber nirgends als bewusst hingenommen notiert. | `src/domain/progress.ts:34-48` | Als bekannte, akzeptierte Grenze in `DECISIONS.md` festhalten. | nein | geprüft |
| F-20 | Web-Vorschau | niedrig | Im Browser gibt es weder Service Worker noch die Bitte um dauerhaften Speicher; der Browser darf die Daten bei Platzmangel löschen. Betrifft nur die Web-Vorschau, nicht die Android-App. | kein Treffer für `navigator.storage` in `src/`; `docs/BACKLOG.md:23` | Für 1.0 nicht nötig; im Vorschau-Hinweis ehrlich benennen oder `navigator.storage.persist()` anfragen. | nein | geprüft |
| F-21 | Lieferkette | niedrig | GitHub-Actions sind über Versions-Tags eingebunden (`@v4`), nicht über feste Commit-Hashes. Üblich, aber für ein öffentliches Repo mit Pages-Deploy die schwächere Variante. | `.github/workflows/pages.yml:38-42, 78, 92` | Bei Gelegenheit auf Hashes umstellen. | nein | geprüft |
| F-22 | Datenschutz-Text | niedrig | Der Datenschutz-Text in den Einstellungen und im README zählt „Profil, Karten und Notizen“ auf, nicht das Geburtsdatum. In der App fehlt eine Ansicht für Lizenzen (Schriften unter OFL) und später die Datenschutzerklärung. | `src/i18n/de.ts:164`; `README.md` (Abschnitt „Datenschutz“); `src/features/profile/Profile.tsx:339-350` | Text ergänzen (sichtbar, mit Rückfrage); Lizenz- und Datenschutzansicht in V07.5 einplanen, nicht erst im Schritt „Veröffentlichung“. | ja | geprüft |
| F-23 | Dokumentation / Tests | niedrig | Die „Q01–Q16-Matrix“ ist Abnahmekriterium von V07.5, ihre Definition liegt aber nur im lokalen, nicht versionierten `docs/briefing/`. `TEST_EVIDENCE.md` steht auf Version 0.2.0. | `docs/product/MASTER_ROADMAP_V2.md:341`; `docs/TEST_EVIDENCE.md:1-3`; `.gitignore` (Zeile `docs/briefing/`) | Matrix (ohne vertrauliche Teile) in eine versionierte Datei übernehmen; `TEST_EVIDENCE.md` als „Stand G2“ kennzeichnen oder aktualisieren. | nein | geprüft |

**Anzahl:** kritisch 0 · hoch 3 · mittel 9 · niedrig 11.

---

## 4 · Lücken im Plan

Funktionen, die die Produktdokumente Release 1.0 zuordnen, für die aber kein Paket und kein Schritt existiert:

1. **Jubiläen und späte Meilensteine** (`PRODUCT_SYSTEMS.md` B4 „definiert bis Tag 365“, `MASTER_ROADMAP_V2.md` §2 „Meilensteine bis 365“): Hundert-Tage-Rückblick, Jubiläums-Rückblicke, Jahrbuch, Sternbild „Hundert“, Pool der Gestaltungs-Freischaltungen. Nur in `BACKLOG.md:45`, in keinem V07-Bulk. Praktisch erreicht das niemand vor Tag 100 nach der Installation; es braucht aber eine ausdrückliche Entscheidung „in V07 bauen“ oder „als 1.0.x nachliefern“ (und bis dahin F-02).
2. **Tag 50: Goldschnitt und Widmungsseite** (`PROGRESSION_DESIGN.md:77`): Text ist geschrieben, Funktion nicht gebaut, kein Schritt. Die Widmungsseite wäre ein neuer privater Text und müsste ins Datenmodell und in die Sicherung.
3. **Menschliches Lektorat (E18)**: „gebraucht vor V07“, steht aber nur beim Store-Eintrag im Schritt „Veröffentlichung“. Für die App-Texte selbst gibt es keinen Schritt.
4. **Prüfungen auf echtem Gerät**: im Plan verlangt, durch `AGENTS.md` ausgeschlossen (F-10); kein Schritt, der sagt, wer sie macht.
5. **Lizenz- und Datenschutzansicht in der App**: Die „Lizenzliste“ steht in V07.5, eine Ansicht in der App und der Datenschutztext dazu stehen nirgends (F-22).
6. **Automatische Prüfung je Pull Request und Mindestschrift 12 px** (Design-Plan Punkte 8 und 9): „noch nicht beauftragt“, kein Paket.
7. **G13 Einladung zum Geburtsdatum nach der Archetyp-Enthüllung**: In `Onboarding.tsx` habe ich keinen Verweis auf die Geburtsdatum-Seite gefunden; die Einladung über „Ich“ und die Weltvorstellung an Reisetag 2 gibt es. (Verdacht, nicht im Browser nachgeprüft.)
8. **Erinnerung im Web**: K „optional, lokal“ ist für die gemeinsame Codebasis nicht ausformuliert (F-04).

Bewusst nicht als Lücke gewertet: Edition-Legungen und Play Billing (seit D-74 im Schritt „Veröffentlichung“), Mond (1.1).

---

## 5 · Doku-Widersprüche

1. `docs/PROJECT_STATUS.md:3` – derselbe Absatz sagt „V05 gemergt“ und „**V05 läuft** auf `feature/v05-karten`“.
2. `docs/PROJECT_STATUS.md:195-225` – Abschnitt „Nächstes Arbeitspaket“ enthält fast nur die Baugeschichte von V05; „V06 ist geplant“ steht dort neben „V06 ist gemergt“.
3. `docs/PROJECT_STATUS.md:93` – „bevor V05 die Screens baut“ als offener Punkt, obwohl V05 fertig ist.
4. `docs/PROJECT_STATUS.md:36` gegen `docs/visual/PERFORMANCE.md:188` – „Erststart knapp über der Grenze“; in QG-V06 liegt er 18–22 % über der Grenze.
5. `docs/product/MASTER_ROADMAP_V2.md:479-480` – „Nächste Schritte“ beginnt mit „V05 fertig bauen“ und „Es folgen Android-Kaltstart, TalkBack-Grundcheck …“.
6. `docs/product/MASTER_ROADMAP_V2.md:191` („V07 endet als Version 0.7.0“) gegen Überschrift „V07 · Fertigstellung 1.0“, Branch `feature/v07-release`, `PROJECT_STATUS.md:89` und `GATE_REPORTS.md:228` („V07 (Release 1.0)“); die Versionstabelle (§6) kennt 0.7 nicht.
7. `docs/product/MASTER_ROADMAP_V2.md:339` – V07.3 „kann als Zusatz in 0.5 vorgezogen werden“ (überholt) und „Sicherungen aus 0.2.0 und 0.4 werden migriert“ (solche Dateien gibt es nicht).
8. `docs/product/MASTER_ROADMAP_V2.md:181` – Kästchen „QG-V06, Test-Update, Tag (2/3)“ bleibt offen, obwohl der fehlende Teil in einen anderen Schritt verschoben wurde.
9. `docs/product/PRODUCT_SYSTEMS.md:190` („Edition-Legungen sind im Orakel sichtbar beschrieben“) gegen `AGENTS.md` („Ohne Billing werden Edition-Inhalte nicht angezeigt“). Der Code folgt `AGENTS.md`.
10. `docs/product/PRODUCT_SYSTEMS.md:151` (Ex Libris mit Kernzahlen, „teilbar“) gegen `:266` (J5 ohne Zahlen), siehe F-06.
11. `docs/BACKLOG.md:3` und `:67` – Kopfzeile spricht von P0/P1/P2; „Benachrichtigungen“ stehen unter „nur nach separater Freigabe“, während V07.2 sie einplant. `:19` verweist auf „folgen in QG-V05“.
12. `docs/RELEASE_CHECKLIST.md:3` – „Stand G2: noch kein Release-Kandidat“, ein Punkt trägt Datum 28.11.2026.
13. `docs/TESTPAKET.md:3` – Version 0.5.0 (versionCode 6); die App steht auf 0.6.0 (`android/app/build.gradle`, versionCode 7).
14. `docs/TEST_EVIDENCE.md:1-3` – Stand 0.2.0; `README.md` verweist darauf als „Testnachweise“.
15. `README.md` (Tabelle „Projektstruktur“) – nennt bei `src/content` nur vier Module (es sind neun) und bei `src/features` weder Entdecken, Karten noch Säule; der Einleitungssatz beschreibt das Grimoire noch als „Sammlung, Verlauf, Notizen, Kapitel“.
16. `docs/product/MASTER_ROADMAP_V2.md:472` (E19/D-43: Dateisystem-Plugin „nur wenn nötig“) gegen `package.json` – `@capacitor/filesystem` ist seit dem Teilen bereits Abhängigkeit; für die Sicherung ist die Frage damit praktisch beantwortet, aber nicht vermerkt.
17. `AGENTS.md:8` gegen `PROJECT_STATUS.md:82, 86` – echtes Gerät (F-10).

Stimmig sind: Version 0.6.0 in `package.json`, Android-Projekt und Status; 330 Unit-Tests (Status) = 330 im eigenen Lauf; Start-JS 147,6 kB (Status) = 147,6 kB im eigenen Build.

---

## 6 · Empfohlene Reihenfolge vor und in V07

**Vor dem Start (Vorlauf, etwa eine Sitzung)**

1. Entscheidungen des Eigentümers einholen: E13 Erinnerung (F-04), Inhalt des Ex-Libris-Bildes (F-06 b), echtes Gerät ja/nein (F-10), Jubiläen und Tag 50 in V07 oder später (F-02, Abschnitt 4), Auslegung „Vertiefung ist keine Sperre“ (F-11).
2. Doku aufräumen: `PROJECT_STATUS.md` kürzen und archivieren, Abschnitt 5 abarbeiten (F-12).
3. F-02 absichern: Meilenstein-Liste zeigt nur Texte gebauter Inhalte.
4. F-05 beheben: Ort-Stichwort beim Löschen entfernen.
5. B-08 angehen (F-03): Option 1 plus Erststart-Maßnahme, einmal sauber auf ruhigem Rechner messen.
6. Prüfung je Pull Request einrichten (F-09), Inhalts-Gate auf Oberflächentexte erweitern (F-14).

**In V07**

7. V07.3 Sicherung zuerst: strenge Prüfer und Sicherheitskopie (F-01), Ablauf-Lücken (F-07), 1.000-Einträge-Messung (F-17).
8. V07.1 Teilen: Vorlagen-Tabelle und Whitelist-Tests zuerst, dann die neuen Vorlagen (F-06).
9. Zeitzonen-Tests (F-08), danach V07.2 Erinnerung (F-04).
10. V07.5 Härtung: F-13, F-15, F-16, F-18, F-22, B-16, B-18, Lizenzen, Upgrade 0.2 → 0.7, Release-Build; Punkte für das echte Gerät gemäß Entscheidung.
11. QG-V07 mit neuer Leistungsmessung; erst danach der Schritt „Veröffentlichung“.

---

## 7 · Nicht geprüft

- **Android-Verhalten** (Emulator oder Gerät): nicht erlaubt (kein `adb`). Insets, Zurück-Taste, Teilen-Blatt, Kaltstart, Update-Pfad auf Android nur aus Code und Doku beurteilt.
- **E2E-Tests (Playwright)**: nicht erlaubt. Die Zahl „59 bestanden, 69 übersprungen“ stammt aus der Doku.
- **Laufende App im Browser**: kein Dev-Server, keine Vorschau. Alle Aussagen zum sichtbaren Verhalten (F-02, F-11, F-13, F-18) beruhen auf dem Code.
- **Leistungsmessung, Kontrastmessung, Layout bei 130 %/200 %**: nicht selbst gemessen; Werte aus `PERFORMANCE.md` und `GATE_REPORTS.md`. Der Kontrast-Ansatz (Mindestwert gegen die hellsten 5 % des Hintergrunds) ist als Verfahren sinnvoll.
- **Visuelles Design und Bildqualität**: nicht beurteilt.
- **Alle Texte vollständig gelesen**: nein. Stichprobe per Mustersuche nach Vorhersage-, Druck- und Fremdgedanken-Formulierungen in `src/`; kein Verstoß gefunden.
- **`SELF_DECISIONS.md` (145 KB) und `DECISIONS.md`**: nur gezielt durchsucht, nicht vollständig gelesen; einzelne Widersprüche dort können fehlen.
- **`docs/briefing/`** und **`docs/visual/reference/`**: nicht im Repo, nicht geprüft.
- **Geheimnisse**: `android/keystore*`, `keystore.properties`, `local.properties`, `.env*` bewusst nicht geöffnet; geprüft wurde nur, dass sie nicht versioniert sind. Die Git-Historie älterer Commits wurde nicht nach Geheimnissen durchsucht.
- **Abhängigkeiten auf bekannte Sicherheitslücken** (`npm audit`): braucht Netzwerk, nicht ausgeführt.
- **Screen-Dateien im Detail**: `Discover.tsx` (880 Zeilen), `Book.tsx` (704), `Oracle.tsx`, `Onboarding.tsx`, `Identity.tsx`, `JourneyScreens.tsx` und das CSS nur in Ausschnitten gelesen. `Discover.tsx` und `Book.tsx` sind die größten Dateien und Kandidaten zum Aufteilen, ohne dass ich dort einen Fehler belegen kann.

---

## 8 · Ergebnisse der Läufe

| Lauf | Ergebnis |
|---|---|
| `npm run check` (einmal) | **PASS**, Exit-Code 0 |
| – Typprüfung (`tsc`, App und Node-Konfiguration) | PASS |
| – ESLint (0 Warnungen erlaubt) | PASS |
| – Inhalts-Gate (`validate:content`) | PASS, 0 Fehler, 0 Warnungen, Content `p0-2026-11-27.1` |
| – Unit-Tests (Vitest) | PASS, **330 von 330** Tests in **36 von 36** Dateien, 4,6 s |
| – Build mit Bundle-Report | PASS, Start-JS 147,6 kB gzip (Budget 160 kB), Start-CSS 13,4 kB, größtes Textmodul 16,8 kB (Budget 40 kB) |
| `npx vitest run` separat | NOT RUN (derselbe Testlauf ist in `npm run check` enthalten) |
| E2E, Android, Leistung | NOT RUN (laut Auftrag nicht erlaubt) |
