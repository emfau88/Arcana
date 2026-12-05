/**
 * Canvas renderer for share cards (V04.7; J4 since V06.6; J1, J3 and J5 since V07.1). Local only:
 * the fonts are the app's own bundled files (loaded through document.fonts before drawing), the
 * portrait, card art and symbol pictures are local assets. No network.
 */
import { cardArtSrc, portraitSrc, symbolPictureSrc } from '../content/assets.ts';
import type { LexiconSymbolId } from '../content/symbols.ts';
import {
  CARD_COLORS,
  layoutArchetypeCard,
  layoutDayCard,
  layoutLifeNumberCard,
  layoutRecordCard,
  layoutSignCard,
  recordView,
  type Box,
  type CardFaceSign,
  type CardFaceText,
  type CardLayout,
  type DayCardLayout,
  type NumberCardLayout,
  type RecordCardLayout,
  type SignCardLayout,
  type TextBlock,
} from './layout.ts';
import liningDigitsUrl from './arcana-lining-digits.woff2?url';
import { PHASE_LOOK } from '../features/moon/moon-shape.ts';
import { moonPictureSrc } from './moon-picture.ts';
import { SUIT_PATHS } from '../ui/suit-paths.ts';
import { SHARE_SIZE, type ArchetypeShareModel, type DayCardShareModel, type ExLibrisShareModel, type JourneyShareModel, type LifeNumberShareModel, type MoonShareModel, type ShareFormat, type SignShareModel } from './model.ts';

/*
 * Lining digits for the share cards (V07.1): the ten digits of Cormorant Garamond with its lining
 * figures as default (scripts/lining-digits.py, SIL OFL 1.1). A canvas cannot switch figures with
 * font-variant-numeric; listed first in a canvas font, this face supplies 0-9 and Cormorant Garamond
 * the rest. Registered here when a card is drawn, not as @font-face in a stylesheet: the share
 * stylesheet is preloaded while "Heute" settles, and a new font face there made Chrome count the
 * world painting as a fresh paint about 300 ms later, which moved LCP (QG-V07).
 */
let liningDigits: Promise<void> | null = null;
function registerLiningDigits(): Promise<void> {
  liningDigits ??= (async () => {
    if (typeof FontFace === 'undefined') return;
    const face = new FontFace('Arcana Lining Digits', `url(${liningDigitsUrl}) format('woff2-variations')`, {
      style: 'normal',
      weight: '300 700',
      unicodeRange: 'U+0030-0039',
      display: 'swap',
    });
    document.fonts.add(face);
    await face.load();
  })().catch(() => undefined);
  return liningDigits;
}

