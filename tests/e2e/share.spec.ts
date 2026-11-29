import { expect, test, type Page, type TestInfo } from '@playwright/test';
import { discoverDe, type DiscoverMessages } from '../../src/i18n/discover.de.ts';
import { discoverEn } from '../../src/i18n/discover.en.ts';
import { CONTENT } from '../../src/content/index.ts';
import { composeDaily } from '../../src/domain/oracle.ts';
import { completeOnboarding, guard, pastDays, putDaily, readProfile, screens, ui } from './helpers.ts';

/*
 * V07.1 share templates (PRODUCT_SYSTEMS J1, J3, J5): the daily card from "Heute", an angel number
 * and a symbol from Discover, the journey day and the Ex Libris, each drawn on the device within
 * 1.5 s, compared with a reference picture and saved under a neutral file name. The clock is fixed,
 * so the card of the day and the journey day are the same in every run.
 */

const discover = (info: TestInfo): DiscoverMessages => (String(info.project.use.locale ?? 'de').startsWith('de') ? discoverDe : discoverEn);

/** The feed picture at a quarter of its size, compared with the reference (as in V04.7). */
async function compareFeed(page: Page, name: string) {
  const img = page.locator('.share-page__preview--feed img');
  await expect(img).toBeVisible({ timeout: 5000 });
  const quarter = await img.evaluate(async (el: HTMLImageElement) => {
    await el.decode();
    const c = document.createElement('canvas');
    c.width = Math.round(el.naturalWidth / 4);
    c.height = Math.round(el.naturalHeight / 4);
    c.getContext('2d')!.drawImage(el, 0, 0, c.width, c.height);
    return c.toDataURL('image/png');
  });
  expect(Buffer.from(quarter.split(',')[1]!, 'base64')).toMatchSnapshot(name, { maxDiffPixelRatio: 0.01 });
}

/** Opens the preview, checks the export time and switches to the post format. */
async function openPreview(page: Page, feedLabel: string) {
  const preview = page.locator('.share-page__preview img');
  await expect(preview).toBeVisible({ timeout: 5000 });
  expect(await preview.getAttribute('src')).toMatch(/^data:image\/png;base64,/);
  const ms = Number(await page.locator('.share-page__preview').getAttribute('data-export-ms'));
  expect(ms, 'export time in ms').toBeLessThanOrEqual(1500);
  await page.getByRole('radio', { name: feedLabel }).click();
}

async function download(page: Page, action: string): Promise<string> {
  const file = page.waitForEvent('download');
  await page.getByRole('button', { name: action, exact: true }).click();
  return (await file).suggestedFilename();
}

test('V07.1: daily card, angel number, symbol, journey day and Ex Libris as share cards', async ({ page }, info) => {
  test.skip(!['mobile-de-412', 'mobile-en-360'].includes(info.project.name), 'one viewport per language');
  const t = ui(info);
  const s = screens(info);
  const d = discover(info);
  const locale = String(info.project.use.locale).startsWith('de') ? 'de' : 'en';
  const problems = guard(page);
  await page.clock.setFixedTime(new Date('2026-11-29T10:00:00'));
  // No system share sheet in the test browser: the card is saved as a file instead.
  await page.addInitScript(() => Object.defineProperty(navigator, 'canShare', { value: () => false, configurable: true }));
  await completeOnboarding(page, t);

  // J1 from "Heute": card art, name, keywords, essence; the day without the year only on request.
  // The draw is random, so the picture is compared for a fixed card: The High Priestess, today,
  // with a note that must never reach the image.
  const profile = await readProfile(page);
  const today = pastDays(profile, 1, { 0: 'Geheime Notiz' })[0]!;
  const card = CONTENT.cards[2]!;
  await putDaily(page, [
    { ...today, dateKey: '2026-11-29', cardId: card.id, revealedAt: new Date('2026-11-29T09:00:00').toISOString(), content: composeDaily(CONTENT, card.id, profile.themeId, profile.archetypeId, 'de') },
  ]);
  await page.reload();
  await expect(page.getByText(t.today.message, { exact: true })).toBeVisible();
  await page.getByRole('button', { name: t.today.share }).click();
  await expect(page.getByRole('heading', { level: 1, name: s.share.dayTitle })).toBeVisible();
  await openPreview(page, s.share.feed);
  await compareFeed(page, `day-feed-${locale}.png`);
  const before = await page.locator('.share-page__preview--feed img').getAttribute('src');
  await page.getByLabel(s.share.dateOption).check();
  await expect.poll(() => page.locator('.share-page__preview--feed img').getAttribute('src'), { timeout: 5000 }).not.toBe(before);
  expect(await download(page, s.share.action)).toMatch(/^arcana-day-[a-z-]+-feed\.png$/);
  await page.getByRole('button', { name: t.common.back }).click();
  await expect(page).toHaveURL(/#\/today$/);

  // J3: an angel number with its own reading and a symbol; a composed number has no share card.
  await page.goto('./#/discover/angel/1111');
  await page.getByRole('button', { name: d.angel.share }).click();
  await expect(page).toHaveURL(/#\/share\/angel\/1111/);
  await openPreview(page, s.share.feed);
  await compareFeed(page, `angel-feed-${locale}.png`);
  expect(await download(page, s.share.action)).toBe('arcana-angel-1111-feed.png');
  await page.getByRole('button', { name: t.common.back }).click();
  await expect(page).toHaveURL(/#\/discover\/angel\/1111$/);
  await page.goto('./#/discover/angel/4729');
  await expect(page.getByRole('button', { name: d.angel.record })).toBeVisible();
  await expect(page.getByRole('button', { name: d.angel.share })).toHaveCount(0);
  await page.goto('./#/discover/symbols/eye');
  await page.getByRole('button', { name: d.symbol.share }).click();
  await openPreview(page, s.share.feed);
  await compareFeed(page, `symbol-feed-${locale}.png`);
  expect(await download(page, s.share.action)).toBe('arcana-symbol-eye-feed.png');

  // J5: the journey day from the journey page, the Ex Libris from the book.
  await page.goto('./#/grimoire/journey');
  await page.getByRole('button', { name: s.journeyMap.share }).click();
  await openPreview(page, s.share.feed);
  await compareFeed(page, `journey-feed-${locale}.png`);
  expect(await download(page, s.share.action)).toBe('arcana-journey-day-1-feed.png');
  await page.goto('./#/grimoire');
  await page.getByRole('button', { name: s.book.exShare }).click();
  await expect(page.getByRole('heading', { level: 1, name: s.share.exLibrisTitle })).toBeVisible();
  await openPreview(page, s.share.feed);
  await compareFeed(page, `ex-libris-feed-${locale}.png`);
  expect(await download(page, s.share.action)).toBe('arcana-ex-libris-feed.png');
  await page.getByRole('button', { name: t.common.back }).click();
  await expect(page).toHaveURL(/#\/grimoire$/);

  // Unknown templates and ids are not found.
  await page.goto('./#/share/symbol/dragon');
  await expect(page.getByRole('heading', { level: 1, name: t.detail.notFound })).toBeVisible();
  expect(problems).toEqual([]);
});
