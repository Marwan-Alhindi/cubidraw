// Hand-drawn line generators in 3D. The maths follows the well-known "rough" sketching
// approach (two slightly different passes per line, random bowing), extended to 3D.
import type { Rng } from './random';

export type P3 = [number, number, number];
export type P2 = [number, number];
/** A polyline as a flat x,y,z list. */
export type Stroke = number[];

const MAX_OFF = 2;
const BOWING = 1;

function off(x: number, rng: Rng, rough: number, gain = 1) {
  return rough * gain * (rng() * 2 * x - x);
}

export function sketchLine(a: P3, b: P3, rng: Rng, rough: number, double = true, segs?: number): Stroke[] {
  const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
  const len = Math.hypot(dx, dy, dz);
  if (rough <= 0 || len < 1e-6) return [[a[0], a[1], a[2], b[0], b[1], b[2]]];
  const gain = len < 200 ? 1 : len > 500 ? 0.4 : -0.0016668 * len + 1.233334;
  let o = MAX_OFF;
  if (o * o * 100 > len * len) o = len / 10;
  const half = o / 2;

  // Two unit vectors perpendicular to the segment, used for the bow direction.
  const ux0 = dx / len, uy0 = dy / len, uz0 = dz / len;
  let ax = 0, ay = 1, az = 0;
  if (Math.abs(uy0) > 0.9) { ax = 1; ay = 0; }
  let px = uy0 * az - uz0 * ay, py = uz0 * ax - ux0 * az, pz = ux0 * ay - uy0 * ax;
  const pl = Math.hypot(px, py, pz) || 1;
  px /= pl; py /= pl; pz /= pl;
  const qx = uy0 * pz - uz0 * py, qy = uz0 * px - ux0 * pz, qz = ux0 * py - uy0 * px;

  const out: Stroke[] = [];
  const n = segs ?? Math.max(3, Math.min(12, Math.ceil(len / 18)));
  for (let pass = 0; pass < (double ? 2 : 1); pass++) {
    const d = pass === 1 ? half : o;
    const diverge = 0.2 + rng() * 0.2;
    const bow = off((BOWING * MAX_OFF * len) / 200, rng, rough, gain);
    const ang = rng() * Math.PI * 2;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const bx = (px * ca + qx * sa) * bow, by = (py * ca + qy * sa) * bow, bz = (pz * ca + qz * sa) * bow;
    const r = () => off(d, rng, rough, gain);
    const p0x = a[0] + r(), p0y = a[1] + r(), p0z = a[2] + r();
    const c1x = a[0] + dx * diverge + bx + r(), c1y = a[1] + dy * diverge + by + r(), c1z = a[2] + dz * diverge + bz + r();
    const c2x = a[0] + dx * 2 * diverge + bx + r(), c2y = a[1] + dy * 2 * diverge + by + r(), c2z = a[2] + dz * 2 * diverge + bz + r();
    const p3x = b[0] + r(), p3y = b[1] + r(), p3z = b[2] + r();
    const s: Stroke = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, mt = 1 - t;
      const w0 = mt * mt * mt, w1 = 3 * mt * mt * t, w2 = 3 * mt * t * t, w3 = t * t * t;
      s.push(
        w0 * p0x + w1 * c1x + w2 * c2x + w3 * p3x,
        w0 * p0y + w1 * c1y + w2 * c2y + w3 * p3y,
        w0 * p0z + w1 * c1z + w2 * c2z + w3 * p3z,
      );
    }
    out.push(s);
  }
  return out;
}

/** Uniform Catmull-Rom through all points. */
export function catmullRom(pts: P3[], perSpan: number, inner = false): Stroke {
  const out: Stroke = [];
  const n = pts.length;
  if (n === 0) return out;
  if (n < 3) {
    for (const p of pts) out.push(p[0], p[1], p[2]);
    return out;
  }
  const from = inner ? 1 : 0;
  const to = inner ? n - 2 : n - 1;
  for (let i = from; i < to; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n - 1, i + 2)];
    for (let j = 0; j < perSpan; j++) {
      const t = j / perSpan, t2 = t * t, t3 = t2 * t;
      for (let k = 0; k < 3; k++) {
        out.push(
          0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3),
        );
      }
    }
  }
  const last = pts[to];
  out.push(last[0], last[1], last[2]);
  return out;
}

