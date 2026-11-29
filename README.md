# ARCANA · Personal Oracle (Arbeitstitel)

## ▶ Jetzt auf dem Handy testen: **[emfau88.github.io/Arcana](https://emfau88.github.io/Arcana/)**

Link auf dem Handy öffnen (Chrome oder Safari). Die App läuft komplett im Browser. Alle Eingaben bleiben lokal auf deinem Gerät, es gibt kein Konto, keinen Server und kein Tracking.

> **Stand: Version 0.7.0 (29.11.2026).** Alle sechs Pakete bis zum Release 1.0 sind fertig: Tagesorakel (V02), Fundament (V03), Identität und Reise (V04), Karten, Legungen und Grimoire (V05), Zahlen und Symbole (V06) sowie die Fertigstellung mit Teilen, Erinnerung, Sicherung und Härtung (V07). Es fehlt nur noch der eigene Schritt „Veröffentlichung“ mit Name, App-ID und Google Play.
> Enthalten sind 22 gemalte Karten (Deck v2, siehe [docs/ASSET_LICENSES.md](docs/ASSET_LICENSES.md)), 6 Themen, 8 Archetypen mit Fragebogen und die Narrenreise, alles in Deutsch und Englisch. Dazu kommen Kartenvertiefung mit Kartenstudium, Legungen mit Rollen, das Grimoire als Buch mit Tagebuch und Kartenrücken, dazu der Tab „Entdecken“ mit Zahlen aus dem freiwilligen Geburtsdatum, Engelszahlen und einem Symbol-Lexikon. Als Nächstes kommt V07 (Fertigstellung 1.0: Sicherung, weitere Teilen-Vorlagen, Erinnerung, Härtung). Die Seite wird bei jedem Push auf `main` automatisch neu gebaut.

---

ARCANA ist ein persönliches, symbolisches Orakel mit drei verbindenden Systemen: **Identität** (acht Archetypen aus sieben freiwilligen Fragen, mit „Warum?“ als nachvollziehbarer Rechnung), **Reise** (Narrenreise mit 63 Stationen, Meilensteine ohne Streak-Druck, Sternkarte, Wochen- und Monatsrückblick) und **Grimoire** (ein Buch mit Ex Libris und sieben Kapiteln: Karten, Archetypen, Tagebuch, Rituale, Reise, Symbole, Zahlen). Dazu kommen eine Tageskarte pro Kalendertag mit einer Linse je Archetyp, ein Orakel mit mehreren Legungen, der Tab „Entdecken“ mit Zahlen, Engelszahlen und Symbol-Lexikon sowie teilbare Bilder von Archetyp und Lebenszahl. Die Deutungen sind Reflexionsimpulse, keine Vorhersage und keine Diagnose.

Der Plan bis 1.0 steht in [docs/product/MASTER_ROADMAP_V2.md](docs/product/MASTER_ROADMAP_V2.md).

Derselbe Web-Code läuft im Browser und als gebündelte Android-App (Capacitor). Die App lädt dabei keine Remote-URL.

## Voraussetzungen

- Node.js ≥ 22.12 (getestet mit 22.17.1) und npm 10
- Android (optional): Android Studio mit JDK 21 (JBR), Android SDK 36, ein Emulator

## Befehle

```powershell
npm ci                    # Abhängigkeiten exakt nach Lockfile
npm run dev               # Entwicklungsserver: http://127.0.0.1:5180/
npm run build             # Produktions-Build nach dist/
npm run preview           # Produktions-Build ansehen: http://127.0.0.1:5181/
npm test                  # Unit-Tests (Vitest)
npm run test:e2e          # Browser-E2E (Playwright, baut und startet die Preview selbst)
npm run validate:content  # Inhalts-Validator (DE/EN, verbotene Begriffe, Vollständigkeit)
npm run typecheck         # TypeScript strict
npm run lint              # ESLint, 0 Warnungen erlaubt
npm run check             # typecheck + lint + content + test + build (mit Bundle-Report und Budgets)
npm run art               # Icons, Papierkorn und Kartenvorlagen rendern (art/*.mjs → public/icons, docs/assets)
```

## Android (nur Emulator)

```powershell
npm run android:sync
$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"   # oder android/local.properties mit sdk.dir
cd android; .\gradlew.bat assembleDebug --offline; cd ..
adb -s emulator-5554 install -r android\app\build\outputs\apk\debug\app-debug.apk
```

