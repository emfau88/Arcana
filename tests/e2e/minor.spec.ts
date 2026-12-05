import { expect, test, type Page } from '@playwright/test';
import { findMinor } from '../../src/content/minor.ts';
import type { DailyRecord, Reading } from '../../src/domain/types.ts';
import { fmt } from '../../src/i18n/index.ts';
import { guard, ui } from './helpers.ts';

/**
 * The minor arcana in the oracle (KA4): a spread with minors is laid, read, saved, and reopened from
 * the journal after a restart; a suit whose module cannot be loaded is left out and the reading
 * still succeeds. The draw is made predictable by a random source near 1, which takes the last card
 * of the pool first (the king of pentacles) and then the first majors (cards move by swapping).
 */
const ONE_PER_LANGUAGE = ['mobile-de-412', 'mobile-en-360'];

async function all<T>(page: Page, store: 'readings' | 'daily'): Promise<T[]> {
  return page.evaluate(
    (name) =>
      new Promise<T[]>((resolve, reject) => {
        const r = indexedDB.open('personal-oracle');
        r.onsuccess = () => {
          const g = r.result.transaction(name).objectStore(name).getAll();
          g.onsuccess = () => (r.result.close(), resolve(g.result as T[]));
          g.onerror = () => reject(g.error);
        };
        r.onerror = () => reject(r.error);
      }),
    store,
  );
}
const readings = (page: Page) => all<Reading>(page, 'readings');
const dailies = (page: Page) => all<DailyRecord>(page, 'daily');

/** Random values just below 1, slightly different each time so new ids stay distinct. */
async function drawFromTheEnd(page: Page) {
  await page.addInitScript(() => {
    let k = 0;
    const own = crypto.getRandomValues.bind(crypto);
    crypto.getRandomValues = (<T extends ArrayBufferView>(a: T): T => {
      if (a instanceof Uint32Array && a.length === 1) {
        a[0] = 0xffffff00 - (k++ % 4096) * 97;
        return a;
      }
      return own(a);
    }) as typeof crypto.getRandomValues;
  });
}

