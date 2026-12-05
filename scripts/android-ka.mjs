// Android emulator checks for the minor arcana (KA9): a spread with minors is laid, saved and
// reopened from the journal after a reload; the daily card from all 78 cards gives a day with a
// minor. Screenshots of each place. The draw is made predictable as in tests/e2e/minor.spec.ts: a
// random source near 1 takes the last card of the pool first (the king of pentacles).
// Usage: node scripts/android-ka.mjs <outDir> [--serial emulator-5554]
// The debug app must be installed. Emulator only; only this app's own development package is
// cleared, nothing else on the device is changed. Only synthetic input is used.
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PKG = 'com.energycrafted.personaloracle.dev';
const outDir = process.argv[2] ?? 'docs/evidence/ka/android';
const si = process.argv.indexOf('--serial');
const SERIAL = si > 0 ? process.argv[si + 1] : 'emulator-5554';
const ADB = join(process.env.LOCALAPPDATA ?? '', 'Android', 'Sdk', 'platform-tools', 'adb.exe');
const adb = (...args) => execFileSync(ADB, ['-s', SERIAL, ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const sh = (cmd) => adb('shell', cmd).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
if (sh('getprop ro.kernel.qemu') !== '1' && !sh('getprop ro.hardware').includes('ranchu')) throw new Error('Refusing to run on a physical device (emulator only)');
mkdirSync(outDir, { recursive: true });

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

// A fresh install of the app's own data, then the WebView through its debugging socket.
sh('am force-stop ' + PKG);
sh('pm clear ' + PKG);
sh(`am start -n ${PKG}/.MainActivity`);
await sleep(6000);
const pid = sh(`pidof ${PKG}`);
adb('forward', 'tcp:9335', `localabstract:webview_devtools_remote_${pid}`);
const pages = await (await fetch('http://127.0.0.1:9335/json')).json();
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
const send = (method, params = {}) =>
  new Promise((resolve) => {
    const id = ++seq;
    pending.set(id, resolve);
    ws.send(JSON.stringify({ id, method, params }));
  });
const evaluate = async (expression) => {
  const m = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (m.result?.exceptionDetails) throw new Error(JSON.stringify(m.result.exceptionDetails));
  return m.result?.result?.value;
};
const waitFor = async (expression, tries = 60) => {
  for (let i = 0; i < tries; i++) {
    if (await evaluate(expression)) return true;
    await sleep(250);
  }
  return false;
};
const has = (selector) => `!!document.querySelector(${JSON.stringify(selector)})`;
// Clicks the first button, link or radio whose text is one of the given words (DE or EN).
const click = (...names) =>
  evaluate(`(() => {
    const names = ${JSON.stringify(names)};
    const el = [...document.querySelectorAll('button, a, [role="radio"]')].find((e) => names.includes(e.textContent.trim()) || names.includes(e.getAttribute('aria-label')));
    if (!el) return false;
    el.click();
    return true;
  })()`);
const scrollTo = (selector) => evaluate(`(document.querySelector(${JSON.stringify(selector)})?.scrollIntoView({ block: 'center', behavior: 'instant' }), true)`);

// The random source near 1, from the next document on; then a fresh start of the page.
await send('Page.enable');
await send('Page.addScriptToEvaluateOnNewDocument', {
  source: `(() => { let k = 0; const own = crypto.getRandomValues.bind(crypto);
    crypto.getRandomValues = (a) => { if (a instanceof Uint32Array && a.length === 1) { a[0] = 0xffffff00 - (k++ % 4096) * 97; return a; } return own(a); }; })();`,
});
await send('Page.reload');
await sleep(4000);
await waitFor(has('.welcome__title'));
const de = (await evaluate('document.documentElement.lang')).startsWith('de');
const king = de ? 'König der Münzen' : 'King of Pentacles';
await click('Fragen überspringen', 'Skip the questions');
await waitFor(`location.hash.startsWith('#/today')`);
await sleep(1500);

// 1. A spread with minors: the king lies on the table with its suit sign in the medallion.
await click('Orakel', 'Oracle');
await waitFor(has('.oracle-step'));
await sleep(800);
await click('Drei Karten legen', 'Lay out three cards');
await waitFor(`document.querySelectorAll('.spread button.ocard').length === 3`);
await sleep(1200);
await click('Alle aufdecken', 'Reveal all');
await sleep(2500);
const court = await evaluate(`document.querySelectorAll('.spread .ocard__num--minor.is-court').length`);
const first = await evaluate(`document.querySelector('.spread .ocard__title')?.textContent.trim() ?? null`);
note('Spread: a minor on the table with its medallion', court === 1 && first === king, `court medallions ${court}, first card “${first}”`);
await scrollTo('.spread');
await sleep(700);
screenshot('01-legung');
await scrollTo('.interpretation__pos');
await sleep(700);
screenshot('02-deutung');
await click('Im Grimoire speichern', 'Save to grimoire');
const saved = await waitFor(`[...document.querySelectorAll('button')].some((b) => ['Neue Legung', 'New reading'].includes(b.textContent.trim()))`, 40);
note('Spread with a minor saved', saved, saved ? 'saved' : 'no confirmation');

// 2. After a reload the reading opens from the journal with the minor and its texts.
await send('Page.reload');
await sleep(4000);
await evaluate(`(location.hash = '#/grimoire/journal', true)`);
await waitFor(has('.journal__item .history__row'));
await sleep(800);
await evaluate(`(() => { const r = [...document.querySelectorAll('.journal__item .history__row')].find((e) => e.textContent.includes(${JSON.stringify(king)})); r?.click(); return !!r; })()`);
await waitFor(`location.hash.startsWith('#/grimoire/reading/')`);
await sleep(1500);
const reopened = await evaluate(`({ court: document.querySelectorAll('.spread .ocard__num--minor.is-court').length, text: document.querySelector('.interpretation__pos')?.textContent ?? '' })`);
note('Reading reopened from the journal after a reload', reopened.court === 1 && reopened.text.includes(king), `court medallions ${reopened.court}, first position names the king: ${reopened.text.includes(king)}`);
screenshot('03-tagebuch-legung');

// 3. The daily card from all 78 cards: the setting, then a day with the king of pentacles.
await evaluate(`(location.hash = '#/me/settings', true)`);
await waitFor(has('#set-daily-deck'));
await scrollTo('#set-daily-deck');
await sleep(600);
await click('Alle 78 Karten', 'All 78 cards');
await sleep(600);
const checked = await evaluate(`[...document.querySelectorAll('[aria-labelledby="set-daily-deck"] [role="radio"]')].find((r) => r.getAttribute('aria-checked') === 'true')?.textContent.trim() ?? null`);
note('Setting: daily card from all 78 cards', checked === (de ? 'Alle 78 Karten' : 'All 78 cards'), `checked: ${checked}`);
screenshot('04-einstellung');
await click('Heute', 'Today');
await waitFor(has('.today__cta'));
await sleep(1000);
await click('Karte enthüllen', 'Reveal card');
await waitFor(has('.today__reading .today__keywords'), 80);
await sleep(2500);
const day = await evaluate(`({
  title: document.querySelector('#today-card-title')?.textContent.trim() ?? null,
  keywords: document.querySelector('.today__reading .today__keywords')?.textContent.trim() ?? '',
  message: document.querySelector('.today__reading .today__message')?.textContent.trim() ?? '',
  question: document.querySelector('.today__reading .today__question')?.textContent.trim() ?? '',
})`);
note('A day with a minor: card, keywords, message and question', day.title === king && !!day.keywords && !!day.message && !!day.question, `“${day.title}”, keywords “${day.keywords}”`);
screenshot('05-heute');
await scrollTo('.today__collected');
await sleep(700);
const collected = await evaluate(`document.querySelector('.today__collected')?.textContent.trim() ?? ''`);
note('Collected counts all 78 cards', /78/.test(collected), collected.slice(0, 80));
screenshot('06-heute-gesammelt');

ws.close();
adb('forward', '--remove', 'tcp:9335');
writeFileSync(join(outDir, `android-ka-${tag}.json`), JSON.stringify({ release, serial: SERIAL, results }, null, 2));
const failed = results.filter((r) => r.status === 'FAIL').length;
console.log(`${results.length - failed}/${results.length} PASS`);
process.exitCode = failed ? 1 : 0;
