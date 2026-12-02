import { expect, test, type Page } from '@playwright/test';
import { moonDe } from '../../src/i18n/moon.de.ts';
import { moonEn } from '../../src/i18n/moon.en.ts';
import { completeOnboarding, guard, screens, ui } from './helpers.ts';

/*
 * 0.9.0 Bulk 4 (PRODUCT_SYSTEMS I4, E6): an intention at the new moon, the moon in the journal and
 * as a chapter of the Grimoire, and the reflection at the full moon with the intention of the same
 * cycle. The clock is fixed: new moon 9 Dec 2026, full moon 24 Dec 2026 (local time of the browser).
 */

async function writeIn(page: Page, start: string, next: string, field: string, save: string, words: string) {
  await page.getByRole('button', { name: start }).click();
  await page.getByRole('button', { name: next, exact: true }).click();
  await page.getByRole('button', { name: next, exact: true }).click();
  await page.getByLabel(field).fill(words);
  await page.getByRole('button', { name: save, exact: true }).click();
}

test('0.9.0: intention at the new moon, chapter and filter "Mond", reflection at the full moon', async ({ page }, info) => {
  test.skip(!['mobile-de-412', 'mobile-en-360'].includes(info.project.name), 'one viewport per language');
  const t = ui(info);
  const s = screens(info).book;
  const m = String(info.project.use.locale ?? 'de').startsWith('de') ? moonDe : moonEn;
  const problems = guard(page);
  await page.clock.setFixedTime(new Date(2026, 11, 9, 12, 0));
  await completeOnboarding(page, t);

  // New moon: the invitation, three steps, then the intention in the panel.
  await page.goto('./#/discover/moon?from=/discover');
  await expect(page.getByRole('heading', { level: 2, name: m.intention })).toBeVisible();
  await writeIn(page, m.intentionStart, m.next, m.intentionField, m.save, 'Geduld, Schritt für Schritt.');
  await expect(page.getByText(m.intentionYours)).toBeVisible();
  await expect(page.locator('.moon-journal__quote')).toHaveText('Geduld, Schritt für Schritt.');

  // The Grimoire has a chapter "Mond" now, and the journal a filter "Mond".
  await page.getByRole('link', { name: t.nav.grimoire }).click();
  await page.getByRole('button', { name: new RegExp(s.chapters.moon) }).click();
  await expect(page.getByRole('heading', { level: 1, name: s.chapters.moon })).toBeVisible();
  // a chapter of the book belongs to the tab Grimoire (before 0.9.0 no tab was marked on chapter pages)
  await expect(page.getByRole('link', { name: t.nav.grimoire })).toHaveAttribute('aria-current', 'page');
  await expect(page.getByText('Geduld, Schritt für Schritt.')).toBeVisible();
  await page.goto('./#/grimoire/journal');
  await page.getByRole('group', { name: s.filterLabel }).getByRole('button', { name: s.filters.moon }).click();
  await expect(page.locator('.journal__item')).toHaveCount(1);
  await expect(page.locator('.journal__item .eyebrow')).toHaveText(s.kinds['moon-intention']);

  // Full moon: the reflection shows the intention of the same cycle first.
  await page.clock.setFixedTime(new Date(2026, 11, 24, 12, 0));
  await page.goto('./#/discover/moon?from=/discover');
  await page.reload();
  await expect(page.getByRole('heading', { level: 2, name: m.reflection })).toBeVisible();
  await expect(page.locator('.moon-journal__quote')).toHaveText('Geduld, Schritt für Schritt.');
  await writeIn(page, m.reflectionStart, m.next, m.reflectionField, m.save, 'Sie ist gewachsen, leise.');
  await expect(page.getByText(m.reflectionYours)).toBeVisible();
  await page.goto('./#/grimoire/moon');
  await expect(page.getByText('Geduld, Schritt für Schritt.')).toBeVisible();
  await expect(page.getByText('Sie ist gewachsen, leise.')).toBeVisible();
  expect(problems).toEqual([]);
});
