import { Quaternion, Vector3 } from 'three';
import { randomId, randomSeed } from './random';
import { catmullRom } from './sketch';
import { isFlat, raycastShape } from './shapes';
import {
  type El, type ElBase, type FreedrawEl, type ImageEl, type ItemStyle, type LinearEl, type LinearType,
  type Quat, type ShapeEl, type ShapeType, type TextEl, type Vec3,
  hasPoints, isLinear, isShape,
} from './types';

const r3 = (x: number) => Math.round(x * 1000) / 1000;
export const v3 = (a: Vec3) => new Vector3(a[0], a[1], a[2]);
export const qt = (q: Quat) => new Quaternion(q[0], q[1], q[2], q[3]);
export const toVec3 = (v: Vector3): Vec3 => [r3(v.x), r3(v.y), r3(v.z)];
export const toQuat = (q: Quaternion): Quat => [
  Math.round(q.x * 1e6) / 1e6, Math.round(q.y * 1e6) / 1e6, Math.round(q.z * 1e6) / 1e6, Math.round(q.w * 1e6) / 1e6,
];

function base(type: El['type'], style: ItemStyle): ElBase {
  return {
    id: randomId(),
    type,
    pos: [0, 0, 0],
    rot: [0, 0, 0, 1],
    size: [0, 0, 0],
    strokeColor: style.strokeColor,
    backgroundColor: style.backgroundColor,
    fillStyle: style.fillStyle,
    strokeWidth: style.strokeWidth,
    strokeStyle: style.strokeStyle,
    roughness: style.roughness,
    round: style.round,
    opacity: style.opacity,
    seed: randomSeed(),
    groupIds: [],
    locked: false,
  };
}

export function newShape(type: ShapeType, style: ItemStyle): ShapeEl {
  return { ...base(type, style), type };
}

export function newLinear(type: LinearType, style: ItemStyle, origin: Vector3): LinearEl {
  return {
    ...base(type, style),
    type,
    pos: toVec3(origin),
    points: [[0, 0, 0], [0, 0, 0]],
    startBinding: null,
    endBinding: null,
    startArrowhead: type === 'arrow' ? style.startArrowhead : null,
    endArrowhead: type === 'arrow' ? style.endArrowhead : null,
  };
}

export function newFreedraw(style: ItemStyle, origin: Vector3): FreedrawEl {
  return { ...base('freedraw', style), type: 'freedraw', pos: toVec3(origin), points: [[0, 0, 0]], round: false };
}

export function newText(style: ItemStyle, text = ''): TextEl {
  return {
    ...base('text', style),
    type: 'text',
    backgroundColor: 'transparent',
    text,
    fontSize: style.fontSize,
    fontFamily: style.fontFamily,
    textAlign: style.textAlign,
    containerId: null,
    billboard: true,
  };
}

export function newImage(style: ItemStyle, fileId: string, w: number, h: number): ImageEl {
  return {
    ...base('image', style),
    type: 'image',
    backgroundColor: 'transparent',
    strokeColor: 'transparent',
    size: [w, h, 0],
    fileId,
    billboard: false,
  };
}

export interface Bounds {
  min: Vec3;
  max: Vec3;
}

/** Extents in the element's own frame. */
export function localBounds(el: El): Bounds {
  if (hasPoints(el)) {
    const min: Vec3 = [Infinity, Infinity, Infinity], max: Vec3 = [-Infinity, -Infinity, -Infinity];
    for (const p of el.points) {
      for (let k = 0; k < 3; k++) {
        if (p[k] < min[k]) min[k] = p[k];
        if (p[k] > max[k]) max[k] = p[k];
      }
    }
    if (!el.points.length) return { min: [0, 0, 0], max: [0, 0, 0] };
    return { min, max };
  }
  const [w, h, d] = el.size;
  return { min: [-w / 2, -h / 2, -d / 2], max: [w / 2, h / 2, d / 2] };
}

export function worldPoint(el: El, p: Vec3): Vector3 {
  return v3(p).applyQuaternion(qt(el.rot)).add(v3(el.pos));
}

export function toLocal(el: El, w: Vector3): Vec3 {
  const p = w.clone().sub(v3(el.pos)).applyQuaternion(qt(el.rot).invert());
  return [r3(p.x), r3(p.y), r3(p.z)];
}

/** Centre of the element's bounds in world space. */
export function centerOf(el: El): Vector3 {
  const b = localBounds(el);
  return worldPoint(el, [(b.min[0] + b.max[0]) / 2, (b.min[1] + b.max[1]) / 2, (b.min[2] + b.max[2]) / 2]);
}

export function cornersOf(el: El, pos = v3(el.pos), q = qt(el.rot)): Vector3[] {
  const b = localBounds(el);
  const out: Vector3[] = [];
  for (const x of [b.min[0], b.max[0]]) for (const y of [b.min[1], b.max[1]]) for (const z of [b.min[2], b.max[2]]) {
    out.push(new Vector3(x, y, z).applyQuaternion(q).add(pos));
  }
  return out;
}

