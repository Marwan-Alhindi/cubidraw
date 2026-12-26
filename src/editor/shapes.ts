// Geometry of the solid shapes, in the element's local frame (centre at the origin).
import type { Rng } from './random';
import type { ShapeEl, ShapeType } from './types';
import {
  type P2, type P3, type Stroke,
  densifyLoop, hachureLines, roundedPolygon, sketchEllipse, sketchLine, strokeToSegments, wobbleLoop,
} from './sketch';

export interface Poly {
  verts: P3[];
  /** Vertex loops, counter-clockwise seen from outside. */
  faces: number[][];
}

const sub = (a: P3, b: P3): P3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: P3, b: P3): P3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: P3, b: P3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a: P3): P3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

function boxPoly(h: P3): Poly {
  const [x, y, z] = h;
  return {
    verts: [[-x, -y, -z], [x, -y, -z], [x, y, -z], [-x, y, -z], [-x, -y, z], [x, -y, z], [x, y, z], [-x, y, z]],
    faces: [[4, 5, 6, 7], [1, 0, 3, 2], [5, 1, 2, 6], [0, 4, 7, 3], [7, 6, 2, 3], [0, 1, 5, 4]],
  };
}

function diamondPoly(h: P3): Poly {
  const [x, y, z] = h;
  const verts: P3[] = [[x, 0, 0], [-x, 0, 0], [0, y, 0], [0, -y, 0], [0, 0, z], [0, 0, -z]];
  const faces: number[][] = [];
  for (const sx of [0, 1]) for (const sy of [2, 3]) for (const sz of [4, 5]) {
    const f = [sy, sz, sx];
    const n = cross(sub(verts[f[1]], verts[f[0]]), sub(verts[f[2]], verts[f[1]]));
    const c: P3 = [verts[sx][0], verts[sy][1], verts[sz][2]];
    faces.push(dot(n, c) < 0 ? [sy, sx, sz] : f);
  }
  return { verts, faces };
}

export const isFlat = (t: string) => t === 'rectangle' || t === 'rhombus' || t === 'ellipse';

/** Outline of a flat shape in the 2D frame (x, -z). */
function flatOutline(type: ShapeType, h: P3): P2[] {
  if (type === 'rectangle') return [[-h[0], -h[2]], [h[0], -h[2]], [h[0], h[2]], [-h[0], h[2]]];
  if (type === 'rhombus') return [[h[0], 0], [0, h[2]], [-h[0], 0], [0, -h[2]]];
  const out: P2[] = [];
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    out.push([h[0] * Math.cos(a), h[2] * Math.sin(a)]);
  }
  return out;
}

/** How far a point of the shape's plane is from its border: negative inside, positive outside. */
export function flatBorderDistance(type: ShapeType, h: P3, x: number, z: number): number {
  const hx = Math.max(h[0], 1e-6), hz = Math.max(h[2], 1e-6);
  if (type === 'rectangle') {
    const dx = Math.abs(x) - hx, dz = Math.abs(z) - hz;
    return dx > 0 || dz > 0 ? Math.hypot(Math.max(dx, 0), Math.max(dz, 0)) : Math.max(dx, dz);
  }
  if (type === 'rhombus') return ((Math.abs(x) / hx + Math.abs(z) / hz - 1) * hx * hz) / Math.hypot(hx, hz);
  const m = Math.hypot(x / hx, z / hz);
  const r = Math.hypot(x, z);
  return m < 1e-9 ? -Math.min(hx, hz) : r - r / m;
}

/** Outline (local points) of the flat face whose normal is closest to `n`, if the shape has one there. */
export function faceAt(type: ShapeType, h: P3, n: P3): P3[] | null {
  if (isFlat(type)) return flatOutline(type, h).map((p) => [p[0], 0, -p[1]] as P3);
  const poly = polyFor(type, h);
  if (poly) {
    let best: number[] | null = null, bd = -Infinity;
    for (const face of poly.faces) {
      const a = poly.verts[face[0]], b = poly.verts[face[1]], c = poly.verts[face[2]];
      const d = dot(norm(cross(sub(b, a), sub(c, b))), n);
      if (d > bd) { bd = d; best = face; }
    }
    return best ? best.map((i) => poly.verts[i]) : null;
  }
  if (type === 'cylinder' && Math.abs(n[1]) > 0.9) {
    const y = n[1] > 0 ? h[1] : -h[1];
    const out: P3[] = [];
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      out.push([h[0] * Math.cos(a), y, h[2] * Math.sin(a)]);
    }
    return out;
  }
  return null;
}

