// V07.3 on the Android emulator: create a backup through the system save dialog, delete the app's
// data, read the file back through the system picker and compare every store (IA §5.7). Then the
// timing with a synthetic file of 1,000 entries per store (audit F-17: create ≤ 2 s, restore ≤ 3 s).
// Usage: node scripts/android-backup.mjs <outDir> <sample.json>
//   (make the sample with scripts/make-backup-sample.ts; install the debug APK first)
// Safety (AGENTS.md): only emulator-5554, only this app's own development package is cleared and
// started; the two backup files it writes to the emulator's Download folder are removed at the end.
import { chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';

const ADB = join(process.env.LOCALAPPDATA ?? '', 'Android', 'Sdk', 'platform-tools', 'adb.exe');
const SERIAL = 'emulator-5554';
const PKG = 'com.energycrafted.personaloracle.dev';
const [, , outDir = 'docs/evidence/scratch-android-backup', samplePath] = process.argv;
mkdirSync(outDir, { recursive: true });
const adb = (...a) => execFileSync(ADB, ['-s', SERIAL, ...a], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).trim();
const sh = (cmd) => adb('shell', cmd);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
const note = (check, status, detail = '') => {
  results.push({ check, status, detail });
  console.log(`${status.padEnd(7)} ${check}${detail ? ` – ${detail}` : ''}`);
};

if (!(sh('getprop ro.kernel.qemu') === '1' || sh('getprop ro.boot.qemu') === '1' || sh('getprop ro.hardware').includes('ranchu'))) {
  throw new Error('Refusing to run on a physical device (emulator only)');
}

sh('logcat -b crash -c');

let shotNo = 0;
function shot(name) {
  shotNo += 1;
  const file = join(outDir, `${String(shotNo).padStart(2, '0')}-${name}.png`);
  writeFileSync(file, execFileSync(ADB, ['-s', SERIAL, 'exec-out', 'screencap', '-p'], { maxBuffer: 64 * 1024 * 1024 }));
  return file;
}

/** uiautomator dump → nodes with label, package and centre (for the system dialogs). */
function nodes() {
  let xml = '';
  for (let i = 0; i < 4 && !xml.includes('<hierarchy'); i++) {
    try {
      sh('uiautomator dump /sdcard/po-ui.xml >/dev/null 2>&1');
      xml = sh('cat /sdcard/po-ui.xml');
    } catch {
      xml = '';
    }
  }
  const out = [];
  for (const m of xml.matchAll(/<node ([^>]*?)\/?>/g)) {
    const attr = (k) => (m[1].match(new RegExp(`${k}="([^"]*)"`)) ?? [])[1] ?? '';
    const b = attr('bounds').match(/\[(\d+),(\d+)\]\[(\d+),(\d+)\]/);
    if (!b) continue;
    const [x1, y1, x2, y2] = b.slice(1).map(Number);
    out.push({ label: (attr('text') || attr('content-desc')).trim(), pkg: attr('package'), enabled: attr('enabled') === 'true', x: Math.round((x1 + x2) / 2), y: Math.round((y1 + y2) / 2), w: x2 - x1 });
  }
  return out;
}
async function waitNode(re, timeout = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    const n = nodes().find((x) => re.test(x.label) && x.w > 0);
    if (n) return n;
    await sleep(400);
  }
  return null;
}

let browser = null;
async function connect() {
  if (browser) await browser.close().catch(() => undefined);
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
  browser = await chromium.connectOverCDP('http://127.0.0.1:9333');
  const page = browser.contexts()[0].pages()[0];
  page.on('pageerror', (e) => note('Page error', 'FAIL', String(e)));
  return page;
}
async function freshStart() {
  sh(`am force-stop ${PKG}`);
  sh(`pm clear ${PKG}`); // this app's own development package only
  await sleep(500);
  sh(`am start -W -n ${PKG}/.MainActivity`);
  return connect();
}

