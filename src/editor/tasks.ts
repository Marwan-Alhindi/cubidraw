// Tasks: things to do, kept on the shapes they are about. A cube counts its own and everything inside it.
import { pathIds } from './doc';
import { labelOf } from './elements';
import { type Doc, type El, type Task, isPortal } from './types';

export interface PlacedTask {
  task: Task;
  el: El;
  sceneId: string;
}

/** Every task in the file, with the shape and the drawing it sits in. */
export function allTasks(doc: Doc): PlacedTask[] {
  const out: PlacedTask[] = [];
  for (const node of Object.values(doc.scenes)) {
    for (const el of node.elements) for (const task of el.tasks ?? []) out.push({ task, el, sceneId: node.id });
  }
  return out;
}

export interface Count {
  done: number;
  total: number;
}

const totals = new WeakMap<Doc, Map<string, Count>>();
/** Done and total for a whole drawing, with the drawings inside its cubes. */
function countScene(doc: Doc, id: string, trail: Set<string>): Count {
  let cache = totals.get(doc);
  if (!cache) totals.set(doc, (cache = new Map()));
  const known = cache.get(id);
  if (known) return known;
  const sum: Count = { done: 0, total: 0 };
  const node = doc.scenes[id];
  if (node && !trail.has(id)) {
    trail.add(id);
    for (const el of node.elements) {
      for (const t of el.tasks ?? []) { sum.total++; if (t.done) sum.done++; }
      if (isPortal(el)) {
        const inner = countScene(doc, el.sceneId, trail);
        sum.done += inner.done;
        sum.total += inner.total;
      }
    }
    trail.delete(id);
  }
  cache.set(id, sum);
  return sum;
}

/** Done and total for a shape: its own tasks, and for a cube those of everything inside it as well. */
export function taskCount(doc: Doc, el: El): Count {
  const own = el.tasks ?? [];
  const sum: Count = { done: own.filter((t) => t.done).length, total: own.length };
  if (isPortal(el)) {
    const inner = countScene(doc, el.sceneId, new Set());
    sum.done += inner.done;
    sum.total += inner.total;
  }
  return sum;
}

/** Where a task sits, in words: the file, the drawings on the way down, then the shape it is on. */
export function taskPlace(doc: Doc, sceneId: string, el: El, fileName: string): string {
  const names = pathIds(doc, sceneId).slice(1).map((id) => doc.scenes[id]?.name ?? '');
  const own = isPortal(el)
    ? doc.scenes[el.sceneId]?.name ?? ''
    : (labelOf(el, doc.scenes[sceneId]?.elements ?? [])?.text ?? '').replace(/\s+/g, ' ').trim();
  if (names[0] === fileName) names.shift(); // a file whose drawing was shrunk into a cube of the same name
  return [fileName, ...names, own].filter(Boolean).join(' > ');
}
