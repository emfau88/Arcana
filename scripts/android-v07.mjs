// Android emulator checks for V07.1 and V07.2 (QG-V07):
//   - daily reminder: the one offer on "Heute", the system permission dialog (refused, then allowed
//     from the settings), the planned notifications (14, inexact, own channel), a new time,
//     switching off cancels at once, and one real notification in the shade
//   - share cards J1, J3, J5: export time of story and post as the app reports it (≤ 1.5 s)
//
// Usage: node --experimental-strip-types --no-warnings scripts/android-v07.mjs <outDir>
// Install the current debug APK first (npx cap sync android, gradlew assembleDebug, adb install -r).
//
// Driven over the WebView DevTools socket (debug build only). Synthetic data only: today's card is
// revealed in the app and copied to the seven days before, so today is journey day 8: days 2 to 7
// carry a milestone, "Heute" shows at most one hint a day, so day 8 is the first quiet day from 3.
// Safety rules (AGENTS.md): emulator-5554 only, only this app's own dev package is cleared.
import { chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { screensDe } from '../src/i18n/screens.de.ts';
import { screensEn } from '../src/i18n/screens.en.ts';

const PKG = 'com.energycrafted.personaloracle.dev';
const SERIAL = 'emulator-5554';
const PORT = 9335;
const ADB = join(process.env.LOCALAPPDATA ?? '', 'Android', 'Sdk', 'platform-tools', 'adb.exe');
const outDir = process.argv[2] ?? 'docs/evidence/android-v07';
mkdirSync(outDir, { recursive: true });

const adb = (...a) => execFileSync(ADB, ['-s', SERIAL, ...a], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).trim();
const sh = (cmd) => adb('shell', cmd);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
if (!(sh('getprop ro.kernel.qemu') === '1' || sh('getprop ro.hardware').includes('ranchu'))) throw new Error('emulator only');

const results = [];
const metrics = { sdk: sh('getprop ro.build.version.sdk') };
const note = (check, status, detail = '') => {
  results.push({ check, status, detail });
  console.log(`${status.padEnd(7)} ${check}${detail ? ` – ${detail}` : ''}`);
};
const expectThat = (check, ok, detail) => note(check, ok ? 'PASS' : 'FAIL', detail);

let shotNo = 0;
function shot(name) {
  shotNo += 1;
  const file = join(outDir, `${String(shotNo).padStart(2, '0')}-${name}.png`);
  writeFileSync(file, execFileSync(ADB, ['-s', SERIAL, 'exec-out', 'screencap', '-p'], { maxBuffer: 64 * 1024 * 1024 }));
  console.log(`        ${file}`);
}

/** Taps a node of the system UI (permission dialog) found by its resource id. */
async function tapSystem(resourceId, ms = 10000) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    sh('uiautomator dump /sdcard/po-ui.xml');
    const xml = sh('cat /sdcard/po-ui.xml');
    const m = xml.match(new RegExp(`resource-id="${resourceId}"[^>]*bounds="\\[(\\d+),(\\d+)\\]\\[(\\d+),(\\d+)\\]"`));
    if (m) {
      const [x1, y1, x2, y2] = m.slice(1).map(Number);
      sh(`input tap ${Math.round((x1 + x2) / 2)} ${Math.round((y1 + y2) / 2)}`);
      return true;
    }
    await sleep(400);
  }
  return false;
}

