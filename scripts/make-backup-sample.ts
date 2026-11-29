// Synthetic backup file for the backup timing (V07.3, IA §5.7, audit F-17): `n` daily cards, `n`
// readings and `n` journal entries on the `n` days before today, built with the app's own domain code.
// Usage: node --experimental-strip-types --no-warnings scripts/make-backup-sample.ts <out.json> [n=1000]
// Synthetic content only; no personal data.
import { writeFileSync } from 'node:fs';
import { CONTENT } from '../src/content/index.ts';
import { localDateKey } from '../src/domain/clock.ts';
import { composeDaily, composeReading } from '../src/domain/oracle.ts';
import type { DailyRecord, JournalEntry, Reading, ThemeId } from '../src/domain/types.ts';
import { createBackup, serializeBackup } from '../src/platform/storage/backup.ts';

const out = process.argv[2] ?? 'arcana-sicherung-sample.json';
const n = Number(process.argv[3] ?? 1000);
const ids = CONTENT.cards.map((c) => c.id);
const themes: ThemeId[] = ['love', 'career', 'change', 'balance', 'creativity', 'self'];
const day = (i: number) => {
  const d = new Date();
  d.setDate(d.getDate() - (n - i));
  d.setHours(12, 0, 0, 0);
  return d;
};

const dailies: DailyRecord[] = [];
const readings: Reading[] = [];
const journal: JournalEntry[] = [];
for (let i = 0; i < n; i++) {
  const at = day(i);
  const dateKey = localDateKey(at);
  const theme = themes[i % themes.length]!;
  const cardId = ids[i % ids.length]!;
  dailies.push({
    dateKey,
    deckId: CONTENT.deckId,
    cardId,
    themeId: theme,
    archetypeId: 'seeker',
    locale: 'de',
    contentVersion: CONTENT.version,
    content: composeDaily(CONTENT, cardId, theme, 'seeker', 'de'),
    revealedAt: at.toISOString(),
    note: i % 3 === 0 ? `Synthetische Notiz ${i}` : '',
  });
  const cards = [ids[i % 22]!, ids[(i + 7) % 22]!, ids[(i + 13) % 22]!];
  readings.push({
    id: `sample-reading-${i}`,
    deckId: CONTENT.deckId,
    themeId: theme,
    cardIds: cards,
    locale: 'de',
    contentVersion: CONTENT.version,
    content: composeReading(CONTENT, cards, theme, 'de'),
    createdAt: at.toISOString(),
    dateKey,
    note: '',
  });
  journal.push({ id: `sample-entry-${i}`, kind: 'free', dateKey, text: `Synthetischer Eintrag ${i}`, refs: {}, createdAt: at.toISOString(), updatedAt: at.toISOString() });
}

const file = createBackup(
  {
    settings: { locale: 'de', motion: 'system', onboardingDone: true },
    profile: { answers: {}, themeId: 'self', archetypeId: 'seeker', archetypeSource: 'manual', profileVersion: 1, updatedAt: day(0).toISOString() },
    personal: null,
    draft: null,
    entitlements: null,
    dailies,
    readings,
    journal,
    events: [],
    favorites: [],
    seen: [],
    skippedCorrupt: 0,
  },
  { appVersion: '0.7.0', createdAt: new Date().toISOString(), includePersonal: false },
);
const text = serializeBackup(file);
writeFileSync(out, text);
console.log(JSON.stringify({ out, n, bytes: text.length }));
