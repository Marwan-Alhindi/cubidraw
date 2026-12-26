// A file is a tree of drawings. A drawing sits inside its parent as a cube (a box element carrying the
// child's id), so the tree is simply "which cubes are in which drawing". Everything here is pure data.
import { randomId } from './random';
import { type Doc, type El, type SceneNode, type ShapeEl, isPortal } from './types';

export const ROOT_NAME = 'root';

export function newDoc(elements: El[] = [], name = ROOT_NAME, id = randomId()): Doc {
  return { rootId: id, scenes: { [id]: { id, name, elements } } };
}

/** Names are path segments, so no dots; tidy whitespace. */
export function cleanName(raw: string): string {
  return raw.replace(/[./\\]+/g, '-').replace(/\s+/g, ' ').trim().slice(0, 60);
}

const portalsIn = (node: SceneNode): (ShapeEl & { sceneId: string })[] => node.elements.filter(isPortal);

const parents = new WeakMap<Doc, Map<string, string>>();
/** child id -> parent id, for every drawing that sits in another as a cube. */
export function parentMap(doc: Doc): Map<string, string> {
  let m = parents.get(doc);
  if (!m) {
    m = new Map();
    for (const node of Object.values(doc.scenes)) for (const p of portalsIn(node)) if (!m.has(p.sceneId)) m.set(p.sceneId, node.id);
    parents.set(doc, m);
  }
  return m;
}

export function childrenOf(doc: Doc, id: string): SceneNode[] {
  const node = doc.scenes[id];
  if (!node) return [];
  const out: SceneNode[] = [];
  for (const p of portalsIn(node)) {
    const c = doc.scenes[p.sceneId];
    if (c && !out.includes(c)) out.push(c);
  }
  return out;
}

/** Ids from the top drawing down to `id`. */
export function pathIds(doc: Doc, id: string): string[] {
  const pm = parentMap(doc);
  const out = [id];
  let cur = id;
  for (let guard = 0; guard < 200; guard++) {
    const p = pm.get(cur);
    if (!p || out.includes(p)) break;
    out.unshift(p);
    cur = p;
  }
  return out;
}

/** Dotted path, the way it is typed in lookup: `backend.api`. The top drawing is just its own name. */
export function pathOf(doc: Doc, id: string): string {
  const ids = pathIds(doc, id);
  const names = ids.map((i) => doc.scenes[i]?.name ?? '?');
  return names.length > 1 ? names.slice(1).join('.') : names[0];
}

export interface TreeRow {
  id: string;
  name: string;
  path: string;
  depth: number;
}

/** Every drawing in tree order. */
export function treeRows(doc: Doc): TreeRow[] {
  const out: TreeRow[] = [];
  const seen = new Set<string>();
  const walk = (id: string, depth: number, prefix: string) => {
    const node = doc.scenes[id];
    if (!node || seen.has(id)) return;
    seen.add(id);
    const path = depth === 0 ? node.name : prefix ? `${prefix}.${node.name}` : node.name;
    out.push({ id, name: node.name, path, depth });
    for (const c of childrenOf(doc, id)) walk(c.id, depth + 1, depth === 0 ? '' : path);
  };
  walk(doc.rootId, 0, '');
  return out;
}

export function findByPath(doc: Doc, path: string): string | null {
  const want = path.trim().toLowerCase();
  if (!want) return null;
  for (const row of treeRows(doc)) if (row.path.toLowerCase() === want) return row.id;
  return null;
}

/** A name no sibling is using yet. */
export function uniqueName(doc: Doc, parentId: string | null, wanted: string, exceptId?: string): string {
  const base = cleanName(wanted) || 'untitled';
  if (!parentId) return base;
  const taken = new Set(childrenOf(doc, parentId).filter((c) => c.id !== exceptId).map((c) => c.name.toLowerCase()));
  if (!taken.has(base.toLowerCase())) return base;
  for (let n = 2; n < 1000; n++) if (!taken.has(`${base}-${n}`.toLowerCase())) return `${base}-${n}`;
  return `${base}-${randomId(4)}`;
}

