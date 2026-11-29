# PROJECT_STATUS — Personal Oracle (Arbeitstitel ARCANA)

**Stand:** 29.11.2026 · **Version:** 0.6.0 (`main`, Tag `v0.6.0`) · **Paket:** V07 „Fertigstellung 1.0“ auf `feature/v07-release`; erledigt sind der Vorlauf V07.0 (D-76, S-74), V07.3 Sicherung und Wiederherstellung (D-77, S-75) und die Punkte aus V07.5, die nicht von V07.1 und V07.2 abhängen (D-77, S-76); der nächste Schritt kommt auf Zuruf

- **Fertig und gemergt:** V02 Tagesorakel bis V06 Zahlen und Symbole (Tags `v0.2.1` bis `v0.6.0`); G0 bis G2 PASS; QG-V05 und QG-V06 PASS mit der Leistungsausnahme D-67.
- **Erledigt in V07:** V07.0, der Vorlauf aus dem Audit; damit ist auch B-08 behoben (Erststart und „Heute“ halten die Leistungsgrenzen wieder, der Erststart knapp). V07.3 Sicherung und Wiederherstellung mit den Audit-Punkten F-01, F-07 und F-17. Aus V07.5 die unabhängigen Punkte: Release-Build mit Kaltstart, Zeitzonen-Tests, Matrix Q01–Q16, Lizenzliste, F-13, F-15, F-16, F-18, F-19 und B-04 (siehe „Offene Punkte“ und „Nächstes Arbeitspaket“).
- **Danach in V07:** V07.1 weitere Teilen-Vorlagen → V07.2 Erinnerung → Rest von V07.5 (sichtbare Punkte nach Rückfrage, Upgrade 0.2 → 0.7, Leistungsmessung auf dem Endstand) und QG-V07. V07 endet als Version 0.7.0 (S-72).
- **Ganz am Ende, ohne V-Nummer, nur auf Zuruf des Eigentümers:** Schritt „Veröffentlichung“ mit Name, App-ID, Google-Play-Konto, Store-Eintrag und Edition mit Play Billing; erst dort wird es 1.0.0 (D-73, D-74).
- **Arbeitsweise:** Der Agent entscheidet offene Punkte selbst und hält die Alternativen in `docs/SELF_DECISIONS.md` fest (D-56); neue Screens entstehen als Vorschlag zur gesammelten Durchsicht (D-57). Prüfungen auf einem echten Gerät macht der Eigentümer selbst, der Agent nutzt nur den Emulator (AGENTS.md Regel 4, D-76).
- **Verlauf bis 0.6.0** (alte Stand-Absätze, Baugeschichte von V04 bis V06, erledigte Punkte, behobene Fehler): `docs/archive/PROJECT_STATUS_HISTORY.md`.

Ein neuer Agent liest zuerst diese Datei, dann `AGENTS.md`, `docs/DECISIONS.md` und `docs/GATE_REPORTS.md`.

## Orte

| Was | Wo |
|---|---|
| Projektroot (neu, isoliert) | `%USERPROFILE%\Documents\PersonalOracle-Web` |
| Git | eigenes Repo, Remote `https://github.com/emfau88/Arcana` (öffentlich). `main` = freigegebener Stand (0.6.0, Tag `v0.6.0`), `feature/v07-release` = V07 (läuft, V07.0). Die Branches der früheren Pakete sind gemergt und bleiben als Referenz (Liste im Archiv). Sicherung je Paket mit Commits, Push, Nachweisen und Tags (D-40, `AGENTS.md`) |
| Preview (Handy) | https://emfau88.github.io/Arcana/ (GitHub Pages aus `main`, Workflow `.github/workflows/pages.yml`) |
| Prüfung je Pull Request | `.github/workflows/check.yml`: `npm run check` und die E2E-Tests auf GitHub Actions für jeden Pull Request nach `main` und jeden Push auf `feature/**` (Audit F-09, D-76) |
| Design-Vorschau | https://emfau88.github.io/Arcana/preview/ (Branch `design/visual-overhaul`, eigene Datenbank, D-29) |
| Produktplan V2 | `docs/product/` (Vision, Systeme, Progression, Inhalte, Informationsarchitektur, Monetarisierung, Masterplan V02–V07) |
| Visual Overhaul | `docs/visual/` (Audit, Art Direction, Asset-Anfragen mit Bulks B1–B7, V02-Roadmap, Performance) |
| Deck-v2-Master (Sicherung) | `%USERPROFILE%\Documents\ARCANA-Assets\deck-v2-masters` (außerhalb Repo und Codex-Cache, mit SHA256SUMS) |
| Lokale Preview | `npm run build && npm run preview` → http://127.0.0.1:5181/ |
| Debug-APK | `android\app\build\outputs\apk\debug\app-debug.apk` (nicht versioniert) |
| Testpaket (Release-APK) | `android\app\build\outputs\apk\release\app-release.apk` (nicht versioniert), Testanleitung `docs/TESTPAKET.md`; Testschlüssel nur lokal in `android/keystore/`, Zugang in `android/keystore.properties` (beide per `.gitignore` ausgeschlossen, S-59) |
| Nachweise | `docs/evidence/browser`, `docs/evidence/android`, `docs/evidence/v07-sicherung` (V07.3), `docs/evidence/v07-haertung` (V07.5), `docs/assets/deck-overview-v2.webp` |
| Kartenkunst | Deck v2 (gemalt, OpenAI ImageGen, D-26) in `public/cards/`, Export `scripts/assets/export-cards.py`. PNG-Master außerhalb des Repos. Austauschregel in `docs/ASSET_LICENSES.md` |
| Starterpaket | `docs/briefing/` liegt nur lokal (per `.gitignore` nicht im öffentlichen Repo) |
| Altprojekt Mirror/Heartvia | unberührt, nicht gelesen, nicht durchsucht |

