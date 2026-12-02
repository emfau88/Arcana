// Android emulator check for the oracle sample (S-105): what the system back does on the oracle.
// Table with no card turned → back to the choice; a card turned → the reading waits and back leaves
// the tab as before; an open question closes first; a saved reading → back to the choice.
// Usage: node --experimental-strip-types scripts/android-oracle-back.mjs <outDir> [--serial emulator-5554]
// The debug app must be installed. Emulator only; nothing on the device is changed but the app itself.
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { de } from '../src/i18n/de.ts';
import { en } from '../src/i18n/en.ts';

const PKG = 'com.energycrafted.personaloracle.dev';
const outDir = process.argv[2] ?? 'docs/evidence/muster-orakel/android';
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
const back = async (ms = 1600) => {
  sh('input keyevent KEYCODE_BACK');
  await sleep(ms);
};

sh('am force-stop ' + PKG);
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
const evaluate = (expression) =>
  new Promise((resolve, reject) => {
    const id = ++seq;
    pending.set(id, (m) => (m.result?.exceptionDetails ? reject(new Error(JSON.stringify(m.result.exceptionDetails))) : resolve(m.result?.result?.value)));
    ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } }));
  });
const has = (selector) => evaluate(`!!document.querySelector(${JSON.stringify(selector)})`);
const waitFor = async (selector, ms = 10000) => {
  for (let i = 0; i < ms / 250 && !(await has(selector)); i++) await sleep(250);
  return has(selector);
};
const click = (selector) => evaluate(`(document.querySelector(${JSON.stringify(selector)})?.click(), true)`);
const clickText = (texts) =>
  evaluate(`(() => { const want = ${JSON.stringify(texts)}; const b = [...document.querySelectorAll('button')].find((x) => want.includes(x.textContent.trim())); b?.click(); return !!b; })()`);
const hash = () => evaluate('location.hash');
// The scene of the oracle: the choice, the table, or none (another tab).
const scene = () =>
  evaluate(`document.querySelector('.oracle-stage--choose') ? 'choice' : document.querySelector('.oracle-stage--laid') ? 'table' : 'none'`);
const scale = () => evaluate(`(() => { const i = document.querySelector('.world-scene__image'); return i ? new DOMMatrix(getComputedStyle(i).transform).a : null; })()`);

// A fresh install starts with the welcome; the walk-through is skipped.
if (await waitFor('button', 8000)) await clickText([de.welcome.skipAll, en.welcome.skipAll]);
await waitFor('.tabbar');
await evaluate(`(location.hash = '#/oracle', true)`);
await waitFor('.oracle-stage');
await sleep(1500);
// A reading left by an earlier run (open, complete or saved) is cleared first through the UI.
for (let i = 0; i < 4 && (await scene()) !== 'choice'; i++) {
  if (await has('.oracle__saved')) await click('.oracle__actions .btn--primary');
  else if (await has('.oracle__links')) await evaluate(`(document.querySelectorAll('.oracle__links button')[1]?.click(), true)`);
  else await click('.oracle__actions .btn--quiet');
  await sleep(700);
  if (await has('dialog[open]')) await click('dialog[open] .btn--danger');
  await sleep(1500);
}
await waitFor('.oracle__draw');
await sleep(1500);
note('Start on the choice', (await scene()) === 'choice', `scene ${await scene()}, painting scale ${await scale()}`);
screenshot('01-auswahl');

// 1. Table, no card turned: back is "Change selection", the camera moves up to the choice.
await click('.oracle__draw');
await waitFor('.oracle__next');
await sleep(2400);
const tableScale = await scale();
screenshot('02-tisch');
await back();
note(
  'Back on the table before turning goes to the choice',
  (await scene()) === 'choice' && (await hash()) === '#/oracle',
  `scene ${await scene()}, ${await hash()}, painting scale ${tableScale} → ${await scale()}`,
);
screenshot('03-zurueck-zur-auswahl');

// 2. A card turned: the reading waits, back leaves the tab as before (to "Heute").
await click('.oracle__draw');
await waitFor('.oracle__next');
await sleep(2400);
await click('.spread button.ocard');
await sleep(2000);
screenshot('04-erste-karte');
await back();
note('Back after turning a card leaves to "Heute"', (await hash()).startsWith('#/today'), await hash());
await evaluate(`(location.hash = '#/oracle', true)`);
await waitFor('.oracle-stage--laid');
await sleep(1500);
note('The begun reading waits on the oracle', (await scene()) === 'table' && (await has('.oracle__resumed')), `scene ${await scene()}, notice ${await has('.oracle__resumed')}`);
screenshot('05-legung-wartet');

// 3. An open question closes first, the reading stays.
await evaluate(`(document.querySelectorAll('.oracle__links button')[1]?.click(), true)`);
await sleep(800);
const asked = await has('dialog[open]');
screenshot('06-frage-offen');
await back();
note('Back closes the question to discard, the reading stays', asked && !(await has('dialog[open]')) && (await scene()) === 'table' && (await hash()) === '#/oracle', `dialog was ${asked ? 'open' : 'not open'}, now ${(await has('dialog[open]')) ? 'open' : 'closed'}, scene ${await scene()}`);

// 4. Saved: back goes to the choice, like "New reading".
await evaluate(`(document.querySelectorAll('.oracle__links button')[0]?.click(), true)`);
await waitFor('.oracle__actions .btn--primary');
await sleep(1500);
await click('.oracle__actions .btn--primary');
await sleep(1800);
const saved = (await scene()) === 'table' && (await has('.oracle__saved'));
screenshot('07-gespeichert');
await back();
note('Back after saving goes to the choice', saved && (await scene()) === 'choice' && (await hash()) === '#/oracle', `saved view ${saved}, now scene ${await scene()}, ${await hash()}`);
screenshot('08-zurueck-nach-speichern');

// 5. On the choice back leaves the tab as before.
await back();
note('Back on the choice goes to "Heute" as before', (await hash()).startsWith('#/today'), await hash());

ws.close();
adb('forward', '--remove', 'tcp:9335');
writeFileSync(join(outDir, `android-oracle-back-${tag}.json`), JSON.stringify({ android: release, results }, null, 1));
if (results.some((r) => r.status === 'FAIL')) process.exitCode = 1;