/** The drawings inside the given elements' cubes, all the way down (for copying them somewhere else). */
export function scenesUnder(doc: Doc, els: El[]): SceneNode[] {
  const out: SceneNode[] = [];
  const seen = new Set<string>();
  const walk = (id: string) => {
    const node = doc.scenes[id];
    if (!node || seen.has(id)) return;
    seen.add(id);
    out.push(node);
    for (const p of portalsIn(node)) walk(p.sceneId);
  };
  for (const el of els) if (isPortal(el)) walk(el.sceneId);
  return out;
}

/** Copy a drawing and everything nested in it under fresh ids. Returns the new nodes and the id of the copy. */
function cloneSubtree(scenes: Record<string, SceneNode>, id: string, stack: Set<string>): { nodes: SceneNode[]; id: string } {
  const src = scenes[id];
  const newId = randomId();
  if (!src || stack.has(id)) return { nodes: [{ id: newId, name: src?.name ?? 'untitled', elements: [] }], id: newId };
  stack.add(id);
  const nodes: SceneNode[] = [];
  const elements = src.elements.map((el) => {
    if (!isPortal(el)) return el;
    const sub = cloneSubtree(scenes, el.sceneId, stack);
    nodes.push(...sub.nodes);
    return { ...el, sceneId: sub.id };
  });
  stack.delete(id);
  nodes.push({ id: newId, name: src.name, elements });
  return { nodes, id: newId };
}

/**
 * Put the tree back in order after an edit:
 * a cube without a drawing gets an empty one, a duplicated cube gets its own copy of the drawing,
 * sibling names are made unique, and drawings whose cube is gone are dropped.
 * Returns the same object when there was nothing to fix.
 */
export function reconcile(doc: Doc): Doc {
  const scenes: Record<string, SceneNode> = { ...doc.scenes };
  let changed = false;
  const seen = new Set<string>([doc.rootId]);
  const visit = (id: string, trail: Set<string>) => {
    const node = scenes[id];
    if (!node) return;
    const names = new Set<string>();
    let elements: El[] | null = null;
    node.elements.forEach((el, i) => {
      if (!isPortal(el)) return;
      let sid = el.sceneId;
      if (!scenes[sid]) {
        scenes[sid] = { id: sid, name: 'untitled', elements: [] };
        changed = true;
      } else if (seen.has(sid) || trail.has(sid)) {
        const copy = cloneSubtree(scenes, sid, new Set(trail));
        for (const n of copy.nodes) scenes[n.id] = n;
        sid = copy.id;
        (elements ??= node.elements.slice())[i] = { ...el, sceneId: sid };
        changed = true;
      }
      seen.add(sid);
      // unique names among the cubes of one drawing
      const child = scenes[sid];
      let name = cleanName(child.name) || 'untitled';
      if (names.has(name.toLowerCase())) {
        let n = 2;
        while (names.has(`${name}-${n}`.toLowerCase())) n++;
        name = `${name}-${n}`;
      }
      names.add(name.toLowerCase());
      if (name !== child.name) {
        scenes[sid] = { ...child, name };
        changed = true;
      }
    });
    if (elements) scenes[id] = { ...node, elements };
    const next = new Set(trail).add(id);
    for (const p of portalsIn(scenes[id])) visit(p.sceneId, next);
  };
  visit(doc.rootId, new Set());
  for (const id of Object.keys(scenes)) {
    if (!seen.has(id)) {
      delete scenes[id];
      changed = true;
    }
  }
  return changed ? { rootId: doc.rootId, scenes } : doc;
}

/** Cheap check for whether an edit touched any cubes, so `reconcile` only runs when it has to. */
export function portalKey(els: El[]): string {
  let k = '';
  for (const el of els) if (isPortal(el)) k += el.sceneId + ',';
  return k;
}
