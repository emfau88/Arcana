# GATE_REPORTS

G0 bis G2 sind die Gates des ersten Plans (26.11.2026). Seit der Produktvision V2 (D-38) endet jedes Paket mit einem Paket-Gate **QG-Vxx**; die frühere Härtung G3 ist Bulk V07.5, G4 (Store) gehört seit D-74 zum Schritt „Veröffentlichung“ außerhalb der Pakete. Die Paket-Gates stehen am Ende dieser Datei als Kurzbericht, die vollständigen Nachweise in `PROJECT_STATUS.md`.

---

# Gate G0 — PASS

Datum: 26.11.2026 · Root: `%USERPROFILE%\Documents\PersonalOracle-Web` · Dev-ID: `com.energycrafted.personaloracle.dev`

## Ziel und Anforderungen
S00 isolierter Root, S01 Toolchain und Architektur, S02 Git, Grundgerüst, Tests und ein erster Browserlauf.

## Ergebnis
| ID | Prüfung | Ergebnis | Beleg |
|---|---|---|---|
| S00 | Neuer Root ohne Überschneidung mit dem Altpfad, eigene ID | PASS | `ISOLATION_REPORT.md` |
| S01 | Toolchain (Node 22, JDK 21, SDK 36, Emulator API 36) dokumentiert, Architektur festgelegt | PASS | `ISOLATION_REPORT.md`, `DECISIONS.md` |
| S01 | Reuse-Prüfung | SKIP (bewusst, kein Altzugriff) | `REUSE_MATRIX.md` |
| S02 | Git, Vite/React/TS, Lockfile, Testskripte, Browserlauf | PASS | `package.json`, `package-lock.json` |

Keine Alt-Abhängigkeit. Weiter direkt zu G1 (keine Freigabewartezeit laut Briefing).

---

# Gate G1 — PASS · Freigabe für G2 am 26.11.2026 erteilt (Stil vorläufig, siehe D-22)

Datum: 26.11.2026 · Preview: https://emfau88.github.io/Arcana/ · lokal `npm run build && npm run preview` → http://127.0.0.1:5181/ · APK `android\app\build\outputs\apk\debug\app-debug.apk`

## Ziel und Anforderungen
S03 Designwelt, S04 funktionierender First-Run mit Persistenz, S05 Capacitor Android auf dem Emulator.

## G1-PASS-Kriterien
| Kriterium | Ergebnis | Beleg |
|---|---|---|
| Echter Web-End-to-End-Flow | PASS | E2E 14/14 in 4 Viewports, `TEST_EVIDENCE.md` |
| Echter Android-End-to-End-Flow (Emulator, gebündelt, keine Remote-URL) | PASS | `docs/evidence/android/`, `android-results.json` |
| Keine Crashes | PASS | 0 Page- oder Konsolenfehler im Browser. Android-Lauf vollständig ohne Absturz |
| Stabile Daily-/Grimoire-Daten nach Neustart | PASS | Reload (Browser) und Force-Stop/Kaltstart (Android) zeigen dieselbe Karte und denselben Verlauf |
| Sichtbare stilistische Eigenständigkeit | PASS (Eigentümerurteil offen) | Screenshots, Designentscheidungen unten |
| DE/EN-Belege | PASS | Browser DE 412 px, Browser EN Desktop, Android EN. Sprachwechsel als E2E-Test |
| Liste aller fehlenden P0-Inhalte | PASS | `CONTENT_INVENTORY.md` |
| Keine externe Runtime-Abhängigkeit | PASS | CSP `default-src 'self'`, 0 externe Requests, Android-Flugmodus-Kaltstart |

