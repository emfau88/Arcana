// Evidence for the minor arcana (KA1, KA5, KA7): a spread with minors, the cards chapter with its five
// sections, the page of a minor, the card search, the daily-card setting, a day with a minor and its
// share image, in DE and EN at 360 and 412 px (or the widths given).
// The draw is made predictable by a random source near 1 (as in tests/e2e/minor.spec.ts).
// Only synthetic input is used. Nothing personal is typed or stored.
// Usage (built app served by `vite preview --port 5191`):
//   node scripts/ka-evidence.mjs [baseUrl] [outDir] [--widths 320,360,412] [--contrast]
// --contrast audits every reading text of each new screen (scripts/contrast-audit.mjs, minimum per text)
//            and writes contrast-ka-<locale>-<width>.json; a text below the minimum fails the run.
import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { auditContrast } from './contrast-audit.mjs';

const args = process.argv.slice(2);
const flag = (name) => args.indexOf(name);
const widthsAt = flag('--widths');
const widths = widthsAt >= 0 ? args[widthsAt + 1].split(',').map(Number) : [360, 412];
const contrast = flag('--contrast') >= 0;
const positional = args.filter((a, i) => !a.startsWith('--') && (widthsAt < 0 || i !== widthsAt + 1));
const [baseUrl = 'http://127.0.0.1:5191/', outDir = 'docs/evidence/ka'] = positional;
await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const problems = [];

