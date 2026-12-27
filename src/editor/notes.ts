// Notes: a shape can open a markdown note that is named after where the shape sits in the file,
// one level per dot, the way Dendron names notes: file.drawing.drawing.shape
import { pathIds } from './doc';
import { labelOf } from './elements';
import { type Doc, type El, isPortal, isShape } from './types';

/** One level of a note name: lower case, words joined by dashes, and no dots (a dot starts a new level). */
export function noteSegment(raw: string): string {
  return raw.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, '');
}

/**
 * The note a shape gets: the file's name, the drawings on the way down to it, then its own label.
 * A cube is named like the drawing inside it. Null when there is nothing to name it by.
 */
export function noteFor(doc: Doc, sceneId: string, el: El, all: El[], fileName: string): { name: string; title: string } | null {
  if (!isShape(el)) return null;
  // the top drawing goes by the file's name, so it is left out here
  const drawings = (id: string) => pathIds(doc, id).slice(1).map((i) => doc.scenes[i]?.name ?? '');
  let parts: string[];
  let title: string;
  if (isPortal(el)) {
    parts = drawings(el.sceneId);
    title = doc.scenes[el.sceneId]?.name ?? '';
  } else {
    title = (labelOf(el, all)?.text ?? '').replace(/\s+/g, ' ').trim();
    parts = [...drawings(sceneId), title];
  }
  const levels = [fileName, ...parts].map(noteSegment);
  if (!title || levels.some((level) => !level)) return null;
  return { name: levels.join('.'), title: title.charAt(0).toUpperCase() + title.slice(1) };
}
