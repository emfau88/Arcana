// A look at the shadow of the daily card (0.9.3, PREMIUM_PLAN §5) and the rating row in the settings.
// Usage: node --experimental-strip-types scripts/shadow-showcase.mjs <baseUrl> <outDir> [--locale de|en] [--width 412]
//
// Needs a build with the test shop (`VITE_SHOP=test vite build --outDir dist-shop`), served by
// `vite preview --outDir dist-shop`. The flow is real: questions, reveal, "Später", then nine
// journey days seeded with the app's own domain code, the reading sample on "Heute" (K10), a
// purchase in the test shop and the panel for people who own Premium. No store is contacted.
import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { CONTENT } from '../src/content/index.ts';
import { localDateKey } from '../src/domain/clock.ts';
import { composeDaily } from '../src/domain/oracle.ts';
import { de } from '../src/i18n/de.ts';
import { en } from '../src/i18n/en.ts';
import { fmt } from '../src/i18n/index.ts';
import { screensDe } from '../src/i18n/screens.de.ts';
import { screensEn } from '../src/i18n/screens.en.ts';

const [, , baseUrl = 'http://127.0.0.1:5191/', outDir = 'docs/evidence/v093-schatten', ...rest] = process.argv;
const opt = (name, def) => {
  const i = rest.indexOf(`--${name}`);
  return i >= 0 ? rest[i + 1] : def;
};
const locale = opt('locale', 'de');
const width = Number(opt('width', '412'));
const L = locale === 'de';
const t = L ? de : en;
const s = L ? screensDe : screensEn;
const tag = `${locale}-${width}`;

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width, height: 915 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  locale: L ? 'de-DE' : 'en-US',
  reducedMotion: 'reduce',
});
const page = await ctx.newPage();
const errors = [];
const notes = {};
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

async function shot(name, selector) {
  await page.locator(selector).first().waitFor();
  await page.evaluate((sel) => {
    const m = document.querySelector('.stage__main');
    const el = document.querySelector(sel);
    if (m && el) m.scrollTop += el.getBoundingClientRect().top - m.getBoundingClientRect().top - 90;
  }, selector);
  await page.waitForTimeout(700);
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (over > 0) errors.push(`${name}: horizontal overflow ${over}px`);
  await page.screenshot({ path: join(outDir, `${name}-${tag}.png`) });
}
const go = async (hash) => {
  await page.goto(`${baseUrl}#${hash}`);
  await page.waitForTimeout(700);
};

// First session: questions, reveal, the one-time Premium page, "Später".
await page.goto(baseUrl);
await page.getByRole('button', { name: t.welcome.start }).click();
for (let i = 0; i < 12 && !(await page.locator('#theme-prompt').isVisible()); i++) {
  await page.getByRole('radio').nth(i === 3 ? 2 : i % 4).click();
  await page.waitForTimeout(400);
}
await page.getByRole('radio').nth(1).click();
await page.getByRole('button', { name: t.onboarding.finish }).click();
await page.waitForSelector('.archetype__name');
await page.getByRole('button', { name: t.archetype.toToday }).click();
await page.waitForSelector('.edition-page--first');
await page.getByRole('button', { name: s.edition.later, exact: true }).click();
await page.waitForSelector('.today__cta');

// Eight earlier days and today: journey day 9, the first day with the reading sample.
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
const records = CONTENT.cards.slice(0, 9).map((c, i) => {
  const dateKey = dayKey(8 - i);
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
await shot('01-leseprobe-heute', '#shadow-sample-title');
notes.sample = await page.locator('#shadow-sample-title').locator('xpath=..').innerText();
notes.ownerPanelWithoutPremium = await page.locator('.today__shadow').count();

// One tap closes the sample.
await page.getByRole('button', { name: t.common.close }).last().click();
notes.sampleAfterClose = await page.locator('#shadow-sample-title').count();

// Purchase in the test shop: the panel after the free reading of the day.
await go('/me/edition');
await page.getByRole('button', { name: fmt(s.edition.buy, { price: '4,99 €' }) }).click();
await page.waitForTimeout(700);
await shot('02-kaufseite-eintrag', '.edition-items li:nth-child(3)');
await go('/today');
await shot('03-premium-heute', '.today__shadow');
notes.owner = await page.locator('.today__shadow').innerText();
notes.sampleWithPremium = await page.locator('#shadow-sample-title').count();

// The rating row in the settings (shown in the test build; in the app only when installed from Google Play).
await go('/me/settings');
await shot('04-einstellungen-bewerten', '#prof-about');
notes.ratingRow = await page.getByRole('button', { name: s.rating.row }).count();

notes.errors = errors;
await writeFile(join(outDir, `notes-${tag}.json`), JSON.stringify(notes, null, 2));
await browser.close();
console.log(JSON.stringify(notes, null, 2));
if (errors.length) process.exit(1);
