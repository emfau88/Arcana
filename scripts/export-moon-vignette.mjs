// The vignette of the Grimoire chapter "Mond" (0.9.0 Bulk 4, S-99): a round cut of the moon gate
// (A34, public/world/bg-moon.webp) around its opening, with a waxing crescent drawn the way the
// app draws the moon. No new painting; the outside of the circle stays transparent like the
// other vignettes. Encoding uses the project's Playwright Chromium (canvas); nothing is downloaded.
// Usage: node scripts/export-moon-vignette.mjs [out = public/world/vignettes/moon.webp]
import { chromium } from '@playwright/test';
import { readFile, writeFile } from 'node:fs/promises';

const [, , out = 'public/world/vignettes/moon.webp'] = process.argv;
const SIZE = 320;
// the opening of the gate in the painting (S-98): centre x 0.497 W; the cut is 0.70 W wide around y 0.345 H
const CUT = { x: 0.497, y: 0.345, side: 0.7 };
const MOON = { y: 0.338, body: 0.418 * 0.449 };

const src = `data:image/webp;base64,${(await readFile('public/world/bg-moon.webp')).toString('base64')}`;
const browser = await chromium.launch();
const page = await browser.newPage();
const result = await page.evaluate(
  async ({ src, SIZE, CUT, MOON }) => {
    const img = new Image();
    img.src = src;
    await img.decode();
    const W = img.naturalWidth;
    const H = img.naturalHeight;
    const side = CUT.side * W;
    const scale = SIZE / side;
    const c = document.createElement('canvas');
    c.width = SIZE;
    c.height = SIZE;
    const g = c.getContext('2d');
    // the painting, cut as a circle with a soft edge
    g.save();
    g.beginPath();
    g.arc(SIZE / 2, SIZE / 2, SIZE / 2 - 3, 0, Math.PI * 2);
    g.clip();
    g.drawImage(img, CUT.x * W - side / 2, CUT.y * H - side / 2, side, side, 0, 0, SIZE, SIZE);
    g.restore();
    // a thin brass ring like the frames of the other vignettes
    g.beginPath();
    g.arc(SIZE / 2, SIZE / 2, SIZE / 2 - 3, 0, Math.PI * 2);
    g.strokeStyle = 'rgba(214, 178, 106, 0.85)';
    g.lineWidth = 2.5;
    g.stroke();
    // the moon: a waxing crescent, lit on the right, with earthshine, as MoonDisc draws it
    const r = (MOON.body * W * scale) / 2;
    const cx = SIZE / 2;
    const cy = SIZE / 2 + (MOON.y - CUT.y) * H * scale;
    const glow = g.createRadialGradient(cx, cy, r * 0.9, cx, cy, r * 1.7);
    glow.addColorStop(0, 'rgba(246, 230, 184, 0.22)');
    glow.addColorStop(1, 'rgba(246, 230, 184, 0)');
    g.fillStyle = glow;
    g.beginPath();
    g.arc(cx, cy, r * 1.7, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(120, 132, 178, 0.22)';
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fill();
    const f = 0.32;
    const k = Math.abs(1 - 2 * f) * r;
    const light = g.createRadialGradient(cx - r * 0.16, cy - r * 0.24, r * 0.1, cx, cy, r * 1.4);
    light.addColorStop(0, '#fff8e6');
    light.addColorStop(0.55, '#efe2c0');
    light.addColorStop(1, '#cbb98f');
    g.fillStyle = light;
    g.beginPath();
    g.ellipse(cx, cy, r, r, 0, -Math.PI / 2, Math.PI / 2, false); // the lit limb on the right
    g.ellipse(cx, cy, k, r, 0, Math.PI / 2, -Math.PI / 2, true); // the terminator, back to the top
    g.closePath();
    g.fill();
    return c.toDataURL('image/webp', 0.86);
  },
  { src, SIZE, CUT, MOON },
);
await browser.close();
const bytes = Buffer.from(result.split(',')[1], 'base64');
await writeFile(out, bytes);
console.log(JSON.stringify({ out, bytes: bytes.length, size: SIZE }));
