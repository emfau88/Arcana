# PREMIUM_PLAN · Kaufseite und Ausbau von ARCANA Premium

**Stand:** 03.12.2026 · **Status:** Schritt 1 ist live (0.9.1). Die Schritte 2, 3 und 7 sind freigegeben und umgesetzt (D-117, S-115, Branch `feature/v093-premium-tiefe`, noch nicht gemergt). Schritt 5 ist am 04.12.2026 beauftragt und gebaut (D-123, S-121, Branch `feature/v093-bewertung-heute`, noch nicht gemergt). Alles Weitere ist **Plan und nicht freigegeben** (D-110, S-110). Preis bleibt 4,99 € einmalig (D-91). Ergänzt `MONETIZATION_CONCEPT.md`; dessen Grundsätze M1–M8 gelten weiter.

`[x]` heißt: erledigt, geprüft und gepusht.

## 0 · Ausgangslage (Prüfung vom 02.12.2026, Stand 0.9.0)

Die alte Kaufseite war ehrlich, las sich aber wie eine Inventarliste. Abgleich mit dem Code:

| Versprechen (alt) | Befund |
|---|---|
| „Vier weitere Legungen“ | Zahl stimmt. Jede hängt an einem festen Thema (Zwei Wege: Veränderung, Verbindung: Liebe, Innerer Konflikt und Lebensbogen: Selbst). Bei Beruf, Balance und Kreativität bringt Premium keine Legung |
| „Deine zweite Stimme vertieft“ | nur für Profile mit zweiter Stimme, rund 66 % (D-53) |
| „Alle zwölf Monate“ | nur mit Geburtsdatum. Monatstexte hängen an den Zahlen 1–9, drei Texte kommen im Jahr doppelt vor |
| „Zusammenspiel, alle 36 Paare“ | stimmt, aber je Paar nur Titel, Leitsatz, je ein Satz „schenkt“ und „reibt“, eine Frage. **Dünn für den stärksten Kaufgrund** |
| Titel „für dein Profil“ | deckt zwei von sechs Punkten ab |

## 1 · Kaufseite neu formuliert (0.9.1, nur Texte)