export function polyFor(type: ShapeType, h: P3): Poly | null {
  if (type === 'box') return boxPoly(h);
  if (type === 'diamond') return diamondPoly(h);
  return null;
}

interface FaceFrame {
  o: P3; n: P3; u: P3; v: P3;
  pts2: P2[];
}

function faceFrame(poly: Poly, face: number[]): FaceFrame {
  const pts = face.map((i) => poly.verts[i]);
  const o: P3 = [0, 0, 0];
  for (const p of pts) { o[0] += p[0] / pts.length; o[1] += p[1] / pts.length; o[2] += p[2] / pts.length; }
  const n = norm(cross(sub(pts[1], pts[0]), sub(pts[2], pts[1])));
  let u = cross([0, 1, 0], n);
  if (Math.hypot(u[0], u[1], u[2]) < 0.05) u = [1, 0, 0];
  u = norm(u);
  const v = cross(n, u);
  const pts2 = pts.map((p) => [dot(sub(p, o), u), dot(sub(p, o), v)] as P2);
  return { o, n, u, v, pts2 };
}

const lift = (f: FaceFrame, p: P2): P3 => [
  f.o[0] + f.u[0] * p[0] + f.v[0] * p[1],
  f.o[1] + f.u[1] * p[0] + f.v[1] * p[1],
  f.o[2] + f.u[2] * p[0] + f.v[2] * p[1],
];

export interface ShapeGeo {
  /** Outline strokes that do not depend on the camera. */
  strokes: Stroke[];
  /** Hatching as flat segment pairs. */
  hachure: number[];
  /** Triangles for flat-faced solids (curved ones use built-in geometry). */
  fill: { positions: number[]; normals: number[] } | null;
}

const HACHURE_ANGLE = (-41 * Math.PI) / 180;

function hachureFace(f: FaceFrame, poly2: P2[], el: ShapeEl, rng: Rng, out: number[]) {
  const gap = Math.max(3, el.strokeWidth * 4);
  const angles = el.fillStyle === 'cross-hatch' ? [HACHURE_ANGLE, HACHURE_ANGLE + Math.PI / 2] : [HACHURE_ANGLE];
  for (const ang of angles) {
    for (const [a, b] of hachureLines(poly2, gap, ang, rng, el.roughness)) {
      const s = sketchLine(lift(f, a), lift(f, b), rng, el.roughness * 0.6, false, 2)[0];
      strokeToSegments(s, out);
    }
  }
}

function buildFlatGeo(el: ShapeEl, rng: Rng, h: P3): ShapeGeo {
  const geo: ShapeGeo = { strokes: [], hachure: [], fill: null };
  const rough = el.roughness;
  const double = el.strokeStyle === 'solid';
  const base = flatOutline(el.type, h);
  const f: FaceFrame = { o: [0, 0, 0], n: [0, 1, 0], u: [1, 0, 0], v: [0, 0, -1], pts2: base };
  let outline = base;
  if (el.type === 'ellipse') {
    geo.strokes.push(...sketchEllipse([0, 0, 0], [h[0], 0, 0], [0, 0, h[2]], rng, rough, double));
  } else if (el.round) {
    let minEdge = Infinity;
    for (let i = 0; i < base.length; i++) {
      const a = base[i], b = base[(i + 1) % base.length];
      minEdge = Math.min(minEdge, Math.hypot(b[0] - a[0], b[1] - a[1]));
    }
    outline = roundedPolygon(base, Math.min(32, minEdge * 0.25));
    const loop = densifyLoop(outline.map((p) => lift(f, p)), 22);
    geo.strokes.push(wobbleLoop(loop, f.n, rng, rough));
    if (double && rough > 0) geo.strokes.push(wobbleLoop(loop, f.n, rng, rough));
  } else {
    for (let i = 0; i < base.length; i++) {
      geo.strokes.push(...sketchLine(lift(f, base[i]), lift(f, base[(i + 1) % base.length]), rng, rough, double));
    }
  }
  // keep the wobble inside the shape's own plane
  for (const s of geo.strokes) for (let i = 1; i < s.length; i += 3) s[i] = 0;
  if (el.backgroundColor !== 'transparent') {
    const p3 = outline.map((p) => lift(f, p));
    const positions: number[] = [], normals: number[] = [];
    for (let i = 1; i + 1 < p3.length; i++) {
      positions.push(...p3[0], ...p3[i], ...p3[i + 1]);
      normals.push(0, 1, 0, 0, 1, 0, 0, 1, 0);
    }
    geo.fill = { positions, normals };
    if (el.fillStyle !== 'solid') {
      hachureFace(f, outline, el, rng, geo.hachure);
      for (let i = 1; i < geo.hachure.length; i += 3) geo.hachure[i] = 0;
    }
  }
  return geo;
}