/** Waits for the card fonts; on failure the system fallback is used rather than blocking. */
export async function loadCardFonts(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) return;
  await registerLiningDigits();
  await Promise.all(
    [
      ['600 92px "Cormorant Garamond Variable"'],
      ['italic 500 46px "Cormorant Garamond Variable"'],
      ['400 33px "Manrope Variable"'],
      ['600 28px "Manrope Variable"'],
      // Loaded only for the digits it covers (unicode-range), so the sample text must hold some.
      ['600 92px "Arcana Lining Digits"', '0123456789'],
    ].map(([f, text]) => document.fonts.load(f!, text).catch(() => [])),
  );
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Image could not be loaded: ${src}`));
    img.src = src;
  });
}

function roundRect(ctx: CanvasRenderingContext2D, b: Box, r: number): void {
  ctx.beginPath();
  ctx.roundRect(b.x, b.y, b.width, b.height, r);
}

type Ctx2D = CanvasRenderingContext2D & { fontVariantNumeric?: string; fontVariantCaps?: string; letterSpacing?: string };

function drawText(ctx: CanvasRenderingContext2D, t: TextBlock): void {
  ctx.font = t.font;
  ctx.fillStyle = t.color;
  ctx.textAlign = t.align;
  ctx.textBaseline = 'alphabetic';
  // Lining figures ("Reisetag 12"): the display face has old-style figures by default.
  if ('fontVariantNumeric' in ctx) (ctx as Ctx2D).fontVariantNumeric = 'lining-nums';
  for (const l of t.lines) ctx.fillText(l.text, l.x, l.y);
}

/** Four-pointed star, the app's emblem. */
function emblem(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number): void {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI / 4) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.32;
    ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
  }
  ctx.closePath();
  ctx.fill();
}

/** Night gradient and the thin brass frame, the same on every card. */
function drawGround(ctx: CanvasRenderingContext2D, width: number, height: number): void {
  const bg = ctx.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0, CARD_COLORS.backgroundTop);
  bg.addColorStop(1, CARD_COLORS.backgroundBottom);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = CARD_COLORS.frame;
  ctx.lineWidth = 3;
  roundRect(ctx, { x: 28, y: 28, width: width - 56, height: height - 56 }, 26);
  ctx.stroke();
}

function drawBrand(ctx: CanvasRenderingContext2D, brand: CardLayout['brand']): void {
  ctx.fillStyle = CARD_COLORS.accent;
  emblem(ctx, brand.emblem.cx, brand.emblem.cy, brand.emblem.r);
  ctx.font = brand.font;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const letterSpacing = 'letterSpacing' in ctx ? '0.25em' : null;
  if (letterSpacing) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = letterSpacing;
  ctx.fillText(brand.text, brand.emblem.cx + brand.emblem.r * 2, brand.emblem.cy + 1);
  if (letterSpacing) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '0px';
}

export function drawArchetypeCard(ctx: CanvasRenderingContext2D, l: CardLayout, portrait: CanvasImageSource | null): void {
  drawGround(ctx, l.width, l.height);

  if (portrait) {
    ctx.save();
    roundRect(ctx, l.portrait, 22);
    ctx.clip();
    ctx.drawImage(portrait, l.portrait.x, l.portrait.y, l.portrait.width, l.portrait.height);
    ctx.restore();
  }
  ctx.strokeStyle = CARD_COLORS.accent;
  ctx.lineWidth = 2;
  roundRect(ctx, l.portrait, 22);
  ctx.stroke();

  ctx.fillStyle = CARD_COLORS.panel;
  roundRect(ctx, l.panel, 20);
  ctx.fill();

  drawText(ctx, l.name);
  drawText(ctx, l.essence);
  ctx.fillStyle = CARD_COLORS.accent;
  for (const b of l.bullets) emblem(ctx, b.x, b.y, b.r * 1.6);
  for (const s of l.strengths) drawText(ctx, s);
  drawBrand(ctx, l.brand);
}

/**
 * The medallion of the app (ui/Medallion.tsx) drawn on canvas: outer ring, dotted inner ring and
 * eight small diamonds, on a dark disc so the numeral never depends on the gradient.
 */
function drawMedallion(ctx: CanvasRenderingContext2D, m: { cx: number; cy: number; r: number }): void {
  const k = m.r / 50;
  const at = (x: number, y: number, deg: number): [number, number] => {
    const a = (deg * Math.PI) / 180;
    const dx = (x - 50) * k;
    const dy = (y - 50) * k;
    return [m.cx + dx * Math.cos(a) - dy * Math.sin(a), m.cy + dx * Math.sin(a) + dy * Math.cos(a)];
  };
  ctx.fillStyle = CARD_COLORS.panel;
  ctx.beginPath();
  ctx.arc(m.cx, m.cy, 46 * k, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = CARD_COLORS.accent;
  ctx.lineWidth = 1.4 * k;
  ctx.beginPath();
  ctx.arc(m.cx, m.cy, 46 * k, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([1.5 * k, 3.5 * k]);
  ctx.beginPath();
  ctx.arc(m.cx, m.cy, 39 * k, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = CARD_COLORS.accent;
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    for (const [x, y] of [
      [50, 2.5],
      [51.6, 6.6],
      [50, 8.5],
      [48.4, 6.6],
    ] as const)
      ctx.lineTo(...at(x, y, i * 45));
    ctx.closePath();
    ctx.fill();
  }
}

export function drawLifeNumberCard(ctx: CanvasRenderingContext2D, l: NumberCardLayout): void {
  drawGround(ctx, l.width, l.height);
  drawMedallion(ctx, l.medallion);
  ctx.font = l.numeral.font;
  ctx.fillStyle = CARD_COLORS.name;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  // Lining figures where the canvas supports them (the display face has old-style figures by default).
  if ('fontVariantNumeric' in ctx) (ctx as CanvasRenderingContext2D & { fontVariantNumeric: string }).fontVariantNumeric = 'lining-nums';
  ctx.fillText(l.numeral.text, l.numeral.x, l.numeral.y);
  ctx.fillStyle = CARD_COLORS.panel;
  roundRect(ctx, l.panel, 20);
  ctx.fill();
  drawText(ctx, l.label);
  drawText(ctx, l.name);
  drawText(ctx, l.essence);
  drawBrand(ctx, l.brand);
}

/** Digits on the medallion in lining figures where the canvas supports them. */
function drawNumeral(ctx: CanvasRenderingContext2D, n: { text: string; font: string; x: number; y: number }): void {
  ctx.font = n.font;
  ctx.fillStyle = CARD_COLORS.name;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if ('fontVariantNumeric' in ctx) (ctx as CanvasRenderingContext2D & { fontVariantNumeric: string }).fontVariantNumeric = 'lining-nums';
  ctx.fillText(n.text, n.x, n.y);
}

/** Numeral and title in the card frame, in the colour and glow of the app's card (ui/card.css). */
function drawFaceText(ctx: CanvasRenderingContext2D, f: CardFaceText, smallCaps: boolean): void {
  const c = ctx as Ctx2D;
  ctx.save();
  ctx.font = f.font;
  ctx.fillStyle = '#efd9a4';
  ctx.shadowColor = 'rgba(239, 217, 164, 0.35)';
  ctx.shadowBlur = 6;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if ('letterSpacing' in c) c.letterSpacing = `${f.spacing}em`;
  if (smallCaps && 'fontVariantCaps' in c) c.fontVariantCaps = 'all-small-caps';
  if ('fontVariantNumeric' in c) c.fontVariantNumeric = 'lining-nums';
  ctx.fillText(f.text, f.x, f.y, f.maxWidth);
  ctx.restore();
}

/**
 * A minor's medallion (KA7, E25): its number and the sign of its suit side by side, centred on the
 * medallion; a court card shows the sign alone. Colour and glow as the numeral of a major.
 */
function drawMinorNumeral(ctx: CanvasRenderingContext2D, n: CardFaceText, sign: CardFaceSign): void {
  ctx.save();
  ctx.font = n.font;
  const c = ctx as Ctx2D;
  if ('fontVariantNumeric' in c) c.fontVariantNumeric = 'lining-nums';
  const textWidth = n.text ? ctx.measureText(n.text).width : 0;
  const left = n.x - (textWidth + sign.gap + sign.size) / 2;
  ctx.fillStyle = '#efd9a4';
  ctx.strokeStyle = '#efd9a4';
  ctx.shadowColor = 'rgba(239, 217, 164, 0.35)';
  ctx.shadowBlur = 6;
  if (n.text) {
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(n.text, left, n.y);
  }
  ctx.translate(left + textWidth + sign.gap, n.y - sign.size / 2);
  ctx.scale(sign.size / 24, sign.size / 24);
  ctx.lineWidth = 1.7;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const d of SUIT_PATHS[sign.suit]) ctx.stroke(new Path2D(d));
  ctx.restore();
}

export function drawDayCard(ctx: CanvasRenderingContext2D, l: DayCardLayout, art: CanvasImageSource | null): void {
  drawGround(ctx, l.width, l.height);
  if (art) {
    ctx.save();
    roundRect(ctx, l.art, 18);
    ctx.clip();
    ctx.drawImage(art, l.art.x, l.art.y, l.art.width, l.art.height);
    ctx.restore();
    // The art carries no text: numeral and title come from the content, as on the screens.
    if (l.face.sign) drawMinorNumeral(ctx, l.face.numeral, l.face.sign);
    else drawFaceText(ctx, l.face.numeral, false);
    drawFaceText(ctx, l.face.title, true);
  }
  ctx.strokeStyle = CARD_COLORS.accent;
  ctx.lineWidth = 2;
  roundRect(ctx, l.art, 18);
  ctx.stroke();
  ctx.fillStyle = CARD_COLORS.panel;
  roundRect(ctx, l.panel, 20);
  ctx.fill();
  drawText(ctx, l.label);
  drawText(ctx, l.name);
  drawText(ctx, l.keywords);
  drawText(ctx, l.essence);
  drawBrand(ctx, l.brand);
}

export function drawSignCard(ctx: CanvasRenderingContext2D, l: SignCardLayout, picture: CanvasImageSource | null): void {
  drawGround(ctx, l.width, l.height);
  drawMedallion(ctx, l.medallion);
  if (l.numeral) drawNumeral(ctx, l.numeral);
  if (l.picture && picture) ctx.drawImage(picture, l.picture.x, l.picture.y, l.picture.width, l.picture.height);
  ctx.fillStyle = CARD_COLORS.panel;
  roundRect(ctx, l.panel, 20);
  ctx.fill();
  drawText(ctx, l.label);
  drawText(ctx, l.name);
  drawText(ctx, l.meaning);
  drawText(ctx, l.question);
  drawBrand(ctx, l.brand);
}

export function drawRecordCard(ctx: CanvasRenderingContext2D, l: RecordCardLayout, picture: CanvasImageSource | null): void {
  drawGround(ctx, l.width, l.height);
  drawMedallion(ctx, l.medallion);
  if (l.picture && picture) ctx.drawImage(picture, l.picture.x, l.picture.y, l.picture.width, l.picture.height);
  else {
    // Without the personal symbol (before journey day 10) the emblem of the app stands in the ring.
    ctx.fillStyle = CARD_COLORS.accent;
    emblem(ctx, l.medallion.cx, l.medallion.cy, l.medallion.r * 0.42);
  }
  ctx.fillStyle = CARD_COLORS.panel;
  roundRect(ctx, l.panel, 20);
  ctx.fill();
  drawText(ctx, l.eyebrow);
  drawText(ctx, l.title);
  for (const r of l.rows) {
    drawText(ctx, r.label);
    drawText(ctx, r.value);
  }
  drawBrand(ctx, l.brand);
}

export interface RenderResult<L = CardLayout> {
  blob: Blob;
  layout: L;
  /** Milliseconds from start to the finished PNG (budget 1500 ms on the reference emulator). */
  ms: number;
}

/** Renders the archetype card to a PNG blob. */
export async function renderArchetypeCard(model: ArchetypeShareModel, format: ShareFormat, canvas: HTMLCanvasElement = document.createElement('canvas')): Promise<RenderResult> {
  const t0 = performance.now();
  // Large portrait (1024 × 1536 master, never upscaled on the card: S-08).
  const [img] = await Promise.all([loadImage(portraitSrc(model.archetypeId, 1024)).catch(() => null), loadCardFonts()]);
  const { width, height } = SHARE_SIZE[format];
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D is not available');
  const layout = layoutArchetypeCard(model, format, (text, font) => {
    ctx.font = font;
    return ctx.measureText(text).width;
  });
  drawArchetypeCard(ctx, layout, img);
  const blob = await encodePng(canvas);
  return { blob, layout, ms: Math.round(performance.now() - t0) };
}

/** Renders the life path number card (J4) to a PNG blob. No image: medallion and texts only. */
export async function renderLifeNumberCard(model: LifeNumberShareModel, format: ShareFormat, canvas: HTMLCanvasElement = document.createElement('canvas')): Promise<RenderResult<NumberCardLayout>> {
  const t0 = performance.now();
  await loadCardFonts();
  const { width, height } = SHARE_SIZE[format];
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D is not available');
  const layout = layoutLifeNumberCard(model, format, (text, font) => {
    ctx.font = font;
    return ctx.measureText(text).width;
  });
  drawLifeNumberCard(ctx, layout);
  const blob = await encodePng(canvas);
  return { blob, layout, ms: Math.round(performance.now() - t0) };
}

/** Canvas, fonts and pictures for one card; `draw` gets the context and the loaded pictures. */
async function renderCard<L>(
  format: ShareFormat,
  canvas: HTMLCanvasElement,
  picture: string | null,
  layout: (measure: (text: string, font: string) => number) => L,
  draw: (ctx: CanvasRenderingContext2D, layout: L, img: HTMLImageElement | null) => void,
): Promise<RenderResult<L>> {
  const t0 = performance.now();
  const [img] = await Promise.all([picture ? loadImage(picture).catch(() => null) : Promise.resolve(null), loadCardFonts()]);
  const { width, height } = SHARE_SIZE[format];
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D is not available');
  const l = layout((text, font) => {
    ctx.font = font;
    return ctx.measureText(text).width;
  });
  draw(ctx, l, img);
  const blob = await encodePng(canvas);
  return { blob, layout: l, ms: Math.round(performance.now() - t0) };
}

/** J1 daily card: the card art (720 px master, never upscaled) and the texts of the card. */
export function renderDayCard(model: DayCardShareModel, format: ShareFormat, canvas: HTMLCanvasElement = document.createElement('canvas')): Promise<RenderResult<DayCardLayout>> {
  return renderCard(format, canvas, cardArtSrc(model.assetId), (m) => layoutDayCard(model, format, m), drawDayCard);
}

/** J3 angel number (digits in the medallion) or symbol (its picture in the medallion). */
export function renderSignCard(model: SignShareModel, format: ShareFormat, canvas: HTMLCanvasElement = document.createElement('canvas')): Promise<RenderResult<SignCardLayout>> {
  const picture = model.template === 'symbol' ? symbolPictureSrc(model.signId as LexiconSymbolId) : null;
  return renderCard(format, canvas, picture, (m) => layoutSignCard(model, format, m), drawSignCard);
}

/** J6 moon phase: the moon drawn in the medallion, its name and the first sentence of its meaning. */
export function renderMoonCard(model: MoonShareModel, format: ShareFormat, canvas: HTMLCanvasElement = document.createElement('canvas')): Promise<RenderResult<SignCardLayout>> {
  const look = PHASE_LOOK[model.phase];
  const texts = { display: '', label: model.label, name: model.name, meaning: model.meaning, question: '' };
  return renderCard(format, canvas, moonPictureSrc(look.fraction, look.waxing, model.south), (m) => layoutSignCard(texts, format, m), drawSignCard);
}

/** J5 journey day or Ex Libris: the personal symbol in the medallion from journey day 10. */
export function renderRecordCard(model: JourneyShareModel | ExLibrisShareModel, format: ShareFormat, canvas: HTMLCanvasElement = document.createElement('canvas')): Promise<RenderResult<RecordCardLayout>> {
  const picture = model.symbolId ? symbolPictureSrc(model.symbolId) : null;
  return renderCard(format, canvas, picture, (m) => layoutRecordCard(recordView(model), format, m), drawRecordCard);
}

let encoder: Worker | null = null;
let nextId = 0;

/**
 * PNG encoding in a worker (B-14, see encode.worker.ts); `toBlob` on the main thread stays as
 * the fallback where workers, OffscreenCanvas or createImageBitmap are missing or fail.
 */
async function encodePng(canvas: HTMLCanvasElement): Promise<Blob> {
  if (typeof Worker === 'function' && typeof OffscreenCanvas === 'function' && typeof createImageBitmap === 'function') {
    try {
      return await encodeInWorker(canvas);
    } catch {
      encoder?.terminate();
      encoder = null;
    }
  }
  return new Promise<Blob>((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('PNG export failed'))), 'image/png'));
}

async function encodeInWorker(canvas: HTMLCanvasElement): Promise<Blob> {
  const bitmap = await createImageBitmap(canvas);
  encoder ??= new Worker(new URL('./encode.worker.ts', import.meta.url), { type: 'module' });
  const worker = encoder;
  const id = ++nextId;
  return new Promise<Blob>((resolve, reject) => {
    const done = () => {
      worker.removeEventListener('message', onMessage);
      worker.removeEventListener('error', onError);
    };
    const onMessage = (event: MessageEvent<{ id: number; blob?: Blob; error?: string }>) => {
      if (event.data.id !== id) return;
      done();
      if (event.data.blob) resolve(event.data.blob);
      else reject(new Error(event.data.error ?? 'PNG export failed'));
    };
    const onError = () => {
      done();
      reject(new Error('PNG worker failed'));
    };
    worker.addEventListener('message', onMessage);
    worker.addEventListener('error', onError);
    worker.postMessage({ id, bitmap }, [bitmap]);
  });
}
