// Real-browser evidence run: walks the complete app flow and saves screenshots.
// Usage: node scripts/evidence.mjs <baseUrl> <outDir> [--locale de|en] [--width 412] [--height 915] [--font 100]
//                                  [--desktop] [--motion reduce] [--contrast]
// --contrast audits every reading text of every screen (whole scroll height, p95, see contrast-audit.mjs)
//            and writes contrast-<tag>.json; failing texts make the run fail.
// Only synthetic input is used. Nothing personal is typed or stored.
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { auditContrast } from './contrast-audit.mjs';

const [, , baseUrl = 'http://127.0.0.1:5180/', outDir = 'docs/evidence/scratch', ...rest] = process.argv;
const opt = (name, def) => {
  const i = rest.indexOf(`--${name}`);
  return i >= 0 ? rest[i + 1] : def;
};
const locale = opt('locale', 'de');
const width = Number(opt('width', '412'));
const height = Number(opt('height', '915'));
const font = Number(opt('font', '100'));
const desktop = rest.includes('--desktop');
const reduce = opt('motion', 'no-preference');
const only = opt('only', 'all');
const contrast = rest.includes('--contrast');
const contrastRows = [];

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: desktop ? { width: 1440, height: 900 } : { width, height },
  deviceScaleFactor: desktop ? 1 : 2,
  locale: locale === 'de' ? 'de-DE' : 'en-US',
  reducedMotion: reduce === 'reduce' ? 'reduce' : 'no-preference',
  isMobile: !desktop,
  hasTouch: !desktop,
  // The font-size simulation injects a style tag; the production CSP (correctly) blocks
  // inline styles, so only this test mode bypasses it.
  bypassCSP: font !== 100,
});
const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
const external = [];
page.on('request', (r) => {
  const u = new URL(r.url());
  if (!['127.0.0.1', 'localhost'].includes(u.hostname) && u.protocol !== 'data:') external.push(r.url());
});