/** A smooth curve through the points, drawn once or twice with slightly different control points. */
export function sketchCurve(pts: P3[], rng: Rng, rough: number, double = true): Stroke[] {
  if (pts.length < 3) return sketchLine(pts[0], pts[pts.length - 1], rng, rough, double);
  const out: Stroke[] = [];
  for (let pass = 0; pass < (double && rough > 0 ? 2 : 1); pass++) {
    const d = pass === 0 ? 1 : 1.5;
    const jit = pts.map((p) => [p[0] + off(d, rng, rough), p[1] + off(d, rng, rough), p[2] + off(d, rng, rough)] as P3);
    out.push(catmullRom(jit, 12));
  }
  return out;
}

/** An ellipse centred at c with semi-axis vectors u and v. */
export function sketchEllipse(c: P3, u: P3, v: P3, rng: Rng, rough: number, double = true): Stroke[] {
  const ru = Math.hypot(u[0], u[1], u[2]), rv = Math.hypot(v[0], v[1], v[2]);
  if (ru < 1e-6 || rv < 1e-6) return [];
  const eu: P3 = [u[0] / ru, u[1] / ru, u[2] / ru], ev: P3 = [v[0] / rv, v[1] / rv, v[2] / rv];
  const en: P3 = [eu[1] * ev[2] - eu[2] * ev[1], eu[2] * ev[0] - eu[0] * ev[2], eu[0] * ev[1] - eu[1] * ev[0]];
  const map = (x: number, y: number, z: number): P3 => [
    c[0] + eu[0] * x + ev[0] * y + en[0] * z,
    c[1] + eu[1] * x + ev[1] * y + en[1] * z,
    c[2] + eu[2] * x + ev[2] * y + en[2] * z,
  ];
  if (rough <= 0) {
    const s: Stroke = [];
    const N = 64;
    for (let i = 0; i <= N; i++) {
      const a = (i / N) * Math.PI * 2;
      s.push(...map(ru * Math.cos(a), rv * Math.sin(a), 0));
    }
    return [s];
  }
  const avg = Math.sqrt((ru * ru + rv * rv) / 2);
  const steps = Math.ceil(Math.max(9, (9 / Math.sqrt(200)) * Math.sqrt(2 * Math.PI * avg)));
  const inc = (Math.PI * 2) / steps;
  const rx = ru + off(ru * 0.05, rng, rough), ry = rv + off(rv * 0.05, rng, rough);
  const lim = Math.min(1, Math.min(ru, rv) / 8);
  const range = (min: number, max: number) => rough * (rng() * (max - min) + min);
  const out: Stroke[] = [];
  for (let pass = 0; pass < (double ? 2 : 1); pass++) {
    const d = (pass === 0 ? 1 : 1.5) * lim;
    const overlap = inc * range(0.1, range(0.4, 1));
    const r = () => off(d, rng, rough);
    const rad = off(0.5, rng, rough) - Math.PI / 2;
    const pts: P3[] = [];
    pts.push(map(r() + 0.9 * rx * Math.cos(rad - inc), r() + 0.9 * ry * Math.sin(rad - inc), r() * 0.5));
    const end = Math.PI * 2 + rad - 0.01;
    for (let a = rad; a < end; a += inc) pts.push(map(r() + rx * Math.cos(a), r() + ry * Math.sin(a), r() * 0.5));
    pts.push(map(r() + rx * Math.cos(rad + Math.PI * 2 + overlap * 0.5), r() + ry * Math.sin(rad + Math.PI * 2 + overlap * 0.5), r() * 0.5));
    pts.push(map(r() + 0.98 * rx * Math.cos(rad + overlap), r() + 0.98 * ry * Math.sin(rad + overlap), r() * 0.5));
    pts.push(map(r() + 0.9 * rx * Math.cos(rad + overlap * 0.5), r() + 0.9 * ry * Math.sin(rad + overlap * 0.5), r() * 0.5));
    out.push(catmullRom(pts, 6, true));
  }
  return out;
}

/** Add points so no straight piece is longer than maxSeg (closed loop). */
export function densifyLoop(pts: P3[], maxSeg: number): P3[] {
  const out: P3[] = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const n = Math.max(1, Math.ceil(len / maxSeg));
    for (let j = 0; j < n; j++) {
      const t = j / n;
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]);
    }
  }
  return out;
}

