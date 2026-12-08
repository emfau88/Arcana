# MASTER_ROADMAP_V2 · Pakete, Bulks, Aufwand, Release-Umfang

**Stand:** 02.12.2026 (Plan vom 26.11.2026; Fortschritt bis 0.8.1 und Plan für 0.9.0 Mond in §0.1) · **Status:** verbindliche Planungsgrundlage. Umgesetzt wird **nur ein vom Eigentümer freigegebenes Paket**. Jedes Paket endet mit einem Bericht und wartet auf Freigabe. Grundlage: `PRODUCT_VISION_V2.md`, `PRODUCT_SYSTEMS.md`, `PROGRESSION_DESIGN.md`, `CONTENT_MASTERPLAN.md`, `INFORMATION_ARCHITECTURE.md`, `MONETIZATION_CONCEPT.md`. Bilder: `docs/visual/ASSET_REQUESTS.md`.

**Aufwand** in Agenten-Sitzungen (eine Sitzung ≈ ein zusammenhängender Arbeitslauf mit Tests und Bericht). Kalenderzeit hängt zusätzlich an Freigaben, Bildproduktion und Textprüfung durch den Eigentümer.

## 0 · Kurzfassung

| Paket | Version | Inhalt | Sitzungen | Bilder (Bulk) | Abschluss |
|---|---|---|---|---|---|
| **V02** Tagesorakel abschließen | 0.2 | abgeschlossen, Tag `v0.2.1` | 1–2 | B1 (fertig) | Freigabe Tagesorakel, Merge nach `main` |
| **V03** Fundament und globales Designsystem | 0.3 | abgeschlossen, Tag `v0.3.0`: Datenmodell v2, Content-Module, Entitlements, Designsystem auf alle Screens | 3–4 | keine | QG-V03 |
| **V04** Identität und Reise | 0.4 | abgeschlossen, Tag `v0.4.0` (0.4.1 mit Textdurchsicht und Design-Korrekturen, Tag `v0.4.1`): Fragebogen v2, Enthüllung, „Ich“, Linse je Karte, Narrenreise, Meilensteine, Sternkarte, Rückblicke, **teilbare Archetypkarte** | 7–8 | B2 (fertig) | QG-V04, Pages-Vorschau |
| **V05** Karten, Legungen, Grimoire | 0.5 | Kartenvertiefung, Rollen-Legungen, Grimoire als Buch, Tagebuch | 7–8 | B3 | QG-V05 (geschlossener Test seit D-73 am Ende) |
| **V06** Zahlen und Symbole | 0.6 | Entdecken-Tab, Numerologie als **zweite Säule der Identität**, Engelszahlen, Symbol-Lexikon | 6–7 | B4 | QG-V06 |
| **V07** Fertigstellung 1.0 | 0.7 | weitere Teilen-Vorlagen, Erinnerung, **Sicherung und Wiederherstellung**, Härtung (G3) | 4–5 | – | QG-V07 mit G3 |
| **0.7.1** Feinschliff (kein V-Paket, D-82) | 0.7.1 | Befunde der unabhängigen Prüfung vom 29.11.2026: Kontrast, Sprachwechsel, erste Woche, „Ich“, Orakel schmal, Technik, Legungstexte, Lektorat, Icon | 8–11 | neuer Bulk für Icon und Sigillen | QG-0.7.1 |
| **0.7.2** Lektorat (kein V-Paket, D-85) | 0.7.2 | alle Texte DE und EN vollständig gelesen und korrigiert (E18, S-83), keine neuen Inhalte | 1 | – | QG-0.7.2, schlank nach D-83; gemergt `c8fd778`, Tag `v0.7.2` (D-86) |
| **V08** Edition und In-App-Kauf (D-87) | 0.8 | läuft (D-88): Edition-Inhalte, Edition-Seite und Leseproben, Kaufmomente ab der ersten Sitzung, Play Billing als eigenes Plugin | 6–7 | A31 (geliefert) | QG-V08; echter Kauftest im internen Test |
| **Veröffentlichung** (ohne V-Nummer, nur auf Zuruf, D-74) | 1.0 | Name und App-ID, Play-Konto, geschlossener Test falls nötig, Store-Eintrag (G4), Edition mit Play Billing (falls freigegeben) | 1–2, mit Edition ≈ 2 mehr | B5 (A18, A31) | G4 → **öffentlicher Release** |
| **Mond** (im Plan „1.1“, D-100) | 0.9 | geplant seit 02.12.2026: Mondphase, Mondkalender, Deutung, Neumond-Intention, Vollmond-Reflexion, 12 Rituale, Mond auf „Heute“, Teilen J6; Ziel live vor dem Neumond am 07.01.2027 | 3–4 (mit Designvorschlag ≈ 4–5) | B6 (A34, geliefert) | QG-0.9, Update |
| 1.2 | 1.2 | erstes Premium-Deck, visueller PDF-Export, Mondreise, Sanfter Spiegel | 5–7 | B7 | Update |
| 1.3+ | – | spirituelle Themenreisen, weitere Decks, Traumtagebuch, Namenszahlen, Jahreskreis, virtuelle Talismane (Backlog), ggf. Kleine Arkana | offen | offen | nach Marktdaten (G5) |

**Summe bis 1.0: ≈ 31–37 Sitzungen** (nach den Ergänzungen R1–R7, §11). Bei etwa drei Sitzungen pro Woche plus Freigaben und Bildproduktion: **≈ 11–13 Wochen** bis zum öffentlichen Release. Größter Unsicherheitsfaktor: Textproduktion und Prüfung (≈ 1.500 Texte je Sprache).

## 0.1 · Fortschritt (Checkliste)

Wird nach **jedem Bulk** abgehakt (AGENTS.md). `[x]` = erledigt und auf dem Arbeitsbranch gepusht, `[ ]` = offen. Details zu jedem Bulk in §3, Belege in `docs/PROJECT_STATUS.md`.

