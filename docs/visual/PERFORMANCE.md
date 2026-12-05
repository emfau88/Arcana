# PERFORMANCE · Messung vor und nach dem Visual Overhaul

Ziel: Der Qualitätssprung darf die App nicht spürbar langsamer machen. Gemessen wird immer mit demselben Skript unter denselben Bedingungen.

## Verfahren (reproduzierbar)

```
npm run build && npm run preview            # Port 5181
node scripts/perf.mjs http://127.0.0.1:5181/ --runs 5 --out docs/visual/perf/<name>.json
```

Feste Bedingungen: Playwright-Chromium headless, 412 × 915 bei 2× Pixeldichte (mobil), de-DE, **CPU 4× gedrosselt**, Netz emuliert (40 ms, 10 Mbit/s), Browser-Cache pro Lauf aus. Median aus 5 Läufen.

| Szenario | Was | Grenze nach Overhaul |
|---|---|---|
| first-launch | frisches Profil bis Willkommen sichtbar | ≤ +25 % gegenüber Basis |
| today | wiederkehrend bis „Heute“ sichtbar | ≤ +25 %, LCP ≤ 1,8 s |
| Übertragung | KB gesamt / davon Bilder für „Heute“ | ≤ 600 KB Bilder pro Screen |
| reveal | Bilder pro Sekunde während der Enthüllung (1 Lauf, nur beim ersten Öffnen am Tag möglich) | ≥ 50 fps, ≤ 2 Ruckler > 50 ms |
| idle | laufende Animationen 12 s nach der Enthüllung | **0** (E5: vollständige Ruhe) |

> **Ab QG-V03 (D-39, R1):** Maßgeblich sind die **absoluten Obergrenzen** gegen die feste Referenz `main` @ `03abb3c` (`docs/product/MASTER_ROADMAP_V2.md` §6 „Leistungsbudgets“): Erststart ≤ 1.600 ms, „Heute“ sichtbar ≤ 1.250 ms, FCP ≤ 900 ms, LCP ≤ 1.400 ms, Übertragung ≤ 900 KB (Bilder ≤ 600 KB), Start-JS ≤ 160 KB gzip, Enthüllung ≥ 50 fps mit ≤ 2 Rucklern und schlechtestem Frame ≤ 120 ms, Leerlauf 0, Android-Kaltstart ≤ 3,0 s, APK ≤ 25 MB. Die relativen Grenzen in der Tabelle oben galten für das V02-Gate. Bei belastetem Rechner wird die Referenz im selben Lauf abwechselnd mitgemessen und jeder Wert auf sie normiert.

Android-Kaltstart: `node --experimental-strip-types scripts/android-evidence.mjs <dir> --startup-only` (Median aus 5, Emulator `emulator-5554`). Nur aussagekräftig bei ruhigem Rechner (CPU-Last < 20 % vor dem Start).

## Basis: `main` @ `03abb3c` (Deck v2, vor dem Overhaul), 26.11.2026

Rohdaten: `docs/visual/perf/baseline-main-03abb3c.json`

| Szenario | Median |
|---|---|
| first-launch | sichtbar nach 1327 ms · FCP 548 ms · LCP 1012 ms · 406 KB (Bilder 214 KB) |
| today | sichtbar nach 996 ms · FCP 496 ms · LCP 896 ms · 536 KB (Bilder 306 KB) |
| reveal | 56 fps · schlechtester Frame 83 ms · 1 Ruckler |
| idle | 0 laufende Animationen |

**Android-Kaltstart: BLOCKED (nicht reproduzierbar).** Lauf am 26.11.2026 bei 63 % Rechnerlast: Läufe 17,3 / 12,1 / 4,6 / 15,7 / 5,4 s. Das ist Rechnerlast, nicht die App: Frühere Messung auf ruhigem Rechner ergab 2,4 s. Ursache u. a. ein laufender Vite-Server eines anderen Projekts (nicht angefasst). Die Messung wird auf ruhigem Rechner vor und nach V02 wiederholt.

## Zwischenstand V02-Grundlagen (Vektor-Welt, ohne A01), 26.11.2026

Rohdaten: `docs/visual/perf/v02-groundwork-vector.json`

| Szenario | Basis | V02-Grundlagen | Bewertung |
|---|---|---|---|
| first-launch sichtbar | 1327 ms | 980 ms | ok (Streuung) |
| today sichtbar / FCP / LCP | 996 / 496 / 896 ms | 1087 / 736 / 1004 ms | ok, innerhalb +25 % bei „sichtbar“. FCP höher durch Welt-Ebene, im Auge behalten |
| today Übertragung | 536 KB (Bilder 306) | 498 KB (Bilder 261) | ok |
| reveal | 56 fps, 1 Ruckler | 54 fps, 1 Ruckler (schlechtester Frame 117 ms) | ok, Nachmessung mit A01 |
| idle | 0 | **0** | PASS (E5) |


## Mit A01 + A02 (gemalte Welt), 26.11.2026

Rohdaten: `docs/visual/perf/v02-with-a01-a02.json`

| Szenario | Basis | Mit A01/A02 | Grenze | Ergebnis |
|---|---|---|---|---|
| first-launch sichtbar | 1327 ms | 936 ms | ≤ +25 % | PASS |
| today sichtbar | 996 ms | 1162 ms (+17 %) | ≤ +25 % | PASS |
| today LCP | 896 ms | 988 ms | ≤ 1,8 s | PASS |
| today Bilder | 306 KB | 420 KB | ≤ 600 KB | PASS |
| reveal | 56 fps, 1 Ruckler | 54 fps, 1 Ruckler | ≥ 50 fps, ≤ 2 | PASS |
| idle | 0 | 0 | 0 | PASS |

Android-Kaltstart weiter offen (Rechnerlast, siehe oben).

## V02 final (Tagesorakel, zur Freigabe), 26.11.2026

Die erste Messung des fertigen V02 hielt die Enthüllung nicht: 46–47 fps, 3 Ruckler, schlechtester Frame 183 ms. Ursache: Karte, Lichtschein und die ganze ausführliche Deutung entstanden im selben Frame. Die Lösung ist unsichtbar (D-37): Die Deutung unter dem ersten Bildschirm rendert kurz danach, das Kartenbild lädt vor dem Weltbild. Die Optik ist unverändert, das ist mit pixelgleichen Screenshots geprüft. Weniger Sterne oder Funken wurden erprobt, aber nicht übernommen (Designänderung nur nach Freigabe).

Vergleich abwechselnd im selben Zeitfenster gemessen, gleiche Bedingungen wie oben, Rechnerlast 45–60 % durch einen fremden Prozess. Absolute Werte liegen deshalb höher als bei der Basis, aussagekräftig ist der Abstand zu `main`:

| Szenario | `main` | V02 vor Fix | V02 final | Grenze | Ergebnis |
|---|---|---|---|---|---|
| reveal | 58 fps, 0–1 Ruckler | 46–47 fps, 3 Ruckler | 53–54 fps, 1–2 Ruckler, schlechtester Frame 67 ms | ≥ 50 fps, ≤ 2 | PASS |
| today sichtbar (gedeckte Deutung) | 1124 / 1038 ms | 1329 / 1386 ms (+25 %) | 1291 / 1243 ms (+17 %) | ≤ +25 % | PASS |
| today LCP | 1032 / 1028 ms | 1228 / 1272 ms | 1280 / 1240 ms | ≤ 1,8 s | PASS |
| today Bilder | 306 KB (Basis) | 411 KB | 442 KB | ≤ 600 KB | PASS |
| idle | 0 | 0 | 0 | 0 | PASS |

