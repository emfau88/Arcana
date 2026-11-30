// Exports bulk B8 (ASSET_REQUESTS A35 app icon, A36 archetype seals) from the delivered masters.
// Usage: node scripts/export-b8.mjs <icon master> <seal sheet> [--android] [--store <dir>]
//
// A35: the square icon as it is for the web icons and the store icon; for Android the legacy icon
// (square and round) and the adaptive foreground. The foreground is the same picture set a little
// smaller (72 %) on a soft, blurred copy of itself, so the star and its ring of moons stay inside the safe
// zone (66 of 108 dp) whatever shape the launcher cuts. No retouch of the motif.
// A36: the sheet has eight round seals on white or transparent ground in a 4 × 2 grid. Each seal is found by its own
// bounds, cut as a circle (the white around it becomes transparent) and saved at 256 × 256.
// Encoding uses the project's Playwright Chromium (canvas); nothing is downloaded.
import { chromium } from '@playwright/test';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const [, , iconMaster, sealSheet, ...rest] = process.argv;
if (!iconMaster || !sealSheet) throw new Error('usage: node scripts/export-b8.mjs <icon master> <seal sheet> [--android] [--store <dir>]');
const withAndroid = rest.includes('--android');
const storeDir = rest.includes('--store') ? rest[rest.indexOf('--store') + 1] : '';
const SEALS = ['seeker', 'guardian', 'visionary', 'alchemist', 'wanderer', 'creator', 'sage', 'renewer'];

const browser = await chromium.launch();
const page = await browser.newPage();
const mime = (f) => (f.endsWith('.webp') ? 'image/webp' : f.endsWith('.jpg') || f.endsWith('.jpeg') ? 'image/jpeg' : 'image/png');
const dataUrl = async (f) => `data:${mime(f)};base64,${(await readFile(f)).toString('base64')}`;
const report = [];
const sums = [];
for (const f of [iconMaster, sealSheet]) sums.push(`${createHash('sha256').update(await readFile(f)).digest('hex')}  ${f.split(/[\\/]/).pop()}`);

async function out(file, url) {
  const buf = Buffer.from(url.split(',')[1], 'base64');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, buf);
  report.push({ file: file.replace(/\\/g, '/'), kb: Math.round(buf.length / 102.4) / 10 });
}

/* ------------------------------------------------------------------ A35 */

const icon = await dataUrl(iconMaster);
/** kind: 'full' square · 'round' circle · 'foreground' adaptive layer (motif inside the safe zone). */
const renderIcon = (size, kind, type = 'image/png', q) =>
  page.evaluate(
    async ({ src, size, kind, type, q }) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      const c = document.createElement('canvas');
      c.width = c.height = size;
      const ctx = c.getContext('2d');
      ctx.imageSmoothingQuality = 'high';
      if (kind === 'foreground') {
        ctx.filter = `blur(${Math.round(size / 9)}px)`;
        ctx.drawImage(img, -size * 0.2, -size * 0.2, size * 1.4, size * 1.4);
        ctx.filter = 'none';
        // The picture at 72 %: the ring of moons spans 81 % of the master and must stay inside the
        // safe zone (61 % of the layer). Its edge fades into the backdrop.
        const s = size * 0.72;
        const layer = document.createElement('canvas');
        layer.width = layer.height = size;
        const l = layer.getContext('2d');
        l.imageSmoothingQuality = 'high';
        l.drawImage(img, (size - s) / 2, (size - s) / 2, s, s);
        const g = l.createRadialGradient(size / 2, size / 2, s * 0.44, size / 2, size / 2, s * 0.5);
        g.addColorStop(0, 'rgba(0,0,0,1)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        l.globalCompositeOperation = 'destination-in';
        l.fillStyle = g;
        l.fillRect(0, 0, size, size);
        ctx.drawImage(layer, 0, 0);
      } else {
        if (kind === 'round') {
          ctx.beginPath();
          ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
          ctx.clip();
        }
        ctx.drawImage(img, 0, 0, size, size);
      }
      return c.toDataURL(type, q);
    },
    { src: icon, size, kind, type, q },
  );

