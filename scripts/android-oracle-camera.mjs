// Android emulator measurement for the oracle camera (S-104): frames while the painting moves down to
// the table and the cards are dealt (tap on "Lay out" + 2.6 s), and while it moves back up to the
// choice (system back + 1.4 s). Five rounds, median reported. Gate rule (MASTER_ROADMAP_V2 §6, as for
// the archetype reveal in scripts/android-v04.mjs): ≥ 50 fps on the emulator; frames over 50 ms and
// the worst frame are reported for information (the §6 frame rule applies under browser conditions).
// Usage: node --experimental-strip-types scripts/android-oracle-camera.mjs <outDir> [--serial emulator-5554]
// The debug app must be installed and past its welcome. Emulator only.
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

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

sh('am force-stop ' + PKG);
sh(`am start -n ${PKG}/.MainActivity`);
await sleep(6000);
const pid = sh(`pidof ${PKG}`);
adb('forward', 'tcp:9336', `localabstract:webview_devtools_remote_${pid}`);
const pages = await (await fetch('http://127.0.0.1:9336/json')).json();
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
const waitFor = async (selector) => {
  for (let i = 0; i < 40 && !(await evaluate(`!!document.querySelector(${JSON.stringify(selector)})`)); i++) await sleep(250);
};

// Starts a frame recorder in the page; stop() returns the frame statistics.
const startFrames = () =>
  evaluate(`(() => {
    const deltas = [];
    let last = 0;
    window.__camRun = true;
    window.__camDeltas = deltas;
    const tick = (ts) => {
      if (last) deltas.push(ts - last);
      last = ts;
      if (window.__camRun) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    return true;
  })()`);
const stopFrames = () =>
  evaluate(`(() => {
    window.__camRun = false;
    const d = window.__camDeltas;
    const total = d.reduce((a, b) => a + b, 0);
    return { frames: d.length, fps: Math.round((d.length / total) * 1000 * 10) / 10, janks: d.filter((x) => x > 50).length, worstMs: Math.round(Math.max(...d)) };
  })()`);

await evaluate(`(location.hash = '#/oracle', true)`);
await waitFor('.oracle__draw');
await sleep(2000);
const down = [];
const up = [];
for (let round = 0; round < 5; round++) {
  await startFrames();
  await sleep(200);
  await evaluate(`(document.querySelector('.oracle__draw').click(), true)`);
  await sleep(2600);
  down.push(await stopFrames());
  await sleep(600);
  await startFrames();
  await sleep(200);
  sh('input keyevent KEYCODE_BACK');
  await sleep(1400);
  up.push(await stopFrames());
  await waitFor('.oracle__draw');
  await sleep(800);
}
const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];
const sum = (runs) => ({
  fps: median(runs.map((r) => r.fps)),
  janks: median(runs.map((r) => r.janks)),
  worstMs: median(runs.map((r) => r.worstMs)),
  runs,
});
const result = { android: release, down: sum(down), up: sum(up) };
result.status = result.down.fps >= 50 && result.up.fps >= 50 ? 'PASS' : 'FAIL';
console.log(JSON.stringify({ status: result.status, down: { ...result.down, runs: undefined }, up: { ...result.up, runs: undefined } }));
ws.close();
adb('forward', '--remove', 'tcp:9336');
writeFileSync(join(outDir, `android-oracle-camera-android${release}.json`), JSON.stringify(result, null, 1));
if (result.status !== 'PASS') process.exitCode = 1;
