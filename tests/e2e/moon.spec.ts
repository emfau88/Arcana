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

/* 0.9.0 Bulk 5: the moon on "Heute", the ritual of the phase and the share card J6 (full moon). */

/** The feed picture at a quarter of its size, compared with the reference (as in share.spec.ts). */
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

test('0.9.0: the moon on "Heute", the ritual of the phase and the moon phase as a share card', async ({ page }, info) => {
  test.skip(!['mobile-de-412', 'mobile-en-360'].includes(info.project.name), 'one viewport per language');
  const t = ui(info);
  const s = screens(info);
  const de = String(info.project.use.locale ?? 'de').startsWith('de');
  const m = de ? moonDe : moonEn;
  const problems = guard(page);
  await page.clock.setFixedTime(new Date(2026, 11, 24, 12, 0));
  // No system share sheet in the test browser: the card is saved as a file instead.
  await page.addInitScript(() => Object.defineProperty(navigator, 'canShare', { value: () => false, configurable: true }));
  await completeOnboarding(page, t);

  // "Heute" without a birth date: the moon alone in the day energy, the whole row leads to the moon page.
  await page.getByRole('button', { name: t.today.draw }).click();
  await expect(page.getByText(t.today.message, { exact: true })).toBeVisible();
  const row = page.getByRole('button', { name: new RegExp(`^${m.rowLabel} · `) });
  await expect(row).toContainText(m.toCalendar);
  await row.click();
  await expect(page).toHaveURL(/#\/discover\/moon\?from=\/today$/);

  // The ritual of the phase; all rituals on request, six of them without Premium.
  const ritual = page.getByRole('region', { name: m.ritualLabel });
  await expect(ritual.getByText(new RegExp(`^${m.ritualNeeds.replace('{needs}', '')}`)).first()).toBeVisible();
  await ritual.getByRole('button', { name: m.ritualsAll }).click();
  await expect(ritual.getByRole('listitem')).toHaveCount(6);

  // J6: the full moon with its name and the first sentence of its meaning, saved under a neutral name.
  await page.getByRole('button', { name: m.share }).click();
  // the moon page passes on where it came from, so back leads all the way to "Heute"
  await expect(page).toHaveURL(/#\/share\/moon\/full\?from=%2Fdiscover%2Fmoon%3Ffrom%3D%2Ftoday$/);
  await expect(page.getByRole('heading', { level: 1, name: s.share.moonTitle })).toBeVisible();
  await expect(page.getByRole('link', { name: t.nav.discover })).toHaveAttribute('aria-current', 'page');
  const preview = page.locator('.share-page__preview img');
  await expect(preview).toBeVisible({ timeout: 5000 });
  expect(Number(await page.locator('.share-page__preview').getAttribute('data-export-ms')), 'export time in ms').toBeLessThanOrEqual(1500);
  await page.getByRole('radio', { name: s.share.feed }).click();
  await compareFeed(page, `moon-feed-${de ? 'de' : 'en'}.png`);
  const file = page.waitForEvent('download');
  await page.getByRole('button', { name: s.share.action, exact: true }).click();
  expect((await file).suggestedFilename()).toBe('arcana-moon-full-feed.png');
  await page.getByRole('button', { name: t.common.back }).click();
  await expect(page).toHaveURL(/#\/discover\/moon\?from=\/today$/);
  // the back link of the moon page (owner, 02.12.2026), as on the other Entdecken pages
  // (exact: at the full moon the panel offers "Zurückschauen" / "Look back")
  await page.getByRole('button', { name: t.common.back, exact: true }).click();
  await expect(page).toHaveURL(/#\/today$/);

  // A date is not a phase: the address cannot carry a day.
  await page.goto('./#/share/moon/2026-12-24');
  await expect(page.getByRole('heading', { level: 1, name: t.detail.notFound })).toBeVisible();
  expect(problems).toEqual([]);
});
