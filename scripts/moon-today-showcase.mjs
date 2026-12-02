// Evidence for 0.9.0 Bulk 5 (S-100): the moon on "Heute" without and with a birth date, the
// ritual of the phase on the moon page (closed and with all rituals), and the share card J6 for
// the moon of the day. German at 360 px, English at 412 px, fixed dates in Berlin and London.
// Usage: node --experimental-strip-types scripts/moon-today-showcase.mjs <baseUrl> <outDir>
// Writes PNG; the evidence folder keeps them as WebP (quality 82).
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { de } from '../src/i18n/de.ts';
import { en } from '../src/i18n/en.ts';
import { discoverDe } from '../src/i18n/discover.de.ts';
import { discoverEn } from '../src/i18n/discover.en.ts';
import { moonDe } from '../src/i18n/moon.de.ts';
import { moonEn } from '../src/i18n/moon.en.ts';

const [, , baseUrl = 'http://127.0.0.1:5191/', outDir = 'docs/evidence/v09-mond/bulk5'] = process.argv;
await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const errors = [];
const shots = [];

const insets = (page) =>
  page.evaluate(() => {
    document.documentElement.style.setProperty('--safe-area-inset-top', '39px');
    document.documentElement.style.setProperty('--safe-area-inset-bottom', '48px');
  });
const go = async (page, hash, selector) => {
  await page.evaluate((h) => (location.hash = h), hash);
  await page.waitForSelector(selector);
  await insets(page);
};
const scrollTo = (page, selector) => page.evaluate((s) => document.querySelector(s)?.scrollIntoView({ block: 'center', behavior: 'instant' }), selector);
const shot = async (page, name, wait = 900) => {
  await insets(page);
  await page.waitForTimeout(wait);
  const file = join(outDir, `${name}.png`);
  await page.screenshot({ path: file });
  shots.push(file);
};

async function run({ w, h, locale, timeZone, at, prefix, birth }) {
  const t = locale === 'de' ? de : en;
  const d = locale === 'de' ? discoverDe : discoverEn;
  const m = locale === 'de' ? moonDe : moonEn;
  const context = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: locale === 'de' ? 'de-DE' : 'en-GB', timezoneId: timeZone });
  await context.clock.setFixedTime(at);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(baseUrl);
  await page.getByRole('button', { name: t.welcome.skipAll }).click();
  await page.waitForSelector('.journey__open');
  await page.getByRole('button', { name: t.today.draw }).click();
  await page.waitForSelector('.day-energy--moon .moon-row');
  await scrollTo(page, '.day-energy');
  await shot(page, `${prefix}1-heute-mond-ohne-geburtsdatum-${locale}-${w}`, 1500);

  if (birth) {
    await go(page, '#/me/birthdate?from=/today', '#birthdate-day');
    const [year, month, day] = birth.split('-');
    await page.locator('#birthdate-day').fill(day);
    await page.locator('#birthdate-month').fill(month);
    await page.locator('#birthdate-year').fill(year);
    await page.getByRole('button', { name: d.birthdate.save }).click();
    await page.waitForTimeout(400);
    await go(page, '#/today', '.today__deep');
    await page.waitForSelector('.day-energy--with-moon .moon-row');
    await scrollTo(page, '.day-energy');
    await shot(page, `${prefix}2-heute-mond-mit-tageszahl-${locale}-${w}`, 1200);
  }

  await page.locator('.moon-row').click();
  await page.waitForSelector('.moon-ritual');
  await scrollTo(page, '.moon-meaning');
  await shot(page, `${prefix}3-mondseite-deutung-teilen-${locale}-${w}`, 1500);
  await scrollTo(page, '.moon-ritual');
  await shot(page, `${prefix}4-ritual-der-phase-${locale}-${w}`, 600);
  await page.getByRole('button', { name: m.ritualsAll }).click();
  await scrollTo(page, '.moon-rituals');
  await shot(page, `${prefix}5-alle-rituale-${locale}-${w}`, 600);

  await page.getByRole('button', { name: m.share }).click();
  await page.waitForSelector('.share-page__preview img');
  await shot(page, `${prefix}6-teilen-j6-${locale}-${w}`, 1200);
  await context.close();
}

await run({ w: 360, h: 804, locale: 'de', timeZone: 'Europe/Berlin', at: new Date('2026-12-02T12:00:00+01:00'), prefix: 'k', birth: '1990-07-14' });
await run({ w: 412, h: 915, locale: 'en', timeZone: 'Europe/London', at: new Date('2026-12-24T12:00:00Z'), prefix: 'l', birth: null });

await browser.close();
console.log(JSON.stringify({ shots, errors, result: errors.length === 0 ? 'PASS' : 'FAIL' }, null, 2));
if (errors.length) process.exitCode = 1;
