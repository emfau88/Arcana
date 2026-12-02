// Visual evidence for the ARCANA Edition surfaces (V08.2, V08.4; E23).
// Usage: node --experimental-strip-types scripts/edition-showcase.mjs <baseUrl> <outDir>
//          [--locale de|en] [--width 412] [--height 915] [--contrast] [--no-reading]
//
// Needs a build with the test shop (`VITE_SHOP=test vite build --outDir dist-shop`), served by
// `vite preview --outDir dist-shop`. The flow is real: questions, reveal, the one-time Edition
// page, "Später", the reading samples, then a purchase in the test shop and the full contents.
// No store is contacted and nothing personal is stored; the birth date is an example.
import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { auditContrast } from './contrast-audit.mjs';
import { CONTENT } from '../src/content/index.ts';
import { localDateKey } from '../src/domain/clock.ts';
import { composeDaily } from '../src/domain/oracle.ts';
import { de } from '../src/i18n/de.ts';
import { en } from '../src/i18n/en.ts';
import { fmt } from '../src/i18n/index.ts';
import { screensDe } from '../src/i18n/screens.de.ts';
import { screensEn } from '../src/i18n/screens.en.ts';

const [, , baseUrl = 'http://127.0.0.1:5191/', outDir = 'docs/evidence/v08-edition', ...rest] = process.argv;
const opt = (name, def) => {
  const i = rest.indexOf(`--${name}`);
  return i >= 0 ? rest[i + 1] : def;
};
const locale = opt('locale', 'de');
const width = Number(opt('width', '412'));
const height = Number(opt('height', '915'));
const measureContrast = rest.includes('--contrast');
const L = locale === 'de';
const t = L ? de : en;
const s = L ? screensDe : screensEn;
const tag = `${locale}-${width}`;

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width, height },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  locale: L ? 'de-DE' : 'en-US',
  reducedMotion: 'reduce',
});
const page = await ctx.newPage();
const errors = [];
const shots = [];
const contrasts = [];
const notes = {};
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('request', (r) => {
  const u = new URL(r.url());
  if (u.protocol !== 'data:' && u.hostname !== '127.0.0.1') errors.push(`external request: ${r.url()}`);
});

/** Scrolls `selector` to the top of the scrolling area (below the sticky header), then shoots. */
async function shot(name, selector) {
  await page.waitForTimeout(900);
  if (selector) {
    await page.locator(selector).first().waitFor();
    await page.evaluate((sel) => {
      const m = document.querySelector('.stage__main');
      const el = document.querySelector(sel);
      if (m && el) m.scrollTop += el.getBoundingClientRect().top - m.getBoundingClientRect().top - 12;
    }, selector);
    await page.waitForTimeout(500);
  }
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (over > 0) errors.push(`${name}: horizontal overflow ${over}px`);
  if (measureContrast) contrasts.push(...(await auditContrast(page, name)));
  const file = join(outDir, `${name}-${tag}.png`);
  await page.screenshot({ path: file });
  shots.push(file);
}
const go = async (hash) => {
  await page.goto(`${baseUrl}#${hash}`);
  await page.waitForTimeout(700);
};

// --- First session: questions, reveal (K1), the one-time Edition page (K2), "Später"
const started = Date.now();
await page.goto(baseUrl);
await page.getByRole('button', { name: t.welcome.start }).click();
for (let i = 0; i < 12 && !(await page.locator('#theme-prompt').isVisible()); i++) {
  await page.getByRole('radio').nth(i === 3 ? 2 : i % 4).click();
  await page.waitForTimeout(400);
}
await page.getByRole('radio').nth(1).click();
await page.getByRole('button', { name: t.onboarding.finish }).click();
await page.waitForSelector('.archetype__name');
await shot('01-k1-enthuellung', '.edition-sample');
await page.getByRole('button', { name: t.archetype.toToday }).click();
await page.waitForSelector('.edition-page--first');
notes.buttons = await page.evaluate(() => [...document.querySelectorAll('.edition-page__choice .btn')].map((b) => ({ w: Math.round(b.getBoundingClientRect().width), h: Math.round(b.getBoundingClientRect().height) })));
await shot('02-k2-edition-einmalig');
await shot('02-k2-edition-einmalig-unten', '.edition-page__terms');
await page.getByRole('button', { name: s.edition.later, exact: true }).click();
await page.waitForSelector('.today__cta');
notes.firstSessionMs = Date.now() - started;

// K2 never comes back by itself: the reveal now leads straight to today.
await go('/archetype');
await page.getByRole('button', { name: t.archetype.toToday }).click();
await page.waitForSelector('.today__cta');
notes.k2OnlyOnce = !(await page.locator('.edition-page--first').count());

