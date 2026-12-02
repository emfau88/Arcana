// Android emulator checks for 0.9.0 (Bulk 6): edge-to-edge display on Android 16 and Android 14
// (Play Console hint, B-06), the moon on "Heute", the moon page with the moon in the gate, the
// rituals and the share card J6 with its export time. Screenshots of each place.
// Usage: node scripts/android-v09.mjs <outDir> [--serial emulator-5554]
// The debug app must be installed and past its first start (scripts/android-evidence.mjs).
// Emulator only; nothing on the device is changed but the app's own route.
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PKG = 'com.energycrafted.personaloracle.dev';
const outDir = process.argv[2] ?? 'docs/evidence/v09-mond/android';
const si = process.argv.indexOf('--serial');
const SERIAL = si > 0 ? process.argv[si + 1] : 'emulator-5554';
const ADB = join(process.env.LOCALAPPDATA ?? '', 'Android', 'Sdk', 'platform-tools', 'adb.exe');
const adb = (...args) => execFileSync(ADB, ['-s', SERIAL, ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const sh = (cmd) => adb('shell', cmd).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
if (sh('getprop ro.kernel.qemu') !== '1' && !sh('getprop ro.hardware').includes('ranchu')) throw new Error('Refusing to run on a physical device (emulator only)');
mkdirSync(outDir, { recursive: true });

const sdk = Number(sh('getprop ro.build.version.sdk'));
const release = sh('getprop ro.build.version.release');
const tag = `android${release}`;
const results = [];
const note = (check, ok, detail) => {
  results.push({ check, status: ok ? 'PASS' : 'FAIL', detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}    ${check} – ${detail}`);
};
const screenshot = (name) => {
  const png = execFileSync(ADB, ['-s', SERIAL, 'exec-out', 'screencap', '-p'], { maxBuffer: 64 * 1024 * 1024 });
  writeFileSync(join(outDir, `${name}-${tag}.png`), png);
};

// The system bars as the window manager reports them (px of the screen).
const insets = sh('dumpsys window');
const frame = (type) => {
  const m = insets.match(new RegExp(`type=${type} frame=\\[(\\d+),(\\d+)\\]\\[(\\d+),(\\d+)\\]`));
  return m ? { top: Number(m[2]), bottom: Number(m[4]) } : null;
};
const status = frame('statusBars');
const nav = frame('navigationBars');
const screenH = Number(sh('wm size').match(/(\d+)x(\d+)/)[2]);

sh('am force-stop ' + PKG);
sh(`am start -n ${PKG}/.MainActivity`);
await sleep(6000);
const pid = sh(`pidof ${PKG}`);
adb('forward', 'tcp:9334', `localabstract:webview_devtools_remote_${pid}`);
const pages = await (await fetch('http://127.0.0.1:9334/json')).json();
const ws = new WebSocket(pages.find((p) => p.type === 'page').webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  ws.onopen = resolve;
  ws.onerror = reject;
});
let seq = 0;
const pending = new Map();
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) pending.get(m.id)(m);
};
const evaluate = (expression) =>
  new Promise((resolve, reject) => {
    const id = ++seq;
    pending.set(id, (m) => (m.result?.exceptionDetails ? reject(new Error(JSON.stringify(m.result.exceptionDetails))) : resolve(m.result?.result?.value)));
    ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } }));
  });
const go = async (hash, selector, ms = 1500) => {
  await evaluate(`(location.hash = ${JSON.stringify(hash)}, true)`);
  for (let i = 0; i < 40 && !(await evaluate(`!!document.querySelector(${JSON.stringify(selector)})`)); i++) await sleep(250);
  await sleep(ms);
};
const scrollTo = (selector) => evaluate(`(document.querySelector(${JSON.stringify(selector)})?.scrollIntoView({ block: 'center', behavior: 'instant' }), true)`);

// Where the page puts its first and last things, in screen px (the WebView fills the window).
const edges = () =>
  evaluate(`(() => {
    const dpr = devicePixelRatio;
    const head = document.querySelector('.screen-head, .flank, h1:not(.sr-only)');
    const tab = document.querySelector('.tabbar');
    const cs = getComputedStyle(document.documentElement);
    const probe = document.createElement('div');
    probe.style.cssText = 'position:fixed;top:0;height:var(--safe-top);bottom:auto';
    document.body.append(probe);
    const safeTop = probe.getBoundingClientRect().height;
    probe.style.cssText = 'position:fixed;top:0;height:var(--safe-bottom)';
    const safeBottom = probe.getBoundingClientRect().height;
    probe.remove();
    return {
      dpr,
      innerH: Math.round(innerHeight * dpr),
      headTop: head ? Math.round(head.getBoundingClientRect().top * dpr) : null,
      tabTop: tab ? Math.round(tab.getBoundingClientRect().top * dpr) : null,
      tabBottom: tab ? Math.round(tab.getBoundingClientRect().bottom * dpr) : null,
      safeTop: Math.round(safeTop * dpr),
      safeBottom: Math.round(safeBottom * dpr),
      injected: cs.getPropertyValue('--safe-area-inset-top').trim() || null,
    };
  })()`);

// 1. Edge-to-edge: the WebView either draws under the bars and keeps its content out of them with
// the safe areas, or it ends at the bars. Either way nothing to read lies under a bar.
await go('#/today', '.today__deep, .today__cta', 2500);
const today = await edges();
// Edge to edge, the WebView fills the screen; otherwise it starts below the status bar.
const fills = today.innerH >= screenH - 2;
const offset = fills ? 0 : (status?.bottom ?? 0);
const headY = today.headTop + offset;
const tabBottomY = today.tabBottom + offset;
note(
  `Android ${release} (API ${sdk}): nothing under the status bar`,
  status !== null && headY >= status.bottom,
  `status bar 0–${status?.bottom} px, first heading at ${headY} px, safe top ${today.safeTop} px, WebView ${today.innerH} of ${screenH} px`,
);
note(
  `Android ${release} (API ${sdk}): tab bar above the navigation bar`,
  // one CSS pixel of rounding (device pixel ratio 2.625 on the Pixel 7)
  nav === null || tabBottomY <= nav.top + Math.ceil(today.dpr),
  `navigation bar ${nav ? `${nav.top}–${nav.bottom}` : 'none'} px, tab bar ends at ${tabBottomY} px, safe bottom ${today.safeBottom} px`,
);
// Reported, not judged: Android 15+ always draws edge to edge, older versions may keep the bars.
results.push({ check: `Android ${release}: edge to edge`, status: 'INFO', detail: fills ? `the WebView fills the screen (${today.innerH} px), safe areas ${today.safeTop} / ${today.safeBottom} px` : `the WebView sits between the bars (${today.innerH} of ${screenH} px)` });
console.log(`INFO    ${results.at(-1).check} – ${results.at(-1).detail}`);
screenshot('01-heute-oben');

// 2. The moon on "Heute": the row (with or without the day number) leads to the moon page.
await scrollTo('.moon-row');
await sleep(900);
const row = await evaluate(`(() => { const r = document.querySelector('.moon-row'); return r ? r.textContent.trim() : null; })()`);
note('Moon on "Heute"', !!row, row ?? 'no moon row');
screenshot('02-heute-mond');
await evaluate(`(document.querySelector('.moon-row')?.click(), true)`);
await sleep(2500);
note('The row opens the moon page', (await evaluate('location.hash')).startsWith('#/discover/moon'), await evaluate('location.hash'));

// 3. The moon page: the moon drawn in the gate, the first texts below the status bar.
await go('#/discover/moon?from=/discover', '.moon-ritual', 2500);
const gate = await evaluate(`(() => { const m = document.querySelector('.world-gate-moon'); if (!m) return null; const r = m.getBoundingClientRect(); return { x: Math.round((r.left + r.width / 2) / innerWidth * 1000) / 10, w: Math.round(r.width) }; })()`);
note('Moon drawn in the gate', gate !== null && Math.abs(gate.x - 50) <= 3, JSON.stringify(gate));
screenshot('03-mondseite');
await scrollTo('.moon-meaning');
await sleep(800);
screenshot('04-mond-deutung');
await scrollTo('.moon-ritual');
await sleep(800);
screenshot('05-ritual');

// 4. J6: the card is drawn on the device in time.
const phase = await evaluate(`(() => { const b = [...document.querySelectorAll('button')].find((x) => /teilen|share/i.test(x.textContent) && x.closest('.moon-meaning')); b?.click(); return !!b; })()`);
await sleep(500);
for (let i = 0; i < 40 && !(await evaluate(`!!document.querySelector('.share-page__preview[data-export-ms]')`)); i++) await sleep(250);
const exportMs = Number(await evaluate(`document.querySelector('.share-page__preview')?.getAttribute('data-export-ms')`));
note('Share card J6 drawn within 1.5 s', phase && exportMs > 0 && exportMs <= 1500, `${exportMs} ms, ${await evaluate('location.hash')}`);
await sleep(800);
screenshot('06-teilen-j6');

ws.close();
adb('forward', '--remove', 'tcp:9334');
writeFileSync(join(outDir, `result-${tag}.json`), JSON.stringify({ device: { sdk, release, screenH, status, nav }, today, results }, null, 2));
if (results.some((r) => r.status === 'FAIL')) process.exitCode = 1;
