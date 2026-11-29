// Audit F-17 on the Android emulator: how long screen changes take and which long tasks (> 50 ms)
// they cause, once with the data the app holds now (e.g. after restoring the 1,000-entry sample from
// scripts/make-backup-sample.ts) and once with a fresh app (--fresh: clears the app's data first).
// Usage: node scripts/android-large-data.mjs <label> [--fresh]
// Safety (AGENTS.md): only emulator-5554, only this app's own development package.
import { chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

const ADB = join(process.env.LOCALAPPDATA ?? '', 'Android', 'Sdk', 'platform-tools', 'adb.exe');
const SERIAL = 'emulator-5554';
const PKG = 'com.energycrafted.personaloracle.dev';
const adb = (...a) => execFileSync(ADB, ['-s', SERIAL, ...a], { encoding: 'utf8' }).trim();
const sh = (cmd) => adb('shell', cmd);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const label = process.argv[2] ?? 'run';
const fresh = process.argv.includes('--fresh');
if (!(sh('getprop ro.kernel.qemu') === '1' || sh('getprop ro.hardware').includes('ranchu'))) throw new Error('emulator only');

sh(`am force-stop ${PKG}`);
if (fresh) sh(`pm clear ${PKG}`);
await sleep(500);
sh(`am start -W -n ${PKG}/.MainActivity`);
let pid = '';
for (let k = 0; k < 60 && !pid; k++) {
  pid = sh(`pidof ${PKG}`);
  if (!pid) await sleep(250);
}
let sock = '';
for (let k = 0; k < 60 && !sock; k++) {
  sock = (sh('cat /proc/net/unix').match(new RegExp(`@(webview_devtools_remote_${pid})`)) ?? [])[1] ?? '';
  if (!sock) await sleep(250);
}
adb('forward', 'tcp:9333', `localabstract:${sock}`);
const browser = await chromium.connectOverCDP('http://127.0.0.1:9333');
const page = browser.contexts()[0].pages()[0];
try {
  if (fresh) {
    await page.getByRole('button', { name: /^(Skip the questions|Fragen überspringen)$/ }).click();
  }
  await page.waitForSelector('.today', { timeout: 30000 });
  await sleep(2500);
  const counts = await page.evaluate(async () => {
    const db = await new Promise((res) => {
      const r = indexedDB.open('personal-oracle');
      r.onsuccess = () => res(r.result);
    });
    const out = {};
    for (const n of ['daily', 'readings', 'journal', 'events']) {
      out[n] = await new Promise((res) => {
        const q = db.transaction(n).objectStore(n).count();
        q.onsuccess = () => res(q.result);
      });
    }
    db.close();
    return out;
  });

  /** Sets the hash and waits until the page has not changed for 300 ms; returns the time to the last change and the long tasks. */
  const visit = (hash) =>
    page.evaluate(async (hash) => {
      const tasks = [];
      const po = new PerformanceObserver((l) => l.getEntries().forEach((e) => tasks.push(Math.round(e.duration))));
      po.observe({ type: 'longtask' });
      let last = performance.now();
      const mo = new MutationObserver(() => (last = performance.now()));
      mo.observe(document.body, { childList: true, subtree: true, characterData: true });
      const t0 = performance.now();
      location.hash = hash;
      await new Promise((res) => {
        const tick = () => (performance.now() - last > 300 ? res() : setTimeout(tick, 50));
        setTimeout(tick, 50);
      });
      await new Promise((r) => setTimeout(r, 50));
      po.disconnect();
      mo.disconnect();
      return { hash, settledMs: Math.round(last - t0), longTasks: tasks };
    }, hash);

  const routes = ['#/grimoire', '#/grimoire/journal', '#/grimoire/journey', '#/grimoire/cards', '#/grimoire/card/major-17-star', '#/me', '#/discover', '#/oracle', '#/today'];
  const rows = [];
  for (const round of [1, 2]) {
    for (const r of routes) rows.push({ round, ...(await visit(r)) });
  }
  // Revealing today's card writes a record and recomputes everything derived from the facts.
  const reveal = await page.evaluate(async () => {
    const tasks = [];
    const po = new PerformanceObserver((l) => l.getEntries().forEach((e) => tasks.push(Math.round(e.duration))));
    po.observe({ type: 'longtask' });
    const btn = [...document.querySelectorAll('button')].find((b) => /^(Reveal card|Karte enthüllen)/.test(b.textContent.trim().replace(/^\W+/, '')));
    if (!btn) return { skipped: 'card already revealed' };
    const t0 = performance.now();
    btn.click();
    await new Promise((res) => {
      const tick = () => (document.querySelector('#today-card-title') ? res() : setTimeout(tick, 20));
      tick();
    });
    const titleMs = Math.round(performance.now() - t0);
    await new Promise((r) => setTimeout(r, 1500));
    po.disconnect();
    return { titleMs, longTasks: tasks };
  });
  // The journal draws its rows in steps: scrolling to the end must reach every row.
  await visit('#/grimoire/journal');
  const scroll = await page.evaluate(async () => {
    const tasks = [];
    const po = new PerformanceObserver((l) => l.getEntries().forEach((e) => tasks.push(Math.round(e.duration))));
    po.observe({ type: 'longtask' });
    const main = document.querySelector('main');
    const rows = () => document.querySelectorAll('.journal__item').length;
    const t0 = performance.now();
    let still = 0;
    for (let i = 0; i < 600 && still < 5; i++) {
      const before = rows();
      main.scrollTo({ top: main.scrollHeight, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 100));
      still = rows() === before ? still + 1 : 0;
    }
    po.disconnect();
    const count = document.querySelector('.chapter-head__count, .book-chapter__count')?.textContent ?? '';
    return { rows: rows(), ms: Math.round(performance.now() - t0), maxLongTaskMs: Math.max(0, ...tasks), count };
  });
  const all = rows.flatMap((r) => r.longTasks);
  console.log(JSON.stringify({ label, counts, maxLongTaskMs: Math.max(0, ...all), longTaskCount: all.length, reveal, scroll, rows }, null, 1));
} finally {
  await browser.close().catch(() => undefined);
  adb('forward', '--remove', 'tcp:9333');
}
