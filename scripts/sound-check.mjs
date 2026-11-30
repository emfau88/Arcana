// Counts the sounds the app really starts in the oracle flow (0.8.1, D-96).
// Usage: node --experimental-strip-types scripts/sound-check.mjs <baseUrl>
import { chromium } from '@playwright/test';
import { de } from '../src/i18n/de.ts';

const baseUrl = process.argv[2] ?? 'http://127.0.0.1:5181/';
const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width: 360, height: 804 }, isMobile: true, hasTouch: true, locale: 'de-DE' })).newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
await page.addInitScript(() => {
  window.__sounds = [];
  const start = AudioBufferSourceNode.prototype.start;
  AudioBufferSourceNode.prototype.start = function (...args) {
    window.__sounds.push({ seconds: Math.round((this.buffer?.duration ?? 0) * 100) / 100, rate: Math.round(this.playbackRate.value * 1000) / 1000 });
    return start.apply(this, args);
  };
});
const played = () => page.evaluate(() => window.__sounds.splice(0));

await page.goto(baseUrl);
await page.getByRole('button', { name: de.welcome.skipAll }).click();
await page.getByRole('link', { name: de.nav.oracle }).click();
await page.locator('.oracle__draw').click();
await page.waitForSelector('.spread');
await page.waitForTimeout(1500);
const laid = await played();
await page.locator('.spread button.ocard').first().click();
await page.waitForTimeout(600);
const turned = await played();

// Switched off under Ich › Einstellungen: the next card turns in silence.
await page.getByRole('link', { name: de.nav.profile }).click();
await page.getByRole('button', { name: de.profile.settings, exact: true }).click();
await page.getByRole('radiogroup', { name: de.profile.sounds }).getByRole('radio', { name: de.profile.hapticsOff }).click();
await page.getByRole('link', { name: de.nav.oracle }).click();
await page.locator('.spread button.ocard').first().click();
await page.waitForTimeout(600);
const silent = await played();
const state = await page.evaluate(() => new AudioContext().state);
await browser.close();

const ok = laid.length === 3 && laid.every((s) => s.seconds === 0.3) && turned.length === 1 && turned[0].seconds === 0.55 && silent.length === 0 && errors.length === 0;
console.log(JSON.stringify({ laid, turned, silentAfterSwitchingOff: silent, audioContext: state, errors, result: ok ? 'PASS' : 'FAIL' }, null, 2));
if (!ok) process.exitCode = 1;