## Gates

| Gate | Status | Beleg |
|---|---|---|
| G0 | PASS | `docs/GATE_REPORTS.md`, `docs/ISOLATION_REPORT.md` |
| G1 | PASS, Stil vorläufig freigegeben (D-22) | `docs/GATE_REPORTS.md` |
| G2 | PASS | `docs/GATE_REPORTS.md`, `docs/TEST_EVIDENCE.md`, `docs/G2_PLAN.md` |
| QG-V03 | PASS mit Ausnahmen (D-52) | Check 118/118, E2E 20 bestanden, Android-Migration 9/9, Kaltstart 1,58 s, APK 8,1 MB, Screenshots 360/390/412 DE/EN 130 % (`visual/evidence/v03-*`) |
| QG-V04 | **PASS, freigegeben** (D-61): Funktion, Kontrast (B-07, D-59), Android (B-13, B-14, S-30, S-31); Merge `8b2419b`, Tag `v0.4.0`, Pages-Vorschau aktualisiert. Prüfliste „Nachprüfen“ bleibt für Rückmeldungen | siehe „Nachweise V04“ unten |
| 0.4.1 (kein Paket-Gate) | **PASS, gemergt** (D-62, D-63): Textdurchsicht und Design-Plan Punkte 1, 3, 4; Merge `dae2854`, Tag `v0.4.1` | Check 204 Unit-Tests, E2E 32 bestanden, Android 13/13, Kaltstart 1,55 s, APK 12,6 MB; siehe „Korrekturen aus dem Design-Plan“ unten |
| QG-V05 | **PASS mit Ausnahme, gemergt** (D-67, D-68; `50601a8`, Tag `v0.5.0`): Leistung „Heute“ sichtbar bis 5 % und Erststart bis 6,5 % über der Grenze, Behebung in V07 (B-08); TalkBack-Grundcheck mit Einschränkung (Gesten-Durchgang NOT RUN); geschlossener Test BLOCKED (E11, E15, E17) | Check 253 Unit-Tests, E2E 51 bestanden, Kontrast 0 Verstöße in fünf Läufen, Android 13/13, Kaltstart 1,87 s; `docs/GATE_REPORTS.md` „QG-V05“ |
| QG-V06 | **PASS mit Ausnahme, gemergt** (D-72; `2c36982`, Tag `v0.6.0`, Pull Request [#10](https://github.com/emfau88/Arcana/pull/10)): Leistung wie v0.5.0 mit der Ausnahme D-67 (Erststart dabei 18–22 % über der Grenze, nicht mehr knapp; Audit F-03, S-73), Schrittgrenze gegen v0.5.0 PASS; B-16 älter als V06 (S-71); TalkBack NOT RUN; geschlossener Test BLOCKED (E11, E15, E17) | Check 330 Unit-Tests, E2E 59 bestanden, Kontrast 0 Verstöße in fünf Läufen und mit allen 22 Karten auf „Heute“, Android 13/13 und 13/13, Kaltstart 1,72 s; `docs/GATE_REPORTS.md` „QG-V06“ |
| G3 | läuft in V07.5: unabhängige Punkte erledigt (S-76), Matrix in `docs/QA_MATRIX.md`; Ergebnis je Q-ID im Bericht zu QG-V07 | `docs/QA_MATRIX.md`, `docs/evidence/v07-haertung/` |
| G4, G5 | NOT RUN | G4 gehört zum Schritt „Veröffentlichung“ (D-74) |

## Was funktioniert (Browser und Android-Emulator)

Stand 0.6.0 (28.11.2026), dazu V07.0 und V07.3 auf `feature/v07-release` (29.11.2026).

- **Erste Sitzung:** Willkommen, 7 freiwillige Fragen (Fragebogen v2), Wahl aus 6 Themen und Archetyp-Enthüllung mit Porträt (4,3 s, überspringbar, bei reduzierter Bewegung statisch). Überspringen führt zum offenen Profil. Die Hauptaktion bleibt auf jedem Schritt im ersten Bildschirm (0.4.1).
- **Identität („Ich“):** Hauptarchetyp und zweite Stimme (bei höchstens 1 Punkt Abstand ab 4 Antworten), ausführliches Profil in Absätzen, „Warum?“ als Rechnung aus den eigenen Antworten, Bibliothek der acht Archetypen, Archetyp selbst wählen oder offen lassen, Fragen erneut beantworten. Bestehende Profile aus dem kürzeren Fragebogen bleiben gültig und sehen das Angebot „Drei neue Fragen“ (E9, D-53).
- **Deck:** 22 gemalte Karten plus Rückseite (Deck v2), 6 Themen, alle Texte in DE und EN, in beiden Sprachen vollständig durchgesehen (D-62).
- **Tageskarte:** eine Karte pro lokalem Kalendertag (auch über Mitternacht und nach dem Zurückkehren aus dem Hintergrund), freiwillige Enthüllung, Botschaft, Linse je Archetyp und Karte (zweite Stimme jeden dritten Reisetag), Reflexionsfrage, Mini-Ritual, Notiz, höchstens ein Hinweis pro Tag. Nach Neustart erscheint dieselbe Karte.
- **Reise:** Reisetag aus allen zählenden Handlungen (abgeleitet, nie gezählt), Narrenreise mit 63 Stationen, Meilensteine mit Meilenstein-Moment, Sternkarte mit Liste als Textalternative (als drei Ringe, D-64), Wochen- und Monatsrückblick aus eigenen Daten, Archetyp-Kapitel I–IV und „Zwei Stimmen“. Keine Streaks, kein Verlust bei Pausen.
- **Drei-Karten-Orakel** mit Situation, Herausforderung und Impuls in allen 6 Themen, einzeln aufdeckbar, speichern oder verwerfen. Die Deutung wird unveränderlich gespeichert. Ein halb aufgedecktes Reading wird wiederhergestellt. Seit V05.6 als Bühne in der Sternwarte mit der Auswahl der Legungen: Licht und Schatten, Neuanfang, Wochen- und Monatsrückblick (V05.6, S-58).
- **Karten** (V05.1 und V05.5): Kartenseite mit Stufe als Mondphase und allen geöffneten Ebenen, Kartenstudium in zwei Teilen (Stufe 2 bis 4), wechselnde Reflexion und Ritual auf „Heute“, drei Kartenrücken an den Reisetagen 2, 5 und 10 mit Auswahl in den Einstellungen.
- **Grimoire als Buch** (V05.3): Einband und Inhalt mit den Kapiteln Karten (Stufen, „Neu“), Archetypen, Tagebuch (schreiben, suchen, filtern, eigene Worte löschen), Rituale („Heute gemacht“) und Reise mit Sternkarte als drei Ringe, Rückblicken und Kapiteln. Seit V06 dazu das Ex Libris als erste Seite und die Kapitel Symbole und Zahlen (sieben Kapitel).
- **Entdecken** (V06): fünfter Tab mit Suche, zwölf Zahlen mit Rechenweg aus dem freiwilligen Geburtsdatum (unter „Ich“ einzeln löschbar), Engelszahlen mit Begegnungen und Merken, Symbol-Lexikon mit 24 Bildern und Kartenverweisen; alles offen.
- **Zweite Säule** (V06.2, V06.6): Zahlen-Säule auf „Ich“ mit Lebenskarte, Archetyp und Zahl und Karte des Jahres, Tagesenergie mit Tageszahl auf „Heute“, Lebenskarte auf ihrer Kartenseite, Ex Libris und die Kapitel Symbole und Zahlen im Grimoire (sieben Kapitel), Lebenszahl als Teilen-Bild ohne Datum; ohne Geburtsdatum überall eine Einladung statt einer Lücke.
- **Teilen:** Archetypkarte als Story (1080 × 1920) und Beitrag (1080 × 1350) über das Teilen-Blatt des Systems, ohne private Felder, auch offline.
- **Einstellungen** (eigene Seite unter „Ich“): Thema, Sprache (DE/EN), Bewegung, „Alle Daten löschen“.
- **Sicherung und Wiederherstellung** (V07.3): eigene Seite unter Ich › Einstellungen › Sicherung, auch vor dem Onboarding erreichbar. Erstellen zeigt Reisetage, Legungen und Einträge, das Geburtsdatum nur mit Haken, den Hinweis „nicht verschlüsselt“; Web als Download, Android über den Speichern-Dialog des Systems. Wiederherstellen prüft die Datei streng, zeigt vorher, was ersetzt wird, bietet „Jetzigen Stand vorher sichern“ an und ersetzt nach einer Rückfrage alles in einer Transaktion. Nach je 30 Reisetagen ohne Sicherung ein ruhiger Hinweis auf „Heute“, abschaltbar.
- **Daten:** Schema 2 mit additiver Migration aus 0.2, Sicherungsformat `arcana-backup` v1 mit strengen Prüfern beim Einlesen, Rechteabfrage ohne Billing.
- **Android:** gebündelter Build ohne Remote-URL, offline lauffähig. Zurück-Regeln, Insets, Schriftgrößen 130 %/200 % und reduzierte Bewegung sind geprüft; das Update von 0.3.0 auf 0.4.1 behält die Daten.

**Noch nicht gebaut (Plan bis 1.0):** weitere Teilen-Vorlagen, Erinnerung, Härtung (V07); danach als eigener Schritt ganz am Ende (Schritt „Veröffentlichung“, D-74): finaler Name und App-ID, Google-Play-Konto, geschlossener Test falls nötig, Store-Eintrag und die Edition mit Play Billing (das Testpaket steht, `docs/TESTPAKET.md`).

## Offene Punkte

Fortschritt je Paket und Bulk als Checkliste: `docs/product/MASTER_ROADMAP_V2.md` §0.1. Erledigte Punkte bis 0.6.0 stehen im Archiv.

- [x] **V07.0 Vorlauf** aus dem Audit (D-76, S-74), erledigt 29.11.2026 auf `feature/v07-release`:
  - [x] F-02: Die Meilenstein-Liste der Reise nennt nur, was gebaut ist (Tag 50 und 365 fehlen bis nach dem Release).
  - [x] F-05: Ein gelöschter Eintrag behält weder Text noch das Ort-Stichwort einer Begegnung, auch nicht in der Sicherungsdatei.
  - [x] F-03 / B-08: schnellerer Start; beide Leistungsgrenzen halten wieder, der Erststart mit 1–2,5 % Abstand (siehe B-08 unten). Dabei zwei kurze Zwischenbilder entfernt: das Aufblitzen von „Heute“ beim ersten Start und die leere Fläche beim ersten Öffnen ausgelagerter Screens (Emulator: Tippen auf „Begin“ bis zur ersten Frage 330–350 → 30–75 ms).
  - [x] F-14: Das Inhalts-Gate prüft auch alle 1.096 Oberflächentexte gegen die Verbotslisten.
  - [x] F-09: automatische Prüfung bei jedem Pull Request nach `main` und jedem Push auf `feature/**` (GitHub Actions: `npm run check` und E2E).
  - [x] F-12: Doku aufgeräumt; diese Datei enthält nur noch den aktuellen Stand, der Verlauf bis 0.6.0 steht im Archiv.
- [x] **V07.3 Sicherung und Wiederherstellung** (D-77, S-75), erledigt 29.11.2026 auf `feature/v07-release`:
  - [x] Seite, Erstellen, Vorschau, Ersetzen in einer Transaktion; Web und Android.
  - [x] F-01: strenge Prüfer beim Einlesen (Pflichtfelder, Karten, Deck und Legungen gegen den Inhalt, Verweise, Grenze 20 MB) und der Knopf „Jetzigen Stand vorher sichern“.
  - [x] F-07: alle sechs Lücken gelöst (übersprungene Einträge genannt, fehlende Einstellungen ergänzt, Neuladen im Store, Geburtsdatum und Entwurf in der Vorschau, Fakt `backup.created`, Kriterium umformuliert).
  - [x] Hinweis nach je 30 Reisetagen ohne Sicherung, abschaltbar.
  - [x] F-17: mit 1.000 Einträgen je Speicher gemessen; das Tagebuch im Grimoire blockierte 2,5–3 s und zeichnet jetzt in Schritten.
- [x] **V07.5, unabhängige Punkte** (D-77, S-76), erledigt 29.11.2026 auf `feature/v07-release`:
  - [x] Release-Build auf dem Emulator: ganzer Ablauf PASS, Kaltstart Median 836–873 ms (Debug 1.314–1.413 ms).
  - [x] B-04: im Release-Build kein `[object Object]` im Log.
  - [x] F-16: keine Internet-Berechtigung mehr, FileProvider nur `cache/share`, höchstens ein Bild bleibt im Cache (D-79).
  - [x] F-08: Zeitzonen-Tests in drei Zonen, an beiden Umstellungstagen und beim Zonenwechsel während die App läuft.
  - [x] F-13: Die Tageskarte wartet auf ihre Texte und legt das Datum einmal fest.
  - [x] F-15: Fehlermeldungen werden sofort angesagt, Pfeiltasten in allen Auswahlgruppen.
  - [x] F-18: Ladefehler und Programmfehler getrennt, bei Programmfehlern ein Weg zu „Heute“.
  - [x] F-19: als bekannte Grenze festgehalten, mit den alten Legungen aus 0.2 (D-78).
  - [x] F-23: Matrix Q01–Q16 in `docs/QA_MATRIX.md`.
  - [x] Lizenzliste `docs/THIRD_PARTY_LICENSES.md`.
- [ ] **Eigentümer:** den nächsten Schritt nennen (Vorschlag: V07.1 weitere Teilen-Vorlagen oder V07.2 Erinnerung) und entscheiden, ob die sichtbaren Punkte jetzt kommen: Lizenz- und Datenschutzansicht in der App, Datenschutztext mit Geburtsdatum (F-22), B-16 und B-18.
- [ ] Leistungsmessung auf dem Endstand von V07 gegen die Referenz (V07.5). Nach B-08 hat der Erststart nur 1–2,5 % Abstand zur Grenze; reicht es dann nicht, folgt Option 2 (nur die aktive Sprache im Start-JS, unsichtbar).
- [x] **Eigentümer:** nach dem Bericht zu V07.0 den nächsten Schritt nennen: V07.3, danach die unabhängigen Punkte aus V07.5 und ein Bericht zum Mondkalender (D-77).
- [ ] **Eigentümer, ein anderes Mal:** Prüfungen auf einem echten Gerät (TalkBack mit Wischgesten, Kaltstart, B-11, B-13, Favicon); bis dahin NOT RUN (D-76). Der TalkBack-Grundcheck auf dem Emulator lief in QG-V05 (S-61).
- [x] Kaltstart im Release-Build auf dem Emulator gemessen (V07.5): Median 836–873 ms, Debug 1.314–1.413 ms auf demselben, frisch gestarteten Emulator (S-76).
- [ ] B-16 (Kontrast bei 320 px und 130 %, älter als V06) und B-18 (Platzhalter der Suche bei 200 % Systemschrift) in V07.5 beheben, sichtbare Änderungen mit Rückfrage (S-71).
- [ ] Design-Plan Punkt 8 (Mindestschrift 12 px) und die Prüfbreite 375 px aus Punkt 9: noch nicht beauftragt. Die automatische Prüfung je Pull Request aus Punkt 9 steht seit V07.0 (F-09).
- [ ] Archetyp-Sigillen und App-Icon an Deck v2 angleichen (noch Vektorstil, `BACKLOG.md`).
- [ ] Menschliches Lektorat der Texte vor dem Release (E18).
- [ ] D-08 (geschlechtsinklusive DE-Archetypnamen) wartet noch auf ein Eigentümerurteil.
- [ ] Offene Produktentscheidungen: `MASTER_ROADMAP_V2.md` §9 (entschieden sind E8, E9, E10, E13, E19, E20).
- [ ] Bei Gelegenheit: selbst entschiedene Punkte durchsehen (`docs/SELF_DECISIONS.md`, Prüfliste „Nachprüfen“, D-56); dazu das Angebots-Panel „Drei neue Fragen“ im Profil (`visual/evidence/v04-angebot-profil-360.webp`) und die Rückmeldung zum G2-Bericht.
- [ ] Schritt „Veröffentlichung“ (nur auf Zuruf, D-74): Name „ARCANA“ und App-ID (E11), Kontotyp und Erstellungsdatum des Play-Kontos (E15, E17; die alte App hat laut Eigentümer keine Nutzer), geschlossener Test nur falls nötig, Store-Eintrag, Edition mit Play Billing (E14).

## Bekannte offene Fehler und Grenzfälle (Stand 29.11.2026)

Behobene Fehler (B-01 bis B-03, B-05 bis B-07, B-09, B-10, B-12 bis B-15, B-17) stehen im Archiv.

| # | Befund | Status | Wo |
|---|---|---|---|
| B-04 | Capacitor-Bridge loggt im Debug-Build `[object Object]` in Logcat | **geklärt in V07.5:** im Release-Build 0 Treffer in 6.035 Logzeilen, nur Debug-Ausgabe von Capacitor; kommt nach dem Merge ins Archiv | `docs/evidence/v07-haertung/release-apk.json` |
| B-08 | Leistung gegen die Referenz `03abb3c`: „Heute“ sichtbar über 1.250 ms und Erststart über 1.600 ms (normiert), seit V03 durch das größere Start-JS; Ausnahme des Eigentümers bis V07.5 (D-67) | **behoben in V07.0** (29.11.2026, S-74), Endmessung in V07.5. Endstand: „Heute“ sichtbar normiert 1.166 ms (≤ 1.250), Erststart 1.561 ms (≤ 1.600), FCP 381 ms, LCP 993 ms; v0.6.0 im selben Lauf 1.202 und 1.930 ms. Über drei Läufe: Erststart 1.561–1.586 ms, „Heute“ 1.159–1.222 ms. Gemessen mit dem neuen Wechsel-Verfahren `scripts/perf-ab.mjs`, weil die Serien bei schwankender Rechnerlast unbrauchbar waren. Ursachen: Vorladen mitten im Start, „Heute“ wurde beim ersten Start einmal ganz gezeichnet, Orakel und Grimoire-Details im Start-JS. Unsichtbar behoben (Option 1); sichtbar fallen nur zwei kurze Zwischenbilder weg (Aufblitzen von „Heute“ beim ersten Start, leere Fläche beim ersten Öffnen ausgelagerter Screens). Start-JS 143,7 kB. Vorher: QG-V05 1.260–1.313 / 1.500–1.704 ms, QG-V06 1.238–1.273 / 1.884–1.947 ms | `docs/visual/PERFORMANCE.md` „V07.0“, `docs/visual/perf/v07-b08-ab-final.json` |
| B-11 | Android-Emulator: In den ersten 1–2 s nach dem Start zeigt der Bildschirm Zwischenzustände beim Zeichnen (Lichtschein als graue Fläche, Rahmen halb gezeichnet). Tritt mit 0.2.0 genauso auf, Endbild nach wenigen Sekunden korrekt | Beobachtung, kein Rückschritt; auf echtem Gerät in V07.5 prüfen | `visual/evidence/v03-android-migration.webp` |
| B-16 | Bei 320 px und 130 % Schrift (DE, keine Gate-Größe) liegen 12 Lesetexte auf bestehenden Screens unter dem Mindestkontrast: Hinweis auf „Willkommen“ 4,46, Archetyp-Essenz 3,11, Kernsatz auf „Heute“ 3,72, Untertitel im Orakel 4,38, Überschrift im Orakel 2,58 (Grenze 3:1). Das CSS dieser Screens ist seit v0.5.0 unverändert, vermutlich also schon vorher so; gegen v0.5.0 nicht nachgemessen | **offen, älter als V06** (QG-V06, 28.11.2026): Gleiches Verfahren auf V06 und v0.5.0 ergibt dieselben 8 Stellen (Willkommen 4,46, Archetyp-Essenz 3,11 zweimal, Untertitel im Orakel 4,38 bzw. 4,35, Überschrift im Orakel 2,58 viermal); der Kernsatz auf „Heute“ hängt von der Karte ab und lag diesmal darüber. 320 px bei 130 % wird ab V07.5 Prüfgröße, Behebung dort „kaum sichtbar“ mit Rückfrage (S-71) | Kontrastlauf `de-320-font130` in V06 Schritt 4 und QG-V06 |
| B-18 | Android-Emulator bei 200 % Systemschrift (EN): Der Platzhalter im Suchfeld von „Entdecken“ wird abgeschnitten („Number, time or symb“); bei 130 % passt er. Die Beschriftung „Suche“ und die Zeile mit Beispielen darunter bleiben ganz lesbar, es geht also keine Information verloren | **offen, Beobachtung** (QG-V06, 28.11.2026): Behebung in V07.5, etwa ein kürzerer Platzhalter; sichtbar, darum mit Rückfrage (S-71) | `docs/visual/evidence/v06-qg-android.webp` |

## Nächstes Arbeitspaket

**V07 „Fertigstellung 1.0“** auf `feature/v07-release`. Gestartet am 28.11.2026 mit dem Audit durch Fable 5.2 (D-75, Bericht `docs/audits/AUDIT_FABLE_2026-11-28.md`, Einordnung S-73) und dem Auftrag des Eigentümers, zuerst den Vorlauf V07.0 umzusetzen (D-76). Inhalt und Abnahme der Bulks: `docs/product/MASTER_ROADMAP_V2.md` §5 „V07“.

**V07.0 erledigt (29.11.2026, S-74).** Prüfungen auf dem Endstand:

- `npm run check` PASS: 340 Unit-Tests in 38 Dateien, Inhalts-Gate mit 1.096 Oberflächentexten, Start-JS 143,7 kB (≤ 160).
- E2E: 59 bestanden, 69 übersprungen (jede Spec läuft nur auf den für sie vorgesehenen Geräten), 0 fehlgeschlagen.
- Browser (Produktions-Build in der Vorschau): Der erste Start zeigt sofort Willkommen. Fragebogen mit Texten, Enthüllung, „Heute“, Orakel und Kartenseite im Grimoire laufen ohne Konsolenfehler.
- Android-Emulator (Debug-Build): `scripts/android-evidence.mjs` 13/13 PASS, Schrift 130 % und 200 % ohne Abschneiden, Kaltstart Median 1,38 s (≤ 3,0 s). Vom Tippen auf „Begin“ bis zur ersten Frage vergehen 30–75 ms ohne leere Fläche (`scripts/android-tap-latency.mjs`). Bild: `docs/visual/evidence/v07-0-android.webp`.
- Leistung: siehe B-08.
- Automatische Prüfung auf GitHub (F-09): Der erste Lauf beim Push von `de1744b` war grün, Check in 34 s und E2E in 2 min 39 s ([Lauf](https://github.com/emfau88/Arcana/actions/runs/46204653725)). GitHub weist darauf hin, dass `actions/checkout@v4` und `actions/setup-node@v4` noch auf das veraltete Node 20 zielen; sie laufen trotzdem (siehe Backlog).
- Nicht geprüft: echtes Gerät (macht der Eigentümer ein anderes Mal, D-76).

**V07.3 erledigt (29.11.2026, D-77, S-75).** Prüfungen auf dem Endstand:

- `npm run check` PASS: 353 Unit-Tests in 40 Dateien (neu: strenge Prüfer, eingefrorene Sicherungsdatei, Hinweis, Wiederherstellen über Geräte und Sprachen), Inhalts-Gate mit 1.202 Oberflächentexten, Start-JS 144,6 kB (≤ 160; +0,9 kB für die Zeile in den Einstellungen und den Hinweis).
- E2E: 65 bestanden, 75 übersprungen, 0 fehlgeschlagen. Neu: Roundtrip sichern → alles löschen → wiederherstellen mit tiefem Vergleich aller Speicher und ohne Netzwerkanfrage (drei Geräte), defekte, fremde, neuere und ungültige Dateien je Sprache, langes Tagebuch in Schritten.
- Browser: Kontrast 0 Verstöße in DE 412 px (1.086 Texte) und EN 360 px, 320 px bei 130 % ohne Fehler; Bilder des Ablaufs in DE 412, EN 360 und DE 320 (`docs/evidence/v07-sicherung/browser-*`).
- Android-Emulator (`scripts/android-backup.mjs`, Debug-Build): Erstellen öffnet den Speichern-Dialog, die Datei liegt in „Download“; nach dem Löschen der App-Daten über die Datei-Auswahl eingelesen, alle Speicher identisch. 1.000 Einträge je Speicher (3,6 MB): Erstellen 93–95 ms (≤ 2 s), Prüfen bis zur Vorschau 86–114 ms, Wiederherstellen bis „Heute“ 792–1.105 ms (≤ 3 s), die große Datei vollständig geschrieben. Auch wenn Android den Screen der App beendet, während der Dialog offen ist, wird die Datei geschrieben, ohne Absturz. Bilder: `docs/evidence/v07-sicherung/android-*`.
- **Gefunden und behoben:** (1) Mit 1.000 Einträgen stürzte die App beim Öffnen des Speichern-Dialogs ab (`TransactionTooLargeException`: Capacitor legt die Optionen des Aufrufs im gespeicherten Zustand ab). Der Text wartet jetzt im privaten App-Cache. (2) Mit großem Bestand blockierte das Tagebuch im Grimoire 2,5–3 s (3.001 Zeilen, 8.000 Kartenbilder). Es zeichnet jetzt zuerst 50 Zeilen und lädt beim Scrollen nach: Öffnen 60–75 ms, jeder Schritt bis zum Ende ≤ 0,3 s, optisch gleich. Die übrigen Screens blieben mit 1.000 Einträgen unter 0,4 s (`scripts/android-large-data.mjs`, `docs/visual/PERFORMANCE.md` „V07.3“).
- Nicht geprüft: echtes Gerät (D-76). Die neuen Screens sind ein Vorschlag zur gesammelten Durchsicht (D-57, Prüfliste in `docs/SELF_DECISIONS.md`).

**V07.5, unabhängige Punkte erledigt (29.11.2026, D-77, S-76).** Prüfungen auf dem Endstand:

- `npm run check` PASS: 371 Unit-Tests in 44 Dateien (neu: Zeitzonen, Tageskarte vor den Texten, Tastatur und Fehlermeldungen, Fehler-Rahmen), Inhalts-Gate PASS, Start-JS 145,1 kB (≤ 160; +0,5 kB).
- E2E: 65 bestanden, 75 übersprungen, 0 fehlgeschlagen.
- **Release-Build** mit dem Testschlüssel (S-59): 13,8 MB, nicht debuggbar, 241 Web-Dateien ohne Source-Maps, kein `server.url`, keine fremden Adressen. `scripts/android-evidence.mjs` im Release-Build ganz PASS (Erststart, Fragen, Tageskarte, Orakel, Zurück, Kaltstart mit derselben Karte, Flugmodus, reduzierte Bewegung, Namen, Tippziele ≥ 48 dp). Kaltstart bis zum ersten Screen, Median von je fünf: Release 873 und 836 ms, Debug 1.314 und 1.413 ms, auf demselben frisch gestarteten Emulator. Weil die Messung Log-Zeilen von Capacitor liest, lief sie mit einer Variante, die nur diese Zeilen einschaltet.
- **B-04** geklärt: Im Release-Build steht kein `[object Object]` im Log (6.035 Zeilen); es war Debug-Ausgabe von Capacitor.
- **F-16:** Die Android-App fordert keine Internet-Berechtigung mehr an (D-79). Debug und Release laufen ohne sie vollständig, auch Teilen und Sicherung (`scripts/android-backup.mjs` 10/10 mit 1.000 Einträgen). Der FileProvider gibt nur noch `cache/share` frei. Beim nächsten Teilen wird das vorige Bild gelöscht, es bleibt höchstens eins (neue Prüfung in `scripts/android-v04.mjs`).
- **F-08:** Datumsregeln in UTC−10, UTC und UTC+14, an beiden Umstellungstagen 2026 und bei einem Zonenwechsel, während die App läuft (`tests/unit/timezones.test.tsx`).
- **F-13:** Die Tageskarte wartet auch auf die Texte der Archetyp-Linse und legt das Datum einmal fest. Der neue Test schlägt mit dem alten Code fehl.
- **F-15:** Fehlermeldungen werden sofort angesagt (`role="alert"`), Hinweise weiter höflich. In allen elf Auswahlgruppen bewegen Pfeiltasten, Pos1 und Ende den Fokus; gewählt wird weiter mit Leertaste oder Enter.
- **F-18:** Der Fehler-Rahmen um jeden Screen trennt Ladefehler („Neu laden“) von Programmfehlern (Knopf „Zu „Heute““ und eine Zeile in der Konsole). Der neue Text steht in der Prüfliste (D-57).
- **F-19** und die alten Legungen aus 0.2 sind als bekannte Grenzen festgehalten (D-78).
- **F-23:** Matrix Q01–Q16 mit Zuordnung zu Tests und Skripten in `docs/QA_MATRIX.md`.
- **Lizenzliste:** `docs/THIRD_PARTY_LICENSES.md`, erzeugt mit `scripts/licenses.mjs`: 12 Web-Pakete (MIT, ISC, 0BSD, OFL-1.1) mit Lizenztext und 55 Android-Bibliotheken (54 Apache 2.0, 1 MIT).
- Enthüllung auf dem Emulator (Debug): 59 fps mit einem Ruckler von 100 ms nach einem Neustart des Emulators. Auf dem Emulator, der da schon Stunden mit großen Testdaten lief, waren es dreimal 43 fps, im ersten Lauf direkt nach dem Booten 34 fps. Maßgeblich ist die Endmessung bei QG-V07 auf einem kalt gestarteten Emulator.
- Nicht geprüft: echtes Gerät (D-76); Reveal und Scroll im Release-Build (folgen mit der Endmessung). Bilder und Messwerte: `docs/evidence/v07-haertung/`.

Danach auf Zuruf: V07.1 weitere Teilen-Vorlagen (J1, J3, J5; Ex Libris nur mit Lebenszahl, D-76), V07.2 Erinnerung (nur Android, im Web ausgeblendet, E13), dann der Rest von V07.5 (sichtbare Punkte nach Rückfrage, B-16, B-18, Upgrade 0.2 → 0.7, Leistungsmessung auf dem Endstand) und QG-V07. Jubiläen und der Meilenstein an Tag 50 kommen nach dem Release (D-76).

## Schnellprüfung

```powershell
npm ci
npm run check
npm run test:e2e
```