await out('public/icons/icon-192.png', await renderIcon(192, 'full'));
await out('public/icons/icon-64.png', await renderIcon(64, 'round'));
if (storeDir) await out(join(storeDir, 'store-icon-512.png'), await renderIcon(512, 'full'));
if (withAndroid) {
  const res = 'android/app/src/main/res';
  for (const [d, k] of Object.entries({ mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 })) {
    await out(`${res}/mipmap-${d}/ic_launcher.png`, await renderIcon(48 * k, 'full'));
    await out(`${res}/mipmap-${d}/ic_launcher_round.png`, await renderIcon(48 * k, 'round'));
    await out(`${res}/mipmap-${d}/ic_launcher_foreground.png`, await renderIcon(108 * k, 'foreground'));
  }
}

/* ------------------------------------------------------------------ A36 */

const sheet = await dataUrl(sealSheet);
const seals = await page.evaluate(
  async ({ src, n }) => {
    const img = new Image();
    img.src = src;
    await img.decode();
    const c = document.createElement('canvas');
    c.width = img.naturalWidth;
    c.height = img.naturalHeight;
    const ctx = c.getContext('2d');
    ctx.drawImage(img, 0, 0);
    const { data, width, height } = ctx.getImageData(0, 0, c.width, c.height);
    const ink = (x, y) => {
      const p = (y * width + x) * 4;
      // Part of a seal: opaque and clearly darker than paper (the sheet may be white or transparent).
      return data[p + 3] > 60 && Math.min(data[p], data[p + 1], data[p + 2]) < 200;
    };
    // The seals do not sit exactly in the cells of the grid: each row is split where columns are empty.
    const boxes = [];
    for (let row = 0; row < 2; row++) {
      const ya = Math.floor((row * height) / 2);
      const yb = Math.floor(((row + 1) * height) / 2);
      const runs = [];
      let open = -1;
      for (let x = 0; x <= width; x++) {
        let any = false;
        if (x < width) for (let y = ya; y < yb; y++) if (ink(x, y)) { any = true; break; }
        if (any && open < 0) open = x;
        if (!any && open >= 0) { if (x - open > 40) runs.push([open, x - 1]); open = -1; }
      }
      for (const [x0, x1] of runs) {
        let y0 = Infinity, y1 = -1;
        for (let y = ya; y < yb; y++) for (let x = x0; x <= x1; x++) if (ink(x, y)) { if (y < y0) y0 = y; if (y > y1) y1 = y; break; }
        boxes.push([x0, y0, x1, y1]);
      }
    }
    if (boxes.length !== n) throw new Error('expected ' + n + ' seals, found ' + boxes.length);
    const out = [];
    for (let i = 0; i < n; i++) {
      const [x0, y0, x1, y1] = boxes[i];
      const r = Math.min(x1 - x0, y1 - y0) / 2;
      const cx = (x0 + x1) / 2;
      const cy = (y0 + y1) / 2;
      const o = document.createElement('canvas');
      o.width = o.height = 256;
      const k = o.getContext('2d');
      k.imageSmoothingQuality = 'high';
      // One pixel inside the rim, so no white fringe of the paper is left.
      k.beginPath();
      k.arc(128, 128, 127, 0, Math.PI * 2);
      k.clip();
      const rr = r - 2;
      k.drawImage(c, cx - rr, cy - rr, rr * 2, rr * 2, 0, 0, 256, 256);
      out.push({ url: o.toDataURL('image/webp', 0.9), box: [x0, y0, x1 - x0 + 1, y1 - y0 + 1], roundness: Math.round(((x1 - x0) / (y1 - y0)) * 1000) / 1000 });
    }
    return out;
  },
  { src: sheet, n: SEALS.length },
);
const checks = [];
for (const [i, id] of SEALS.entries()) {
  await out(`public/archetypes/sigils/${id}.webp`, seals[i].url);
  checks.push({ id, box: seals[i].box, roundness: seals[i].roundness });
}

await browser.close();
await mkdir('art/b8', { recursive: true });
await writeFile('art/b8/SHA256SUMS-masters', `${sums.join('\n')}\n`);
await writeFile('art/b8/export-report.json', `${JSON.stringify({ files: report, seals: checks }, null, 2)}\n`);
for (const r of report) console.log(`${String(r.kb).padStart(7)} kB  ${r.file}`);
console.log(JSON.stringify(checks));