const pathCache = new WeakMap<object, number[]>();
/** The drawn centre line of a line, arrow or freehand stroke (flat local xyz). */
export function pathOf(el: LinearEl | FreedrawEl): number[] {
  let p = pathCache.get(el);
  if (p) return p;
  if (isLinear(el) && el.round && el.points.length > 2) p = catmullRom(el.points, 10);
  else {
    p = [];
    for (const q of el.points) p.push(q[0], q[1], q[2]);
  }
  pathCache.set(el, p);
  return p;
}

/** Point halfway along the path (local), by length. */
export function pathMidpoint(el: LinearEl): Vec3 {
  const p = pathOf(el);
  let total = 0;
  for (let i = 3; i < p.length; i += 3) total += Math.hypot(p[i] - p[i - 3], p[i + 1] - p[i - 2], p[i + 2] - p[i - 1]);
  let acc = 0;
  for (let i = 3; i < p.length; i += 3) {
    const l = Math.hypot(p[i] - p[i - 3], p[i + 1] - p[i - 2], p[i + 2] - p[i - 1]);
    if (acc + l >= total / 2 && l > 0) {
      const t = (total / 2 - acc) / l;
      return [p[i - 3] + (p[i] - p[i - 3]) * t, p[i - 2] + (p[i + 1] - p[i - 2]) * t, p[i - 1] + (p[i + 2] - p[i - 1]) * t];
    }
    acc += l;
  }
  return [p[0] ?? 0, p[1] ?? 0, p[2] ?? 0];
}

/** Move, rotate and uniformly scale an element about a pivot. */
export function transformEl<T extends El>(el: T, pivot: Vector3, q: Quaternion | null, scale: number, translate: Vector3 | null): T {
  const pos = v3(el.pos).sub(pivot);
  if (scale !== 1) pos.multiplyScalar(scale);
  if (q) pos.applyQuaternion(q);
  pos.add(pivot);
  if (translate) pos.add(translate);
  const next = { ...el, pos: toVec3(pos) } as T;
  if (q) next.rot = toQuat(q.clone().multiply(qt(el.rot)).normalize());
  if (scale !== 1) {
    next.size = [r3(el.size[0] * scale), r3(el.size[1] * scale), r3(el.size[2] * scale)];
    if (hasPoints(el)) (next as unknown as LinearEl).points = el.points.map((p) => [r3(p[0] * scale), r3(p[1] * scale), r3(p[2] * scale)] as Vec3);
    if (el.type === 'text') (next as unknown as TextEl).fontSize = Math.max(2, r3(el.fontSize * scale));
  }
  return next;
}

/** Stretch along one local axis. `q` is the orientation the element is shown with. */
export function resizeAxis<T extends El>(el: T, q: Quaternion, axis: 0 | 1 | 2, sign: number, newSize: number, fromCenter: boolean): T {
  if (hasPoints(el)) {
    const b = localBounds(el);
    const ext = b.max[axis] - b.min[axis];
    if (ext < 1e-6) return el;
    const f = newSize / ext;
    const anchor = fromCenter ? (b.min[axis] + b.max[axis]) / 2 : sign > 0 ? b.min[axis] : b.max[axis];
    const points = el.points.map((p) => {
      const n: Vec3 = [p[0], p[1], p[2]];
      n[axis] = r3(anchor + (p[axis] - anchor) * f);
      return n;
    });
    return { ...el, points };
  }
  const size: Vec3 = [el.size[0], el.size[1], el.size[2]];
  const old = size[axis];
  size[axis] = r3(newSize);
  let pos = el.pos;
  if (!fromCenter) {
    const a = new Vector3(axis === 0 ? 1 : 0, axis === 1 ? 1 : 0, axis === 2 ? 1 : 0).applyQuaternion(q);
    pos = toVec3(v3(el.pos).addScaledVector(a, ((newSize - old) / 2) * sign));
  }
  return { ...el, size, pos };
}

/** Copies with fresh ids; links between the copies (groups, arrows, labels) are kept. */
export function cloneElements(els: El[], offset?: Vector3): El[] {
  const idMap = new Map<string, string>();
  const groupMap = new Map<string, string>();
  for (const e of els) idMap.set(e.id, randomId());
  return els.map((e) => {
    const n = { ...e, id: idMap.get(e.id)!, seed: randomSeed() } as El;
    delete n.note; // a copy gets a note of its own when it is asked for one
    if (n.tasks) n.tasks = n.tasks.map((t) => ({ ...t, id: randomId() })); // and its tasks are new tasks
    n.groupIds = e.groupIds.map((g) => {
      if (!groupMap.has(g)) groupMap.set(g, randomId());
      return groupMap.get(g)!;
    });
    if (offset) n.pos = [r3(e.pos[0] + offset.x), r3(e.pos[1] + offset.y), r3(e.pos[2] + offset.z)];
    if (isLinear(e)) {
      const l = n as LinearEl;
      l.startBinding = e.startBinding && idMap.has(e.startBinding.elementId) ? { elementId: idMap.get(e.startBinding.elementId)! } : null;
      l.endBinding = e.endBinding && idMap.has(e.endBinding.elementId) ? { elementId: idMap.get(e.endBinding.elementId)! } : null;
    }
    if (e.type === 'text' && e.containerId) (n as TextEl).containerId = idMap.get(e.containerId) ?? null;
    return n;
  });
}