- [x] Titel, Einleitung und sieben Punkte nach Nutzen statt nach Stückzahl, DE und EN
- [x] Die drei Stolperstellen ehrlich gelöst: zweite Stimme unter Vorbehalt, Geburtsdatum genannt, Legungen mit ihrem Zweck
- [x] Einleitung nennt den eigenen Archetyp; ohne Archetyp die Fassung ohne Namen
- [x] „Kein Abo“ in der Einleitung; am Knopf „kein Abo, keine Werbung, kein Tracking“ vor dem Satz zum kostenlosen Umfang
- [x] Variante nach der Enthüllung, Eintrag unter „Ich“ und Hinweis auf „Heute“ angepasst
- [x] Nachweise: Check, Screenshots und Kontrast DE 412 und EN 360 (`docs/evidence/v091-premium/`)
- [x] Pull Request [#25](https://github.com/emfau88/Arcana/pull/25), gemergt 02.12.2026 als `c3bd02c` (D-112)

**Bewusst nicht angefasst:** Store-Eintrag („four more spreads“ steht dort noch, Änderung ist eine Veröffentlichung), die Zeile unter einer fertigen Legung und die Premium-Legungen im Orakel (dort arbeitet `muster/orakel`).

## 2 · Leseprobe auf der Kaufseite (klein, braucht Blick auf die Gestaltung)

Zwei echte Sätze aus dem eigenen Beziehungsmuster direkt unter der Einleitung. Die Texte gibt es (`relation.<id>.1`), der Baustein auch (`edition-sample`).

- [x] Einbau, ohne Archetyp entfällt die Probe; nicht auf der einmaligen Seite nach der Enthüllung (S-115). Ohne vorheriges Muster, direkt beauftragt (D-117)
- [ ] Option dazu: Satz zum kostenlosen Umfang unter den Knopf statt darüber

## 3 · Zusammenspiel vertiefen (Quick Win, nur Texte)

Vor mehr Werbung für Premium fällig, weil die Kaufseite hier die größte Erwartung weckt.

- [x] Je Paar „schenkt“ und „reibt“ als Absatz (3 Sätze) statt einem Satz, 36 Paare, DE und EN
- [x] Neues Feld „Was euch hilft“ je Paar (2 Sätze), eigenes Panel vor der Frage
- [x] Längenregeln im Content-Gate angepasst, Verbotsliste „Aussagen über andere“ bleibt
- [x] Kaufseite: Punkt „Zusammenspiel“ nachgezogen
- [ ] Für Käufer kostenlos, einmaliger Hinweis „Neu in Premium“

## 4 · Zwei Premium-Legungen ohne festes Thema (Quick Win)

Damit Premium bei jedem Thema etwas bringt. Technik und Rollen gibt es schon.

- [ ] Zwei Legungen entwerfen (Vorschlag: „Fünf Schritte“ mit 5 Karten, „Kreis“ mit 6 Karten), Thema frei wählbar
- [ ] Namen, Einleitung, Positionen und Fragen in DE und EN
- [ ] Reihenfolge je Thema im Orakel (abgestimmt mit dem Stand aus `muster/orakel`)
- [ ] Kaufseite: „Sechs Legungen“, zwei davon für jedes Thema

## 5 · Tageskarte durch den eigenen Archetyp (eigenes kleines Paket)

Der einzige Premium-Teil, den man täglich spürt. Gebaut als **„Dein Schatten in dieser Karte“**: zwei Sätze je Karte und Archetyp, zuerst wo die Tageskarte einen im eigenen Muster erwischt, dann eine kleine Gegenbewegung für heute (S-121). Die kostenlose Linse lädt ein, der Schatten benennt die Stolperstelle.

- [x] 22 Karten × 8 Archetypen = 176 Texte je Sprache, eigenes Modul `shadow`, bei Bedarf geladen
- [x] Ein Panel auf „Heute“ nach Reflexion und Mini-Ritual, nie vor der Botschaft; ohne Premium eine Leseprobe an Reisetag 9 und danach alle sieben Reisetage (K10 in `MONETIZATION_CONCEPT.md` §2.3), nie neben einem anderen Hinweis
- [x] Kaufseite: neuer Punkt „Dein Schatten in der Tageskarte“
- [ ] Startzeit von „Heute“ auf dem Emulator gegen die festen Obergrenzen messen (Bundle-Grenzen eingehalten: Start-JS 152,1 von 160 kB)
- [x] Ohne vorheriges Muster umgesetzt, direkt beauftragt (D-123); Screenshots in `docs/evidence/v093-schatten/`, Durchsicht durch den Eigentümer offen

## 6 · Später, je ein eigenes Paket

- [ ] Mondreise über 29 Tage (steht im Konzept für 1.2)
- [ ] Namenszahlen (Konzept 1.3+, braucht eine Namenseingabe)
- [ ] Zwölf eigene Monatstexte: **nicht empfohlen**, die Wiederholung ist in der Numerologie richtig

## 7 · Kennzeichnung von Premium-Inhalten

Käufer sollen sehen, wofür sie bezahlt haben, ohne Preisschild-Gefühl.

- [x] Für Käufer: kleiner Stern mit „Premium“ in der Überschrift eines Premium-Panels, ohne Fläche und Banner; auf der Zusammenspiel-Seite einmal im Kopf
- [x] Nie in einer laufenden Legung oder einem Ritual, nur in der Auswahlliste (Legungen, Mondrituale)
- [ ] Bei neuen Inhalten einmalig „Neu in Premium: …“ über das vorhandene Hinweis-System
- [x] Ohne vorheriges Muster umgesetzt, direkt beauftragt (D-117); zu sehen im Pull Request

## 8 · Regeln für den Aufbau bei neuen Inhalten

- Premium-Inhalte stehen am Ende einer Seite oder auf einer eigenen Seite. Der kostenlose Aufbau verschiebt sich nicht.
- Jeder neue Inhalt bekommt ein eigenes Panel aus vorhandenen Bausteinen.
- Neue Premium-Inhalte sind für Bestandskäufer kostenlos („einmal kaufen, behalten“).
- Jedes Paket-Gate prüft 320 px, Kontrast, DE/EN und Android.

## 9 · Preismodell (Empfehlung, nicht entschieden)

- **Jetzt:** ein Premium zu 4,99 €. Keine drei Stufen desselben Inhalts (eine 1–2-€-Stufe kannibalisiert, eine Luxus-Stufe ohne Mehrwert wäre eine Attrappe, eine Auswahl senkt die Kaufquote).
- [ ] Kleiner Geldbeutel: Premium-Decks zu 1,99–2,99 € (Konzept 1.2), später Themenreisen
- [ ] Luxus erst mit mindestens einem Deck: „Sammleredition“ zu 8,99 € = Premium plus alle Decks; braucht ein eigenes Aufpreis-Produkt für Bestandskäufer
- [ ] Option: Einführungspreis 4,99 € bis 1.0, danach 6,99 €. Nur, wenn die Erhöhung wirklich kommt; ohne Countdown
- Nicht empfohlen: Zusammenspiel einzeln verkaufen, Einzelkäufe je Legung

**Reihenfolge nach Wirkung:** 1 Kaufseite → 3 Zusammenspiel → 2 Leseprobe → 4 Legungen → 7 Kennzeichnung → 5 Tageskarte → Decks → Sammleredition.