Rohdaten `docs/visual/perf/v02-final.json` (Standard-Skript, 3 Läufe, V02 final): first-launch 1046 ms, today sichtbar 1189 ms, LCP 1008 ms, Bilder 442 KB, idle 0. **Grenzfall reveal:** In diesem Einzellauf 46 fps, 2 Ruckler, schlechtester Frame 183 ms. Das Skript tippt im selben Moment, in dem die Seite fertig geladen ist, und dann fällt die Enthüllung mit dem Einblenden der gemalten Welt zusammen. Wer einen Augenblick später tippt (300 ms, wiederholt gemessen), bekommt 53–54 fps. Nicht weiter optimiert: Die nächsten Hebel wären sichtbar und brauchen eine Freigabe.

**Android (Emulator `Pixel_7`, Debug-APK mit V02), 26.11.2026:** Alle 13 Prüfungen sind PASS: Erststart, Fragen bis Archetyp, Tageskarte enthüllt, Drei-Karten-Orakel, Back-Regeln, Kaltstart mit derselben Karte, Flugmodus, reduzierte Bewegung, Labels und Touch-Ziele ≥ 48 dp. Einstellungen sind wiederhergestellt. **Kaltstart bis erster Screen: Median 1,95 s** (5 Läufe: 2,36 / 1,98 / 1,95 / 1,82 / 1,70 s; Debug-Build). Davor lag der Wert bei 2,4 s auf ruhigem Rechner. Der Rechner war diesmal nicht ruhig (45–75 % Last), der Wert ist also eher zu hoch als zu niedrig. Der erste Versuch brach am Archetyp-Screen ab. Das lag am Testskript: Ein Button außerhalb des sichtbaren Bereichs meldet leere Bounds, und das Skript scrollte in die falsche Richtung. Behoben in `scripts/android-evidence.mjs`. Nachweis: `evidence/v02-android-en.webp`.

## V02 · Grenzfall Enthüllung behoben (B-01, D-41), 26.11.2026

**Ursache:** Beim Aufdecken baute der Browser die Schrift-Instanzen für Titel, Schlagworte und Kernsatz sowie die Ersatzschrift für „✦“ erst im Frame der Enthüllung auf. Das ergab ein Layout von 70–90 ms bei 4× CPU-Drosselung, dazu einen zweiten kompletten Layoutdurchlauf, sobald die Kursivschrift nachgeladen war. **Lösung (unsichtbar):** Solange die Karte verdeckt ist, legt „Heute“ im Leerlauf einmal einen unsichtbaren Block mit denselben Textklassen außerhalb des Bildschirms an (D-41). Optik und Ablauf sind unverändert.

Abwechselnd gemessen, gleiche Bedingungen, Tippen direkt nach dem Laden (der Fall aus „V02 final“), 5 Runden. Rohdaten `perf/v02-b01-ab.json`:

| Stand | fps | schlechtester Frame | Ruckler > 50 ms | Grenze | Ergebnis |
|---|---|---|---|---|---|
| `main` @ `03abb3c` | 58–59 | 50–67 ms | 0–1 | – | Referenz |
| V02 vor D-41 | 49–54 | 117–133 ms | 1 | ≥ 50 fps, ≤ 120 ms, ≤ 2 | FAIL |
| V02 mit D-41 | 54–56 | 50 ms | 0 | ≥ 50 fps, ≤ 120 ms, ≤ 2 | **PASS** |

**Abgleich mit den absoluten Obergrenzen (gelten ab QG-V03, MASTER_ROADMAP §6):** Rechner ruhig (Referenz 966 ms statt 996 ms, kaum Normierung nötig).

| Kennzahl | V02 Endstand | Obergrenze | Ergebnis |
|---|---|---|---|
| „Heute“ sichtbar (15 Runden verschachtelt) | 1.175–1.230 ms, +22–27 % zu `main` (normiert ≈ 1.210–1.270 ms) | ≤ 1.250 ms | **Grenzfall** → V03.5 (B-08) |
| „Heute“ FCP | ≈ 500 ms | ≤ 900 ms | PASS |
| „Heute“ LCP | 1.008–1.096 ms | ≤ 1.400 ms | PASS |
| Übertragung / Bilder | 702–714 KB / ≤ 473 KB | ≤ 900 / ≤ 600 KB | PASS |
| Start-JS | 132,4 KB gzip | ≤ 160 KB | PASS |
| Enthüllung | 54–56 fps, schlechtester Frame 50 ms | ≥ 50 fps, ≤ 120 ms | PASS |
| Leerlauf | 0 Animationen | 0 | PASS |
| Android-Kaltstart | 1,95 s (unter Last) | ≤ 3,0 s | PASS |

D-41 verändert „Heute sichtbar“ nicht: Der Vorwärm-Block entsteht nur bei verdeckter Karte und erst nach dem Laden (geprüft: beim Laden eines aufgedeckten Tages erscheint er nie). Das V02-Gate (≤ +25 % zu `main`) liegt damit im Messrauschen an der Grenze. Laut Masterplan wird das in V03.5 gegen die absolute Grenze behoben, ohne optische Abstriche.

## V03.5 · Ladeänderungen und schlanker Abschluss (D-50, D-52), 27.11.2026

**Unsichtbare Änderungen für B-08 (D-50):** Wiederkehrende Nutzer warten beim Start nicht mehr auf das Textmodul (es lädt im Hintergrund). Die Pflanzenecken A02 laden erst nach dem `load`-Ereignis, das D-41-Vorwärmen der Schriften startet nach `load` (spätestens nach 2,5 s). Das Endbild ist gleich; die Ecken erscheinen einen Augenblick später.

**Kennzahl „Heute sichtbar“:** Sie endet in `scripts/perf.mjs` faktisch mit dem `load`-Ereignis, weil `page.goto` darauf wartet. Der Bildschirm steht im Browser schon nach ≈ 470–550 ms (≈ 40 ms später als `main`). Die Referenz wurde genauso gemessen; die Kennzahl bleibt deshalb unverändert.

| Kennzahl | Wert | Grenze | Ergebnis |
|---|---|---|---|
| „Heute“ sichtbar (eine verschachtelte Runde, V03 1.064 ms gegen `main` 907 ms) | normiert ≈ 1.168 ms; ältere Runden vor der letzten Änderung 1.212–1.315 ms | ≤ 1.250 ms | im Rahmen, **nicht abschließend** (nur eine Runde) |
| Start-JS | 132,7 kB gzip | ≤ 160 kB | PASS |
| Android-Kaltstart V03 (Emulator `Pixel_7`, Debug, Median aus 5) | 1,58 s (1,83 / 1,66 / 1,58 / 1,58 / 1,56 s); 0.2.0 im selben Lauf 1,57 s | ≤ 3,0 s | PASS |
| Android-APK 0.3.0 (Debug) | 8,1 MB | ≤ 25 MB | PASS |