export function buildShapeGeo(el: ShapeEl, rng: Rng): ShapeGeo {
  const h: P3 = [el.size[0] / 2, el.size[1] / 2, el.size[2] / 2];
  if (isFlat(el.type)) return buildFlatGeo(el, rng, h);
  const rough = el.roughness;
  const double = el.strokeStyle === 'solid';
  const filled = el.backgroundColor !== 'transparent';
  const hatch = filled && el.fillStyle !== 'solid';
  const geo: ShapeGeo = { strokes: [], hachure: [], fill: null };

  const poly = polyFor(el.type, h);
  if (poly) {
    const frames = poly.faces.map((f) => faceFrame(poly, f));
    if (el.round) {
      for (const f of frames) {
        let minEdge = Infinity;
        for (let i = 0; i < f.pts2.length; i++) {
          const a = f.pts2[i], b = f.pts2[(i + 1) % f.pts2.length];
          minEdge = Math.min(minEdge, Math.hypot(b[0] - a[0], b[1] - a[1]));
        }
        const r2 = roundedPolygon(f.pts2, Math.min(32, minEdge * 0.25));
        const loop = densifyLoop(r2.map((p) => lift(f, p)), 22);
        geo.strokes.push(wobbleLoop(loop, f.n, rng, rough));
        (f as FaceFrame & { round2?: P2[] }).round2 = r2;
      }
    } else {
      const seen = new Set<string>();
      for (const face of poly.faces) {
        for (let i = 0; i < face.length; i++) {
          const a = face[i], b = face[(i + 1) % face.length];
          const key = a < b ? `${a}-${b}` : `${b}-${a}`;
          if (seen.has(key)) continue;
          seen.add(key);
          geo.strokes.push(...sketchLine(poly.verts[a], poly.verts[b], rng, rough, double));
        }
      }
    }
    if (filled) {
      const positions: number[] = [], normals: number[] = [];
      for (const f of frames) {
        const p2 = (f as FaceFrame & { round2?: P2[] }).round2 ?? f.pts2;
        const p3 = p2.map((p) => lift(f, p));
        for (let i = 1; i + 1 < p3.length; i++) {
          positions.push(...p3[0], ...p3[i], ...p3[i + 1]);
          normals.push(...f.n, ...f.n, ...f.n);
        }
        if (hatch) hachureFace(f, p2, el, rng, geo.hachure);
      }
      geo.fill = { positions, normals };
    }
    return geo;
  }

  if (el.type === 'ellipsoid') {
    geo.strokes.push(...sketchEllipse([0, 0, 0], [h[0], 0, 0], [0, 0, h[2]], rng, rough, double));
    if (hatch) {
      const dirs: P3[] = el.fillStyle === 'cross-hatch' ? [[0.62, 0.72, 0.3], [-0.62, 0.72, 0.3]] : [[0.62, 0.72, 0.3]];
      for (const m of dirs) ellipsoidHachure(h, Math.max(3, el.strokeWidth * 4), norm(m), rng, rough, geo.hachure);
    }
    return geo;
  }

  // cylinder
  geo.strokes.push(...sketchEllipse([0, h[1], 0], [h[0], 0, 0], [0, 0, h[2]], rng, rough, double));
  geo.strokes.push(...sketchEllipse([0, -h[1], 0], [h[0], 0, 0], [0, 0, h[2]], rng, rough, double));
  if (hatch) cylinderHachure(h, el, rng, geo.hachure);
  return geo;
}

