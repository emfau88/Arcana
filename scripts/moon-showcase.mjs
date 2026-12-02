// Evidence for the moon page (0.9.0 Bulk 3, D-101): screenshots of `#/discover/moon` in variant A
// "Mondtor" on fixed dates, the fourth world and the search hit in "Entdecken", English at 412 px,
// the southern sky, and where the drawn moon sits in the painted gate at four screen sizes.
// Usage: node --experimental-strip-types scripts/moon-showcase.mjs <baseUrl> <outDir>
// Writes PNG; the evidence folder keeps them as WebP (quality 82).
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { de } from '../src/i18n/de.ts';
import { en } from '../src/i18n/en.ts';

const [, , baseUrl = 'http://127.0.0.1:5191/', outDir = 'docs/evidence/v09-mond/bulk3'] = process.argv;
await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const errors = [];
const shots = [];

/** The opening of the gate in bg-moon.webp, measured in the image (S-98): centre x 0.497 W, the
    moon's place y 0.338 H, opening 0.449 W wide; clear sky from 0.193 to 0.445 H. */
const GATE = { x: 0.497, y: 0.338, opening: 0.449, skyTop: 0.193, skyBottom: 0.445, moonBody: 100 / 160 };

async function open({ w, h, locale, timeZone, at }) {
  const context = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 3, isMobile: w < 700, hasTouch: w < 700, locale: locale === 'de' ? 'de-DE' : 'en-GB', timezoneId: timeZone });
  await context.clock.setFixedTime(at);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(baseUrl);
  await page.getByRole('button', { name: (locale === 'de' ? de : en).welcome.skipAll }).click();
  await page.waitForSelector('.journey__open');
  return { context, page };
}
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
const scrollTo = (page, selector) => page.evaluate((s) => document.querySelector(s)?.scrollIntoView({ block: 'start', behavior: 'instant' }), selector);
const scrollEnd = (page) => page.evaluate(() => document.querySelector('.stage__main')?.scrollTo({ top: 99999, behavior: 'instant' }));
const shot = async (page, name, wait = 1800) => {
  await insets(page);
  await page.waitForTimeout(wait);
  const file = join(outDir, `${name}.png`);
  await page.screenshot({ path: file });
  shots.push(file);
};
/** The drawn moon against the measured opening: deviation in % of the opening's width. */
const geometry = (page) =>
  page.evaluate((g) => {
    const img = document.querySelector('.world-scene__image img')?.getBoundingClientRect();
    const moon = document.querySelector('.world-gate-moon')?.getBoundingClientRect();
    if (!img || !moon) return null;
    const want = { x: img.x + g.x * img.width, y: img.y + g.y * img.height };
    const got = { x: moon.x + moon.width / 2, y: moon.y + moon.height / 2 };
    const opening = g.opening * img.width;
    const body = (moon.width * g.moonBody) / 2;
    return {
      dx: +((100 * (got.x - want.x)) / opening).toFixed(2),
      dy: +((100 * (got.y - want.y)) / opening).toFixed(2),
      moonInClearSky: got.y - body >= img.y + g.skyTop * img.height && got.y + body <= img.y + g.skyBottom * img.height,
      moonToOpening: +((2 * body) / opening).toFixed(3),
    };
  }, GATE);

const berlin = (d) => new Date(`${d}T12:00:00+01:00`);

// German, 360 × 804, Berlin, 02.12.2026: waning crescent.
{
  const { context, page } = await open({ w: 360, h: 804, locale: 'de', timeZone: 'Europe/Berlin', at: berlin('2026-12-02') });
  await go(page, '#/discover?from=/today', '.discover-worlds');
  await scrollTo(page, '.discover-worlds');
  await shot(page, 'e1-entdecken-vierte-welt-de-360');
  await page.locator('#discover-search').fill('Mond');
  await scrollTo(page, '.discover-search');
  await shot(page, 'e2-entdecken-suche-mond-de-360', 800);
  await page.locator('.discover-search__hit').first().click();
  await page.waitForSelector('.moon-meaning');
  await insets(page);
  await shot(page, 'd1-mondtor-heute-de-360');
  await scrollTo(page, '.moon-meaning');
  await shot(page, 'd2-mondtor-deutung-de-360', 600);
  await scrollTo(page, '.moon-cal');
  await shot(page, 'd3-mondtor-kalender-de-360', 600);
  await page.locator('.moon-cal__day').nth(23).click();
  await scrollTo(page, '.moon-day');
  await shot(page, 'd4-mondtor-tag-gewaehlt-de-360', 600);
  await scrollEnd(page);
  await shot(page, 'd5-mondtor-ende-de-360', 600);
  await context.close();
}
for (const [date, name] of [
  ['2026-12-14', 'd6-mondtor-zunehmend-de-360'],
  ['2026-12-24', 'd7-mondtor-vollmond-de-360'],
]) {
  const { context, page } = await open({ w: 360, h: 804, locale: 'de', timeZone: 'Europe/Berlin', at: berlin(date) });
  await go(page, '#/discover/moon?from=/discover', '.moon-meaning');
  await shot(page, name);
  await context.close();
}

// English, 412 × 915, London, 02.12.2026.
{
  const { context, page } = await open({ w: 412, h: 915, locale: 'en', timeZone: 'Europe/London', at: new Date('2026-12-02T12:00:00Z') });
  await go(page, '#/discover/moon?from=/discover', '.moon-meaning');
  await shot(page, 'f1-mondtor-heute-en-412');
  await scrollTo(page, '.moon-cal');
  await shot(page, 'f2-mondtor-kalender-en-412', 600);
  await context.close();
}

// Southern sky: Sydney, 14.12.2026 (waxing, lit on the left there).
{
  const { context, page } = await open({ w: 360, h: 804, locale: 'en', timeZone: 'Australia/Sydney', at: new Date('2026-12-14T12:00:00+11:00') });
  await go(page, '#/discover/moon?from=/discover', '.moon-meaning');
  await shot(page, 'g1-suedhimmel-zunehmend-en-360');
  await context.close();
}

// Where the moon sits in the gate, at four screen sizes.
const geo = {};
for (const [w, h] of [
  [360, 804],
  [412, 915],
  [768, 1024],
  [1280, 800],
]) {
  const { context, page } = await open({ w, h, locale: 'de', timeZone: 'Europe/Berlin', at: berlin('2026-12-02') });
  await go(page, '#/discover/moon?from=/discover', '.moon-meaning');
  await page.waitForSelector('.world-gate-moon');
  await page.waitForTimeout(400);
  geo[`${w}x${h}`] = await geometry(page);
  await context.close();
}

await browser.close();
const placed = Object.values(geo).every((g) => g && Math.abs(g.dx) <= 3 && Math.abs(g.dy) <= 3 && g.moonInClearSky);
console.log(JSON.stringify({ shots, geometry: geo, gateWithin3Percent: placed, errors, result: errors.length === 0 && placed ? 'PASS' : 'FAIL' }, null, 2));
if (errors.length || !placed) process.exitCode = 1;
