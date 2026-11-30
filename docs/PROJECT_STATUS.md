# PROJECT_STATUS — Personal Oracle (Arbeitstitel ARCANA)

**Stand:** 30.11.2026 · **Version:** 0.7.2 auf `main` (Tag `v0.7.2`, Merge `c8fd778`) · Lektorat 0.7.2 gemergt (D-85, D-86) · Feinschliff 0.7.1 gemergt (D-82, D-83, D-84); V07 „Fertigstellung 1.0“ fertig und gemergt, **QG-V07 PASS** (D-80, D-81)

- **Läuft seit 30.11.2026:** V08 · Edition und In-App-Kauf (0.8.0). Der Eigentümer will In-App-Käufe in der einen App, eingebaut vor dem Upload, mit Angebot schon in der ersten Sitzung (D-87). Regelwerk geändert, Plan in Bulks V08.1 bis V08.6 (`docs/product/MASTER_ROADMAP_V2.md` §0.1), Gründe in S-84. Mittelweg für die erste Sitzung und Start des Einbaus: D-88 (Edition-Seite direkt nach der Enthüllung, mit „Später“; keine Täuschung). Branch `feature/v08-edition`, Pull Request [#18](https://github.com/emfau88/Arcana/pull/18). Beim Eigentümer: Preis (E21), Umfang (E22), Durchsicht der Kaufflächen (E23), Zahlungsprofil, Adresse und Steuer (E15). **Stand 30.11.2026 abends:** V08.1 fertig (alle Edition-Texte DE und EN). V08.2, V08.3 und V08.4 gebaut: Edition-Seite, einmalige Seite nach der Enthüllung mit „Später“, Leseproben, Zusammenspiel, Jahresverlauf, vier Edition-Legungen, Hinweis auf „Heute“ (S-86). Screenshots zur Durchsicht: `docs/evidence/v08-edition/`. `npm run check` PASS (432 Tests, Start-JS 149,3 kB von 160). Ablauf im Test-Shop vor und nach dem Kauf in DE und EN bei 360 und 412 px: PASS (92 Screenshots, 0 Fehler, keine Anfrage nach außen). Kontrast als Mindestwert: PASS, DE 360 (924 Texte) und EN 412 (935 Texte) je 0 unter dem Mindestwert. E2E `edition.spec.ts` (ohne Shop unsichtbar): PASS. Volle E2E, Leistung und Android: NOT RUN (kommen im Gate V08.5). Kauf-Technik: eigenes Plugin mit Google Play Billing 8.3.0, Android-Debug-Build PASS, Start im Emulator ohne Absturz PASS, Internet-Berechtigung weiter nicht vorhanden (S-87). Echter Kauf: NOT RUN (braucht das Produkt `arcana_edition` in der Play Console und einen Lizenztester). **Gate QG-V08 am 30.11.2026: PASS mit Hinweisen** (Tabelle „Gates“ unten), Version 0.8.0. **Gemergt am 30.11.2026** auf Zuruf des Eigentümers (`3494086`, Tag `v0.8.0`). Die Pages-Vorschau zeigt 0.8.0, ohne Edition-Flächen, ohne Fehler und ohne Anfragen nach außen (Lauf 46444575652). **Offen:** V08.6 echter Kauftest; Durchsicht der Kaufflächen (E23); Preis (E21); Zahlungsprofil (E15). Im Web bleibt alles unsichtbar; in der Android-App erscheint es, sobald Google Play das Produkt meldet. **Bei Google eingereicht am 30.11.2026 (D-90):** App Bundle 18 (0.8.0, Paket `com.energycrafted.mirror`) als Produktions-Release und der neue Store-Eintrag liegen zur Prüfung bei Google („Änderungen, die überprüft werden“). Google hat das Bundle angenommen (Schlüssel passt), eine Warnung ohne Folgen (keine Offenlegungsdatei). **NOT RUN vor dem Einreichen:** Lauf auf einem echten Gerät, echter Kauf (V08.6); das Kaufprodukt `arcana_edition` ist seit 30.11.2026 angelegt und aktiv (4,99 €, 174 Länder, D-91), ein echter Kauf ist ungeprüft. **Offen:** Ergebnis der Prüfung abwarten, Kauftest mit Lizenztester (V08.6), deutscher Store-Eintrag, Händlerstatus (Eigentümer).
- **Fertig und gemergt:** 0.7.2 Lektorat. E18 ist entschieden: Claude hat alle Texte in DE und EN gelesen und korrigiert (D-85). 204 Textzeilen geändert, keine neuen Inhalte (S-83); QG-0.7.2 PASS, schlank nach D-83. Pull Request [#16](https://github.com/emfau88/Arcana/pull/16), Merge `c8fd778`, Tag `v0.7.2` (D-86). Mit dem Merge ist D-08 freigegeben, die Archetyp-Namen bleiben.
- **Offen aus dem Lektorat:** Der Eigentümer fragt, ob die Aussagen darüber, wie andere Menschen dich sehen, zu stark abgeschwächt wurden. Die Liste mit 14 Stellen, davon 8 als unsicher markiert, steht in `docs/LEKTORAT_ABSCHWAECHUNG.md` (D-86). Die Texte bleiben, bis der Eigentümer entscheidet.
- **Davor gemergt:** 0.7.1 Feinschliff aus der unabhängigen Prüfung vom 29.11.2026 (Bulks in `docs/product/MASTER_ROADMAP_V2.md` §0.1). Ohne 200 % Schrift und ohne Google Play (D-82); seit D-83 schlank mit minimalen Tests, Bulk 2, 5 und 7 zurückgestellt. Pull Request [#14](https://github.com/emfau88/Arcana/pull/14), Merge `baf51fd`, Tag `v0.7.1` (D-84).
- **Noch früher gemergt:** V02 Tagesorakel bis V07 Fertigstellung 1.0 (Tags `v0.2.1` bis `v0.7.0`); G0 bis G2 PASS; QG-V05 und QG-V06 PASS mit der Leistungsausnahme D-67, QG-V07 PASS ohne Ausnahme (Pull Request [#12](https://github.com/emfau88/Arcana/pull/12)).
- **V07 im Einzelnen:** V07.0 Vorlauf aus dem Audit (S-74), V07.1 Teilen J1, J3, J5 (S-77), V07.2 Erinnerung nur in der Android-App (S-78), V07.3 Sicherung und Wiederherstellung (S-75), V07.5 Härtung mit allen Punkten (S-76, S-79, S-80). Die Leistungsgrenzen halten wieder alle, ohne Ausnahme; B-08, B-16 und B-18 sind behoben. Bericht: `docs/GATE_REPORTS.md` „QG-V07“.
- **Ganz am Ende, ohne V-Nummer, nur auf Zuruf des Eigentümers:** Schritt „Veröffentlichung“ mit Name, App-ID, Google-Play-Konto, Store-Eintrag und Edition mit Play Billing; erst dort wird es 1.0.0 (D-73, D-74).
- **Arbeitsweise:** Der Agent entscheidet offene Punkte selbst und hält die Alternativen in `docs/SELF_DECISIONS.md` fest (D-56); neue Screens entstehen als Vorschlag zur gesammelten Durchsicht (D-57). Prüfungen auf einem echten Gerät macht der Eigentümer selbst, der Agent nutzt nur den Emulator (AGENTS.md Regel 4, D-76).
- **Verlauf** (alte Stand-Absätze, Baugeschichte bis V06, die Zwischenstände von V07, erledigte Punkte, behobene Fehler): `docs/archive/PROJECT_STATUS_HISTORY.md`.

Ein neuer Agent liest zuerst diese Datei, dann `AGENTS.md`, `docs/DECISIONS.md` und `docs/GATE_REPORTS.md`.

## Orte

| Was | Wo |
|---|---|
| Projektroot (neu, isoliert) | `%USERPROFILE%\Documents\PersonalOracle-Web` |
| Git | eigenes Repo, Remote `https://github.com/emfau88/Arcana` (öffentlich). `main` = freigegebener Stand (0.7.2, Tag `v0.7.2`), `feature/v07-release` = V07 (gemergt als #12, steht auf `main`), `feature/v071-feinschliff` = Feinschliff 0.7.1 (gemergt als #14, steht auf `main`, D-84), `feature/v072-lektorat` = Lektorat 0.7.2 (D-85, gemergt als #16, steht auf `main`, D-86). Die Branches der früheren Pakete sind gemergt und bleiben als Referenz (Liste im Archiv). Sicherung je Paket mit Commits, Push, Nachweisen und Tags (D-40, `AGENTS.md`) |
| Preview (Handy) | https://emfau88.github.io/Arcana/ (GitHub Pages aus `main`, Workflow `.github/workflows/pages.yml`) |
| Prüfung je Pull Request | `.github/workflows/check.yml`: `npm run check` und die E2E-Tests auf GitHub Actions für jeden Pull Request nach `main` und jeden Push auf `feature/**` (Audit F-09, D-76) |
| Design-Vorschau | https://emfau88.github.io/Arcana/preview/ (Branch `design/visual-overhaul`, eigene Datenbank, D-29) |
| Produktplan V2 | `docs/product/` (Vision, Systeme, Progression, Inhalte, Informationsarchitektur, Monetarisierung, Masterplan V02–V07) |
| Visual Overhaul | `docs/visual/` (Audit, Art Direction, Asset-Anfragen mit Bulks B1–B7, V02-Roadmap, Performance) |
| Deck-v2-Master (Sicherung) | `%USERPROFILE%\Documents\ARCANA-Assets\deck-v2-masters` (außerhalb Repo und Codex-Cache, mit SHA256SUMS) |
| Lokale Preview | `npm run build && npm run preview` → http://127.0.0.1:5181/ |
| Debug-APK | `android\app\build\outputs\apk\debug\app-debug.apk` (nicht versioniert) |
| Testpaket (Release-APK) | `android\app\build\outputs\apk\release\app-release.apk` (nicht versioniert), Testanleitung `docs/TESTPAKET.md`; Testschlüssel nur lokal in `android/keystore/`, Zugang in `android/keystore.properties` (beide per `.gitignore` ausgeschlossen, S-59) |
| Nachweise | `docs/evidence/browser`, `docs/evidence/android`, `docs/evidence/v07-sicherung` (V07.3), `docs/evidence/v07-haertung` (V07.5), `docs/evidence/android-v07` (V07.1, V07.2), `docs/evidence/v07-abschluss` (QG-V07), `docs/evidence/v071-feinschliff` (0.7.1 je Bulk), `docs/assets/deck-overview-v2.webp` |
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
| QG-V07 mit G3 | **PASS, gemergt** (D-81; `cd12379`, Tag `v0.7.0`, Pull Request [#12](https://github.com/emfau88/Arcana/pull/12)): Q01–Q16 PASS, Q11 mit NOT RUN für TalkBack mit Gesten auf einem echten Gerät, Q14 Billing N/A (D-74); Leistung ohne Ausnahme unter allen Grenzen | `docs/evidence/v07-abschluss/`, `docs/visual/perf/v07-qg-ab-*.json`; `docs/GATE_REPORTS.md` „QG-V07“ |
| QG-V08 | **PASS mit Hinweisen, gemergt** (auf Zuruf des Eigentümers am 30.11.2026; `3494086`, Tag `v0.8.0`, Pull Request [#18](https://github.com/emfau88/Arcana/pull/18), versionCode 11; Doku-Nachtrag #17 kam mit). Hinweise: echter Kauf mit Google Play NOT RUN (V08.6); Android-Kaltstart unter der Grenze, aber 0,1 bis 0,5 s langsamer als 0.7.0 im Wechsel gemessen; TalkBack und Leistung im Release-Build NOT RUN | Check 432 Unit-Tests, Start-JS 149,3 kB (≤ 160, Schritt +1,6 kB), Module ≤ 40 kB (Edition 11,5 und 10,5 kB). E2E 77 bestanden, 0 Fehler (83 ausgelassen wie vorgesehen). Ablauf mit Test-Shop DE und EN bei 360 und 412 px: 92 Screenshots, 0 Fehler. Kontrast DE 360 (924 Texte) und EN 412 (935 Texte): 0 unter dem Mindestwert. Leistung gegen `03abb3c`, 10 Läufe im Wechsel, normiert: Erststart 1.505 ms (≤ 1.600), „Heute“ sichtbar 1.226 ms (≤ 1.250), FCP 526 ms (≤ 900), LCP 1.136 ms (≤ 1.400); Schritt gegen v0.7.2 zwischen −1,3 % und +1,3 %; Übertragung „Heute“ 784 KB mit 405 KB Bildern, Enthüllung 58 fps ohne Ruckler, Leerlauf 0 Animationen (`visual/perf/v08-qg-ab.json`, `v08-qg-perf.json`). Android (Pixel_7-Emulator, Android 16, Debug-Build): Kernablauf 12/12 PASS, auch Kaltstart im Flugmodus; Kaltstart im Median 2,45 bis 3,06 s (≤ 3,0 s; 0.7.0 am selben Tag 2,33 bis 2,39 s, der Emulator war insgesamt langsamer als am 29.11.); APK 16,0 MB (≤ 25); keine Internet-Berechtigung; Kaufbibliothek meldet im Emulator „nicht unterstützt“, die App zeigt dann kein Angebot (`evidence/android-v08/`). Lizenzliste mit der Kaufbibliothek neu erzeugt. |
| G4, G5 | NOT RUN | G4 gehört zum Schritt „Veröffentlichung“ (D-74) |

## Was funktioniert (Browser und Android-Emulator)

Stand 0.7.0 auf `feature/v07-release` (29.11.2026).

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
- **Teilen:** Archetypkarte, Lebenszahl und seit V07.1 Tageskarte (Tag ohne Jahr nur auf Wunsch), Engelszahl, Symbol, Reisetag und Ex Libris (nur mit der Lebenszahl) als Story (1080 × 1920) und Beitrag (1080 × 1350) über das Teilen-Blatt des Systems, ohne private Felder, auch offline. Alle Vorlagen stehen in einer Tabelle mit Weißliste und Test je Vorlage.
- **Erinnerung** (V07.2, nur Android-App): Angebot auf „Heute“ frühestens ab Reisetag 3 und nur an einem Tag ohne anderen Hinweis, Uhrzeit wählbar, erst „Ja“ fragt Android. Ungenaue Mitteilungen für 14 Tage im Voraus, keine an einem Tag mit gezogener Karte; ohne Öffnen der App endet sie von selbst. An, Aus und Uhrzeit unter Ich › Einstellungen.
- **Einstellungen** (eigene Seite unter „Ich“; das Thema wählt man auf „Ich“ selbst): Sprache (DE/EN), Bewegung, Kartenrücken, Erinnerung (Android), Sicherung, „Alle Daten löschen“; dazu „Datenschutz im Detail“ (sieben Abschnitte mit Geburtsdatum, Teilen, Sicherung, Erinnerung, Löschen) und „Lizenzen“ (eigene Werke, Schriften, alle Pakete mit Lizenztext) als eigene Seiten (V07.5).
- **Sicherung und Wiederherstellung** (V07.3): eigene Seite unter Ich › Einstellungen › Sicherung, auch vor dem Onboarding erreichbar. Erstellen zeigt Reisetage, Legungen und Einträge, das Geburtsdatum nur mit Haken, den Hinweis „nicht verschlüsselt“; Web als Download, Android über den Speichern-Dialog des Systems. Wiederherstellen prüft die Datei streng, zeigt vorher, was ersetzt wird, bietet „Jetzigen Stand vorher sichern“ an und ersetzt nach einer Rückfrage alles in einer Transaktion. Nach je 30 Reisetagen ohne Sicherung ein ruhiger Hinweis auf „Heute“, abschaltbar.
- **Daten:** Schema 2 mit additiver Migration aus 0.2, Sicherungsformat `arcana-backup` v1 mit strengen Prüfern beim Einlesen, Rechteabfrage ohne Billing.
- **Android:** gebündelter Build ohne Remote-URL, offline lauffähig, ohne Internet-Berechtigung (D-79). Zurück-Regeln, Insets, Schriftgröße 130 % und reduzierte Bewegung sind geprüft, 200 % nur auf „Heute“ (kein Ziel, D-82); das Update von 0.2.0 auf 0.7.0 behält die Daten. Release-Build mit dem lokalen Testschlüssel geprüft (Q16).

**Noch nicht gebaut (Plan bis 1.0):** nur noch der eigene Schritt ganz am Ende (Schritt „Veröffentlichung“, D-74): finaler Name und App-ID, Google-Play-Konto, geschlossener Test falls nötig, Store-Eintrag und die Edition mit Play Billing (das Testpaket steht, `docs/TESTPAKET.md`).

## Offene Punkte

Fortschritt je Paket und Bulk als Checkliste: `docs/product/MASTER_ROADMAP_V2.md` §0.1. Erledigte Punkte bis 0.6.0 und die Zwischenstände von V07 stehen im Archiv.

- [x] **V07 „Fertigstellung 1.0“** auf `feature/v07-release`, erledigt 29.11.2026 (D-76, D-77, D-80):
  - [x] V07.0 Vorlauf aus dem Audit: F-02, F-05, F-03 (B-08), F-12, F-14, F-09 (S-74).
  - [x] V07.1 Teilen J1 Tageskarte, J3 Engelszahl und Symbol, J5 Reisetag und Ex Libris, mit F-06 (S-77).
  - [x] V07.2 Erinnerung, nur Android, nach F-04 (S-78).
  - [x] V07.3 Sicherung und Wiederherstellung mit F-01, F-07, F-17 (S-75).
  - [x] V07.5 Härtung: Release-Build und Kaltstart, F-08, F-13, F-15, F-16, F-18, F-19, F-23, B-04, Lizenzliste (S-76); Datenschutz und Lizenzen in der App mit F-22, B-16, B-18 (S-79); Upgrade 0.2 → 0.7, Enthüllung, Teilen und Scrollen im Release-Build, Leistung auf dem Endstand (S-80).
  - [x] QG-V07 mit G3: PASS (`docs/GATE_REPORTS.md`), Version 0.7.0, Pull Request [#12](https://github.com/emfau88/Arcana/pull/12).
- [x] **Eigentümer:** Pull Request [#12](https://github.com/emfau88/Arcana/pull/12) freigegeben (D-81): Merge-Commit `cd12379`, Tag `v0.7.0`, Pages-Vorschau geprüft.
- [x] **0.7.1 Feinschliff** auf `feature/v071-feinschliff` (D-82), gemergt 29.11.2026 (D-84), Bulks mit Unterpunkten in `MASTER_ROADMAP_V2.md` §0.1:
  - [x] Bulk 0 Start; Bulk 1 Schnelle Fehler (S-81): Kontrast des Hinweises „wiederhergestellt“ 1,35 → 8,4 : 1, Text an Reisetag 7, „Saved in German“, Löschdialog mit Geburtsdatum und „Vorher sichern“, vier Doku-Fehler. Check 400 Unit-Tests, E2E 73/0, Kontrast 360/412 DE/EN 0 Verstöße (`docs/evidence/v071-feinschliff/bulk1/`)
  - [x] Schlank nach D-83 (S-82): Bulk 3 Einstieg und erste Woche (Willkommen mit Lebenszahl, Einladung zum Geburtsdatum, „Neu auf deiner Reise“ an Tag 2, 4, 5, 6, „Botschaft lesen“), Bulk 4 nur das Zahnrad oben auf „Ich“, Bulk 6 nur F-20 und F-21, Bildanfrage A35/A36 (`docs/evidence/v071-feinschliff/bulk3-6/`)
  - [x] QG-0.7.1, schlank: Version 0.7.1 (versionCode 9), Check 402 Unit-Tests, E2E 73/0 im zweiten Lauf (B-20), Kontrast DE 360 und EN 412 je 0 unter dem Mindestwert; Leistung und Android NOT RUN nach D-83 (`docs/GATE_REPORTS.md` „QG-0.7.1“)
  - [x] Pull Request [#14](https://github.com/emfau88/Arcana/pull/14) mit vier grünen GitHub-Checks freigegeben, Merge `baf51fd`, Tag `v0.7.1` (D-84); #13 (Doku nach V07) kam damit mit
  - [ ] Zurückgestellt (D-83, `BACKLOG.md`): Bulk 2 Sprachwechsel, Bulk 5 Orakel schmal, Bulk 7 Legungstexte, Profil einklappen, B-19, große Dateien aufteilen
  - [x] D-08 Archetyp-Namen: mit dem Merge von #16 freigegeben, die Namen bleiben (D-86)
  - [ ] Eigentümer: Bilder A35 App-Icon und A36 Sigillen (`docs/visual/ASSET_REQUESTS.md`), Bulk 9 echtes Gerät
- [ ] **Eigentümer, bei Gelegenheit:** die neuen Screens aus V07 gesammelt durchsehen (Prüfliste „Nachprüfen“ in `docs/SELF_DECISIONS.md`, D-57): Sicherung, Fehler-Screen, Teilen-Bilder, Erinnerung, Datenschutz und Lizenzen, Kontrast auf kleinen Bildschirmen.
- [ ] **Eigentümer, ein anderes Mal:** Prüfungen auf einem echten Gerät (TalkBack mit Wischgesten, Kaltstart, B-11, B-13, Favicon); bis dahin NOT RUN (D-76). Der TalkBack-Grundcheck auf dem Emulator lief in QG-V05 (S-61).
- [ ] Schritt „Veröffentlichung“ (nur auf Zuruf, D-74): Name „ARCANA“ und App-ID (E11), Kontotyp und Erstellungsdatum des Play-Kontos (E15, E17; die alte App hat laut Eigentümer keine Nutzer), geschlossener Test nur falls nötig, Store-Eintrag, Edition mit Play Billing (E14).
- [x] **Lektorat (E18)** durch Claude als 0.7.2 (D-85, S-83, QG-0.7.2 PASS), Pull Request [#16](https://github.com/emfau88/Arcana/pull/16) gemergt als `c8fd778`, Tag `v0.7.2`, Pages-Vorschau geprüft (D-86); die Geschmacksfragen stehen in der Prüfliste „Nachprüfen“ in `docs/SELF_DECISIONS.md`.
- [ ] Design-Plan Punkt 8 (Mindestschrift 12 px) und die Prüfbreite 375 px aus Punkt 9: noch nicht beauftragt.
- [ ] Archetyp-Sigillen und App-Icon an Deck v2 angleichen (noch Vektorstil, `BACKLOG.md`); die Bildanfrage steht seit 0.7.1 als A35 und A36 in `docs/visual/ASSET_REQUESTS.md`.
- [x] D-08 (geschlechtsinklusive DE-Archetypnamen): mit dem Merge von #16 am 30.11.2026 freigegeben, die Namen bleiben (D-86).
- [ ] **Eigentümer, Nachprüfen: Abschwächung im Lektorat 0.7.2** (D-86). Wurden Aussagen darüber, wie andere Menschen dich sehen, zu stark abgeschwächt? `docs/LEKTORAT_ABSCHWAECHUNG.md` listet 14 Stellen mit Modul, Schlüssel, vorher und nachher in DE und EN. 8 sind als unsicher markiert (A3, A4, A5, A7, A9, A10, A11, A13) und haben eine stärkere Variante als Vorschlag. Der Eigentümer nennt die Nummern, dann folgt ein kleines Textpaket.
- [ ] Offene Produktentscheidungen: `MASTER_ROADMAP_V2.md` §9 (entschieden sind E8, E9, E10, E13, E18, E19, E20).
- [ ] Bei Gelegenheit: selbst entschiedene Punkte durchsehen (`docs/SELF_DECISIONS.md`, Prüfliste „Nachprüfen“, D-56); dazu das Angebots-Panel „Drei neue Fragen“ im Profil (`visual/evidence/v04-angebot-profil-360.webp`) und die Rückmeldung zum G2-Bericht.
- [ ] Nach dem Release: Jubiläen und der Meilenstein an Tag 50 (D-76), dann 1.1 Mondphasen.

## Bekannte offene Fehler und Grenzfälle (Stand 29.11.2026)

Behobene Fehler bis 0.7.0 (B-01 bis B-10, B-12 bis B-18) stehen im Archiv.

| # | Befund | Status | Wo |
|---|---|---|---|
| B-11 | Android-Emulator: In den ersten 1–2 s nach dem Start zeigt der Bildschirm Zwischenzustände beim Zeichnen (Lichtschein als graue Fläche, Rahmen halb gezeichnet). Tritt mit 0.2.0 genauso auf, Endbild nach wenigen Sekunden korrekt | Beobachtung, kein Rückschritt; auf echtem Gerät in V07.5 prüfen | `visual/evidence/v03-android-migration.webp` |
| B-19 | E2E: Im ersten vollen Lauf auf dem Endstand von V07 schlug „language switch and deleting all local data from every store“ (412 px) einmal fehl. Die Fehlermeldung ging verloren, weil nur das Ende der Ausgabe gesichert wurde | **Beobachtung:** einzeln, im zweiten vollen Lauf (71/71) und zwölfmal parallel wiederholt bestanden. Bei einem erneuten Auftreten die volle Ausgabe und den Playwright-Trace sichern | `tests/e2e/flow.spec.ts`, `docs/GATE_REPORTS.md` „QG-V07“ |
| B-20 | E2E 0.7.1: Im ersten vollen Lauf schlugen auf `desktop-de` zwei Tests an Zeitgrenzen fehl: Tastatur bei reduzierter Bewegung („Deine Botschaft“ nicht innerhalb von 1,5 s sichtbar) und Sicherung hin und zurück (Meldung „Sicherungsdatei heruntergeladen.“ nicht gesehen) | **Beobachtung:** beide einzeln dreimal bestanden, zweiter voller Lauf 73/0. Vermutlich Last durch parallele Läufe; bei erneutem Auftreten den Playwright-Trace sichern | `tests/e2e/`, `docs/GATE_REPORTS.md` „QG-0.7.1“ |

## Nächstes Arbeitspaket

**V07 ist fertig und gemergt** (29.11.2026, Pull Request [#12](https://github.com/emfau88/Arcana/pull/12), `cd12379`, Tag `v0.7.0`, D-81). Prüfungen auf dem Endstand, Einzelheiten im Bericht „QG-V07“ in `docs/GATE_REPORTS.md`:

- `npm run check` PASS: 399 Unit-Tests in 47 Dateien, Inhalts-Gate 0 Fehler und 0 Warnungen, Start-JS 147,0 kB (≤ 160).
- E2E: 71 bestanden, 77 bewusst übersprungen, 0 fehlgeschlagen (zweiter voller Lauf auf dem Endstand). Im ersten vollen Lauf schlug ein Test einmal fehl (Sprachwechsel und „Alle Daten löschen“ bei 412 px); einzeln, im zweiten vollen Lauf und zwölfmal parallel wiederholt bestand er. Die Ursache wurde nicht erfasst (B-19, Beobachtung).
- Leistung gegen `03abb3c`, drei Läufe im Wechsel: Erststart 1.505–1.518 ms (≤ 1.600), „Heute“ sichtbar 1.115–1.208 ms (≤ 1.250), FCP 387–554 ms (≤ 900), LCP 987–1.122 ms (≤ 1.400); Übertragung „Heute“ 818 KB mit 452 KB Bildern, Enthüllung im Browser 59 fps ohne Ruckler, Leerlauf 0 Animationen; gegenüber v0.6.0 ist der Erststart 21–24 % schneller.
- Kontrast als Mindestwert je Lesetext: vier Läufe über 38 Screens, DE 412 × 915 (1.096 Texte), EN 360 × 800 (1.083), DE 320 × 640 bei 130 % (1.085), EN 320 × 640 bei 130 % (1.103), jeweils 0 unter dem Mindestwert (`docs/evidence/v07-abschluss/contrast-summary.json`).
- Android-Emulator: Debug und Release ganzer Ablauf PASS (Willkommen bis Flugmodus-Kaltstart, Systemschrift 130 % ohne Abschneiden, 200 % nur auf „Heute“ belegt (D-82), Tippziele, Namen); Kaltstart Release Median 857 ms, Debug 1,36 s; Enthüllung Release 58,8 fps, Debug 59,2 fps; Scrollen im Release-Build 59,7–60 fps ohne Frame über 50 ms (der erste Lauf direkt nach der Installation hatte einzelne Frames bis 283 ms); Teilen im Release-Build 506 / 601 ms; Erinnerung 20/20; Sicherung mit 1.000 Einträgen 10/10 (Wiederherstellen 772 ms). Gemessen nach einem Kaltstart des Emulators; ein Lauf nach Stunden mit großen Testdaten kam auf 43,9 fps (festgehalten in `debug-v04-langer-lauf`).
- Upgrade 0.2.0 → 0.7.0 auf dem Emulator: 9/9 PASS im zweiten Anlauf (der erste brach direkt nach dem Booten des Emulators ab, weil der erste Start der alten App 5,2 s brauchte).
- Release-APK: 13,9 MB (13.898.314 Bytes, SHA-256 `c7f5128266f4962928e6671b3b9ea780e6edea43ff7fc4f94b5e186ee02c33f4`), versionName 0.7.0, versionCode 8, nicht debuggbar, nur die Berechtigungen `RECEIVE_BOOT_COMPLETED`, `WAKE_LOCK`, `POST_NOTIFICATIONS`.
- Nicht geprüft: echtes Gerät (D-76). Bekannte offene Fehler: B-11 (Beobachtung, echtes Gerät), B-19 (einmal fehlgeschlagener E2E-Test, Beobachtung).

**0.7.1 Feinschliff** ist fertig und gemergt (schlank nach D-83, Bericht „QG-0.7.1“ in `docs/GATE_REPORTS.md`; Pull Request #14, `baf51fd`, Tag `v0.7.1`, D-84).

**0.7.2 Lektorat** ist fertig und gemergt (schlank nach D-83, Bericht „QG-0.7.2“; Pull Request #16, `c8fd778`, Tag `v0.7.2`, D-86): `npm run check` PASS mit 402 Unit-Tests, Inhalts-Gate 0 Fehler und 0 Warnungen; E2E, Kontrast, Leistung und Android NOT RUN mit Begründung im Bericht (nur Texte, kein Test prüft einen geänderten Text). Auf GitHub waren alle vier Checks grün (check und e2e je zweimal).

**Als Nächstes:** auf Zuruf V08 Edition und In-App-Kauf (D-87), vor dem Upload; daneben die Punkte des Eigentümers: Abschwächung im Lektorat prüfen (`docs/LEKTORAT_ABSCHWAECHUNG.md`, D-86), Bilder A35/A36, echtes Gerät; danach nur auf Zuruf der Schritt „Veröffentlichung“ (D-74). Die Pages-Vorschau zeigt 0.7.2 (D-86). Jubiläen und der Meilenstein an Tag 50 kommen nach dem Release (D-76).

## Schnellprüfung

```powershell
npm ci
npm run check
npm run test:e2e
```
