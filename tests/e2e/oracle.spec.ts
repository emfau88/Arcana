import { expect, test, type Page } from '@playwright/test';
import { texts as spreadsDe } from '../../src/content/modules/spreads.de.ts';
import { texts as spreadsEn } from '../../src/content/modules/spreads.en.ts';
import type { Reading } from '../../src/domain/types.ts';
import { fmt } from '../../src/i18n/index.ts';
import { completeOnboarding, guard, pastDays, putDaily, readProfile, ui } from './helpers.ts';

/**
 * V05.6: the oracle as a stage (D-64 point 2 A) with the spreads of V05.2. Only spreads the
 * person has the right to are shown (edition spreads stay invisible without billing), reviews
 * from their journey day on; the cards of the chosen spread lie face down before drawing.
 */
const ONE_PER_LANGUAGE = ['mobile-de-412', 'mobile-en-360'];

async function readings(page: Page): Promise<Reading[]> {
  return page.evaluate(
    () =>
      new Promise<Reading[]>((resolve, reject) => {
        const r = indexedDB.open('personal-oracle');
        r.onsuccess = () => {
          const g = r.result.transaction('readings').objectStore('readings').getAll();
          g.onsuccess = () => (r.result.close(), resolve(g.result as Reading[]));
          g.onerror = () => reject(g.error);
        };
        r.onerror = () => reject(r.error);
      }),
  );
}

