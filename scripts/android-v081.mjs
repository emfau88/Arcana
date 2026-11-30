// Android emulator checks for 0.8.1 (D-97): the ringer query and the painted background while the
// keyboard is open. Usage: node scripts/android-v081.mjs [--serial emulator-5554]
// The debug app must be installed and past its first start. Emulator only; the ringer mode is put
// back as it was.
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

const PKG = 'com.energycrafted.personaloracle.dev';
const si = process.argv.indexOf('--serial');
const SERIAL = si > 0 ? process.argv[si + 1] : 'emulator-5554';
const ADB = join(process.env.LOCALAPPDATA ?? '', 'Android', 'Sdk', 'platform-tools', 'adb.exe');
const adb = (...args) => execFileSync(ADB, ['-s', SERIAL, ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const sh = (cmd) => adb('shell', cmd).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
if (sh('getprop ro.kernel.qemu') !== '1' && !sh('getprop ro.hardware').includes('ranchu')) throw new Error('Refusing to run on a physical device (emulator only)');

const results = [];
const note = (check, ok, detail) => {
  results.push({ check, status: ok ? 'PASS' : 'FAIL', detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}    ${check} – ${detail}`);
};

sh(`am start -n ${PKG}/.MainActivity`);
await sleep(5000);
const pid = sh(`pidof ${PKG}`);
adb('forward', 'tcp:9333', `localabstract:webview_devtools_remote_${pid}`);
const pages = await (await fetch('http://127.0.0.1:9333/json')).json();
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

// 1. Ringer: the plugin answers "silent" only while the emulator is on silent or vibrate.
const ringerBefore = sh('settings get global mode_ringer');
const ask = () => evaluate(`Capacitor.Plugins.Ringer.state().then((r) => r.silent)`);
try {
  sh('cmd audio set-ringer-mode NORMAL');
  await sleep(400);
  const normal = await ask();
  sh('cmd audio set-ringer-mode SILENT');
  await sleep(400);
  const silent = await ask();
  sh('cmd audio set-ringer-mode VIBRATE');
  await sleep(400);
  const vibrate = await ask();
  note('Ringer query: normal plays, silent and vibrate stay quiet', normal === false && silent === true && vibrate === true, JSON.stringify({ normal, silent, vibrate }));
} finally {
  sh(`cmd audio set-ringer-mode ${ringerBefore === '0' ? 'SILENT' : ringerBefore === '1' ? 'VIBRATE' : 'NORMAL'}`);
}
// The setting is written a moment after the command returns.
await sleep(1500);
note('Ringer mode restored', sh('settings get global mode_ringer') === ringerBefore, `mode_ringer ${ringerBefore}`);

// 2. Keyboard: the search field on "Entdecken" gets the focus through a real tap.
await evaluate(`(location.hash = '#/discover', true)`);
await sleep(1500);
const measure = () =>
  evaluate(`(() => { const i = document.querySelector('.world-scene__image img'); return { image: i ? Math.round(i.getBoundingClientRect().width * 10) / 10 : null, inner: window.innerHeight, visual: Math.round(window.visualViewport.height) }; })()`);
const before = await measure();
const box = await evaluate(`(() => { const r = document.querySelector('#discover-search').getBoundingClientRect(); return { x: (r.left + r.width / 2) * devicePixelRatio, y: (r.top + r.height / 2) * devicePixelRatio }; })()`);
sh(`input tap ${Math.round(box.x)} ${Math.round(box.y)}`);
await sleep(2500);
const keyboardShown = /mInputShown=true/.test(sh('dumpsys input_method'));
const open = await measure();
sh('input keyevent KEYCODE_BACK');
await sleep(1200);
const after = await measure();
note('Keyboard is open', keyboardShown, `inner height ${before.inner} → ${open.inner}, visual ${before.visual} → ${open.visual}`);
note('Painting keeps its width while the keyboard is open', before.image !== null && before.image === open.image && open.image === after.image, JSON.stringify({ before: before.image, open: open.image, after: after.image }));

ws.close();
adb('forward', '--remove', 'tcp:9333');
if (results.some((r) => r.status === 'FAIL')) process.exitCode = 1;
