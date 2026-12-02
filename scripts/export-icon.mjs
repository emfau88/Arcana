// Exports the app icon, second version (A35 v2, D-108, S-107), from the picture the owner delivered.
// Usage: node scripts/export-icon.mjs <icon master> [--store <dir>]
//
// The picture is used whole and unchanged: the web icons, the legacy Android icons (square and round) and the
// store icon are the picture itself. The adaptive foreground holds the picture at two thirds of the layer, the
// part every launcher shows (72 of 108 dp); there the moons, the A and the lettering all lie inside the safe
// zone (66 dp). The margin, seen only while a launcher moves the layer, continues the picture's edge, softly
// blurred. The splash screen (Android 12+) shows the same layer in a circle of two thirds.
// Encoding uses the project's Playwright Chromium (canvas); nothing is downloaded.
import { chromium } from '@playwright/test';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const [, , iconMaster, ...rest] = process.argv;
if (!iconMaster) throw new Error('usage: node scripts/export-icon.mjs <icon master> [--store <dir>]');
const storeDir = rest.includes('--store') ? rest[rest.indexOf('--store') + 1] : '';

const browser = await chromium.launch();
const page = await browser.newPage();
const master = await readFile(iconMaster);
const mime = iconMaster.endsWith('.webp') ? 'image/webp' : iconMaster.endsWith('.png') ? 'image/png' : 'image/jpeg';
const src = `data:${mime};base64,${master.toString('base64')}`;
const report = [];

async function out(file, url) {
  const buf = Buffer.from(url.split(',')[1], 'base64');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, buf);
  report.push({ file: file.replace(/\\/g, '/'), kb: Math.round(buf.length / 102.4) / 10 });
}

/** kind: 'full' square · 'round' circle · 'foreground' adaptive layer (picture at two thirds, edge continued). */
const render = (size, kind) =>
  page.evaluate(
    async ({ src, size, kind }) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      const c = document.createElement('canvas');
      c.width = c.height = size;
      const ctx = c.getContext('2d');
      ctx.imageSmoothingQuality = 'high';
      if (kind === 'foreground') {
        const s = (size * 2) / 3;
        const o = (size - s) / 2;
        const W = img.naturalWidth;
        const H = img.naturalHeight;
        // Margin: the outermost row or column of the picture stretched outwards, corners from the corner pixel, blurred.
        const m = document.createElement('canvas');
        m.width = m.height = size;
        const mc = m.getContext('2d');
        const parts = [
          [0, 0, W, 1, o, 0, s, o],
          [0, H - 1, W, 1, o, o + s, s, o],
          [0, 0, 1, H, 0, o, o, s],
          [W - 1, 0, 1, H, o + s, o, o, s],
          [0, 0, 1, 1, 0, 0, o, o],
          [W - 1, 0, 1, 1, o + s, 0, o, o],
          [0, H - 1, 1, 1, 0, o + s, o, o],
          [W - 1, H - 1, 1, 1, o + s, o + s, o, o],
        ];
        for (const p of parts) mc.drawImage(img, ...p);
        mc.drawImage(img, o, o, s, s);
        ctx.drawImage(m, 0, 0); // opaque under the blur, which thins out at the canvas edge
        ctx.filter = `blur(${Math.max(1, Math.round(size / 54))}px)`;
        ctx.drawImage(m, 0, 0);
        ctx.filter = 'none';
        ctx.drawImage(img, o, o, s, s);
      } else {
        if (kind === 'round') {
          ctx.beginPath();
          ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
          ctx.clip();
        }
        ctx.drawImage(img, 0, 0, size, size);
      }
      return c.toDataURL('image/png');
    },
    { src, size, kind },
  );

await out('public/icons/icon-192.png', await render(192, 'full'));
await out('public/icons/icon-64.png', await render(64, 'round'));
if (storeDir) await out(join(storeDir, 'store-icon-512-v2.png'), await render(512, 'full'));
const res = 'android/app/src/main/res';
for (const [d, k] of Object.entries({ mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 })) {
  await out(`${res}/mipmap-${d}/ic_launcher.png`, await render(48 * k, 'full'));
  await out(`${res}/mipmap-${d}/ic_launcher_round.png`, await render(48 * k, 'round'));
  await out(`${res}/mipmap-${d}/ic_launcher_foreground.png`, await render(108 * k, 'foreground'));
}
await browser.close();

await mkdir('art/icon-v2', { recursive: true });
await writeFile('art/icon-v2/SHA256SUMS-master', `${createHash('sha256').update(master).digest('hex')}  ${iconMaster.split(/[\\/]/).pop()}\n`);
await writeFile(
  'art/icon-v2/export-report.json',
  JSON.stringify({ files: report.map((r) => (r.file.startsWith(storeDir) && storeDir ? { ...r, file: `store-out/${r.file.split('/').pop()}` } : r)) }, null, 2) + '\n',
);
console.log(report.map((r) => `${r.file}  ${r.kb} kB`).join('\n'));
