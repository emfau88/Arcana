// Store screenshots for Google Play (step "Veröffentlichung"): seven phone screens of the real app,
// each set into a 1080 × 1920 panel with a short caption, plus a preview page of the listing.
// Usage: node --experimental-strip-types scripts/store-shots.mjs <baseUrl> <outDir> [--locale en|de]
//          [--icon <png>] [--feature <png>]
//
// The app screens are real (production build, questions answered through the UI, card drawn,
// reading laid). Only the panels and the preview page are layout around them. The preview page is a
// neutral sketch of a store listing for the owner's review; it is not a copy of Google Play.
import { chromium } from '@playwright/test';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { de } from '../src/i18n/de.ts';
import { en } from '../src/i18n/en.ts';

const [, , baseUrl = 'http://127.0.0.1:5181/', outDir = 'docs/store/preview', ...rest] = process.argv;
const opt = (name, def) => {
  const i = rest.indexOf(`--${name}`);
  return i >= 0 ? rest[i + 1] : def;
};
const locale = opt('locale', 'en');
const L = locale === 'de';
const t = L ? de : en;
const iconFile = opt('icon', 'public/icons/icon-192.png');
const featureFile = opt('feature', '');
const listing = JSON.parse(await readFile(opt('texts', 'docs/store/listing.json'), 'utf8'))[locale];

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 360, height: 640 },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
  locale: L ? 'de-DE' : 'en-US',
  reducedMotion: 'reduce',
});
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));

const raw = {};
async function grab(name, selector) {
  await page.waitForTimeout(1200);
  if (selector) {
    await page.locator(selector).first().waitFor();
    await page.evaluate((sel) => {
      const m = document.querySelector('.stage__main');
      const el = document.querySelector(sel);
      if (m && el) m.scrollTop += el.getBoundingClientRect().top - m.getBoundingClientRect().top - 10;
    }, selector);
    await page.waitForTimeout(500);
  }
  raw[name] = (await page.screenshot()).toString('base64');
}
const go = async (hash) => {
  await page.goto(`${baseUrl}#${hash}`);
  await page.waitForTimeout(900);
};

await page.goto(baseUrl);
await page.getByRole('button', { name: t.welcome.start }).click();
for (let i = 0; i < 12 && !(await page.locator('#theme-prompt').isVisible()); i++) {
  await page.getByRole('radio').nth(i === 3 ? 2 : i % 4).click();
  await page.waitForTimeout(400);
}
await page.getByRole('radio').nth(1).click();
await page.getByRole('button', { name: t.onboarding.finish }).click();
await page.waitForSelector('.archetype__name');
await grab('archetype');
await page.getByRole('button', { name: t.archetype.toToday }).click();
await page.waitForSelector('.today__cta');
await page.locator('.today__cta').click();
await page.waitForSelector('#today-card-title');
await grab('today');
await grab('message', '.today__deep');
await go('/oracle');
await page.locator('.oracle__draw').click();
await page.waitForTimeout(800);
const all = page.getByRole('button', { name: t.oracle.revealAll });
if (await all.count()) await all.click();
await page.waitForTimeout(1600);
await grab('oracle');
await go('/discover/moon');
await grab('moon');
await go('/me/birthdate');
await page.locator('#birthdate-day').fill('12');
await page.locator('#birthdate-month').fill('04');
await page.locator('#birthdate-year').fill('1990');
await page.getByRole('button', { name: L ? 'Speichern' : 'Save' }).click();
await page.waitForTimeout(600);
await go('/discover/numbers');
await grab('numbers');
await go('/grimoire');
await grab('grimoire');

/* --------------------------------------------------------------- Panels */

const fontDisplay = (await readFile('node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2')).toString('base64');
const fontBody = (await readFile('node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2')).toString('base64');
const fonts = `@font-face{font-family:D;src:url(data:font/woff2;base64,${fontDisplay});font-weight:300 700}@font-face{font-family:B;src:url(data:font/woff2;base64,${fontBody});font-weight:200 800}`;
const ORDER = ['today', 'archetype', 'message', 'oracle', 'moon', 'numbers', 'grimoire'];