/** Every store of the app's database, keys sorted, as canonical JSON (key order inside records ignored). */
async function dump(page) {
  return page.evaluate(async () => {
    const db = await new Promise((res, rej) => {
      const r = indexedDB.open('personal-oracle');
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    const names = [...db.objectStoreNames].sort();
    const tx = db.transaction(names, 'readonly');
    const out = {};
    await Promise.all(
      names.map(
        (n) =>
          new Promise((res) => {
            const keys = tx.objectStore(n).getAllKeys();
            const values = tx.objectStore(n).getAll();
            values.onsuccess = () => {
              out[n] = Object.fromEntries(keys.result.map((k, i) => [String(k), values.result[i]]).sort((a, b) => a[0].localeCompare(b[0])));
              res();
            };
          }),
      ),
    );
    db.close();
    const canon = (v) => (Array.isArray(v) ? v.map(canon) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canon(v[k])])) : v);
    return JSON.stringify(canon(out));
  });
}

const counts = (json) => Object.fromEntries(Object.entries(JSON.parse(json)).map(([k, v]) => [k, Object.keys(v).length]));
const written = [];

try {
  // ------------------------------------------------ 1. a short journey, then the backup page
  let page = await freshStart();
  await page.getByRole('button', { name: /^(Skip the questions|Fragen überspringen)$/ }).click();
  await page.waitForSelector('.today', { timeout: 20000 });
  await page.getByRole('button', { name: /^(Reveal card|Karte enthüllen)$/ }).click();
  await page.waitForSelector('#today-card-title', { timeout: 15000 });
  await page.evaluate(() => (location.hash = '#/me/backup'));
  await page.waitForSelector('.backup__panel');
  await sleep(600);
  shot('sicherung-seite');

  // ------------------------------------------------ 2. create → system save dialog → Save
  await page.getByRole('button', { name: /^(Create backup file|Sicherungsdatei erstellen)$/ }).click();
  const save = await waitNode(/^(save|speichern)$/i, 20000);
  shot('system-speichern');
  if (!save) throw new Error('System save dialog did not show a Save button');
  const fileName = (nodes().find((n) => /^arcana-sicherung-.*\.json$/.test(n.label)) ?? { label: '' }).label;
  sh(`input tap ${save.x} ${save.y}`);
  await page.getByText(/^(Backup saved\.|Sicherung gespeichert\.)$/).waitFor({ timeout: 15000 });
  await sleep(400);
  shot('gespeichert');
  const listed = sh('ls -1 /sdcard/Download');
  const savedName = listed.split(/\r?\n/).find((f) => /^arcana-sicherung-.*\.json$/.test(f)) ?? '';
  if (savedName) written.push(`/sdcard/Download/${savedName}`);
  const size = savedName ? Number(sh(`stat -c %s "/sdcard/Download/${savedName}"`)) : 0;
  note('Create → system save dialog → file in Download', savedName && size > 0 ? 'PASS' : 'FAIL', `${savedName || fileName} (${size} bytes)`);
  const before = await dump(page);

  // ------------------------------------------------ 3. delete the app's data, pick the file, restore
  page = await freshStart();
  await page.waitForSelector('.welcome__title', { timeout: 30000 });
  await page.evaluate(() => (location.hash = '#/me/backup'));
  await page.waitForSelector('.backup__panel');
  await page.getByRole('button', { name: /^(Choose backup file|Sicherungsdatei wählen)$/ }).click();
  let file = await waitNode(new RegExp(`^${savedName.replace(/[.]/g, '\\.')}$`), 8000);
  if (!file) {
    const roots = await waitNode(/^(Show roots|Stammverzeichnisse anzeigen)$/i, 5000);
    if (roots) sh(`input tap ${roots.x} ${roots.y}`);
    const downloads = await waitNode(/^(Downloads|Download)$/i, 5000);
    if (downloads) sh(`input tap ${downloads.x} ${downloads.y}`);
    file = await waitNode(new RegExp(`^${savedName.replace(/[.]/g, '\\.')}$`), 8000);
  }
  shot('system-auswahl');
  if (!file) throw new Error('The saved file did not show in the system picker');
  sh(`input tap ${file.x} ${file.y}`);
  await page.waitForSelector('.backup__preview', { timeout: 15000 });
  await sleep(500);
  await page.locator('.backup__preview').scrollIntoViewIfNeeded();
  shot('vorschau');
  await page.locator('.backup__preview .btn--danger').click();
  await page.waitForSelector('dialog[open]');
  await page.locator('dialog[open] .btn--danger').click();
  await page.getByText(/^(Backup restored\.|Sicherung wiederhergestellt\.)$/).waitFor({ timeout: 15000 });
  await page.waitForSelector('#today-card-title');
  await sleep(500);
  shot('wiederhergestellt');
  const after = await dump(page);
  note('Read back through the system picker gives identical data in every store', after === before ? 'PASS' : 'FAIL', JSON.stringify(counts(after)));

  // ------------------------------------------------ 4. timing with 1,000 entries per store
  if (samplePath) {
    const text = readFileSync(samplePath, 'utf8');
    page = await freshStart();
    await page.waitForSelector('.welcome__title', { timeout: 30000 });
    await page.evaluate(() => (location.hash = '#/me/backup'));
    await page.waitForSelector('.backup__panel');
    await page.evaluate(() => {
      const t = (window.__bt = {});
      document.addEventListener('change', () => (t.change = performance.now()), { capture: true });
      new MutationObserver(() => {
        if (!t.preview && document.querySelector('.backup__preview')) t.preview = performance.now();
        if (t.confirm && !t.restored && document.querySelector('#today-card-title, .today')) t.restored = performance.now();
      }).observe(document.body, { childList: true, subtree: true });
      document.addEventListener('click', (e) => e.target.closest?.('dialog[open] .btn--danger') && (t.confirm = performance.now()), { capture: true });
    });
    await page.locator('input[type=file]').setInputFiles({ name: basename(samplePath), mimeType: 'application/json', buffer: Buffer.from(text) });
    await page.waitForSelector('.backup__preview', { timeout: 30000 });
    await page.locator('.backup__preview .btn--danger').click();
    await page.waitForSelector('dialog[open]');
    await page.locator('dialog[open] .btn--danger').click();
    await page.getByText(/^(Backup restored\.|Sicherung wiederhergestellt\.)$/).waitFor({ timeout: 30000 });
    const r = await page.evaluate(() => window.__bt);
    const readMs = Math.round(r.preview - r.change);
    const restoreMs = Math.round(r.restored - r.confirm);
    note('1,000 entries per store: read and check the file → preview', readMs <= 3000 ? 'PASS' : 'FAIL', `${readMs} ms, ${text.length} bytes`);
    note('1,000 entries per store: restore → "Heute" (limit 3 s)', restoreMs <= 3000 ? 'PASS' : 'FAIL', `${restoreMs} ms`);
    await sleep(800);
    shot('heute-nach-1000');
    note('Stores after restoring the sample', 'INFO', JSON.stringify(counts(await dump(page))));

    // Cold start with the large database: time to the "Heute" screen (derivation over 1,000 days).
    sh(`am force-stop ${PKG}`);
    await sleep(500);
    sh(`am start -W -n ${PKG}/.MainActivity`);
    page = await connect();
    await page.waitForSelector('.today', { timeout: 30000 });
    const nav = await page.evaluate(() => {
      const fcp = performance.getEntriesByName('first-contentful-paint')[0];
      return { fcp: fcp ? Math.round(fcp.startTime) : null, now: Math.round(performance.now()) };
    });
    note('Cold start with 1,000 entries per store: first paint', 'INFO', `FCP ${nav.fcp} ms (WebView clock; "Heute" seen by ${nav.now} ms incl. the DevTools connection)`);

    // Create with 1,000 entries: from the tap to the system save dialog being asked (snapshot + JSON).
    await page.evaluate(() => (location.hash = '#/me/backup'));
    await page.waitForSelector('.backup__panel');
    await page.evaluate(() => {
      const t = (window.__bc = {});
      const cap = window.Capacitor;
      const orig = cap.toNative;
      cap.toNative = function (plugin, method, ...rest) {
        if (plugin === 'BackupFile' && method === 'save' && !t.native) t.native = performance.now();
        return orig.call(this, plugin, method, ...rest);
      };
      document.addEventListener('click', (e) => e.target.closest?.('.backup__panel .btn--primary') && (t.click ??= performance.now()), { capture: true });
    });
    await page.locator('.backup__panel .btn--primary').first().click();
    const save2 = await waitNode(/^(save|speichern)$/i, 30000);
    const c = await page.evaluate(() => window.__bc);
    const createMs = Math.round(c.native - c.click);
    note('1,000 entries per store: create (tap → file ready for the save dialog, limit 2 s)', createMs <= 2000 ? 'PASS' : 'FAIL', `${createMs} ms`);
    if (save2) {
      const t0 = Date.now();
      sh(`input tap ${save2.x} ${save2.y}`);
      await page.getByText(/^(Backup saved\.|Sicherung gespeichert\.)$/).waitFor({ timeout: 30000 });
      const big = sh('ls -1 /sdcard/Download').split(/\r?\n/).filter((f) => /^arcana-sicherung-.*\.json$/.test(f) && `/sdcard/Download/${f}` !== written[0]);
      for (const f of big) written.push(`/sdcard/Download/${f}`);
      const bigSize = big[0] ? Number(sh(`stat -c %s "/sdcard/Download/${big[0]}"`)) : 0;
      note('1,000 entries per store: written through the system dialog', bigSize > text.length * 0.9 ? 'PASS' : 'FAIL', `${bigSize} bytes, ≈${Date.now() - t0} ms from the Save tap to the message (host clock, includes polling)`);
    }
    const cache = sh(`run-as ${PKG} ls cache`);
    note('The waiting copy in the app cache is gone after saving', cache.includes('backup-pending.json') ? 'FAIL' : 'PASS');
  }

  // ------------------------------------------------ 5. Android ends the app while the dialog is open
  // "Don't keep activities" destroys the app's screen as soon as the system dialog covers it; the
  // file must still be written from the waiting copy (no crash, no empty file).
  const keepBefore = sh('settings get global always_finish_activities');
  sh('settings put global always_finish_activities 1');
  try {
    sh(`am force-stop ${PKG}`);
    sh(`am start -W -n ${PKG}/.MainActivity`);
    page = await connect();
    await page.waitForSelector('.today, .welcome__title', { timeout: 30000 });
    await page.evaluate(() => (location.hash = '#/me/backup'));
    await page.waitForSelector('.backup__panel');
    const known = new Set(sh('ls -1 /sdcard/Download').split(/\r?\n/));
    await page.locator('.backup__panel .btn--primary').first().click();
    const save3 = await waitNode(/^(save|speichern)$/i, 30000);
    if (!save3) throw new Error('No Save button with "Don\'t keep activities"');
    sh(`input tap ${save3.x} ${save3.y}`);
    await sleep(4000);
    const added = sh('ls -1 /sdcard/Download').split(/\r?\n/).filter((f) => f && !known.has(f));
    for (const f of added) written.push(`/sdcard/Download/${f}`);
    const addedSize = added[0] ? Number(sh(`stat -c %s "/sdcard/Download/${added[0]}"`)) : 0;
    const crashed = sh('logcat -d -b crash').includes(PKG);
    shot('nach-neuaufbau');
    note('Screen destroyed while the dialog is open: file still written, no crash', addedSize > 1000 && !crashed ? 'PASS' : 'FAIL', `${added.join(', ') || 'no file'} (${addedSize} bytes), crash log ${crashed ? 'has an entry' : 'empty'}`);
    note('The waiting copy is gone afterwards', sh(`run-as ${PKG} ls cache`).includes('backup-pending.json') ? 'FAIL' : 'PASS');
  } finally {
    if (keepBefore === 'null') sh('settings delete global always_finish_activities');
    else sh(`settings put global always_finish_activities ${keepBefore}`);
    note('"Don\'t keep activities" restored', sh('settings get global always_finish_activities') === keepBefore ? 'PASS' : 'FAIL', keepBefore);
  }
} catch (err) {
  note('Run aborted', 'FAIL', String(err?.message ?? err));
  try {
    shot('fehler');
  } catch {
    /* ignore */
  }
} finally {
  if (browser) await browser.close().catch(() => undefined);
  try {
    adb('forward', '--remove', 'tcp:9333');
  } catch {
    /* ignore */
  }
  for (const f of written) sh(`rm -f "${f}"`);
  sh('rm -f /sdcard/po-ui.xml');
  writeFileSync(join(outDir, 'android-backup.json'), JSON.stringify({ serial: SERIAL, package: PKG, results }, null, 2));
}
