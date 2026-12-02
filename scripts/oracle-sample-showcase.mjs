// Evidence for the oracle sample (S-103): "Heute" at 80 %, the oracle choice (theme first, then the
// spread with its questions), laying and turning with the question of the next card, the inscription
// on three cards, the stars on four and seven cards, and "More spreads" once the Edition is owned.
// Step 2 (S-104): the choice as its own scene under the title, the camera moving down to the table
// (one frame on the way), and the choice again for a returning person (without the intro).
// Needs a build with the test shop (VITE_SHOP=test), so the Edition spreads can be shown and bought.
// Usage: node --experimental-strip-types scripts/oracle-sample-showcase.mjs <baseUrl> <outDir>
//          [--locale de|en] [--width 360] [--height 804] [--contrast]
import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { auditContrast } from './contrast-audit.mjs';
import { CONTENT } from '../src/content/index.ts';
import { texts as spreadsDe } from '../src/content/modules/spreads.de.ts';
import { texts as spreadsEn } from '../src/content/modules/spreads.en.ts';
import { de } from '../src/i18n/de.ts';
import { en } from '../src/i18n/en.ts';

const [, , baseUrl = 'http://127.0.0.1:5193/', outDir = 'docs/visual/scratch', ...rest] = process.argv;
const opt = (name, def) => {
  const i = rest.indexOf(`--${name}`);
  return i >= 0 ? rest[i + 1] : def;
};
const locale = opt('locale', 'de');
const width = Number(opt('width', '360'));
const height = Number(opt('height', '804'));
const measureContrast = rest.includes('--contrast');
const t = locale === 'de' ? de : en;
const s = locale === 'de' ? spreadsDe : spreadsEn;
const themeLabel = (id) => CONTENT.themes.find((th) => th.id === id).label[locale];
const tag = `${locale}-${width}`;

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: locale === 'de' ? 'de-DE' : 'en-US' });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

const shots = [];
const contrasts = [];
const checks = {};
const shot = async (name, { wait = 900, contrast = false } = {}) => {
  await page.waitForTimeout(wait);
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (over > 0) errors.push(`${name}: horizontal overflow ${over}px`);
  const file = join(outDir, `${name}-${tag}.png`);
  await page.screenshot({ path: file });
  shots.push(file);
  if (contrast && measureContrast) {
    contrasts.push(...(await auditContrast(page, name)));
    await page.evaluate(() => document.querySelector('.stage__main')?.scrollTo({ top: 0, behavior: 'instant' }));
  }
};
const scrollTo = (selector) => page.evaluate((sel) => document.querySelector(sel)?.scrollIntoView({ block: 'start', behavior: 'instant' }), selector);
const radio = (group, name) => page.getByRole('radiogroup', { name: group }).getByRole('radio', { name });

// Inscription and ornaments of the cards in the row: name not cut, numeral within its medallion.
const cardMarks = () =>
  page.evaluate(() =>
    [...document.querySelectorAll('.spread .ocard')].map((c) => {
      const w = c.getBoundingClientRect().width;
      const title = c.querySelector('.ocard__title');
      const num = c.querySelector('.ocard__num');
      return {
        width: Math.round(w),
        title: title ? { px: Math.round(parseFloat(getComputedStyle(title).fontSize) * 10) / 10, cut: title.scrollWidth > title.clientWidth + 1 } : null,
        numShare: num ? Math.round((num.getBoundingClientRect().width / w) * 1000) / 1000 : null,
        stars: c.querySelectorAll('.ocard__seal, .ocard__mark').length,
      };
    }),
  );

// --- Heute: the card of the day at 80 % (D-51, S-103)
await page.goto(baseUrl);
await page.getByRole('button', { name: t.welcome.skipAll }).click();
await page.waitForSelector('.tabbar');
await shot('01-heute-verdeckt', { wait: 1600 });
checks.todayCard = await page.evaluate(() => Math.round(document.querySelector('.cstage .ocard')?.getBoundingClientRect().width ?? 0));
await page.getByRole('button', { name: t.today.draw }).click();
await page.waitForTimeout(2600);
await shot('02-heute-offen', { wait: 600 });
checks.todayInscription = await page.evaluate(() => {
  const card = document.querySelector('.cstage .ocard');
  const title = card?.querySelector('.ocard__title');
  const num = card?.querySelector('.ocard__num');
  const w = card?.getBoundingClientRect().width ?? 0;
  return {
    width: Math.round(w),
    titleCut: title ? title.scrollWidth > title.clientWidth + 1 : null,
    numShare: num && w ? Math.round((num.getBoundingClientRect().width / w) * 1000) / 1000 : null,
  };
});
if (checks.todayInscription.titleCut) errors.push('Heute: card name cut off');
if (checks.todayInscription.numShare > 0.11) errors.push('Heute: numeral wider than its medallion');

