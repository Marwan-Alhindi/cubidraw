// Finding what is under the pointer.
import { Quaternion, Ray, Vector3 } from 'three';
import { pathOf } from './elements';
import type { Renderer } from './renderer';
import { flatBorderDistance, isFlat, raycastShape } from './shapes';
import { type El, hasPoints, isShape } from './types';

export interface Hit {
  el: El;
  /** Distance along the pointer ray. */
  t: number;
  point: Vector3;
  /** Surface direction at the hit (world), when the element has a surface. */
  normal: Vector3 | null;
}

export interface PickOptions {
  exclude?: Set<string>;
  /** Only solid shapes (used when drawing onto surfaces). */
  shapesOnly?: boolean;
  /** Return labels themselves instead of the element they belong to. */
  rawLabels?: boolean;
  /** Treat unfilled flat shapes as solid (normally only their outline can be hit). */
  flatInterior?: boolean;
}

/** Closest approach between a ray (unit direction) and the infinite line p0 + s*dir. Returns s. */
export function lineParam(ray: Ray, p0: Vector3, dir: Vector3): number | null {
  const w0 = ray.origin.clone().sub(p0);
  const B = ray.direction.dot(dir), C = dir.dot(dir), D = ray.direction.dot(w0), E = dir.dot(w0);
  const denom = C - B * B;
  if (Math.abs(denom) < 1e-6) return null;
  return (E - B * D) / denom;
}

export function pick(r: Renderer, elements: El[], x: number, y: number, opts: PickOptions = {}): Hit | null {
  const ray = r.ray(x, y);
  const byId = new Map(elements.map((e) => [e.id, e]));
  const o = new Vector3(), d = new Vector3(), qi = new Quaternion();
  let best: Hit | null = null;
  let bestT = Infinity;
  const fdot = ray.direction.dot(r.forward);
  const ppuAt = (t: number) => r.height / 2 / (Math.tan((r.camera.fov * Math.PI) / 360) * Math.max(r.camera.near, t * fdot));

  for (let idx = 0; idx < elements.length; idx++) {
    const el = elements[idx];
    if (opts.exclude?.has(el.id)) continue;
    if (opts.shapesOnly && !isShape(el)) continue;
    const pose = r.pose(el);
    qi.copy(pose.quat).invert();
    o.copy(ray.origin).sub(pose.pos).applyQuaternion(qi);
    d.copy(ray.direction).applyQuaternion(qi);
    let t = -1;
    let n: Vector3 | null = null;
    let bias = 0;

    if (isShape(el) && isFlat(el.type)) {
      if (Math.abs(d.y) < 1e-6) continue;
      const tt = -o.y / d.y;
      if (tt <= 0) continue;
      const dist = flatBorderDistance(el.type, [el.size[0] / 2, 0, el.size[2] / 2], o.x + d.x * tt, o.z + d.z * tt);
      const tol = 8 / ppuAt(tt);
      const outlineOnly = el.backgroundColor === 'transparent' && !opts.flatInterior;
      if (outlineOnly ? Math.abs(dist) > tol : dist > tol * 0.4) continue;
      t = tt;
      n = new Vector3(0, d.y > 0 ? -1 : 1, 0).applyQuaternion(pose.quat);
      // of two flat shapes in the same plane, the later one is on top
      bias = 0.02 + idx * 1e-4;
    } else if (isShape(el)) {
      const hit = raycastShape(el.type, [Math.max(0.01, el.size[0] / 2), Math.max(0.01, el.size[1] / 2), Math.max(0.01, el.size[2] / 2)], [o.x, o.y, o.z], [d.x, d.y, d.z]);
      if (!hit) continue;
      t = hit.t;
      n = new Vector3(hit.n[0], hit.n[1], hit.n[2]).applyQuaternion(pose.quat);
    } else if (hasPoints(el)) {
      const p = pathOf(el);
      const tolPx = Math.max(9, 5 + el.strokeWidth);
      let found = Infinity;
      for (let i = 0; i + 5 < p.length || (p.length === 3 && i === 0); i += 3) {
        const ax = p[i], ay = p[i + 1], az = p[i + 2];
        const single = p.length === 3;
        const ux = single ? 0 : p[i + 3] - ax, uy = single ? 0 : p[i + 4] - ay, uz = single ? 0 : p[i + 5] - az;
        const wx = o.x - ax, wy = o.y - ay, wz = o.z - az;
        const B = d.x * ux + d.y * uy + d.z * uz, C = ux * ux + uy * uy + uz * uz;
        const D = d.x * wx + d.y * wy + d.z * wz, E = ux * wx + uy * wy + uz * wz;
        const denom = C - B * B;
        let s = denom > 1e-9 ? (E - B * D) / denom : 0;
        s = Math.min(1, Math.max(0, s));
        const tr = B * s - D;
        if (tr <= 0) { if (single) break; continue; }
        const dist = Math.hypot(wx + d.x * tr - ux * s, wy + d.y * tr - uy * s, wz + d.z * tr - uz * s);
        const ppu = ppuAt(tr);
        if (dist * ppu <= tolPx + (el.strokeWidth * ppu) / 2 && tr < found) found = tr;
        if (single) break;
      }
      if (found === Infinity) continue;
      t = found;
      bias = 4;
    } else {
      // text and images are flat rectangles
      if (Math.abs(d.z) < 1e-6) continue;
      const tt = -o.z / d.z;
      if (tt <= 0) continue;
      const px = o.x + d.x * tt, py = o.y + d.y * tt;
      const pad = 3;
      if (Math.abs(px) > el.size[0] / 2 + pad || Math.abs(py) > el.size[1] / 2 + pad) continue;
      t = tt;
      n = new Vector3(0, 0, d.z < 0 ? 1 : -1).applyQuaternion(pose.quat);
      bias = 1;
    }

    if (t - bias < bestT) {
      let target: El = el;
      if (el.type === 'text' && el.containerId && !opts.rawLabels) target = byId.get(el.containerId) ?? el;
      if (opts.exclude?.has(target.id)) continue;
      bestT = t - bias;
      best = { el: target, t, point: ray.origin.clone().addScaledVector(ray.direction, t), normal: n };
    }
  }
  return best;
}