function ellipsoidHachure(h: P3, gap: number, m: P3, rng: Rng, rough: number, out: number[]) {
  const mh: P3 = [m[0] * h[0], m[1] * h[1], m[2] * h[2]];
  const L = Math.hypot(mh[0], mh[1], mh[2]);
  if (L < 1e-6) return;
  const n: P3 = [mh[0] / L, mh[1] / L, mh[2] / L];
  let g = gap;
  if ((2 * L) / g > 150) g = (2 * L) / 150;
  let e1 = cross([0, 1, 0], n);
  if (Math.hypot(e1[0], e1[1], e1[2]) < 0.05) e1 = [1, 0, 0];
  e1 = norm(e1);
  const e2 = cross(n, e1);
  const avg = (h[0] + h[1] + h[2]) / 3;
  const j = rough * 0.35;
  for (let c = -L + g * (0.3 + rng() * 0.4); c < L; c += g) {
    const k = c / L;
    const rho = Math.sqrt(Math.max(0, 1 - k * k));
    const segs = Math.max(8, Math.min(36, Math.round((rho * avg * Math.PI * 2) / 16)));
    const start = rng() * Math.PI * 2;
    let prev: P3 | null = null;
    for (let i = 0; i <= segs; i++) {
      const a = start + (i / segs) * Math.PI * 2;
      const ca = Math.cos(a) * rho, sa = Math.sin(a) * rho;
      const p: P3 = [
        (k * n[0] + ca * e1[0] + sa * e2[0]) * h[0] + (rng() - 0.5) * j,
        (k * n[1] + ca * e1[1] + sa * e2[1]) * h[1] + (rng() - 0.5) * j,
        (k * n[2] + ca * e1[2] + sa * e2[2]) * h[2] + (rng() - 0.5) * j,
      ];
      if (prev) out.push(prev[0], prev[1], prev[2], p[0], p[1], p[2]);
      prev = p;
    }
  }
}

function cylinderHachure(h: P3, el: ShapeEl, rng: Rng, out: number[]) {
  const gap = Math.max(3, el.strokeWidth * 4);
  const rough = el.roughness;
  const angles = el.fillStyle === 'cross-hatch' ? [HACHURE_ANGLE, HACHURE_ANGLE + Math.PI / 2] : [HACHURE_ANGLE];
  // caps
  const cap: P2[] = [];
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    cap.push([h[0] * Math.cos(a), h[2] * Math.sin(a)]);
  }
  for (const y of [h[1], -h[1]]) {
    for (const ang of angles) {
      for (const [a, b] of hachureLines(cap, gap, ang, rng, rough)) {
        strokeToSegments(sketchLine([a[0], y, a[1]], [b[0], y, b[1]], rng, rough * 0.6, false, 2)[0], out);
      }
    }
  }
  // side: slanted lines wrapped around the wall
  const R = (h[0] + h[2]) / 2;
  if (R < 1e-6) return;
  for (const ang of angles) {
    const slope = Math.tan(ang);
    let stepS = gap / Math.max(0.2, Math.abs(Math.sin(ang)));
    const P = Math.PI * 2 * R;
    if (P / stepS > 220) stepS = P / 220;
    const dPhi = (2 * h[1]) / slope / R;
    const segs = Math.max(1, Math.ceil(Math.abs(dPhi) / (Math.PI / 10)));
    for (let s = rng() * stepS; s < P; s += stepS) {
      const phi0 = s / R;
      let prev: P3 | null = null;
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const phi = phi0 + dPhi * t;
        const p: P3 = [h[0] * Math.cos(phi), -h[1] + 2 * h[1] * t, h[2] * Math.sin(phi)];
        if (prev) out.push(prev[0], prev[1], prev[2], p[0], p[1], p[2]);
        prev = p;
      }
    }
  }
}

// ---------- outlines that depend on where the camera is ----------

export const SIL_SEGS = 56;

export interface SilhouetteParams {
  loops: number;
  phases: number[];
  amp: number;
  /** Per-point offsets for the two cylinder side lines. */
  offs: number[];
}