**Entscheidung des Eigentümers (D-52):** Keine weiteren Messrunden in V03. Die Messung gegen die Referenz läuft vor dem geschlossenen Test (QG-V05) und in der Härtung (V07.5), weil V04 neue Bilder bringt und Messungen davor sofort veralten. Für Android zählt der Kaltstart. Reserve, falls die Messung vor QG-V05 knapp wird: Kartenbilder in 560 px Breite per `srcset`/`sizes` ausliefern (Heldenkarte höchstens 272 CSS-px), spart ≈ 60 KB bei der Rückseite.

Die Rohdaten der einen Runde aus der Vorgänger-Sitzung wurden nicht gesichert; die Werte stammen aus deren Übergabe.

## V04 · Android: Enthüllung und Teilen (B-13, B-14), 27.11.2026

Gemessen auf dem Emulator `Pixel_7` (2 GB RAM, Host-GPU über den GL-Übersetzer des Emulators, WebView 147, Debug-APK), vor jeder Serie kalt gestartet, erster Lauf nach der Installation verworfen. Werkzeuge: `scripts/android-trace.mjs` (Frames, Chrome-Trace, Versuche mit eingespieltem CSS/JS), `scripts/trace-analyze.mjs`, `scripts/android-v04.mjs`. Rohdaten: `docs/visual/perf/v04-android-b13-b14.json`.

| Messung | vorher | nachher | Grenze | Ergebnis |
|---|---|---|---|---|
| Enthüllung (fps) | 52,4–58,0 (9 Läufe) | 56,6–58,8 (7 Läufe) | ≥ 50 fps (V04.2, Emulator) | PASS |
| Enthüllung, Frames > 50 ms | 2 in jedem Lauf | 1 (6 Läufe), 2 (1 Lauf) | – | besser |
| Enthüllung, schlechtester Frame | 117–233 ms | 117–183 ms | ≤ 120 ms gilt unter Referenzbedingungen (§6) | Emulator-Wert, siehe unten |
| Tab-Wechsel zum Vergleich (schlechtester Frame) | „Heute“ 167–233, „Grimoire“ 100–117, „Ich“ 67, „Orakel“ 33–50 ms | – | – | – |
| Erste Story direkt nach dem Fragebogen | 13.215 / 13.520 ms | 230–299 ms | ≤ 1,5 s | PASS |
| Story / Beitrag online | 0,36–1,21 s / 0,13–0,25 s | 288–311 / 94–135 ms | ≤ 1,5 s | PASS |
| Story / Beitrag offline nach Kaltstart | 0,51–1,65 s / 0,16–1,61 s | 479–639 / 94–137 ms | ≤ 1,5 s | PASS |

**B-14:** Die Karte war nach ≈ 0,5 s gezeichnet; danach wartete `toBlob`, weil Chromium PNG auf dem Hauptthread nur in Leerlaufphasen kodiert und eine ganz ruhige Seite keine erzeugt (feste Fristen auf Android 4 s + 9 s). Lösung S-30: Kodierung im Worker.

**B-13:** Beim Wechsel ist der Hauptthread fast frei; der GPU-Thread rastert in Schritten zu 15–21 ms (36 verworfene Frames in 1,5 s). Einzelne Ebenen auszublenden änderte nichts. Vorladen von Schrift, Raum und Porträt auf dem Themenschritt (S-31) nimmt den zweiten langen Frame weg. Der erste bleibt und tritt auf dem Emulator bei jedem Wechsel auf einen bildreichen Screen auf; Messung auf einem echten Gerät in V07.5.

## V05 · Messung vor QG-V05 (D-52, B-08), 28.11.2026

Gemessen mit `scripts/perf.mjs` unter den festen Bedingungen, abwechselnd gegen die Referenz `main` @ `03abb3c` (eigener Build im selben Lauf), 3 Runden zu je 5 Läufen. Der Rechner war nebenher belastet (CPU-Last 40–88 %), deshalb ist jeder Wert auf die Referenz derselben Runde normiert: Wert × Basiswert ÷ Referenz. Rohdaten beider Serien: `docs/visual/perf/v05-qg-ab.json`.

**Serie A: `feature/v05-karten` @ `54dd029` (Stand des Branches)**

| Kennzahl | Runde 1 / 2 / 3 | Grenze (§6) | Ergebnis |
|---|---|---|---|
| „Heute“ sichtbar, normiert | 1.260 / 1.311 / 1.313 ms (roh 1.292 / 1.352 / 1.281 ms, Referenz roh 1.021 / 1.027 / 972 ms) | ≤ 1.250 ms | **FAIL** (alle Runden, auch roh) |
| Erststart, normiert | 1.704 / 1.500 / 1.646 ms (roh 1.193 / 1.038 / 1.150 ms, Referenz roh 929 / 918 / 927 ms) | ≤ 1.600 ms | **FAIL** (2 von 3 Runden) |
| FCP „Heute“, normiert | 543 / 561 / 528 ms | ≤ 900 ms | PASS |
| LCP „Heute“, normiert | 1.122 / 1.266 / 1.099 ms | ≤ 1.400 ms | PASS |
| Übertragung „Heute“ / davon Bilder | 780 KB / 473 KB | ≤ 900 KB / ≤ 600 KB | PASS |
| Enthüllung | 52 / 55 / 57 fps, je 1 Ruckler, schlechtester Frame 50–67 ms | ≥ 50 fps, ≤ 2 Ruckler, ≤ 120 ms | PASS |
| Leerlauf | 0 laufende Animationen | 0 | PASS |
| Start-JS | 144,6 kB gzip | ≤ 160 kB | PASS |
| Android-Kaltstart | – | ≤ 3,0 s | **NOT RUN** (Emulator aus; folgt kalt gestartet mit dem Debug-Build, vergleichbar mit V03) |
| APK | Release 12,9 MB, Debug 14,1 MB | ≤ 25 MB | PASS |

**Ursache (Ladeverlauf und CPU-Profil unter 4× Drosselung):** Seit der Referenz ist der Hauptteil des Start-JS von 121,5 auf 137,8 KB gzip gewachsen (V03 bis V05: Datenmodell, Identität, Reise, Grimoire, Legungen). Der Browser braucht länger, bis er den Code ausgeführt und die Seite einmal aufgebaut hat; erst dann fragt er Kartenrückseite und Raumbild an. Die Rückseite startet bei ≈ 722 ms statt ≈ 608 ms, und `bg-today-720` und die Rückseite halten das `load`-Ereignis auf, an dem die Kennzahl endet. Die Bilder selbst sind nicht der Engpass: Übertragung und Bildanteil liegen deutlich unter den Grenzen.

**Versuch: Kartenbilder in 560 px (S-60, Reserve aus D-52), nicht übernommen.** Große Karten luden per `srcset`/`sizes` eine 560 × 840-Fassung (Bildqualität geprüft, PSNR ≥ 35 dB). Serie B, gleiche Bedingungen: Bilder auf „Heute“ 318–352 KB statt 473 KB, aber „Heute“ sichtbar normiert 1.260 / 1.297 / 1.357 ms, also kein messbarer Gewinn; Erststart 1.572 / 1.718 / 1.827 ms. Die Enthüllung hatte 2 / 3 / 3 Ruckler (schlechtester Frame 83–117 ms) gegen je 1 in Serie A und bei der Referenz; ob das an der Änderung lag oder am Rauschen (eine Messung je Runde), ist offen. Weil die Änderung das Problem nicht löst und ein Risiko für die Enthüllung trägt, ist sie zurückgenommen; der Stand des Branches ist Serie A.

