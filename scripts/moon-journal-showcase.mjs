// Evidence for the moon journal (0.9.0 Bulk 4, S-99): the Neumond-Intention in three steps on the
// moon page, the saved words, the Vollmond-Reflexion with the intention of the same cycle, and the
// Grimoire chapter "Mond" with its vignette. German at 360 px, English at 412 px, fixed dates in
// Berlin and London (new moon 9 Dec 2026, full moon 24 Dec 2026).
// Usage: node --experimental-strip-types scripts/moon-journal-showcase.mjs <baseUrl> <outDir>
// Writes PNG; the evidence folder keeps them as WebP (quality 82).
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { de } from '../src/i18n/de.ts';
import { en } from '../src/i18n/en.ts';
import { moonDe } from '../src/i18n/moon.de.ts';
import { moonEn } from '../src/i18n/moon.en.ts';

const [, , baseUrl = 'http://127.0.0.1:5191/', outDir = 'docs/evidence/v09-mond/bulk4'] = process.argv;
await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const errors = [];
const shots = [];
const numerals = {};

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

/** One person through one cycle: intention at the new moon, reflection at the full moon. */
async function cycle({ w, h, locale, timeZone, newMoon, fullMoon, words, prefix }) {
  const t = locale === 'de' ? de : en;
  const m = locale === 'de' ? moonDe : moonEn;
  const context = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: locale === 'de' ? 'de-DE' : 'en-GB', timezoneId: timeZone });
  await context.clock.setFixedTime(newMoon);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(baseUrl);
  await page.getByRole('button', { name: t.welcome.skipAll }).click();
  await page.waitForSelector('.journey__open');

  await go(page, '#/discover/moon?from=/discover', '.moon-journal');
  await scrollTo(page, '.moon-journal');
  await shot(page, `${prefix}1-neumond-einladung-${locale}-${w}`);
  await page.getByRole('button', { name: m.intentionStart }).click();
  await scrollTo(page, '.moon-journal');
  await shot(page, `${prefix}2-intention-schritt-1-${locale}-${w}`, 500);
  await page.getByRole('button', { name: m.next, exact: true }).click();
  await page.getByRole('button', { name: m.next, exact: true }).click();
  await page.getByLabel(m.intentionField).fill(words.intention);
  await scrollTo(page, '.moon-journal');
  await shot(page, `${prefix}3-intention-schritt-3-${locale}-${w}`, 500);
  await page.getByRole('button', { name: m.save, exact: true }).click();
  await page.waitForSelector('.moon-journal__quote');
  await scrollTo(page, '.moon-journal');
  await shot(page, `${prefix}4-intention-festgehalten-${locale}-${w}`, 600);

  // a new day: the page is opened again on the day of the full moon
  await context.clock.setFixedTime(fullMoon);
  await page.reload();
  await page.waitForSelector('.moon-journal');
  await scrollTo(page, '.moon-journal');
  await shot(page, `${prefix}5-vollmond-einladung-${locale}-${w}`);
  await page.getByRole('button', { name: m.reflectionStart }).click();
  await page.getByRole('button', { name: m.next, exact: true }).click();
  await page.getByRole('button', { name: m.next, exact: true }).click();
  await page.getByLabel(m.reflectionField).fill(words.reflection);
  await page.getByRole('button', { name: m.save, exact: true }).click();
  await page.waitForSelector('.moon-journal__then');
  await scrollTo(page, '.moon-journal');
  await shot(page, `${prefix}6-reflexion-festgehalten-${locale}-${w}`, 600);

  await go(page, '#/grimoire', '.book__chapters');
  await scrollTo(page, '.book__chapters');
  await shot(page, `${prefix}7-grimoire-inhalt-${locale}-${w}`);
  // every chapter numeral fits its column, also "VIII" (S-99)
  numerals[`${locale}-${w}`] = await page.evaluate(() => [...document.querySelectorAll('.book__num')].map((n) => ({ text: n.textContent, fits: n.scrollWidth <= n.clientWidth + 1 })));
  await go(page, '#/grimoire/moon?from=/grimoire', '.book-moon');
  await shot(page, `${prefix}8-kapitel-mond-${locale}-${w}`, 1200);
  await context.close();
}

await cycle({
  w: 360,
  h: 804,
  locale: 'de',
  timeZone: 'Europe/Berlin',
  newMoon: new Date('2026-12-09T12:00:00+01:00'),
  fullMoon: new Date('2026-12-24T12:00:00+01:00'),
  words: { intention: 'Ich lasse Geduld wachsen, Schritt für Schritt.', reflection: 'Sie ist gewachsen, leise, an den Abenden.' },
  prefix: 'h',
});
await cycle({
  w: 412,
  h: 915,
  locale: 'en',
  timeZone: 'Europe/London',
  newMoon: new Date('2026-12-09T12:00:00Z'),
  fullMoon: new Date('2026-12-24T12:00:00Z'),
  words: { intention: 'I let patience grow, one step at a time.', reflection: 'It grew quietly, mostly in the evenings.' },
  prefix: 'i',
});

await browser.close();
const numeralsFit = Object.values(numerals).every((list) => list.length === 8 && list.every((n) => n.fits));
console.log(JSON.stringify({ shots, numerals, numeralsFit, errors, result: errors.length === 0 && numeralsFit ? 'PASS' : 'FAIL' }, null, 2));
if (errors.length || !numeralsFit) process.exitCode = 1;
