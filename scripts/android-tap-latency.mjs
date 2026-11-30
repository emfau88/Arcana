// Android emulator: time from a real tap on "Begin" to the first question, per cold start (V07.0,
// B-08). Connects to the debug build's WebView over its DevTools socket and records, in the page,
// the pointerdown, the first answer option and whether the empty screen fallback showed.
// Usage: node scripts/android-tap-latency.mjs <runs> <waitAfterWelcomeMs>
// Install the debug APK first. Safety (AGENTS.md): only emulator-5554, only this app's own
// development package is cleared and started.
import { chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

const ADB = join(process.env.LOCALAPPDATA ?? '', 'Android', 'Sdk', 'platform-tools', 'adb.exe');
const SERIAL = 'emulator-5554';
const PKG = 'com.energycrafted.personaloracle.dev';
const adb = (...a) => execFileSync(ADB, ['-s', SERIAL, ...a], { encoding: 'utf8' }).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const runs = Number(process.argv[2] ?? 3);
const waitAfter = Number(process.argv[3] ?? 900);

for (let i = 0; i < runs; i++) {
  adb('shell', `am force-stop ${PKG}`);
  adb('shell', `pm clear ${PKG}`);
  await sleep(500);
  adb('shell', `am start -W -n ${PKG}/.MainActivity`);
  let pid = '';
  for (let k = 0; k < 40 && !pid; k++) {
    pid = adb('shell', `pidof ${PKG}`);
    if (!pid) await sleep(250);
  }
  let sock = '';
  for (let k = 0; k < 40 && !sock; k++) {
    const unix = adb('shell', 'cat /proc/net/unix');
    sock = (unix.match(new RegExp(`@(webview_devtools_remote_${pid})`)) ?? [])[1] ?? '';
    if (!sock) await sleep(250);
  }
  execFileSync(ADB, ['-s', SERIAL, 'forward', 'tcp:9333', `localabstract:${sock}`]);
  const browser = await chromium.connectOverCDP('http://127.0.0.1:9333');
  const page = browser.contexts()[0].pages()[0];
  await page.waitForSelector('.welcome__title', { timeout: 30000 });
  await sleep(waitAfter);
  const box = await page.locator('button', { hasText: /^(Begin|Beginnen|Discover my archetype|Meinen Archetyp entdecken)$/ }).boundingBox();
  await page.evaluate(() => {
    const m = (window.__tap = {});
    document.addEventListener('pointerdown', () => (m.down ??= performance.now()), { capture: true, once: true });
    new MutationObserver(() => {
      if (!m.question && document.querySelector('[role=radio]')) m.question = performance.now();
      if (!m.fallback && document.querySelector('.screen[aria-busy=true]')) m.fallback = performance.now();
    }).observe(document.body, { childList: true, subtree: true, attributes: true });
  });
  const dpr = await page.evaluate(() => window.devicePixelRatio);
  // WebView fills the screen below the status bar; get its offset from the window's inner height.
  const sh = Number(adb('shell', 'wm size').match(/(\d+)x(\d+)/)[2]);
  const innerH = await page.evaluate(() => window.innerHeight);
  const top = sh - innerH * dpr - 0; // assumes no navigation bar overlap below the WebView
  const x = Math.round((box.x + box.width / 2) * dpr);
  const y = Math.round(top + (box.y + box.height / 2) * dpr);
  adb('shell', `input tap ${x} ${y}`);
  await page.waitForSelector('[role=radio]', { timeout: 15000 });
  const r = await page.evaluate(() => ({ ...window.__tap, prefetched: performance.getEntriesByType('resource').some((e) => /Onboarding-/.test(e.name)) }));
  console.log(`run ${i + 1}: tap→question ${Math.round(r.question - r.down)} ms, fallback ${r.fallback ? Math.round(r.fallback - r.down) + ' ms' : 'never'}, onboarding chunk fetched ${r.prefetched}`);
  await browser.close();
  execFileSync(ADB, ['-s', SERIAL, 'forward', '--remove', 'tcp:9333']);
}
