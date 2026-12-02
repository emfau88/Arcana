import { expect, test, type TestInfo } from '@playwright/test';
import { discoverDe, type DiscoverMessages } from '../../src/i18n/discover.de.ts';
import { discoverEn } from '../../src/i18n/discover.en.ts';
import { completeOnboarding, fillBirthDate, guard, screens, ui } from './helpers.ts';

/*
 * V06.6 second pillar: without a birth date only invitations (G13, no empty frames); with the
 * synthetic date 14.07.1990 the life path number 4 on "Ich", the day energy on "Heute", the Ex
 * Libris and the numbers chapter in the book, and the life path number drawn as a share card.
 */

const discover = (info: TestInfo): DiscoverMessages => (String(info.project.use.locale ?? 'de').startsWith('de') ? discoverDe : discoverEn);

test('V06.6: invitations without a birth date, then the numbers on "Ich", "Heute" and in the book', async ({ page }, info) => {
  test.skip(!['mobile-de-412', 'mobile-en-360'].includes(info.project.name), 'one viewport per language');
  const t = ui(info);
  const s = screens(info);
  const d = discover(info);
  const problems = guard(page);
  // No system share sheet in the test browser: the card is saved as a file instead.
  await page.addInitScript(() => Object.defineProperty(navigator, 'canShare', { value: () => false, configurable: true }));
  await completeOnboarding(page, t);

  // Without a birth date: no day number on "Heute" (since 0.9.0 the moon stands there alone),
  // invitations in the book and on "Ich".
  await page.getByRole('button', { name: t.today.draw }).click();
  await expect(page.getByText(t.today.message, { exact: true })).toBeVisible();
  await expect(page.locator('.day-energy--moon')).toBeVisible();
  await expect(page.locator('.day-energy:not(.day-energy--moon)')).toHaveCount(0);
  await page.getByRole('link', { name: t.nav.grimoire }).click();
  await expect(page.locator('.book__chapter')).toHaveCount(7);
  await expect(page.getByRole('heading', { name: s.book.exLibris })).toBeVisible();
  await expect(page.getByRole('button', { name: s.book.exBirthdate })).toBeVisible();
  await page.getByRole('button', { name: new RegExp(`^[IVX]+ ${s.book.chapters.numbers}`) }).click();
  await expect(page).toHaveURL(/#\/grimoire\/numbers/);
  await expect(page.getByRole('button', { name: s.book.inviteAction })).toBeVisible();
  await page.getByRole('link', { name: t.nav.profile }).click();
  await expect(page.locator('.pillar--invite')).toBeVisible();

  // The invitation on "Ich" leads to the birth date and back.
  await page.locator('.pillar--invite').getByRole('button', { name: d.pillar.inviteAction }).click();
  await fillBirthDate(page, '1990-07-14');
  await page.getByRole('button', { name: d.birthdate.save }).click();
  await expect(page.getByText(d.birthdate.saved, { exact: true })).toBeVisible();
  await page.getByRole('button', { name: t.common.back }).click();

  // "Ich": life path number 4, its life card and the card of the year (both IV for this date in 2026).
  const pillar = page.locator('.pillar');
  await expect(pillar.getByText(`${d.pillar.lifePath} 4`, { exact: true })).toBeVisible();
  await expect(pillar.locator('.pillar-card')).toHaveCount(2);

  // "Heute": the day energy line with its explanation.
  await page.getByRole('link', { name: t.nav.today }).click();
  const energy = page.locator('.day-energy');
  await expect(energy).toBeVisible();
  await expect(energy.getByRole('heading')).toContainText(d.energy.dayNumber);
  await energy.getByText(d.energy.how).click();
  await expect(energy.locator('.pillar-path')).toContainText(d.energy.personalMonth);

  // The book: Ex Libris with the life path number, the numbers chapter with year, month and life.
  await page.getByRole('link', { name: t.nav.grimoire }).click();
  const lifeRow = page.locator('.book__exlibris-row', { hasText: s.book.exLifePath });
  await expect(lifeRow.locator('dd')).toHaveText('4');
  await expect(page.getByRole('button', { name: s.book.exBirthdate })).toHaveCount(0);
  await page.getByRole('button', { name: new RegExp(`^[IVX]+ ${s.book.chapters.numbers}`) }).click();
  await expect(page.locator('.book-number')).toHaveCount(3);
  await expect(page.getByRole('heading', { name: s.book.lifeTitle })).toBeVisible();

  // Share: the life path number only, drawn on the device, saved under a neutral name.
  await page.getByRole('link', { name: t.nav.profile }).click();
  await page.getByRole('button', { name: d.pillar.share }).click();
  const preview = page.locator('.share-page__preview img');
  await expect(preview).toBeVisible({ timeout: 5000 });
  expect(await preview.getAttribute('src')).toMatch(/^data:image\/png;base64,/);
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: s.share.action, exact: true }).click();
  expect((await download).suggestedFilename()).toMatch(/^arcana-life-number-4-(story|feed)\.png$/);
  expect(problems).toEqual([]);
});