/** Notifications of this app that Android holds as planned alarms. */
const alarmCount = () => sh('dumpsys alarm').split('\n').filter((line) => /Alarm\{/.test(line) && line.includes(PKG)).length;

async function connect() {
  let pid = '';
  for (let k = 0; k < 80 && !pid; k++) {
    pid = sh(`pidof ${PKG}`);
    if (!pid) await sleep(250);
  }
  let sock = '';
  for (let k = 0; k < 80 && !sock; k++) {
    sock = (sh('cat /proc/net/unix').match(new RegExp(`@(webview_devtools_remote_${pid})`)) ?? [])[1] ?? '';
    if (!sock) await sleep(250);
  }
  adb('forward', `tcp:${PORT}`, `localabstract:${sock}`);
  const browser = await chromium.connectOverCDP(`http://127.0.0.1:${PORT}`);
  return { browser, page: browser.contexts()[0].pages()[0] };
}

const idb = (page, fn, arg) => page.evaluate(fn, arg);
const settings = (page) =>
  idb(
    page,
    () =>
      new Promise((res) => {
        const r = indexedDB.open('personal-oracle');
        r.onsuccess = () => {
          const g = r.result.transaction('kv').objectStore('kv').get('settings');
          g.onsuccess = () => {
            r.result.close();
            res(g.result);
          };
        };
      }),
  );
/**
 * The planned notifications, with their moment in the device's own time zone (the emulator may run
 * in another zone than this computer, so dates are read inside the WebView).
 */
const pending = (page) =>
  page.evaluate(() =>
    window.Capacitor.Plugins.LocalNotifications.getPending().then((p) =>
      p.notifications
        .map((n) => {
          const d = new Date(n.schedule.at);
          return { at: d.getTime(), today: d.toDateString() === new Date().toDateString(), h: d.getHours(), m: d.getMinutes(), exact: n.isExactNotification };
        })
        .sort((a, b) => a.at - b.at),
    ),
  );

sh(`am force-stop ${PKG}`);
sh(`pm clear ${PKG}`); // this app's own dev package only
sh(`pm revoke ${PKG} android.permission.POST_NOTIFICATIONS`);
sh(`pm clear-permission-flags ${PKG} android.permission.POST_NOTIFICATIONS user-set user-fixed`);
sh('cmd notification set_dnd off');
await sleep(500);
sh(`am start -W -n ${PKG}/.MainActivity`);
let { browser, page } = await connect();
try {
  await page.getByRole('button', { name: /^(Skip the questions|Fragen überspringen)$/ }).click();
  await page.waitForSelector('.today', { timeout: 30000 });
  const L = (await page.evaluate(() => document.documentElement.lang)).startsWith('de') ? 'de' : 'en';
  const s = L === 'de' ? screensDe : screensEn;
  const r = s.reminder;
  metrics.locale = L;

  // ------------------------------------------------------------- journey day 8, card revealed
  await page.getByRole('button', { name: /(Reveal card|Karte enthüllen)/ }).click();
  await page.waitForSelector('#today-card-title', { timeout: 15000 });
  await idb(
    page,
    () =>
      new Promise((res, rej) => {
        const r = indexedDB.open('personal-oracle');
        r.onsuccess = () => {
          const db = r.result;
          const store = db.transaction('daily').objectStore('daily');
          const all = store.getAll();
          all.onsuccess = () => {
            const today = all.result[0];
            const tx = db.transaction('daily', 'readwrite');
            for (let k = 1; k <= 7; k++) {
              const d = new Date();
              d.setDate(d.getDate() - k);
              const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
              tx.objectStore('daily').put({ ...today, dateKey: key, revealedAt: new Date(`${key}T08:00:00`).toISOString(), note: '' });
            }
            tx.oncomplete = () => {
              db.close();
              res(true);
            };
            tx.onerror = () => rej(tx.error);
          };
        };
      }),
  );
  await page.reload();
  await page.waitForSelector('#today-card-title', { timeout: 30000 });

  // ------------------------------------------------------------- the offer, refused in Android
  const offer = page.locator('.reminder-offer');
  await offer.waitFor({ timeout: 15000 });
  await offer.scrollIntoViewIfNeeded();
  await sleep(600);
  shot('today-reminder-offer');
  expectThat('V07.2 offer on "Heute" at journey day 8 (first quiet day) after the card', (await offer.count()) === 1);
  expectThat('V07.2 no permission asked before the offer is answered', sh(`dumpsys package ${PKG}`).includes('POST_NOTIFICATIONS: granted=false'));
  await offer.getByRole('button', { name: r.yes }).click();
  await sleep(1200);
  shot('system-permission-dialog');
  expectThat('V07.2 "Yes" opens the system permission dialog', await tapSystem('com.android.permissioncontroller:id/permission_deny_button'));
  await page.waitForFunction(() => !document.querySelector('.reminder-offer'), null, { timeout: 10000 });
  await sleep(400);
  shot('offer-refused-toast');
  const afterNo = await settings(page);
  expectThat('V07.2 refused in Android: stored as off, offer gone', afterNo?.reminder?.on === false && afterNo.reminder.time === '09:00', JSON.stringify(afterNo?.reminder));
  expectThat('V07.2 refused: nothing planned', (await pending(page)).length === 0 && alarmCount() === 0);
  await page.reload();
  await page.waitForSelector('#today-card-title', { timeout: 30000 });
  await sleep(1500);
  expectThat('V07.2 answered offer does not come back (reload)', (await page.locator('.reminder-offer').count()) === 0);

  // ------------------------------------------------------------- settings: allowed, planned, new time, off
  await page.evaluate(() => (location.hash = '#/me/settings'));
  const section = page.locator('.reminder-setting');
  await section.waitFor({ timeout: 15000 });
  await section.scrollIntoViewIfNeeded();
  await page.getByRole('radio', { name: r.on, exact: true }).first().click();
  await sleep(1200);
  expectThat('V07.2 settings "On" asks Android again', await tapSystem('com.android.permissioncontroller:id/permission_allow_button'));
  await page.waitForFunction(() => document.querySelector('.reminder-setting [role="radio"][aria-checked="true"]')?.textContent?.match(/^(An|On)$/), null, { timeout: 10000 });
  await sleep(1500);
  let list = await pending(page);
  const first = list[0];
  expectThat(
    'V07.2 allowed: 14 inexact reminders planned from tomorrow at 09:00 device time (card of today drawn)',
    list.length === 14 && first && !first.today && list.every((n) => n.h === 9 && n.m === 0 && n.exact !== true),
    `${list.length} planned, first ${first ? `${first.h}:${String(first.m).padStart(2, '0')}, today ${first.today}` : '-'}`,
  );
  metrics.alarmsWhenOn = alarmCount();
  const channels = await page.evaluate(() => window.Capacitor.Plugins.LocalNotifications.listChannels().then((c) => c.channels));
  expectThat('V07.2 own channel "arcana-daily"', channels.some((c) => c.id === 'arcana-daily'), JSON.stringify(channels.map((c) => [c.id, c.name, c.importance])));
  expectThat('V07.2 no exact alarm access asked', !sh(`dumpsys package ${PKG}`).includes('SCHEDULE_EXACT_ALARM'));
  await page.locator('.reminder-setting input[type="time"]').fill('20:30');
  await sleep(1500);
  list = await pending(page);
  expectThat('V07.2 new time 20:30 plans the window again', list.length === 14 && list.every((n) => n.h === 20 && n.m === 30));
  shot('settings-reminder-on');
  await page.getByRole('radio', { name: r.off, exact: true }).first().click();
  await sleep(1200);
  expectThat('V07.2 switching off cancels at once', (await pending(page)).length === 0 && alarmCount() === 0, `alarms when on ${metrics.alarmsWhenOn}`);

  // ------------------------------------------------------------- share cards J1, J3, J5 on the device
  const exportMs = (format) =>
    page.evaluate(async (format) => {
      const t0 = performance.now();
      while (performance.now() - t0 < 15000) {
        const f = document.querySelector(`.share-page__preview--${format}[data-export-ms]`);
        if (f && f.querySelector('img')) return Number(f.getAttribute('data-export-ms'));
        await new Promise((r) => setTimeout(r, 50));
      }
      return -1;
    }, format);
  metrics.share = {};
  for (const route of ['share/day', 'share/angel/1111', 'share/symbol/eye', 'share/journey', 'share/ex-libris']) {
    await page.evaluate((h) => (location.hash = h), `#/${route}`);
    const story = await exportMs('story');
    await page.getByRole('radio', { name: s.share.feed }).click();
    const feed = await exportMs('feed');
    metrics.share[route] = { story, feed };
    expectThat(`V07.1 ${route}: export ≤ 1.5 s on the device`, story > 0 && feed > 0 && story <= 1500 && feed <= 1500, `story ${story} ms, post ${feed} ms`);
    if (route === 'share/day') shot('share-day-device');
  }

  // ------------------------------------------------------------- one real notification
  // Today's card is removed again so today's reminder is planned; the time is two minutes ahead.
  await idb(
    page,
    () =>
      new Promise((res) => {
        const d = new Date();
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        const r = indexedDB.open('personal-oracle');
        r.onsuccess = () => {
          const tx = r.result.transaction('daily', 'readwrite');
          tx.objectStore('daily').delete(key);
          tx.oncomplete = () => {
            r.result.close();
            res(true);
          };
        };
      }),
  );
  await page.evaluate(() => (location.hash = '#/me/settings'));
  await page.reload();
  await page.locator('.reminder-setting').waitFor({ timeout: 30000 });
  const at = new Date(Date.now() + 2 * 60_000 + 30_000);
  const hhmm = await page.evaluate((ms) => {
    const d = new Date(ms);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }, at.getTime());
  await page.locator('.reminder-setting input[type="time"]').fill(hhmm);
  await sleep(500);
  await page.getByRole('radio', { name: r.on, exact: true }).first().click();
  await sleep(1500);
  list = await pending(page);
  expectThat('V07.2 card not drawn yet: today is planned too', list.length === 14 && list[0]?.today === true, `first ${hhmm} device time`);
  sh('input keyevent KEYCODE_HOME');
  let shown = '';
  const t0 = Date.now();
  while (Date.now() - t0 < 8 * 60_000 && !shown) {
    await sleep(10_000);
    const dump = sh('dumpsys notification --noredact');
    const i = dump.indexOf(`pkg=${PKG}`);
    if (i >= 0) shown = dump.slice(i, i + 8000);
  }
  metrics.notificationDelayS = shown ? Math.round((Date.now() - at.getTime()) / 1000) : null;
  expectThat('V07.2 the reminder arrives as a notification (inexact)', Boolean(shown), shown ? `about ${metrics.notificationDelayS} s after the set minute` : 'not within 8 min');
  if (shown) {
    sh('cmd statusbar expand-notifications');
    await sleep(1500);
    shot('notification-shade');
    sh('cmd statusbar collapse');
    expectThat('V07.2 notification in its own channel with the calm text', shown.includes('arcana-daily') && shown.includes(r.notificationTitle), '');
  }
  // Back to a quiet state: reminder off, nothing planned.
  sh(`am start -W -n ${PKG}/.MainActivity`);
  await sleep(1500);
  await page.evaluate(() => (location.hash = '#/me/settings'));
  await page.locator('.reminder-setting').waitFor({ timeout: 30000 });
  await page.getByRole('radio', { name: r.off, exact: true }).first().click();
  await sleep(1000);
} catch (e) {
  note('script', 'FAIL', String(e).slice(0, 400));
  shot('failure');
} finally {
  await browser.close().catch(() => undefined);
  try {
    adb('forward', '--remove', `tcp:${PORT}`);
  } catch {
    /* gone */
  }
  writeFileSync(join(outDir, 'results.json'), JSON.stringify({ metrics, results }, null, 2));
  console.log(JSON.stringify(metrics, null, 1));
}