/** A closed loop on a plane (normal n) with a smooth, connected wobble. */
export function wobbleLoop(pts: P3[], n: P3, rng: Rng, rough: number): Stroke {
  const N = pts.length;
  const acc: number[] = [0];
  for (let i = 0; i < N; i++) {
    const a = pts[i], b = pts[(i + 1) % N];
    acc.push(acc[i] + Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]));
  }
  const L = acc[N] || 1;
  const amp = rough * 1.1 * Math.min(1, L / 160);
  const ph = [rng(), rng(), rng(), rng(), rng()].map((x) => x * Math.PI * 2);
  const out: Stroke = [];
  for (let i = 0; i <= N; i++) {
    const k = i % N;
    const p = pts[k], prev = pts[(k - 1 + N) % N], next = pts[(k + 1) % N];
    let tx = next[0] - prev[0], ty = next[1] - prev[1], tz = next[2] - prev[2];
    const tl = Math.hypot(tx, ty, tz) || 1;
    tx /= tl; ty /= tl; tz /= tl;
    const sx = ty * n[2] - tz * n[1], sy = tz * n[0] - tx * n[2], sz = tx * n[1] - ty * n[0];
    const t = (acc[k] / L) * Math.PI * 2;
    const d1 = amp * (0.55 * Math.sin(t + ph[0]) + 0.3 * Math.sin(2 * t + ph[1]) + 0.15 * Math.sin(5 * t + ph[2]));
    const d2 = amp * 0.35 * (0.6 * Math.sin(2 * t + ph[3]) + 0.4 * Math.sin(3 * t + ph[4]));
    out.push(p[0] + sx * d1 + n[0] * d2, p[1] + sy * d1 + n[1] * d2, p[2] + sz * d1 + n[2] * d2);
  }
  return out;
}

/** Replace each corner of a 2D polygon with a small curve. */
export function roundedPolygon(pts: P2[], radius: number): P2[] {
  const out: P2[] = [];
  const N = pts.length;
  for (let i = 0; i < N; i++) {
    const prev = pts[(i - 1 + N) % N], cur = pts[i], next = pts[(i + 1) % N];
    const l1 = Math.hypot(prev[0] - cur[0], prev[1] - cur[1]) || 1;
    const l2 = Math.hypot(next[0] - cur[0], next[1] - cur[1]) || 1;
    const r = Math.min(radius, l1 / 2, l2 / 2);
    const ax = cur[0] + ((prev[0] - cur[0]) / l1) * r, ay = cur[1] + ((prev[1] - cur[1]) / l1) * r;
    const bx = cur[0] + ((next[0] - cur[0]) / l2) * r, by = cur[1] + ((next[1] - cur[1]) / l2) * r;
    const K = 6;
    for (let j = 0; j <= K; j++) {
      const t = j / K, mt = 1 - t;
      out.push([mt * mt * ax + 2 * mt * t * cur[0] + t * t * bx, mt * mt * ay + 2 * mt * t * cur[1] + t * t * by]);
    }
  }
  return out;
}

/** Parallel lines clipped to a polygon. Returns pairs of 2D end points. */
export function hachureLines(poly: P2[], gap: number, angle: number, rng: Rng, rough: number, maxLines = 260): [P2, P2][] {
  const ca = Math.cos(-angle), sa = Math.sin(-angle);
  const rot = poly.map(([x, y]) => [x * ca - y * sa, x * sa + y * ca] as P2);
  let minY = Infinity, maxY = -Infinity;
  for (const p of rot) { if (p[1] < minY) minY = p[1]; if (p[1] > maxY) maxY = p[1]; }
  const span = maxY - minY;
  if (!(span > 0)) return [];
  let g = Math.max(gap, 0.5);
  if (span / g > maxLines) g = span / maxLines;
  const cb = Math.cos(angle), sb = Math.sin(angle);
  const back = (x: number, y: number): P2 => [x * cb - y * sb, x * sb + y * cb];
  const out: [P2, P2][] = [];
  const j = rough * 0.6;
  for (let y = minY + g * (0.35 + rng() * 0.3); y < maxY; y += g) {
    const xs: number[] = [];
    for (let i = 0; i < rot.length; i++) {
      const p = rot[i], q = rot[(i + 1) % rot.length];
      if ((p[1] <= y && q[1] > y) || (q[1] <= y && p[1] > y)) xs.push(p[0] + ((y - p[1]) / (q[1] - p[1])) * (q[0] - p[0]));
    }
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      if (xs[i + 1] - xs[i] < 0.5) continue;
      out.push([
        back(xs[i] + (rng() - 0.5) * j, y + (rng() - 0.5) * j),
        back(xs[i + 1] + (rng() - 0.5) * j, y + (rng() - 0.5) * j),
      ]);
    }
  }
  return out;
}

/** Append a stroke to a flat list of segments (x1,y1,z1,x2,y2,z2,...). */
export function strokeToSegments(s: Stroke, out: number[]) {
  for (let i = 0; i + 5 < s.length; i += 3) out.push(s[i], s[i + 1], s[i + 2], s[i + 3], s[i + 4], s[i + 5]);
}
