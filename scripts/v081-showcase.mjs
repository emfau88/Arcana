// Screenshots of the places 0.8.1 changed after the oracle (D-97): the journey strip on "Heute",
// the star map tile in the book, the typed birth date, the switches, the Premium page; and a
// measurement of the painted background while the window shrinks as it does under a keyboard.
// Usage: node --experimental-strip-types scripts/v081-showcase.mjs <baseUrl> <outDir>
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { de } from '../src/i18n/de.ts';

const [, , baseUrl = 'http://127.0.0.1:5183/', outDir = 'docs/evidence/v081-orakel/weitere'] = process.argv;
const W = 360;
const H = 804;
await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: 'de-DE' })).newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const insets = () =>
  page.evaluate(() => {
    document.documentElement.style.setProperty('--safe-area-inset-top', '39px');
    document.documentElement.style.setProperty('--safe-area-inset-bottom', '48px');
  });
const shots = [];
const shot = async (name, wait = 1200) => {
  await insets();
  await page.waitForTimeout(wait);
  const file = join(outDir, `${name}-de-360.png`);
  await page.screenshot({ path: file });
  shots.push(file);
};
const go = async (hash, selector) => {
  await page.evaluate((h) => (location.hash = h), hash);
  await page.waitForSelector(selector);
};

await page.goto(baseUrl);
await page.getByRole('button', { name: de.welcome.skipAll }).click();
await page.waitForSelector('.journey__open');
await shot('1-heute-reisezeile', 1800);
await page.locator('.journey__open').click();
await page.waitForSelector('.starmap');
await shot('2-sternenkarte-von-heute');

await go('#/grimoire', '.book-starmap');
await shot('3-grimoire-kachel');

await go('#/me/birthdate?from=/me', '#birthdate-day');
await page.locator('#birthdate-day').pressSequentially('12');
await page.keyboard.type('011966');
await shot('4-geburtsdatum');
const typed = await page.evaluate(() => ['day', 'month', 'year'].map((id) => document.getElementById(`birthdate-${id}`).value).join('.'));

await go('#/me/settings', '.settings');
await shot('5-einstellungen');

await go('#/me/edition', '.screen');
await shot('6-premium', 1600);

// The keyboard: the window loses 300 px of height; the painting must keep its width.
await go('#/discover', '.world-scene__image img');
await page.waitForTimeout(1200);
const width = () => page.evaluate(() => Math.round(document.querySelector('.world-scene__image img').getBoundingClientRect().width * 10) / 10);
const before = await width();
await page.setViewportSize({ width: W, height: H - 300 });
await page.waitForTimeout(400);
const during = await width();
await page.setViewportSize({ width: W, height: H });
await page.waitForTimeout(400);
const after = await width();

await browser.close();
const ok = before === during && during === after && typed === '12.01.1966' && errors.length === 0;
console.log(JSON.stringify({ shots, birthDateTyped: typed, backgroundWidth: { before, keyboardOpen: during, after }, errors, result: ok ? 'PASS' : 'FAIL' }, null, 2));
if (!ok) process.exitCode = 1;
