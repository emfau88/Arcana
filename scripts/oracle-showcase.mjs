// Screenshots of the welcome screen and the oracle flow (0.8.1): entry, scrolled entry, laid cards,
// first card turned, full reading. Used for the before/after comparison of the owner's review.
// Usage: node --experimental-strip-types scripts/oracle-showcase.mjs <baseUrl> <outDir>
//          [--locale de|en] [--width 360] [--height 804] [--top 39] [--bottom 48] [--spread 0]
// --top/--bottom emulate the status and navigation bar insets of an edge-to-edge Android phone.
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { de } from '../src/i18n/de.ts';
import { en } from '../src/i18n/en.ts';

const [, , baseUrl = 'http://127.0.0.1:5181/', outDir = 'docs/visual/scratch', ...rest] = process.argv;
const opt = (name, def) => {
  const i = rest.indexOf(`--${name}`);
  return i >= 0 ? rest[i + 1] : def;
};
const locale = opt('locale', 'de');
const width = Number(opt('width', '360'));
const height = Number(opt('height', '804'));
const top = Number(opt('top', '39'));
const bottom = Number(opt('bottom', '48'));
const spreadIndex = Number(opt('spread', '0'));
const t = locale === 'de' ? de : en;

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width, height },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
  locale: locale === 'de' ? 'de-DE' : 'en-US',
});
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

const insets = () =>
  page.evaluate(
    ([a, b]) => {
      document.documentElement.style.setProperty('--safe-area-inset-top', `${a}px`);
      document.documentElement.style.setProperty('--safe-area-inset-bottom', `${b}px`);
    },
    [top, bottom],
  );
const shots = [];
const shot = async (name, wait = 900) => {
  await page.waitForTimeout(wait);
  const file = join(outDir, `${name}-${locale}-${width}.png`);
  await page.screenshot({ path: file });
  shots.push(file);
};
const scrollBy = (dy) =>
  page.evaluate((y) => {
    const m = document.querySelector('.stage__main');
    if (m) m.scrollTop = y < 0 ? 0 : m.scrollTop + y;
  }, dy);

await page.goto(baseUrl);
await page.waitForSelector('.welcome__title');
await insets();
await shot('01-willkommen', 1600);

await page.getByRole('button', { name: t.welcome.skipAll }).click();
await page.waitForSelector('.tabbar');
await page.getByRole('link', { name: t.nav.oracle }).click();
await page.waitForSelector('.oracle-stage');
await insets();
if (spreadIndex > 0) await page.getByRole('radiogroup', { name: t.oracle.chooseSpread }).getByRole('radio').nth(spreadIndex).click();
await shot('02-orakel-wahl', 1600);
await scrollBy(300);
await shot('03-orakel-wahl-gescrollt');
await scrollBy(300);
await shot('04-orakel-wahl-ende');
await scrollBy(-1);

await page.locator('.oracle__draw').click();
await page.waitForSelector('.spread');
await shot('05-gelegt', 250);
await shot('06-gelegt-ruhe', 2200);
await page.locator('.spread button.ocard').first().click();
await shot('07-erste-karte', 1800);
const all = page.getByRole('button', { name: t.oracle.revealAll });
if (await all.count()) await all.click();
await shot('08-alle-offen', 1800);

await browser.close();
console.log(JSON.stringify({ shots, errors }, null, 2));
if (errors.length) process.exitCode = 1;