// --- Reading samples without the Edition
await go('/me');
await shot('03-ich-eintrag', '.edition-entry');
await shot('04-k3-profil-leseprobe', '.edition-depth');
await go('/me/edition');
await shot('05-k9-edition-seite');
await shot('05-k9-edition-seite-unten', '.edition-page__terms');
await go('/me/pairing');
await shot('06-k4-zusammenspiel-wahl');
await page.locator('.pairing__list .choice').nth(6).click();
await page.waitForSelector('.pairing__two');
await shot('07-k4-zusammenspiel-leseprobe');
await go('/oracle');
await shot('08-k5-legungswahl', '.edition-spreads');
await go('/me/birthdate');
await page.locator('#birthdate-day').fill('12');
await page.locator('#birthdate-month').fill('04');
await page.locator('#birthdate-year').fill('1990');
await page.getByRole('button', { name: L ? 'Speichern' : 'Save' }).click();
await page.waitForTimeout(600);
await go('/discover/numbers');
await shot('09-k6-jahr-leseprobe', '.edition-year');

// K7: one line after a finished and saved free reading
await go('/oracle');
await page.locator('.oracle__draw').click();
await page.waitForTimeout(800);
const all = page.getByRole('button', { name: t.oracle.revealAll });
if (await all.count()) await all.click();
await page.waitForTimeout(1500);
const save = page.getByRole('button', { name: t.oracle.save });
await save.click();
await page.waitForSelector('.oracle__saved');
await shot('10-k7-nach-legung', '.edition-line');

// K8: the quiet hint on "Heute" on journey day 8 (seven earlier days and today seeded with the
// app's own domain code; distinct cards, so no card level speaks instead).
const profile = await page.evaluate(
  () =>
    new Promise((resolve, reject) => {
      const r = indexedDB.open('personal-oracle');
      r.onsuccess = () => {
        const g = r.result.transaction('kv').objectStore('kv').get('profile');
        g.onsuccess = () => (r.result.close(), resolve(g.result));
        g.onerror = () => reject(g.error);
      };
      r.onerror = () => reject(r.error);
    }),
);
const dayKey = (back) => {
  const d = new Date();
  d.setDate(d.getDate() - back);
  return localDateKey(d);
};
const records = CONTENT.cards.slice(0, 8).map((c, i) => {
  const dateKey = dayKey(7 - i);
  return {
    dateKey,
    deckId: CONTENT.deckId,
    cardId: c.id,
    themeId: profile.themeId,
    archetypeId: profile.archetypeId,
    locale,
    contentVersion: CONTENT.version,
    content: composeDaily(CONTENT, c.id, profile.themeId, profile.archetypeId, locale),
    revealedAt: new Date(`${dateKey}T08:00:00`).toISOString(),
    note: '',
  };
});
await page.evaluate(
  ({ records, first }) =>
    new Promise((resolve, reject) => {
      const r = indexedDB.open('personal-oracle');
      r.onsuccess = () => {
        const tx = r.result.transaction(['daily', 'seen'], 'readwrite');
        for (const rec of records) tx.objectStore('daily').put(rec);
        // The one-time page was shown on the first day, not today (one automatic offer per day).
        tx.objectStore('seen').put({ key: 'offer:edition-first', seenAt: first });
        tx.oncomplete = () => (r.result.close(), resolve(null));
        tx.onerror = () => reject(tx.error);
      };
      r.onerror = () => reject(r.error);
    }),
  { records, first: records[0].revealedAt },
);
await page.goto(baseUrl);
await page.reload();
await shot('10b-k8-hinweis-heute', '.edition-hint');

// --- Purchase in the test shop, then the full contents
await go('/me/edition');
await page.getByRole('button', { name: fmt(s.edition.buy, { price: '4,99 €' }) }).click();
await page.waitForTimeout(700);
await shot('11-edition-gekauft');
await go('/me');
await shot('12-profil-voll', '.edition-depth');
await shot('12-profil-voll-rituale', '.edition-steps');
await go('/me/pairing/sage');
await page.waitForSelector('.pairing__two');
await shot('13-zusammenspiel-voll');
await go('/discover/numbers');
await shot('14-jahr-voll', '.edition-year');
await go('/discover/numbers/7');
await shot('15-herausforderung-voll', '.edition-challenge');
await go('/grimoire');
await shot('15b-siegel-ex-libris', '.book__seal');
await go('/me/settings');
await shot('15c-kartenruecken-wahl', '.backs');
await page.locator('.backs__item').last().click();
await page.waitForTimeout(400);
// --no-reading (0.9.1): stop before the Life arc reading. Its steps predate the oracle in steps
// (0.8.1) and need their own update; the purchase page and the contents above do not depend on it.
if (!rest.includes('--no-reading')) {
  await go('/oracle');
  await page.getByRole('radio', { name: L ? 'Lebensbogen' : 'Life arc', exact: true }).click();
  await shot('16-legung-lebensbogen');
  await page.locator('.oracle__draw').click();
  await page.waitForTimeout(800);
  if (await all.count()) await all.click();
  await page.waitForTimeout(1800);
  await shot('17-lebensbogen-gelegt');
}
notes.noOffersAfterPurchase = !(await page.locator('.edition-spreads, .edition-line, .edition-sample').count());

await browser.close();
const fails = contrasts.filter((r) => !r.pass);
const worst = [...contrasts].filter((r) => !r.gradient).sort((a, b) => a.p95 / a.min - b.p95 / b.min).slice(0, 6);
const report = { tag, shots: shots.length, notes, errors, contrast: measureContrast ? { texts: contrasts.length, fails, worst } : undefined };
await writeFile(join(outDir, `report-${tag}.json`), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
