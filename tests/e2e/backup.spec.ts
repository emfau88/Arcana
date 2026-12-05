/**
 * V07.3 Sicherung und Wiederherstellung (IA §5.7): back up → delete everything → restore gives
 * identical data, without a single request leaving the device; broken or newer files change nothing.
 */
import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { localDateKey } from '../../src/domain/clock.ts';
import { fmt } from '../../src/i18n/index.ts';
import { completeOnboarding, guard, screens, ui } from './helpers.ts';

type Dump = Record<string, unknown>;

/** Every store of the app's database, records sorted by key, kv as an object. */
async function dump(page: Page): Promise<Dump> {
  return page.evaluate(async () => {
    const db = await new Promise<IDBDatabase>((res, rej) => {
      const r = indexedDB.open('personal-oracle');
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    const names = [...db.objectStoreNames].sort();
    const tx = db.transaction(names, 'readonly');
    const out: Record<string, unknown> = {};
    await Promise.all(
      names.map(
        (n) =>
          new Promise<void>((res) => {
            const store = tx.objectStore(n);
            const keys = store.getAllKeys();
            const values = store.getAll();
            values.onsuccess = () => {
              const pairs = keys.result.map((k, i) => [String(k), values.result[i]] as const).sort((a, b) => a[0].localeCompare(b[0]));
              out[n] = Object.fromEntries(pairs);
              res();
            };
          }),
      ),
    );
    db.close();
    return out;
  });
}

/** A month of journey days before today as journal entries, plus a birth date, a favourite and a study. */
async function seedJourney(page: Page, days: number): Promise<void> {
  const keys = Array.from({ length: days }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (days + 1 - i));
    return localDateKey(d);
  });
  await page.evaluate(async (keys) => {
    const db = await new Promise<IDBDatabase>((res, rej) => {
      const r = indexedDB.open('personal-oracle');
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    const tx = db.transaction(['kv', 'journal', 'events', 'favorites'], 'readwrite');
    keys.forEach((dateKey, i) => {
      const at = `${dateKey}T19:00:00.000Z`;
      tx.objectStore('journal').put({ id: `seed-${i}`, kind: 'free', dateKey, text: `Synthetischer Eintrag ${i}`, refs: {}, createdAt: at, updatedAt: at });
    });
    tx.objectStore('kv').put({ birthDate: '1990-05-17', savedAt: '2026-11-01T10:00:00.000Z' }, 'personal');
    tx.objectStore('events').put({ id: 'seed-study', type: 'card.studied', dateKey: keys[0], at: `${keys[0]}T20:00:00.000Z`, refs: { cardId: 'major-17-star', part: 1 } });
    tx.objectStore('favorites').put({ key: 'angel:111', kind: 'angel', id: '111', createdAt: '2026-11-01T10:00:00.000Z' });
    await new Promise<void>((res, rej) => ((tx.oncomplete = () => res()), (tx.onerror = () => rej(tx.error))));
    db.close();
  }, keys);
}

test('round trip: back up → delete everything → restore gives identical data, all on the device (IA §5.7)', async ({ page }, info) => {
  test.skip(info.project.name === 'small-de-320', 'the layout at 320 px is covered by the layout pass');
  const t = ui(info);
  const b = screens(info).backup;
  const problems = guard(page);
  await completeOnboarding(page, t);
  await page.getByRole('button', { name: t.today.draw }).click();
  await expect(page.getByText(t.today.message, { exact: true })).toBeVisible();
  // 31 earlier journey days: today is day 32, no milestone, so the backup hint speaks once.
  await seedJourney(page, 31);
  await page.reload();
  await expect(page.getByRole('heading', { name: b.hintTitle })).toBeVisible();
  await expect(page.getByText(fmt(b.hintFirst, { n: 32 }))).toBeVisible();
  await page.getByRole('button', { name: b.hintOpen }).click();
  await expect(page).toHaveURL(/#\/me\/backup\?from=\/today$/);

  // Create: counts, the birth date only with the tick, the hint that the file is not encrypted.
  await expect(page.getByRole('heading', { level: 1, name: b.title })).toBeVisible();
  await expect(page.getByText(b.plain)).toBeVisible();
  await expect(page.getByText(b.none)).toBeVisible();
  await page.getByRole('checkbox', { name: new RegExp(b.includeBirthdate) }).check();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: b.create }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe(`arcana-sicherung-${localDateKey(new Date())}.json`);
  const text = readFileSync((await file.path())!, 'utf8');
  expect(text).toContain('"birthDate": "1990-05-17"');
  expect(text).not.toContain('entitlements');
  await expect(page.getByText(b.downloaded)).toBeVisible();
  await expect(page.getByText(new RegExp(b.last.replace('{date}.', '')))).toBeVisible();
  const before = await dump(page);
  expect(Object.keys((before.journal ?? {}) as object)).toHaveLength(31);

  // Delete everything; a new device can read the file in before the questions.
  await page.goto('./#/me/settings');
  await page.getByRole('button', { name: t.profile.delete }).click();
  await page.getByRole('button', { name: t.profile.deleteConfirm }).click();
  await expect(page.getByRole('button', { name: t.welcome.start })).toBeVisible();
  await page.goto('./#/me/backup');
  await page.locator('input[type=file]').setInputFiles({ name: file.suggestedFilename(), mimeType: 'application/json', buffer: Buffer.from(text) });

  // Preview of what is replaced, then the confirmation.
  await expect(page.getByText(b.birthdateIn)).toBeVisible();
  await expect(page.getByText(b.replaceHint)).toBeVisible();
  await page.getByRole('button', { name: b.replace }).click();
  await page.getByRole('dialog').getByRole('button', { name: b.confirm }).click();
  await expect(page).toHaveURL(/#\/today$/);
  await expect(page.getByText(b.restored)).toBeVisible();
  await expect(page.locator('#today-card-title')).toBeVisible();

  // Deep comparison of every store: identical to the moment after the backup.
  expect(await dump(page)).toStrictEqual(before);
  expect(problems).toEqual([]);
});

test('a broken, foreign or newer file changes nothing and says why', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile-de-412' && info.project.name !== 'mobile-en-360', 'once per language');
  const t = ui(info);
  const b = screens(info).backup;
  const problems = guard(page);
  await completeOnboarding(page, t);
  await page.getByRole('button', { name: t.today.draw }).click();
  await expect(page.getByText(t.today.message, { exact: true })).toBeVisible();
  const before = await dump(page);
  await page.goto('./#/me/backup');
  const input = page.locator('input[type=file]');
  const pick = (body: string) => input.setInputFiles({ name: 'datei.json', mimeType: 'application/json', buffer: Buffer.from(body) });

  await pick('{ kaputt');
  await expect(page.getByRole('alert')).toHaveText(b.problem['not-json']);
  await pick('{"format":"anderes"}');
  await expect(page.getByRole('alert')).toHaveText(b.problem['not-backup']);
  await pick(JSON.stringify({ format: 'arcana-backup', formatVersion: 3, schemaVersion: 2, appVersion: '9.0.0', createdAt: '2030-01-01T00:00:00.000Z', includesPersonal: false, stores: { kv: {} } }));
  await expect(page.getByRole('alert')).toHaveText(b.problem.newer);
  await pick(JSON.stringify({ format: 'arcana-backup', formatVersion: 1, schemaVersion: 2, appVersion: '0.7.0', createdAt: 'x', includesPersonal: false, stores: { kv: {}, daily: {} } }));
  await expect(page.getByRole('alert')).toHaveText(b.problem.invalid);
  await expect(page.getByRole('button', { name: b.replace })).toHaveCount(0);
  expect(await dump(page)).toStrictEqual(before);
  expect(problems).toEqual([]);
});