## Designentscheidungen (zur Freigabe)
- **Welt:** „Nachtobservatorium“. Tiefes Tinten-Violett (#100D1C), Messing- und Goldlinien, feines Papierkorn. Keine generische Esoterik-Optik mit Neon oder Kristallkugeln.
- **Karten:** Eigene geometrische Illustrationen mit Rahmen, Ziffer und Titel als echter Text, damit DE/EN und Schriftgrößen sauber funktionieren. Drei Töne (hell, Dämmerung, Schatten) sorgen für Abwechslung im Deck.
- **Typografie:** Cormorant Garamond für Titel und Deutung, Manrope für UI. Beide lokal eingebunden.
- **Ritual-Gefühl:** Freiwillige Enthüllung mit Kartendrehung. Bei reduzierter Bewegung wird sofort aufgedeckt.
- **Archetypen:** Acht eigene Sigillen. Der Schatten ist als offene Frage formuliert, nie als Urteil.
- **Ehrlichkeit:** Prototyp-Lücken sind im UI markiert („3 von 22 Karten“). Die Deutungen sind als symbolische Perspektive gekennzeichnet.

## Isolation
Neuer Root, eigene ID, keine Änderungen am Altprojekt. Ein Toolchain-Vorfall (npx-Cache) wurde behoben und ist dokumentiert in `ISOLATION_REPORT.md`.

## Offene Punkte / Restrisiken
- Stilurteil des Eigentümers.
- TalkBack manuell und Release-Modus-Build: NOT RUN (G3).
- Langsamer allererster Kaltstart im Emulator (~9 s). Auf einem echten Gerät in G3 messen.
- Name „ARCANA“ ist nicht markenrechtlich geprüft (G4).
- Content-Umfang: 19 Karten und 4 Themen fehlen. Das ist der größte Aufwandsblock.

## Aufwandsschätzung G2/G3 (nach Freigabe)

Schätzung in Agenten-Arbeitssitzungen, ohne Wartezeiten auf den Eigentümer.

| Bulk | Inhalt | Aufwand | Fertig, wenn |
|---|---|---|---|
| 1 | Kartenkunst: 19 Illustrationen im freigegebenen Stil | 2–3 Sitzungen | 22 Karten rendern konsistent, Titel passen in DE/EN bei 100–200 % |
| 2 | Texte: 19 Karten komplett + 4 Themen + 126 Karte×Thema-Botschaften, DE/EN, Redaktion | 3–4 Sitzungen | `validate:content` P0-Stufe ohne Fehler, Stichprobe aller Karten gelesen |
| 3 | S07–S10: Profil-Edit, Datumsgrenzen/Resume, alle Themen im Orakel, Leer- und Fehlerzustände | 2 Sitzungen | PR-01–08 im normalen Flow, E2E und Unit grün, G2-Bericht |
| 4 | G3-Härtung: Q01–Q16, Upgrade-Test, TalkBack, Release-Modus-Testbuild, Messungen | 2 Sitzungen | Matrix vollständig, keine kritischen oder hohen Fehler, reproduzierbarer Kandidat |

Summe etwa 9–11 Sitzungen. Das Hauptrisiko liegt in der Textqualität von Bulk 2. Dort ist ein kurzer Stichproben-Review durch den Eigentümer sinnvoll.

## Nächstes Arbeitspaket / benötigte Freigabe
**Designfreigabe des Eigentümers.** Danach folgt G2 Bulk 1. Bei Ablehnung korrigiere ich gezielt den Stil, ohne Features aufzustocken.

---

# Gate G2 — PASS

Datum: 26.11.2026 · Version 0.2.0 · Preview: https://emfau88.github.io/Arcana/ · lokal `npm run build && npm run preview` → http://127.0.0.1:5181/ · APK `android\app\build\outputs\apk\debug\app-debug.apk` (SHA-256 `f67be5db…cd5b5b9`)

## Ziel und Anforderungen
S06 Content-Produktion (22 Karten, 6 Themen), S07 Onboarding und Profil, S08 robustes Tagesorakel, S09 vollständiges Drei-Karten-Orakel, S10 Grimoire, Einstellungen, Leer- und Fehlerzustände. Auftrag des Eigentümers: Karten vorerst im bisherigen Stil, später austauschbar (D-22). Plan und Bulks: `G2_PLAN.md`.

## Anforderungen PR-01 bis PR-08 im normalen Ablauf
| ID | Anforderung | Ergebnis | Beleg |
|---|---|---|---|
| PR-01 | Erstöffnung: 4 freiwillige Fragen, Themenwahl (6), Überspringen, erste Tageskarte ohne Kauf oder Konto | PASS | E2E „complete flow“, „skipping“, „one question“. Browser 01–04, Android 01–04 |
| PR-02 | 8 Archetypen mit Beschreibung, Stärke, Schatten als Frage, Entwicklung. Antworten und Thema editierbar. Neutral beim Überspringen | PASS | Unit-Tests Scoring (256 Kombinationen). Neu: Archetyp im Profil ansehen, selbst wählen oder offen lassen (D-23). E2E „archetype can be viewed, corrected“. Browser 23–24 |
| PR-03 | Eine Karte pro lokalem Tag, freiwillige Enthüllung, Botschaft, Reflexionsfrage, Ritual. Nach Neustart gleich | PASS | Unit-Tests (Doppeltap, zwei Tabs). Neu: E2E „local midnight“. Android Force-Stop/Kaltstart |
| PR-04 | Drei-Karten-Orakel, 6 Themen, 3 verschiedene Karten, Enthüllung, Deutung je Position, Speichern/Verwerfen, ohne Limit | PASS | Neu: E2E „all six themes“ (DE/EN). Unit „every card in every position“. Browser 12–17, Android 09–12 |
| PR-05 | Grimoire: Sammlung x/22 ohne Doppelzählung, Verlauf, Detail, Notiz. Tageskarte automatisch, Reading nach Speichern | PASS | E2E Flow und Notiz. Browser 07 (leer), 18–20 |
| PR-06 | Vier Hauptbereiche, konsistentes Zurück, keine Sackgassen, Start auf der Tageskarte | PASS | Unit-Tests Router (inkl. Archetyp aus dem Profil). Android Back-Regeln |
| PR-07 | Personalisierung nach Thema und Archetyp. Gespeicherte Readings bleiben unverändert. Symbolische Perspektive gekennzeichnet | PASS | Unit „lens for 8 archetypes“, unveränderliche Readings. Hinweis im UI |
| PR-08 | Flugmodus ohne Konto, DE/EN mit Systemsprache, stabil über Neustart, Datenlöschung mit Bestätigung, keine Tracker | PASS | Android-Flugmodus-Kaltstart. E2E Sprachwechsel und Löschen. 0 externe Requests, CSP |

## G2-PASS-Kriterien
| Kriterium | Ergebnis | Beleg |
|---|---|---|
| PR-01–08 im normalen Flow vollständig | PASS | Tabelle oben |
| Keine Platzhalter | PASS | Prototyp-Hinweise („3 von 22“, Themen-Hinweis) entfernt. Validator prüft Platzhalter |
| Vollständige Content-Validierung | PASS | P0-Stufe 0 Fehler, 0 Warnungen. Inhaltsmatrix 22 × 6 × 2 als Unit-Test |
| Beide Plattformen erfolgreich | PASS | Browser: E2E 19/19 (25 bewusst übersprungen), Nachweis DE/EN. Android: alle Checks PASS |
| Android-Kern offline | PASS | Kaltstart im Flugmodus, App vollständig nutzbar |
| DE/EN | PASS | Browser DE 412 und 320, EN Desktop, Android EN, E2E in beiden Sprachen |
| Kein Konto, Backend oder Tracking | PASS | Kein neuer Netzwerkcode, CSP `default-src 'self'`, 0 externe Requests |
| Keine P1/P2-Funktionen ohne Freigabe | PASS | Nur P0-Umfang. Die manuelle Archetyp-Wahl gehört zu PR-02 (editierbares Profil) und stand im freigegebenen G2-Plan |

## Was in G2 dazukam
- 19 neue Karten mit allen Texten und 4 neue Themen, alles in DE und EN. Insgesamt 132 Karte×Thema-Botschaften je Sprache.
- 19 neue Illustrationen im bisherigen Stil, Deck-Übersicht, Rahmenvorlage und Schutzzonen für spätere Ersatz-Assets.
- Profil: Archetyp ansehen, Fragen erneut beantworten, selbst wählen oder offen lassen.
- Tests für Mitternacht, alle Themen und die gesamte Inhaltsmatrix.

## Offene Punkte / Restrisiken
- Kartenkunst ist vorläufig. Austausch geregelt in `ASSET_LICENSES.md`.
- Die Texte sind automatisch geprüft, ein menschliches Lektorat steht noch aus.
- In der Grimoire-Sammlung sind am Anfang fast alle Karten verdeckt. Eine Hervorhebung oder ein Filter wäre Design-Feinschliff (Backlog).
- Sehr lange Titel (Längenklasse `l`) sind in der kleinen Rasteransicht klein, aber lesbar und ohne Abschneiden.
- TalkBack manuell, Release-Modus-Build, PWA-Offline im Browser: NOT RUN, gehört zu G3.
- Der erste Start nach Neuinstallation dauert im Emulator ~7 s. Auf einem echten Gerät in G3 messen.

## Nächstes Arbeitspaket
Damals geplant: G3 (Härtung: S11 Speicher unter Last und Upgrade, S12 Q01–Q16-Matrix inklusive TalkBack, S13 Release-Modus-Testbuild). Seit der Produktvision V2 folgen stattdessen die Pakete V02 bis V07; G3 steckt in V07.5.

---

# Paket-Gates seit der Produktvision V2

Kurzberichte. Kriterien je Paket: `product/MASTER_ROADMAP_V2.md` §3 und §6. Einzelnachweise, offene Fehler und Messwerte: `PROJECT_STATUS.md`.

## V02 · Tagesorakel abschließen — PASS, freigegeben 26.11.2026

Version 0.2.1 · Pull Request [#2](https://github.com/emfau88/Arcana/pull/2) · Merge `553c5d9` · Tag `v0.2.1`

| Prüfung | Ergebnis |
|---|---|
| Check und E2E | PASS, E2E 19 bestanden, 0 fehlgeschlagen |
| Layout und Kontrast | PASS bei 412 und 360 px (≥ 4,9:1); Grenzfälle B-07 und B-08 offen, nach V03.5 verschoben |
| Leistung | PASS nach D-37 und D-41 (Enthüllung ohne Ruckler, schlechtester Frame 50 ms) |
| Android-Emulator | PASS 13/13, Kaltstart Median 1,95 s (Grenze 3,0 s) |
| Freigabe | Tagesorakel-Screen durch den Eigentümer; B-05 und B-06 danach behoben (D-42) |

## QG-V03 · Fundament und globales Designsystem — PASS mit Ausnahmen (D-52), freigegeben 27.11.2026

Version 0.3.0 · Pull Request [#3](https://github.com/emfau88/Arcana/pull/3) · Merge `2f1e1de` · Tag `v0.3.0`

| Prüfung | Ergebnis |
|---|---|
| Check | PASS, 118 Unit-Tests, Start-JS 132 kB (Grenze 160 kB) |
| E2E | PASS, 20 bestanden |
| Migration | PASS, Android übernimmt einen 0.2.0-Datenbestand, 9/9, jeder Datensatz unverändert |
| Android-Emulator | PASS, Kaltstart 1,58 s, APK 8,1 MB (Grenze 25 MB) |
| Layout | PASS bei 360/390/412 px, DE/EN, 130 % Schrift (B-10 behoben) |
| Kontrast | PASS außer B-07 (Fußzeile auf „Heute“), per Ausnahme nach V04.3 verschoben und dort behoben (D-59) |
| Leistung gegen die Referenz | NOT RUN, per Ausnahme vor QG-V05 (D-52) |

## QG-V04 · Identität und Reise — PASS, freigegeben 27.11.2026 (D-61)

Version 0.4.0 · Pull Request [#4](https://github.com/emfau88/Arcana/pull/4) · Merge `8b2419b` · Tag `v0.4.0` · Pages-Vorschau aktualisiert

| Prüfung | Ergebnis |
|---|---|
| Check | PASS, 199 Unit-Tests, Content-Gate 0 Fehler und 0 Warnungen, Start-JS 139,1 kB |
| E2E | PASS, 27 bestanden, 41 bewusst übersprungen, 0 fehlgeschlagen |
| Kontrast | PASS, kein Lesetext unter 4,5:1 bei 360/390/412 px, DE/EN, 130 % Schrift (B-07 mit Variante B behoben, D-59) |
| Bildbudget | PASS, schwerster Screen 364 KB (Budget 600 KB) |
| Android-Emulator | PASS 15/15, Kaltstart Median 1,49 s, APK 12,8 MB; Enthüllung 56,6–58,8 fps (B-13), Teilen-Export ≤ 1,5 s (B-14) |
| Leistung gegen die Referenz | NOT RUN (D-52: vor QG-V05) |
| Bekannt | Der Tag trägt in Paket, Android-Projekt und App noch die Nummer 0.3.0; behoben mit 0.4.1 |

## 0.4.1 · Textdurchsicht und Design-Korrekturen — PASS, gemergt 27.11.2026 (kein Paket-Gate)

Pull Requests [#5](https://github.com/emfau88/Arcana/pull/5) (D-62) und [#6](https://github.com/emfau88/Arcana/pull/6) (D-63) · Merge `dae2854` · Tag `v0.4.1`

| Prüfung | Ergebnis |
|---|---|
| Check | PASS, 204 Unit-Tests, Content-Gate 0 Fehler und 0 Warnungen, Start-JS 139,5 kB |
| E2E | PASS, 32 bestanden, 44 bewusst übersprungen, 0 fehlgeschlagen; nach zwei späteren CSS-Korrekturen nicht erneut gelaufen |
| Android-Emulator | PASS 13/13 in drei Läufen, Update 0.3.0 → 0.4.1 behält die Daten, Kaltstart 1,55 s und 1,50 s, APK 12,6 MB |
| Kontrast der klebenden Leiste | NOT RUN |
| Leistung gegen die Referenz | NOT RUN (D-52) |

## QG-V05 · Karten, Legungen, Grimoire — PASS mit Ausnahme (D-67), gemergt 28.11.2026 (D-68)

Version 0.5.0 · Pull Request [#8](https://github.com/emfau88/Arcana/pull/8) · Merge `50601a8` · Tag `v0.5.0`

| Prüfung | Ergebnis |
|---|---|
| Check | PASS, 253 Unit-Tests, Content-Gate 0 Fehler und 0 Warnungen, Start-JS 144,7 kB (Grenze 160 kB) |
| E2E | PASS, 51 bestanden, 65 bewusst übersprungen, 0 fehlgeschlagen (alle Specs, Produktions-Build) |
| Kontrast | PASS, jeder Lesetext jedes Screens ≥ Mindestwert: DE 412 (529 Texte), EN 360 (514), DE 390 (515), DE 360 bei 130 % (528), EN 412 bei 130 % (528); je 0 darunter |
| Layout | PASS, in denselben fünf Läufen kein seitliches Scrollen und kein Text außerhalb des Bildschirms (`scripts/evidence.mjs`, alle Screens) |
| Android-Emulator | PASS 13/13, dazu Systemschrift 130 % und 200 % ohne Abschneiden (Sichtprüfung); Kaltstart Median 1,87 s (Grenze 3,0 s; Debug-Build, Rechnerlast ≈ 80 %); APK Debug 14,2 MB, Release 12,9 MB (Grenze 25 MB) |
| TalkBack-Grundcheck | PASS mit Einschränkung: Namen, Lesereihenfolge (Heute, Orakel, Grimoire) und Fokus nach dem Wechsel geprüft, zwei Vorlesefehler unsichtbar behoben (S-61). Durchgang mit echten Wischgesten NOT RUN (per adb auf dem Emulator nicht möglich), folgt von Hand in V07.5 |
| Leistung gegen die Referenz | FAIL mit Ausnahme des Eigentümers (D-67): „Heute“ sichtbar 1.260–1.313 ms (≤ 1.250), Erststart 1.500–1.704 ms (≤ 1.600); FCP, LCP, Übertragung, Bilder, Enthüllung, Leerlauf und Start-JS PASS; B-08 wird spätestens in V07.5 behoben |
| Geschlossener Test | BLOCKED: E11 (App-Name und App-ID), E15 und E17 (Play-Konto, Testgruppe) beim Eigentümer; das Testpaket steht (S-59, `docs/TESTPAKET.md`) |
| Prüfliste „Nachprüfen“ | bleibt für Rückmeldungen offen, wie bei V04 (D-61) |

Nachweise: `docs/visual/evidence/v05-qg-android.webp` (TalkBack, Systemschrift, Flugmodus), `docs/visual/PERFORMANCE.md` „V05“, `docs/visual/perf/v05-qg-ab.json`.

## QG-V06 · Zahlen und Symbole — PASS mit Ausnahme (D-67), gemergt 28.11.2026 (D-72)

Version 0.6.0 (versionCode 7) · Pull Request [#10](https://github.com/emfau88/Arcana/pull/10) · Merge `2c36982` · Tag `v0.6.0`

| Prüfung | Ergebnis |
|---|---|
| Textdurchsicht | PASS: alle 496 Modultexte (`numbers` 216, `angels` 160, `symbols` 120) und die neuen Oberflächentexte in DE und EN gelesen, Bildaussagen gegen Deck v2 geprüft, Verbotslisten ohne Treffer; rund 35 bis 40 Stellen je Sprache geglättet (S-70, `501bf76`) |
| Check | PASS, 330 Unit-Tests, Inhalts-Gate 0 Fehler und 0 Warnungen, Start-JS 147,6 kB (Grenze 160 kB, Stufe +2,9 kB von höchstens +8 kB; das V06-Ziel 146,8 kB entfällt als Prüfgröße, D-71) |
| E2E | PASS, 59 bestanden, 69 bewusst übersprungen, 0 fehlgeschlagen (alle Specs, Produktions-Build, nach der Textdurchsicht) |
| Kontrast | PASS, jeder Lesetext jedes Screens ≥ Mindestwert: DE 412 (1.101 Texte), EN 360 (1.074), DE 390 (1.068), DE 360 bei 130 % (1.074), EN 412 bei 130 % (1.084); je 0 darunter. Zusätzlich „Heute“ mit allen 22 Karten (`scripts/today-showcase.mjs`): DE 412 (629 Texte), DE 360 bei 130 % (628), EN 360 (632), je 0 darunter, knappster Abstand 7,6 % über dem Mindestwert |
| Layout | PASS, in denselben fünf Läufen kein seitliches Scrollen, kein Text außerhalb des Bildschirms, 0 externe Anfragen, Tageskarte nach Neuladen gleich |
| B-16 (DE 320 px bei 130 %, keine Gate-Größe) | 8 Lesetexte unter dem Mindestwert, **dieselben 8 in v0.5.0** im selben Verfahren (Willkommen 4,46, Archetyp-Essenz 3,11 zweimal, Untertitel im Orakel 4,38 statt 4,35, Überschrift im Orakel 2,58 viermal): Der Fehler ist älter als V06. Bleibt offen, Behebung in V07.5 (S-71) |
| Android-Emulator | PASS: `scripts/android-evidence.mjs` 13/13 (Systemschrift 130 % und 200 % ohne Abschneiden, Sichtprüfung), `scripts/android-v06.mjs` 13/13 (fünf Tabs mit Label bei 100, 130 und 200 %, Zurück durch alle Ebenen, Säule und Tagesenergie bei 200 % ohne seitliches Scrollen); Kaltstart Median 1,72 s (1,81 / 1,69 / 1,72 / 1,76 / 1,68 s, Grenze 3,0 s, Debug-Build, kalt gestartet, Rechner nebenher belastet); APK Debug 15,0 MB, Release 13,8 MB unsigniert (Grenze 25 MB). Neue Beobachtung B-18: Bei 200 % Systemschrift wird der Platzhalter im Suchfeld von „Entdecken“ abgeschnitten (S-71) |
| Leistung gegen die Referenz | FAIL mit Ausnahme des Eigentümers (D-67), wie v0.5.0 im selben Lauf: „Heute“ sichtbar 1.238–1.273 ms (≤ 1.250, Runde 1 darüber), Erststart 1.884–1.947 ms (≤ 1.600); FCP, LCP, Übertragung, Bilder, Enthüllung, Leerlauf und Start-JS PASS |
| Schrittgrenze gegen v0.5.0 (+10 %) | PASS: im selben Lauf „Heute“ sichtbar +5,8 / −1,8 / +1,7 %, Erststart +1,4 / −1,3 / +2,2 %, FCP höchstens +3,1 %, LCP +13,5 / −0,8 / +3,2 % (Runde 1 zog V06 ein schwereres Kartenbild, 451 statt 397 KB) |
| TalkBack | NOT RUN in QG-V06 (Grundcheck lief in QG-V05; der Durchgang mit Gesten folgt auf einem echten Gerät in V07.5) |
| Geschlossener Test, Test-Update | BLOCKED: E11 (App-Name und App-ID), E15 und E17 (Play-Konto, Testgruppe) beim Eigentümer |
| Prüfliste „Nachprüfen“ | die neuen Screens aus V06 stehen als Vorschlag zur gesammelten Durchsicht (S-68, S-69) |

Nachweise: `docs/visual/evidence/v06-qg-android.webp` (Systemschrift, Flugmodus, Entdecken, Säule und Tagesenergie bei 200 %), `docs/visual/PERFORMANCE.md` „QG-V06“, `docs/visual/perf/v06-qg-ab.json`.

## QG-V07 · Fertigstellung 1.0 (mit G3) — PASS, gemergt 29.11.2026 (D-81)

Version 0.7.0 (versionCode 8) · Pull Request [#12](https://github.com/emfau88/Arcana/pull/12) · Merge `cd12379` · Tag `v0.7.0`

Umfang: V07.0 Vorlauf aus dem Audit (S-74), V07.1 Teilen J1, J3, J5 (S-77), V07.2 Erinnerung nur Android (S-78), V07.3 Sicherung und Wiederherstellung (S-75), V07.5 Härtung mit den unabhängigen Punkten (S-76), den sichtbaren Punkten Datenschutz, Lizenzen, B-16, B-18 (S-79) und der Leistung auf dem Endstand (S-80). V07.4 Edition und alles zu Google Play gehören zum Schritt „Veröffentlichung“ (D-74).

### Matrix Q01–Q16 (Definition und Zuordnung: `docs/QA_MATRIX.md`)

| ID | Ergebnis | Beleg |
|---|---|---|
| Q01 Isolation und Build | PASS | Eigener Ordner, eigenes Repo, eigene ID `com.energycrafted.personaloracle.dev`; Mirror/Heartvia nicht berührt. `npm run check`: Typecheck, ESLint mit 0 Warnungen, Inhalts-Gate 0 Fehler und 0 Warnungen, 399 Unit-Tests in 47 Dateien, Build, Start-JS 147,0 kB. E2E: 71 bestanden, 77 bewusst übersprungen, 0 fehlgeschlagen (zweiter voller Lauf auf dem Endstand). Im ersten vollen Lauf schlug ein Test einmal fehl (Sprachwechsel und „Alle Daten löschen“ bei 412 px); einzeln, im zweiten vollen Lauf und zwölfmal parallel wiederholt bestand er. Die Ursache wurde nicht erfasst (B-19, Beobachtung). Kein Test abgeschaltet. Der GitHub-Workflow `check` läuft zusätzlich auf dem Pull Request. |
| Q02 Erststart | PASS | E2E Ablauf, Überspringen, offline. Emulator, Debug und Release: `scripts/android-evidence.mjs` ganz PASS (Willkommen, Fragen, Thema, Archetyp, Tageskarte, Orakel, Grimoire, Profil, Neustart, Flugmodus-Kaltstart; `docs/evidence/v07-abschluss/android-debug`, `android-release`) |
| Q03 Profil | PASS | Unit-Tests Archetypen, Profile, Fragebogen v2; E2E offenes Profil, Korrektur von Hand, neue Fragen als Angebot |
| Q04 Tageskarte | PASS | Unit-Tests Orakel, Linse, Tageskarte vor den Texten (F-13), Zeitzonen in drei Zonen und an beiden Umstellungstagen (F-08); E2E neuer Tag um Mitternacht; Emulator Kaltstart mit derselben Karte. Bewusste Grenze: verstellte Geräteuhr (D-78) |
| Q05 Legung | PASS | Unit-Tests Legungen und Orakel; E2E alle sechs Themen, halb aufgedeckte Legung bleibt, Wochenrückblick; Emulator Orakel aufdecken und speichern (Debug und Release) |
| Q06 Grimoire | PASS | Unit-Tests Buch, Tagebuch, Fortschritt; E2E drei Tipps zu jedem Eintrag, langes Tagebuch in Schritten (F-17); nach dem Update 0.2 → 0.7 stehen die alten Einträge im Tagebuch |
| Q07 Speicher | PASS | Unit-Tests Speicher, Migration, Sicherung; E2E alles löschen, Roundtrip sichern → löschen → wiederherstellen, defekte Dateien; Emulator `scripts/android-backup.mjs` 10/10 (1.000 Einträge je Speicher: Vorschau 88 ms, Wiederherstellen 772 ms, Erstellen 89 ms; Screen während des Dialogs zerstört: Datei trotzdem geschrieben) |
| Q08 Inhalt | PASS | Inhalts-Gate mit allen Modul- und Oberflächentexten gegen die Verbotslisten; neue Texte aus V07 (Teilen, Erinnerung, Sicherung, Datenschutz, Lizenzen, Fehler-Screen) in DE und EN ganz gelesen und geglättet |
| Q09 Sprache | PASS | Unit-Tests Router und Texte; E2E Sprachwechsel, Wiederherstellen über Sprachen, Teilen-Bilder in DE und EN (Bildvergleich), Datenschutz und Lizenzen in beiden Sprachen; Mitteilung der Erinnerung in der Sprache der App |
| Q10 Navigation | PASS | E2E fünf Tabs und neue Seiten mit Rückweg zu den Einstellungen (`tests/e2e/about.spec.ts`); Emulator Zurück-Regeln durch alle Ebenen |
| Q11 Barrierefreiheit | PASS mit NOT RUN | Kontrast als Mindestwert je Lesetext: vier Läufe über 38 Screens, DE 412 × 915 (1.096 Texte), EN 360 × 800 (1.083), DE 320 × 640 bei 130 % (1.085), EN 320 × 640 bei 130 % (1.103), jeweils 0 unter dem Mindestwert (`docs/evidence/v07-abschluss/contrast-summary.json`); Tippziele ≥ 48 dp, Namen und Labels auf dem Emulator; Systemschrift 130 % und 200 % ohne Abschneiden (B-18 behoben; *Nachtrag 29.11.2026, D-82: Für 200 % gibt es nur Bilder von „Heute“, `docs/evidence/v07-abschluss/android-release/19-schrift-2_0.webp` und `20-schrift-2_0-gescrollt.webp`; im Browser schneidet die Seite Einstellungen bei 200 % Titel und Umschalter ab. 200 % ist laut Eigentümer kein Ziel*); Pfeiltasten und `alert` (F-15); reduzierte Bewegung. **NOT RUN:** TalkBack mit echten Wischgesten auf einem echten Gerät (prüft der Eigentümer ein anderes Mal, D-76; der Grundcheck lief in QG-V05) |
| Q12 Offline und Datenschutz | PASS | E2E strenge CSP, keine externe Anfrage; Emulator Flugmodus vom Erststart bis zur gespeicherten Legung. Release-APK: keine Internet-Berechtigung, nur `RECEIVE_BOOT_COMPLETED`, `WAKE_LOCK`, `POST_NOTIFICATIONS` (D-79, S-78), `allowBackup=false`, nicht debuggbar. Keine Geheimnisse im Diff (vor dem Push geprüft) |
| Q13 Update | PASS | Emulator: 0.2.0 (Schema 1) mit Daten, darüber der Debug-Build 0.7.0 vom Endstand installiert: Schema 2, jeder alte Datensatz unverändert, neue Speicher leer, dieselbe Tageskarte, Kaltstart ohne zweite Migration, alte Einträge im Tagebuch (`docs/evidence/v07-abschluss/upgrade-0.2-0.7`); Unit-Tests der Migration |
| Q14 Bezahlgrenze | PASS (Billing N/A) | Kostenloser Kern vollständig, keine Shop-Attrappen, keine bezahlten SDKs; Rechte-Adapter getestet. Billing gehört zum Schritt „Veröffentlichung“ (D-74) |
| Q15 Leistung und Geräte | PASS | Siehe „Leistung“ unten; Layout bei 320, 360, 412 px und Desktop (E2E-Projekte), Emulator 412 dp |
| Q16 Release-Build | PASS | Release-APK mit dem lokalen Testschlüssel (S-59): 13,9 MB (13.898.314 Bytes, SHA-256 `c7f5128266f4962928e6671b3b9ea780e6edea43ff7fc4f94b5e186ee02c33f4`), versionName 0.7.0, versionCode 8, nicht debuggbar, kein `server.url`, keine Source-Maps. AAB mit endgültiger ID und Signatur: Schritt „Veröffentlichung“ |

### Leistung gegen die Referenz `03abb3c` (§6)

| Kennzahl | Endstand, drei Läufe im Wechsel, normiert | Grenze | Urteil |
|---|---|---|---|
| Erststart | 1.505 / 1.518 / 1.514 ms (v0.6.0 im selben Lauf 1.925–1.969) | ≤ 1.600 ms | PASS |
| „Heute“ sichtbar | 1.157 / 1.115 / 1.208 ms (v0.6.0 1.119–1.417) | ≤ 1.250 ms | PASS |
| FCP / LCP „Heute“ | 387–554 / 987–1.122 ms | ≤ 900 / ≤ 1.400 ms | PASS |
| Übertragung „Heute“ / davon Bilder | 818 / 452 KB | ≤ 900 / ≤ 600 KB | PASS |
| Enthüllung im Browser (4× CPU), Leerlauf | 59 fps, 0 Ruckler, schlechtester Frame 33 ms; 0 laufende Animationen | ≥ 50 fps, ≤ 2, ≤ 120 ms; 0 | PASS |
| Start-JS | 147,0 kB gzip (v0.6.0: 147,6) | ≤ 160 kB, Stufe ≤ +8 kB | PASS |
| Schrittgrenze gegen v0.6.0 | Erststart −21 bis −24 %, „Heute“ +3,4 / −11,3 / −14,7 %, LCP +0,4 / −6,8 / −13,0 % | ≤ +10 % | PASS |
| Android Release: Kaltstart bis zum ersten Screen | Median 857 ms (1.613 / 846 / 857 / 788 / 972) | ≤ 3,0 s | PASS |
| Android Release: Enthüllung | 58,8 fps, ein Frame über 50 ms (100 ms) | ≥ 50 fps, ≤ 2 Frames > 50 ms, ≤ 120 ms | PASS |
| Android Release: Scrollen mit echten Wischgesten | Läufe 2 und 3: „Heute“ 59,7–60, Symbole 59,7, Archetypen 60, Reise 59,7–60 fps, kein Frame über 50 ms. Lauf 1 direkt nach der Installation: 55,3–60 fps mit einzelnen Frames bis 283 ms | ≥ 50 fps | PASS |
| Android: Teilen-Export | Release Story 506 / 601 ms, Beitrag 102 / 197 ms (online / Flugmodus); Debug Story 804 / 411 ms | ≤ 1,5 s | PASS |
| Android Debug: Kaltstart, Enthüllung | Median 1,36 s; 59,2 fps, ein Frame 83 ms | ≤ 3,0 s; ≥ 50 fps | PASS |
| APK Release | 13,9 MB | ≤ 25 MB | PASS |

Gemessen nach einem Kaltstart des Emulators. Ein Lauf auf dem Emulator, der vorher stundenlang mit 1.000 Einträgen je Speicher gelaufen war, kam im Debug-Build auf 43,9 fps mit einem Frame von 133 ms und auf 1.072 ms für das Story-Bild (`docs/evidence/v07-abschluss/debug-v04-langer-lauf`, als FAIL festgehalten). Nach dem Kaltstart des Emulators waren es mit derselben APK 59,2 fps. Dasselbe Muster ist aus V07.5 bekannt (43 fps nach langem Lauf, 59 fps nach dem Neustart). Die Regel „vor Messungen kalt starten“ gilt weiter (S-80). Einzelheiten: `docs/visual/PERFORMANCE.md` „QG-V07“.

### Weitere Prüfungen

| Prüfung | Ergebnis |
|---|---|
| Teilen J1, J3, J5 | PASS: Weißliste- und Marker-Test je Vorlage, Bildvergleich DE und EN; Emulator Export in 46–459 ms (≤ 1,5 s), auf dem Endstand im Release-Build Story 506 / 601 ms (online / Flugmodus), Beitrag 102 / 197 ms, im Debug-Build Story 804 / 411 ms |
| Erinnerung | PASS: `scripts/android-v07.mjs` 20/20 (Angebot an Reisetag 8, Ablehnen fragt nie erneut, 14 ungenaue Mitteilungen, keine Wecker-Berechtigung, Aus wirkt sofort, echte Mitteilung zugestellt); im Web ausgeblendet (E2E) |
| B-16, B-18 | behoben (S-79), siehe Q11 |
| Prüfliste „Nachprüfen“ | Die neuen Screens aus V07 stehen als Vorschlag zur gesammelten Durchsicht (D-57): Sicherung, Fehler-Screen, Teilen-Bilder, Erinnerung, Datenschutz und Lizenzen, Kontrast auf kleinen Bildschirmen |
| Echtes Gerät | NOT RUN (D-76): TalkBack mit Gesten, Kaltstart, B-11, B-13, Favicon |
| Geschlossener Test, Store | nicht Teil von QG-V07 (D-73, D-74) |

Die Bilder der Nachweise liegen als Auswahl in WebP im Repo, die Ergebnisdateien (JSON) vollständig; die Rohbilder (≈ 170 MB PNG) sind zu groß für das Repo.

Bekannte offene Punkte: siehe `docs/PROJECT_STATUS.md` „Offene Punkte“ und „Bekannte offene Fehler“.

## QG-0.7.1 · Feinschliff (kein Paket-Gate, schlank nach D-83) — PASS, gemergt 29.11.2026 (Pull Request [#14](https://github.com/emfau88/Arcana/pull/14), `baf51fd`, Tag `v0.7.1`, D-84)

Umfang: Bulk 1 (S-81) sowie Bulk 3, 4 und 6 in der schlanken Form (S-82), Bildanfrage A35/A36 aus Bulk 8, Version 0.7.1 (versionCode 9). Der Eigentümer hat mit D-83 nur minimale Tests verlangt; Bulk 2, 5 und 7 sind zurückgestellt.

| Prüfung | Ergebnis |
|---|---|
| `npm run check` | PASS: 402 Unit-Tests in 48 Dateien, Inhalts-Gate 0 Fehler und 0 Warnungen, Start-JS 147,5 kB (≤ 160) |
| E2E | PASS im zweiten vollen Lauf: 73 bestanden, 0 fehlgeschlagen. Im ersten vollen Lauf zwei Zeitfehler auf `desktop-de` (B-20), beide einzeln dreimal bestanden |
| Kontrast (Mindestwert je Lesetext) | PASS: DE 360 × 800 und EN 412 × 915, je 0 Texte unter 4,5 : 1 (`docs/evidence/v071-feinschliff/bulk3-6/contrast-summary.json`); Bulk 1 zusätzlich 360/412 DE/EN |
| Browser, Bulk 3/4/6 | PASS: Willkommen, Einladung zum Geburtsdatum, „Botschaft lesen“, Zahnrad führt zu `#/me/settings`, „Neu auf deiner Reise“ an Tag 2, keine Konsolenfehler (`docs/evidence/v071-feinschliff/bulk3-6/`) |
| Leistung gegen §6 | NOT RUN (D-83): keine Änderung an Bildern, Ladeweg oder Start-Bundle-Aufbau; die Start-JS-Grenze prüft `npm run check` |
| Android-Emulator | NOT RUN (D-83): keine Änderung an der nativen Schicht; `storage.persist()` läuft nur im Web |
| Echtes Gerät | NOT RUN (Eigentümer, Bulk 9) |

## QG-0.7.2 · Lektorat (kein Paket-Gate, schlank nach D-83) — PASS, gemergt 30.11.2026 (Pull Request [#16](https://github.com/emfau88/Arcana/pull/16), `c8fd778`, Tag `v0.7.2`, D-86)

Umfang: Lektorat aller Texte in DE und EN durch Claude (E18, D-85, S-83), 204 Textzeilen (DE 54, EN 150), Version 0.7.2 (versionCode 10). Keine Änderung an Logik, Gestaltung, IDs oder Bildern.

| Prüfung | Ergebnis |
|---|---|
| `npm run check` | PASS: 402 Unit-Tests in 48 Dateien, Inhalts-Gate 0 Fehler und 0 Warnungen, Start-JS 147,6 kB (≤ 160) |
| E2E | NOT RUN: Eine Suche über `tests/` nach allen geänderten Texten fand keinen Treffer; kein Test prüft einen geänderten Text. Auf GitHub Actions im Pull Request PASS (beide e2e-Jobs grün) |
| Kontrast, Screenshots | NOT RUN: Kein Text wurde auf einem engen Screen deutlich länger (größter Zuwachs: ein Wort im Löschdialog des Geburtsdatums) |
| Leistung gegen §6 | NOT RUN (D-83): nur Texte, Start-JS-Grenze prüft `npm run check` |
| Android-Emulator | NOT RUN (D-83): keine Änderung an der nativen Schicht |
| Echtes Gerät | NOT RUN (Eigentümer, Bulk 9) |

Bekannte offene Fehler: B-11, B-19, B-20 (Beobachtungen, unverändert). Geschmacksfragen für den Eigentümer: S-83 „Bewusst gelassen“ und die Prüfliste „Nachprüfen“.

Nachtrag 30.11.2026 (D-86): Der Eigentümer hat den Merge freigegeben. Alle vier GitHub-Checks waren grün, die Pages-Vorschau zeigt 0.7.2 (Lauf 46328586256). Offen bleibt die Frage, ob Aussagen über andere Menschen zu stark abgeschwächt wurden: 14 Stellen, davon 8 als unsicher markiert, in `docs/LEKTORAT_ABSCHWAECHUNG.md`.

## QG-0.9.0 · Mond — PASS mit Hinweisen, gemergt 02.12.2026 (Pull Request [#23](https://github.com/emfau88/Arcana/pull/23), `2b36628`, Tag `v0.9.0`, D-103)

Version 0.9.0 (versionCode 20) · Branch `feature/v09-mond` · Pull Request [#23](https://github.com/emfau88/Arcana/pull/23) · geprüft am 02.12.2026

Umfang: Bulk 0 Designvorschlag (S-95, D-101), Bulk 1 Astronomie (S-96), Bulk 2 Texte `moon` (S-97), Bulk 3 Mondseite (S-98), Bulk 4 Neumond-Intention und Vollmond-Reflexion (S-99), Bulk 5 Rituale, Mond auf „Heute“ und Teilen J6 (S-100). Bulk 6 ist dieses Gate (S-101).

| Prüfung | Ergebnis |
|---|---|
| `npm run check` | PASS: Typecheck, ESLint, Inhalts-Gate 0 Fehler und 0 Warnungen, 495 Unit-Tests in 57 Dateien, Build, Start-JS 150,9 kB (≤ 160; 0.8.1: 150,4) |
| E2E | PASS: 83 bestanden, 89 bewusst übersprungen (je Projekt nur die vorgesehenen Tests), 0 fehlgeschlagen, auf dem Endstand mit allen Kontrast-Korrekturen; darin der Mond-Test in DE und EN mit Vergleichsbild des Teilen-Bildes J6 |
| Kontrast als Mindestwert | PASS: DE 360 × 800 mit 1.486 Texten auf 46 Screens, EN 412 × 915 mit 1.501 Texten auf 46 Screens, je 0 unter dem Mindestwert, jeweils der schlechteste Wert über alle Scrollschritte (`docs/evidence/v09-mond/abschluss/contrast-summary.json`). Vorher behoben, alle mit dem Halo aus D-49, ohne andere Farben oder Flächen: Zeile unter dem Titel der Sternkarte im Grimoire 1,69:1 (**B-22**, seit 0.8.1 auch live), Schrittbeschriftung und Ziffern der leeren Plätze im Orakel 3,88 und 4,26:1 bei 360 px, Datum am Fuß des Mondtors 3,68:1 (neu in 0.9.0), Satz der Enthüllung aus „Ich“ 4,19:1 bei 412 px in EN |
| Leistung gegen `03abb3c` | PASS mit Hinweis, siehe unten |
| Android 16 (eigenes AVD, Pixel-7-Profil, 2 GB) | PASS: Kernablauf 13/13 (Erststart, Fragen, Archetyp, Tageskarte, Orakel, Grimoire, Neustart, Kaltstart im Flugmodus), Schrift 1,3 und 2,0 angesehen, Tippziele und Namen PASS. Kaltstart Debug im Median 1,65 s (≤ 3,0). Randlose Anzeige: nichts unter der Statusleiste (erste Überschrift bei 147 px, Leiste bis 136 px), Tab-Leiste über der Navigationsleiste. Mond auf „Heute“, Zeile öffnet die Mondseite, Mond in der Öffnung des Tors (50 %), Teilen-Bild J6 in 493 ms (≤ 1,5 s) |
| Android 14 (eigenes AVD, WebView 113) | PASS mit Hinweis: Kernablauf 12/13; der eine FAIL ist ein Messartefakt: `#root` gilt in WebView 113 als anklickbar (React hängt seine Ereignisse dort an) und hat keinen Namen. Es ist kein Bedienelement; mit Android 16 tritt es nicht auf. Kaltstart Debug im Median 1,35 s. Randlose Anzeige wie Android 16, alle Mond-Prüfungen PASS, J6 in 882 ms |
| Release-Build | PASS: APK 15,0 MB (15.016.650 Bytes, ≤ 25 MB), SHA-256 `9fde30680bc01825ec97615fcebfee43d73b2245574d9f1709a3a04cd22cfad3`, versionName 0.9.0, versionCode 20, nicht debuggbar, keine Internet-Berechtigung, `allowBackup=false`. Kaltstart mit `am start -W` (Activity gezeichnet) im Median 866 ms aus sechs Läufen (Android 16) |
| Version und Lizenzen | Version 0.9.0 in `package.json`, `src/app/version.ts` und `build.gradle` (versionCode 20). Keine neue Abhängigkeit seit 0.8.1, darum `THIRD_PARTY_LICENSES.md` unverändert. `docs/ASSET_LICENSES.md` um die Bild-Bulks B3, B4, B5, B8 und die Mondwelt A34 ergänzt |
| Store-Texte | vorbereitet in `docs/store/listing-next.json` (Mond und Rituale, Bulk 5); noch nicht hochgeladen |
| Echtes Gerät, TalkBack mit Gesten | NOT RUN (Eigentümer, D-76) |
| Echter Kauf mit Google Play | NOT RUN (V08.6, Eigentümer) |

### Leistung gegen die Referenz `03abb3c` (§6)

Fünf Durchgänge zu je zehn Läufen im Wechsel mit der Referenz und mit v0.8.1, normiert auf die Basiswerte der Referenz (`docs/visual/perf/v09-qg-ab-1.json` bis `-5.json`).

| Durchgang | Erststart 0.9.0 | „Heute“ 0.9.0 | „Heute“ v0.8.1 | FCP / LCP „Heute“ 0.9.0 |
|---|---|---|---|---|
| 1 | 1.545 ms | **1.286 ms** (über 1.250) | 1.156 ms | 537 / 996 ms |
| 2 | 1.556 ms | 1.141 ms | 1.102 ms | 562 / 963 ms |
| 3 | 1.522 ms | 1.207 ms | **1.280 ms** (über 1.250) | 430 / 1.090 ms |
| 4 | 1.538 ms | 1.168 ms | 1.187 ms | 559 / 1.014 ms |
| 5 | 1.542 ms | 1.152 ms | 1.199 ms | 439 / 936 ms |
| Grenze | ≤ 1.600 ms | ≤ 1.250 ms | | ≤ 900 / ≤ 1.400 ms |

Über alle 50 Läufe zusammen: Erststart 1.543 ms (v0.8.1: 1.535), „Heute“ 1.161 ms (v0.8.1: 1.164). Schritt „Heute“ gegen v0.8.1 je Durchgang zwischen −5,8 % und +11,2 %, im Median −1,6 %. **Urteil:** PASS mit Hinweis. Ein Durchgang von fünf lag für 0.9.0 über der Grenze für „Heute“, ein anderer für die Live-Version 0.8.1; das ist Streuung der Messung, keine Verschlechterung. Die Mondzeile kann „Heute“ nicht verzögern: Sie lädt als eigener Baustein von 0,7 kB und erscheint im selben Schritt wie die Tageskarte, ohne Platzhalter.

Einzelmessung (`docs/visual/perf/v09-qg-perf.json`): Übertragung Erststart 676 KB mit 320 KB Bildern, „Heute“ 846 KB mit 443 KB Bildern (≤ 900 / ≤ 600 KB); Enthüllung 56 fps, 1 Ruckler, schlechtester Frame 83 ms (≥ 50 fps, ≤ 2, ≤ 120 ms); Leerlauf 0 laufende Animationen. Start-JS 150,9 kB.

Bekannte offene Fehler: B-11, B-19, B-20 (Beobachtungen, unverändert). B-21 und B-22 sind auf diesem Branch behoben und erreichen die Nutzer mit 0.9.0. Für den Eigentümer zum Ansehen: Zurück-Link auf der Mondseite (S-98), Vignette des Kapitels „Mond“ (S-99), Rituale, Mondzeile und Teilen-Bild J6 (S-100).

Nachtrag 02.12.2026 (D-102, S-102): Auf Wunsch des Eigentümers hat die Mondseite oben ein „Zurück“ wie die anderen Entdecken-Seiten, oben links im Himmel, ohne dass sich etwas anderes verschiebt; die Mondseite gibt ihre Herkunft an Teilen, Tagebuch und Premium weiter. Dabei gefunden und behoben: Der Erklärsatz am Ende der Mondseite lag bei 320 px mit 130 % Schrift über dem hellen Mond bei 2,0:1 (jetzt Zweitfarbe und Halo). Voller Kontrast-Lauf bei 320 px mit 130 % Schrift über alle Screens (gegen den Dev-Server): 1.509 Texte, 0 unter dem Mindestwert. Derselbe Lauf meldete Fehler, die vom Dev-Server kommen (403 und eine React-Warnung nach einer Dateiänderung während des Laufs), und Texte außerhalb des Bildschirms auf zwei Mondschritten und auf „Ich“; auf dem gebauten Stand liegt dort nichts außerhalb (Stichprobe). Der Gegenlauf auf dem gebauten Stand wurde auf Wunsch des Eigentümers abgebrochen (NOT RUN). `npm run check` grün (496 Tests, Start-JS 151,0 kB), E2E voll 83 bestanden, 89 bewusst übersprungen, 0 fehlgeschlagen. Nachweise in `docs/evidence/v09-mond/zurueck/`.

Nachtrag 02.12.2026 (D-103): Der Eigentümer hat den Merge freigegeben; den Gegenlauf des Kontrasts bei 320 px mit 130 % Schrift auf dem gebauten Stand hat er abgewählt (NOT RUN). Gemergt als `2b36628`, Tag `v0.9.0`. Die Pages-Vorschau zeigt 0.9.0 (Lauf 46934571070, dasselbe Start-Bündel wie der lokale Build); Mondseite und „Zurück“ dort geprüft, ohne Seitenfehler und ohne Anfragen nach außen. Signiertes App Bundle und Einreichen: offen, mit eigener Freigabe.

## QG-0.9.1 · Orakel-Muster mit 0.9.1 — PASS mit Hinweis (Pull Request [#28](https://github.com/emfau88/Arcana/pull/28))

Version 0.9.1 (versionCode 21) · Branch `muster/orakel` mit `main` @ `d72a926` (0.9.1: Kaufseite #25, Papier-Klang #26) · geprüft am 02.12.2026 · Freigabe zum Mergen und Einreichen: D-107

Umfang: Orakel-Muster Schritt 1 (S-103, D-104), Schritt 2 „Erst fragen, dann zum Tisch“ (S-104, D-105), Android-Zurück und Premium-Zeilen (S-105, D-106), dazu die schon gemergten Teile von 0.9.1 (S-110, S-111). Schlank geprüft (S-106): der Eigentümer fragte, ob die Prüfungen übertrieben seien; Kontrast nur auf den geänderten Orakel-Screens, Leistung in drei Durchgängen statt fünf.

| Prüfung | Ergebnis |
|---|---|
| `npm run check` | PASS: Typecheck, ESLint, Inhalts-Gate 0 Fehler und 0 Warnungen, 501 Unit-Tests, Build, Bundle-Budgets |
| E2E | PASS: 83 bestanden, 89 bewusst übersprungen, 0 fehlgeschlagen, auf dem Stand mit `main` |
| Kontrast als Mindestwert | PASS auf den geänderten Screens: Orakel DE 360 (128 Texte), EN 360 (128), DE 412 (129) in Schritt 2; Legungsliste mit Premium-Zeilen DE und EN 360 (je 160); je 0 unter dem Mindestwert. Übrige Screens unverändert gegenüber QG-0.9.0, nicht neu gemessen |
| Layout 360/390/412 | PASS: keine Überläufe, Namen auf den Karten nicht abgeschnitten (`scripts/oracle-sample-showcase.mjs`) |
| Leistung gegen `03abb3c` | PASS mit Hinweis, siehe unten |
| Kamerafahrt (neu) | PASS: Android 16 hinunter 58,6 fps, 1 Frame über 50 ms, schlechtester 67 ms; hinauf 57,6 fps, 1, 83 ms. Android 14 hinunter 59,6 fps, 0, 33 ms; hinauf 58,8 fps, 0, 50 ms (Median aus 5 Runden, `scripts/android-oracle-camera.mjs`) |
| Android 16 (`Arcana_API36`) | PASS: Kernablauf 13/13 (`scripts/android-evidence.mjs`), Kaltstart Debug im Median 1,43 s (≤ 3,0); Schrift 1,3 und 2,0 angesehen; Zurück auf dem Orakel 7/7 (`scripts/android-oracle-back.mjs`) |
| Android 14 (`Arcana_API34`, WebView 113) | PASS mit Hinweis: Kernablauf 12/13, der eine FAIL ist wie in QG-0.9.0 `#root` ohne Namen (kein Bedienelement); Kaltstart Debug im Median 1,52 s; Zurück auf dem Orakel 7/7 |
| Gefundener Fehler | behoben: eine nach dem Neustart wiederhergestellte Legung mit aufgedeckter Karte wurde von „Auswahl ändern“ ohne Frage verworfen (seit 0.8.1, S-105); E2E prüft es jetzt |
| Echtes Gerät, TalkBack, echter Kauf | NOT RUN (Eigentümer) |

### Leistung gegen die Referenz `03abb3c` (§6)

Drei Durchgänge zu je zehn Läufen im Wechsel mit der Referenz und mit `main` @ `d72a926` (0.9.1 ohne Muster), normiert auf die Basiswerte der Referenz (`docs/visual/perf/v091-qg-ab-1.json` bis `-3.json`).

| Durchgang | Erststart neu | „Heute“ neu | „Heute“ `main` | FCP / LCP „Heute“ neu |
|---|---|---|---|---|
| 1 | 1.580 ms | **1.342 ms** (über 1.250) | 1.190 ms | 395 / 1.156 ms |
| 2 | 1.547 ms | 1.243 ms | 1.228 ms | 378 / 1.115 ms |
| 3 | 1.561 ms | 1.181 ms | 1.169 ms | 361 / 981 ms |
| Grenze | ≤ 1.600 ms | ≤ 1.250 ms | | ≤ 900 / ≤ 1.400 ms |

Über alle 30 Läufe zusammen: Erststart 1.557 ms (`main` 1.532), „Heute“ 1.229 ms (`main` 1.211), Schritt +1,5 %. **Urteil:** PASS mit Hinweis. Der erste Durchgang lag für „Heute“ über der Grenze; in ihm hatten auch die Referenz (2,4 s) und `main` (3,1 s) Ausreißer, die beiden folgenden lagen darunter und gleichauf mit `main`. Das Start-Bundle ist gleich groß (JS +68 Bytes gzip, CSS −42 Bytes gzip); „Heute“ ändert sich nur in der Größe der Karte. Einzelmessung von Übertragung, Enthüllung und Leerlauf mit `scripts/perf.mjs`: NOT RUN (unverändert gegenüber QG-0.9.0).

### Nachtrag: neues App-Icon (D-108, S-107)

Nach dem Gate kam das neue App-Icon in 0.9.1 (nur Bilddateien und `scripts/export-icon.mjs`, kein Code der App). Schlank geprüft auf Wunsch des Eigentümers: `npm run check` PASS (Typecheck, ESLint, Inhalts-Gate, Unit-Tests, Build, Bundle-Budgets); Android 16 (`Arcana_API36`) Startbildschirm, App-Liste und Startbild angesehen, das Icon ist vollständig zu sehen (`docs/evidence/icon-v2/`). E2E, Android 14 und Leistung: NOT RUN (das Favicon wächst von 8,7 auf 10,0 kB und lädt nicht vor dem ersten Bild).

## QG-KA · Kleine Arkana, Stufe 1 und 2 — PASS mit Hinweis (Übertragung „Heute“ unsichtbar behoben, S-131); Pull Request offen, nicht gemergt

Version bleibt 0.9.3 (versionCode 23, keine neue Version ohne Zuruf) · Branch `feature/ka-kleine-arkana` · geprüft am 05.12.2026 · Umsetzung von D-128, Ergebnis D-129, selbst entschieden S-126 bis S-131; Nachtrag zur Übertragung am selben Tag

Umfang: KA0 bis KA9 aus `docs/product/MINOR_ARCANA_PLAN.md` §5. Offen als Abweichung: Teilen-Bild einer Legung und Favorit auf der Kartenseite (S-129).

| Prüfung | Ergebnis |
|---|---|
| `npm run check` | PASS (Stand nach dem Nachtrag): Typecheck, ESLint, Inhalts-Gate 0 Fehler und 0 Warnungen (darunter die zwölf Module der Kleinen: je Sprache 4 × 154, 4 × 112 und 448 Schlüssel), 534 Unit-Tests in 62 Dateien, Build, Bundle-Budgets. Start-JS 154,5 kB in 11 Dateien (≤ 160; v0.9.3 152,1 kB in 11 Dateien, Schritt +2,4 kB, ≤ +8). Größtes Modul `minor-shadow.de` 17,4 kB gzip (≤ 40). Kein Text und kein gemeinsamer Baustein der Kleinen mehr im Start-JS (geprüft am Build) |
| E2E | PASS, nach dem Nachtrag erneut voll gelaufen: 88 bestanden, 96 bewusst übersprungen, 0 fehlgeschlagen. Vorher im zweiten vollen Lauf ebenso 88 bestanden, 0 fehlgeschlagen; darin die neuen Tests „Legung mit Kleinen gespeichert und nach Neustart geöffnet“, „Legung mit fehlendem Modul“ und „Tag mit einer Kleinen vom Aufdecken bis zum Tagebuch“. Im ersten Lauf schlugen zwei Tests in je zwei Größen fehl, beide an den Tests selbst (Sicherung „neuere Datei“ mit Format 2, das seit KA2 aktuell ist; Tagestest zu früh nach dem Überspringen); korrigiert, S-130 |
| Kontrast als Mindestwert | PASS nach einer Behebung: neue Screens (Legung, Kapitel „Karten“ vor und nach einem Tag mit einer Kleinen, Kartenseite, Suche, Einstellung, „Heute“, Teilen) bei 320 px in DE (207 Texte) und EN (205), je 0 unter dem Mindestwert. Gefunden und behoben: „Entdeckt“ im Kapitel „Karten“ 3,96 : 1 vor dem Fenster der Buchszene, jetzt 5,31 : 1 mit dem Halo der Seite (S-130). `docs/evidence/ka/contrast-ka-*-320.json` |
| Layout 320 / 360 / 412 px, DE und EN | PASS: kein seitliches Scrollen auf den neuen Screens, längste Kartennamen passen in die Plakette (156 von 156). Screenshots `docs/evidence/ka/` |
| Leistung gegen `03abb3c` | Zeiten PASS mit Hinweis; Übertragung „Heute“ mit aufgedeckter Karte zuerst **FAIL** (932 KB, Grenze 900, v0.9.3 ebenso 910 KB), dann unsichtbar behoben: **PASS** mit 781 KB beim größten Bild der Großen und 798 KB beim größten der Kleinen (S-131); siehe unten |
| Android 16 (`Arcana_API36`, kalt gestartet) | PASS: Kernablauf 13/13 (`scripts/android-evidence.mjs`), Kaltstart Debug im Median 1,96 s (≤ 3,0); Kleine Arkana 6/6 (`scripts/android-ka.mjs`): Legung mit dem König der Münzen gelegt, gespeichert, nach Neuladen aus dem Tagebuch geöffnet, Einstellung „Alle 78 Karten“, Tag mit einer Kleinen mit Schlagworten, Botschaft und Frage, „gesammelt“ zählt 78. `docs/evidence/ka/android/` |
| APK-Größe | Debug 23,3 MB, Release unsigniert 21,9 MB (21.883.369 Byte; 0.9.3: 15,0 MB). Keine feste Grenze mehr (D-128) |
| Daten | PASS: gespeicherte Einträge unverändert (D-09, E2E und Unit), Sicherung Format 2, Format 1 bleibt lesbar (Unit), Meilensteine hängen an Reisetagen und verschieben sich nicht |
| Android 14, echtes Gerät, TalkBack, echter Kauf | NOT RUN (nicht verlangt; Premium-Schatten an Tagen mit einer Kleinen per Unit-Render-Test geprüft, ohne Kauf) |

### Leistung gegen die Referenz `03abb3c` (§6)

Drei Durchgänge zu je zehn Läufen, Referenz, v0.9.3 und Endstand Lauf für Lauf im Wechsel (`scripts/perf-ab.mjs`), normiert auf die Basiswerte der Referenz. Dazu einmal `scripts/perf.mjs` auf dem Endstand und, wegen der Übertragung, auch auf v0.9.3. Dateien: `docs/visual/perf/ka-qg-ab-1.json` bis `-3.json`, `ka-qg-perf.json`.

| Durchgang | Erststart neu | „Heute“ neu | „Heute“ v0.9.3 | FCP / LCP „Heute“ neu |
|---|---|---|---|---|
| 1 | 1.572 ms | **1.288 ms** (über 1.250) | 1.230 ms | 399 / 1.143 ms |
| 2 | 1.549 ms | 1.223 ms | 1.230 ms | 536 / 1.162 ms |
| 3 | 1.568 ms | 1.193 ms | 1.167 ms | 370 / 1.063 ms |
| Grenze | ≤ 1.600 ms | ≤ 1.250 ms | | ≤ 900 / ≤ 1.400 ms |

Über alle 30 Läufe zusammen: Erststart 1.549 ms (v0.9.3 1.523), „Heute“ 1.233 ms (v0.9.3 1.198); Schritt +1,7 % und +2,9 % (≤ +10 %). Die Kleinen bringen eine Startdatei mehr (der Bundler legt die Oberflächentexte in einen gemeinsamen Baustein `minor-keys`) und 3,4 kB Start-JS.

| Kennzahl | Endstand | v0.9.3 im selben Verfahren | Grenze | Urteil |
|---|---|---|---|---|
| Übertragung „Heute“, verdeckte Karte | 751 KB, Bilder 347 KB | 746 KB, Bilder 347 KB | ≤ 900 / ≤ 600 KB | PASS |
| Übertragung „Heute“, aufgedeckte Karte | **932 KB**, Bilder 519 KB | **910 KB**, Bilder 503 KB | ≤ 900 / ≤ 600 KB | **FAIL**, wie v0.9.3; behoben im Nachtrag unten |
| Übertragung Erststart | 686 KB, Bilder 320 KB | 680 KB, Bilder 320 KB | – | – |
| Enthüllung (Browser, 4× CPU) | 54 fps, 1 Ruckler, schlechtester Frame 83 ms | 51 fps, 3 Ruckler, 100 ms | ≥ 50 fps, ≤ 2, ≤ 120 ms | PASS |
| Leerlauf nach der Enthüllung | 0 laufende Animationen | 0 | 0 | PASS |

**Urteil:** Zeiten, FCP, LCP, Enthüllung und Leerlauf PASS mit Hinweis; Übertragung FAIL. Nach §6 heißt eine überschrittene absolute Grenze FAIL, bis sie behoben ist oder der Eigentümer eine Ausnahme erteilt. (1) Ein Durchgang von drei lag für „Heute“ über der Grenze; über alle Läufe hält sie, aber der Endstand ist gegenüber v0.9.3 messbar etwa 3 % langsamer, nicht nur Streuung. (2) Die Übertragung von „Heute“ mit aufgedeckter Karte liegt über 900 KB, ebenso bei der Live-Version v0.9.3; sie hängt an der gezogenen Karte, der Anteil der Kleinen sind rund 5 KB. Das ist eine bestehende Überschreitung, keine neue. Sichtbar wurde nichts geändert; mögliche unsichtbare Schritte (den gemeinsamen Baustein vermeiden, Bilder der aufgedeckten Lesung später laden) stehen als Frage an den Eigentümer in `docs/PROJECT_STATUS.md`.

### Nachtrag: Übertragung „Heute“ unsichtbar behoben (S-131)

Auftrag der Sitzung, die den Bau gestartet hat: „Heute“ mit aufgedeckter Karte unsichtbar unter 900 KB bringen, ohne Ausnahme. Nichts Sichtbares wurde geändert: keine Bilder oder Szenen stärker komprimiert oder verkleinert, keine Schriften, Animationen, Texte oder Layout.

**Was die 932 KB waren:** Das Bild der Kartenrückseite (149 KB) wurde auch hinter einer offen liegenden Karte geladen, wo es nie zu sehen ist (die Rückseite ist per `backface-visibility` verdeckt). Dazu kam ein gemeinsamer Baustein `minor-keys` im Start, den der Bundler aus den Hilfsfunktionen der Textmodule und den Oberflächentexten gebildet hatte.

**Was geändert ist:**

1. `src/ui/OracleCard.tsx`: Die Rückseite wird erst geladen, wenn die Karte in dieser Ansicht verdeckt liegt. Die Karte des Tages lädt sie vor der Enthüllung wie bisher, sofort und mit hoher Priorität. Eine Karte, die nur ihre Vorderseite zeigt, lädt sie nie: „Heute“ nach der Enthüllung, Tagebuch, Grimoire. Dreht eine Tageskarte an einem neuen Tag zurück (Mitternacht oder Rückkehr aus dem Hintergrund), ist die Rückseite schon da. Sie wird eine Minute vor Mitternacht geladen und sobald die App in den Hintergrund geht. Vier Unit-Tests in `tests/unit/oracle-card-back.test.tsx`.
2. Die Hilfsfunktionen der Textmodule liegen jetzt in `src/content/modules/minor-tables.ts`, die gemeinsamen Konstanten in `src/domain/types.ts`. Der Baustein `minor-keys` ist nicht mehr im Start, und von den Kleinen liegt nichts mehr im Start, solange „Große Arkana“ gilt.

**Nachweis, dass man nichts sieht:** „Heute“ vor der Enthüllung, danach und nach dem Neuladen, DE, 360 px, dieselbe Karte (Der Tod). Verglichen wurden der Stand vor dem Nachtrag (`034ad80`) und der neue Stand: in allen drei Ansichten 0 abweichende Pixel (`docs/evidence/ka/qgka-today-compare.json`, Screenshots `qgka-today-before-de-360.webp` und `qgka-today-after-de-360.webp`). Keine Fehler im Browser.

| Kennzahl (`scripts/perf.mjs`) | vorher | nachher | Grenze | Urteil |
|---|---|---|---|---|
| „Heute“ aufgedeckt, Zufallskarte | 932 KB, Bilder 519 KB | 691 KB, Bilder 279 KB (Der Tod) | ≤ 900 / ≤ 600 KB | PASS |
| „Heute“ aufgedeckt, größtes Bild der Großen (Die Herrscherin, `--card-at 0.159`) | – | 781 KB, Bilder 370 KB | ≤ 900 / ≤ 600 KB | PASS |
| „Heute“ aufgedeckt, größtes Bild der Kleinen (Königin der Stäbe, 153,7 kB, `--card-at 0.6218 --all-cards`) | – | 798 KB, Bilder 379 KB | ≤ 900 / ≤ 600 KB | PASS |
| „Heute“ verdeckt | 751 KB, Bilder 347 KB | 750 KB, Bilder 347 KB | ≤ 900 / ≤ 600 KB | PASS |
| Erststart | 686 KB | 684 KB | – | – |
| Leerlauf nach der Enthüllung | 0 | 0 | 0 | PASS |

`perf.mjs` kann dafür jetzt eine bestimmte Karte ziehen (`--card-at`) und die Tageskarte aus allen 78 nehmen (`--all-cards`); ohne diese Optionen misst es wie bisher. Dateien: `docs/visual/perf/ka-qg-perf-2.json`, `ka-qg-perf-empress.json`, `ka-qg-perf-wands-queen.json`.

**Zeiten**, ein Durchgang mit zehn Läufen im Wechsel (`docs/visual/perf/ka-qg-ab-4.json`), gepoolt wie oben: Erststart 1.538 ms (vorher 1.549), „Heute“ 1.203 ms (vorher 1.233), FCP und LCP auf „Heute“ 534 und 1.113 ms. Beide Zeiten liegen unter den Grenzen und nicht über dem Stand vor dem Nachtrag. v0.9.3 im selben Durchgang: 1.535 und 1.151 ms. **Die rund 3 % auf „Heute“ gegenüber v0.9.3 sind damit nicht zurückgeholt:** In diesem Durchgang sind es +4,5 %, über die ersten drei Durchgänge waren es +2,9 %. Der Abstand lag also nicht am gemeinsamen Baustein im Start. In Rohwerten waren es vorher wie nachher rund 50 ms; die Ursache ist nicht weiter gesucht.

**Enthüllung**, je drei Mal mit derselben Karte (Der Tod), neu und v0.9.3 im Wechsel (`docs/visual/perf/ka-qg-reveal-ab.json`): neu 49, 52 und 54 fps, je 117 ms schlechtester Frame, 2, 1 und 1 Ruckler; v0.9.3 53, 54 und 56 fps, 117, 117 und 100 ms, 2, 1 und 1 Ruckler. Die Enthüllung selbst ist durch den Nachtrag nicht verändert, denn die verdeckte Karte lädt ihre Rückseite wie bisher. Der schlechteste Frame hängt an der gezogenen Karte; mit der Königin der Stäbe waren es 55 fps, 2 Ruckler und 100 ms. Ein Einzelwert einer Zufallskarte lag bei 133 ms (Der Tod, `ka-qg-perf-2.json`). Bei derselben Karte liegt v0.9.3 gleich auf; die Messung hat nur einen Wert je Lauf und streut.

**Urteil nach dem Nachtrag:** Übertragung PASS. Zeiten, FCP, LCP und Leerlauf PASS mit Hinweis: „Heute“ bleibt etwa 3 bis 5 % hinter v0.9.3. Enthüllung PASS mit Hinweis: Der schlechteste Frame liegt je nach Karte nahe an 120 ms oder darüber, wie bei v0.9.3 mit derselben Karte.

### Kontrolle auf `main` nach dem Merge (05.12.2026)

Eigene Nachkontrolle von `02a04de`, nur geprüft, nichts geändert: **PASS**, kein Fehler in der App, alle Grenzen eingehalten. Neu dabei: das Kapitel „Karten“ mit allen 78 entdeckten Karten bei 4× Drosselung (883 KB beim Öffnen, Grenze 900; Scrollen ohne Ruckler und ohne leere Bilder) und auf dem Emulator. „Heute“ lag im A/B-Durchgang diesmal nicht hinter v0.9.3 (−0,7 %), der Erststart 4 % darüber. Bericht mit allen Zahlen: `docs/audits/KONTROLLE_KA_2026-12-05.md`.

## Nächstes Gate

Kein weiteres Paket-Gate vor 1.0. QG-V07 ist freigegeben und gemergt (D-81, `cd12379`, Tag `v0.7.0`). Der Feinschliff 0.7.1 ist ebenfalls gemergt (D-84, `baf51fd`, Tag `v0.7.1`). Das Lektorat 0.7.2 (D-85) ist ebenfalls gemergt (D-86, `c8fd778`, Tag `v0.7.2`). Danach kommt nur auf Zuruf des Eigentümers der Schritt „Veröffentlichung“ (Name, App-ID, Google-Play-Konto, Store-Eintrag, Edition mit Play Billing; D-73, D-74). Dort wird die Version 1.0.0, mit eigener Prüfung des AAB mit endgültiger ID und Signatur. Jubiläen und der Meilenstein an Tag 50 kommen nach dem Release (D-76), danach 1.1 Mondphasen. Stand 02.12.2026: 0.8.1 ist live, das Paket 0.9.0 Mond (im Plan „1.1 Mond“) hat sein Gate QG-0.9.0 oben und ist gemergt (`2b36628`, Tag `v0.9.0`, D-103); es folgen signiertes App Bundle und Einreichen, nur mit Freigabe des Eigentümers.