const panelCtx = await browser.newContext({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
const panel = await panelCtx.newPage();
const panels = {};
for (const [i, name] of ORDER.entries()) {
  const [head, sub] = listing.captions[name];
  await panel.setContent(`<!doctype html><style>${fonts}
    html,body{margin:0;width:1080px;height:1920px;background:radial-gradient(120% 70% at 50% 0%,#3a2a5c 0%,#17122b 46%,#0b0914 100%);overflow:hidden}
    .c{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center}
    h1{font:600 92px/1.02 D,serif;color:#f6ecd4;margin:104px 70px 18px;text-align:center;letter-spacing:.005em}
    p{font:500 38px/1.3 B,sans-serif;color:#d9cdef;margin:0 90px;text-align:center}
    .s{margin-top:64px;width:810px;height:1440px;border-radius:54px;overflow:hidden;border:3px solid rgba(217,181,110,.55);box-shadow:0 40px 90px rgba(0,0,0,.6),0 0 0 12px rgba(10,8,20,.7)}
    .s img{width:100%;height:100%;display:block}
  </style><div class="c"><h1>${head}</h1><p>${sub}</p><div class="s"><img src="data:image/png;base64,${raw[name]}"></div></div>`);
  await panel.waitForTimeout(400);
  const file = join(outDir, `${String(i + 1).padStart(2, '0')}-${name}-${locale}.png`);
  const buf = await panel.screenshot();
  await writeFile(file, buf);
  panels[name] = buf.toString('base64');
}

/* ------------------------------------------------- Preview of the listing */

const icon = (await readFile(iconFile)).toString('base64');
const feature = featureFile ? (await readFile(featureFile)).toString('base64') : '';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const prevCtx = await browser.newContext({ viewport: { width: 412, height: 900 }, deviceScaleFactor: 2 });
const prev = await prevCtx.newPage();
await prev.setContent(`<!doctype html><style>${fonts}
  body{margin:0;background:#fff;color:#1f1f1f;font:400 14px/1.45 B,sans-serif}
  .note{background:#fff4d6;color:#5b4300;padding:8px 16px;font-size:12px}
  .top{display:flex;gap:16px;padding:20px 16px 8px;align-items:center}
  .top img{width:72px;height:72px;border-radius:16px}
  h1{font:600 22px/1.2 B,sans-serif;margin:0 0 4px}
  .dev{color:#0b6b57;font-weight:600;font-size:13px}.iap{color:#5f6368;font-size:12px}
  .btn{margin:12px 16px;background:#0b6b57;color:#fff;border-radius:8px;text-align:center;padding:10px;font-weight:600}
  .feat{margin:8px 16px;border-radius:12px;overflow:hidden}.feat img{width:100%;display:block}
  .row{display:flex;gap:8px;overflow:hidden;padding:8px 16px}.row img{height:330px;border-radius:10px}
  h2{font:600 16px B,sans-serif;margin:18px 16px 6px}.short{margin:0 16px;color:#3c4043}
  pre{white-space:pre-wrap;font:400 13px/1.5 B,sans-serif;margin:8px 16px 24px;color:#3c4043}
</style>
<div class="note">${L ? 'Vorschau zur Durchsicht, kein echter Store. Icon ist ein Platzhalter.' : 'Preview for review, not a real store. The icon is a placeholder.'}</div>
<div class="top"><img src="data:image/png;base64,${icon}"><div><h1>${esc(listing.name)}</h1><div class="dev">Energycrafted</div><div class="iap">${L ? 'In-App-Käufe' : 'In-app purchases'}</div></div></div>
<div class="btn">${L ? 'Installieren' : 'Install'}</div>
${feature ? `<div class="feat"><img src="data:image/png;base64,${feature}"></div>` : ''}
<div class="row">${ORDER.map((n) => `<img src="data:image/png;base64,${panels[n]}">`).join('')}</div>
<h2>${L ? 'Über diese App' : 'About this app'}</h2><p class="short">${esc(listing.short)}</p>
<pre>${esc(listing.full)}</pre>`);
await prev.waitForTimeout(600);
await prev.screenshot({ path: join(outDir, `listing-preview-${locale}.png`), fullPage: true });
// The first screen as a visitor sees it, and the row of screenshots side by side.
await prev.screenshot({ path: join(outDir, `listing-first-screen-${locale}.png`) });
const wide = await browser.newContext({ viewport: { width: 1320, height: 400 }, deviceScaleFactor: 1 });
const w = await wide.newPage();
await w.setContent(`<style>body{margin:0;background:#fff;display:flex;gap:12px;padding:12px}img{height:376px;border-radius:10px}</style>${ORDER.map((n) => `<img src="data:image/png;base64,${panels[n]}">`).join('')}`);
await w.screenshot({ path: join(outDir, `screenshots-row-${locale}.png`) });

await browser.close();
console.log(JSON.stringify({ locale, panels: ORDER.length, errors }, null, 2));
