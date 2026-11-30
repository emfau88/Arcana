/**
 * V08 (M6): where nothing can be bought, nothing of the Edition is visible. This build has no
 * shop (browser, Pages), so no offer, no reading sample and no Edition page may appear.
 * The surfaces with a shop are exercised by `scripts/edition-showcase.mjs` against a build with
 * the test shop (`VITE_SHOP=test`), in both states (before and after a purchase).
 */
import { expect, test } from '@playwright/test';
import { completeOnboarding, guard, ui } from './helpers.ts';

const EDITION = '.edition-entry, .edition-sample, .edition-depth, .edition-spreads, .edition-line, .edition-year, .edition-page';

test('without a shop the Edition is invisible', async ({ page }, info) => {
  const t = ui(info);
  const problems = guard(page);
  await completeOnboarding(page, t);
  // The reveal led straight to today: no one-time Edition page in between.
  await expect(page.locator('.today__cta')).toBeVisible();

  for (const path of ['/archetype', '/me', '/oracle', '/discover/numbers']) {
    await page.goto(`./#${path}`);
    await expect(page.locator('#main h1').first()).toBeVisible();
    await expect(page.locator(EDITION)).toHaveCount(0);
  }
  for (const path of ['/me/edition', '/me/pairing', '/me/pairing/sage']) {
    await page.goto(`./#${path}`);
    await expect(page.getByRole('heading', { name: t.detail.notFound })).toBeVisible();
  }
  await page.goto('./#/edition/welcome');
  await expect(page.locator('.today__cta')).toBeVisible();
  expect(problems).toEqual([]);
});
