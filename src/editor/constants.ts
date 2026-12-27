import type { ItemStyle, ToolType } from './types';

export const APP_NAME = 'Cubidraw';
export const MAC = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);
export const FILE_EXT = 'cubidraw';

export const STROKE_COLORS = ['#1e1e1e', '#e03131', '#2f9e44', '#1971c2', '#f08c00'];
export const BACKGROUND_COLORS = ['transparent', '#ffc9c9', '#b2f2bb', '#a5d8ff', '#ffec99'];
export const CANVAS_COLORS = ['#ffffff', '#f8f9fa', '#f5faff', '#fffce8', '#fdf8f6'];

export const MORE_COLORS = [
  '#1e1e1e', '#343a40', '#868e96', '#ced4da', '#ffffff',
  '#e03131', '#c2255c', '#9c36b5', '#6741d9', '#3b5bdb',
  '#1971c2', '#0c8599', '#099268', '#2f9e44', '#66a80f',
  '#f08c00', '#e8590c', '#846358', '#ffc9c9', '#fcc2d7',
  '#eebefa', '#d0bfff', '#bac8ff', '#a5d8ff', '#99e9f2',
  '#96f2d7', '#b2f2bb', '#d8f5a2', '#ffec99', '#ffd8a8',
];

export const DEFAULT_STYLE: ItemStyle = {
  strokeColor: '#1e1e1e',
  backgroundColor: 'transparent',
  fillStyle: 'hachure',
  strokeWidth: 2,
  strokeStyle: 'solid',
  roughness: 1,
  round: false,
  opacity: 100,
  fontFamily: 1,
  fontSize: 20,
  textAlign: 'center',
  startArrowhead: null,
  endArrowhead: 'arrow',
};

export const FONT_FAMILIES: Record<number, string> = {
  1: '"Shantell Sans", "Segoe Print", "Comic Sans MS", cursive',
  2: 'Nunito, "Segoe UI", system-ui, sans-serif',
  3: '"JetBrains Mono", ui-monospace, Menlo, monospace',
};
export const LINE_HEIGHT = 1.25;

export const GRID_SIZE = 20;

/** Anonymous visit counting, switched on only when the app runs at this address (the official public site). */
export const ANALYTICS = {
  host: 'marwan-alhindi.github.io',
  endpoint: 'https://marwanzzzzzzzzz.goatcounter.com/count',
  script: 'https://gc.zgo.at/count.js',
};

/** Each solid shape tool and its flat counterpart. */
export const FLAT_OF: Partial<Record<ToolType, ToolType>> = { box: 'rectangle', diamond: 'rhombus', ellipsoid: 'ellipse' };
export const SOLID_OF: Partial<Record<ToolType, ToolType>> = { rectangle: 'box', rhombus: 'diamond', ellipse: 'ellipsoid' };
export const ACCENT = '#0c8599';
export const AXIS_COLORS = ['#e03131', '#2f9e44', '#1971c2'];

export const TOOL_KEYS: Record<string, ToolType> = {
  v: 'selection', '1': 'selection',
  h: 'hand',
  r: 'box', '2': 'box',
  d: 'diamond', '3': 'diamond',
  o: 'ellipsoid', '4': 'ellipsoid',
  a: 'arrow', '5': 'arrow',
  l: 'line', '6': 'line',
  p: 'freedraw', '7': 'freedraw',
  t: 'text', '8': 'text',
  '9': 'image',
  e: 'eraser', '0': 'eraser',
  c: 'cylinder',
  n: 'portal',
  k: 'laser',
};

/**
 * Dark theme colours use the same mapping as the CSS filter
 * `invert(93%) hue-rotate(180deg)`, so a drawing keeps its hues when the theme flips.
 */
export function themeColor(hex: string, theme: 'light' | 'dark'): string {
  if (theme === 'light' || hex === 'transparent') return hex;
  const c = parseHex(hex);
  if (!c) return hex;
  const inv = c.map((v) => 0.93 - 0.86 * (v / 255));
  const [r, g, b] = inv;
  const out = [
    -0.574 * r + 1.43 * g + 0.144 * b,
    0.426 * r + 0.43 * g + 0.144 * b,
    0.426 * r + 1.43 * g - 0.856 * b,
  ].map((v) => Math.round(Math.min(1, Math.max(0, v)) * 255));
  return '#' + out.map((v) => v.toString(16).padStart(2, '0')).join('');
}

export function parseHex(hex: string): [number, number, number] | null {
  let h = hex.trim().replace('#', '');
  if (h.length === 3) h = h.split('').map((ch) => ch + ch).join('');
  if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}