- Entwicklungs-ID: `com.energycrafted.personaloracle.dev`. Die endgültige App-ID legt der Eigentümer vor dem Release fest.
- `--offline` nutzt nur den lokalen Gradle-Cache. Ohne Cache das Flag weglassen.
- Emulator-Nachweise: `node --experimental-strip-types scripts/android-evidence.mjs <Zielordner> --serial emulator-5554` (APK vorher installieren). Das Skript läuft nur auf Emulatoren und stellt die Systemeinstellungen danach wieder her.

## Projektstruktur

| Pfad | Inhalt |
|---|---|
| `src/domain` | Reine Logik: Archetypen-Scoring und „Warum?“, Tagesorakel, Linsen, Legungen, Reise, Meilensteine, Rückblicke, Kartenstufen und Studium, Tagebuch, Numerologie, Engelszahlen, Rechte; Uhr und Zufall injizierbar |
| `src/content` | Kuratierte DE/EN-Inhalte, Schema und Validator (auch für die Oberflächentexte); `modules/` lädt neun Textmodule je Sprache nach: Identität, Archetypen, Kapitel, Reise, Kartenvertiefung, Legungen, Zahlen, Engelszahlen, Symbole |
| `src/platform` | IndexedDB-Speicher (Schema 2 mit Migration), Android-Brücke, Textzoom |
| `src/features` | Heute, Orakel, Grimoire (Buch), Karten, Entdecken, Zahlen-Säule, Identität („Ich“), Reise, Teilen, Einstellungen, Onboarding |
| `src/share`, `src/ui`, `src/i18n` | Renderer der Teilen-Karte, gemeinsame Bausteine, Oberflächentexte DE/EN |
| `art/` | Vektorgeneratoren für Icons, Textur, Kartenrahmen und das alte Vektordeck |
| `scripts/assets/` | Export des gemalten Kartendecks aus den PNG-Mastern (Python + Pillow) |
| `android/` | Capacitor-Android-Projekt |
| `tests/` | Unit- und E2E-Tests |
| `docs/` | Status, Entscheidungen, Gate-Berichte, Audit, Produktplan, Screenshots; Verlauf bis 0.7.0 in `docs/archive/` |
| `.github/workflows/` | Pages-Vorschau und die Prüfung je Pull Request (`check.yml`) |

Der aktuelle Stand steht in [docs/PROJECT_STATUS.md](docs/PROJECT_STATUS.md), die Gate-Berichte (G0–G2, danach je Paket) in [docs/GATE_REPORTS.md](docs/GATE_REPORTS.md), die Entscheidungen in [docs/DECISIONS.md](docs/DECISIONS.md) und [docs/SELF_DECISIONS.md](docs/SELF_DECISIONS.md).

## Datenschutz

Es gibt kein Backend, keine Runtime-KI, kein Tracking und keine CDN-Assets. Fonts und Bilder liegen im Paket. Profil, Tageskarten, Readings, Notizen und das freiwillige Geburtsdatum liegen nur in der IndexedDB des jeweiligen Browsers oder Geräts. Das Geburtsdatum lässt sich unter „Ich“ einzeln löschen, erscheint nie in einem Teilen-Bild und kommt nur mit Haken in eine Sicherungsdatei. Eine Kopie gibt es nur in einer Sicherungsdatei, die die Person selbst erstellt (nicht verschlüsselt). „Alle Daten löschen“ unter „Ich“ › Einstellungen entfernt alles auf dem Gerät. Die Android-App hat keine Internet-Berechtigung, das Android-Backup ist deaktiviert; die tägliche Erinnerung wird auf dem Gerät geplant. Ausführlich steht das in der App unter Ich › Einstellungen › Datenschutz im Detail.

## Lizenzen

Texte, Icons und Vektorgrafiken sind eigene Werke dieses Projekts. Die Kartenillustrationen entstanden mit dem OpenAI-Bildgenerator (Herkunft und Prompts dokumentiert). Die Schriften Cormorant Garamond und Manrope stehen unter der SIL Open Font License 1.1. Für die Teilen-Bilder ist aus Cormorant Garamond die Ziffernschrift „Arcana Lining Digits“ abgeleitet (OFL 1.1). Details und die Regeln zum späteren Austausch der Kartenbilder: [docs/ASSET_LICENSES.md](docs/ASSET_LICENSES.md). Software anderer mit Lizenztexten: [docs/THIRD_PARTY_LICENSES.md](docs/THIRD_PARTY_LICENSES.md), in der App unter Ich › Einstellungen › Lizenzen.
