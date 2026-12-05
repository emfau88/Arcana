# Kontrolle Kleine Arkana auf `main` · 05.12.2026

Geprüft wurde `main` @ `02a04de` (Merge von #41), Version 0.9.3, in einem eigenen Worktree. Nur geprüft und berichtet: nichts behoben, nichts hochgeladen, Play Console nicht geöffnet, kein Release-Schlüssel, Version unverändert. Die Rohdaten der Messungen lagen nur im Temp-Ordner der Sitzung und sind nicht im Repo; die Zahlen stehen hier.

## Ergebnis in einem Satz

Alles funktioniert, kein Fehler in der App gefunden, alle Leistungsgrenzen aus `MASTER_ROADMAP_V2.md` §6 eingehalten. **Die Leistung muss nicht verbessert werden.** Drei Punkte zum Kontrollieren, siehe unten.

## Prüfpunkte

| Prüfpunkt | Urteil | Zahlen |
|---|---|---|
| `npm run check` | PASS | 534 Unit-Tests in 62 Dateien, Inhalts-Gate 0 Fehler / 0 Warnungen, Start-JS 154,5 kB (≤ 160), Bundle-Budgets PASS |
| E2E (`npx playwright test`) | PASS | 88 bestanden, 96 bewusst übersprungen, 0 fehlgeschlagen |
| Browser DE und EN, 360 px | PASS | Legung mit dem König der Münzen (Farbzeichen im Medaillon, `.ocard__num--minor.is-court`), gespeichert, nach Neuladen aus dem Tagebuch geöffnet. Kapitel „Karten“ mit 78 von 78 in fünf Abschnitten. Kartenseite der Königin der Stäbe mit Bild, Essenz, Schlagworten, „Was das Bild zeigt“, „Erschienen in“. Suche findet alle vier Königinnen und das Ass der Münzen. Tageskarte steht anfangs auf „Große Arkana“; mit „Alle 78 Karten“ ein Tag mit einer Kleinen mit Schlagworten, Botschaft, Reflexion, Mini-Ritual, „… von 78 Karten entdeckt“. Keine Konsolenfehler, keine fehlgeschlagenen Anfragen, kein seitliches Scrollen |
| Texte gegen das Kartenbild | PASS (Stichprobe) | Königin der Stäbe, Fünf der Kelche, Ritter der Münzen, König der Münzen: Bildtext und Bild stimmen überein |
| Premium-Schatten an Tagen mit einer Kleinen | PASS, nur Unit-Test | `tests/unit/minor-shadow-panel.test.tsx`, `tests/unit/shadow.test.ts` (ohne echten Kauf nicht anders prüfbar) |
| `scripts/perf.mjs`, 5 Läufe, Zufallskarte (Der Teufel) | PASS | Rohwerte: Erststart 975 ms, „Heute“ 1.113 ms, FCP 520 ms, LCP 1.076 ms; Übertragung „Heute“ 698 KB, davon Bilder 286 KB (verdeckt 750 / 347 KB); Erststart 685 KB; Aufdecken 55 fps, 1 Ruckler, schlechtester Frame 83 ms; Leerlauf 0 Animationen |
| `scripts/perf.mjs --card-at 0.6218 --all-cards` (Königin der Stäbe, größtes Bild) | PASS | Übertragung „Heute“ 798 KB, davon Bilder 379 KB (≤ 900 / 600); Aufdecken 55 fps, 1 Ruckler, 100 ms; Leerlauf 0 |
| A/B gegen `03abb3c` und v0.9.3, `scripts/perf-ab.mjs --runs 10`, normiert | PASS | Erststart 1.560 ms (v0.9.3: 1.500), „Heute“ 1.219 ms (1.228), FCP 583 ms (560), LCP 1.183 ms (1.103); Grenzen 1.600 / 1.250 / 900 / 1.400 |
| Kapitel „Karten“, alle 78 entdeckt, Browser, 412 × 915, CPU 4×, 40 ms / 10 Mbit, Cache aus | PASS, knapp | Erste Karte nach 1,18 s, Bilder des ersten Bildschirms nach 1,30 s, Netzruhe nach 2,15 s. Beim Öffnen 883 KB, davon Bilder 480 KB in 25 Dateien (Grenze 900 / 600). Scrollen mit etwa 1.500 px/s: 58 fps, 0 Frames über 50 ms, schlechtester 33 ms. Schnell mit etwa 4.900 px/s: 52 fps, 0 über 50 ms, schlechtester 33 ms. In 19 Stichproben kein leeres Bild im Bildschirm. Nach dem ganzen Kapitel 1.772 KB (82 Bilder, je Vorschaubild etwa 16 KB) |
| Android 16, `Arcana_API36`, kalt gestartet: `scripts/android-ka.mjs` | PASS | 6/6 |
| Android: `scripts/android-evidence.mjs` | PASS im zweiten Lauf | Erster Lauf 12/13: „Kaltstart behält die Tageskarte“ FAIL, weil der Start 13 s dauerte (Emulator mit 2 GB und etwa 800 MB im Swap); der Screenshot zeigt die richtige Karte. Nach neuem Kaltstart 13/13, Kaltstart Debug im Median 1,67 s (≤ 3,0 s) |
| Android: Kapitel „Karten“ mit 78 Karten gescrollt | PASS | 78 Karten, keine leere Fläche. Schnelles Wischen 55 fps, schlechtester Frame 133 ms (in dem Lauf lief ein Screenshot mit); langsames Wischen 59 fps, 2 Frames über 50 ms, schlechtester 100 ms. Erste Bilder nach 1,4 bis 1,9 s |
| Debug-APK | – | 23,3 MB (23.289.993 Byte) |
| Release-APK, Kontrast, Android 14, echtes Gerät | NOT RUN | nicht Teil dieser Kontrolle |

## Was man kontrollieren sollte

1. **Zwei Sätze für den Lektor.** „Andere spüren deinen Schwung“ (Ass der Stäbe, Rolle „Licht“) und „Andere folgen dir gern“ (König der Stäbe, Rolle „Licht“) sagen, was andere fühlen. Das grenzt an die Regel „keine Aussagen über Gedanken anderer“. Kein Fehler, eine Geschmacksfrage.
2. **Kapitel „Karten“ knapp unter der Datengrenze.** Mit allen 78 entdeckten Karten lädt das Kapitel beim Öffnen 883 KB, 17 KB unter 900. Chrome lädt dabei etwa 21 Vorschaubilder (309 KB), obwohl etwa 6 zu sehen sind. Die übrigen kommen erst beim Scrollen; die bisherige Messweise zählt nur bis zur Netzruhe nach dem Öffnen. Wird die Grenze später überschritten, wäre der unsichtbare Schritt ein eigener, kleinerer Vorlauf für das Nachladen (etwa ein Bildschirm statt 1.250 bis 2.500 px bei Chrome); das spart etwa 200 KB beim Öffnen. Gefahr: Beim sehr schnellen Wischen könnten Bilder dann später erscheinen, und das wäre sichtbar. Darum jetzt nicht empfohlen.
3. **Geschwindigkeit bei der nächsten Version wieder messen.** In diesem einen A/B-Durchgang lag der Erststart 4 % und LCP auf „Heute“ 7 % über v0.9.3, „Heute“ selbst 0,7 % darunter. Alles unter den Grenzen; mit einem Durchgang nicht von Streuung zu trennen.

Dazu ein Hinweis ohne Handlungsbedarf: Mit „Alle 78 Karten“ zählt „Heute“ jede gespeicherte Kartenkennung (`src/features/today/Today.tsx:185`, `collection.size`), auch unbekannte. Gesehen nur mit absichtlich falschen Testdaten („80 von 78“); im normalen Gebrauch nicht erreichbar, und die Wiederherstellung einer Sicherung prüft die Kennungen gegen den Katalog.

## Schon bekannt: Stand bei dieser Kontrolle

- „Heute“ 3 bis 5 % langsamer als v0.9.3: in diesem Durchgang nicht zu sehen (−0,7 %).
- Schlechtester Frame beim Aufdecken hängt an der Karte: diesmal 83 und 100 ms, kein Wert über 120 ms.
- Release-APK unsigniert 21,9 MB: nicht neu gemessen.

## Wie gemessen

- Kapitel „Karten“ zeigt nur entdeckte Karten. Für alle 78 wurde eine echt gespeicherte Legung 26-mal mit je drei anderen Karten in IndexedDB kopiert, danach neu geladen.
- Alte Builds für den A/B-Vergleich: per `git archive` geholt, mit `export default { base: './' }` gebaut und ausgeliefert (Ports 5192, 5193; neuer Stand 5191).
- Emulator: `adb` war nach dem zweiten Kaltstart „unauthorized“; behoben, indem der adb-Server mit beiden vorhandenen Schlüsseln in `ADB_VENDOR_KEYS` neu gestartet wurde, ohne etwas am Gerät zu ändern.