export function silhouetteParams(el: ShapeEl, rng: Rng): SilhouetteParams {
  const double = el.strokeStyle === 'solid' && el.roughness > 0;
  const avg = (el.size[0] + el.size[1] + el.size[2]) / 6 || 1;
  const phases: number[] = [];
  for (let i = 0; i < 8; i++) phases.push(rng() * Math.PI * 2);
  const offs: number[] = [];
  for (let i = 0; i < 2 * 2 * 4 * 3; i++) offs.push((rng() * 2 - 1) * el.roughness * 1.1);
  return { loops: double ? 2 : 1, phases, amp: Math.min(0.05, (el.roughness * 1.3) / avg), offs };
}

export function silhouetteSegmentCount(type: ShapeType, sp: SilhouetteParams): number {
  if (type === 'ellipsoid') return sp.loops * SIL_SEGS;
  if (type === 'cylinder') return 2 * sp.loops * 3;
  return 0;
}

/** Outline of an ellipsoid as seen from `cam` (local coordinates). */
export function ellipsoidSilhouette(h: P3, cam: P3, sp: SilhouetteParams, out: Float32Array) {
  const px = cam[0] / h[0], py = cam[1] / h[1], pz = cam[2] / h[2];
  const d = Math.hypot(px, py, pz);
  if (!(d > 1.0005)) { out.fill(0); return; }
  const nx = px / d, ny = py / d, nz = pz / d;
  const k = 1 / d, rho = Math.sqrt(1 - k * k);
  let e1x = nz, e1y = 0, e1z = -nx;
  const l = Math.hypot(e1x, e1z);
  if (l < 1e-4) { e1x = 1; e1z = 0; } else { e1x /= l; e1z /= l; }
  const e2x = ny * e1z - nz * e1y, e2y = nz * e1x - nx * e1z, e2z = nx * e1y - ny * e1x;
  let o = 0;
  for (let loop = 0; loop < sp.loops; loop++) {
    const p0 = sp.phases[loop * 4], p1 = sp.phases[loop * 4 + 1], p2 = sp.phases[loop * 4 + 2], p3 = sp.phases[loop * 4 + 3];
    let lx = 0, ly = 0, lz = 0;
    for (let i = 0; i <= SIL_SEGS; i++) {
      const a = (i / SIL_SEGS) * Math.PI * 2 + p3;
      const w = rho * (1 + sp.amp * (0.5 * Math.sin(a + p0) + 0.3 * Math.sin(2 * a + p1) + 0.2 * Math.sin(3 * a + p2)));
      const ca = Math.cos(a) * w, sa = Math.sin(a) * w;
      const x = (k * nx + ca * e1x + sa * e2x) * h[0];
      const y = (k * ny + ca * e1y + sa * e2y) * h[1];
      const z = (k * nz + ca * e1z + sa * e2z) * h[2];
      if (i > 0) { out[o++] = lx; out[o++] = ly; out[o++] = lz; out[o++] = x; out[o++] = y; out[o++] = z; }
      lx = x; ly = y; lz = z;
    }
  }
}

/** The two side lines of a cylinder as seen from `cam` (local coordinates). */
export function cylinderSilhouette(h: P3, cam: P3, sp: SilhouetteParams, out: Float32Array) {
  const cx = cam[0] / h[0], cz = cam[2] / h[2];
  const D = Math.hypot(cx, cz);
  if (!(D > 1.0005)) { out.fill(0); return; }
  const phi0 = Math.atan2(cz, cx), alpha = Math.acos(1 / D);
  let o = 0, q = 0;
  for (let side = 0; side < 2; side++) {
    const phi = phi0 + (side ? alpha : -alpha);
    const bx = h[0] * Math.cos(phi), bz = h[2] * Math.sin(phi);
    for (let pass = 0; pass < 2; pass++) {
      let lx = 0, ly = 0, lz = 0;
      for (let j = 0; j < 4; j++) {
        const x = bx + sp.offs[q++], y = -h[1] + (j / 3) * 2 * h[1] + sp.offs[q++] * (j === 0 || j === 3 ? 1 : 0.3), z = bz + sp.offs[q++];
        if (pass < sp.loops && j > 0) { out[o++] = lx; out[o++] = ly; out[o++] = lz; out[o++] = x; out[o++] = y; out[o++] = z; }
        lx = x; ly = y; lz = z;
      }
    }
  }
}

// ---------- ray tests and extents ----------

export interface LocalHit {
  t: number;
  n: P3;
}