test('a spread with minors is laid, saved and reopened from the journal after a restart (DE/EN)', async ({ page }, info) => {
  test.skip(!ONE_PER_LANGUAGE.includes(info.project.name), 'one viewport per language');
  const t = ui(info);
  const locale = String(info.project.use.locale).startsWith('de') ? 'de' : 'en';
  const king = findMinor('coins-king')!;
  const problems = guard(page);
  await drawFromTheEnd(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await page.getByRole('button', { name: t.welcome.skipAll }).click();
  await page.getByRole('link', { name: t.nav.oracle }).click();
  await page.getByRole('button', { name: t.oracle.draw }).click();
  await expect(page.locator('.spread button.ocard')).toHaveCount(3);
  await page.getByRole('button', { name: t.oracle.revealAll }).click();

  // The king lies on the table with its suit sign in the medallion and its name on the plaque.
  await expect(page.locator('.spread .ocard__num--minor.is-court')).toHaveCount(1);
  await expect(page.locator('.spread .ocard__title').first()).toHaveText(king.title[locale]);
  // Its texts come from the suit's module: name, essence and the role text in the reading.
  const first = page.locator('.interpretation__pos').first();
  await expect(first).toContainText(king.title[locale]);
  await page.getByRole('button', { name: t.oracle.save }).click();
  await expect(page.getByRole('button', { name: t.oracle.newReading })).toBeVisible();
  const saved = await readings(page);
  expect(saved).toHaveLength(1);
  expect(saved[0]!.cardIds[0]).toBe('coins-king');
  expect(saved[0]!.content.positions[0]).toMatchObject({ cardId: 'coins-king', cardOrder: 14, cardTitle: king.title[locale] });

  // Restart: the saved reading opens from the journal with its own texts, also before any module loads.
  await page.reload();
  await page.goto('./#/grimoire/journal');
  await page.locator('.journal__item .history__row').filter({ hasText: king.title[locale] }).first().click();
  await expect(page).toHaveURL(/#\/grimoire\/reading\//);
  await expect(page.locator('.spread .ocard__num--minor.is-court')).toHaveCount(1);
  await expect(page.locator('.interpretation__pos').first()).toContainText(king.title[locale]);
  expect(problems).toEqual([]);
});

test('a suit whose module cannot be loaded is left out, and the reading still succeeds', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile-de-412', 'one run is enough');
  const t = ui(info);
  const problems = guard(page);
  await drawFromTheEnd(page);
  await page.route('**/minor-daily-coins*', (r) => r.abort());
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await page.getByRole('button', { name: t.welcome.skipAll }).click();
  await page.getByRole('link', { name: t.nav.oracle }).click();
  await page.getByRole('button', { name: t.oracle.draw }).click();
  await page.getByRole('button', { name: t.oracle.revealAll }).click();
  await page.getByRole('button', { name: t.oracle.save }).click();
  await expect(page.getByRole('button', { name: t.oracle.newReading })).toBeVisible();
  const [reading] = await readings(page);
  // Without the pentacles the last card of the pool is the king of swords.
  expect(reading!.cardIds[0]).toBe('swords-king');
  expect(reading!.cardIds.some((id) => id.startsWith('coins-'))).toBe(false);
  // The blocked request is the only complaint: no page error, nothing else in the console.
  expect(problems.filter((p) => !/Failed to load resource|ERR_FAILED|dynamically imported module/i.test(p))).toEqual([]);
});

test('a day with a minor as daily card, from the reveal to the journal; the setting leaves today as it is (KA7)', async ({ page }, info) => {
  test.skip(!ONE_PER_LANGUAGE.includes(info.project.name), 'one viewport per language');
  const t = ui(info);
  const locale = String(info.project.use.locale).startsWith('de') ? 'de' : 'en';
  const king = findMinor('coins-king')!;
  const note = locale === 'de' ? 'Synthetische Notiz zum König.' : 'A synthetic note on the king.';
  const problems = guard(page);
  await drawFromTheEnd(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await page.getByRole('button', { name: t.welcome.skipAll }).click();
  // The skip leads to "Heute" first; a jump before that would be overtaken by it.
  await expect(page).toHaveURL(/#\/today/);

  // Ich › Einstellungen: the daily card from all 78 cards (the standard is the major arcana, E26).
  await page.goto('./#/me/settings');
  await expect(page.getByRole('radio', { name: t.profile.dailyDeckMajor })).toHaveAttribute('aria-checked', 'true');
  await page.getByRole('radio', { name: t.profile.dailyDeckAll }).click();
  await expect(page.getByRole('radio', { name: t.profile.dailyDeckAll })).toHaveAttribute('aria-checked', 'true');

  // The reveal: the last card of the pool of 78 is the king of pentacles, with every part of the day.
  await page.getByRole('link', { name: t.nav.today }).click();
  await page.getByRole('button', { name: t.today.draw }).click();
  await expect(page.locator('#today-card-title')).toHaveText(king.title[locale]);
  await expect(page.locator('.today__reading .today__keywords')).toBeVisible();
  await expect(page.locator('.today__reading .today__message')).not.toBeEmpty();
  await expect(page.locator('.today__reading .today__question')).not.toBeEmpty();
  await expect(page.getByText(fmt(t.today.collectedCount, { n: 1, total: 78 }), { exact: true })).toBeVisible();
  const [day] = await dailies(page);
  expect(day).toMatchObject({ cardId: 'coins-king', content: { cardId: 'coins-king', cardOrder: 14, cardTitle: king.title[locale] } });

  // Own words to the day, and the day in the journal after a restart.
  await page.getByRole('button', { name: t.today.addNote }).click();
  await page.getByRole('textbox').fill(note);
  await page.getByRole('button', { name: t.detail.saveNote }).click();
  await expect(page.getByText(t.detail.noteSaved)).toBeVisible();
  await page.reload();
  await page.goto('./#/grimoire/journal');
  await page.locator('.journal__item', { hasText: note }).locator('.history__row').click();
  await expect(page.locator('#note-field')).toHaveValue(note);

  // Back to the major arcana: today's card and its texts stay as they were stored (D-09).
  await page.goto('./#/me/settings');
  await page.getByRole('radio', { name: t.profile.dailyDeckMajor }).click();
  await expect(page.getByRole('radio', { name: t.profile.dailyDeckMajor })).toHaveAttribute('aria-checked', 'true');
  await page.goto('./#/today');
  await expect(page.locator('#today-card-title')).toHaveText(king.title[locale]);
  await expect(page.getByText(fmt(t.today.collectedCount, { n: 0, total: 22 }), { exact: true })).toBeVisible();
  const [after] = await dailies(page);
  expect(after!.cardId).toBe(day!.cardId);
  expect(after!.content).toEqual(day!.content);
  expect(problems).toEqual([]);
});