**Aktuell (29.11.2026):** V02 bis V07 sind abgeschlossen und gemergt (0.7.0 auf `main`, Tag `v0.7.0`, D-81); QG-V05 und QG-V06 PASS mit der Leistungsausnahme D-67, QG-V07 PASS ohne Ausnahme (Pull Request [#12](https://github.com/emfau88/Arcana/pull/12), Merge `cd12379`). Seit dem 29.11.2026 läuft der Feinschliff 0.7.1 aus der unabhängigen Prüfung (D-82). Name, App-ID und alles zu Google Play kommen ganz am Ende als eigener Schritt „Veröffentlichung“ (D-74). Der Verlauf bis 0.7.0 steht in den Abschnitten der Pakete unten und in `docs/archive/PROJECT_STATUS_HISTORY.md`.

Beim **laufenden Paket** sind die Unterpunkte jedes Bulks ausgeklappt (aus „Fertig, wenn“ in §3), in Klammern erledigt/gesamt. Spätere Pakete zeigen nur ihre Bulks; ihre Unterpunkte werden beim Start ausgeklappt.

### V02 · Tagesorakel abschließen (0.2) · Branch `design/visual-overhaul`

- [x] Bulk 1–4 und die acht Abschlusspunkte des Eigentümers (`198130c`)
- [x] Perf-Regression von Enthüllung und „Heute sichtbar“ ohne optische Abstriche behoben (D-37, `198130c`)
- [x] Android-Emulator 13/13 PASS, Kaltstart 1,95 s (`521d17e`)
- [x] Masterplan V2 mit R1–R7 und Konsolidierung gesichert (`bfed77c`)
- [x] Grenzfall B-01 behoben: Enthüllung beim sofortigen Tippen, unsichtbar (D-41)
- [x] Abnahmetests auf dem Endstand: Check, E2E 19/0, Layout, Kontrast ≥ 4,9:1 bei 412/360 px, Perf (offene Grenzfälle B-07, B-08 → V03.5)
- [x] Pull Request nach `main` ([#2](https://github.com/emfau88/Arcana/pull/2))
- [x] **Freigabe des Tagesorakel-Screens durch den Eigentümer** (26.11.2026)
- [x] Merge nach `main` (`553c5d9`), Tag `v0.2.1`, Branch `feature/v03-fundament`
- [x] B-05 (Abstand bei 360 px) und B-06 (Statusleiste Android) behoben (D-42), Android 13/13 PASS

### V03 · Fundament und globales Designsystem (0.3) · Branch `feature/v03-fundament`

- [x] **V03.1 Datenmodell v2 mit Sicherungsformat** (8/8, D-43, D-44)
  - [x] Schema 2: `journal`, `events`, `favorites`, `seen`, kv `personal` und `entitlements`
  - [x] Validatoren mit Standardwerten
  - [x] Migration 1 → 2 additiv und idempotent (Upgrade-Test leer, voll, teilweise defekt)
  - [x] Daten aus 0.2 bit-gleich lesbar
  - [x] Neuere Version in anderem Tab: Verbindung schließen, Hinweis „Neu laden“
  - [x] Sicherungsformat: Typ, Serialisierer, Prüfer, Roundtrip-Test
  - [x] Löschen entfernt alle Stores (E2E)
  - [x] E19 entschieden: Teilen und Datei-Auswahl zuerst
- [x] **V03.2 Abgeleitete Schicht** (7/7, D-45)
  - [x] Reisetag aus allen zählenden Handlungen (Tageskarte, Legung, Tagebuch, Kartenstudium)
  - [x] Kartenbegegnungen und Stufen 0–4, Grimoire-Kopfzahl
  - [x] Meilensteine fest und im Rhythmus, nächster Meilenstein ohne Countdown
  - [x] Randfälle: Zeitzone, Mitternacht, doppelte Tage, defekte Datensätze, Uhr zurückgestellt
  - [x] Monoton über 1.000 Zufallsfolgen, 0.2-Bestand mit 40 Tagen, ≤ 30 ms bei 1.000 Tagen
  - [x] Keine Zähler gespeichert
  - [x] Nebenbei behoben: Plakette stand einen Tag zu weit, wenn heute nur eine Legung gespeichert war
- [x] **V03.3 Content-Module** (5/5, D-46)
  - [x] Inhalte in Module aufteilen, je Sprache dynamisch laden (erstes Modul `identity` mit dem Fragebogen; `core` bleibt statisch)
  - [x] Validator je Modul meldet fehlende DE/EN-Texte, unbekannte Schlüssel, Verbotslisten, Abwechslung
  - [x] Bundle-Report im Build (`scripts/bundle-report.mjs`, bricht bei Überschreitung ab)
  - [x] Start-JS ≤ 160 KB gzip (132 kB; Modul `identity` 0,6 kB je Sprache, Grenze 40 kB)
  - [x] Offline: Fragebogen ohne Netz nach dem Start (E2E im Flugmodus); fehlende Sprache meldet sich klar und ändert nichts
- [x] **V03.4 Entitlements** (3/3, D-48)
  - [x] `has(right)`, `CoreOnlyProvider`, `TestProvider` (Rechte `core.*`, `edition.*`, `deck.<id>`; im UI nur `useApp().has`)
  - [x] Unit-Tests (Provider, gespeicherter Cache schaltet nichts frei, Store mit TestProvider)
  - [x] Kein UI-Element liest den Kaufstatus direkt (ESLint-Regel für `features/` und `ui/`, mit Test belegt)
- [x] **V03.5 Globales Designsystem** (2/4, zwei Punkte per Eigentümer-Ausnahme verschoben, D-52)
  - [x] V02-Bausteine auf Orakel, Grimoire, Profil, Onboarding, Einstellungen (Flanken-Überschriften, gedämpfte Nachtwelt, D-50); Tageskarte zu 90 % (D-51)
  - [x] Screenshot-Review 360/390/412, DE/EN, 130 % Schrift, keine Überläufe (Desktop kein Kriterium, D-52; Orakel-Positionen bei 130 % behoben, B-10)
  - [x] Mindestkontrast ≥ 4,5:1 für jeden Lesetext: alle Screens außer „Heute“ erfüllt; B-07 (Fußzeile über den Lilien) → **V04.3** (D-49, D-52), dort mit Variante B behoben (D-59)
  - [ ] Absolute Perf-Grenzen: B-08 unsichtbar verbessert (normiert ≈ 1.168 ms, D-50); Messung gegen die Referenz → **vor QG-V05** (D-52). Android-Kaltstart 1,58 s ≤ 3,0 s
- [x] **QG-V03** (3/3, mit den Ausnahmen aus D-52)
  - [x] `npm run check` (118 Unit-Tests, Build im Budget) und alle E2E grün (20 bestanden)
  - [x] Android-Debug-Build 0.3.0 startet und migriert einen 0.2.0-Datenbestand: 9/9 PASS, jeder Datensatz unverändert (`scripts/android-migration.mjs`)
  - [x] Pull Request [#3](https://github.com/emfau88/Arcana/pull/3), Freigabe (27.11.2026), Merge `2f1e1de`, Tag `v0.3.0`

### V04 · Identität und Reise (0.4) · Branch `feature/v04-identitaet` · gemergt, Tag `v0.4.0`

- [x] V04.1 Fragebogen v2 (E9) (6/6, D-53)
  - [x] 7 Fragen, Punktmodell +2/+1, die ersten vier unverändert; Texte DE/EN
  - [x] Haupt- und Ergänzungsarchetyp: Ergänzung bei höchstens 1 Punkt Abstand ab 4 Antworten statt 60 % (D-53, S-01), `questionnaireVersion`, `scores`
  - [x] Balance-Test über alle 16.384 Kombinationen: Haupt 11,3–14,2 %, Ergänzung 65,6 % (ohne 34,4 %), alle 56 Paare erreichbar
  - [x] Ablauf ≤ 75 s: gemessene App-Zeit 2,7 s + 7 × 8 s Lesezeit = 58,7 s (E2E)
  - [x] Bestehende Profile bleiben gültig, Angebot zum Neubestimmen im Profil, kein Zwang (E9, Unit + E2E)
  - [x] Prüfskripte (Evidence, Perf, Showcase, Android) beantworten die Fragen bis zur Themenwahl statt fest vier, damit sie gegen die Referenz und gegen V04 laufen
- [x] V04.2 Enthüllung und Profil (6/6)
  - [x] „Warum?“ als Rechnung: eigene Antworten mit +2/+1, Summen in der Rangfolge der Regel, Grund für (keine) zweite Stimme; stimmt für alle 16.384 Kombinationen mit dem Ergebnis überein (Unit)
  - [x] Ausführliche Profile DE/EN im Modul `archetypes`: Beschreibung 120–180 Wörter, 3 Stärken, Schattenfragen, Entwicklung, Reflexionsfragen, Enthüllungssatz, Text als zweite Stimme (Edition-Texte erst mit Billing, S-15)
  - [x] Resonanz je Archetyp (3 Karten, 3 Symbole) geprüft: jede Karte zugeordnet, nur Tod und Stern doppelt (S-12)
  - [x] Porträt-Enthüllung (4,3 s, überspringbar, reduziert statisch: Knopf nach ≤ 800 ms, E2E) und „Warum?“-Ansicht (8 Summen, 7 Antworten, E2E) als Vorschlag (D-57, S-17)
  - [x] Alle acht Archetypen lesbar: Bibliothek im Grimoire und auf „Ich“, eigener Archetyp und zweite Stimme markiert (E2E)
  - [x] Enthüllung ≥ 50 fps auf dem Referenz-Emulator: nach S-31 56,6–58,8 fps in 7 von 7 Läufen (kalt gestarteter Emulator); vorher 52,4–58,0 fps mit zwei langen Frames beim Wechsel. Ein langer Frame beim Bildschirmwechsel bleibt wie bei jedem Wechsel auf einen bildreichen Screen (B-13, echtes Gerät in V07.5)
- [x] V04.3 Heute erweitert (inkl. B-07 Kontrast der Fußzeile, nach Wahl einer sichtbaren Lösung, D-49) (5/5)
  - [x] Linse je Archetyp × Karte: 176 Sätze DE/EN im Modul `identity`, Content-Gate (ein Satz, 12–28 Wörter, abwechslungsreiche Anfänge)
  - [x] Ergänzungslinse jeden dritten Reisetag, Varianten-Index und Ergänzung im Datensatz; frühere Tageskarten zeigen ihren alten Text (D-09, Unit, S-11)
  - [x] Hinweis-Logik A6: höchstens ein Hinweis pro Tag, Meilenstein vor Kartenstufe vor Welt, nur für vorhandene Inhalte (Unit, S-11)
  - [x] B-07 Kontrast der Fußzeile: Varianten A (Lilien dunkler), B (Panel), C (Ecken beim Scrollen ausblenden) als Screenshots bei 100 % und 130 % Schrift; nur B besteht beide (`visual/evidence/v04-b07-varianten.webp`)
  - [x] B-07: gewählte Variante einbauen: B, Panel unter der Fußzeile (D-59); kein Lesetext unter 4,5:1 (`visual/evidence/v04-b07-panel-de-360.webp`)
- [x] V04.4 Narrenreise und Meilensteine (5/5, D-54)
  - [x] 63 Stationen, 9 Wegeinführungen, 4 Rundenabschlüsse, 20 Meilensteintexte DE/EN im Modul `journey`
  - [x] Tabellen-Test Reisetag 1–400: genau eine Station, richtige Wegeinführung, Rundenabschluss und Meilensteintext
  - [x] Content-Gate: keine Druckwörter, kein Countdown
  - [x] Reisetexte: Eigentümer 27.11.2026 „nach eigenem Ermessen“, Feinschliff im Lektorat (S-02)
  - [x] Meilenstein-Moment auf „Heute“ und „Neu“-Markierungen im Grimoire als Vorschlag (D-57, S-20; E2E: „Neu“ verschwindet nach dem Öffnen)
- [x] V04.5 Sternkarte und Rückblicke (5/5)
  - [x] Wochen- und Monatsrückblick aus eigenen Daten über Reisetage; mit 0, 1 und 30 Einträgen ohne Lücken (Unit)
  - [x] 40 Rückblick-Bausteine DE/EN im Modul `journey`, deterministisch gewählt, Platzhalter geprüft
  - [x] Archetyp-Kapitel I–IV und Kapitel „Zwei Stimmen“ (8 × 5 je Sprache, 150–250 Wörter) im Modul `chapters` (S-13)
  - [x] Sternkarte (SVG auf A19) mit Liste als Textalternative; 400 Tage beim Scrollen mit 4× CPU-Drosselung: Median 16,7 ms, p95 16,8 ms, Maximum 16,8 ms Abstand zwischen Frames, also jeder Frame im 60-Hz-Takt (16,7 ms), kein ausgelassener Frame
  - [x] Rückblick- und Kapitelansicht als Vorschlag (D-57, S-26; E2E: Wochenrückblick zitiert die eigene Notiz, zeigt 7 Karten)
- [x] V04.6 „Ich“ und Gestaltung (5/5)
  - [x] Profil wird „Ich“: Archetyp, zweite Stimme, Wahl von Hand, Profil, Bibliothek, Teilen; Einstellungen auf eigener Unterseite (S-18); Zahlen-Säule erst in V06
  - [x] Welten A05 (Ich, Enthüllung, abgedunkelt bei „Warum?“ und Teilen), A06 (Willkommen, Fragen, abgedunkelt, S-27), A19 (Reise, Rückblick, Kapitel)
  - [x] Bildbudget ≤ 600 KB je Screen: schwerster Screen 364 KB
  - [x] Erste Sitzung bis zur Karte ≤ 90 s (E2E-Pfad, Fragebogen 58,7 s); Kontrast aller Lesetexte ≥ 4,5:1 bei 360/390/412 px DE/EN und 130 % Schrift (B-07 behoben, D-59)
  - [x] Freigabe durch den Eigentümer mit dem Merge (27.11.2026, D-61); die Prüfliste „Nachprüfen“ in `SELF_DECISIONS.md` bleibt für Rückmeldungen
- [x] V04.7 Teilen-Kern und Archetypkarte (E20) (6/6)
  - [x] `ShareModel` ohne private Felder: Typ-Test schlägt fehl, sobald Antworten, Scores, Notizen oder Geburtsdatum hinzukommen; Schlüssel-Whitelist zur Laufzeit (Unit)
  - [x] Vorlage J2 in Story 1080 × 1920 und Feed 1080 × 1350: alle acht Archetypen DE/EN passen, Branding ≤ 6 %, Text ≥ 4,5:1 auf undurchsichtiger Fläche (Unit)
  - [x] Canvas-Renderer mit den gebündelten Schriften, System-Teilen: Capacitor Share mit Datei aus dem App-Cache, Web Share mit Datei, Download als Ersatz (S-16)
  - [x] Einstieg aus Enthüllung und „Ich“ als Vorschlag (D-57); Vorschau als Data-URL bei strenger CSP (S-24); Bildvergleichstest je Sprache (S-28); im Browser Story 75–312 ms, Feed ≈ 50 ms
  - [x] Teilen-Blatt des Systems öffnet sich offline mit der Bilddatei (Emulator, 8 von 8 Läufen; geschlossen ohne Ziel, nichts geteilt)
  - [x] Export ≤ 1,5 s auf dem Referenz-Emulator: nach S-30 (PNG-Kodierung im Worker) in 7 von 7 Läufen, Story 0,23–0,64 s, Beitrag 0,09–0,14 s, auch direkt nach dem Fragebogen und offline nach dem Kaltstart; vorher in 4 von 19 Läufen ≈ 13,3 s (B-14)
- [x] QG-V04, Pages-Vorschau, Freigabe, Tag `v0.4.0`: freigegeben und gemergt (27.11.2026, `8b2419b`), Tag `v0.4.0`, Pages-Vorschau automatisch aus `main` gebaut und geprüft (D-61)

### V05 · Karten, Legungen, Grimoire (0.5)

- [x] V05.1 Kartenseite und Vertiefung (5/5)
  - [x] Logik: Stufen 0–4 aus Begegnungen und Studium, Ebenen kumulativ, Studium in zwei Teilen (`src/domain/study.ts`; jede Stufe in ≤ 2 Sitzungen, ungespeicherte Legungen zählen nicht, Unit)
  - [x] Texte: Modul `cards-deep`, 22 Karten × 15 Texte in DE und EN, in drei Gruppen gegen die Bilder geschrieben; Content-Gate mit Verbotsliste für Zukunftsversprechen (S-43, S-44)
  - [x] A4 wechselnde Reflexion und Ritual auf „Heute“: Variante aus den Begegnungstagen, im Datensatz gespeichert; 66 simulierte Tage ohne gleiche Kombination in 21 Tagen (Unit, S-45)
  - [x] Kartenseite, Teil 1: Stufe als Mondphase und alle offenen Ebenen kumulativ, nichts Gesperrtes sichtbar (E2E Stufe 2 und 4 in DE und EN, Browser 412/360 px, Android-Emulator, S-53)
  - [x] Kartenseite, Teil 2: Studium in zwei Teilen auf der Kartenseite, „Gelesen“ genügt, Antwort freiwillig als Tagebucheintrag; Studium öffnet Stufe 2 und 3, eine Antwort Stufe 4, übersteht Neustart (E2E DE und EN, Android-Emulator, S-54)
- [x] V05.2 Rollen-Legungen (4/4)
  - [x] Engine: Rollen R1–R8 und sieben Legungen (Drei Karten, Licht und Schatten, Neuanfang, Rückblick auf Woche und Monat; Zwei Wege und Verbindung nur mit `edition.spreads`); Legung und Rollen im Datensatz, die klassische Legung bleibt unverändert (`src/domain/spreads.ts`, S-46, S-47)
  - [x] Texte: Modul `spreads` mit 72 Rahmentexten je Sprache; Content-Gate ohne Ergebnis-Positionen, Zukunftsversprechen und Aussagen über andere (S-46)
  - [x] Matrix-Test: 10.000 gezogene Legungen je Sprache über alle Themen ohne Lücke; alte Legungen werden unverändert angezeigt (Unit, E2E)
  - [x] Auswahl und Anzeige im Orakel mit V05.6, dabei B-12 (S-58)
- [x] V05.3 Grimoire als Buch (3/3)
  - [x] Buch: Einband (A15) in der Bibliothek (A04), Inhalt auf Pergament (A30) mit Vignetten (A23–A29), Kapitel I–V nur soweit gebaut (Karten, Archetypen, Tagebuch, Rituale, Reise), Kapitelanfänge, Leerzustände, „Neu“ für neue Kartenstufen; jeder gespeicherte Eintrag in ≤ 3 Taps (E2E DE und EN, Browser 412/360/320 px, Android-Emulator, S-55)
  - [x] Design-Plan Punkt 7: im Kapitel Karten nur Entdecktes, der Rest als eine ruhige Zeile (D-63, S-55)
  - [x] Sternkarte als drei Ringe im Kapitel Reise (D-64, Punkt 6, Variante A): Spirale nach innen, Wegenden größer, heutiger Stern leuchtet, Ziffer nur am gewählten Stern, Antippen nennt Karte, Weg und Stand, Liste bleibt Textalternative; 400 Tage beim Scrollen ≤ 16,8 ms je Frame (E2E, Browser 412/360 px, Android-Emulator, S-56)
- [x] V05.4 Tagebuch und Suche (4/4)
  - [x] Logik: Tagebuch als Chronik aus Tageskarten, Legungen und eigenen Einträgen; Filter nur für vorhandene Arten, nach Karte und „nur mit eigenen Worten“ (`src/domain/journal.ts`, S-48)
  - [x] Lokale Suche ohne Groß- und Kleinschreibung, Akzente und ß: 1.000 Einträge mit Index-Aufbau rund 9 ms ≤ 50 ms (Unit)
  - [x] Einzelne Einträge löschen: Worte weg, Tag und Kartenstufe bleiben (S-49); Schreiben, Bearbeiten, Löschen und Studium im Store, übersteht einen Neustart (Unit mit IndexedDB)
  - [x] Tagebuch-Screen im Grimoire-Buch: freier Eintrag, Suche, Filter, „Nur mit eigenen Worten“ und Löschdialog (E2E DE und EN, Android-Emulator, S-55)
- [x] V05.5 Kartenrücken (E10 entschieden, D-66: Tag 2, 5 und 10; Gestaltung der Auswahl als Vorschlag in der Prüfliste, S-52)
  - [x] Freischaltung aus dem Reisetag abgeleitet, Wahl in `Settings.cardBack`, übersteht Neustart und Sicherung (Unit, E2E)
  - [x] Auswahl in den Einstellungen, nur freigeschaltete Rücken, kein Kaufangebot, nichts Gesperrtes sichtbar
  - [x] Rücken wechselt auf „Heute“, im Orakel und in der Sammlung; Meilenstein-Moment nennt den Rücken (Browser 412/360 px, Android-Emulator)
- [x] Design-Plan Punkt 5 (D-64, Variante B, kleine Korrektur): Auf der Enthüllung entfällt der doppelte Aufklapper „So entsteht dein Archetyp“; alles andere bleibt (E2E, Android-Emulator, S-57)
- [ ] V05.6 Orakel-Gestaltung und Testpaket (E11, E15, E17) (3/4)
  - [x] Orakel als Bühne (Design-Plan Punkt 2, Variante A): Sternwarte A03, Karten in einer Reihe am Tisch, Themen als eine Zeile, Hauptaktion unten; jeder Lesetext ≥ 4,5 : 1 bei 412/360/320 px, DE/EN, 130 % (Browser, Android-Emulator, S-58)
  - [x] Auswahl und Anzeige der Legungen aus V05.2 im Orakel: nur erlaubte Legungen, Edition unsichtbar, Rückblick ab Tag 7 mit offener Fadenkarte, Fragen je Position; B-12 behoben, Kopfzeilen bei 130 % Schrift auf einer Linie (E2E DE und EN, Android-Emulator, S-58)
  - [x] Release-Build mit Testsignatur und Testanleitung: Version 0.5.0, eigener Testschlüssel nur lokal, Entwicklungs-ID, Rauchtest Emulator 9/9 (`docs/TESTPAKET.md`, S-59)
  - [ ] App-Name und App-ID final (E11); geschlossener Test kann starten (Freigabe E11, E15, E17): **verschoben in den Schritt „Veröffentlichung“ (D-73, D-74)**
- [ ] QG-V05, geschlossener Test, Tag `v0.5.0` (3/4)
  - [x] Leistungsmessung gegen die Referenz `03abb3c` mit den absoluten Obergrenzen aus §6, zusammen mit B-08 (D-52). **Gemessen 28.11.2026, FAIL mit Ausnahme des Eigentümers (D-67), Behebung spätestens V07.5:** „Heute“ sichtbar normiert 1.260–1.313 ms (≤ 1.250), Erststart 1.500–1.704 ms (≤ 1.600, zwei von drei Runden darüber); FCP, LCP, Übertragung, Bilder, Enthüllung, Leerlauf, Start-JS und APK PASS; Android-Kaltstart NOT RUN. 560-px-Karten versucht, ohne Gewinn, zurückgenommen (S-60). Optionen mit Aufwand in `docs/visual/PERFORMANCE.md` „V05“
  - [x] TalkBack-Grundcheck auf dem Emulator (TalkBack 16, `emulator-5554`, Einstellungen danach zurückgesetzt): TalkBack läuft mit der App ohne Absturz, alle bedienbaren Elemente haben Namen, die Lesereihenfolge auf „Heute“, im Orakel und im Grimoire ist logisch (Bedienungshilfen-Baum per uiautomator bei laufendem TalkBack), nach jedem Wechsel liegt der Fokus auf der Überschrift; zwei Vorlesefehler gefunden und unsichtbar behoben (Schlagworte und Kartennummer, S-61). **NOT RUN:** der Durchgang mit echten Wischgesten und Doppeltipp, weil TalkBack per adb eingespielte Gesten auf dem Emulator nicht als Gesten erkennt (ein Antippen löst direkt aus, die Tastaturnavigation erreicht nur die Tab-Leiste, auch in den Systemeinstellungen unzuverlässig); folgt von Hand auf einem echten Gerät in V07.5
  - [x] Check, alle E2E, Kontrast, Layout, DE/EN und Android auf dem Endstand; Pull Request nach `main`, Freigabe und Merge durch den Eigentümer, Tag `v0.5.0`. **Gemergt 28.11.2026** (Pull Request [#8](https://github.com/emfau88/Arcana/pull/8), `50601a8`, Tag `v0.5.0`, D-68). **Geprüft, PASS:** Check 253 Unit-Tests, E2E 51 bestanden und 0 fehlgeschlagen, Kontrast und Layout in fünf Läufen (DE 412, EN 360, DE 390, DE 360 und EN 412 bei 130 %) je 0 Verstöße, Android-Emulator 13/13, Kaltstart 1,87 s; Merge vom Eigentümer genannt (D-67), Gate-Bericht `docs/GATE_REPORTS.md` „QG-V05“
  - [ ] Version 0.5 im geschlossenen Test (nur nach Freigabe): verschoben in den Schritt „Veröffentlichung“ (D-73, D-74)

### V06 · Zahlen und Symbole (0.6)

Umsetzungsplan: `docs/V06_PLAN.md` (S-62, 28.11.2026), Branch `feature/v06-zahlen`. **Gemergt 28.11.2026** (Pull Request [#10](https://github.com/emfau88/Arcana/pull/10), `2c36982`, Tag `v0.6.0`, D-72); gestartet am 28.11.2026 auf Zuruf des Eigentümers (D-69; E8 fünf Tabs und Ex Libris in V06.6 entschieden). Schritt 0 erledigt: Symbolliste gegen die Kartenbilder (S-64), B4 exportiert (S-63). Schritt 1 erledigt: Numerologie als Logik (30 Rechenfälle) und Modul `numbers` mit 194 Texten je Sprache (S-65); die Screens folgen mit Schritt 4 und 5. Schritt 2 erledigt: Engelszahlen als Logik (Eigenschaftstest über jede Eingabe) und Modul `angels` mit 160 Texten je Sprache (S-66). Schritt 3 erledigt: Symbol-Lexikon mit abgeleiteter Entdeckung und Modul `symbols` mit 120 Texten je Sprache, Verweise im Inhalts-Gate geprüft (S-67). Schritt 4 erledigt: Entdecken-Tab mit Suche, Zahlen mit Rechenweg und Geburtsdatum unter „Ich“, Engelszahlen mit Begegnungen, Symbol-Lexikon mit den Bildern aus B4; Kontrast in vier Größen ohne Verstoß, Android 8/8 (S-68). Nebenbei B-15 im Orakel behoben. Schritt 5 erledigt: zweite Säule auf „Ich“, Tagesenergie mit Tageszahl auf „Heute“, Lebenskarte auf ihrer Kartenseite, Ex Libris und die Kapitel Symbole und Zahlen im Grimoire, Lebenszahl zum Teilen; Welt-Einführungen und „Dein Symbol“ als Meilensteine sichtbar; Kontrast in vier Größen ohne Verstoß aus V06, dabei B-17 gefunden (älterer Kontrastfehler auf „Heute“, kaum sichtbar behoben, D-70); Android 13/13; Start-JS 147,6 kB, V06-Ziel um 0,8 kB verfehlt, Budget hält (S-69). Schritt 6 erledigt: Textdurchsicht in DE und EN (S-70), das V06-Ziel für das Start-JS entfällt als Prüfgröße (D-71), Version 0.6.0, **QG-V06 PASS mit Ausnahme D-67** (`docs/GATE_REPORTS.md`), Pull Request [#10](https://github.com/emfau88/Arcana/pull/10) gemergt (D-72); B-16 ist älter als V06 und geht mit B-18 an V07.5 (S-71).

- [x] V06.1 Entdecken-Tab (E8): fünf Tabs mit Label auch bei 320 px und 130 % Schrift, Hub mit Suche, Routen mit Herkunft; Android-Zurück im Emulator geprüft (S-68)
- [x] V06.2 Numerologie: Rechnen, Texte, Geburtsdatum, Rechenweg und Zahlseiten (S-65, S-68), Tageszahl in „Heute“ als Tagesenergie (S-69)
- [x] V06.3 Engelszahlen: Eingabe, 22 kuratierte und zusammengesetzte Deutungen, Begegnung mit Ort, Favoriten (S-66, S-68)
- [x] V06.4 Symbol-Lexikon: 24 Symbole mit Bild und Kartenverweisen, Nachschlagen nie gesperrt (E2E, S-67, S-68)
- [x] V06.5 Gestaltung: A32 als Welt, A33 als Symbolbilder, Medaillons im Code; Kontrast 0 Verstöße in vier Größen (S-68)
- [x] V06.6 Zweite Säule verbinden: Zahlen-Säule auf „Ich“ mit Lebenskarte, Archetyp und Zahl, Jahreskarte; Gleichklang in „Heute“ nur ohne anderen Hinweis; Kapitel Zahlen und Symbole; Einladung statt Lücke (E2E); Lebenszahl teilen ohne Geburtsdatum (Typ-Test); Ex Libris (S-69)
- [x] QG-V06 und Tag `v0.6.0`: QG-V06 PASS mit Ausnahme D-67, **gemergt 28.11.2026** (Pull Request [#10](https://github.com/emfau88/Arcana/pull/10), `2c36982`, Tag `v0.6.0`, D-72). Das Test-Update an den geschlossenen Test gehört seit D-73 und D-74 zum Schritt „Veröffentlichung“ und steht dort

### V07 · Fertigstellung 1.0

- [x] V07.0 Vorlauf aus dem Audit (D-76, S-74), erledigt 29.11.2026
  - [x] F-02 Meilenstein-Liste nennt nur Gebautes
  - [x] F-05 Löschen entfernt auch das Ort-Stichwort, auch in der Sicherungsdatei
  - [x] F-03 / B-08 zuerst: schnellerer Start, Endstand „Heute“ sichtbar normiert 1.166 ms (≤ 1.250), Erststart 1.561 ms (≤ 1.600); über drei Läufe 1.159–1.222 und 1.561–1.586 ms; Wechsel-Verfahren `scripts/perf-ab.mjs` (`docs/visual/PERFORMANCE.md` „V07.0“)
  - [x] F-12 Doku aufgeräumt (Status 72 → 16 KB, Verlauf im Archiv)
  - [x] F-14 Inhalts-Gate für die Oberflächentexte
  - [x] F-09 Prüfung je Pull Request und je Push auf `feature/**` (GitHub Actions)
- [x] V07.1 Teilen (weitere Vorlagen), erledigt 29.11.2026 (D-80, S-77)
  - [x] J1 Tageskarte (Tag ohne Jahr nur auf Wunsch), J3 Engelszahl und Symbol, J5 Reisetag und Ex Libris (nur Lebenszahl, D-76)
  - [x] F-06 alle Vorlagen in einer Tabelle, Weißliste und Marker-Test je Vorlage; Bildvergleich DE und EN
  - [x] Export auf dem Emulator 46–459 ms, auf dem Endstand im Release-Build Story 506–601 ms (≤ 1,5 s)
- [x] V07.2 Erinnerung (E13), erledigt 29.11.2026 (D-80, S-78)
  - [x] nur Android, im Web ausgeblendet; Angebot frühestens ab Reisetag 3 an einem Tag ohne anderen Hinweis, Ablehnen fragt nie erneut
  - [x] 14 ungenaue Mitteilungen im Voraus, keine an einem Tag mit gezogener Karte, Neuplanung nach einer Wiederherstellung (F-04); keine Wecker-Berechtigung
  - [x] Emulator `scripts/android-v07.mjs` 20/20, echte Mitteilung zugestellt; Texte ohne Druckwörter (Unit-Test)
- [x] V07.3 Sicherung und Wiederherstellung (D-77, S-75), erledigt 29.11.2026
  - [x] Seite unter Ich › Einstellungen › Sicherung: Erstellen mit Zählern und Haken fürs Geburtsdatum, Vorschau beim Wiederherstellen, Ersetzen in einer Transaktion, auch vor dem Onboarding erreichbar
  - [x] F-01 strenge Prüfer gegen das Deck, Grenze 20 MB, Knopf „Jetzigen Stand vorher sichern“ in der Vorschau
  - [x] F-07 Lücken im Ablauf: übersprungene Einträge genannt, fehlende Einstellungen ergänzt, Neuladen ohne Seitenwechsel, Geburtsdatum und Entwurf in der Vorschau, Fakt `backup.created`, Kriterium für ältere Sicherungen umformuliert
  - [x] Hinweis auf „Heute“ nach je 30 Reisetagen ohne Sicherung, abschaltbar
  - [x] Roundtrip identisch (E2E, tiefer Vergleich aller Speicher); defekte, fremde, neuere und ungültige Dateien ändern nichts
  - [x] Emulator: Speichern über den Dialog des Systems und Einlesen über die Auswahl, identische Daten; dabei einen Absturz bei großen Sicherungen gefunden und behoben
  - [x] F-17 mit 1.000 Einträgen je Speicher: Erstellen 93–95 ms (≤ 2 s), Wiederherstellen 792–1.105 ms (≤ 3 s); das Tagebuch blockierte 2,5–3 s und zeichnet jetzt in Schritten (60–75 ms)
- [x] V07.5 Härtung (G3), erledigt 29.11.2026 (D-77, D-80)
  - [x] B-08 beheben (D-67): in V07.0 vorgezogen und mit Option 1 behoben (S-74)
  - [x] Unabhängige Punkte (D-77, S-76), erledigt 29.11.2026:
    - [x] Release-Build auf dem Emulator: ganzer Ablauf PASS, Kaltstart Median 836–873 ms (Debug 1.314–1.413 ms), 13,8 MB, ohne Source-Maps und ohne `server.url`
    - [x] B-04 im Release-Build: 0-mal `[object Object]` im Log
    - [x] F-08 Zeitzonen-Tests: drei Zonen, beide Umstellungstage, Zonenwechsel bei laufender App, alte Legungen
    - [x] F-13 Tageskarte wartet auf ihre Texte, Datum einmal bestimmt
    - [x] F-15 Fehlermeldungen als `alert`, Pfeiltasten in allen Auswahlgruppen
    - [x] F-16 keine Internet-Berechtigung, FileProvider nur `cache/share`, höchstens ein Bild im Cache (D-79)
    - [x] F-18 Ladefehler und Programmfehler getrennt, Weg zu „Heute“
    - [x] F-19 und alte Legungen aus 0.2 als bekannte Grenzen (D-78)
    - [x] F-23 Matrix Q01–Q16 als versionierte Datei `docs/QA_MATRIX.md`
    - [x] Lizenzliste `docs/THIRD_PARTY_LICENSES.md` (`scripts/licenses.mjs`)
  - [x] Datenschutz- und Lizenzansicht in der App, Datenschutztext mit Geburtsdatum (F-22), freigegeben mit D-80 (S-79)
  - [x] Upgrade 0.2 → 0.7 auf dem Emulator mit dem Endstand: 9/9 PASS im zweiten Anlauf (der erste brach direkt nach dem Booten des Emulators ab, weil der erste Start der alten App 5,2 s brauchte); Enthüllung 58,8 fps, Teilen 506–601 ms und Scrollen 59,7–60 fps im Release-Build des Endstands (S-80)
  - [x] Leistungsmessung auf dem Endstand gegen `03abb3c` mit allen Grenzen aus §6: Erststart 1.505–1.518 ms, „Heute“ 1.115–1.208 ms, LCP 987–1.122 ms, alle unter der Grenze; statt Option 2 ein Vorlauf für die Bilder des ersten Screens, dazu die Ursache eines LCP-Rückschritts aus V07.1 behoben (S-80)
  - [x] B-16 und B-18 behoben (S-79): Kontrast bei 320 × 640 px und 130 % in DE und EN 0 Verstöße, jetzt Prüfgröße; Platzhalter der Suche wird ausgeblendet, wenn er nicht passt
- [x] QG-V07 mit G3: PASS (`docs/GATE_REPORTS.md`), Version 0.7.0, Pull Request [#12](https://github.com/emfau88/Arcana/pull/12); gemergt als `cd12379`, Tag `v0.7.0` (D-81)
V07.4 Edition und V07.6 Store gehören seit D-74 zum Schritt „Veröffentlichung“; die übrigen Nummern bleiben, damit Verweise stimmen. „Fertigstellung 1.0“ meint den Funktionsumfang von 1.0: V07 endet als Version 0.7.0 (S-72), die Nummer 1.0.0 trägt erst der öffentliche Release im Schritt „Veröffentlichung“.

### 0.7.1 · Feinschliff (kein V-Paket, wie 0.4.1) · Branch `feature/v071-feinschliff` · gemergt als `baf51fd`, Tag `v0.7.1` (D-84)

Grundlage: unabhängige Prüfung von 0.7.0 am 29.11.2026 (Bericht lokal, nicht im Repo), freigegeben mit D-82. Bewusst nicht enthalten: 200 % Schriftgröße, alles zu Google Play und Upload, Mindestschrift 12 px. Entscheidungen des Eigentümers: E-A Name für „Reise fortsetzen“ (Bulk 3), E-B Aufbau von „Ich“ (Bulk 4), E-C = D-08 Archetyp-Namen, E-D Lektorat, E-E Bilder für Icon und Sigillen (Bulk 8).

- [x] Bulk 0 · Start (4/4), erledigt 29.11.2026
  - [x] Branch und Worktree von `71c4785`, Paket hier eingetragen, D-82, Status
  - [x] Ausgangslage: `npm run check` grün auf `71c4785` (399 Unit-Tests in 47 Dateien, Budgets PASS)
  - [x] Kopf dieser Datei aktualisiert (war Doku-Fehler aus der Prüfung)
  - [x] gepusht
- [x] Bulk 1 · Schnelle Fehler (6/6), erledigt 29.11.2026 (S-81)
  - [x] Hinweis „Legung wiederhergestellt“ mit dunkler Fläche wie „Gespeichert“: 1,35 → 8,38 : 1 (DE 360), 8,16 : 1 (EN 360); alle vier Läufe 360/412 DE/EN 0 Texte unter dem Mindestwert
  - [x] Kontrastlauf um den Zustand „Legung wiederhergestellt“ erweitert (`scripts/evidence.mjs`)
  - [x] Text des Meilensteins an Reisetag 7 auf „Heute“ (gemeinsame Regel `milestoneTextShown`), Unit-Test Tage 1–400, im Browser geprüft
  - [x] Sprachnamen im Satz übersetzt („Saved in German“, „Gespeichert auf Englisch“), E2E
  - [x] Löschdialog nennt Geburtsdatum und Begegnungen und bietet „Vorher sichern“ an, E2E (nichts wird gelöscht)
  - [x] Doku-Fehler: `QA_MATRIX.md` Q03, `PROJECT_STATUS.md` Einstellungen und 200 %, `GATE_REPORTS.md` Q11 (Nachtrag: 200 % nur für „Heute“ belegt)
Seit D-83 (Eigentümer, 29.11.2026) schlank: nur das Wichtige, minimale Tests. Bulk 2, 5 und 7 sowie Teile von 4 und 6 sind zurückgestellt (`docs/BACKLOG.md`).

- [ ] Bulk 2 · Sprachwechsel auf „Heute“: zurückgestellt (D-83; die App startet in der Gerätesprache, ein Wechsel ist selten)
- [x] Bulk 3 · Einstieg und erste Woche (4/4), erledigt 29.11.2026 (S-82)
  - [x] Willkommen nennt Archetyp, Lebenszahl und Grimoire
  - [x] Einladung zum Geburtsdatum unter der Enthüllung (G13), nur beim ersten Durchgang und ohne gespeichertes Datum
  - [x] „Neu auf deiner Reise“ statt „Meilenstein“ an Tag 2, 4, 5, 6 (`onlyNewThings`)
  - [x] Knopf „Reise fortsetzen“ heißt „Botschaft lesen“ / „Read your message“ (E-A)
- [x] Bulk 4 · „Ich“, schlank (1/1), erledigt 29.11.2026 (S-82): Zahnrad für die Einstellungen oben rechts; Profil einklappen zurückgestellt (D-83)
- [ ] Bulk 5 · Orakel auf schmalem Bildschirm: zurückgestellt (D-83)
- [x] Bulk 6 · Technik, schlank (2/2), erledigt 29.11.2026 (S-82): F-20 `storage.persist()` nur im Web, F-21 Actions auf feste Hashes; B-19 und das Aufteilen großer Dateien zurückgestellt (D-83)
- [ ] Bulk 7 · Legungstexte: zurückgestellt (D-83)
- [ ] Bulk 8 · Texte und Bilder für 1.0 (3/5)
  - [x] Bildanfrage A35 App-Icon und A36 Sigillen in `docs/visual/ASSET_REQUESTS.md`
  - [ ] Bilder A35/A36 erzeugen (Eigentümer)
  - [x] D-08 Archetyp-Namen: mit dem Merge von #16 freigegeben, die Namen bleiben (D-86)
  - [x] Lektorat E18: Eigentümer hat es Claude übertragen (D-85); alle Texte DE und EN gelesen und korrigiert, 204 Textzeilen, als 0.7.2 (S-83, QG-0.7.2, Pull Request [#16](https://github.com/emfau88/Arcana/pull/16)), gemergt als `c8fd778`, Tag `v0.7.2` (D-86)
  - [ ] Abschwächung prüfen (Eigentümer, D-86): 14 Stellen mit Aussagen über andere Menschen, davon 8 unsicher, in `docs/LEKTORAT_ABSCHWAECHUNG.md`; der Eigentümer nennt die Nummern, die wieder stärker werden sollen
- [ ] Bulk 9 · Echtes Gerät (Eigentümer): TalkBack mit Gesten, Kaltstart, B-11, B-13, Favicon
- [x] Bulk 10 · Abschluss QG-0.7.1, schlank nach D-83 (3/3), erledigt 29.11.2026
  - [x] `npm run check` grün (402 Unit-Tests), E2E 73/0, Kontrast DE 360 × 800 und EN 412 × 915 je 0 Texte unter dem Mindestwert
  - [x] Leistung gegen §6 und Android: NOT RUN nach D-83 (keine Änderung an Bildern, Laden oder nativer Schicht)
  - [x] Pull Request [#14](https://github.com/emfau88/Arcana/pull/14) mit vier grünen GitHub-Checks freigegeben, gemergt als `baf51fd`, Tag `v0.7.1` (D-84)

### V08 · Edition und In-App-Kauf (0.8.0) · Branch `feature/v08-edition` · läuft seit 30.11.2026 (D-87, D-88)

Grundlage: `MONETIZATION_CONCEPT.md` §1 (M5 bis M7 neu), §2.2, §2.3 und §8; Gründe und Alternativen in S-84. Eine App, kostenlos zu installieren, die Edition als einmaliger In-App-Kauf. Nichts, was in 0.7.2 kostenlos ist, wird gesperrt. Tests schlank nach D-83, dazu die Kauflogik vollständig als Unit-Tests.

- [x] V08.0 Regeln und Plan (2/2), erledigt 30.11.2026
  - [x] Regelwerk geändert (M5, M6, M7, Kaufmomente K1 bis K9), Plan in Bulks, Entscheidungen E21 bis E23 (D-87, S-84)
  - [x] Mittelweg für die erste Sitzung eingetragen: Edition-Seite (K2) direkt nach der Enthüllung, vor der ersten Karte, mit „Später“; Einbau freigegeben (D-88)
- [x] V08.1 Edition-Inhalte DE und EN (5/5), erledigt 30.11.2026
  - [x] Profil: Beziehungsmuster, innere Spannungen, Vertiefung der Ergänzung, Ritualreihe je Archetyp (Modul `edition`, 64 Texte je Sprache, S-85)
  - [x] Zusammenspiel: 36 Paare mit je Titel, Leseprobe, Geschenk, Reibung und Frage (180 Texte je Sprache), ohne Aussagen über Gedanken oder Gefühle der anderen Person (Content-Gate: `FORBIDDEN_OTHERS`, Unit-Test)
  - [x] Zahlen: Herausforderung jeder Lebenszahl ausführlich (12 Texte) und Jahresverlauf (9 Texte: wie das persönliche Jahr seine Monate färbt; die Monatstexte gibt es schon)
  - [x] Legungen: Rahmen und Beschreibungen für Zwei Wege, Verbindung, Innerer Konflikt (4) und Lebensbogen (7, im Plan „Lebensweg“, umbenannt wegen des Themas „Beruf & Lebensweg“, S-86); beide neuen Legungen mit Definition in `src/domain/spreads.ts`
  - [x] Texte der Edition-Seite, der Leseproben und der Kaufmomente (`src/i18n/screens.*.ts`, Block `edition`); Content-Gate 0 Fehler
- [x] V08.2 Edition-Flächen ohne Kauf (4/4), erledigt 30.11.2026
  - [x] Edition-Seite unter „Ich“, Seite „Zusammenspiel“, Edition-Abschnitt in der Legungswahl, Jahresverlauf (`src/features/edition/`), Siegel im Ex Libris (im Code gezeichnet) und Kartenrücken A31 (wählbar mit dem Kauf, nie über die Reise)
  - [x] Leseproben (K3, K4, K6): Anfang echt lesbar, Rest nur mit dem Recht `edition.*`
  - [x] Ohne Billing unsichtbar (Web, Pages): `tests/e2e/edition.spec.ts`; mit Kaufmöglichkeit in beiden Zuständen (vor und nach dem Kauf) über einen Build mit Test-Shop (`VITE_SHOP=test`, `scripts/edition-showcase.mjs`), der Test-Shop ist im ausgelieferten Build nicht enthalten
  - [x] Screenshots DE und EN bei 360 und 412 px als Vorschlag zur Durchsicht (E23, D-57): `docs/evidence/v08-edition/`; Kontrast als Mindestwert gemessen (DE 360, EN 412)
- [ ] V08.3 Kauf-Technik (5/5 gebaut, echter Kauf noch ungeprüft: V08.6)
  - [x] Eigenes kleines Capacitor-Plugin mit der Google Play Billing Library 8.3.0 (`BillingPlugin.java`, Option A). Die Bibliothek bringt `com.android.vending.BILLING`, `ACCESS_NETWORK_STATE` und `INTERNET` mit; `INTERNET` ist im Manifest wieder entfernt (S-87), im gebauten Manifest geprüft. Datenschutztext nennt den Kauf über Google Play
  - [x] `PlayShop` (`src/platform/play-shop.ts`): Produkt `arcana_edition` abfragen (Preis kommt von Google, nie fest im Code), Kauf, Bestätigung sofort nach Zahlung, ausstehender Kauf, Abbruch, Fehler
  - [x] „Käufe wiederherstellen“, Abgleich beim Start und bei Rückkehr in die App, offline gilt der letzte von Google bestätigte Stand, Erstattung nimmt das Recht zurück
  - [x] Recht lokal in kv `entitlements`; nicht in der Sicherungsdatei (IA §5.7); ein gespeicherter Stand allein öffnet nichts ohne den echten Shop
  - [x] Unit-Tests für jeden Zustand (`tests/unit/play-shop.test.tsx`, `shop.test.tsx`); Android-Debug-Build im Emulator (Pixel_7, Android 16) startet ohne Absturz, Kauf dort nicht möglich („Billing nicht unterstützt“), die App zeigt dann kein Angebot
- [x] V08.4 Kaufmomente (4/4), erledigt 30.11.2026
  - [x] K1 Karte unter der Enthüllung und K2 einmalige Edition-Seite direkt nach der Enthüllung, vor der ersten Karte, mit gleichwertigem „Später“ (D-88): beide Knöpfe gleich groß (gemessen), K2 kommt nachweislich nur einmal. Der Weg mit „Später“ kostet einen Tipp; die 90 s bis zur Karte sind mit Menschen noch nicht gemessen
  - [x] K5 Legungswahl, K7 Zeile nach gespeicherter Legung, K8 Hinweis auf „Heute“ an Reisetag 8 und 12 (statt 3 und 7: dort stehen Meilensteine, S-86), am Ende der Tagesseite, höchstens ein automatisches Angebot pro Tag (Unit-Tests)
  - [x] Nach dem Kauf: Dank, Siegel, keine Angebote mehr (Unit, Ablauf im Test-Shop)
  - [x] Verbotene Stellen als Test (`tests/unit/edition-places.test.ts`): kein Angebot zwischen Ziehen und Botschaft, in laufender Legung, Ritual, Meilenstein-Moment, Rückblick, Sicherung
- [x] V08.5 Abschluss QG-V08 (4/4), Gate am 30.11.2026: PASS mit Hinweisen (`docs/PROJECT_STATUS.md`)
  - [x] `npm run check` (432 Tests) und E2E (77 bestanden) grün; Kontrast DE 360 und EN 412 ohne Wert unter dem Minimum
  - [x] Leistung gegen §6 (alle Obergrenzen eingehalten, Schritt gegen v0.7.2 höchstens +1,3 %) und Android-Emulator (Kernablauf 12/12, Kaltstart ≤ 3,0 s, APK 16,0 MB). Hinweis: Kaltstart 0,1 bis 0,5 s langsamer als 0.7.0
  - [x] Datenschutztext (Abschnitt „Kauf der Edition“) und Lizenzliste (Kaufbibliothek und was sie mitbringt) angepasst
  - [x] Version 0.8.0, Pull Request [#18](https://github.com/emfau88/Arcana/pull/18) auf Zuruf des Eigentümers gemergt als `3494086`, Tag `v0.8.0`; #17 kam mit
- [ ] V08.6 Echter Kauftest (im Schritt „Veröffentlichung“, 2/4)
  - [x] Produkt `arcana_edition` in der Play Console angelegt und aktiv (4,99 €, D-91); App-Bundle 18 liegt bei Google zur Prüfung für die Produktion (D-90), nicht im internen Test
  - [x] Kauf getestet (Eigentümer 04.12.2026: „ein Testkauf hat geklappt“, D-122)
  - [ ] Wiederherstellen, Erstattung und Offline-Start geprüft (Eigentümer; nie echtes Geld durch den Agenten)
  - [ ] Erst danach öffentlicher Release

**Beim Eigentümer vor oder während V08:** E21 Preis, E22 Umfang zum Start, E23 Durchsicht der Kaufflächen, E15 Zahlungsprofil, öffentliche Kontaktadresse und Steuer.

### 0.8.1 · Hinweise, Willkommen, Orakel in Schritten (kein V-Paket) · Branch `feature/v081-orakel` (D-92)

Aus dem ersten Blick des Eigentümers in die Live-App (30.11.2026). Vorher-Nachher-Bilder: `docs/evidence/v081-orakel/`.

- [x] Bulk 1 · Willkommen und Hinweise: Kasten entfernt, neue Überschrift, eine Zeile, Knopf „Meinen Archetyp entdecken“; Hinweis nur noch unter „Über diese Version“; „Fragen überspringen“ steht bei 360 × 804 mit Navigationsleiste frei
- [x] Bulk 2 · Orakel wählen: leere Plätze mit Nummer und Name, Legungen als Liste mit Kartenzahl, Themen als Raster 2 × 3, Zeile mit Legung und Thema über dem Knopf „Karten legen“; kein seitliches Schieben mehr
- [x] Bulk 3 · Legen und aufdecken: Karten werden nacheinander hingelegt, die nächste Karte leuchtet (drei Atemzüge, dann ruhig), die aufgedeckte Karte steht mit Name und Essenz unter der Legung, „Auswahl ändern“ bis zur ersten aufgedeckten Karte
- [x] Nachträge am 30.11.2026: acht stärkere Stellen aus dem Lektorat (D-93), selbstbewusste Grimoire-Kapitel (D-94), Vibration an den Momenten mit Schalter (D-95), vier berechnete Klänge mit Schalter (D-96)
- [x] Bulks 5 bis 9 (D-97): Hintergrund bleibt bei offener Tastatur stehen · Geburtsdatum zum Tippen · Sternenkarte von „Heute“ und oben im Grimoire · Lautlos-Abfrage für die Klänge · „Premium“ statt „Edition“
- [x] Bulk 4 · Prüfen und ausliefern (8/8): [x] `npm run check` · [x] E2E · [x] Lizenzliste · [x] Android-Emulator mit Lautlos- und Tastatur-Prüfung · [x] Version 0.8.1 (versionCode 19) und Pull Request · [x] signiertes App Bundle · [x] Freigabe des Eigentümers, Merge `bb7156e` (Pull Request #21), Tag `v0.8.1` · [x] Upload und „Premium“ in der Play Console: am 30.11.2026 eingereicht (D-98, S-93); am 01.12.2026 abgelehnt (Kinderschutz-Pflicht der Kategorie „Dating“), vom Eigentümer mit der Kategorie „Lifestyle“ neu eingereicht (D-99), live seit 02.12.2026

### 0.9.0 · Mond (im Plan „1.1 Mond“) · Branch `feature/v09-mond` (D-100, S-94)

Mondphase, Mondkalender, Deutung, Neumond-Intention, Vollmond-Reflexion, 12 Rituale, Mond auf „Heute“ und Teilen J6, wie in `PRODUCT_SYSTEMS.md` §I beschrieben. **Ziel:** live vor dem Neumond am 07.01.2027 (21:25 Uhr MEZ); Einreichen bei Google bis etwa 28.12.2026 (Prüfung bis zu sieben Tage). Gebaut wird erst, wenn der Eigentümer im Designvorschlag gewählt hat (D-57). Die Jubiläen mit dem Meilenstein an Reisetag 50 folgen danach; Reisetag 50 ist frühestens am 18.01.2027 erreichbar.

- [x] Bulk 0 · Designvorschlag (2/2), erledigt 02.12.2026
  - [x] Muster als echte Screens auf dem Branch `muster/mond` (Weg aus S-42, wird nicht gemergt): Mondseite in zwei Varianten, Mond-Zeile auf „Heute“; Screenshots DE bei 360 × 804 in `docs/evidence/v09-mond/muster/` (S-95, Empfehlung A „Mondtor“)
  - [x] Wahl des Eigentümers: Variante A „Mondtor“ ohne Änderungen (D-101)
- [x] Bulk 1 · Astronomie (4/4), erledigt 02.12.2026 (S-96)
  - [x] `src/domain/moon.ts`: `moonPhase(date, tz)` nach Meeus Kap. 47–49: acht Phasen, Beleuchtung in %, zunehmend oder abnehmend, nächster Neu- und Vollmond mit lokaler Uhrzeit; ohne Netz und ohne neues Paket
  - [x] Hauptphasen gelten für den lokalen Kalendertag, in den der genaue Zeitpunkt fällt; die Zwischenphasen füllen die Tage dazwischen (`CONTENT_MASTERPLAN.md` §6)
  - [x] Unit-Tests: Phasenzeiten gegen Meeus Beispiel 49.a und veröffentlichte Tabellen 2026/2027 auf ±10 min; Phasenname je lokalem Tag in UTC−10, UTC und UTC+14; Monats- und Jahreswechsel (Meeus 49.a und 49.b genau; alle 99 Phasen der USNO-Tabelle höchstens 47 s daneben)
  - [x] Ein Monatskalender rechnet in unter 5 ms (gemessen 0,13 ms im Median)
- [x] Bulk 2 · Texte `moon` DE und EN (4/4), erledigt 02.12.2026 (S-97)
  - [x] Acht Phasen mit je fünf Texten (Name, Schlagworte, Deutung, Frage, kleiner Impuls) und eine kurze Erklärung, was Astronomie und was Deutung ist
  - [x] Abläufe Neumond-Intention und Vollmond-Reflexion (je drei Schritte und ein Abschluss)
  - [x] Zwölf Rituale für Loslassen, Ruhe und Wachstum, nur mit Papier, Stift, Wasser, Fenster oder Atem; sechs frei, sechs Premium
  - [x] Content-Gate mit den Verbotslisten `moon` und Rituale (`CONTENT_MASTERPLAN.md` §7); Deutung als Deutung markiert; beide Sprachen ganz gelesen
- [x] Bulk 3 · Mondseite `#/discover/moon` (5/5), erledigt 02.12.2026 (S-98)
  - [x] Mondwelt A34 als WebP (+ `-720`); die App zeichnet die aktuelle Phase in die Öffnung des Mondtors, Lage auf ±3 % kalibriert (gemessen 0,7 % bei 360, 412, 768 und 1280 px Breite)
  - [x] Aktuelle Phase mit sachlicher Astronomie-Zeile (Beleuchtung, nächste Hauptphasen mit lokaler Uhrzeit) und davon getrennt die Deutung (L5)
  - [x] Mondkalender des Monats mit gezeichneten Monden, Tag antippen zeigt Phase und Deutung, Monat vor und zurück; Textalternative für Screenreader
  - [x] Vierte Welt im Entdecken-Hub und in der Suche
  - [x] Gestaltung wie die gewählte Variante A „Mondtor“ (D-101)
- [x] Bulk 4 · Neumond-Intention und Vollmond-Reflexion (4/4), erledigt 02.12.2026 (S-99)
  - [x] Tagebuch-Arten `moon-intention` und `moon-reflection` mit `refs.moonCycle`, additiv (D-09); Sicherung und Wiederherstellung kennen sie (eine Zyklus-Kennung, die kein Datum ist, wird abgewiesen)
  - [x] Intention ab dem Neumondtag, Reflexion ab dem Vollmond mit der Intention desselben Zyklus; wer einen Mond auslässt, verliert nichts und liest kein Druckwort (die Reflexion geht auch ohne Intention)
  - [x] Ein Mond-Eintrag zählt als Reisetag (B1); Tagebuchfilter „Mond“; das Kapitel „Mond“ im Grimoire erscheint mit dem ersten Mond-Eintrag (E6), als Kapitel VII vor der Reise, mit einer Vignette aus der Mondwelt A34
  - [x] Unit- und E2E-Tests: 13 neue Unit-Tests, 1 E2E-Test in DE und EN, 16 Screenshots in `docs/evidence/v09-mond/bulk4/`
- [x] Bulk 5 · Rituale, „Heute“ und Teilen (4/4), erledigt 02.12.2026 (S-100)
  - [x] Zwölf Rituale; die sechs Premium-Rituale nur mit dem Recht `edition.*`, ohne Billing unsichtbar (keine Attrappen); Premium-Seite und Store-Text nennen sie
  - [x] Mond in der Tagesenergie-Zeile auf „Heute“ (A5, I7), höchstens zwei Einträge, tippbar zur Mondseite
  - [x] Teilen-Bild J6 mit Phase und Deutungssatz, ohne Notiz und ohne Intention
  - [x] Die Mondseite lädt als eigener Baustein; Start-JS bleibt ≤ 160 kB (150,9 kB; Mondseite 4,1 kB und Mondzeile auf „Heute“ 0,7 kB als eigene Bausteine)
- [ ] Bulk 6 · Prüfen und ausliefern (7/8), geprüft 02.12.2026 (S-101, Gate QG-0.9.0 PASS mit Hinweisen in `docs/GATE_REPORTS.md`)
  - [x] `npm run check`: 495 Unit-Tests, Inhalts-Gate 0 Fehler und 0 Warnungen, Start-JS 150,9 kB
  - [x] E2E voll: 83 bestanden, 89 bewusst übersprungen, 0 fehlgeschlagen
  - [x] Kontrast als Mindestwert DE 360 (1.486 Texte) und EN 412 (1.501 Texte): 0 darunter, nach fünf Halo-Korrekturen (darunter B-22)
  - [x] Leistung gegen `03abb3c` (§6): fünf Durchgänge, gleichauf mit v0.8.1; „Heute“ in einem Durchgang 36 ms über 1.250 ms (Streuung, v0.8.1 ebenso)
  - [x] Android-Emulator mit Android 16 und Android 14: randlose Anzeige ohne Text unter den Systemleisten, Mond, Mondseite, J6; Release-APK 15,0 MB ohne Internet-Berechtigung
  - [x] Version 0.9.0 (versionCode 20); Lizenzliste unverändert, weil keine neue Abhängigkeit; `ASSET_LICENSES.md` ergänzt; Store-Texte mit Mond in `docs/store/listing-next.json`
  - [x] Pull Request [#23](https://github.com/emfau88/Arcana/pull/23), Freigabe des Eigentümers (D-103), gemergt 02.12.2026 als `2b36628`, Tag `v0.9.0`; dazu „Zurück“ auf der Mondseite (D-102, S-102)
  - [ ] signiertes App Bundle und Einreichen bis etwa 28.12.2026

**Beim Eigentümer währenddessen:** echter Kauftest von Premium (V08.6), Blick in die Live-App 0.8.1 auf dem Handy, Durchsicht der Store-Texte aus `docs/store/listing-next.json` (dazu der neue deutsche Eintrag).

### 0.9.1 · Kaufseite von Premium (nur Texte) · Branch `feature/v091-premium-texte` (D-110, S-110)

- [x] Kaufseite, Variante nach der Enthüllung, Eintrag unter „Ich“ und Hinweis auf „Heute“ neu formuliert, DE und EN
- [x] `npm run check` grün, Screenshots und Kontrast der Kaufflächen (`docs/evidence/v091-premium/`)
- [x] Pull Request [#25](https://github.com/emfau88/Arcana/pull/25), Freigabe des Eigentümers (D-112), gemergt 02.12.2026 als `c3bd02c`
- [ ] Ausbau von Premium: Plan in `docs/product/PREMIUM_PLAN.md`, **nicht freigegeben**

### 0.9.1 · Papier-Klang für „Karte hinlegen“ · Branch `feature/v091-sound-legen` (D-111, S-111)

- [x] Variante A „Papier weich“ ersetzt den bisherigen Klang; je Karte kurz, spätere Karten leiser
- [x] `npm run check` grün
- [x] Pull Request [#26](https://github.com/emfau88/Arcana/pull/26), Freigabe des Eigentümers (D-112), gemergt 02.12.2026 als `d72a926`
- [ ] Hörprobe in der Android-App (Eigentümer)

### 0.9.2 · Mond-Kachel und größere Tageskarte · Branch `feature/v092-mond-karte` (D-114, S-112)

- [x] Mond als große Kachel an erster Stelle unter „Entdecken“
- [x] Tageskarte 20 % größer mit Luft, ab 720 px Höhe; aufgedeckte Karte antippbar
- [x] `npm run check` grün, Blick im Browser in drei Größen
- [x] Pull Request nach `main`, Freigabe des Eigentümers, Merge (#30, D-115)
- [x] E2E nach dem Merge wieder grün (S-113)
- [x] Version 0.9.2 (versionCode 22) bei Google Play zur Prüfung eingereicht (D-115, S-113)
- [x] Prüfung bei Google bestanden, 0.9.2 live (gesehen am 03.12.2026)

### 0.9.3 · Premium vertiefen · Branch `feature/v093-premium-tiefe` (D-117, S-115)

- [x] Zusammenspiel: „schenkt“ und „reibt“ als Absatz, neu „Was euch hilft“, 36 Paare, DE und EN
- [x] Leseprobe auf der Kaufseite (Anfang des eigenen Beziehungsmusters)
- [x] Premium-Inhalte für Käufer dezent gekennzeichnet
- [x] `npm run check` grün, Blick im Browser mit Test-Shop
- [x] Pull Request nach `main`, Freigabe des Eigentümers, Merge (#32 für die Vertiefung; #38 für Bewertungsbitte und Premium täglich, D-125)
- [x] Mit dem nächsten Release bei Google Play einreichen: 0.9.3 (versionCode 23) am 04.12.2026 eingereicht, Produktion, Roll-out 100 % (D-126, S-123)

### Kleine Arkana · Stufe 1 und 2 · gemergt als #41 (`02a04de`, D-130) · Branch `feature/ka-kleine-arkana` (D-128, S-125)

Plan mit „Fertig, wenn“ je Bulk: `docs/product/MINOR_ARCANA_PLAN.md` §5. Freigegeben zum Bauen auf dem Branch; kein Upload, kein Merge, keine Version ohne eigenen Zuruf.

- [x] KA0 · Bilder exportieren (56 Karten, Kontaktbogen aller 78, Lizenzen; S-126)
- [x] KA1 · Muster: Medaillon und Abschnitte im Grimoire (E25; zur Durchsicht in `docs/evidence/ka/`)
- [x] KA2 · Fundament: Liste der Kleinen, Nachschlagen, Module, Content-Gate, Sicherung Format 2
- [x] KA3 · Texte Stufe 1 (728 je Sprache)
- [x] KA4 · Orakel zieht aus 78 (Abweichung: kein Teilen-Bild für Legungen, die App hat keins; S-129)
- [x] KA5 · Grimoire, Kartenseite, Suche (Abweichung: kein Favorit, auch die Großen haben keinen; S-129)
- [x] KA6 · Texte Stufe 2 (448 je Sprache)
- [x] KA7 · Tageskarte aus 78 (Einstellung)
- [x] KA8 · Premium: Schatten für die Kleinen (448 je Sprache)
- [x] KA9 · Gate und Übergabe (Pull Request #41, am 05.12.2026 gemergt, D-130; kein Tag, keine neue Version): QG-KA PASS mit Hinweis, die Übertragung „Heute“ ist unsichtbar unter 900 KB gebracht (D-129, S-131)
- Später, eigenes Paket: Stufe 3 (Vertiefung der Kleinen). Für später vermerkt: Menschen auf den Karten (E28), umgekehrte Karten (E29), Keltisches Kreuz (E30), `MINOR_ARCANA_PLAN.md` §8

### Kompakter Check vom 03.12.2026: was für Qualität und Käufe noch fehlt (D-117, nicht freigegeben)

> **Seit 04.12.2026 fortgeführt in `docs/TODO.md`** (D-122, S-120): eine Liste nach Dringlichkeit in fünf Stufen, mit Bewertungsbitte, „Premium täglich spürbar“, dem Zusatzdeck als zweitem Kaufprodukt, 1.0.0, Reichweite und den Kleinen Arkana (`docs/product/MINOR_ARCANA_PLAN.md`). Die Punkte hier bleiben als Stand vom 03.12. stehen.

Zuerst, wirkt direkt auf Käufe:

- [x] Echter Kauf einmal getestet (Eigentümer 04.12.2026, D-122); Wiederherstellen, Erstattung und Offline-Start stehen in `docs/TODO.md` Stufe A
- [ ] Händlerstatus in der Play Console erklärt (Eigentümer, Frist 1. Februar)
- [x] Store-Text an die Kaufseite angepasst, zur Prüfung gesendet am 03.12.2026 (D-118, S-116)
- [x] Deutscher Store-Eintrag angelegt (nur Texte), zur Prüfung gesendet am 03.12.2026 (D-118, S-116)
- [ ] Prüfung der Store-Einträge bei Google bestanden
- [ ] Store-Bilder erneuert (Mond-Kachel, größere Tageskarte, neues Orakel): deutsche Bilder erstellt und am 03.12.2026 zur Prüfung gesendet (D-119, S-117), Ergebnis offen; englische Bilder erstellt und am 04.12.2026 zur Prüfung gesendet (D-120, S-118), Ergebnis offen; deutsche Store-Grafik erstellt und am 04.12.2026 zur Prüfung gesendet (D-121, S-119), Ergebnis offen

Danach, macht Premium überzeugender (`PREMIUM_PLAN.md`):

- [ ] Zwei Premium-Legungen ohne festes Thema (§4)
- [ ] Tageskarte durch den eigenen Archetyp (§5)

Qualität absichern:

- [ ] 0.9.2 nach dem Live-Gang einmal im Emulator durchgeklickt
- [ ] Papier-Klang in der Android-App angehört (Eigentümer)
- [ ] Bitte um eine Bewertung an einem guten Moment, selten und ohne Druck (braucht ein Muster)

Bewusst nicht jetzt: Preisstufen und Abo, neue große Inhalte.

### Veröffentlichung (Google Play, ohne V-Nummer, nur auf Zuruf des Eigentümers, D-74)

- [ ] Name und App-ID (E11), Play-Konto mit Händlerprofil (E15), geschlossener Test nur falls nötig (E17)
- [ ] Upload-Schlüssel und App-Bundle mit der finalen ID
- [ ] Store-Eintrag (G4, E18): Name, Icon, Store-Texte DE/EN, Screenshots, Store-Grafik A18, Datenschutzerklärung, Inhaltsbewertung, Data-Safety-Angaben
- [ ] Echter Kauftest der Edition im internen Test (V08.6, D-87); die Edition selbst entsteht vorher im Paket V08
- [ ] KI-Kennzeichnung im Store-Eintrag („ⓘ AI“ an den Screenshots): der Eigentümer möchte sie entfernen (04.12.2026, D-127). Erst wenn 0.9.3 live ist: Wortlaut der Erklärung in der Play Console lesen, dann entscheiden und auf Zuruf umstellen; Einzelheiten in `docs/TODO.md`, Stufe A
- [x] Öffentlicher Release, Version und Tag `v1.0.0`: Version 1.0.0 (versionCode 24) mit den Kleinen Arkana am 06.12.2026 bei Google eingereicht und am selben Tag freigegeben (D-133, S-135); gemergt als #46 (`faa267e`), Tag `v1.0.0` am 08.12.2026 (D-134, S-136)

### Nach dem Release

- [ ] 1.1 Mond
- [ ] 1.2 erstes Premium-Deck, PDF-Export, Mondreise
- [ ] G5 Marktvalidierung (90 Tage nach 1.0)

### Bilder (Bulks, §5)

- [x] B1 · A01 Nachtwelt, A02 Pflanzenecken (V02)
- [x] B2 · A05 + A07 Stilprobe → A08–A14 → A06 → A19: geliefert (11/11), als WebP im Budget, eingebaut in `public/` und im Layout geprüft (Beschnitt, Kontrast, D-58)
- [x] B3 · Orakel, Grimoire, Buch, Kartenrücken, Vignetten, Pergament (nach QG-V04): geprüft und als WebP exportiert (`art/b3/`, S-50); ganz eingebaut: Kartenrücken (V05.5), Grimoire-Welt, Buch, Vignetten und Pergament (V05.3), A03 Orakel (V05.6, S-58), zuletzt die Vignetten Symbole und Zahlen mit den Kapiteln im Grimoire (V06.6, S-69)
- [x] B4 · Entdecken-Welt, Symbol-Sheets (nach QG-V05): geprüft und exportiert (S-63), eingebaut mit dem Entdecken-Tab (V06.5, S-68)
- [ ] B5 · Store-Grafik, Kartenrücken (nach QG-V06)
- [ ] B6 · Mondwelt (nach 1.0)
- [ ] B7 · erstes Premium-Deck (nach Entscheidung)
- [x] B9 · Kleine Arkana, 56 Karten: alle 56 als Master geliefert und geprüft (05.12.2026, D-127, D-128); exportiert und eingebaut im Paket „Kleine Arkana“ (S-126, D-129), gemergt als #41 (D-130)

## 1 · Reihenfolge und Begründung

Vorschlag aus dem Auftrag: V02 Tagesorakel · V03 Global Visual · V04 Spiritual Core · V05 Visual Excellence · V06 Esoteric Expansion · V07 Growth & Monetization.

| Änderung | Begründung |
|---|---|
| **V03 wird „Fundament und globales Designsystem“** statt reiner Gestaltung | Ein globaler Gestaltungspass mit neuen Hintergrundwelten würde Screens schmücken, die in V04/V05 funktional umgebaut werden. Doppelte Arbeit. V03 überträgt nur das V02-Designsystem (Farben, Typografie, Ornamente, Tab-Leiste, Panels) ohne neue Bilder auf alle Screens und legt die Technik für alles Weitere (Datenmodell v2, Module, Entitlements) |
| **Gestaltung pro Bereich im selben Paket wie die Funktion** | Onboarding und Profil werden in V04 neu gebaut, also kommen ihre Welten (A05, A06) und die Porträts (A07–A14) in V04. Orakel und Grimoire werden in V05 neu gebaut, also kommen A03, A04, A15 und die Vignetten dort |
| **„Visual Excellence“ entfällt als eigenes Paket** | Feinschliff ist Teil jedes Paket-Gates (Screenshot-Review, Kontrast, Perf). Was übrig bleibt, ist Härtung in V07 |
| **„Spiritual Core“ wird geteilt** in V04 (Identität, Reise) und V05 (Karten, Legungen, Grimoire) | ein Paket mit allem wäre zu groß für eine überprüfbare Freigabe (> 12 Sitzungen) |
| **„Esoteric Expansion“ wird V06 ohne Mond** | Mond ist ein natürlicher monatlicher Inhaltsstrom und das stärkste Argument für ein Update kurz nach dem Release (1.1) |
| **Geschlossener Test schon ab 0.5** | früher Marktkontakt. Bei neuen privaten Google-Play-Konten kann ein geschlossener Test mit Mindestanzahl an Testern über mehrere Wochen Pflicht vor dem Produktionszugang sein (prüfen, E17). Ab 0.5 lohnt sich der Test inhaltlich. **Seit D-73:** Name, App-ID und alles zu Google Play kommen ganz am Ende als eigener Schritt („Veröffentlichung“, D-74); ob und wie lange getestet wird, entscheidet sich dort (Pflicht je nach Konto, E17) |
| **Monetarisierung ist kein eigenes Paket am Ende**, sondern ein Teil des Schritts „Veröffentlichung“ (seit D-74, vorher V07), der den Release nie blockiert | Billing braucht Freigabe (E14, E15). Ohne Freigabe erscheint 1.0 kostenlos, die Edition folgt als 1.0.x |

## 2 · Release-Umfang 1.0 (erster öffentlicher Release)

### Gehört in 1.0

| System | Umfang in 1.0 |
|---|---|
| A Tagesritual | Tageskarte, Botschaft, Linse je Archetyp und Karte, wechselnde Reflexion und Ritual, Tagesenergien-Zeile (Tageszahl), ein Hinweis pro Tag, Meilenstein-Moment |
| B Reise | Reisetag aus allen Aktivitäten, Narrenreise (63 Stationen), Meilensteine bis 365, Sternkarte, Wochen- und Monatsrückblick |
| C Identität | Fragebogen v2 (7 Fragen), Haupt- und Ergänzungsarchetyp, „Warum?“, Enthüllung mit Porträt, Profil, Kapitel I–IV, „Ich“ mit zwei Säulen (Archetypen, Zahlen) |
| D Kartenvertiefung | 4 Stufen über Begegnungen **oder** Studium |
| E Grimoire | Buch mit 7 Kapiteln, Tagebuch, Suche, „Neu“-Markierung, Ex Libris, **lokale Sicherung und Wiederherstellung** |
| F Legungen | Klassisch, Licht und Schatten, Neuanfang, Rückblick (Free), Zwei Wege, Verbindung (Edition) |
| G Numerologie (zweite Säule) | Geburtsdatum freiwillig, Lebenszahl, Geburtstagszahl, persönliches Jahr/Monat/Tag, Lebenskarte, Archetyp und Zahl, Tagesresonanz, Jahreskarte und Jahreskapitel |
| H Engelszahlen, Symbole | Nachschlagen jeder Folge, 22 kuratierte, Begegnungen, Favoriten, 24 Symbole |
| J Teilen | Archetypkarte (schon ab V04) plus 4 Vorlagen (Tageskarte, Engelszahl/Symbol, Lebenszahl, Meilenstein/Ex Libris) |
| K Erinnerung | optional, lokal, ab Reisetag 3 angeboten |
| Edition | nur wenn E14/E15 freigegeben, sonst 1.0.x |

### Nicht in 1.0 (bewusst später)

Mondphasen und Mondrituale (1.1) · Premium-Decks, visueller PDF-Export, Innerer Konflikt, Lebensweg, Mondreise, Sanfter Spiegel (1.2) · Themenreisen, Traumtagebuch, Namenszahlen, Jahreskreis, virtuelle Talismane als kostenlose Entdeckung (1.3+, Backlog) · Kleine Arkana (nur bei Nachfrage) · Astrologie, Meditationen (Audio), Kristalle als Kaufempfehlung, Cloud-Sync, Konto (nicht geplant).

### Warum dieser Umfang trägt

Ein Release ohne Identität, Reise und Grimoire wäre „noch eine Tarot-App“. Ein Release mit allem (Mond, Decks, Abo) würde den Marktkontakt um 5–7 Wochen verschieben. 1.0 enthält die drei verbindenden Systeme (Identität, Reise, Grimoire) und zwei große Suchfelder (Numerologie, Engelszahlen). Das reicht für eine klare Store-Positionierung („dein persönliches Grimoire“) und für Teilbares.

## 3 · Pakete im Detail

Jedes Paket: Bulks in fester Reihenfolge, jeweils mit „Fertig, wenn“. Nach jedem Bulk: `npm run check`, betroffene E2E, `PROJECT_STATUS.md` und `DECISIONS.md` aktualisieren.

### V02 · Tagesorakel abschließen (abgeschlossen, Tag `v0.2.1`)

Schritte in der Checkliste §0.1. **Fertig, wenn** der Eigentümer den Tagesorakel-Screen freigibt und `design/visual-overhaul` nach `main` gemergt ist. Erfüllt am 26.11.2026 (Pull Request [#2](https://github.com/emfau88/Arcana/pull/2), Merge `553c5d9`).

### V03 · Fundament und globales Designsystem (0.3) · abgeschlossen, Tag `v0.3.0`

**Ziel:** Alles, was die folgenden Pakete brauchen, einmal sauber legen. Alte Screens sehen danach zum V02-Screen passend aus, ohne neue Bilder.
**Abhängigkeiten:** V02 gemergt. **Bilder:** keine. **Inhalte:** keine neuen Texte außer UI-Schlüsseln.

| Bulk | Arbeit | Fertig, wenn |
|---|---|---|
| V03.1 Datenmodell v2 | Schema v2 (`journal`, `events`, `favorites`, `seen`, kv `personal`, kv `entitlements`), Validatoren mit Standardwerten, Migration v1 → v2 additiv und idempotent, `onversionchange`. **Sicherungsformat** (`BackupFile`, IA §5.7) als Typ, Serialisierer und Prüfer ohne UI, Klärung E19 | Upgrade-Test mit drei Fixtures (leer, voll, teilweise defekt) grün. Daten aus 0.2.0 bleiben bit-gleich lesbar. Löschen entfernt alle Stores (E2E). Roundtrip serialisieren → prüfen → einlesen auf Fixture-Daten identisch (Unit) |
| V03.2 Abgeleitete Schicht | `journeyDays` erweitert, `cardEncounters`, `milestonesReached` als reine Funktionen mit Clock-Injektion | Unit-Tests mit Randfällen (Zeitzone, Mitternacht, doppelte Tage, defekte Datensätze) grün. Keine Zähler gespeichert |
| V03.3 Content-Module | Aufteilung in Module, dynamischer Import je Sprache, Validator je Modul, Bundle-Report im Build | Start-JS ≤ 160 KB gzip. Validator meldet fehlende EN/DE-Texte je Modul. Offline-Build lädt alle Module ohne Netz (E2E im Flugmodus) |
| V03.4 Entitlements | `has(right)`, `CoreOnlyProvider`, `TestProvider` | Unit-Tests. Kein UI-Element liest Kaufstatus direkt (Lint-Regel oder Test) |
| V03.5 Globales Designsystem | V02-Bausteine (Panels, Überschriften mit Flanken, Tasten, Tab-Leiste, Ornamente, Nachtwelt A01 als neutraler Hintergrund) auf Orakel, Grimoire, Profil, Onboarding, Einstellungen | Screenshot-Review aller Screens 360/390/412 und Desktop. Mindestkontrast nach §6 für jeden Lesetext. Keine Überläufe. Absolute Perf-Grenzen nach §6 eingehalten; liegt die freigegebene V02-Version darüber, wird das hier behoben (zuerst unsichtbar, sichtbare Abstriche nur nach Rückfrage) |

**Aufwand:** 3–4 Sitzungen. **Gate QG-V03:** alle Fertig-Kriterien, `npm run check` und alle E2E grün, Android-Debug-Build startet und migriert einen 0.2.0-Datenbestand.

### V04 · Identität und Reise (0.4) · abgeschlossen, Tag `v0.4.0`

**Ziel:** Die App kennt den Menschen (Archetypen) und zeigt seinen Weg (Reise).
**Abhängigkeiten:** V03. **Bilder:** Bulk B2 (A05, A06, A07–A14, A19), geliefert und eingebaut (D-58). **Inhalte (je Sprache):** ≈ 520 Texte (Linsen 176, Fragebogen 15, Archetyp-Profile ≈ 150, Kapitel 40, Reise 96, Rückblick-Bausteine 40) plus UI-Schlüssel.

| Bulk | Arbeit | Fertig, wenn |
|---|---|---|
| V04.1 Fragebogen v2 | 7 Fragen, Punktmodell (+2/+1), Haupt- und Ergänzungsarchetyp (Ergänzung bei ≤ 1 Punkt Abstand ab 4 Antworten, D-53; ursprünglich ≥ 60 %), `questionnaireVersion` | Balance-Test über alle 16.384 Kombinationen: jeder Archetyp ist Haupt in 10–15 % der Fälle. Ergänzung in 40–70 %. Ablauf ≤ 75 s (E2E mit Zeitmessung bei 8 s pro Frage). Bestehende Profile bleiben gültig (Angebot zum Neubestimmen, kein Zwang, E9) |
| V04.2 Enthüllung und Profil | Porträt-Enthüllung (≤ 8 s, überspringbar, reduziert statisch), „Warum?“, ausführliches Profil, alle acht lesbar | Enthüllung ≥ 50 fps auf dem Referenz-Emulator. Reduzierte Bewegung ohne Animation (E2E). „Warum?“ entspricht der Rechnung (Snapshot) |
| V04.3 Heute erweitert | Linse je Archetyp × Karte, Ergänzungslinse jeden dritten Tag, Varianten-Indizes im Datensatz, Hinweis-Logik (A6) | Gespeicherte Tageskarten früherer Versionen zeigen weiter ihren alten Text (D-09). Höchstens ein Hinweis pro Tag (Unit) |
| V04.4 Narrenreise und Meilensteine | 63 Stationen, Wege, Meilensteintabelle, Meilenstein-Moment, „Neu“-Markierungen | Für Reisetage 1–400 liefert jeder Tag genau eine Station und die richtigen Meilensteine (Tabellen-Test). Kein Text enthält Druckwörter (Content-Gate) |
| V04.5 Sternkarte und Rückblicke | Sternkarte (SVG auf A19), Wochen- und Monatsrückblick aus eigenen Daten, Textalternative | Rückblick mit 0, 1 und 30 Einträgen ohne Lücken (Unit). Sternkarte mit 400 Tagen ≤ 16 ms pro Frame beim Scrollen. Liste als Alternative für Screenreader |
| V04.6 „Ich“ und Gestaltung | Profil wird „Ich“ (Layout mit zwei Säulen, Zahlen-Säule erscheint erst in V06), Welten A05/A06 in Onboarding, Enthüllung, Ich | Screenshot-Review. Erste Sitzung bis zur Karte ≤ 90 s (E2E-Pfad). Bildbudget ≤ 600 KB je Screen |
| V04.7 Teilen-Kern und Archetypkarte | Canvas-Renderer mit eingebetteten Schriften, `ShareModel`-Typen, System-Teilen (Web Share mit Datei, Capacitor Share, Download als Ersatz, E20), Vorlage J2 (Porträt, Name, Essenz, 3 Stärken) in Story 1080 × 1920 und Feed 1080 × 1350, Einstieg aus Enthüllung und „Ich“ | Export ≤ 1,5 s auf dem Referenz-Emulator. Ein `ShareModel` kann Antworten, Scores und Notizen nicht enthalten (Typ-Test). Bildvergleichstest. Branding ≤ 6 % der Fläche, Text ≥ 4,5:1. Funktioniert offline |

**Aufwand:** 7–8 Sitzungen (davon ≈ 2 für Texte, 1 für den Teilen-Kern). Ehrlich: 0.4 läuft nur in der Pages-Vorschau. Die Archetypkarte bringt früh Rückmeldung zur Wirkung; organisches Wachstum beginnt mit dem geschlossenen Test und 1.0, der Teilen-Kern ist dann schon erprobt. **Gate QG-V04:** Fertig-Kriterien, Textprüfung der Schaufenster-Texte durch den Eigentümer, Perf-Budgets, Pages-Vorschau aktualisiert.

### V05 · Karten, Legungen, Grimoire (0.5 → geschlossener Test)

**Ziel:** Tiefe. Jede Handlung hinterlässt eine Spur im Buch.
**Abhängigkeiten:** V04 (Reise, Kapitel I–IV). **Design-Plan (D-64, entschieden 27.11.2026):** Punkt 2 Variante A (Orakel als Bühne, Karten in einer Reihe) mit V05.6 und der Legung aus V05.2; Punkt 6 Variante A (Sternkarte als drei Ringe) mit V05.3; Punkt 5 Variante B (Enthüllung behält alles, nur der doppelte Aufklapper entfällt) als kleine Korrektur. Vorlage: Branch `muster/design-plan` (S-42), nicht mergen. Punkt 7 (Bibliothek) kommt mit V05.3. **Bilder:** Bulk B3 (A03, A04, A15, A20, A21, A23–A29, A30), liegt vollständig im Lieferordner. **Inhalte:** ≈ 390 Texte (Kartentiefe 330, Legungen ≈ 40, Kapitel- und Systemtexte).

| Bulk | Arbeit | Fertig, wenn |
|---|---|---|
| V05.1 Kartenseite und Vertiefung | Kartenseite mit 4 Ebenen, Stufen über Begegnungen oder Studium, Mondphasen-Symbol als Stufe | Jede Stufe in ≤ 2 Studien-Sitzungen erreichbar, ohne Zufall (Unit). Ungespeicherte Legungen zählen nicht, mehrere am Tag = ein Tag (Unit) |
| V05.2 Rollen-Legungen | Legungs-Engine mit Rollen R1–R8, Licht und Schatten, Neuanfang, Rückblick-Legung. Zwei Wege und Verbindung gebaut, aber nur mit `edition.spreads` sichtbar | Matrix-Test: jede Kartenkombination jeder Legung ergibt vollständigen Text in DE/EN. Kein Positionsname verspricht Zukunft (Content-Gate). Alte Readings werden unverändert angezeigt |
| V05.3 Grimoire als Buch | Einband (A15), Inhaltsverzeichnis, 7 Kapitel mit Vignetten, Pergament (A30), Leerzustände, „Neu“-Glanz | jeder gespeicherte Eintrag in ≤ 3 Taps auffindbar (E2E). Jedes Kapitel hat einen gestalteten Leerzustand (Screenshot-Review) |
| V05.4 Tagebuch und Suche | Tagebuch mit Filtern, Notizen aus Tageskarte und Legung zusammen mit `journal`, lokale Suche | Suche über 1.000 Einträge ≤ 50 ms. Einzelne Einträge löschbar (E2E) |
| V05.5 Kartenrücken | Auswahl in Einstellungen, Freischaltung an den Reisetagen 2, 5 und 10 (D-66) | Rücken wechselt in Heute und Orakel. Nicht freigeschaltete Rücken erscheinen nicht als Kaufangebot |
| V05.6 Orakel-Gestaltung und Testpaket | A03 im Orakel, Release-Build mit Testsignatur, Testanleitung, App-ID final (E11) | geschlossener Test kann starten (Freigabe E11, E17) |

**Aufwand:** 7–8 Sitzungen. **Gate QG-V05:** Fertig-Kriterien, alle Perf-Budgets, TalkBack-Grundcheck, Version 0.5 im geschlossenen Test (nur nach Freigabe).

### V06 · Zahlen und Symbole (0.6)

**Ziel:** Zwei Wissenswelten mit großem Suchvolumen, verbunden mit Identität und Tagesritual.
**Abhängigkeiten:** V03 (Module, `personal`), V05 (Tagebuch, Grimoire-Kapitel). **Bilder:** Bulk B4 (A32, A33). **Inhalte:** ≈ 500 Texte (Numerologie ≈ 190, Brücken der zweiten Säule ≈ 30, Engelszahlen 160, Symbole 120).

| Bulk | Arbeit | Fertig, wenn |
|---|---|---|
| V06.1 Entdecken-Tab | fünfte Navigationsposition (E8), Hub mit Suche, Routen | 5 Tabs lesbar auf 360 px mit Label (Screenshot), Android-Zurück korrekt (E2E) |
| V06.2 Numerologie | Geburtsdatum (freiwillig, einzeln löschbar), Rechenfunktionen, Rechenweg, Zahlseiten, Tageszahl in Heute | ≥ 20 Testvektoren inkl. 15.07.1990 → 5, 29.11.1987 → 11, 22.04.1996 → 33, 29.02., Jahreswechsel, drei Zeitzonen. Rechenweg = Funktion (Snapshot). Geburtsdatum in keinem Share-Modell (Typ-Test) |
| V06.3 Engelszahlen | Eingabe (Ziffern, `hh:mm`), 22 kuratierte, zusammengesetzte Deutung, Begegnung festhalten, Favoriten | Property-Test: jede Eingabe aus 1–6 Ziffern oder `hh:mm` liefert eine Deutung. Begegnung zählt als Reisetag (Unit) |
| V06.4 Symbol-Lexikon | 24 Symbole, Verweise auf Karten, Entdeckung über Stufe 3 und Meilensteine | alle Verweise gültig (Validator). Nachschlagen nie gesperrt (E2E) |
| V06.5 Gestaltung | A32 als Welt, A33 Symbolbilder (oder SVG-Ersatz), Medaillon für Zahlen in Code | Screenshot-Review, Bildbudget, Kontrast |
| V06.6 Zweite Säule verbinden | „Ich“ mit Zahlen-Säule, Lebenskarte (G9), Archetyp und Zahl (G10), Tagesresonanz in „Heute“ (G11), Jahreskarte und Jahreskapitel im Grimoire (G12), Einladung zum Geburtsdatum (G13), Teilen-Vorlage Lebenszahl (J4), Ex Libris (E4, D-69) | Ohne Geburtsdatum keine Lücke, sondern eine Einladung (E2E). Lebenskarte für alle 12 Lebenszahlen korrekt (Unit). Höchstens ein Hinweis pro Tag bleibt erhalten (Unit). Geburtsdatum in keinem Share-Modell (Typ-Test) |

**Aufwand:** 6–7 Sitzungen. **Gate QG-V06:** Fertig-Kriterien, Test-Update an den geschlossenen Test (nach Freigabe).

### V07 · Fertigstellung 1.0

**Ziel:** Veröffentlichungsreif, teilbar, ehrlich gehärtet.
**Abhängigkeiten:** V06. **Seit D-73** wartet V07 nicht auf einen geschlossenen Test: Name, App-ID und alles zu Google Play kommen ganz am Ende als eigener Schritt („Veröffentlichung“, D-74, S-72). **Bilder:** Bulk B5 (A18, A22, A31 nur mit Billing). **Inhalte:** ≈ 130 Texte (Teilen, Erinnerung, Sicherung, Edition, Store-Texte, Datenschutzerklärung).

| Bulk | Arbeit | Fertig, wenn |
|---|---|---|
| V07.1 Teilen (weitere Vorlagen) | J1 Tageskarte, J3 Engelszahl/Symbol, J5 Meilenstein/Ex Libris auf dem Kern aus V04.7 (J4 kommt mit V06.6) | Export ≤ 1,5 s auf dem Referenz-Emulator. Kein Share-Modell erreicht Notizen, Antworten oder Geburtsdatum (Typ-Test). Bildvergleichstest |
| V07.2 Erinnerung | lokale Benachrichtigung, Angebot ab Reisetag 3, Uhrzeit wählbar, Android-13-Berechtigung (E13) | Ablehnen wird nie erneut gefragt (E2E). Text ohne Druckwörter. Abschalten in Einstellungen wirkt sofort |
| V07.3 Sicherung und Wiederherstellung | UI unter Ich › Einstellungen, Erstellen mit Vorschau, Prüfen, Ersetzen in einer Transaktion, Hinweis nach je 30 Reisetagen ohne Sicherung (`INFORMATION_ARCHITECTURE.md` §5.7, Format aus V03.1) | Roundtrip sichern → löschen → wiederherstellen identisch (E2E). Sicherungen älterer Formatversionen (Format seit V03.1, Version 0.3.0) werden gelesen und additiv migriert; vor 0.3.0 gab es keine Sicherung. Neuere Sicherung wird ohne Änderung abgelehnt. 1.000 Einträge ≤ 2 s / ≤ 3 s. Emulator: Datei speichern und wieder einlesen |
| V07.4 Edition (seit D-74 im Schritt „Veröffentlichung“, nur mit Freigabe E14/E15) | Edition-Inhalte, Play-Billing-Plugin, Kauf, Wiederherstellen, Edition-Seite | Kauf, Erstattung, offline und Wiederherstellen getestet mit Lizenztestern. Ohne Billing sind Edition-Inhalte unsichtbar (E2E) |
| V07.5 Härtung (G3) | Q01–Q16-Matrix, TalkBack, Zeitzonen, Upgrade 0.2 → 1.0, Kaltstart, Release-Build, Lizenzliste, B-08 (D-67) | alle Punkte des bisherigen G3 PASS oder begründet NOT RUN |
| Schritt „Veröffentlichung“ (früher V07.6, G4, ohne V-Nummer, nur auf Zuruf, D-74) | E11 Name und App-ID, E15 Play-Konto, E17 geschlossener Test (falls das Konto ihn verlangt), Upload-Schlüssel und App-Bundle, Icon, Store-Texte DE/EN, Screenshots, Store-Grafik A18, Datenschutzerklärung, Inhaltsbewertung, Data-Safety-Angaben; Play Billing für V07.4, falls E14 freigegeben | Eigentümer gibt Store-Eintrag und Veröffentlichung ausdrücklich frei |

**Aufwand:** V07 ohne Edition und Veröffentlichung etwa 4–5 Sitzungen (Schätzung nach D-74); die Veröffentlichung 1–2, mit Edition etwa 2 mehr. **Gate:** QG-V07 mit G3 (Agent); G4 (Eigentümer) gehört zur Veröffentlichung.

## 4 · Nach dem Release

| Version | Inhalt | Abhängigkeit | Aufwand | Bilder |
|---|---|---|---|---|
| **1.1 Mond** (wird 0.9.0, D-100, S-94; Bulks in §0.1) | Mondphase (Meeus), Kalender, Deutung, Neumond-Intention, Vollmond-Reflexion, 12 Rituale (6 Edition), Mond in Heute, Teilen J6 | 1.0 | 3–4 | B6: A34 Mondwelt |
| **1.2** | erstes Premium-Deck (Einzelkauf), visueller PDF-Export (E6), Mondreise (E16), Sanfter Spiegel | 1.1, Billing | 5–7 | B7: Deck (23 Bilder), Anfrage erst nach Entscheidung |
| **1.3+** | spirituelle Themenreisen (Einzelkauf, Edition-Erweiterung oder Abo), weitere Premium-Decks als Serie, Traumtagebuch mit Symbolen, Namenszahlen (E12), Jahreskreis (8 Feste), virtuelle Talismane und Sammelobjekte als **kostenlose** Entdeckung (Backlog: keine Zufallsziehung, keine Lootbox, keine virtuelle Währung). Kleine Arkana nur bei klarer Nachfrage | Marktdaten (G5) | offen | offen |

**G5 · Marktvalidierung** (Eigentümer): 90 Tage nach 1.0. Grundlage: Play-Console-Zahlen (`MONETIZATION_CONCEPT.md` §6). Entscheidet über Abo, Decks, Kleine Arkana.

## 5 · Bilder je Paket (Bulks)

Angefordert wird **immer nur der nächste Bulk**; eingebaut, geprüft und ins Repo übernommen wird ein Bulk erst in seinem Paket. Stand der Lieferungen: 27.11.2026. Details, Prompts und Abnahmekriterien in `docs/visual/ASSET_REQUESTS.md`.

| Bulk | Paket | Assets | Anzahl | Status |
|---|---|---|---|---|
| B1 | V02 | A01 Nachtwelt, A02 Pflanzenecken | 2 | geliefert |
| B2 | V04 | A05 Ich/Enthüllung, A06 Willkommen, A07–A14 Archetyp-Porträts, A19 Sternkarte | 11 | geliefert, eingebaut (D-58) |
| B3 | V05 | A03 Orakel, A04 Grimoire, A15 Buch, A20/A21 Kartenrücken, A23–A29 Kapitel-Vignetten (ein Sheet), A30 Pergament | 13 (7 Dateien) | exportiert (S-50), ganz eingebaut (zuletzt die Vignetten Symbole und Zahlen in V06.6, S-69) |
| B4 | V06 | A32 Entdecken-Welt, A33 Symbole (2 Sheets à 12) | 3 Dateien | geprüft und exportiert (S-63), eingebaut (V06.5, S-68) |
| B5 | V07 | A18 Store-Grafik, A22 Kartenrücken „Goldenes Rad“ (für Tag 10 nach V05 vorgezogen und exportiert, D-66, S-51), A31 Edition-Rücken (nur mit Billing) | 2–3 | im Lieferordner (3 Dateien), Einbau in V07 |
| B6 | 1.1 | A34 Mondwelt | 1 | im Lieferordner, Einbau in 1.1 |
| B7 | 1.2 | Zusatzdeck | 23 | im Lieferordner (23 Dateien), Einbau erst nach Entscheidung |
| zurückgestellt | – | A16 Dekor-Sheet (nur falls ein Screen es braucht), A17 figurative Ersatzkarten (E3) | – | – |

**Bewertung des Bildbedarfs:** ≈ 32 neue Bilddateien bis 1.0 (plus 2 vorhanden). Das ist bewusst klein: Zahlen, Engelszahlen, Medaillons, Monde, Sternbilder, Ornamente und Stufen-Symbole entstehen als SVG/CSS im Code.

## 6 · Qualitäts-Gates und Budgets

### Gilt für jedes Paket-Gate (QG-Vxx)

| Prüfung | Grenze | Werkzeug |
|---|---|---|
| Statische Prüfung, Unit, Content-Validator | grün | `npm run check` |
| E2E | grün, neue Abläufe mit eigenen Tests | Playwright |
| Leistung | alle absoluten Obergrenzen der Tabelle „Leistungsbudgets“ unten; Schrittgrenze je Paket begründet. **Seit D-52:** die Messung gegen die Referenz läuft vor dem geschlossenen Test (QG-V05) und in der Härtung (V07.5); an den übrigen Gates zählen Build-Report (Start-JS, Module) und APK-Größe | `scripts/perf.mjs`, Build-Report, Emulator |
| Inhalt je Modul und Sprache | ≤ 40 KB gzip | Build-Report |
| **Mindestkontrast** | **jeder** relevante Lesetext (Botschaft, Fließtext, Listen, Labels, Tab-Beschriftung, Hinweise) ≥ 4,5:1 als Mindestwert: gemessen gegen den hellsten 5-%-Anteil der Hintergrundpixel unter der Schrift (p95), nicht im Mittel. Große Schrift (≥ 24 px, oder ≥ 18,7 px fett), Icons und Ränder von Bedienelementen ≥ 3:1. Der Median wird nur zusätzlich berichtet | Kontrastskript (aus `scripts/today-showcase.mjs --contrast`, auf alle Screens erweitert) |
| Layout | keine Überläufe bei 360/390/412, große Schrift (130 %). Desktop ist seit D-52 kein Prüfkriterium (Android-App) | Showcase-Skripte |
| Reduzierte Bewegung | keine Bewegung außer Überblenden | E2E |
| DE/EN | vollständig, keine Kürzungen in der UI | Validator, Screenshot-Review |
| Android | Debug-Build startet, Kernpfad auf dem Emulator | Emulator |
| Datenschutz | keine neuen Netzwerkanfragen zur Laufzeit, keine privaten Felder in Share-Modellen | Netzwerk-Log im E2E, Typ-Test |
| Bericht | PASS/FAIL/BLOCKED/NOT RUN ehrlich, Screenshots, Status und Entscheidungen aktualisiert | – |

### Leistungsbudgets (feste Referenzbasis und absolute Obergrenzen)

**Referenzbedingungen** (wie `docs/visual/PERFORMANCE.md`): Playwright-Chromium headless, 412 × 915 bei 2× Pixeldichte, de-DE, CPU 4× gedrosselt, Netz 40 ms / 10 Mbit/s, Cache aus, Median aus 5 Läufen.

**Feste Referenzbasis:** `main` @ `03abb3c` (Version 0.2.0 mit Deck v2, vor dem Visual Overhaul), Rohdaten `docs/visual/perf/baseline-main-03abb3c.json`. Sie bleibt bis 1.0 unverändert, damit sich kleine Verschlechterungen von Paket zu Paket nicht aufsummieren. Bei belastetem Rechner wird sie im selben Lauf abwechselnd mitgemessen und jeder Wert auf sie normiert (Messwert × Referenzwert ÷ Referenz-Messwert desselben Laufs).

| Kennzahl | Referenz | Absolute Obergrenze (Gate) | Schrittgrenze je Paket |
|---|---|---|---|
| Erststart sichtbar | 1.327 ms | ≤ 1.600 ms (Referenz + 20 %) | ≤ +10 % |
| „Heute“ sichtbar | 996 ms | ≤ 1.250 ms (Referenz + 25 %) | ≤ +10 % |
| „Heute“ FCP | 496 ms | ≤ 900 ms | – |
| „Heute“ LCP | 896 ms | ≤ 1.400 ms | ≤ +10 % |
| Übertragung je Screen | 536 KB | ≤ 900 KB, davon Bilder ≤ 600 KB | – |
| Start-JS (gzip) | 132 KB | ≤ 160 KB | ≤ +8 KB |
| Enthüllung und Übergänge | 56 fps, 1 Ruckler | ≥ 50 fps, ≤ 2 Ruckler über 50 ms, schlechtester Frame ≤ 120 ms | – |
| Leerlauf | 0 | 0 laufende Animationen 12 s nach der Enthüllung | – |
| Android-Kaltstart (Emulator, ruhiger Rechner) | 2,4 s | ≤ 3,0 s | – |
| Android-APK | 8,1 MB (V03), 12,6 MB (0.4.1), 15,0 MB (0.9.3), 21,9 MB (1.0.0, signiert) | keine feste Grenze mehr (Eigentümer 05.12.2026, D-128; bis dahin ≤ 25 MB); wird je Gate gemessen und berichtet | – |

Regeln:

- Eine **absolute Obergrenze** überschritten → Gate **FAIL**, kein Weiter ohne Behebung oder ausdrückliche Ausnahme des Eigentümers.
- Die **Schrittgrenze** (gegenüber der zuletzt freigegebenen Version) überschritten → im Bericht begründen, Eigentümer entscheidet. Sie fängt Verschlechterungen früh ab, ersetzt aber nicht die absoluten Grenzen.
- Zuerst unsichtbare Optimierungen. Sichtbare Abstriche (weniger Effekte, schwächere Bilder) nur nach Rückfrage mit den Optionen und ihrer Wirkung.
- Einmal sauber messen (abwechselnd gegen die Referenz), dann entscheiden. Keine endlosen Messschleifen.
- V02 wird mit seinem vereinbarten Gate abgeschlossen. Ab QG-V03 gelten diese Grenzen; liegt die freigegebene V02-Version darüber, wird das in V03.5 behoben.

### Versionen

| Version | Kanal | Zweck |
|---|---|---|
| 0.2 | Pages-Vorschau | Tagesorakel |
| 0.3 | intern | Fundament |
| 0.4 | Pages-Vorschau | Identität und Reise am Handy prüfen |
| 0.5 | Pages-Vorschau (geschlossener Test seit D-73 am Ende) | Karten, Legungen, Grimoire |
| 0.6 | Pages-Vorschau | Zahlen und Symbole |
| 0.7 | Pages-Vorschau | Fertigstellung 1.0: Funktionsumfang komplett, Härtung (G3) |
| 1.0 | öffentlich | Release im Schritt „Veröffentlichung“ (D-74) |

## 7 · Testkonzept

| Ebene | Inhalt |
|---|---|
| Unit | reine Ableitungen (Reise, Stufen, Meilensteine, Rückblick), Numerologie-Vektoren, Engelszahl-Komposition, Fragebogen-Balance, Entitlements, Migration |
| Property | Engelszahl-Eingaben, Reisetage 1–1.000, Legungs-Matrix |
| Content | Vollständigkeit, Längen, Verbotslisten, Anfangs-Duplikate, Referenzen |
| Snapshot | Rechenweg, „Warum?“, Share-Bilder (Bildvergleich) |
| E2E (Browser) | erste Sitzung, Tagesritual, Legungen, Grimoire-Wege, Entdecken, Löschen, Offline, Migration |
| Emulator | Kernpfad, Zurück-Taste, Benachrichtigung, Teilen, TalkBack-Stichprobe |
| Perf | A/B gegen letzte Basis, gleiche Last, abwechselnde Läufe |
| Manuell (Eigentümer) | Schaufenster-Texte, Screenshot-Review, Handy über Pages |

## 8 · Technische Risiken

| Risiko | Wirkung | Gegenmaßnahme |
|---|---|---|
| **Textmenge** (≈ 1.500 je Sprache) | Verzögerung, Qualitätsabfall, Wiederholungen | Rollen statt Legungstexte, Rückblicke aus Daten, Produktion je Paket, Validator für Wiederholungen, Stichprobenprüfung, E18 |
| **Performance** durch Bildwelten und Effekte (V02 zeigte +39 %) | Ruckeln auf Mittelklasse-Geräten | Budgets je Gate, A/B gegen Basis, Bilder außerhalb des kritischen Pfads, Effekte ohne große Filter |
| **Bundle-Wachstum** | langsamer Start | Content-Module mit Lazy Loading, Budget im Build |
| **IndexedDB-Migration** | Datenverlust | nur additive Upgrades, Fixtures, keine Umschreibungen, defekte Datensätze überspringen |
| **Zeitzonen und Datumsgrenzen** | falsche Tageskarte, falsche Zahlen | `dateKey` lokal, Clock-Injektion, Tests in drei Zeitzonen |
| **Fünf Tabs auf 360 px** | gedrängte Navigation | Label ≤ 9 Zeichen, Screenshot-Test, Alternative in E8 |
| **Bildstil-Drift** zwischen Bulks | uneinheitliche Welt | gemeinsamer Stilblock in jedem Prompt, Referenzbild A01 bei jeder Anfrage, Abnahmekriterien |
| **Billing ohne Server** | Manipulation | bewusst akzeptiert (Preis < 10 €), lokale Signaturprüfung |
| **Play-Anforderungen** (Testpflicht, Adresse, Data Safety) | Release verzögert sich | geschlossener Test ab 0.5, Checkliste in `MONETIZATION_CONCEPT.md` §4 früh klären |
| **Benachrichtigungen auf Android 13+** | Berechtigung abgelehnt | Angebot erst ab Tag 3, App funktioniert vollständig ohne |
| **Deutungsanspruch** (Zahlen, Engel) | Beschwerden, Store-Richtlinien | „symbolische Deutung“ auf jeder Seite, Verbotslisten, keine Vorhersagen |

## 9 · Offene Entscheidungen

| # | Frage | Empfehlung | gebraucht vor |
|---|---|---|---|
| E8 | Fünf Tabs mit „Entdecken“ ab V06 | **entschieden 28.11.2026 (D-69):** ja, „Entdecken“ an dritter Stelle | V06 |
| E9 | Fragebogen v2 (7 Fragen) für Bestandsnutzer: Angebot zum Neubestimmen statt Zwang | **entschieden 26.11.2026 (D-47):** Angebot, Profil bleibt | V04 |
| E10 | Kartenrücken als Meilenstein-Belohnung (A20–A22) | **entschieden 27.11.2026 (D-66):** ja, früh an den Reisetagen 2, 5 und 10 (Mondsichel, Sternenkompass, Goldenes Rad; S-51) | V05 |
| E11 | Finaler App-Name und App-ID (lässt sich nach dem ersten Play-Upload nicht mehr ändern). Eigentümer 27.11.2026: Es gibt eine alte Live-App ohne Nutzer, die ARCANA ersetzen soll; ob ihr Eintrag überschrieben wird oder ein neuer entsteht, hängt am Kontotyp und am Erstellungsdatum des Play-Kontos (noch offen) | vor dem ersten Upload festlegen | Schritt „Veröffentlichung“ (D-74) |
| E12 | Namenszahlen erst ab 1.3 | ja | – |
| E13 | Lokale Benachrichtigungen über das offizielle Capacitor-Plugin (Projektabhängigkeit, kostenlos, ohne Dienst) | **entschieden 28.11.2026 (D-76):** ja, nur in der Android-App, im Web ausgeblendet | V07.2 |
| E14 | Billing für 1.0 und Technik Option A (eigenes Plugin mit Play Billing) | **entschieden 30.11.2026 (D-87):** ja. In-App-Käufe gehören in den ersten Release; Einbau als Paket V08 vor dem Upload, Start auf Zuruf | V08 |
| E15 | Play-Konto, Händlerprofil, öffentliche Adresse, Datenschutzerklärung, steuerliche Klärung | im Schluss-Schritt klären | Schritt „Veröffentlichung“ (D-74) |
| E16 | Abo erst nach 1.1, nur mit Inhaltsstrom | ja | nach 1.1 |
| E17 | Geschlossener Test: Kanal, Testergruppe (ggf. Mindestanzahl und Dauer für neue Konten prüfen) | nur falls das Konto ihn verlangt oder gewünscht | Schritt „Veröffentlichung“ (D-74) |
| E18 | Menschliches Lektorat vor 1.0 (Kosten) oder Prüfung durch den Eigentümer | **entschieden 29.11.2026 (D-85):** Lektorat aller Texte DE und EN durch Claude als 0.7.2 (S-83); Store-Texte entstehen erst mit der Veröffentlichung (G4) | V07 |
| E19 | Sicherung auf Android: Datei über System-Teilen und Datei-Auswahl, oder zusätzlich das offizielle Capacitor-Dateisystem-Plugin (Projektabhängigkeit, kostenlos, ohne Dienst). Visueller PDF-Export später Free oder Edition | **entschieden 26.11.2026 (D-43):** Teilen/Auswahl zuerst, Plugin nur wenn nötig; PDF-Export Free. Stand 28.11.2026: `@capacitor/filesystem` ist seit V04.7 für das Teilen eingebunden; die Sicherung kann es mitnutzen, ohne neue Abhängigkeit Umsetzung in V07.3: Speichern-Dialog des Systems über das kleine eigene Plugin `BackupFile`, keine neue Abhängigkeit (S-75) | V03.1, V07.3 |
| E20 | Teilen auf Android über das offizielle Capacitor-Share-Plugin (Projektabhängigkeit, kostenlos, ohne Dienst) | **entschieden 26.11.2026 (D-47):** ja | V04 |
| E21 | Preis der Edition zum Start | 4,99 € zum Start, später 7,99 € mit mehr Inhalt (S-84); der Preis wird in der Play Console gesetzt, nicht im Code | vor V08.6 |
| E22 | Umfang der Edition zum Start: Profil-Vertiefung, Zusammenspiel zweier Archetypen (neu, C11), Jahresverlauf, vier Legungen (zwei aus 1.2 vorgezogen) | wie geplant (S-84) | vor V08.1 |
| E23 | Durchsicht der neuen Kaufflächen (K1, K2, Edition-Seite, Leseproben) an Screenshots | Vorschlag kommt mit V08.2 und V08.4 (D-57) | V08.2, V08.4 |

## 10 · Nächste Schritte

Stand 29.11.2026. V02 bis V07 sind abgeschlossen und gemergt (0.7.0 auf `main`, Tag `v0.7.0`, D-81).

1. **V07.0 Vorlauf** aus dem Audit (D-75, D-76): erledigt 29.11.2026 (S-74), siehe §0.1; B-08 ist damit behoben.
2. **V07.3 Sicherung und Wiederherstellung** (mit F-01, F-07, F-17): erledigt 29.11.2026 (D-77, S-75). Danach die Punkte aus V07.5, die nicht von V07.1 und V07.2 abhängen (Release-Build und Kaltstart, F-08, F-23, Lizenzliste, F-13, F-15, F-16, F-18, F-19, B-04): erledigt 29.11.2026 (D-77, S-76). Danach auf Zuruf (D-80): V07.1 Teilen J1, J3, J5 (S-77), V07.2 Erinnerung (S-78), der Rest von V07.5 mit Datenschutz und Lizenzen, B-16, B-18, Upgrade 0.2 → 0.7 und der Leistung auf dem Endstand (S-79, S-80): erledigt 29.11.2026. QG-V07 PASS, Pull Request [#12](https://github.com/emfau88/Arcana/pull/12); gemergt als `cd12379`, Tag `v0.7.0` (D-81).
3. **Ganz am Ende, nur auf Zuruf:** Schritt „Veröffentlichung“ (D-74): Name und App-ID (E11), Play-Konto (E15), geschlossener Test falls nötig (E17), Store-Eintrag (G4), Edition mit Play Billing (E14), Release 1.0.0.
4. **Eigentümer, ein anderes Mal:** Prüfungen auf einem echten Gerät (TalkBack mit Gesten, Kaltstart, B-11, B-13); der Agent nutzt nur den Emulator (D-76).
5. **Nach dem Release:** Jubiläen und der Meilenstein an Tag 50 (D-76), dann 1.1 Mondphasen.
6. **Kleine Reste:** Design-Plan Punkt 8 (Mindestschrift 12 px) und die Prüfbreite 375 px aus Punkt 9, noch nicht beauftragt; die automatische Prüfung je Pull Request aus Punkt 9 steht seit V07.0 (F-09).

## 11 · Ergänzungen nach der Freigabe (26.11.2026)

Der Eigentümer hat den Masterplan nach unabhängiger Prüfung grundsätzlich freigegeben, mit folgenden Ergänzungen. Paketstruktur und alle Qualitäts-Gates bleiben bestehen; der Aufwand bis 1.0 steigt um ≈ 2–3 Sitzungen.

| # | Ergänzung | umgesetzt in |
|---|---|---|
| R1 | Leistungsbudgets gegen eine feste Referenzbasis und mit absoluten Obergrenzen, nicht nur +25 % zur Vorversion | §6 „Leistungsbudgets“, `INFORMATION_ARCHITECTURE.md` §7 |
| R2 | Mindestkontrast für jeden relevanten Lesetext, nicht nur im Median | §6 „Mindestkontrast“, V03.5 |
| R3 | Lokale Sicherung und Wiederherstellung spätestens für 1.0, unabhängig vom späteren PDF-Export | V03.1 (Format), V07.3 (UI), `INFORMATION_ARCHITECTURE.md` §5.7, `PRODUCT_SYSTEMS.md` E5/E6 |
| R4 | Teilbare Archetypkarte schon in V04 | V04.7, `PRODUCT_SYSTEMS.md` C11 und J2 |
| R5 | Numerologie als zweite Säule der Identität, eng verbunden mit Archetypen, Tagesorakel und Grimoire | V06.6, `PRODUCT_SYSTEMS.md` C10 und G9–G13, `PRODUCT_VISION_V2.md` §2 und §5 |
| R6 | Virtuelle Talismane und Sammelobjekte nicht streichen, sondern als kostenlose spätere Entdeckung im Backlog; keine Lootboxen, keine virtuelle Währung | §4 (1.3+), `PRODUCT_VISION_V2.md` §5, `PRODUCT_SYSTEMS.md` K, `docs/BACKLOG.md` |
| R7 | Premium-Decks und spirituelle Themenreisen als langfristige Monetarisierung | `MONETIZATION_CONCEPT.md` §2.4, §4 (1.2, 1.3+), `PRODUCT_SYSTEMS.md` K |