**Ergebnis:** B-08 ist nicht behoben. Zwei absolute Grenzen werden gerissen: „Heute“ sichtbar um ≈ 10–60 ms (normiert), der Erststart in zwei von drei Runden um ≈ 50–100 ms. Alle übrigen gemessenen Grenzen halten.

**Optionen (Entscheidung beim Eigentümer):**

| Option | Was | Sichtbar? | Aufwand mit neuer Messung | Erwartung |
|---|---|---|---|---|
| 1 · Kleine Variante (Empfehlung) | Orakel, Willkommen mit Fragebogen und die Detailteile des Grimoires erst bei Bedarf laden und im Leerlauf vorladen; die Identität erst nach dem ersten Bild berechnen | nein | ≈ 1,5–2 h | Start-JS sinkt um geschätzt 8–12 kB gzip (Orakel, Willkommen und Grimoire-Teile sind im Quelltext ≈ 11 kB gzip), „Heute“ wird früher fertig; ob es unter 1.250 ms reicht, zeigt erst die Messung |
| 2 · Große Variante (zusätzlich) | nur die aktive Sprache der Oberflächen- und Kartentexte laden, die andere erst beim Sprachwechsel | nein | weitere ≈ 1,5–2 h | weitere ≈ 10–15 kB gzip (die Kartentexte beider Sprachen stecken im Start-JS), aber riskanter (Sprachwechsel, Tests, Content-Gate) |
| 3 · Ausnahme wie D-52 | Ergebnis hinnehmen, Behebung in der Härtung V07.5 | nein | – | QG-V05 mit dokumentierter Ausnahme |
| 4 · Raumbild nach der Karte laden | Das Gemälde erscheint einen Augenblick nach der Karte | **ja** (nur nach Rückfrage) | ≈ 1 h | „Heute“ sichtbar dürfte deutlich sinken, das Bild blendet aber sichtbar später ein |

**Entscheidung des Eigentümers (D-67, 28.11.2026):** Ausnahme wie D-52. Das Ergebnis wird hingenommen und vermerkt, V05 wird nach den übrigen QG-V05-Prüfungen gemergt. B-08 wird spätestens in der Härtung V07.5 behoben, zuerst mit Option 1, bei Bedarf mit Option 2; Option 4 nur nach Rückfrage. Bis dahin prüft jedes Gate das Start-JS-Budget (≤ 160 kB, Stand 144,6 kB), damit der Abstand nicht unbemerkt wächst.

## QG-V06 · Zahlen und Symbole gegen die Referenz und gegen v0.5.0, 28.11.2026

Gemessen mit `scripts/perf.mjs` unter den festen Bedingungen, 3 Runden. In jeder Runde liefen nacheinander drei Builds zu je 5 Läufen: die Referenz `main` @ `03abb3c`, v0.5.0 (`50601a8`, letzte freigegebene Version, für die Schrittgrenze +10 %) und V06 (`feature/v06-zahlen` @ `501bf76`). Der Rechner war nebenher belastet (CPU-Last ≈ 50 % zu Beginn), deshalb ist jeder Wert auf die Referenz derselben Runde normiert: Wert × Basiswert ÷ Referenz. Die Tageskarte wird je frischer Installation gezogen, darum zeigt jede Serie eine andere Karte; LCP und Bildgewicht hängen davon ab. Rohdaten: `docs/visual/perf/v06-qg-ab.json`.

| Kennzahl | V06, Runde 1 / 2 / 3 | v0.5.0 im selben Lauf | Grenze (§6) | absolut | Schritt V06 zu v0.5.0 (≤ +10 %) |
|---|---|---|---|---|---|
| „Heute“ sichtbar, normiert | 1.273 / 1.240 / 1.238 ms (roh 1.232 / 1.164 / 1.199 ms, Referenz roh 964 / 935 / 965 ms) | 1.204 / 1.262 / 1.217 ms | ≤ 1.250 ms | **FAIL** in Runde 1, PASS in Runde 2 und 3 | +5,8 / −1,8 / +1,7 %: PASS |
| Erststart, normiert | 1.884 / 1.907 / 1.947 ms (roh 1.207 / 1.193 / 1.247 ms, Referenz roh 850 / 830 / 850 ms) | 1.858 / 1.933 / 1.905 ms | ≤ 1.600 ms | **FAIL** (alle Runden, ebenso v0.5.0) | +1,4 / −1,3 / +2,2 %: PASS |
| FCP „Heute“, normiert | 545 / 559 / 538 ms | 529 / 550 / 542 ms | ≤ 900 ms | PASS | +3,1 / +1,5 / −0,8 %: PASS |
| LCP „Heute“, normiert | 1.209 / 1.140 / 1.176 ms | 1.065 / 1.148 / 1.139 ms | ≤ 1.400 ms | PASS | +13,5 / −0,8 / +3,2 %: PASS mit Hinweis (Runde 1 mit schwererem Kartenbild, 451 statt 397 KB) |
| Übertragung „Heute“ / davon Bilder | 728–785 KB / 394–451 KB | 704–787 KB / 397–480 KB | ≤ 900 KB / ≤ 600 KB | PASS | je nach Karte gleich |
| Übertragung Erststart | 656 KB | 630 KB | – | – | +26 KB |
| Enthüllung | 58 / 56 / 58 fps, 0 Ruckler, schlechtester Frame 33–50 ms | 55–58 fps, 0–1 Ruckler, 50–83 ms | ≥ 50 fps, ≤ 2 Ruckler, ≤ 120 ms | PASS | – |
| Leerlauf | 0 laufende Animationen | 0 | 0 | PASS | – |
| Start-JS | 147,6 kB gzip | 144,7 kB | ≤ 160 kB, Stufe ≤ +8 kB | PASS (+2,9 kB) | – |
| Android-Kaltstart (Emulator, Debug-Build) | Median 1,72 s (1,81 / 1,69 / 1,72 / 1,76 / 1,68 s), Rechner nebenher belastet | QG-V05: 1,87 s | ≤ 3,0 s | PASS | – |
| APK | Debug 15,0 MB, Release 13,8 MB (unsigniert) | Debug 14,2 MB, Release 12,9 MB | ≤ 25 MB | PASS | – |

**Ergebnis:** V06 ist nicht messbar langsamer als v0.5.0: Im selben Lauf liegen die Kennzahlen innerhalb weniger Prozent, nur LCP in Runde 1 nicht, wo V06 ein schwereres Kartenbild zog; die Schrittgrenze hält. Die beiden absoluten Grenzen aus B-08 reißen weiter, wie bei v0.5.0 im selben Lauf; das deckt die Ausnahme des Eigentümers (D-67), behoben wird B-08 spätestens in V07.5. Der Erststart liegt normiert für beide Builds höher als in QG-V05 (1.500–1.704 ms), weil die Referenz diesmal beim Erststart schneller lief (roh 830–850 statt 918–929 ms); der Erststart schwankt zwischen Läufen stärker als „Heute“, und die Normierung überträgt das. Das V06-Ziel für das Start-JS (≤ 146,8 kB) ist als Prüfgröße entfallen (D-71); Grenze 160 kB und Stufe +8 kB halten.

