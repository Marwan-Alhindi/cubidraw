import { FONT_FAMILIES, LINE_HEIGHT } from './constants';
import type { FontFamily, TextAlign } from './types';

let ctx: CanvasRenderingContext2D | null = null;
function measureCtx() {
  if (!ctx) ctx = document.createElement('canvas').getContext('2d')!;
  return ctx;
}

export const fontString = (size: number, family: FontFamily) => `${size}px ${FONT_FAMILIES[family]}`;

/** Size of a block of text in world units (1 unit = 1 px at 100% zoom). */
export function measureText(text: string, fontSize: number, family: FontFamily): { w: number; h: number } {
  const c = measureCtx();
  c.font = fontString(fontSize, family);
  const lines = text.split('\n');
  let w = 0;
  for (const l of lines) w = Math.max(w, c.measureText(l || ' ').width);
  return { w: Math.max(w, fontSize * 0.4), h: lines.length * fontSize * LINE_HEIGHT };
}

export interface TextRaster {
  canvas: HTMLCanvasElement;
  /** Plane size in world units, including any padding. */
  w: number;
  h: number;
}

export function rasterizeText(
  text: string, fontSize: number, family: FontFamily, align: TextAlign, color: string, plate: string | null,
): TextRaster {
  const { w, h } = measureText(text, fontSize, family);
  const pad = plate ? fontSize * 0.3 : fontSize * 0.12;
  const W = w + pad * 2, H = h + pad * 2;
  const scale = Math.max(1, Math.min(4, 2048 / Math.max(W, H), 72 / fontSize + 1.5));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(2, Math.ceil(W * scale));
  canvas.height = Math.max(2, Math.ceil(H * scale));
  const c = canvas.getContext('2d')!;
  c.scale(scale, scale);
  if (plate) {
    c.fillStyle = plate;
    const r = fontSize * 0.3;
    c.beginPath();
    c.roundRect(0, 0, W, H, r);
    c.fill();
  }
  c.font = fontString(fontSize, family);
  c.fillStyle = color;
  c.textBaseline = 'middle';
  c.textAlign = align;
  const x = align === 'left' ? pad : align === 'right' ? W - pad : W / 2;
  const lh = fontSize * LINE_HEIGHT;
  text.split('\n').forEach((line, i) => c.fillText(line, x, pad + lh * (i + 0.5)));
  return { canvas, w: W, h: H };
}

/** Resolves once the bundled fonts can be drawn to a canvas. */
export function loadFonts(): Promise<unknown> {
  const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
  if (!fonts?.load) return Promise.resolve();
  return Promise.all([1, 2, 3].map((f) => fonts.load(fontString(20, f as FontFamily)).catch(() => null)));
}