for (const locale of ['de', 'en']) {
  for (const width of widths) {
    const context = await browser.newContext({
      viewport: { width, height: 800 },
      deviceScaleFactor: 2,
      locale: locale === 'de' ? 'de-DE' : 'en-US',
      reducedMotion: 'reduce',
      isMobile: true,
      hasTouch: true,
    });
    await context.addInitScript(() => {
      let k = 0;
      const own = crypto.getRandomValues.bind(crypto);
      crypto.getRandomValues = (a) => {
        if (a instanceof Uint32Array && a.length === 1) {
          a[0] = 0xffffff00 - (k++ % 4096) * 97;
          return a;
        }
        return own(a);
      };
    });
    const page = await context.newPage();
    page.on('pageerror', (e) => problems.push(`${locale}-${width}: ${e}`));
    page.on('console', (m) => m.type() === 'error' && problems.push(`${locale}-${width}: ${m.text()}`));
    const tag = `${locale}-${width}`;
    const shot = async (name, opts = {}) => {
      await page.waitForTimeout(300);
      const sideways = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (sideways > 0) problems.push(`${tag} ${name}: page scrolls sideways by ${sideways}px`);
      await page.screenshot({ path: join(outDir, `${name}-${tag}.png`), ...opts });
    };
    const de = locale === 'de';
    const rows = [];
    const audit = async (screen) => {
      if (contrast) rows.push(...(await auditContrast(page, screen)));
    };

    await page.goto(baseUrl);
    await page.getByRole('button', { name: de ? 'Fragen überspringen' : 'Skip the questions' }).click();
    await page.waitForURL(/#\/today/);
    await page.getByRole('link', { name: de ? 'Orakel' : 'Oracle' }).click();
    await page.getByRole('button', { name: de ? 'Drei Karten legen' : 'Lay out three cards' }).click();
    await page.getByRole('button', { name: de ? 'Alle aufdecken' : 'Reveal all' }).click();
    await page.locator('.spread .ocard__num--minor').first().waitFor();
    await page.locator('.spread').scrollIntoViewIfNeeded();
    await page.evaluate(() => document.querySelector('.spread')?.scrollIntoView({ block: 'start' }));
    await shot('ka1-spread');
    await audit('oracle-spread');
    // The small card in the interpretation shows the suit sign in place of the star seal.
    await page.locator('.interpretation__pos').first().evaluate((e) => e.scrollIntoView({ block: 'center' }));
    await shot('ka1-interpretation');
    await page.getByRole('button', { name: de ? 'Im Grimoire speichern' : 'Save to grimoire' }).click();
    await page.waitForTimeout(500);

    await page.goto(`${baseUrl}#/grimoire/cards`);
    await page.locator('.collection-section').first().waitFor();
    await shot('ka5-cards-chapter');
    await audit('cards-chapter');
    // The app scrolls inside its own frame, so the lower part gets its own picture.
    await page.locator('#cards-coins').evaluate((e) => e.scrollIntoView({ block: 'start' }));
    await shot('ka5-cards-chapter-coins');
    await page.goto(`${baseUrl}#/grimoire/card/coins-king?from=/grimoire/cards`);
    await page.locator('.card-layer').first().waitFor();
    await shot('ka5-card-page');
    await audit('card-page');
    await page.locator('.card-layer').first().evaluate((e) => e.scrollIntoView({ block: 'end' }));
    await shot('ka5-card-page-picture');

    await page.goto(`${baseUrl}#/discover`);
    await page.locator('#discover-search').fill(de ? 'König' : 'King');
    await page.locator('.discover-search__hits').scrollIntoViewIfNeeded();
    await page.locator('.discover-search').evaluate((e) => e.scrollIntoView({ block: 'start' }));
    await shot('ka5-search');
    await audit('search');

    // KA7: the setting, a day with a minor (from all 78) and its share image.
    await page.goto(`${baseUrl}#/me/settings`);
    await page.getByRole('radio', { name: de ? 'Alle 78 Karten' : 'All 78 cards' }).click();
    await page.locator('#set-daily-deck').evaluate((e) => e.scrollIntoView({ block: 'center' }));
    await shot('ka7-setting');
    await audit('settings');
    await page.getByRole('link', { name: de ? 'Heute' : 'Today' }).click();
    await page.getByRole('button', { name: de ? 'Karte enthüllen' : 'Reveal card' }).click();
    await page.locator('.today__reading .today__keywords').waitFor();
    await shot('ka7-today');
    await audit('today');
    await page.locator('.today__pair').evaluate((e) => e.scrollIntoView({ block: 'start' }));
    await shot('ka7-today-ritual');
    await page.locator('.today__collected').evaluate((e) => e.scrollIntoView({ block: 'center' }));
    await shot('ka7-today-collected');
    await page.goto(`${baseUrl}#/share/day`);
    await page.locator('.share-page__preview img').waitFor({ timeout: 15000 });
    await page.locator('.share-page__preview').evaluate((e) => e.scrollIntoView({ block: 'center' }));
    await shot('ka7-share-day');
    await audit('share-day');
    await page.goto(`${baseUrl}#/grimoire/cards`);
    await page.locator('#cards-coins').evaluate((e) => e.scrollIntoView({ block: 'start' }));
    await shot('ka7-cards-chapter-all');
    await audit('cards-chapter-all');
    if (contrast) {
      await writeFile(join(outDir, `contrast-ka-${tag}.json`), JSON.stringify(rows, null, 2));
      const fails = rows.filter((r) => !r.pass);
      const worst = [...rows].filter((r) => !r.gradient).sort((a, b) => a.p95 / a.min - b.p95 / b.min).slice(0, 5);
      console.log(`contrast ${tag}: ${rows.length} texts, ${fails.length} below the minimum`);
      for (const r of fails.length ? fails : worst) console.log(`  ${r.pass ? 'ok  ' : 'FAIL'} ${r.p95.toFixed(2)} (min ${r.min}) ${r.screen} ${r.key} "${r.text}"`);
      for (const r of fails) problems.push(`${tag}: contrast ${r.p95} < ${r.min} on ${r.screen} "${r.text}"`);
    }
    await context.close();
  }
}
await browser.close();
console.log(problems.length ? `problems:\n${problems.join('\n')}` : 'no problems');
process.exitCode = problems.length ? 1 : 0;