## V07.0 · Schnellerer Start (B-08, Audit F-03, D-76), 29.11.2026

**Verfahren geändert.** Das Serienverfahren aus QG-V06 (`scripts/perf.mjs`, je Runde drei Builds nacheinander zu je 5 Läufen) war an diesem Abend nicht brauchbar: Die Rechnerlast schwankte während der Serien so stark, dass schon die Referenz zwischen den Runden von 734 bis 1.882 ms (Erststart, roh) sprang und v0.6.0 in Runde 2 bei „Heute“ 1.467–1.914 ms lag statt ≈ 1.100 ms. Normiert man auf eine Referenz, die zu einer anderen Zeit lief, misst man die Last, nicht die App. Rohdaten der drei Runden (mit einem Zwischenstand von V07.0): `docs/visual/perf/v07-b08-series.json`.

Neu ist darum `scripts/perf-ab.mjs`: dieselben festen Bedingungen wie `perf.mjs`, aber die Builds wechseln sich **Lauf für Lauf** ab, und die Reihenfolge dreht sich in jedem Lauf um. Eine Lastspitze trifft so alle Builds gleich. Gemessen werden Erststart und „Heute“ sichtbar, je mit FCP und LCP, 10 Läufe pro Build, Median. Gegenprobe: v0.6.0 landet damit normiert bei 1.936 ms Erststart und 1.307 ms „Heute“, also dort, wo QG-V06 V06 mit dem Serienverfahren an einem ruhigeren Rechner sah (1.884–1.947 ms und 1.238–1.273 ms).

```
npm run build                                   # je Build in einem eigenen Ordner, dann vite preview auf eigenem Port
node scripts/perf-ab.mjs --runs 10 --out docs/visual/perf/<name>.json ref=http://127.0.0.1:5191/ v060=http://127.0.0.1:5192/ v07=http://127.0.0.1:5193/
```

**Ursachen** (Chrome-Trace mit Netzwerk-Wasserfall, gleiche Bedingungen):

1. Das Vorladen der übrigen Screens im Leerlauf begann schon ≈ 490 ms nach dem Start, mitten im Laden. Rund 20 Chunks und Stylesheets konkurrierten mit den Bildern und dem Hauptthread.
2. Beim ersten Start zeichnete die App zuerst den ganzen „Heute“-Screen, samt Anfrage für Raumbild und Karte, und leitete erst danach auf Willkommen um.
3. Orakel, Fragebogen mit Enthüllung und die Detailseiten des Grimoires lagen im Start-JS, und der erste Start wartete auf das Textmodul der Fragen.

**Behebung** (drei Schritte; auf dem Bildschirm fällt nur ein kurzes Zwischenbild weg):

- A: Orakel, Fragebogen mit Enthüllung und die Grimoire-Details sind eigene Chunks. Willkommen und die gemeinsamen Teile der Detailseiten liegen in eigenen kleinen Dateien, damit kein Chunk Orakel oder Grimoire mitzieht. Der erste Start wartet nicht mehr auf die Texte der Fragen. Start-JS 149,6 → 143,7 kB gzip. A allein brachte den Erststart nicht unter die Grenze (Serie, Runde 1: normiert ≈ 1.660 ms).
- B: Das Vorladen beginnt erst nach dem `load`-Ereignis des Browsers und dann im Leerlauf.
- C: Beim ersten Start zeichnet die App direkt das Ziel der Weiterleitung, also Willkommen. Sichtbar ist nur, dass „Heute“ nicht mehr für einen Frame aufblitzt, bevor Willkommen erscheint. Im Trace steht Willkommen jetzt nach ≈ 500 ms im DOM statt nach ≈ 860 ms (v0.6.0).

**Zwei Korrekturen nach den Prüfungen** (beide wirken erst nach dem ersten Bild; das Start-JS bleibt bei 143,7 kB):

- Die Weiterleitung liest die Adresse beim Ausführen neu, statt eine ältere Kopie zu nutzen. Seit C stehen „Heute“ und die Tab-Leiste schon da, bevor die Weiterleitung die Adresse korrigiert. Ein Sprung in dieser Lücke wurde von der verspäteten Weiterleitung überschrieben; im E2E-Test war das der Sprung auf „Ich“. Gegenprobe mit 30 Wiederholungen: Die alte Fassung scheiterte 4-mal, die neue nie.
- Ausgelagerte Screens erscheinen sofort, wenn ihr Chunk schon geladen ist (`src/app/chunk.tsx` statt `React.lazy`). `lazy` zeigte beim ersten Öffnen eines Screens in jedem Fall kurz die leere Ersatzfläche, und React lässt sie mindestens 300 ms stehen. Auf dem Emulator dauerte es vom Tippen auf „Begin“ bis zur ersten Frage 330–350 ms, davon rund 300 ms mit leerer Fläche. Jetzt sind es 30–75 ms ohne leere Fläche, auch bei sofortigem Tippen (`scripts/android-tap-latency.mjs`, Bild `docs/visual/evidence/v07-0-android.webp`). Nach demselben Mechanismus zeigten vermutlich schon seit V04 die damals ausgelagerten Screens (Ich, Entdecken, Buch und weitere) beim ersten Öffnen diese leere Fläche; für v0.6.0 ist das nicht gemessen. Auch dort entfällt sie jetzt.

**Ergebnis auf dem Endstand** (`docs/visual/perf/v07-b08-ab-final.json`, 29.11.2026 gegen 1 Uhr, CPU-Last 40 % vor und 46 % nach dem Lauf, Emulator vorher beendet; normiert wie bisher: Wert × Basiswert ÷ Referenz im selben Lauf):

| Kennzahl | V07.0 normiert (roh) | v0.6.0 im selben Lauf, normiert (roh) | Referenz `03abb3c` roh | Grenze (§6) | Urteil |
|---|---|---|---|---|---|
| Erststart | **1.561 ms** (895, Läufe 855–929) | 1.930 ms (1.107) | 761 ms (737–807) | ≤ 1.600 ms | **PASS**, 39 ms Abstand |
| „Heute“ sichtbar | **1.166 ms** (1.042, Läufe 986–1.123) | 1.202 ms (1.074) | 890 ms (754–915) | ≤ 1.250 ms | **PASS** |
| FCP „Heute“ | 381 ms (450) | 393 ms (464) | 586 ms | ≤ 900 ms | PASS |
| LCP „Heute“ | 993 ms (922) | 995 ms (924) | 832 ms | ≤ 1.400 ms | PASS |
| FCP / LCP Erststart, roh | 446 / 632 ms | 462 / 902 ms | 474 / 672 ms | – | – |
| Start-JS | 143,7 kB gzip | 147,6 kB | – | ≤ 160 kB | PASS |

