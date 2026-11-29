// V07.3 evidence: the backup hint on "Heute", the backup page, the restore preview and the confirmation.
// Usage: node scripts/backup-showcase.mjs <baseUrl> <outDir> [--locale de|en] [--width 412]
// Synthetic data only: 31 earlier journey days as journal entries and a made-up birth date.
import { chromium } from '@playwright/test';
import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const [, , baseUrl = 'http://127.0.0.1:5181/', outDir = 'docs/evidence/scratch', ...rest] = process.argv;
const opt = (name, def) => {
  const i = rest.indexOf(`--${name}`);
  return i >= 0 ? rest[i + 1] : def;
};
const locale = opt('locale', 'de');
const width = Number(opt('width', '412'));
const L = locale === 'de';
await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width, height: 915 }, deviceScaleFactor: 2, locale: L ? 'de-DE' : 'en-US', isMobile: true, hasTouch: true, acceptDownloads: true });
const page = await context.newPage();
const problems = [];
page.on('pageerror', (e) => problems.push(String(e)));
page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
page.on('request', (r) => {
  const u = new URL(r.url());
  if (u.hostname !== '127.0.0.1' && u.protocol !== 'data:') problems.push(`external: ${r.url()}`);
});
const settle = (ms) => page.waitForTimeout(ms);
const shot = async (name, full = false) => {
  await settle(300);
  await page.screenshot({ path: join(outDir, `${name}-${locale}-${width}.png`), fullPage: full });
};

await page.goto(baseUrl);
await page.getByRole('button', { name: L ? 'Überspringen' : 'Skip' }).first().click();
await page.waitForSelector('.today');
await page.getByRole('button', { name: L ? 'Karte enthüllen' : 'Reveal card' }).click();
await page.waitForSelector('#today-card-title');
await page.evaluate(async () => {
  const db = await new Promise((res, rej) => {
    const r = indexedDB.open('personal-oracle');
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  const tx = db.transaction(['kv', 'journal'], 'readwrite');
  for (let i = 0; i < 31; i++) {
    const d = new Date();
    d.setDate(d.getDate() - (32 - i));
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    tx.objectStore('journal').put({ id: `seed-${i}`, kind: 'free', dateKey: key, text: `Synthetic ${i}`, refs: {}, createdAt: `${key}T19:00:00.000Z`, updatedAt: `${key}T19:00:00.000Z` });
  }
  tx.objectStore('kv').put({ birthDate: '1990-05-17', savedAt: new Date().toISOString() }, 'personal');
  await new Promise((res) => (tx.oncomplete = res));
  db.close();
});
await page.reload();
await page.waitForSelector('.backup-hint');
await page.locator('.backup-hint').scrollIntoViewIfNeeded();
await shot('01-heute-hinweis');
await page.locator('.backup-hint .btn--ghost').click();
await page.waitForSelector('.backup__panel');
await page.getByRole('checkbox').check();
const download = page.waitForEvent('download');
await page.locator('.backup__panel .btn--primary').click();
const file = await download;
const text = await readFile(await file.path(), 'utf8');
await settle(400);
await shot('02-sicherung-erstellt', true);
await page.locator('input[type=file]').setInputFiles({ name: file.suggestedFilename(), mimeType: 'application/json', buffer: Buffer.from(text) });
await page.waitForSelector('.backup__preview');
await page.locator('.backup__preview').scrollIntoViewIfNeeded();
await shot('03-vorschau');
await page.locator('.backup__preview .btn--danger').click();
await page.waitForSelector('dialog[open]');
await shot('04-bestaetigen');
await page.locator('dialog[open] .btn--danger').click();
await page.waitForSelector('#today-card-title');
await settle(500);
await shot('05-wiederhergestellt');
await browser.close();
console.log(JSON.stringify({ locale, width, bytes: text.length, problems }, null, 2));
if (problems.length) process.exitCode = 1;
