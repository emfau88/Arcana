/**
 * Layout of the share cards: archetype (V04.7, J2), life path number (V06.6, J4), daily card (J1),
 * angel number and symbol (J3), journey day and Ex Libris (J5, all V07.1). Pure: text measuring is
 * injected, so the same layout runs in the browser (canvas measureText) and in unit tests
 * (approximate widths).
 * Text sits on an opaque panel, so its contrast never depends on the artwork; long texts shrink
 * step by step until everything fits above the brand line.
 */
import type { MinorSuit } from '../content/minor.ts';
import { SHARE_SIZE, type ArchetypeShareModel, type DayCardShareModel, type ExLibrisShareModel, type JourneyShareModel, type LifeNumberShareModel, type ShareFormat, type SignShareModel } from './model.ts';

export type Measure = (text: string, font: string) => number;

export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface TextBlock {
  font: string;
  color: string;
  /** Baseline y of each line. */
  lines: Array<{ text: string; x: number; y: number }>;
  align: 'center' | 'left';
  box: Box;
}

export interface CardLayout {
  format: ShareFormat;
  width: number;
  height: number;
  portrait: Box;
  panel: Box;
  name: TextBlock;
  essence: TextBlock;
  strengths: TextBlock[];
  /** Small marker before each strength. */
  bullets: Array<{ x: number; y: number; r: number }>;
  brand: { box: Box; font: string; text: string; emblem: { cx: number; cy: number; r: number } };
  /** Font scale that made everything fit (1 = design size). */
  scale: number;
}

/** Card palette (tokens of the app). Contrast is checked in tests on the panel colour. */
export const CARD_COLORS = {
  backgroundTop: '#060812',
  backgroundBottom: '#24143a',
  panel: '#0b1024',
  frame: '#9a7338',
  name: '#f6e6b8',
  text: '#eadbc0',
  accent: '#d9b56e',
} as const;

export const CARD_FONTS = {
  // Digits come from the lining digits face (V07.1, share.css); letters from Cormorant Garamond.
  display: "'Arcana Lining Digits', 'Cormorant Garamond Variable', 'Cormorant Garamond', Georgia, serif",
  body: "'Manrope Variable', Manrope, system-ui, sans-serif",
} as const;

interface Spec {
  pad: number;
  portrait: { width: number; top: number };
  name: number;
  essence: number;
  strength: number;
  brand: number;
  gap: number;
}

const SPECS: Readonly<Record<ShareFormat, Spec>> = {
  story: { pad: 96, portrait: { width: 640, top: 120 }, name: 92, essence: 46, strength: 33, brand: 28, gap: 34 },
  feed: { pad: 80, portrait: { width: 400, top: 80 }, name: 76, essence: 38, strength: 28, brand: 24, gap: 24 },
};