/** The given elements plus any labels attached to them. */
export function withLabels(els: El[], all: El[]): El[] {
  const ids = new Set(els.map((e) => e.id));
  const extra = all.filter((e) => e.type === 'text' && e.containerId && ids.has(e.containerId) && !ids.has(e.id));
  return extra.length ? [...els, ...extra] : els;
}

export function labelOf(el: El, all: El[]): TextEl | undefined {
  return all.find((e) => e.type === 'text' && e.containerId === el.id) as TextEl | undefined;
}

// ---------- arrows attached to shapes ----------

const BIND_GAP = 6;

function attachPoint(shape: ShapeEl, from: Vector3): Vector3 {
  const c = v3(shape.pos);
  const dir = c.clone().sub(from);
  const L = dir.length();
  if (L < 1e-6) return c;
  dir.divideScalar(L);
  const qi = qt(shape.rot).invert();
  const o = from.clone().sub(c).applyQuaternion(qi);
  const d = dir.clone().applyQuaternion(qi);
  if (isFlat(shape.type)) {
    // meet the border on the side the arrow comes from, staying in the shape's plane
    const hx = Math.max(shape.size[0] / 2, 1e-6), hz = Math.max(shape.size[2] / 2, 1e-6);
    const ax = Math.abs(o.x) / hx, az = Math.abs(o.z) / hz;
    const m = shape.type === 'rectangle' ? Math.max(ax, az) : shape.type === 'rhombus' ? ax + az : Math.hypot(ax, az);
    if (m > 1.0001) {
      const bx = o.x / m, bz = o.z / m;
      const len = Math.hypot(bx, bz) || 1;
      return new Vector3(bx + (bx / len) * BIND_GAP, 0, bz + (bz / len) * BIND_GAP).applyQuaternion(qt(shape.rot)).add(c);
    }
  }
  const hit = raycastShape(shape.type, [shape.size[0] / 2, shape.size[1] / 2, shape.size[2] / 2], [o.x, o.y, o.z], [d.x, d.y, d.z]);
  if (!hit) return c;
  return from.clone().addScaledVector(dir, Math.max(0, hit.t - BIND_GAP));
}

function fixArrow(el: LinearEl, byId: Map<string, El>): LinearEl {
  const n = el.points.length;
  if (n < 2) return el;
  const sTarget = el.startBinding ? byId.get(el.startBinding.elementId) : undefined;
  const eTarget = el.endBinding ? byId.get(el.endBinding.elementId) : undefined;
  const sEl = sTarget && isShape(sTarget) ? sTarget : null;
  const eEl = eTarget && isShape(eTarget) ? eTarget : null;
  let next = el;
  if ((el.startBinding && !sEl) || (el.endBinding && !eEl)) {
    next = { ...el, startBinding: sEl ? el.startBinding : null, endBinding: eEl ? el.endBinding : null };
  }
  if (!sEl && !eEl) return next;
  const pts = el.points.map((p) => worldPoint(el, p));
  let points: Vec3[] | null = null;
  if (sEl) {
    const other = n === 2 && eEl ? v3(eEl.pos) : pts[1];
    const p = attachPoint(sEl, other);
    if (p.distanceTo(pts[0]) > 1e-2) {
      points = el.points.slice();
      points[0] = toLocal(el, p);
    }
  }
  if (eEl) {
    const other = n === 2 && sEl ? v3(sEl.pos) : pts[n - 2];
    const p = attachPoint(eEl, other);
    if (p.distanceTo(pts[n - 1]) > 1e-2) {
      points = points ?? el.points.slice();
      points[n - 1] = toLocal(el, p);
    }
  }
  return points ? { ...next, points } : next;
}

/** Keep the ends of attached arrows on the surface of the shapes they point at. */
export function resolveBindings(elements: El[]): El[] {
  let byId: Map<string, El> | null = null;
  let out = elements;
  for (let i = 0; i < elements.length; i++) {
    const el = elements[i];
    if (!isLinear(el) || (!el.startBinding && !el.endBinding)) continue;
    if (!byId) byId = new Map(elements.map((e) => [e.id, e]));
    const fixed = fixArrow(el, byId);
    if (fixed !== el) {
      if (out === elements) out = elements.slice();
      out[i] = fixed;
    }
  }
  return out;
}

/** Everything that shares the outermost group of any given element. */
export function expandGroups(ids: string[], all: El[]): string[] {
  const set = new Set(ids);
  const groups = new Set<string>();
  for (const el of all) if (set.has(el.id) && el.groupIds.length) groups.add(el.groupIds[el.groupIds.length - 1]);
  if (!groups.size) return ids;
  for (const el of all) if (el.groupIds.length && groups.has(el.groupIds[el.groupIds.length - 1])) set.add(el.id);
  return [...set];
}
