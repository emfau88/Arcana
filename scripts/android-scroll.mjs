// Android frames while scrolling (V07.5, Q15): frames per second, frames > 50 ms and the worst frame
// while the screen is scrolled with real swipes (`adb shell input swipe`) on the image-rich screens
// "Heute" (card revealed), Entdecken › Symbole, the eight archetypes with their portraits and the
// journey page. A screen passes when it scrolled more than 300 px and kept ≥ 50 fps.
// Frames > 50 ms and the worst frame are reported, as for the reveal on the emulator.
//
// Usage: node scripts/android-scroll.mjs <outDir> [--serial emulator-5554]
// Needs the app installed with WebView inspection: the debug build, or a release variant whose
// generated capacitor.config.json switches on `webContentsDebuggingEnabled` (QG-V07). The app keeps
// its data; onboarding must be done (for example by scripts/android-v04.mjs before).
// Safety rules (AGENTS.md): emulator only, only this app's own dev package is started.
import { chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PKG = 'com.energycrafted.personaloracle.dev';
const PORT = 9343;
const outDir = process.argv[2] ?? 'docs/evidence/android-scroll';
const si = process.argv.indexOf('--serial');
const SERIAL = si > 0 ? process.argv[si + 1] : 'emulator-5554';
if (!SERIAL.startsWith('emulator-')) throw new Error('Emulator only (AGENTS.md rule 4)');
const ADB = join(process.env.LOCALAPPDATA ?? '', 'Android', 'Sdk', 'platform-tools', 'adb.exe');
const adb = (...a) => execFileSync(ADB, ['-s', SERIAL, ...a], { encoding: 'utf8' });
const sh = (c) => adb('shell', c).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
mkdirSync(outDir, { recursive: true });

sh(`am start -n ${PKG}/.MainActivity`);
await sleep(4000);
const pid = sh(`pidof ${PKG}`);
const sock = (sh('cat /proc/net/unix').match(new RegExp(`@(webview_devtools_remote_${pid})`)) ?? [])[1];
if (!sock) throw new Error('No WebView DevTools socket: install the debug build or the release variant with inspection');
adb('forward', `tcp:${PORT}`, `localabstract:${sock}`);
const browser = await chromium.connectOverCDP(`http://127.0.0.1:${PORT}`);
const page = browser.contexts()[0].pages().find((p) => p.url().startsWith('https://localhost')) ?? browser.contexts()[0].pages()[0];
const size = sh('wm size').match(/(\d+)x(\d+)/);
const [W, H] = [Number(size[1]), Number(size[2])];

const results = [];
const metrics = {};
const note = (check, status, detail = '') => {
  results.push({ check, status, detail });
  console.log(`${status.padEnd(7)} ${check}${detail ? ` – ${detail}` : ''}`);
};

// "Heute" with the card of the day revealed, so the long reading is there to scroll.
await page.evaluate(() => (location.hash = '#/today'));
await sleep(2500);
const reveal = page.getByRole('button', { name: /^(Reveal card|Karte enthüllen)$/ });
if (await reveal.count()) {
  await reveal.first().click();
  await sleep(5000);
}

const screens = [
  ['today', '#/today'],
  ['symbols', '#/discover/symbols'],
  ['archetypes', '#/grimoire/archetypes'],
  ['journey', '#/grimoire/journey'],
];
for (const [name, hash] of screens) {
  await page.evaluate((h) => (location.hash = h), hash);
  await sleep(3000);
  await page.evaluate(() => document.querySelector('.stage__main')?.scrollTo({ top: 0, behavior: 'instant' }));
  await sleep(800);
  await page.evaluate(() => {
    const w = window;
    w.__frames = { deltas: [], last: 0, run: true, depth: 0 };
    const tick = (ts) => {
      const f = w.__frames;
      if (f.last) f.deltas.push(ts - f.last);
      const main = document.querySelector('.stage__main');
      f.depth = Math.max(f.depth, main?.scrollTop ?? 0, document.scrollingElement?.scrollTop ?? 0);
      f.last = ts;
      if (f.run) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  // Two flings down and one up, like reading and going back.
  for (const [y1, y2] of [
    [0.75, 0.25],
    [0.75, 0.25],
    [0.3, 0.8],
  ]) {
    sh(`input swipe ${Math.round(W / 2)} ${Math.round(H * y1)} ${Math.round(W / 2)} ${Math.round(H * y2)} 220`);
    await sleep(900);
  }
  const m = await page.evaluate(() => {
    const f = window.__frames;
    f.run = false;
    const d = f.deltas;
    const total = d.reduce((a, b) => a + b, 0);
    return { frames: d.length, fps: Math.round((d.length / total) * 10000) / 10, janks: d.filter((x) => x > 50).length, worstMs: Math.round(Math.max(...d)), deepestPx: Math.round(f.depth) };
  });
  metrics[name] = m;
  writeFileSync(join(outDir, `scroll-${name}.png`), execFileSync(ADB, ['-s', SERIAL, 'exec-out', 'screencap', '-p'], { maxBuffer: 64 * 1024 * 1024 }));
  note(`Scrolling "${name}" ≥ 50 fps (emulator)`, m.deepestPx > 300 && m.fps >= 50 ? 'PASS' : 'FAIL', JSON.stringify(m));
}

await page.evaluate(() => (location.hash = '#/today'));
await browser.close().catch(() => undefined);
adb('forward', '--remove', `tcp:${PORT}`);
writeFileSync(join(outDir, 'scroll.json'), JSON.stringify({ sdk: sh('getprop ro.build.version.sdk'), metrics, results }, null, 1));