Zwei Läufe davor, auf dem Stand vor den beiden Korrekturen: Erststart 1.567 und 1.586 ms, „Heute“ 1.159 und 1.222 ms; v0.6.0 im selben Lauf 1.953 und 1.936 ms beziehungsweise 1.278 und 1.307 ms (`docs/visual/perf/v07-b08-ab-1.json` nur „sichtbar“, `docs/visual/perf/v07-b08-ab.json` mit FCP und LCP). Über alle drei Läufe liegt V07.0 unter beiden Grenzen: Erststart 1.561–1.586 ms, „Heute“ 1.159–1.222 ms. Gegenüber v0.6.0 ist der Erststart roh 18–20 % schneller, „Heute“ 3–9 %. „Heute“ schwankt zwischen den Läufen stärker: v0.6.0 lag im letzten Lauf mit 1.202 ms ebenfalls unter der Grenze, in den beiden anderen darüber.

**Einordnung:** B-08 ist mit Option 1 behoben, ohne die Optik zu ändern. Sichtbar ist nur, dass zwei kurze Zwischenbilder wegfallen: das Aufblitzen von „Heute“ beim ersten Start und die leere Fläche beim ersten Öffnen eines ausgelagerten Screens. Der Erststart hat 14–39 ms Abstand zur Grenze (1–2,5 %). Die Leistungsmessung auf dem Endstand in V07.5 prüft das erneut; reicht es dann nicht, folgt Option 2 (nur die aktive Sprache im Start-JS, unsichtbar). Nicht neu gemessen, weil die Änderung sie nicht berührt: Übertragung und Bilder, Enthüllung, Leerlauf, APK. Android-Emulator (Debug-Build, nach den Korrekturen): `scripts/android-evidence.mjs` 13/13 PASS, Kaltstart bis zum ersten Screen Median 1,38 s (Grenze 3,0 s).

## V07.3 · Sicherung mit 1.000 Einträgen und großer Bestand (Audit F-17, S-75), 29.11.2026

Gemessen auf dem Emulator (`emulator-5554`, Pixel-7-AVD, Debug-Build) mit einer synthetischen Sicherung aus `scripts/make-backup-sample.ts`: 1.000 Tageskarten, 1.000 Legungen und 1.000 Einträge (3,6 MB). Ablauf und Zeiten: `scripts/android-backup.mjs`, Screenwechsel: `scripts/android-large-data.mjs`. Rohdaten: `docs/evidence/v07-sicherung/android-backup.json` und `android-large-data.json`.

| Messung | Grenze | Ergebnis |
|---|---|---|
| Erstellen: Tippen bis zur fertigen Datei für den Speichern-Dialog | ≤ 2 s | 93–95 ms (drei Läufe), PASS |
| Datei lesen und prüfen bis zur Vorschau | – | 86–114 ms |
| Wiederherstellen: „Ersetzen“ bis „Heute“ | ≤ 3 s | 792–1.105 ms, PASS |
| Schreiben der 3,6-MB-Datei über den Dialog (Host-Uhr, mit Abfrage) | – | ≈ 0,5–0,9 s |
| Kaltstart mit dem großen Bestand, FCP im WebView | – | 780–968 ms (Grenze für den Erststart gilt dem Browser-Lauf, §6) |

**Screenwechsel mit dem großen Bestand** (Zeit bis zur letzten Änderung der Seite, längste Aufgabe über 50 ms):

| Screen | vorher | nachher |
|---|---|---|
| Grimoire › Tagebuch | 2.538–2.784 ms, längste Aufgabe 3.002–3.047 ms | 63–72 ms, längste Aufgabe 65–79 ms |
| Tagebuch bis zur letzten von 3.001 Zeilen scrollen | – | alle Zeilen erreicht, längster Schritt 211–275 ms |
| Grimoire, Reise, Karten, Kartenseite, Ich, Entdecken, Orakel, Heute | ≤ 554 ms beim ersten Öffnen | ≤ 254 ms |
| Tageskarte enthüllen bis zum Titel | 762 ms (frische App: 730 ms, die Zeit ist die Animation) | 751 ms |

Ursache im Tagebuch: Es zeichnete alle 3.001 Zeilen auf einmal, mit rund 8.000 Kartenbildern und 71.000 Elementen (Skript 1,4 s, Layout 0,9 s, Stil 0,6 s, insgesamt 5,5 s Hauptthread). Unsichtbar behoben: zuerst 50 Zeilen, weitere 50, sobald das Ende der Liste näher als 1.200 px kommt; jede neue Suche beginnt oben; gezeichnete Zeilen werden nicht neu gezeichnet; die Tageskarten und Legungen der Zeilen kommen aus einer Zuordnung statt aus einer Suche je Zeile. Die übrigen Ableitungen über alle Daten (F-17) bleiben ohne zentralen Zwischenspeicher, weil kein anderer Screen auffiel (`docs/BACKLOG.md`).

Dabei gefunden und behoben: Mit der 3,6-MB-Datei stürzte die App beim Öffnen des Speichern-Dialogs ab (`TransactionTooLargeException`), weil Capacitor die Optionen des Aufrufs im gespeicherten Zustand der App ablegt. Der Text wartet jetzt im privaten App-Cache (S-75).

## V07.5 · Release-Build und Kaltstart (D-77, S-76), 29.11.2026

Emulator `Pixel_7` (2 GB), vor den Messungen kalt gestartet. Kaltstart bis zum ersten Screen nach `scripts/android-evidence.mjs --startup-only` (Logcat: Prozessstart bis zur ersten Kartenbild-Anfrage), je fünf Läufe mit `force-stop` dazwischen, Median. Der Release-Build schreibt die Log-Zeilen von Capacitor nicht, die die Messung liest. Gemessen wurde darum mit einer Variante, die nur `loggingBehavior: "production"` in die erzeugte `capacitor.config.json` schreibt; Web-Dateien und Signatur sind dieselben.

| Build | Reihe 1 | Reihe 2 | Grenze | Ergebnis |
|---|---|---|---|---|
| Release (Testschlüssel, nicht debuggbar) | 873 ms (3.375 / 1.355 / 873 / 832 / 755) | 836 ms (906 / 881 / 832 / 836 / 767) | ≤ 3,0 s (Ziel ≤ 2,5 s) | PASS |
| Debug | 1.314 ms (2.332 / 1.415 / 1.314 / 1.291 / 1.275) | 1.413 ms (3.536 / 1.345 / 1.413 / 1.404 / 1.414) | ≤ 3,0 s | PASS |

Der erste Lauf nach einer Installation ist jeweils der bekannte Ausreißer. Der Release-Build startet rund 40 % schneller als der Debug-Build. Die Web-Dateien sind in beiden gleich; der Unterschied kommt aus dem Android-Teil (eine debuggbare App läuft langsamer, und das Baseline-Profil in der APK wird nur für Release angewendet). APK: Release 13,8 MB (≤ 25 MB). Rohdaten: `docs/evidence/v07-haertung/startup-*.json`, `release-apk.json`.

Enthüllung (Debug, `scripts/android-v04.mjs`): 59 fps, ein Ruckler von 100 ms im zweiten Lauf nach dem Neustart des Emulators (PASS). Der erste Lauf direkt nach dem Booten lag bei 34 fps, drei Läufe auf dem Emulator, der vorher Stunden mit 1.000 Einträgen je Speicher gelaufen war, bei 43 fps. Das bestätigt die Regel, vor Messungen kalt zu starten und den ersten Lauf nicht zu werten. Maßgeblich ist die Endmessung bei QG-V07.

