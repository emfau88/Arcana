// German store feature graphic (D-121, S-119): takes the delivered graphic with English text,
// replaces only the bright text pixels by the surrounding painting and sets the German text.
// Usage: node scripts/store-feature-de.mjs <source.png> <out.png> [background-only.png]
import { readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
const [, , src, out] = process.argv;
const data = readFileSync(src).toString('base64');

const html = `<!doctype html><meta charset="utf-8"><style>
html,body{margin:0;background:#000}
#w{position:relative;width:1024px;height:500px;overflow:hidden}
canvas{position:absolute;inset:0}
.t{position:absolute;font-family:'Palatino Linotype','Book Antiqua',Palatino,serif;text-align:center}
.gold{background:linear-gradient(180deg,#fff6cf 0%,#ffe08a 45%,#e9b24f 100%);-webkit-background-clip:text;background-clip:text;color:transparent;
 filter:drop-shadow(0 0 6px rgba(255,190,90,.55)) drop-shadow(0 0 16px rgba(255,170,60,.35))}
#h{left:40px;width:440px;top:194px;font-size:43px;line-height:47px;font-weight:700;font-style:italic;letter-spacing:.2px}
#s{left:30px;width:460px;top:299px;font-size:20.5px;color:#f4ecff;letter-spacing:.3px;text-shadow:0 0 8px rgba(190,150,255,.45)}
.l{top:410px;width:130px;font-size:17.5px;color:#f1e9fb;text-shadow:0 0 6px rgba(190,150,255,.4)}
</style><div id="w"><canvas id="c" width="1024" height="500"></canvas>
<div id="h" class="t gold">Entdecke, was die<br>Karten zeigen.</div>
<div id="s" class="t">Tägliches Tarot · Persönliche Archetypen</div>
<div class="t l" style="left:56px">Einsicht</div>
<div class="t l" style="left:175px">Orientierung</div>
<div class="t l" style="left:297px">Wachstum</div>
</div>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1024, height: 500 }, deviceScaleFactor: 1 });
await page.setContent(html);
await page.evaluate(async (b64) => {
  const img = new Image();
  img.src = 'data:image/png;base64,' + b64;
  await img.decode();
  const c = document.getElementById('c');
  const g = c.getContext('2d');
  g.drawImage(img, 0, 0, 1024, 500);
  const id = g.getImageData(0, 0, 1024, 500);
  const d = id.data;
  const px = (x, y) => { const i = (y * 1024 + x) * 4; return [d[i], d[i + 1], d[i + 2]]; };
  // Border colour, averaged over a small window outside the region (keeps stars from streaking).
  const avg = (x, y, dx, dy) => {
    const a = [0, 0, 0]; let n = 0;
    for (let k = -9; k <= 9; k++) for (let o = 0; o < 4; o++) {
      const xx = Math.min(1023, Math.max(0, x + (dx ? o * dx : k)));
      const yy = Math.min(499, Math.max(0, y + (dy ? o * dy : k)));
      const p = px(xx, yy); a[0] += p[0]; a[1] += p[1]; a[2] += p[2]; n++;
    }
    return a.map((v) => v / n);
  };
  let seed = 7; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  function fill(x0, y0, x1, y1, feather) {
    const w = x1 - x0, h = y1 - y0;
    const T = [], B = [], L = [], R = [];
    for (let x = 0; x <= w; x++) { T.push(avg(x0 + x, y0, 0, -1)); B.push(avg(x0 + x, y1, 0, 1)); }
    for (let y = 0; y <= h; y++) { L.push(avg(x0, y0 + y, -1, 0)); R.push(avg(x1, y0 + y, 1, 0)); }
    const cTL = T[0].map((v, i) => (v + L[0][i]) / 2), cTR = T[w].map((v, i) => (v + R[0][i]) / 2);
    const cBL = B[0].map((v, i) => (v + L[h][i]) / 2), cBR = B[w].map((v, i) => (v + R[h][i]) / 2);
    // Only the bright text pixels (and their glow) are replaced; the painting between the
    // letters stays. Start from the smooth patch, then let the surroundings diffuse in.
    const W = w + 1, H = h + 1;
    const mask = new Uint8Array(W * H);
    const lum = (r, g2, b2) => 0.3 * r + 0.59 * g2 + 0.11 * b2;
    const base = new Float32Array(W * H * 3);
    for (let y = 0; y <= h; y++) for (let x = 0; x <= w; x++) {
      const u = x / w, v = y / h;
      const i = ((y0 + y) * 1024 + x0 + x) * 4;
      const c = [0, 0, 0];
      for (let k = 0; k < 3; k++) {
        c[k] = (1 - v) * T[x][k] + v * B[x][k] + (1 - u) * L[y][k] + u * R[y][k]
          - ((1 - u) * (1 - v) * cTL[k] + u * (1 - v) * cTR[k] + (1 - u) * v * cBL[k] + u * v * cBR[k]);
        base[(y * W + x) * 3 + k] = c[k];
      }
      if (lum(d[i], d[i + 1], d[i + 2]) > lum(c[0], c[1], c[2]) + feather) mask[y * W + x] = 1;
    }
    // Grow the mask so the glow goes too.
    for (let pass = 0; pass < 5; pass++) {
      const m2 = mask.slice();
      for (let y = 1; y < h; y++) for (let x = 1; x < w; x++)
        if (!mask[y * W + x] && (mask[y * W + x - 1] || mask[y * W + x + 1] || mask[(y - 1) * W + x] || mask[(y + 1) * W + x])) m2[y * W + x] = 1;
      mask.set(m2);
    }
    const buf = new Float32Array(W * H * 3);
    for (let y = 0; y <= h; y++) for (let x = 0; x <= w; x++) {
      const i = ((y0 + y) * 1024 + x0 + x) * 4, j = (y * W + x) * 3;
      for (let k = 0; k < 3; k++) buf[j + k] = mask[y * W + x] ? base[j + k] : d[i + k];
    }
    for (let it = 0; it < 500; it++)
      for (let y = 1; y < h; y++) for (let x = 1; x < w; x++) {
        if (!mask[y * W + x]) continue;
        const j = (y * W + x) * 3;
        for (let k = 0; k < 3; k++) buf[j + k] = (buf[j - 3 + k] + buf[j + 3 + k] + buf[j - W * 3 + k] + buf[j + W * 3 + k]) / 4;
      }
    for (let y = 1; y < h; y++) for (let x = 1; x < w; x++) {
      if (!mask[y * W + x]) continue;
      const i = ((y0 + y) * 1024 + x0 + x) * 4, j = (y * W + x) * 3;
      const n = (rnd() - 0.5) * 5;
      for (let k = 0; k < 3; k++) d[i + k] = buf[j + k] + n;
    }
  }
  fill(52, 190, 450, 338, 12);
  fill(84, 404, 152, 440, 12);
  fill(190, 404, 290, 440, 12);
  fill(318, 404, 404, 440, 12);
  g.putImageData(id, 0, 0);
  await document.fonts.ready;
}, data);
await page.locator('#w').screenshot({ path: out });
if (process.argv[4]) { // background only, to judge the fill
  await page.addStyleTag({ content: '.t{display:none}' });
  await page.locator('#w').screenshot({ path: process.argv[4] });
}
await browser.close();
console.log('ok');
