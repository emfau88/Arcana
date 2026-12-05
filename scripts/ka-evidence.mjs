// Evidence for the minor arcana (KA1, KA5): a spread with minors, the cards chapter with its five
// sections, the page of a minor and the card search, in DE and EN at 360 and 412 px.
// The draw is made predictable by a random source near 1 (as in tests/e2e/minor.spec.ts).
// Only synthetic input is used. Nothing personal is typed or stored.
// Usage (built app served by `vite preview --port 5191`): node scripts/ka-evidence.mjs [baseUrl] [outDir]
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const [, , baseUrl = 'http://127.0.0.1:5191/', outDir = 'docs/evidence/ka'] = process.argv;
await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const problems = [];

for (const locale of ['de', 'en']) {
  for (const width of [360, 412]) {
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
    // The small card in the interpretation shows the suit sign in place of the star seal.
    await page.locator('.interpretation__pos').first().evaluate((e) => e.scrollIntoView({ block: 'center' }));
    await shot('ka1-interpretation');
    await page.getByRole('button', { name: de ? 'Im Grimoire speichern' : 'Save to grimoire' }).click();
    await page.waitForTimeout(500);

    await page.goto(`${baseUrl}#/grimoire/cards`);
    await page.locator('.collection-section').first().waitFor();
    await shot('ka5-cards-chapter');
    // The app scrolls inside its own frame, so the lower part gets its own picture.
    await page.locator('#cards-coins').evaluate((e) => e.scrollIntoView({ block: 'start' }));
    await shot('ka5-cards-chapter-coins');
    await page.goto(`${baseUrl}#/grimoire/card/coins-king?from=/grimoire/cards`);
    await page.locator('.card-layer').first().waitFor();
    await shot('ka5-card-page');
    await page.locator('.card-layer').first().evaluate((e) => e.scrollIntoView({ block: 'end' }));
    await shot('ka5-card-page-picture');

    await page.goto(`${baseUrl}#/discover`);
    await page.locator('#discover-search').fill(de ? 'König' : 'King');
    await page.locator('.discover-search__hits').scrollIntoViewIfNeeded();
    await page.locator('.discover-search').evaluate((e) => e.scrollIntoView({ block: 'start' }));
    await shot('ka5-search');
    await context.close();
  }
}
await browser.close();
console.log(problems.length ? `problems:\n${problems.join('\n')}` : 'no problems');
process.exitCode = problems.length ? 1 : 0;
