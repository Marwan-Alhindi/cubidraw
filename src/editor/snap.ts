// Snapping maths: lining boxes up with each other, and working out what something comes to rest on.
import { Vector3 } from 'three';

export interface Aabb {
  id: string;
  min: Vector3;
  max: Vector3;
}

/** A line drawn in the scene to show what something snapped to. */
export interface Guide {
  a: Vector3;
  b: Vector3;
}

export function aabbFrom(points: Vector3[], id = ''): Aabb {
  const min = new Vector3(Infinity, Infinity, Infinity), max = new Vector3(-Infinity, -Infinity, -Infinity);
  for (const p of points) { min.min(p); max.max(p); }
  return { id, min, max };
}

function guideFor(k: number, v: number, m0: Vector3, m1: Vector3, o: Aabb): Guide {
  if (k === 1) {
    // same height: join the two at that height
    return {
      a: new Vector3((m0.x + m1.x) / 2, v, (m0.z + m1.z) / 2),
      b: new Vector3((o.min.x + o.max.x) / 2, v, (o.min.z + o.max.z) / 2),
    };
  }
  const y = Math.min(m0.y, o.min.y);
  if (k === 0) return { a: new Vector3(v, y, Math.min(m0.z, o.min.z)), b: new Vector3(v, y, Math.max(m1.z, o.max.z)) };
  return { a: new Vector3(Math.min(m0.x, o.min.x), y, v), b: new Vector3(Math.max(m1.x, o.max.x), y, v) };
}

/**
 * Line a box up with other boxes on the given axes: edges with edges (which includes touching faces) and
 * centres with centres. Returns how far to shift it and the guide lines to show.
 */
export function snapBox(min: Vector3, max: Vector3, others: Aabb[], axes: number[], tol: number): { shift: Vector3; guides: Guide[] } {
  const shift = new Vector3();
  const snapped: number[] = [];
  const feats = (lo: number, hi: number) => [lo, (lo + hi) / 2, hi];
  for (const k of axes) {
    const a = feats(min.getComponent(k), max.getComponent(k));
    let best = tol, bestD = 0, found = false;
    for (const o of others) {
      const b = feats(o.min.getComponent(k), o.max.getComponent(k));
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
        if ((i === 1) !== (j === 1)) continue;
        const d = b[j] - a[i];
        if (Math.abs(d) <= best) { best = Math.abs(d); bestD = d; found = true; }
      }
    }
    if (found) { shift.setComponent(k, bestD); snapped.push(k); }
  }
  const guides: Guide[] = [];
  const m0 = min.clone().add(shift), m1 = max.clone().add(shift);
  const seen = new Set<string>();
  for (const k of snapped) {
    const a = feats(m0.getComponent(k), m1.getComponent(k));
    // nearest objects first, so the guides that are drawn are the relevant ones
    const near = others.slice().sort((p, q) => gap(m0, m1, p) - gap(m0, m1, q));
    for (const o of near) {
      const b = feats(o.min.getComponent(k), o.max.getComponent(k));
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
        if ((i === 1) !== (j === 1) || Math.abs(b[j] - a[i]) > 0.02) continue;
        const key = `${k}:${Math.round(b[j] * 10)}`;
        if (seen.has(key) || guides.length >= 6) continue;
        seen.add(key);
        guides.push(guideFor(k, b[j], m0, m1, o));
      }
    }
  }
  return { shift, guides };
}

function gap(m0: Vector3, m1: Vector3, o: Aabb): number {
  const dx = Math.max(0, o.min.x - m1.x, m0.x - o.max.x);
  const dy = Math.max(0, o.min.y - m1.y, m0.y - o.max.y);
  const dz = Math.max(0, o.min.z - m1.z, m0.z - o.max.z);
  return dx + dy + dz;
}

/**
 * Where something `h` tall whose centre is over (x, z) comes to rest: on the ground, or on top of whatever
 * it would otherwise run into. Things floating high enough to pass under are ignored.
 */
export function restHeight(x: number, z: number, h: number, others: Aabb[]): { y: number; support: string | null } {
  let y = 0;
  let support: string | null = null;
  for (let iter = 0; iter < 8; iter++) {
    let next = y, hit: string | null = null;
    for (const o of others) {
      if (x < o.min.x || x > o.max.x || z < o.min.z || z > o.max.z) continue;
      if (o.min.y < y + Math.max(h, 1) - 0.01 && o.max.y > y + 0.01 && o.max.y > next) { next = o.max.y; hit = o.id; }
    }
    if (!hit) break;
    y = next;
    support = hit;
  }
  return { y, support };
}

/**
 * How far a box has to move sideways to stop overlapping the others: it is pushed out along the shallower
 * direction, so dragging something into a shape leaves the two touching instead of passing through.
 * Things it only rests on, or passes under or over, do not count.
 */
export function pushOut(min: Vector3, max: Vector3, others: Aabb[]): Vector3 {
  const shift = new Vector3();
  for (let iter = 0; iter < 4; iter++) {
    let moved = false;
    for (const o of others) {
      const a0x = min.x + shift.x, a1x = max.x + shift.x, a0z = min.z + shift.z, a1z = max.z + shift.z;
      if (max.y <= o.min.y + 0.01 || min.y >= o.max.y - 0.01) continue;
      const ox = Math.min(a1x - o.min.x, o.max.x - a0x), oz = Math.min(a1z - o.min.z, o.max.z - a0z);
      if (ox <= 0.01 || oz <= 0.01) continue;
      if (ox < oz) shift.x += a0x + a1x < o.min.x + o.max.x ? -ox : ox;
      else shift.z += a0z + a1z < o.min.z + o.max.z ? -oz : oz;
      moved = true;
    }
    if (!moved) break;
  }
  return shift;
}
