// Screenshots of the moon proposal (muster/mond, Bulk 0 of 0.9.0, S-94): variant A "Mondtor" and
// variant B "Almanach" of `#/discover/moon`, the fourth world in the Discover hub and the moon row
// on "Heute" without and with a birth date. Only on the branch muster/mond, never merged.
// Usage: node --experimental-strip-types scripts/moon-muster-showcase.mjs <baseUrl> <outDir>
// Writes PNG; the evidence folder keeps them as WebP (quality 82) plus 00-uebersicht.webp.
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { de } from '../src/i18n/de.ts';

const [, , baseUrl = 'http://127.0.0.1:5191/', outDir = 'docs/evidence/v09-mond/muster'] = process.argv;
const W = 360;
const H = 804;
await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: 'de-DE', timezoneId: 'Europe/Berlin' });
const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const insets = () =>
  page.evaluate(() => {
    document.documentElement.style.setProperty('--safe-area-inset-top', '39px');
    document.documentElement.style.setProperty('--safe-area-inset-bottom', '48px');
  });
const shots = [];
const shot = async (name, wait = 1800) => {
  await insets();
  await page.waitForTimeout(wait);
  const file = join(outDir, `${name}-de-360.png`);
  await page.screenshot({ path: file });
  shots.push(file);
};
const scroll = (top) => page.evaluate((y) => document.querySelector('.stage__main')?.scrollTo({ top: y, behavior: 'instant' }), top);
const setMuster = async (value, hash, selector) => {
  await page.evaluate((v) => localStorage.setItem('arcana.muster', v), value);
  await page.evaluate((h) => (location.hash = h), hash);
  await page.reload();
  await page.waitForSelector(selector);
  await insets();
  await page.waitForTimeout(300);
};
/** Where the moon sits against the gate (for tuning): its box and the text start. */
const geometry = () =>
  page.evaluate(() => {
    const box = (sel) => {
      const r = document.querySelector(sel)?.getBoundingClientRect();
      return r ? { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) } : null;
    };
    return { image: box('.world-scene__image img'), moon: box('.world-gate-moon'), text: box('.moon-now') };
  });

await page.goto(baseUrl);
await page.getByRole('button', { name: de.welcome.skipAll }).click();
await page.waitForSelector('.journey__open');

const geo = {};
// Variant A, today (02.12.2026: waning crescent), then a waxing moon and the full moon.
await setMuster('moon=a;today=1', '#/discover/moon', '.moon--a');
await shot('a1-mondtor-heute');
geo.aToday = await geometry();
await scroll(560);
await shot('a2-mondtor-deutung', 600);
await scroll(1200);
await shot('a3-mondtor-kalender', 600);
await scroll(99999);
await shot('a4-mondtor-ende', 600);
await setMuster('moon=a;today=1;moondate=2026-12-14', '#/discover/moon', '.moon--a');
await shot('a5-mondtor-zunehmend');
await setMuster('moon=a;today=1;moondate=2026-12-24', '#/discover/moon', '.moon--a');
await shot('a6-mondtor-vollmond');
geo.aFull = await geometry();

// Variant B, today.
await setMuster('moon=b;today=1', '#/discover/moon', '.moon--b');
await shot('b1-almanach-heute');
await scroll(99999);
await shot('b2-almanach-ende', 600);
await scroll(0);
await page.locator('.moon-cal__day').nth(23).click();
await page.locator('.moon-day').scrollIntoViewIfNeeded();
await shot('b3-almanach-tag-gewaehlt', 600);

// The Discover hub with the fourth world, and "Heute" without a birth date.
await setMuster('moon=a;today=1', '#/discover', '.discover-worlds');
await scroll(99999);
await shot('c1-entdecken-vierte-welt');
await setMuster('moon=a;today=1', '#/today', '.today__cta');
await page.locator('.today__cta').click();
await page.waitForSelector('.day-energy');
await page.locator('.day-energy').scrollIntoViewIfNeeded();
await shot('c2-heute-ohne-geburtsdatum', 1200);

// "Heute" with a birth date: the moon row under the number of the day.
await page.evaluate((h) => (location.hash = h), '#/me/birthdate?from=/me');
await page.waitForSelector('#birthdate-day');
await page.locator('#birthdate-day').pressSequentially('12');
await page.keyboard.type('011966');
await page.locator('form button[type=submit]').click();
await page.waitForSelector('.birthdate__saved');
await page.evaluate((h) => (location.hash = h), '#/today');
await page.waitForSelector('.day-energy--with-moon');
await page.locator('.day-energy--with-moon').scrollIntoViewIfNeeded();
await shot('c3-heute-mit-geburtsdatum', 5000);

await browser.close();
console.log(JSON.stringify({ shots, geometry: geo, errors, result: errors.length === 0 ? 'PASS' : 'FAIL' }, null, 2));
if (errors.length) process.exitCode = 1;
