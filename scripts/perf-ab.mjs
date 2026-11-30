// Interleaved A/B performance measurement (B-08, V07.0). Same fixed conditions as scripts/perf.mjs
// (Playwright Chromium headless, 412×915 @2x mobile, de-DE, CPU 4×, 40 ms RTT / 10 Mbit down /
// 5 Mbit up, cache disabled), but the builds take turns run by run instead of series by series.
// A load spike on the machine then hits all builds alike, so the comparison stays fair on a busy
// computer (the series of perf.mjs drift apart when the load changes between them).
//
// Usage: node scripts/perf-ab.mjs --runs 10 [--out docs/visual/perf/<name>.json] ref=http://127.0.0.1:5191/ new=http://127.0.0.1:5193/ …
// Serve each production build with `vite preview` on its own port first.
//
// Scenarios per run and build:
//   first-launch  fresh profile → welcome title visible (plus FCP and LCP)
//   today         returning user (onboarding done once per build) → "Heute" visible; the first run
//                 of each build reveals the card afterwards, so later runs show the revealed reading,
//                 as in perf.mjs (plus FCP and LCP)
import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : def;
};
const runs = Number(opt('runs', '10'));
const out = opt('out', '');
const builds = args.filter((a) => /^[\w.-]+=https?:\/\//.test(a)).map((a) => ({ name: a.split('=')[0], url: a.slice(a.indexOf('=') + 1), first: [], today: [] }));
if (builds.length < 2) throw new Error('Give at least two builds as name=url');

const NET = { offline: false, latency: 40, downloadThroughput: 10e6 / 8, uploadThroughput: 5e6 / 8 };
const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  return s.length % 2 ? s[(s.length - 1) / 2] : Math.round((s[s.length / 2 - 1] + s[s.length / 2]) / 2);
};

const browser = await chromium.launch();
const newContext = () => browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'de-DE' });

async function instrument(page) {
  await page.addInitScript(() => {
    window.__lcp = 0;
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) window.__lcp = e.startTime;
    }).observe({ type: 'largest-contentful-paint', buffered: true });
  });
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
  await cdp.send('Network.emulateNetworkConditions', NET);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
}

const paintMetrics = (page) =>
  page.evaluate(() => ({
    fcp: Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? NaN),
    lcp: Math.round(window.__lcp),
  }));

async function onboard(ctx, url) {
  const page = await ctx.newPage();
  await page.goto(url);
  await page.getByRole('button', { name: /^(Begin|Beginnen|Discover my archetype|Meinen Archetyp entdecken)$/ }).click();
  for (let i = 0; i < 12 && !(await page.locator('#theme-prompt').isVisible()); i++) {
    await page.getByRole('radio').nth(i % 4).click();
    await page.waitForTimeout(450);
  }
  await page.getByRole('radio').nth(1).click();
  await page.getByRole('button', { name: 'Archetyp enthüllen' }).click();
  await page.waitForSelector('.archetype__name');
  await page.getByRole('button', { name: 'Zur Tageskarte' }).click();
  await page.waitForSelector('.today__cta');
  await page.close();
}

async function firstLaunch(url) {
  const ctx = await newContext();
  const page = await ctx.newPage();
  await instrument(page);
  const t0 = Date.now();
  await page.goto(url);
  await page.waitForSelector('.welcome__title');
  const ready = Date.now() - t0;
  await page.waitForLoadState('networkidle');
  const row = { ready, ...(await paintMetrics(page)) };
  await ctx.close();
  return row;
}

async function today(b, reveal) {
  const page = await b.ctx.newPage();
  await instrument(page);
  const t0 = Date.now();
  await page.goto(b.url);
  await page.waitForSelector('.today__cta, .today__reading');
  const ready = Date.now() - t0;
  await page.waitForLoadState('networkidle');
  const row = { ready, ...(await paintMetrics(page)) };
  const cta = page.getByRole('button', { name: 'Karte enthüllen' });
  if (reveal && (await cta.count())) {
    await cta.click();
    await page.waitForSelector('.today__reading');
  }
  await page.close();
  return row;
}

for (const b of builds) {
  b.ctx = await newContext();
  await onboard(b.ctx, b.url);
}
for (let i = 0; i < runs; i++) {
  // Alternate the order so no build always runs first or last.
  const order = i % 2 ? [...builds].reverse() : builds;
  for (const b of order) {
    b.first.push(await firstLaunch(b.url));
    b.today.push(await today(b, i === 0));
  }
  process.stderr.write(`run ${i + 1}/${runs}: ${builds.map((b) => `${b.name} ${b.first.at(-1).ready}/${b.today.at(-1).ready}`).join('  ')}\n`);
}
await browser.close();

function summarize(rows) {
  return Object.fromEntries(Object.keys(rows[0]).map((k) => [k, { median: median(rows.map((r) => r[k])), runs: rows.map((r) => r[k]) }]));
}

const results = {
  measuredAt: new Date().toISOString(),
  conditions: { viewport: '412x915@2', cpu: '4x', net: '40ms/10Mbit', cache: 'disabled', runs, order: 'interleaved, alternating' },
  builds: Object.fromEntries(
    builds.map((b) => [b.name, { url: b.url, firstLaunch: summarize(b.first), today: summarize(b.today) }]),
  ),
};
console.log(JSON.stringify(results, null, 2));
if (out) {
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, JSON.stringify(results, null, 2));
}