function rayConvex(poly: Poly, o: P3, d: P3): LocalHit | null {
  let tEnter = -Infinity, tExit = Infinity;
  let nEnter: P3 = [0, 1, 0];
  for (const face of poly.faces) {
    const a = poly.verts[face[0]], b = poly.verts[face[1]], c = poly.verts[face[2]];
    const n = norm(cross(sub(b, a), sub(c, b)));
    const denom = dot(n, d);
    const dist = dot(n, sub(a, o));
    if (Math.abs(denom) < 1e-9) {
      if (dist < 0) return null;
      continue;
    }
    const t = dist / denom;
    if (denom < 0) { if (t > tEnter) { tEnter = t; nEnter = n; } }
    else if (t < tExit) tExit = t;
  }
  if (tEnter > tExit || tEnter < 0) return null;
  return { t: tEnter, n: nEnter };
}

export function raycastShape(type: ShapeType, h: P3, o: P3, d: P3): LocalHit | null {
  const poly = polyFor(type, h);
  if (poly) return rayConvex(poly, o, d);
  if (type === 'ellipsoid') {
    const ox = o[0] / h[0], oy = o[1] / h[1], oz = o[2] / h[2];
    const dx = d[0] / h[0], dy = d[1] / h[1], dz = d[2] / h[2];
    const a = dx * dx + dy * dy + dz * dz, b = 2 * (ox * dx + oy * dy + oz * dz), c = ox * ox + oy * oy + oz * oz - 1;
    const disc = b * b - 4 * a * c;
    if (disc < 0 || a < 1e-12) return null;
    const t = (-b - Math.sqrt(disc)) / (2 * a);
    if (t < 0) return null;
    const p: P3 = [o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t];
    return { t, n: norm([p[0] / (h[0] * h[0]), p[1] / (h[1] * h[1]), p[2] / (h[2] * h[2])]) };
  }
  if (isFlat(type)) {
    if (Math.abs(d[1]) < 1e-9) return null;
    const t = -o[1] / d[1];
    if (t < 0 || flatBorderDistance(type, h, o[0] + d[0] * t, o[2] + d[2] * t) > 0) return null;
    return { t, n: [0, d[1] > 0 ? -1 : 1, 0] };
  }
  // cylinder: slab in y, circle in the scaled xz plane
  let tEnter = -Infinity, tExit = Infinity;
  let n: P3 = [0, 1, 0];
  if (Math.abs(d[1]) < 1e-9) {
    if (Math.abs(o[1]) > h[1]) return null;
  } else {
    const t1 = (-h[1] - o[1]) / d[1], t2 = (h[1] - o[1]) / d[1];
    tEnter = Math.min(t1, t2);
    tExit = Math.max(t1, t2);
    n = [0, d[1] > 0 ? -1 : 1, 0];
  }
  const ox = o[0] / h[0], oz = o[2] / h[2], dx = d[0] / h[0], dz = d[2] / h[2];
  const a = dx * dx + dz * dz, b = 2 * (ox * dx + oz * dz), c = ox * ox + oz * oz - 1;
  if (a < 1e-12) {
    if (c > 0) return null;
  } else {
    const disc = b * b - 4 * a * c;
    if (disc < 0) return null;
    const s = Math.sqrt(disc);
    const t1 = (-b - s) / (2 * a), t2 = (-b + s) / (2 * a);
    if (t1 > tEnter) {
      tEnter = t1;
      const px = o[0] + d[0] * t1, pz = o[2] + d[2] * t1;
      n = norm([px / (h[0] * h[0]), 0, pz / (h[2] * h[2])]);
    }
    tExit = Math.min(tExit, t2);
  }
  if (tEnter > tExit || tEnter < 0) return null;
  return { t: tEnter, n };
}

/** How far the shape reaches from its centre along a unit direction (local). */
export function supportShape(type: ShapeType, h: P3, d: P3): number {
  const ax = Math.abs(d[0]) * h[0], ay = Math.abs(d[1]) * h[1], az = Math.abs(d[2]) * h[2];
  if (type === 'box' || type === 'rectangle') return ax + ay + az;
  if (type === 'diamond' || type === 'rhombus') return Math.max(ax, ay, az);
  if (type === 'ellipsoid' || type === 'ellipse') return Math.hypot(ax, ay, az);
  return ay + Math.hypot(ax, az);
}