## QG-V07 · Endstand von V07 gegen die Referenz (D-80, S-80), 29.11.2026

Verfahren wie V07.0: `scripts/perf-ab.mjs`, Builds Lauf für Lauf im Wechsel, 10 Läufe je Build, Median, normiert auf die Referenz im selben Lauf (Wert × Basiswert ÷ Referenz-Messwert). Dazu einmal `scripts/perf.mjs` auf dem Endstand für Übertragung, Enthüllung und Leerlauf. Gemessen auf dem Build `index-BW2gFuMp.js`; danach kamen nur noch Textkorrekturen in DE und EN dazu (Start-JS unverändert 147,0 kB).

**Zwei Befunde auf dem Weg dorthin** (Ursachen und Alternativen in `docs/SELF_DECISIONS.md` S-80):

1. **LCP „Heute“** lag in der ersten Messung bei 1.632, 1.429 und 1.365 ms, rund 300 ms über v0.6.0. Bisektion: Die Ziffernschrift der Teilen-Bilder (V07.1) stand als `@font-face` im vorgeladenen Teilen-Stylesheet; ihr spätes Eintreffen ließ Chrome neu zeichnen und das Raumbild als größtes Element zählen. Jetzt meldet der Teilen-Code die Schrift erst beim Zeichnen an (`docs/visual/perf/v07-qg-vor-vorlauf-*.json` ist der Stand nach dieser Korrektur).
2. **Erststart** danach 1.604–1.634 ms, knapp über 1.600 ms. Im selben Lauf: V07 1.615 ms, Endstand V07.0 1.588 ms (`v07-qg-vs-v070.json`). Eine Probe ohne alle englischen Texte (−17 kB Start-JS, also mehr als Option 2) brachte nur 21 ms roh (`v07-qg-option2-probe.json`). Der Erststart endet mit dem `load`-Ereignis, und das wartet auf die Bilder von Willkommen, die erst nach dem Lesen der Datenbank angefragt wurden. Behoben mit einem Vorlauf: Das erste Modul fragt nur, ob die Datenbank existiert, und lädt dann sofort die Bilder des wahrscheinlich ersten Screens (Willkommen oder „Heute“). Die Bilder starten bei ≈ 380 statt ≈ 470 ms, nichts wird doppelt geladen. Im selben Lauf danach: V07 1.532 ms, V07.0 1.609 ms; „Heute“ 1.152 statt 1.258 ms (`v07-qg-vorlauf-vs-v070.json`).

**Ergebnis auf dem Endstand** (29.11.2026 gegen 16 Uhr, drei Läufe zu je 10 Wiederholungen, CPU-Last vor den Läufen 18, 10 und 13 %, Emulator aus: `docs/visual/perf/v07-qg-ab-1.json` bis `-3.json`, dazu `v07-qg-perf.json`):

| Kennzahl | V07 normiert (roh), Läufe 1 / 2 / 3 | v0.6.0 im selben Lauf, normiert | Grenze (§6) | Urteil |
|---|---|---|---|---|
| Erststart | **1.505 / 1.518 / 1.514 ms** (846 / 851 / 866) | 1.969 / 1.962 / 1.925 ms | ≤ 1.600 ms | **PASS**, 82–95 ms Abstand |
| „Heute“ sichtbar | **1.157 / 1.115 / 1.208 ms** (1.023 / 968 / 1.001) | 1.119 / 1.257 / 1.417 ms | ≤ 1.250 ms | **PASS** |
| FCP „Heute“ | 387 / 554 / 449 ms (460 / 456 / 456) | 390 / 557 / 461 ms | ≤ 900 ms | PASS |
| LCP „Heute“ | 987 / 1.018 / 1.122 ms (908 / 884 / 902) | 983 / 1.092 / 1.289 ms | ≤ 1.400 ms | PASS |
| FCP / LCP Erststart, roh | 450–462 / 676–704 ms | 458–464 / 880–894 ms | – | – |
| Referenz `03abb3c`, roh | Erststart 746 / 744 / 759 ms, „Heute“ 881 / 865 / 825 ms | – | – | – |
| Übertragung „Heute“ / davon Bilder | 818 KB / 452 KB (je nach Karte, ein Lauf 714 / 347) | – | ≤ 900 / ≤ 600 KB | PASS |
| Übertragung Erststart / Bilder | 648 KB / 320 KB | – | – | – |
| Enthüllung (Browser, 4× CPU) | 59 fps, 0 Ruckler, schlechtester Frame 33 ms | – | ≥ 50 fps, ≤ 2, ≤ 120 ms | PASS |
| Leerlauf 12 s nach der Enthüllung | 0 laufende Animationen | – | 0 | PASS |
| Start-JS | 147,0 kB gzip (v0.6.0: 147,6 kB) | – | ≤ 160 kB, Stufe ≤ +8 kB | PASS |
| Schrittgrenze gegen v0.6.0 | Erststart −24 / −23 / −21 %, „Heute“ +3,4 / −11,3 / −14,7 %, LCP +0,4 / −6,8 / −13,0 % | – | ≤ +10 % | PASS |

**Einordnung:** Alle absoluten Grenzen aus §6 halten auf dem Endstand, ohne Ausnahme; die Ausnahme D-67 wird nicht mehr gebraucht. Der Erststart hat jetzt 5–6 % Abstand zur Grenze statt 1–2,5 % nach V07.0 und ist gegenüber v0.6.0 roh rund 23 % schneller. „Heute“ schwankt zwischen den Läufen wie bisher stärker; im dritten Lauf, mit der höchsten Last, lag auch v0.6.0 weit über der Grenze. Sichtbar hat sich durch die Leistungsarbeit in QG-V07 nichts geändert.

**Android (Emulator `Pixel_7`, kalt gestartet, Endstand):** Release-Build: Kaltstart bis zum ersten Screen Median 857 ms (1.613 / 846 / 857 / 788 / 972 ms, Grenze 3,0 s; Variante mit `loggingBehavior: "production"`, S-76). Enthüllung 58,8 fps, ein Frame über 50 ms (100 ms, ≤ 120). Teilen Story 506 / 601 ms (online / Flugmodus), Beitrag 102 / 197 ms (≤ 1,5 s). Scrollen mit echten Wischgesten (`scripts/android-scroll.mjs`), drei Läufe: In Lauf 2 und 3 „Heute“ 59,7–60 fps, Symbole 59,7, Archetypen 60, Reise 59,7–60, kein Frame über 50 ms. Lauf 1 direkt nach der Installation und dem Gradle-Build kam auf 55,3 / 56,7 / 55,4 / 60 fps mit einzelnen Frames von 150, 183 und 283 ms, als die Bilder zum ersten Mal dekodiert wurden; die Regel ≥ 50 fps hält auch dort. Debug-Build: Kaltstart Median 1,36 s, Enthüllung 59,2 fps mit einem Frame von 83 ms, Teilen Story 804 / 411 ms. APK Release 13,9 MB (≤ 25 MB). Rohdaten: `docs/evidence/v07-abschluss/`.