test('the oracle offers the core spreads only and reads a four-card spread in full (DE/EN)', async ({ page }, info) => {
  test.skip(!ONE_PER_LANGUAGE.includes(info.project.name), 'one viewport per language');
  const t = ui(info);
  const s = String(info.project.use.locale).startsWith('de') ? spreadsDe : spreadsEn;
  const problems = guard(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await page.getByRole('button', { name: t.welcome.skipAll }).click();
  await page.getByRole('link', { name: t.nav.oracle }).click();

  // Journey day 1, no edition: three spreads, no review, no edition spread, not even as a placeholder.
  const spreads = page.getByRole('radiogroup', { name: t.oracle.chooseSpread }).getByRole('radio');
  await expect(spreads.locator('.spread-row__name')).toHaveText([s['spread.classic-3.name']!, s['spread.light-shadow-3.name']!, s['spread.new-beginning-4.name']!]);
  // 0.8.1: every spread says how many cards it lays, and all six themes are on the page at once.
  await expect(spreads.locator('.spread-row__count')).toHaveText([3, 3, 4].map((n) => fmt(t.oracle.cards.n, { n })));
  await expect(page.getByRole('radiogroup', { name: t.oracle.chooseTheme }).getByRole('radio')).toHaveCount(6);
  // Oracle sample (S-103): first what is on the mind, then how to look; every spread says what its
  // cards ask, three spreads fit the free choice, so nothing waits under "More spreads".
  await expect(page.locator('.oracle-step__label')).toContainText([t.oracle.stepTheme, t.oracle.stepSpread]);
  await expect(spreads.locator('.spread-row__asks')).toHaveText(['classic-3', 'light-shadow-3', 'new-beginning-4'].map((id) => s[`spread.${id}.asks`]!));
  await expect(page.locator('.spread-more')).toHaveCount(0);
  await expect(page.locator('.oracle-stage__prompt')).toHaveText(s['spread.classic-3.prompt']!);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  for (const id of ['two-ways-5', 'connection-5', 'review-week', 'review-month']) {
    await expect(page.getByText(s[`spread.${id}.name`]!, { exact: true })).toHaveCount(0);
  }
  // S-104: choosing is a scene of its own, right under the title; no empty places wait on the table.
  await expect(page.locator('.oracle-stage--choose')).toHaveCount(1);
  await expect(page.locator('.oracle-stage--choose .ocard')).toHaveCount(0);

  await spreads.nth(2).click();
  await expect(spreads.nth(2)).toHaveAttribute('aria-checked', 'true');
  await expect(page.locator('.oracle-stage__prompt')).toHaveText(s['spread.new-beginning-4.prompt']!);
  await page.getByRole('button', { name: t.oracle.drawCount[4] }).click();
  await expect(page.locator('.oracle-stage--choose')).toHaveCount(0);
  // S-103: the glowing card says what it asks; "Change selection" keeps theme and spread.
  await expect(page.locator('.oracle__next-question')).toHaveText(s['pos.new-beginning-4.1.question']!);
  await page.getByRole('button', { name: t.oracle.change }).click();
  await expect(spreads.nth(2)).toHaveAttribute('aria-checked', 'true');
  await page.getByRole('button', { name: t.oracle.drawCount[4] }).click();

  await expect(page.locator('.screen-head .flank__text')).toHaveText(s['spread.new-beginning-4.name']!);
  await expect(page.locator('.spread button.ocard')).toHaveCount(4);
  // 0.8.1: the first face-down card invites the tap; turning it names the card below the spread.
  await expect(page.locator('.spread__slot.is-next')).toHaveCount(1);
  await expect(page.getByRole('button', { name: t.oracle.change })).toBeVisible();
  await page.locator('.spread button.ocard').first().click();
  await expect(page.locator('.oracle__turned')).toBeVisible();
  await expect(page.locator('.oracle__next-question')).toHaveText(s['pos.new-beginning-4.2.question']!);
  await expect(page.getByRole('button', { name: t.oracle.change })).toHaveCount(0);
  await page.getByRole('button', { name: t.oracle.revealAll }).click();
  // S-103: four cards in a row are too small for their names; they carry two stars instead.
  await expect(page.locator('.spread .ocard__mark')).toHaveCount(4);
  await expect(page.locator('.spread .ocard__title')).toHaveCount(0);
  await expect(page.locator('.interpretation__ask')).toHaveText([1, 2, 3, 4].map((i) => s[`pos.new-beginning-4.${i}.question`]!));
  await page.getByRole('button', { name: t.oracle.save }).click();
  await expect(page.getByRole('button', { name: t.oracle.newReading })).toBeVisible();
  const saved = await readings(page);
  expect(saved.map((r) => [r.spreadId, r.cardIds.length])).toEqual([['new-beginning-4', 4]]);
  // S-104: a new reading starts at the title of the choice, not where the saved reading was scrolled to.
  await page.evaluate(() => document.getElementById('main')?.scrollTo({ top: 600 }));
  await page.getByRole('button', { name: t.oracle.newReading }).click();
  await expect(page.locator('.oracle-stage--choose')).toHaveCount(1);
  await expect.poll(() => page.evaluate(() => document.getElementById('main')?.scrollTop)).toBe(0);
  expect(problems).toEqual([]);
});

test('the week review appears from journey day 7 and begins with the own cards', async ({ page }, info) => {
  test.skip(!ONE_PER_LANGUAGE.includes(info.project.name), 'one viewport per language');
  const t = ui(info);
  const s = String(info.project.use.locale).startsWith('de') ? spreadsDe : spreadsEn;
  const problems = guard(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await completeOnboarding(page, t);
  // Seven recorded days before today: today is journey day 8.
  const days = pastDays(await readProfile(page), 7, {});
  await putDaily(page, days);
  await page.goto('./#/oracle');
  await page.reload();

  const spreads = page.getByRole('radiogroup', { name: t.oracle.chooseSpread }).getByRole('radio');
  // S-103: a review is announced as a milestone, so it is shown with the first three, never folded away.
  await expect(spreads.filter({ hasText: s['spread.review-week.name']! })).toHaveCount(1);
  await expect(spreads.filter({ hasText: s['spread.review-week.name']! }).locator('.spread-row__count')).toHaveText(t.oracle.cardsReview);
  await expect(page.locator('.spread-more')).toHaveCount(0);
  await expect(page.getByText(s['spread.review-month.name']!, { exact: true })).toHaveCount(0);
  await spreads.filter({ hasText: s['spread.review-week.name']! }).click();
  await page.getByRole('button', { name: t.oracle.drawCount[1] }).click();

  // The thread card from the own week lies face up, the new card is drawn.
  await expect(page.locator('.spread .ocard')).toHaveCount(2);
  await expect(page.locator('.spread button.ocard')).toHaveCount(1);
  await page.locator('.spread button.ocard').click();
  await expect(page.getByText(s['review.week.past']!, { exact: true })).toBeVisible();
  await expect(page.locator('.past-cards__item')).toHaveCount(days.length);
  await expect(page.locator('.interpretation__ask')).toHaveText([s['pos.review-week.1.question']!, s['pos.review-week.2.question']!]);
  expect(problems).toEqual([]);
});

test('B-12: at 130 % text the cards of a drawn spread stay on one line', async ({ page }, info) => {
  test.skip(info.project.name === 'desktop-de', 'phone layouts');
  const t = ui(info);
  const s = String(info.project.use.locale).startsWith('de') ? spreadsDe : spreadsEn;
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await page.getByRole('button', { name: t.welcome.skipAll }).click();
  await page.getByRole('link', { name: t.nav.oracle }).click();
  // Inline style through the CSSOM, which the strict CSP allows (no style element).
  await page.evaluate(() => (document.documentElement.style.fontSize = '130%'));
  await page.getByRole('button', { name: t.oracle.draw }).click();
  await expect(page.locator('.spread .ocard')).toHaveCount(3);
  // S-103: the classic spread is named on the stage as well.
  await expect(page.locator('.screen-head .flank__text')).toHaveText(s['spread.classic-3.name']!);
  await page.evaluate(() => document.fonts.ready);
  const tops = await page.locator('.spread .ocard').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
  expect(tops).toHaveLength(3);
  expect(new Set(tops).size).toBe(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  // B-15: the draw is random, so the longest single word of the 22 names ("Hohepriesterin") is set
  // into every position; it breaks inside its column instead of running past the screen edge.
  const edges = await page.locator('.spread__name').evaluateAll((els) =>
    els.map((e) => {
      e.textContent = 'II · Die Hohepriesterin';
      const range = document.createRange();
      range.selectNodeContents(e);
      const r = range.getBoundingClientRect();
      return [Math.round(r.left), Math.round(r.right)];
    }),
  );
  const width = await page.evaluate(() => document.documentElement.clientWidth);
  for (const [left, right] of edges) expect(left >= -1 && right <= width + 1, `name ${left}–${right} within ${width}`).toBe(true);
});