// --- Oracle: theme first, then the spread with its questions; Edition spreads as rows (test shop)
await page.getByRole('link', { name: t.nav.oracle }).click();
await page.waitForSelector('.spread-row');
await shot('03-orakel-start', { wait: 1400, contrast: true });
await scrollTo('.oracle-step:nth-of-type(2)');
await page.evaluate(() => {
  const labels = document.querySelectorAll('.oracle-step__label');
  labels[1]?.scrollIntoView({ block: 'start', behavior: 'instant' });
});
await shot('04-orakel-legungen', { contrast: true });

// --- Laying: the glowing card names its question; then the first card turned (inscription)
await page.locator('.oracle__draw').click();
await page.waitForSelector('.oracle__next');
await shot('05a-kamera-unterwegs', { wait: 380 });
await shot('05-gelegt', { wait: 2000, contrast: true });
await page.locator('.spread button.ocard').first().click();
await shot('06-erste-karte', { wait: 1800, contrast: true });
await page.getByRole('button', { name: t.oracle.revealAll }).click();
await shot('07-drei-offen', { wait: 1800 });
checks.three = await cardMarks();

// --- Saved, then a new reading: the choice of a returning person, without the intro
await page.getByRole('button', { name: t.oracle.save }).click();
await page.getByRole('button', { name: t.oracle.newReading }).click();
await page.waitForSelector('.oracle-stage--choose');
await shot('07b-orakel-wieder', { wait: 1600, contrast: true });

// --- Four cards (Neuanfang under "Veränderung"): two stars instead of the micro text
const discard = async () => {
  await page.getByRole('button', { name: t.oracle.discard, exact: true }).click();
  await page.getByRole('button', { name: t.oracle.discardConfirm, exact: true }).click();
  await page.waitForSelector('.spread-row');
};
checks.keptAfterSave = await page.evaluate(() => document.querySelector('.theme-grid [aria-checked=true]')?.textContent);
await radio(t.oracle.chooseTheme, themeLabel('change')).click();
await radio(t.oracle.chooseSpread, new RegExp(`^${s['spread.new-beginning-4.name']}`)).click();
await shot('08-veraenderung-wahl', { wait: 600 });
await page.locator('.oracle__draw').click();
await page.waitForSelector('.oracle__next');
await page.getByRole('button', { name: t.oracle.revealAll }).click();
await page.waitForTimeout(1800);
await scrollTo('.oracle-stage__top');
await shot('09-vier-offen');
checks.four = await cardMarks();
await discard();

// --- With the Edition (test shop): "More spreads" and seven cards in two rows
await page.goto(new URL('#/me/edition', baseUrl).href);
await page.getByRole('button', { name: locale === 'de' ? /^Premium kaufen/ : /^Buy Premium/ }).first().click();
await page.waitForTimeout(900);
await page.getByRole('link', { name: t.nav.oracle }).click();
await page.waitForSelector('.spread-row');
await radio(t.oracle.chooseTheme, themeLabel('self')).click();
// A spread kept from before may wait under the fold and open it already; open it only if closed.
if ((await page.locator('.spread-more').getAttribute('aria-expanded')) !== 'true') await page.locator('.spread-more').click();
await page.evaluate(() => document.querySelectorAll('.oracle-step__label')[1]?.scrollIntoView({ block: 'start', behavior: 'instant' }));
await shot('10-weitere-legungen', { wait: 3200, contrast: true });
await radio(t.oracle.chooseSpread, new RegExp(`^${s['spread.life-arc-7.name']}`)).click();
await page.locator('.oracle__draw').click();
await page.waitForSelector('.oracle__next');
await page.getByRole('button', { name: t.oracle.revealAll }).click();
await page.waitForTimeout(1800);
await scrollTo('.oracle-stage__top');
await shot('11-sieben-offen');
checks.seven = await cardMarks();

for (const [k, row] of Object.entries({ three: checks.three, four: checks.four, seven: checks.seven })) {
  for (const c of row) {
    if (c.title?.cut) errors.push(`${k}: card name cut off`);
    if (c.numShare > 0.11) errors.push(`${k}: numeral wider than its medallion (${c.numShare})`);
  }
}
const failed = contrasts.filter((r) => r.pass === false);
if (measureContrast) await writeFile(join(outDir, `contrast-${tag}.json`), JSON.stringify(contrasts, null, 1));
await browser.close();
console.log(JSON.stringify({ shots: shots.length, checks, contrast: measureContrast ? { texts: contrasts.length, failed } : 'not run', errors }, null, 1));
if (errors.length || failed.length) process.exitCode = 1;