let n = 0;
const tag = `${locale}-${desktop ? 'desktop' : `${width}`}${font !== 100 ? `-font${font}` : ''}`;
async function shot(name, { long = false } = {}) {
  n += 1;
  await page.waitForTimeout(250);
  const file = join(outDir, `${String(n).padStart(2, '0')}-${name}-${tag}.png`);
  // Layout gate (MASTER_ROADMAP §6): the page does not scroll sideways, and no visible text sticks
  // out of the viewport (the scroll container clips sideways, so cut text would go unnoticed).
  // Decoration (aria-hidden, e.g. light rays of the card stage) may overflow on purpose, and so may
  // the pills of the oracle's spread and theme rows (`.theme-row`, V05.6), which scroll sideways by design.
  const over = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const cut = [];
    for (const el of document.querySelectorAll('body *')) {
      if (el.closest('[aria-hidden="true"]')) continue;
      if (![...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim())) continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if ((r.right > vw + 1 || r.left < -1) && !el.closest('.theme-row')) cut.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} "${el.textContent.trim().slice(0, 30)}"`);
    }
    return { page: document.documentElement.scrollWidth - vw, cut };
  });
  if (over.page > 0) errors.push(`${name}: page scrolls sideways by ${over.page}px`);
  for (const c of over.cut) errors.push(`${name}: text outside the viewport ${c}`);
  if (long) {
    // Grow the viewport to the scroll height of the app's own scroll container, so the
    // real layout (not a CSS override) is captured in one image.
    const vp = page.viewportSize();
    const extra = await page.evaluate(() => {
      const m = document.querySelector('.stage__main');
      return m ? m.scrollHeight - m.clientHeight : 0;
    });
    await page.setViewportSize({ width: vp.width, height: Math.min(vp.height + Math.max(0, extra), 8000) });
    await page.waitForTimeout(400);
    await page.screenshot({ path: file });
    // The painting keeps the tallest height it has seen while the width stays the same (keyboard
    // rule, D-97, src/platform/worldHeight.ts); a change of width lets it follow the real screen again.
    await page.setViewportSize({ width: vp.width + 1, height: vp.height });
    await page.waitForTimeout(100);
    await page.setViewportSize(vp);
    await page.waitForTimeout(200);
  } else {
    await page.screenshot({ path: file });
    if (contrast) contrastRows.push(...(await auditContrast(page, name)));
  }
  console.log(file);
}
async function settle(ms = 900) {
  await page.waitForTimeout(ms);
}
async function applyFont() {
  if (font !== 100) await page.addStyleTag({ content: `html{font-size:${font}%!important}` });
}

const t0 = Date.now();
await page.goto(baseUrl);
await page.evaluate(async () => {
  // Fresh synthetic state for this evidence run (only this origin's own test DB).
  await new Promise((res) => {
    const r = indexedDB.deleteDatabase('personal-oracle');
    r.onsuccess = r.onerror = r.onblocked = () => res(null);
  });
});
await page.goto(baseUrl);
await applyFont();
await page.waitForSelector('.welcome__title');
await settle();
await shot('welcome');

const L = locale === 'de';
await page.getByRole('button', { name: /^(Begin|Beginnen|Discover my archetype|Meinen Archetyp entdecken)$/ }).click();
await settle(500);
await shot('frage-1');
// Answer until the theme step shows (four questions up to 0.3, seven from V04.1).
for (let i = 0; i < 12 && !(await page.locator('#theme-prompt').isVisible()); i++) {
  await page.getByRole('radio').nth(i === 3 ? 2 : i % 4).click();
  await page.waitForTimeout(450);
}
await settle(400);
await shot('thema');
await page.getByRole('radio').nth(1).click();
await page.getByRole('button', { name: L ? 'Archetyp enthüllen' : 'Reveal my archetype' }).click();
await page.waitForSelector('.archetype__name');
// The staged reveal (V04) takes 4.3 s; reduced motion shows it at once.
await settle(4800);
await shot('archetyp');
if (only === 'all') await shot('archetyp-lang', { long: true });
await page.getByRole('button', { name: L ? 'Zur Tageskarte' : 'Go to today’s card' }).click();
await page.waitForSelector('.today__cta');
await settle();
const firstCardMs = Date.now() - t0;
await shot('heute-verdeckt');
// Empty state before the first card.
await page.getByRole('link', { name: 'Grimoire' }).click();
await settle(600);
await shot('grimoire-leer');
await page.getByRole('link', { name: L ? 'Heute' : 'Today' }).click();
await page.waitForSelector('.today__cta');
await settle(500);
await page.getByRole('button', { name: L ? 'Karte enthüllen' : 'Reveal card' }).click();
await page.waitForTimeout(330);
await shot('heute-enthuellung');
await page.waitForSelector('.today__reading');
await settle(1300);
await shot('heute-enthuellt');
await page.locator('.today__message').scrollIntoViewIfNeeded();
await settle(400);
await shot('heute-botschaft');
if (only === 'all') await shot('heute-lang', { long: true });
const dailyTitle = await page.locator('#today-card-title').textContent();

await page.getByRole('link', { name: L ? 'Orakel' : 'Oracle' }).click();
await settle(500);
await shot('orakel-start');
await page.getByRole('button', { name: /^(Draw three cards|Drei Karten ziehen|Lay out three cards|Drei Karten legen)$/ }).click();
await settle(500);
await shot('orakel-verdeckt');
await page.locator('.spread .ocard').first().click();
await settle(1000);
await shot('orakel-eine-karte');
// 0.7.1 Bulk 1: after a reload the half revealed reading comes back with its notice, which can sit
// on the painted moon (independent review 29.11.2026: 1.35:1 before the fix).
await page.reload();
await applyFont();
await page.waitForSelector('.oracle__resumed');
await settle(1000);
await shot('orakel-wiederhergestellt');
await page.getByRole('button', { name: L ? 'Alle aufdecken' : 'Reveal all' }).click();
await settle(1400);
await shot('orakel-aufgedeckt');
if (only === 'all') await shot('orakel-deutung-lang', { long: true });
await page.getByRole('button', { name: L ? 'Im Grimoire speichern' : 'Save to grimoire' }).click();
await settle(700);
await shot('orakel-gespeichert');

await page.getByRole('link', { name: 'Grimoire' }).click();
await settle(700);
await shot('grimoire-buch');
// V05.3: the Grimoire is a book; the saved reading lives in the journal (with three mini cards). Chapters are found
// by name: since V06.6 the journal is chapter IV.
await page.locator('.book__chapter').filter({ hasText: L ? 'Tagebuch' : 'Journal' }).click();
await settle(500);
await shot('grimoire-tagebuch');
await page.locator('.journal__item').filter({ has: page.locator('.ocard--mini').nth(2) }).locator('.history__row').click();
await settle(700);
await shot('legung-detail');
// V06: the Discover tab (hub, numbers with a synthetic birth date, a master number, angel numbers,
// a curated and a composed reading, the symbol lexicon and one symbol without a card picture).
const hash = async (h, ms = 700) => {
  await page.goto(new URL(h, baseUrl).toString());
  await settle(ms);
};
await page.getByRole('link', { name: L ? 'Entdecken' : 'Discover' }).click();
await settle(700);
await shot('entdecken');
await page.getByRole('searchbox').fill('11');
await settle(300);
await shot('entdecken-suche');
await hash('#/discover/numbers?from=/discover');
await shot('zahlen-einladung');
await page.getByRole('button', { name: L ? 'Geburtsdatum eintragen' : 'Add date of birth' }).click();
await settle(500);
// Since 0.8.1 day, month and year are typed into three fields (D-97).
await page.locator('#birthdate-day').fill('14');
await page.locator('#birthdate-month').fill('07');
await page.locator('#birthdate-year').fill('1990');
await page.getByRole('button', { name: L ? 'Speichern' : 'Save', exact: true }).click();
await settle(600);
await shot('geburtsdatum');
await page.getByRole('button', { name: L ? 'Zu deinen Zahlen' : 'To your numbers' }).click();
await settle(600);
await page.locator('.discover-details summary').click();
await settle(300);
await shot('zahlen');
if (only === 'all') await shot('zahlen-lang', { long: true });
await hash('#/discover/numbers/22?from=/discover/numbers');
await shot('zahl-22');
await hash('#/discover/angel?from=/discover');
await shot('engelszahlen');
await hash('#/discover/angel/11:11?from=/discover/angel');
await shot('engelszahl-1111');
await hash('#/discover/angel/4711?from=/discover/angel');
await page.getByRole('button', { name: L ? 'Begegnung festhalten' : 'Note this encounter' }).click();
await settle(400);
await shot('engelszahl-4711');
await hash('#/discover/symbols?from=/discover');
await shot('symbole');
await hash('#/discover/symbols/owl?from=/discover/symbols');
await shot('symbol-eule');
if (only === 'all') await shot('symbol-eule-lang', { long: true });

// V06.6: the second pillar with the synthetic birth date: the day energy on "Heute", the Ex Libris,
// the chapters symbols and numbers (found by their titles), the life path number to share.
const chapter = (title) => page.locator('.book__chapter').filter({ has: page.locator('.book__chapter-title', { hasText: new RegExp(`^${title}$`) }) });
await hash('#/today', 900);
await page.waitForSelector('.day-energy', { timeout: 8000 });
await page.locator('.day-energy').scrollIntoViewIfNeeded();
await page.locator('.day-energy summary').click();
await settle(400);
await shot('heute-tagesenergie');
await hash('#/grimoire', 900);
await shot('grimoire-exlibris');
await chapter(L ? 'Symbole' : 'Symbols').click();
await settle(700);
await shot('grimoire-symbole');
await hash('#/grimoire', 600);
await chapter(L ? 'Zahlen' : 'Numbers').click();
await settle(800);
await shot('grimoire-zahlen');
if (only === 'all') await shot('grimoire-zahlen-lang', { long: true });
await hash('#/share/number?from=/me', 600);
await page.waitForSelector('.share-page__preview img', { timeout: 8000 });
await settle(300);
await shot('teilen-lebenszahl');

// 0.9.0: the moon page (whole scroll height: gate, astronomy, meaning, calendar, rituals), the step
// of the cycle the day is in (intention or reflection, whichever the date opens), three steps and
// the saved words, all rituals, the Grimoire chapter "Mond" and the share card J6.
await hash('#/discover/moon?from=/discover', 1200);
await page.waitForSelector('.moon-ritual', { timeout: 8000 });
await shot('mond');
await page.getByRole('button', { name: L ? /^(Intention festhalten|Zurückschauen)$/ : /^(Set an intention|Look back)$/ }).click();
await settle(500);
await shot('mond-schritt-1');
await page.getByRole('button', { name: L ? 'Weiter' : 'Next', exact: true }).click();
await page.getByRole('button', { name: L ? 'Weiter' : 'Next', exact: true }).click();
await settle(400);
await page.getByLabel(L ? /^Deine (Intention|Reflexion)$/ : /^Your (intention|reflection)$/).fill(L ? 'Ein ruhiger Satz für die Prüfung.' : 'A quiet sentence for the check.');
await shot('mond-schritt-3');
await page.getByRole('button', { name: L ? 'Festhalten' : 'Save', exact: true }).click();
await settle(600);
await shot('mond-festgehalten');
await page.getByRole('button', { name: L ? /^Alle Rituale ansehen/ : /^See all rituals/ }).click();
await settle(400);
await page.locator('.moon-rituals').scrollIntoViewIfNeeded();
await shot('mond-rituale');
await page.getByRole('button', { name: L ? 'Mondphase teilen' : 'Share moon phase' }).click();
await page.waitForSelector('.share-page__preview img', { timeout: 8000 });
await settle(300);
await shot('teilen-mondphase');
await hash('#/grimoire', 900);
await chapter(L ? 'Mond' : 'Moon').click();
await settle(800);
await shot('grimoire-mond');

// V04: "Profil" became "Ich" / "Me" (#/me); language, motion and privacy moved to #/me/settings.
await page.getByRole('link', { name: L ? 'Ich' : 'Me' }).click();
await page.waitForSelector('.me__pillar, .profile__archetype');
await settle(900);
await shot('profil');
if (only === 'all') await shot('profil-lang', { long: true });
await page.locator('.pillar').scrollIntoViewIfNeeded();
await settle(400);
await shot('profil-zahlen');
await page.getByRole('button', { name: L ? 'Einstellungen' : 'Settings', exact: true }).click();
await page.waitForSelector('h1');
await settle(600);
await shot('einstellungen', { long: only === 'all' });
// V07.3: backup and restore, a sub-page of the settings.
await page.getByRole('button', { name: L ? /^Sicherung/ : /^Backup/ }).click();
await page.waitForSelector('.backup__panel');
await settle(600);
await shot('sicherung', { long: only === 'all' });
await page.getByRole('button', { name: L ? 'Zurück' : 'Back', exact: true }).click();
await settle(600);
await page.getByRole('button', { name: L ? 'Zurück' : 'Back', exact: true }).click();
await settle(600);
// Manual archetype correction (all eight archetypes + open profile).
await page.getByRole('button', { name: L ? 'Selbst wählen' : 'Choose it myself' }).click();
await settle(500);
await page.locator('#prof-choose').scrollIntoViewIfNeeded();
await settle(300);
await shot('profil-archetyp-waehlen');
await page.getByRole('button', { name: L ? 'Enthüllung noch einmal ansehen' : 'See the reveal again' }).click();
await page.waitForSelector('.archetype__name');
// The staged reveal (V04) takes 4.3 s; reduced motion shows it at once.
await settle(4800);
await shot('archetyp-aus-profil');

// Persistence: reload and confirm the same daily card is shown.
await page.goto(new URL('#/today', baseUrl).toString());
await page.reload();
await applyFont();
await page.waitForSelector('#today-card-title');
await settle(600);
const afterReload = await page.locator('#today-card-title').textContent();
await shot('heute-nach-neuladen');

let contrastFails = [];
if (contrast) {
  contrastFails = contrastRows.filter((r) => !r.pass);
  await writeFile(join(outDir, `contrast-${tag}.json`), JSON.stringify(contrastRows, null, 2));
  const worst = [...contrastRows].filter((r) => !r.gradient).sort((a, b) => a.p95 / a.min - b.p95 / b.min).slice(0, 8);
  console.log(`contrast ${tag}: ${contrastRows.length} texts, ${contrastFails.length} below the minimum`);
  for (const r of contrastFails.length ? contrastFails : worst) console.log(`  ${r.pass ? 'ok  ' : 'FAIL'} ${r.p95.toFixed(2)} (min ${r.min}, median ${r.median}) ${r.screen} ${r.key} "${r.text}"`);
}
console.log(JSON.stringify({ tag, firstCardMs, dailyTitle, afterReload, samePersisted: dailyTitle === afterReload, errors, external, contrastFails: contrastFails.length }, null, 2));
await browser.close();
if (errors.length || external.length || dailyTitle !== afterReload || contrastFails.length) process.exitCode = 1;