export function wrap(text: string, font: string, maxWidth: number, measure: Measure): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (line && measure(next, font) > maxWidth) {
      lines.push(line);
      line = w;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

function block(text: string, font: string, color: string, size: number, x: number, top: number, width: number, align: 'center' | 'left', measure: Measure, lineHeight = 1.3): TextBlock {
  const lines = wrap(text, font, width, measure);
  const lh = Math.round(size * lineHeight);
  const ax = align === 'center' ? x + width / 2 : x;
  return {
    font,
    color,
    align,
    lines: lines.map((t, i) => ({ text: t, x: ax, y: top + Math.round(size * 0.95) + i * lh })),
    box: { x, y: top, width, height: lines.length * lh },
  };
}

/** Lays out the card; shrinks fonts in 4 % steps (to at most 70 %) until it fits. */
export function layoutArchetypeCard(model: ArchetypeShareModel, format: ShareFormat, measure: Measure): CardLayout {
  let last: CardLayout | null = null;
  for (let scale = 1; scale >= 0.7 - 1e-9; scale -= 0.04) {
    last = layoutAt(model, format, measure, scale);
    if (fits(last)) return last;
  }
  return last as CardLayout;
}

function layoutAt(model: ArchetypeShareModel, format: ShareFormat, measure: Measure, scale: number): CardLayout {
  const { width, height } = SHARE_SIZE[format];
  const s = SPECS[format];
  const pw = s.portrait.width;
  const portrait: Box = { x: (width - pw) / 2, y: s.portrait.top, width: pw, height: Math.round(pw * 1.5) };
  const textX = s.pad;
  const textW = width - 2 * s.pad;
  const size = (n: number) => Math.round(n * scale);

  let y = portrait.y + portrait.height + s.gap * 1.5;
  const name = block(model.name, `600 ${size(s.name)}px ${CARD_FONTS.display}`, CARD_COLORS.name, size(s.name), textX, y, textW, 'center', measure, 1.1);
  y = name.box.y + name.box.height + s.gap * 0.5;
  const essence = block(model.essence, `italic 500 ${size(s.essence)}px ${CARD_FONTS.display}`, CARD_COLORS.text, size(s.essence), textX, y, textW, 'center', measure, 1.25);
  y = essence.box.y + essence.box.height + s.gap;

  const bulletR = Math.max(4, Math.round(size(s.strength) * 0.16));
  const indent = Math.round(size(s.strength) * 1.1);
  const strengths: TextBlock[] = [];
  const bullets: CardLayout['bullets'] = [];
  for (const st of model.strengths) {
    const b = block(st, `400 ${size(s.strength)}px ${CARD_FONTS.body}`, CARD_COLORS.text, size(s.strength), textX + indent, y, textW - indent, 'left', measure, 1.4);
    strengths.push(b);
    bullets.push({ x: textX + bulletR + 2, y: (b.lines[0]?.y ?? y) - Math.round(size(s.strength) * 0.32), r: bulletR });
    y = b.box.y + b.box.height + Math.round(s.gap * 0.6);
  }

  const brand = brandOf(s.brand, s.pad, width, height, measure);
  const brandBox = brand.box;
  const panelTop = portrait.y + portrait.height + s.gap * 0.5;
  const panel: Box = { x: s.pad * 0.5, y: panelTop, width: width - s.pad, height: brandBox.y - s.gap * 0.5 - panelTop };

  return {
    format,
    width,
    height,
    portrait,
    panel,
    name,
    essence,
    strengths,
    bullets,
    brand,
    scale,
  };
}

/** The brand line at the bottom: emblem and "ARCANA", the same on every card. */
function brandOf(size: number, pad: number, width: number, height: number, measure: Measure): CardLayout['brand'] {
  const font = `600 ${size}px ${CARD_FONTS.body}`;
  const text = 'ARCANA';
  const w = Math.round(measure(text, font) + text.length * size * 0.25 + size * 1.6);
  const h = Math.round(size * 1.8);
  const box: Box = { x: (width - w) / 2, y: height - pad * 0.6 - h, width: w, height: h };
  return { box, font, text, emblem: { cx: box.x + size * 0.6, cy: box.y + h / 2, r: size * 0.45 } };
}

const bottom = (b: Box) => b.y + b.height;

/** Everything inside the canvas, text inside the panel and above the brand. */
export function fits(l: CardLayout): boolean {
  const blocks = [l.name, l.essence, ...l.strengths];
  const textBottom = Math.max(...blocks.map((b) => bottom(b.box)));
  return textBottom <= bottom(l.panel) && bottom(l.panel) < l.brand.box.y && bottom(l.brand.box) <= l.height && blocks.every((b) => b.box.x >= 0 && b.box.x + b.box.width <= l.width);
}

/** Share of the card covered by branding (PRODUCT_SYSTEMS J: at most 6 %). */
export function brandingShare(l: Pick<CardLayout, 'brand' | 'width' | 'height'>): number {
  return (l.brand.box.width * l.brand.box.height) / (l.width * l.height);
}

/* ------------------------------------------------------- J4 life path number */

export interface NumberCardLayout {
  format: ShareFormat;
  width: number;
  height: number;
  /** The code-drawn medallion (G5: the numeral is never part of an image). */
  medallion: { cx: number; cy: number; r: number };
  numeral: { text: string; font: string; x: number; y: number };
  panel: Box;
  label: TextBlock;
  name: TextBlock;
  essence: TextBlock;
  brand: CardLayout['brand'];
  scale: number;
}

interface NumberSpec {
  pad: number;
  /** Radius of the medallion; its height follows from centring the composition. */
  r: number;
  label: number;
  name: number;
  essence: number;
  brand: number;
  gap: number;
}

const NUMBER_SPECS: Readonly<Record<ShareFormat, NumberSpec>> = {
  story: { pad: 96, r: 260, label: 34, name: 62, essence: 46, brand: 28, gap: 34 },
  feed: { pad: 80, r: 190, label: 28, name: 52, essence: 38, brand: 24, gap: 24 },
};

/** Lays out the life path number card; shrinks the texts like the archetype card until they fit. */
export function layoutLifeNumberCard(model: LifeNumberShareModel, format: ShareFormat, measure: Measure): NumberCardLayout {
  let last: NumberCardLayout | null = null;
  for (let scale = 1; scale >= 0.7 - 1e-9; scale -= 0.04) {
    last = layoutNumberAt(model, format, measure, scale);
    if (fitsNumber(last)) return last;
  }
  return last as NumberCardLayout;
}

function layoutNumberAt(model: LifeNumberShareModel, format: ShareFormat, measure: Measure, scale: number): NumberCardLayout {
  const { width, height } = SHARE_SIZE[format];
  const s = NUMBER_SPECS[format];
  const size = (n: number) => Math.round(n * scale);
  const { r } = s;
  const textX = s.pad;
  const textW = width - 2 * s.pad;
  const texts = (top: number) => {
    let y = top;
    const label = block(model.label, `600 ${size(s.label)}px ${CARD_FONTS.body}`, CARD_COLORS.accent, size(s.label), textX, y, textW, 'center', measure, 1.3);
    y = bottom(label.box) + s.gap * 0.5;
    const name = block(model.name, `600 ${size(s.name)}px ${CARD_FONTS.display}`, CARD_COLORS.name, size(s.name), textX, y, textW, 'center', measure, 1.12);
    y = bottom(name.box) + s.gap * 0.6;
    const essence = block(model.essence, `italic 500 ${size(s.essence)}px ${CARD_FONTS.display}`, CARD_COLORS.text, size(s.essence), textX, y, textW, 'center', measure, 1.28);
    return { label, name, essence, end: bottom(essence.box) };
  };

  // Medallion and text panel as one composition, centred between the top and the brand; the panel
  // hugs its texts (no empty plate below a short essence, S-69).
  const brand = brandOf(s.brand, s.pad, width, height, measure);
  const areaTop = s.pad;
  const areaBottom = brand.box.y - s.gap * 0.5;
  const composition = 2 * r + s.gap + s.gap + texts(0).end + s.gap;
  const top = Math.max(areaTop, areaTop + (areaBottom - areaTop - composition) / 2);
  const cy = Math.round(top + r);
  const panelTop = cy + r + s.gap;
  const { label, name, essence, end } = texts(panelTop + s.gap);
  const panel: Box = { x: s.pad * 0.5, y: panelTop, width: width - s.pad, height: end + s.gap - panelTop };

  const text = String(model.number);
  const numeral = { text, font: `600 ${Math.round(r * (text.length > 1 ? 0.88 : 1.08))}px ${CARD_FONTS.display}`, x: width / 2, y: cy };
  return { format, width, height, medallion: { cx: width / 2, cy, r }, numeral, panel, label, name, essence, brand, scale };
}

/** Medallion inside the canvas, texts inside the panel, the panel above the brand. */
export function fitsNumber(l: NumberCardLayout): boolean {
  const blocks = [l.label, l.name, l.essence];
  const textBottom = Math.max(...blocks.map((b) => bottom(b.box)));
  const m = l.medallion;
  return (
    m.cy - m.r >= 0 &&
    m.cy + m.r <= l.panel.y &&
    textBottom <= bottom(l.panel) &&
    bottom(l.panel) < l.brand.box.y &&
    bottom(l.brand.box) <= l.height &&
    blocks.every((b) => b.box.x >= 0 && b.box.x + b.box.width <= l.width)
  );
}

/* ------------------------------------------------------------ J1 daily card */

export interface DayCardLayout {
  format: ShareFormat;
  width: number;
  height: number;
  /** The card art (720 × 1080 master, never drawn larger: S-08). */
  art: Box;
  /**
   * Numeral and title inside the card frame, placed and sized like the app's card (ui/card.css:
   * medallion at 6.67 %, plaque at 89.33 % of the height; sizes in % of the card width).
   */
  face: { numeral: CardFaceText; title: CardFaceText; sign?: CardFaceSign };
  panel: Box;
  label: TextBlock;
  name: TextBlock;
  keywords: TextBlock;
  essence: TextBlock;
  brand: CardLayout['brand'];
  scale: number;
}

interface DaySpec {
  pad: number;
  art: { width: number; top: number };
  label: number;
  name: number;
  keywords: number;
  essence: number;
  brand: number;
  gap: number;
}

const DAY_SPECS: Readonly<Record<ShareFormat, DaySpec>> = {
  story: { pad: 96, art: { width: 600, top: 110 }, label: 30, name: 88, keywords: 32, essence: 46, brand: 28, gap: 34 },
  feed: { pad: 80, art: { width: 380, top: 70 }, label: 26, name: 72, keywords: 27, essence: 38, brand: 24, gap: 24 },
};

type DayTexts = Pick<DayCardShareModel, 'numeral' | 'label' | 'date' | 'name' | 'keywords' | 'essence'> & Partial<Pick<DayCardShareModel, 'suit'>>;

/** The sign of a minor's suit in the medallion (KA7), sized like `.ocard__suit` in ui/card.css. */
export interface CardFaceSign {
  suit: MinorSuit;
  /** Side of the square the 24-unit sign is drawn into. */
  size: number;
  /** Space between the number and the sign. */
  gap: number;
}

/** A line of text on the card art, centred on (x, y). */
export interface CardFaceText {
  text: string;
  font: string;
  x: number;
  y: number;
  maxWidth: number;
  /** Letter spacing in em. */
  spacing: number;
}

/** The numeral and the plaque title of the card frame, as in `ui/card.css` (`.ocard__num`, `.ocard__title`). */
export function cardFace(art: Box, numeral: string, title: string, suit?: MinorSuit): DayCardLayout['face'] {
  const w = art.width;
  // A minor (E25): its number at 4.6 % with the sign at 3.6 %, a court card the sign alone at 5.4 %.
  const numSize = suit ? w * 0.046 : w * (numeral.length >= 5 ? 0.03 : numeral.length === 4 ? 0.036 : numeral.length === 3 ? 0.043 : 0.056);
  const n = title.length;
  const fit = n <= 11 ? { size: 0.074, max: 0.58, spacing: 0.06 } : n <= 14 ? { size: 0.062, max: 0.58, spacing: 0.06 } : n <= 18 ? { size: 0.052, max: 0.62, spacing: 0.04 } : { size: 0.044, max: 0.64, spacing: 0.03 };
  const cx = art.x + w / 2;
  return {
    numeral: { text: numeral, font: `600 ${Math.round(numSize)}px ${CARD_FONTS.display}`, x: cx, y: art.y + art.height * 0.0667, maxWidth: w * 0.11, spacing: numeral.length >= 5 ? 0 : 0.02 },
    title: { text: title.toUpperCase(), font: `600 ${Math.round(w * fit.size)}px ${CARD_FONTS.display}`, x: cx, y: art.y + art.height * 0.8933, maxWidth: w * fit.max, spacing: fit.spacing },
    ...(suit ? { sign: { suit, size: w * (numeral ? 0.036 : 0.054), gap: numeral ? w * 0.006 : 0 } } : {}),
  };
}

/** The label of the daily card with the optional day ("Meine Tageskarte · 29. November"). */
export const dayLabel = (label: string, date: string) => (date ? `${label} · ${date}` : label);

/** Lays out the daily card (J1); shrinks the texts like the archetype card until they fit. */
export function layoutDayCard(model: DayTexts, format: ShareFormat, measure: Measure): DayCardLayout {
  let last: DayCardLayout | null = null;
  for (let scale = 1; scale >= 0.7 - 1e-9; scale -= 0.04) {
    last = layoutDayAt(model, format, measure, scale);
    if (fitsDay(last)) return last;
  }
  return last as DayCardLayout;
}

function layoutDayAt(model: DayTexts, format: ShareFormat, measure: Measure, scale: number): DayCardLayout {
  const { width, height } = SHARE_SIZE[format];
  const s = DAY_SPECS[format];
  const size = (n: number) => Math.round(n * scale);
  const textX = s.pad;
  const textW = width - 2 * s.pad;
  const artHeight = Math.round(s.art.width * 1.5);
  const texts = (top: number) => {
    let y = top;
    const label = block(dayLabel(model.label, model.date), `600 ${size(s.label)}px ${CARD_FONTS.body}`, CARD_COLORS.accent, size(s.label), textX, y, textW, 'center', measure, 1.3);
    y = bottom(label.box) + s.gap * 0.4;
    const name = block(model.name, `600 ${size(s.name)}px ${CARD_FONTS.display}`, CARD_COLORS.name, size(s.name), textX, y, textW, 'center', measure, 1.1);
    y = bottom(name.box) + s.gap * 0.3;
    const keywords = block(model.keywords, `400 ${size(s.keywords)}px ${CARD_FONTS.body}`, CARD_COLORS.text, size(s.keywords), textX, y, textW, 'center', measure, 1.35);
    y = bottom(keywords.box) + s.gap * 0.8;
    const essence = block(model.essence, `italic 500 ${size(s.essence)}px ${CARD_FONTS.display}`, CARD_COLORS.text, size(s.essence), textX, y, textW, 'center', measure, 1.25);
    return { label, name, keywords, essence, end: bottom(essence.box) };
  };
  // Card art and text panel as one composition, centred between the top and the brand; the panel
  // hugs its texts, so a short essence leaves no empty plate (as on the life path number card, S-69).
  const brand = brandOf(s.brand, s.pad, width, height, measure);
  const areaBottom = brand.box.y - s.gap * 0.5;
  const composition = artHeight + s.gap * 0.5 + s.gap + texts(0).end + s.gap;
  const top = Math.max(s.art.top, s.art.top + (areaBottom - s.art.top - composition) / 2);
  const art: Box = { x: (width - s.art.width) / 2, y: Math.round(top), width: s.art.width, height: artHeight };
  const panelTop = bottom(art) + s.gap * 0.5;
  const { label, name, keywords, essence, end } = texts(panelTop + s.gap);
  const panel: Box = { x: s.pad * 0.5, y: panelTop, width: width - s.pad, height: end + s.gap - panelTop };
  return { format, width, height, art, face: cardFace(art, model.numeral, model.name, model.suit ?? undefined), panel, label, name, keywords, essence, brand, scale };
}

export function fitsDay(l: DayCardLayout): boolean {
  const blocks = [l.label, l.name, l.keywords, l.essence];
  const textBottom = Math.max(...blocks.map((b) => bottom(b.box)));
  return textBottom <= bottom(l.panel) && bottom(l.panel) < l.brand.box.y && bottom(l.brand.box) <= l.height && blocks.every((b) => b.box.x >= 0 && b.box.x + b.box.width <= l.width);
}

/* ------------------------------------------------- Medallion cards (J3, J5) */

interface Medallion {
  cx: number;
  cy: number;
  r: number;
}

/**
 * A medallion above a panel of texts, centred as one composition between the top and the brand
 * (the arrangement of the life path number card). `texts` lays out the blocks from a top edge.
 */
function medallionComposition(
  format: ShareFormat,
  spec: { pad: number; r: number; brand: number; gap: number },
  measure: Measure,
  texts: (top: number) => { blocks: TextBlock[]; end: number },
): { medallion: Medallion; panel: Box; blocks: TextBlock[]; brand: CardLayout['brand'] } {
  const { width, height } = SHARE_SIZE[format];
  const { r, gap, pad } = spec;
  const brand = brandOf(spec.brand, pad, width, height, measure);
  const areaTop = pad;
  const areaBottom = brand.box.y - gap * 0.5;
  const composition = 2 * r + gap + gap + texts(0).end + gap;
  const top = Math.max(areaTop, areaTop + (areaBottom - areaTop - composition) / 2);
  const cy = Math.round(top + r);
  const panelTop = cy + r + gap;
  const { blocks, end } = texts(panelTop + gap);
  const panel: Box = { x: pad * 0.5, y: panelTop, width: width - pad, height: end + gap - panelTop };
  return { medallion: { cx: width / 2, cy, r }, panel, blocks, brand };
}

function fitsMedallion(l: { medallion: Medallion; panel: Box; brand: CardLayout['brand']; width: number; height: number }, blocks: TextBlock[]): boolean {
  const textBottom = Math.max(...blocks.map((b) => bottom(b.box)));
  const m = l.medallion;
  return (
    m.cy - m.r >= 0 &&
    m.cy + m.r <= l.panel.y &&
    textBottom <= bottom(l.panel) &&
    bottom(l.panel) < l.brand.box.y &&
    bottom(l.brand.box) <= l.height &&
    blocks.every((b) => b.box.x >= 0 && b.box.x + b.box.width <= l.width)
  );
}

/** Largest size (at most `max`) at which one line stays within `maxWidth`. */
function fitSize(text: string, font: (size: number) => string, max: number, maxWidth: number, measure: Measure): number {
  let size = max;
  while (size > 12 && measure(text, font(size)) > maxWidth) size -= 2;
  return size;
}

/** Size of a symbol picture: its master is 256 px and is never upscaled (S-08). */
export const SYMBOL_PICTURE_MAX = 256;

function pictureIn(m: Medallion): Box {
  const side = Math.min(SYMBOL_PICTURE_MAX, Math.round(m.r * 1.3));
  return { x: Math.round(m.cx - side / 2), y: Math.round(m.cy - side / 2), width: side, height: side };
}

/* -------------------------------------------------------- J3 angel / symbol */

export interface SignCardLayout {
  format: ShareFormat;
  width: number;
  height: number;
  medallion: Medallion;
  /** The digits in the medallion (angel number), or null for a symbol. */
  numeral: { text: string; font: string; x: number; y: number } | null;
  /** The symbol picture inside the medallion, or null for an angel number. */
  picture: Box | null;
  panel: Box;
  label: TextBlock;
  name: TextBlock;
  meaning: TextBlock;
  question: TextBlock;
  brand: CardLayout['brand'];
  scale: number;
}

interface SignSpec {
  pad: number;
  r: number;
  label: number;
  name: number;
  meaning: number;
  question: number;
  brand: number;
  gap: number;
}

const SIGN_SPECS: Readonly<Record<ShareFormat, SignSpec>> = {
  story: { pad: 96, r: 220, label: 30, name: 62, meaning: 36, question: 44, brand: 28, gap: 34 },
  feed: { pad: 80, r: 160, label: 26, name: 52, meaning: 30, question: 36, brand: 24, gap: 24 },
};

type SignTexts = Pick<SignShareModel, 'display' | 'label' | 'name' | 'meaning' | 'question'>;

export function layoutSignCard(model: SignTexts, format: ShareFormat, measure: Measure): SignCardLayout {
  let last: SignCardLayout | null = null;
  for (let scale = 1; scale >= 0.7 - 1e-9; scale -= 0.04) {
    last = layoutSignAt(model, format, measure, scale);
    if (fitsSign(last)) return last;
  }
  return last as SignCardLayout;
}

function layoutSignAt(model: SignTexts, format: ShareFormat, measure: Measure, scale: number): SignCardLayout {
  const { width, height } = SHARE_SIZE[format];
  const s = SIGN_SPECS[format];
  const size = (n: number) => Math.round(n * scale);
  const textX = s.pad;
  const textW = width - 2 * s.pad;
  const texts = (top: number) => {
    let y = top;
    const label = block(model.label, `600 ${size(s.label)}px ${CARD_FONTS.body}`, CARD_COLORS.accent, size(s.label), textX, y, textW, 'center', measure, 1.3);
    y = bottom(label.box) + s.gap * 0.5;
    const name = block(model.name, `600 ${size(s.name)}px ${CARD_FONTS.display}`, CARD_COLORS.name, size(s.name), textX, y, textW, 'center', measure, 1.12);
    y = bottom(name.box) + s.gap * 0.6;
    const meaning = block(model.meaning, `400 ${size(s.meaning)}px ${CARD_FONTS.body}`, CARD_COLORS.text, size(s.meaning), textX, y, textW, 'center', measure, 1.4);
    // J6 has no question: then nothing follows the meaning
    if (!model.question) return { blocks: [label, name, meaning, { ...meaning, lines: [], box: { ...meaning.box, height: 0 } }], end: bottom(meaning.box) };
    y = bottom(meaning.box) + s.gap * 0.8;
    const question = block(model.question, `italic 500 ${size(s.question)}px ${CARD_FONTS.display}`, CARD_COLORS.text, size(s.question), textX, y, textW, 'center', measure, 1.25);
    return { blocks: [label, name, meaning, question], end: bottom(question.box) };
  };
  const c = medallionComposition(format, s, measure, texts);
  const [label, name, meaning, question] = c.blocks as [TextBlock, TextBlock, TextBlock, TextBlock];
  const { cx, cy, r } = c.medallion;
  const font = (px: number) => `600 ${px}px ${CARD_FONTS.display}`;
  const numeral = model.display ? { text: model.display, font: font(fitSize(model.display, font, Math.round(r * (model.display.length > 1 ? 0.88 : 1.08)), r * 1.3, measure)), x: cx, y: cy } : null;
  const picture = model.display ? null : pictureIn(c.medallion);
  return { format, width, height, medallion: c.medallion, numeral, picture, panel: c.panel, label, name, meaning, question, brand: c.brand, scale };
}

export function fitsSign(l: SignCardLayout): boolean {
  return fitsMedallion(l, [l.label, l.name, l.meaning, l.question]);
}

/* --------------------------------------------------- J5 journey / Ex Libris */

/** What the J5 card shows: built from a journey or Ex Libris model by `recordView`. */
export interface RecordView {
  eyebrow: string;
  title: string;
  rows: ReadonlyArray<{ label: string; value: string }>;
  symbol: boolean;
}

export interface RecordCardLayout {
  format: ShareFormat;
  width: number;
  height: number;
  medallion: Medallion;
  /** The personal symbol inside the medallion, or null: then the emblem star. */
  picture: Box | null;
  panel: Box;
  eyebrow: TextBlock;
  title: TextBlock;
  /** One label and one value per row. */
  rows: Array<{ label: TextBlock; value: TextBlock }>;
  brand: CardLayout['brand'];
  scale: number;
}

interface RecordSpec {
  pad: number;
  r: number;
  eyebrow: number;
  title: number;
  rowLabel: number;
  rowValue: number;
  brand: number;
  gap: number;
}

const RECORD_SPECS: Readonly<Record<ShareFormat, RecordSpec>> = {
  story: { pad: 96, r: 170, eyebrow: 30, title: 84, rowLabel: 28, rowValue: 52, brand: 28, gap: 34 },
  feed: { pad: 80, r: 120, eyebrow: 26, title: 68, rowLabel: 24, rowValue: 44, brand: 24, gap: 24 },
};

/**
 * The rows of a J5 card. The journey card names the day in its title; the Ex Libris lists it as a
 * row. Rows without a fact are left out (no empty rows, G13).
 */
export function recordView(model: JourneyShareModel | ExLibrisShareModel): RecordView {
  const l = model.labels;
  const rows: Array<{ label: string; value: string }> = [];
  if (model.template === 'journey') rows.push({ label: l.station, value: model.station });
  if (model.archetype) rows.push({ label: l.archetype, value: model.archetype });
  if (model.template === 'ex-libris' && model.lifeNumber !== null) rows.push({ label: l.lifeNumber, value: String(model.lifeNumber) });
  if (model.symbolId && model.symbolName) rows.push({ label: l.symbol, value: model.symbolName });
  if (model.template === 'ex-libris') rows.push({ label: l.day, value: String(model.day) });
  return { eyebrow: model.label, title: model.template === 'journey' ? `${l.day} ${model.day}` : l.exLibris, rows, symbol: model.symbolId !== null };
}

export function layoutRecordCard(view: RecordView, format: ShareFormat, measure: Measure): RecordCardLayout {
  let last: RecordCardLayout | null = null;
  for (let scale = 1; scale >= 0.7 - 1e-9; scale -= 0.04) {
    last = layoutRecordAt(view, format, measure, scale);
    if (fitsRecord(last)) return last;
  }
  return last as RecordCardLayout;
}

function layoutRecordAt(view: RecordView, format: ShareFormat, measure: Measure, scale: number): RecordCardLayout {
  const { width, height } = SHARE_SIZE[format];
  const s = RECORD_SPECS[format];
  const size = (n: number) => Math.round(n * scale);
  const textX = s.pad;
  const textW = width - 2 * s.pad;
  const texts = (top: number) => {
    let y = top;
    const eyebrow = block(view.eyebrow, `600 ${size(s.eyebrow)}px ${CARD_FONTS.body}`, CARD_COLORS.accent, size(s.eyebrow), textX, y, textW, 'center', measure, 1.3);
    y = bottom(eyebrow.box) + s.gap * 0.4;
    const title = block(view.title, `600 ${size(s.title)}px ${CARD_FONTS.display}`, CARD_COLORS.name, size(s.title), textX, y, textW, 'center', measure, 1.1);
    y = bottom(title.box) + s.gap;
    const blocks = [eyebrow, title];
    for (const row of view.rows) {
      const label = block(row.label, `600 ${size(s.rowLabel)}px ${CARD_FONTS.body}`, CARD_COLORS.accent, size(s.rowLabel), textX, y, textW, 'center', measure, 1.3);
      y = bottom(label.box) + Math.round(s.gap * 0.15);
      const value = block(row.value, `600 ${size(s.rowValue)}px ${CARD_FONTS.display}`, CARD_COLORS.text, size(s.rowValue), textX, y, textW, 'center', measure, 1.15);
      y = bottom(value.box) + Math.round(s.gap * 0.7);
      blocks.push(label, value);
    }
    return { blocks, end: Math.max(...blocks.map((b) => bottom(b.box))) };
  };
  const c = medallionComposition(format, s, measure, texts);
  const [eyebrow, title, ...rest] = c.blocks as [TextBlock, TextBlock, ...TextBlock[]];
  const rows = view.rows.map((_, i) => ({ label: rest[i * 2]!, value: rest[i * 2 + 1]! }));
  const picture = view.symbol ? pictureIn(c.medallion) : null;
  return { format, width, height, medallion: c.medallion, picture, panel: c.panel, eyebrow, title, rows, brand: c.brand, scale };
}

export function fitsRecord(l: RecordCardLayout): boolean {
  return fitsMedallion(l, [l.eyebrow, l.title, ...l.rows.flatMap((r) => [r.label, r.value])]);
}