Der Kaltstart im Release-Build lag in einer ersten Messung auf dem Stand vor dem Vorlauf bei 1.083 ms, auf einem Emulator, der da schon Stunden lief. Nach dem Kaltstart des Emulators sind es auf dem Endstand 857 ms, wie in V07.5 (836–873 ms); das Erinnerungs-Plugin macht den Start also nicht messbar langsamer. Ebenso kam die Enthüllung im Debug-Build auf dem lange laufenden Emulator nur auf 43,9 fps mit einem Frame von 133 ms (FAIL, festgehalten in `debug-v04-langer-lauf`), nach dem Kaltstart des Emulators mit derselben APK auf 59,2 fps. Die Regel aus V07.5 bleibt: vor Messungen auf dem Emulator kalt starten und den ersten Lauf nach einer Installation nicht allein werten.

## QG-0.9.0 · Mond gegen die Referenz und gegen v0.8.1 (S-101), 02.12.2026

Verfahren wie QG-V07: `scripts/perf-ab.mjs` mit drei Builds Lauf für Lauf im Wechsel (Referenz `03abb3c`, v0.8.1, Endstand 0.9.0), 10 Läufe je Build, Median, normiert auf die Referenz im selben Lauf. Weil der erste Durchgang für „Heute“ knapp über der Grenze lag, liefen fünf Durchgänge statt drei (02.12.2026 zwischen 17:09 und 17:20 Uhr, Emulator aus). Dazu einmal `scripts/perf.mjs` auf dem Endstand. Dateien: `docs/visual/perf/v09-qg-ab-1.json` bis `-5.json`, `v09-qg-perf.json`.

| Kennzahl | 0.9.0 normiert, Durchgänge 1 / 2 / 3 / 4 / 5 | v0.8.1 im selben Durchgang, normiert | Grenze (§6) | Urteil |
|---|---|---|---|---|
| Erststart | 1.545 / 1.556 / 1.522 / 1.538 / 1.542 ms | 1.547 / 1.519 / 1.524 / 1.526 / 1.537 ms | ≤ 1.600 ms | PASS |
| „Heute“ sichtbar | **1.286** / 1.141 / 1.207 / 1.168 / 1.152 ms | 1.156 / 1.102 / **1.280** / 1.187 / 1.199 ms | ≤ 1.250 ms | PASS mit Hinweis |
| FCP „Heute“ | 537 / 562 / 430 / 559 / 439 ms | 530 / 560 / 434 / 550 / 442 ms | ≤ 900 ms | PASS |
| LCP „Heute“ | 996 / 963 / 1.090 / 1.014 / 936 ms | 990 / 960 / 1.112 / 1.048 / 944 ms | ≤ 1.400 ms | PASS |
| Roh, Erststart / „Heute“ | 892–898 / 1.031–1.171 ms | 877–893 / 1.017–1.104 ms | – | – |
| Referenz `03abb3c`, roh | Erststart 766–772 ms, „Heute“ 851–919 ms | – | – | – |
| Übertragung „Heute“ / davon Bilder | 846 / 443 KB (ein Lauf mit anderer Karte 741 / 347) | – | ≤ 900 / ≤ 600 KB | PASS |
| Übertragung Erststart / Bilder | 676 / 320 KB | – | – | – |
| Enthüllung (Browser, 4× CPU) | 56 fps, 1 Ruckler, schlechtester Frame 83 ms | – | ≥ 50 fps, ≤ 2, ≤ 120 ms | PASS |
| Leerlauf nach der Enthüllung | 0 laufende Animationen | – | 0 | PASS |
| Start-JS | 150,9 kB gzip (v0.8.1: 150,4 kB) | – | ≤ 160 kB, Stufe ≤ +8 kB | PASS |
| Schrittgrenze „Heute“ gegen v0.8.1 | +11,2 / +3,5 / −5,8 / −1,6 / −3,9 % | – | ≤ +10 % | PASS mit Hinweis |

**Einordnung:** Über alle 50 Läufe zusammen liegt 0.9.0 gleichauf mit der Live-Version: Erststart 1.543 ms (v0.8.1: 1.535), „Heute“ 1.161 ms (v0.8.1: 1.164). Je ein Durchgang lag für 0.9.0 und für v0.8.1 über der Grenze für „Heute“; mit demselben Code. Das ist Streuung des Rechners, keine Verschlechterung. Die Mondzeile auf „Heute“ lädt als eigener Baustein (0,7 kB) und erscheint im selben Schritt wie die Tageskarte, ohne Platzhalter; sie kann den Moment „Heute sichtbar“ nicht verschieben.

**Android (eigene AVDs, kalt gestartet):** Android 16 Debug-Build Kaltstart bis zum ersten Screen im Median 1,65 s, Android 14 (WebView 113) 1,35 s (≤ 3,0 s). Release-Build auf Android 16: `am start -W` im Median 866 ms aus sechs Läufen (882 / 851 / 822 / 910 / 807 / 949 ms); der Release-Build schreibt keine Logzeilen, darum ist hier das Zeichnen der Activity gemessen, nicht der erste Screen der App. APK 15,0 MB (≤ 25). Teilen-Bild J6 in 493 ms (Android 16) und 882 ms (Android 14), Grenze 1,5 s (`docs/evidence/v09-mond/android/`).

## QG-KA · Kleine Arkana gegen die Referenz und gegen v0.9.3 (S-130), 05.12.2026

Verfahren wie QG-0.9.0: `scripts/perf-ab.mjs` mit drei Builds Lauf für Lauf im Wechsel (Referenz `03abb3c`, v0.9.3, Endstand `feature/ka-kleine-arkana`), 3 Durchgänge zu 10 Läufen, normiert auf die Referenz im selben Durchgang; dazu einmal `scripts/perf.mjs` auf dem Endstand und auf v0.9.3. Emulator aus. Dateien: `docs/visual/perf/ka-qg-ab-1.json` bis `-3.json`, `ka-qg-perf.json`. Tabellen und Urteil: „QG-KA“ in `docs/GATE_REPORTS.md`.

Kurz: Erststart 1.549 ms und „Heute“ 1.233 ms über alle 30 Läufe (Grenzen 1.600 und 1.250), ein Durchgang mit „Heute“ 1.288 ms darüber; gegenüber v0.9.3 +1,7 % und +2,9 %. Übertragung „Heute“ mit aufgedeckter Karte 932 KB (v0.9.3 910 KB), über der Grenze von 900 KB; mit verdeckter Karte 751 KB (v0.9.3 746 KB). Enthüllung 54 fps, 1 Ruckler, 83 ms; Leerlauf 0. Start-JS 155,5 kB. Android 16 Debug-Kaltstart im Median 1,96 s; APK Release unsigniert 21,9 MB.

Nachtrag am selben Tag (S-131): Die Übertragung von „Heute“ mit aufgedeckter Karte ist unsichtbar unter die Grenze gebracht. Die Kartenrückseite wird hinter einer offen liegenden Karte nicht mehr geladen, und der gemeinsame Baustein der Kleinen ist aus dem Start verschwunden. Ergebnis: 781 KB mit dem größten Bild der Großen, 798 KB mit dem größten der Kleinen (Bilder 370 und 379 KB); vorher 932 KB. Ein Durchgang A/B danach (`ka-qg-ab-4.json`): Erststart 1.538 ms, „Heute“ 1.203 ms, v0.9.3 1.535 und 1.151 ms. Einzelheiten unter „QG-KA“ in `docs/GATE_REPORTS.md`.
