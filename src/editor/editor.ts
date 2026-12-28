// The editor store: scene data, UI state, undo/redo and every action the UI can trigger.
import { Euler, Quaternion, Vector3 } from 'three';
import { APP_NAME, DEFAULT_STYLE, FLAT_OF, GRID_SIZE, SOLID_OF } from './constants';
import {
  ROOT_NAME, childrenOf, cleanName, findByPath, newDoc, parentMap, pathIds, portalKey, reconcile, scenesUnder, uniqueName,
} from './doc';
import {
  cloneElements, cornersOf, expandGroups, newShape, qt, resizeAxis, resolveBindings, toQuat, toVec3, transformEl, v3, withLabels,
} from './elements';
import { noteFor } from './notes';
import { randomId } from './random';
import type { Renderer } from './renderer';
import { measureText } from './text';
import {
  type AppState, type CameraState, type Doc, type El, type FileData, type ImageEl, type ItemStyle, type LibraryItem,
  type SceneFile, type SceneNode, type ShapeEl, type Task, type TaskLink, type TaskSync, type TextEl, type ToolType, type Vec3,
  hasPoints, isBoundText, isFlatType, isLinear, isPortal, isShape,
} from './types';
import { newImage, newText } from './elements';

const EMPTY: El[] = [];

/** One undoable change: the whole file before and after, and which drawing was open each time. */
interface Step {
  before: Doc;
  beforeAt: string;
  after: Doc;
  afterAt: string;
}

export function fitText<T extends TextEl>(el: T): T {
  const { w, h } = measureText(el.text, el.fontSize, el.fontFamily);
  return { ...el, size: [w, h, 0] };
}

function initialState(): AppState {
  return {
    tool: 'selection',
    toolLocked: false,
    selectedIds: [],
    editingTextId: null,
    theme: 'light',
    viewBackgroundColor: '#ffffff',
    gridOn: true,
    snapOn: false,
    flatMode: false,
    objectSnap: true,
    zoom: 1,
    style: { ...DEFAULT_STYLE },
    dialog: null,
    menuOpen: false,
    libraryOpen: false,
    treeOpen: false,
    contextMenu: null,
    toast: null,
    pendingEraseIds: [],
    bindTargetId: null,
    multiPoint: false,
  };
}

const STYLE_RULES: Partial<Record<keyof ItemStyle, (el: El) => boolean>> = {
  strokeColor: (el) => el.type !== 'image',
  backgroundColor: isShape,
  fillStyle: isShape,
  strokeWidth: (el) => el.type !== 'text' && el.type !== 'image',
  strokeStyle: (el) => isShape(el) || isLinear(el),
  roughness: (el) => isShape(el) || isLinear(el),
  round: (el) => el.type === 'box' || el.type === 'diamond' || el.type === 'rectangle' || el.type === 'rhombus' || isLinear(el),
  opacity: () => true,
  fontFamily: (el) => el.type === 'text',
  fontSize: (el) => el.type === 'text',
  textAlign: (el) => el.type === 'text',
  startArrowhead: (el) => el.type === 'arrow',
  endArrowhead: (el) => el.type === 'arrow',
};

export interface ConfirmRequest {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel?: () => void;
}

export class Editor {
  /** Every drawing in the file. Never changed in place: each edit makes a new object. */
  doc: Doc = newDoc();
  /** The drawing on screen. */
  currentId: string = this.doc.rootId;
  /** Where the camera was left in each drawing. */
  cameras: Record<string, CameraState> = {};
  confirmRequest: ConfirmRequest | null = null;
  /** False where the host app owns Cmd+S / Cmd+O (the editor extension). */
  fileKeys = true;
  /** The name the file goes by in note names. Set where notes can be opened (the editor extension), null elsewhere. */
  noteRoot: string | null = null;
  /** Asks the host to open a note by name, making it first when there is none yet. */
  onOpenNote: ((name: string, title: string) => void) | null = null;
  /** What ties this file's tasks to a list outside the app. Kept apart from the drawings, so undo never loses a link. */
  taskSync: TaskSync = { links: {} };
  /** Set where tasks can be mirrored to such a list (the editor extension): asks for an exchange with it now. */
  onSyncTasks: (() => void) | null = null;
  /** How things stand with that list, for the panel. */
  sync: { connected: boolean; busy: boolean; note: string } = { connected: false, busy: false, note: '' };
  files: Record<string, FileData> = {};
  library: LibraryItem[] = [];
  state: AppState = initialState();
  renderer: Renderer | null = null;
  version = 0;
  clipboard: string | null = null;

  /** Called after anything that belongs in the saved file changes. */
  onChange: (() => void) | null = null;
  /** Called after moving to another drawing, which changes what is on screen but not the drawings. */
  onViewChange: (() => void) | null = null;
  /** Called with the name of a feature when it gets used (for anonymous usage counts on the public site). */
  onUsage: ((name: string) => void) | null = null;
  onLibraryChange: (() => void) | null = null;
  onPrefChange: (() => void) | null = null;
  openImagePicker: () => void = () => {};
  openScenePicker: () => void = () => {};
  saveSceneFile: () => void = () => {};
  startTextEdit: (id: string, isNew: boolean) => void = () => {};

  private listeners = new Set<() => void>();
  private undoStack: Step[] = [];
  private redoStack: Step[] = [];
  private committed: Doc = this.doc;
  private committedAt: string = this.currentId;
  private idMap: Map<string, El> | null = null;

  /** The elements of the drawing on screen. */
  get elements(): El[] {
    return this.doc.scenes[this.currentId]?.elements ?? EMPTY;
  }

  set elements(next: El[]) {
    const node = this.doc.scenes[this.currentId];
    if (!node || node.elements === next) return;
    this.doc = { rootId: this.doc.rootId, scenes: { ...this.doc.scenes, [this.currentId]: { ...node, elements: next } } };
  }
  private toastTimer = 0;

  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  };
  getVersion = () => this.version;

  private emit() {
    this.version++;
    for (const fn of this.listeners) fn();
  }

  // ---------- state ----------

  setState(patch: Partial<AppState>) {
    const saved = 'viewBackgroundColor' in patch || 'gridOn' in patch;
    this.state = { ...this.state, ...patch };
    this.emit();
    if (saved) this.onChange?.();
    if ('theme' in patch) this.onPrefChange?.();
  }

  byId(id: string): El | undefined {
    if (!this.idMap) this.idMap = new Map(this.elements.map((e) => [e.id, e]));
    return this.idMap.get(id);
  }

  get selected(): El[] {
    const ids = this.state.selectedIds;
    if (!ids.length) return [];
    const set = new Set(ids);
    return this.elements.filter((e) => set.has(e.id));
  }

  setElements(next: El[], commit = false) {
    next = resolveBindings(next);
    const prev = this.elements;
    if (next === prev && !commit) return;
    this.elements = next;
    // cubes added, copied or removed: give each its own drawing and drop the ones left behind
    if (next !== prev && portalKey(next) !== portalKey(prev)) this.doc = reconcile(this.doc);
    this.idMap = null;
    this.pruneSelection();
    if (commit) this.commitQuiet();
    this.emit();
    this.onChange?.();
  }

  private pruneSelection() {
    const ids = this.state.selectedIds;
    if (!ids.length) return;
    const kept = ids.filter((id) => this.byId(id));
    if (kept.length !== ids.length) this.state = { ...this.state, selectedIds: kept };
  }

  /** Work out which kinds of thing an edit added, for the usage counts. Nothing about their content. */
  private noteUsage() {
    if (!this.onUsage) return;
    const before = this.committed.scenes[this.currentId]?.elements ?? EMPTY;
    const after = this.elements;
    if (after !== before && after.length > before.length) {
      const had = new Set(before.map((e) => e.id));
      for (const e of after) {
        if (had.has(e.id)) continue;
        const kind = isPortal(e) ? 'cube'
          : isShape(e) ? (isFlatType(e.type) ? 'shape-2d' : 'shape-3d')
          : e.type === 'text' ? (e.containerId ? 'label' : 'text')
          : e.type === 'freedraw' ? 'draw' : e.type;
        this.onUsage(kind);
      }
    }
    if (Object.keys(this.doc.scenes).length > Object.keys(this.committed.scenes).length) this.onUsage('nested-drawing');
  }

  private commitQuiet() {
    if (this.doc === this.committed) return;
    this.noteUsage();
    this.undoStack.push({ before: this.committed, beforeAt: this.committedAt, after: this.doc, afterAt: this.currentId });
    if (this.undoStack.length > 300) this.undoStack.shift();
    this.committed = this.doc;
    this.committedAt = this.currentId;
    this.redoStack = [];
  }

  /** Record the current state as one undo step. */
  commit() {
    if (this.doc === this.committed) return;
    this.commitQuiet();
    this.emit();
  }

  get canUndo() { return this.undoStack.length > 0 || this.doc !== this.committed; }
  get canRedo() { return this.redoStack.length > 0; }

  undo() {
    if (this.state.editingTextId) return;
    this.commitQuiet();
    const step = this.undoStack.pop();
    if (!step) return;
    this.redoStack.push(step);
    this.restore(step.before, step.beforeAt);
  }

  redo() {
    if (this.state.editingTextId) return;
    const step = this.redoStack.pop();
    if (!step) return;
    this.undoStack.push(step);
    this.restore(step.after, step.afterAt);
  }

  undoRedo(kind: 'undo' | 'redo') {
    if (kind === 'undo') this.undo();
    else this.redo();
  }

  confirm(req: ConfirmRequest) {
    this.confirmRequest = req;
    this.emit();
  }

  closeConfirm(ok: boolean) {
    const req = this.confirmRequest;
    this.confirmRequest = null;
    this.emit();
    if (ok) req?.onConfirm();
    else req?.onCancel?.();
  }

  /** Re-measure all text (after the fonts have loaded). */
  refitText() {
    let changed = false;
    const scenes: Record<string, SceneNode> = {};
    for (const node of Object.values(this.doc.scenes)) {
      let touched = false;
      const elements = node.elements.map((el) => {
        if (el.type !== 'text') return el;
        const f = fitText(el);
        if (f.size[0] === el.size[0] && f.size[1] === el.size[1]) return el;
        touched = true;
        return f;
      });
      scenes[node.id] = touched ? { ...node, elements } : node;
      changed = changed || touched;
    }
    if (changed) {
      const wasCommitted = this.doc === this.committed;
      this.doc = { rootId: this.doc.rootId, scenes };
      this.idMap = null;
      if (wasCommitted) this.committed = this.doc;
    }
    this.renderer?.refreshText();
    this.emit();
  }

  /** Text and images either always face the camera or keep a fixed direction. */
  setBillboard(on: boolean) {
    const ids = new Set(this.state.selectedIds);
    const theta = this.renderer?.cam.theta ?? 0;
    const rot = toQuat(new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), theta));
    this.setElements(this.elements.map((el) => {
      if (!ids.has(el.id) || (el.type !== 'text' && el.type !== 'image') || el.billboard === on) return el;
      return on ? { ...el, billboard: true } : { ...el, billboard: false, rot };
    }), true);
  }

  private restore(doc: Doc, at: string) {
    const from = this.currentId;
    const to = doc.scenes[at] ? at : doc.rootId;
    if (to !== from) this.switchScene(to);
    this.doc = doc;
    this.committed = doc;
    this.committedAt = to;
    this.idMap = null;
    this.pruneSelection();
    this.emit();
    if (to !== from) this.arrive(from, 'jump');
    this.onChange?.();
  }

  // ---------- drawings inside drawings ----------

  get isTop() { return this.currentId === this.doc.rootId; }
  get parentId(): string | null { return parentMap(this.doc).get(this.currentId) ?? null; }
  get current(): SceneNode { return this.doc.scenes[this.currentId]; }

  /** How a new cube looks: see-through, so the drawing inside shows. */
  private cubeStyle(): ItemStyle {
    return { ...this.state.style, backgroundColor: 'transparent', strokeStyle: 'solid', opacity: 100 };
  }

  /** Leave the drawing on screen for another one. Does not redraw or record anything by itself. */
  private switchScene(id: string) {
    if (this.renderer && this.doc.scenes[this.currentId]) this.cameras = { ...this.cameras, [this.currentId]: this.renderer.getCamera() };
    this.currentId = id;
    this.idMap = null;
    this.state = {
      ...this.state,
      selectedIds: [], editingTextId: null, pendingEraseIds: [], bindTargetId: null, multiPoint: false,
      contextMenu: null, menuOpen: false, dialog: this.state.dialog === 'lookup' ? null : this.state.dialog,
    };
  }

  /** Where the cube holding a drawing is on screen right now. */
  private cubeOnScreen(sceneId: string): { x: number; y: number } | null {
    const cube = this.elements.find((e) => isPortal(e) && e.sceneId === sceneId);
    const p = cube && this.renderer?.project(v3(cube.pos));
    return p && p.visible ? { x: p.x, y: p.y } : null;
  }

  /** After switching: put the camera where it was left (or frame the drawing) and play the zoom. */
  private arrive(from: string, how: 'in' | 'out' | 'jump', origin: { x: number; y: number } | null = null) {
    const r = this.renderer;
    if (!r) return;
    const saved = this.cameras[this.currentId];
    if (saved) r.setCamera(saved);
    else if (this.elements.some((e) => !isBoundText(e))) r.zoomToFit();
    else r.homeCamera();
    r.transition(how, how === 'out' ? this.cubeOnScreen(from) : origin);
  }

  /** Open another drawing of this file. */
  go(id: string) {
    if (!this.doc.scenes[id] || id === this.currentId) return;
    this.commitQuiet();
    const from = this.currentId;
    const pm = parentMap(this.doc);
    const how = pm.get(id) === from ? 'in' : pm.get(from) === id ? 'out' : 'jump';
    const origin = how === 'in' ? this.cubeOnScreen(id) : null;
    if (how === 'in') this.onUsage?.('enter-cube');
    this.switchScene(id);
    this.committedAt = id;
    this.emit();
    this.arrive(from, how, origin);
    this.onViewChange?.();
  }

  /**
   * Up one level. At the top there is nowhere to go yet, so the whole drawing shrinks into a cube
   * inside a new, bigger drawing.
   */
  goUp() {
    const parent = this.parentId;
    if (parent) { this.go(parent); return; }
    this.commitQuiet();
    const old = this.doc.scenes[this.doc.rootId];
    const from = old.id;
    const topId = randomId();
    const cube: ShapeEl = { ...newShape('box', this.cubeStyle()), sceneId: old.id, size: [240, 240, 240], pos: [0, 120, 0] };
    const inner = { ...old, name: old.name === ROOT_NAME ? 'untitled' : old.name };
    this.switchScene(topId);
    this.doc = reconcile({ rootId: topId, scenes: { ...this.doc.scenes, [old.id]: inner, [topId]: { id: topId, name: ROOT_NAME, elements: [cube] } } });
    this.state = { ...this.state, selectedIds: [cube.id], tool: 'selection' };
    this.commitQuiet();
    this.emit();
    this.arrive(from, 'out');
    this.onChange?.();
    this.toast('The drawing is now a cube. Double-click it to go back inside');
  }

  /** Go into the selected cube, or the first cube there is. */
  goDown() {
    const sel = this.selected.find(isPortal);
    const target = sel?.sceneId ?? childrenOf(this.doc, this.currentId)[0]?.id;
    if (target) this.go(target);
  }

  /** A free spot on the ground beside what is already drawn. */
  private freeSpot(parent: SceneNode, size: number): Vec3 {
    let maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const el of parent.elements) {
      if (isBoundText(el)) continue;
      for (const c of cornersOf(el)) { maxX = Math.max(maxX, c.x); minZ = Math.min(minZ, c.z); maxZ = Math.max(maxZ, c.z); }
    }
    if (!Number.isFinite(maxX)) return [0, size / 2, 0];
    return [Math.round(maxX + 80 + size / 2), size / 2, Math.round((minZ + maxZ) / 2)];
  }

  /** Add an empty drawing as a cube inside `parentId`. Returns its id; the caller records the step. */
  private addCube(parentId: string, name: string): string {
    const parent = this.doc.scenes[parentId];
    const id = randomId();
    const size = 140;
    const cube: ShapeEl = { ...newShape('box', this.cubeStyle()), sceneId: id, size: [size, size, size], pos: this.freeSpot(parent, size) };
    this.doc = {
      rootId: this.doc.rootId,
      scenes: {
        ...this.doc.scenes,
        [parentId]: { ...parent, elements: [...parent.elements, cube] },
        [id]: { id, name: uniqueName(this.doc, parentId, name), elements: [] },
      },
    };
    this.idMap = null;
    return id;
  }

  /** New empty drawing inside another one, and open it. */
  newChild(parentId = this.currentId, name = 'untitled') {
    if (!this.doc.scenes[parentId]) return;
    this.commitQuiet();
    const from = this.currentId;
    const id = this.addCube(parentId, name);
    this.switchScene(id);
    this.commitQuiet();
    this.emit();
    this.arrive(from, parentId === from ? 'in' : 'jump');
    this.onChange?.();
  }

  /** Open the drawing at a dotted path like `backend.api`, making any missing levels on the way. */
  openPath(path: string) {
    const parts = path.split('.').map(cleanName).filter(Boolean);
    if (!parts.length) return;
    // "root.api" is the same as "api", unless something inside the top drawing really has that name
    const top = this.doc.scenes[this.doc.rootId];
    if (parts.length > 1 && parts[0].toLowerCase() === top.name.toLowerCase()
      && !childrenOf(this.doc, top.id).some((c) => c.name.toLowerCase() === parts[0].toLowerCase())) parts.shift();
    const exact = findByPath(this.doc, parts.join('.'));
    if (exact) { this.go(exact); return; }
    this.commitQuiet();
    const from = this.currentId;
    let cur = this.doc.rootId;
    for (const part of parts) {
      const kid = childrenOf(this.doc, cur).find((c) => c.name.toLowerCase() === part.toLowerCase());
      cur = kid ? kid.id : this.addCube(cur, part);
    }
    this.switchScene(cur);
    this.commitQuiet();
    this.emit();
    this.arrive(from, 'jump');
    this.onChange?.();
  }

  renameScene(id: string, name: string) {
    const node = this.doc.scenes[id];
    if (!node) return;
    const clean = uniqueName(this.doc, parentMap(this.doc).get(id) ?? null, name, id);
    if (clean === node.name) return;
    this.commitQuiet();
    this.doc = { rootId: this.doc.rootId, scenes: { ...this.doc.scenes, [id]: { ...node, name: clean } } };
    this.commitQuiet();
    this.emit();
    this.onChange?.();
  }

  /** Remove a drawing (and everything nested in it) by removing its cube from the drawing above. */
  deleteScene(id: string) {
    const parentId = parentMap(this.doc).get(id);
    const parent = parentId ? this.doc.scenes[parentId] : null;
    if (!parent || !parentId) return;
    this.commitQuiet();
    const from = this.currentId;
    const inside = pathIds(this.doc, from).includes(id);
    if (inside) this.switchScene(parentId);
    const gone = new Set(parent.elements.filter((e) => isPortal(e) && e.sceneId === id).map((e) => e.id));
    const elements = resolveBindings(parent.elements.filter((e) => !gone.has(e.id) && !(e.type === 'text' && e.containerId && gone.has(e.containerId))));
    this.doc = reconcile({ rootId: this.doc.rootId, scenes: { ...this.doc.scenes, [parentId]: { ...parent, elements } } });
    this.idMap = null;
    this.pruneSelection();
    this.commitQuiet();
    this.emit();
    if (inside) this.arrive(from, 'jump');
    this.onChange?.();
  }

  /** Move the selected things into a new cube that takes their place. */
  nestSelection() {
    const sel = withLabels(this.selected, this.elements);
    const solid = sel.filter((e) => !isBoundText(e));
    if (!solid.length) return;
    const ids = new Set(sel.map((e) => e.id));
    const min = new Vector3(Infinity, Infinity, Infinity), max = new Vector3(-Infinity, -Infinity, -Infinity);
    for (const el of solid) for (const c of cornersOf(el)) { min.min(c); max.max(c); }
    const cx = (min.x + max.x) / 2, cz = (min.z + max.z) / 2;
    const r = (v: number) => Math.round(v * 1000) / 1000;
    const size: Vec3 = [r(Math.max(80, (max.x - min.x) * 1.15)), r(Math.max(80, (max.y - min.y) * 1.15)), r(Math.max(80, (max.z - min.z) * 1.15))];
    const sceneId = randomId();
    const cube: ShapeEl = { ...newShape('box', this.cubeStyle()), sceneId, size, pos: [r(cx), r(min.y + size[1] / 2), r(cz)] };
    // inside the cube the things stand around the origin, on the ground
    const shift = new Vector3(-cx, -min.y, -cz), zero = new Vector3();
    const moved = resolveBindings(sel.map((e) => transformEl(e, zero, null, 1, shift)));
    const rest = this.elements.filter((e) => !ids.has(e.id)).map((e) => {
      if (!isLinear(e)) return e;
      // arrows that pointed at something now inside point at the cube instead
      const sb = e.startBinding && ids.has(e.startBinding.elementId) ? { elementId: cube.id } : e.startBinding;
      const eb = e.endBinding && ids.has(e.endBinding.elementId) ? { elementId: cube.id } : e.endBinding;
      return sb === e.startBinding && eb === e.endBinding ? e : { ...e, startBinding: sb, endBinding: eb };
    });
    this.commitQuiet();
    const name = uniqueName(this.doc, this.currentId, 'group');
    this.doc = { rootId: this.doc.rootId, scenes: { ...this.doc.scenes, [sceneId]: { id: sceneId, name, elements: moved } } };
    this.state = { ...this.state, selectedIds: [cube.id], tool: 'selection', contextMenu: null };
    this.setElements([...rest, cube], true);
  }

  /** Take in drawings that came along with pasted or library cubes, unless they are already here. */
  private adoptScenes(nodes: SceneNode[] | undefined) {
    if (!Array.isArray(nodes) || !nodes.length) return;
    const scenes = { ...this.doc.scenes };
    let added = false;
    for (const n of nodes) {
      if (!n || typeof n.id !== 'string' || scenes[n.id]) continue;
      scenes[n.id] = { id: n.id, name: cleanName(String(n.name ?? '')) || 'untitled', elements: resolveBindings(sanitizeElements(n.elements ?? [])) };
      added = true;
    }
    if (added) this.doc = { rootId: this.doc.rootId, scenes };
  }

  /** Something the editor is asked to do from outside the page (a host keyboard shortcut). */
  runCommand(name: string) {
    if (name === 'lookup') {
      this.onUsage?.('lookup');
      this.setState({ dialog: 'lookup', menuOpen: false, contextMenu: null });
    }
    else if (name === 'up') this.goUp();
    else if (name === 'down') this.goDown();
    else if (name === 'sync-tasks') this.onSyncTasks?.();
  }

  // ---------- notes ----------

  get canNote() { return this.noteRoot !== null && !!this.onOpenNote; }

  /**
   * Open the note of a shape. The first time, the note is named after where the shape sits
   * (file, drawings on the way down, its label), and the shape keeps that name from then on.
   */
  openNote(id: string) {
    const el = this.byId(id);
    if (!el || !isShape(el) || this.noteRoot === null || !this.onOpenNote) return;
    const made = noteFor(this.doc, this.currentId, el, this.elements, this.noteRoot);
    let name = el.note;
    if (!name) {
      if (!made) {
        this.toast(isPortal(el) ? 'Name the drawing first: its note is named after it' : 'Label it first: its note is named after the label');
        return;
      }
      name = made.name;
      this.updateElement(el.id, { note: name } as Partial<El>);
    }
    this.onOpenNote(name, made?.title ?? name.slice(name.lastIndexOf('.') + 1));
  }

  /** Cut the tie between a shape and its note. The note itself stays where it is. */
  forgetNote(id: string) {
    if (!this.byId(id)?.note) return;
    this.setElements(this.elements.map((el) => {
      if (el.id !== id) return el;
      const next = { ...el };
      delete next.note;
      return next;
    }), true);
  }

  // ---------- tasks ----------

  private setTasks(elId: string, change: (tasks: Task[]) => Task[]) {
    const el = this.byId(elId);
    if (!el) return;
    const tasks = change(el.tasks ?? []);
    this.setElements(this.elements.map((e) => {
      if (e.id !== elId) return e;
      const next = { ...e };
      if (tasks.length) next.tasks = tasks;
      else delete next.tasks;
      return next;
    }), true);
  }

  addTask(elId: string, title: string) {
    const text = title.replace(/\s+/g, ' ').trim();
    if (text) this.setTasks(elId, (tasks) => [...tasks, { id: randomId(), title: text, done: false }]);
  }

  setTask(elId: string, taskId: string, patch: Partial<Pick<Task, 'title' | 'done'>>) {
    this.setTasks(elId, (tasks) => tasks.map((t) => (t.id === taskId ? { ...t, ...patch } : t)));
  }

  removeTask(elId: string, taskId: string) {
    this.setTasks(elId, (tasks) => tasks.filter((t) => t.id !== taskId));
  }

  setSync(patch: Partial<Editor['sync']>) {
    this.sync = { ...this.sync, ...patch };
    this.emit();
  }

  /**
   * Take over what an exchange with the outside list found: new titles and states for tasks (null: the task is gone
   * over there, so it goes here too), and the links as they now stand. The task changes are one undo step; the links are not undone.
   */
  applyTaskSync(found: { list?: string; links: Record<string, TaskLink>; changes: Record<string, { title?: string; done?: boolean } | null> }) {
    const scenes = { ...this.doc.scenes };
    let touched = false;
    for (const node of Object.values(this.doc.scenes)) {
      let els: El[] | null = null;
      node.elements.forEach((el, i) => {
        if (!el.tasks?.some((t) => t.id in found.changes)) return;
        const tasks = el.tasks.flatMap((t) => {
          const change = found.changes[t.id];
          return change === undefined ? [t] : change === null ? [] : [{ ...t, ...change }];
        });
        const next = { ...el };
        if (tasks.length) next.tasks = tasks;
        else delete next.tasks;
        (els ??= node.elements.slice())[i] = next;
      });
      if (els) {
        scenes[node.id] = { ...node, elements: els };
        touched = true;
      }
    }
    if (touched) {
      this.commitQuiet();
      this.doc = { rootId: this.doc.rootId, scenes };
      this.idMap = null;
      this.commitQuiet();
    }
    this.taskSync = found.list ? { list: found.list, links: found.links } : { links: found.links };
    this.emit();
    this.onChange?.();
  }

  // ---------- tools and selection ----------

  setTool(tool: ToolType) {
    if (tool === 'image') {
      // the image tool is just a file picker; the picture lands in the middle of the view
      this.setState({ tool: 'selection', contextMenu: null, menuOpen: false });
      this.openImagePicker();
      return;
    }
    const patch: Partial<AppState> = { tool, contextMenu: null, menuOpen: false };
    if (tool !== 'selection' && tool !== 'hand' && tool !== 'laser') patch.selectedIds = [];
    this.setState(patch);
  }

  /** Switch the shape tools between flat 2D shapes and solids. */
  setFlatMode(on: boolean) {
    const other = (on ? FLAT_OF : SOLID_OF)[this.state.tool];
    this.setState(other ? { flatMode: on, tool: other } : { flatMode: on });
  }

  /** The tool a shape shortcut should pick in the current 2D / 3D mode. */
  shapeTool(tool: ToolType): ToolType {
    return (this.state.flatMode ? FLAT_OF[tool] : undefined) ?? tool;
  }

  /** Called when a drawing tool finished one element. */
  toolDone() {
    if (!this.state.toolLocked) this.setState({ tool: 'selection' });
  }

  select(ids: string[]) {
    this.setState({ selectedIds: expandGroups(ids, this.elements) });
  }

  selectAll() {
    this.setState({ tool: 'selection', selectedIds: this.elements.filter((e) => !isBoundText(e) && !e.locked).map((e) => e.id) });
  }

  // ---------- element actions ----------

  applyStyle(patch: Partial<ItemStyle>) {
    this.state = { ...this.state, style: { ...this.state.style, ...patch } };
    const targets = new Set(withLabels(this.selected, this.elements).map((e) => e.id));
    if (!targets.size) { this.emit(); return; }
    const next = this.elements.map((el) => {
      if (!targets.has(el.id)) return el;
      let n: El = el;
      for (const key of Object.keys(patch) as (keyof ItemStyle)[]) {
        if (!STYLE_RULES[key]?.(el)) continue;
        if (n === el) n = { ...el };
        (n as unknown as Record<string, unknown>)[key] = patch[key];
      }
      if (n !== el && n.type === 'text') n = fitText(n);
      return n;
    });
    this.setElements(next, true);
  }

  updateElement(id: string, patch: Partial<El>, commit = true) {
    this.setElements(this.elements.map((el) => (el.id === id ? ({ ...el, ...patch } as El) : el)), commit);
  }

  deleteSelected() {
    const ids = new Set(withLabels(this.selected, this.elements).map((e) => e.id));
    if (!ids.size) return;
    this.setElements(this.elements.filter((e) => !ids.has(e.id)), true);
  }

  duplicateSelected() {
    const src = withLabels(this.selected, this.elements);
    if (!src.length) return;
    const clones = cloneElements(src, new Vector3(GRID_SIZE, 0, GRID_SIZE));
    this.state = { ...this.state, selectedIds: clones.filter((e) => !isBoundText(e)).map((e) => e.id) };
    this.setElements([...this.elements, ...clones], true);
  }

  groupSelected() {
    const sel = this.selected;
    if (sel.length < 2) return;
    const gid = randomId();
    const ids = new Set(sel.map((e) => e.id));
    this.setElements(this.elements.map((e) => (ids.has(e.id) ? { ...e, groupIds: [...e.groupIds, gid] } : e)), true);
  }

  ungroupSelected() {
    const ids = new Set(this.selected.filter((e) => e.groupIds.length).map((e) => e.id));
    if (!ids.size) return;
    this.setElements(this.elements.map((e) => (ids.has(e.id) ? { ...e, groupIds: e.groupIds.slice(0, -1) } : e)), true);
  }

  /** Change the stacking order. It decides which of several overlapping flat shapes is on top. */
  reorder(where: 'front' | 'back') {
    const ids = new Set(withLabels(this.selected, this.elements).map((e) => e.id));
    if (!ids.size) return;
    const picked = this.elements.filter((e) => ids.has(e.id));
    const rest = this.elements.filter((e) => !ids.has(e.id));
    this.setElements(where === 'front' ? [...rest, ...picked] : [...picked, ...rest], true);
  }

  nudge(d: Vector3) {
    const ids = new Set(this.state.selectedIds);
    if (!ids.size) return;
    const zero = new Vector3();
    this.setElements(this.elements.map((e) => (ids.has(e.id) ? transformEl(e, zero, null, 1, d) : e)), true);
  }

  align(axis: 0 | 1 | 2, mode: 'min' | 'center' | 'max') {
    const sel = this.selected;
    if (sel.length < 2) return;
    const range = (el: El) => {
      let lo = Infinity, hi = -Infinity;
      for (const c of cornersOf(el)) {
        const v = c.getComponent(axis);
        if (v < lo) lo = v;
        if (v > hi) hi = v;
      }
      return [lo, hi];
    };
    const ranges = new Map(sel.map((el) => [el.id, range(el)]));
    let lo = Infinity, hi = -Infinity;
    for (const [a, b] of ranges.values()) { lo = Math.min(lo, a); hi = Math.max(hi, b); }
    const zero = new Vector3();
    this.setElements(this.elements.map((el) => {
      const r = ranges.get(el.id);
      if (!r) return el;
      const delta = mode === 'min' ? lo - r[0] : mode === 'max' ? hi - r[1] : (lo + hi) / 2 - (r[0] + r[1]) / 2;
      if (Math.abs(delta) < 1e-6) return el;
      return transformEl(el, zero, null, 1, new Vector3().setComponent(axis, delta));
    }), true);
  }

  setPosition(axis: 0 | 1 | 2, value: number) {
    const el = this.selected[0];
    if (!el || !Number.isFinite(value)) return;
    const pos: Vec3 = [el.pos[0], el.pos[1], el.pos[2]];
    pos[axis] = value;
    this.updateElement(el.id, { pos });
  }

  setSize(axis: 0 | 1 | 2, value: number) {
    const el = this.selected[0];
    if (!el || hasPoints(el) || el.type === 'text' || !(value > 0)) return;
    if (isFlatType(el.type) && axis === 1) return;
    const next = resizeAxis(el, qt(el.rot), axis, 1, value, true);
    this.setElements(this.elements.map((e) => (e.id === el.id ? next : e)), true);
  }

  setRotation(axis: 0 | 1 | 2, degrees: number) {
    const el = this.selected[0];
    if (!el || !Number.isFinite(degrees)) return;
    const e = new Euler().setFromQuaternion(qt(el.rot), 'YXZ');
    const a = [e.x, e.y, e.z];
    a[axis] = (degrees * Math.PI) / 180;
    this.updateElement(el.id, { rot: toQuat(new Quaternion().setFromEuler(new Euler(a[0], a[1], a[2], 'YXZ'))) });
  }

  // ---------- clipboard ----------

  copy(): string | null {
    const els = withLabels(this.selected, this.elements);
    if (!els.length) return null;
    const files: Record<string, FileData> = {};
    for (const el of els) if (el.type === 'image' && this.files[el.fileId]) files[el.fileId] = this.files[el.fileId];
    this.clipboard = JSON.stringify({ type: 'cubidraw/clipboard', elements: els, files, scenes: scenesUnder(this.doc, els) });
    return this.clipboard;
  }

  /** Paste clipboard text: copied elements, or plain text as a text element. */
  paste(text: string | null, at?: Vector3) {
    const raw = text ?? this.clipboard;
    if (!raw) return;
    let data: { type?: string; elements?: El[]; files?: Record<string, FileData>; scenes?: SceneNode[] } | null = null;
    try { data = JSON.parse(raw); } catch { data = null; }
    if (data && (data.type === 'cubidraw/clipboard' || data.type === 'cubidraw') && Array.isArray(data.elements)) {
      this.adoptScenes(data.scenes);
      this.insertElements(sanitizeElements(data.elements), data.files ?? {}, at, at ? 'center' : 'offset');
      return;
    }
    const str = raw.trim();
    if (!str || str.length > 5000) return;
    const t = fitText({ ...newText(this.state.style, str), textAlign: 'left' });
    const p = at ?? this.renderer?.viewCenterOnGround() ?? new Vector3();
    t.pos = toVec3(new Vector3(p.x, p.y + t.size[1] / 2 + 2, p.z));
    this.state = { ...this.state, selectedIds: [t.id], tool: 'selection' };
    this.setElements([...this.elements, t], true);
  }

  /** Add copies of elements, either nudged from their source or centred on a point. */
  insertElements(src: El[], files: Record<string, FileData>, at: Vector3 | undefined, mode: 'offset' | 'center' | 'ground') {
    if (!src.length) return;
    let offset = new Vector3(GRID_SIZE, 0, GRID_SIZE);
    if (mode !== 'offset') {
      const min = new Vector3(Infinity, Infinity, Infinity), max = new Vector3(-Infinity, -Infinity, -Infinity);
      for (const el of src) if (!isBoundText(el)) for (const c of cornersOf(el)) { min.min(c); max.max(c); }
      const p = at ?? this.renderer?.viewCenterOnGround() ?? new Vector3();
      if (Number.isFinite(min.x)) {
        offset = new Vector3(p.x - (min.x + max.x) / 2, mode === 'ground' ? p.y - min.y : 0, p.z - (min.z + max.z) / 2);
      }
    }
    const clones = cloneElements(src, offset);
    this.files = { ...this.files, ...files };
    this.state = { ...this.state, tool: 'selection', selectedIds: clones.filter((e) => !isBoundText(e)).map((e) => e.id) };
    this.setElements([...this.elements, ...clones], true);
  }

  // ---------- images ----------

  async addImage(file: Blob, at?: Vector3) {
    try {
      let dataURL = await new Promise<string>((res, rej) => {
        const fr = new FileReader();
        fr.onload = () => res(fr.result as string);
        fr.onerror = () => rej(fr.error);
        fr.readAsDataURL(file);
      });
      const img = await new Promise<HTMLImageElement>((res, rej) => {
        const im = new Image();
        im.onload = () => res(im);
        im.onerror = () => rej(new Error('Could not read that image'));
        im.src = dataURL;
      });
      let mimeType = file.type || 'image/png';
      const big = Math.max(img.naturalWidth, img.naturalHeight);
      if (big > 1600 && mimeType !== 'image/svg+xml') {
        const k = 1600 / big;
        const c = document.createElement('canvas');
        c.width = Math.round(img.naturalWidth * k);
        c.height = Math.round(img.naturalHeight * k);
        c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
        mimeType = mimeType === 'image/jpeg' ? 'image/jpeg' : 'image/png';
        dataURL = c.toDataURL(mimeType, 0.9);
      }
      const id = randomId();
      const aspect = img.naturalHeight / Math.max(1, img.naturalWidth);
      const w = Math.min(320, Math.max(40, img.naturalWidth));
      const el: ImageEl = newImage(this.state.style, id, w, w * aspect);
      const p = at ?? this.renderer?.viewCenterOnGround() ?? new Vector3();
      el.pos = toVec3(new Vector3(p.x, p.y + el.size[1] / 2, p.z));
      el.rot = toQuat(new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), this.renderer?.cam.theta ?? 0));
      this.files = { ...this.files, [id]: { id, mimeType, dataURL } };
      this.state = { ...this.state, tool: 'selection', selectedIds: [el.id] };
      this.setElements([...this.elements, el], true);
    } catch (err) {
      this.toast(err instanceof Error ? err.message : 'Could not add that image');
    }
  }

  // ---------- scene ----------

  serialize(): SceneFile {
    const doc = this.doc;
    const root = doc.scenes[doc.rootId];
    const nested = Object.values(doc.scenes).filter((n) => n.id !== doc.rootId);
    const files: Record<string, FileData> = {};
    for (const node of Object.values(doc.scenes)) {
      for (const e of node.elements) if (e.type === 'image' && this.files[(e as ImageEl).fileId]) files[(e as ImageEl).fileId] = this.files[(e as ImageEl).fileId];
    }
    const camera = this.renderer?.getCamera();
    const out: SceneFile = {
      type: 'cubidraw',
      version: nested.length ? 2 : 1,
      source: APP_NAME,
      elements: root.elements,
      appState: {
        viewBackgroundColor: this.state.viewBackgroundColor,
        gridOn: this.state.gridOn,
        camera,
      },
      files,
    };
    if (root.name !== ROOT_NAME) out.name = root.name;
    if (nested.length) {
      // a file with a single drawing stays exactly as it always was; the rest is only written when it is used
      out.rootId = doc.rootId;
      out.currentId = this.currentId;
      out.scenes = nested;
      const cameras: Record<string, CameraState> = {};
      for (const id of Object.keys(doc.scenes)) if (this.cameras[id]) cameras[id] = this.cameras[id];
      if (camera) cameras[this.currentId] = camera;
      out.cameras = cameras;
    }
    if (this.taskSync.list || Object.keys(this.taskSync.links).length) out.taskSync = this.taskSync;
    return out;
  }

  /** Build the tree of drawings from what a file holds. */
  private docFromFile(data: Partial<SceneFile> | null): Doc {
    const rootId = typeof data?.rootId === 'string' && data.rootId ? data.rootId : randomId();
    const scenes: Record<string, SceneNode> = {
      [rootId]: { id: rootId, name: cleanName(String(data?.name ?? '')) || ROOT_NAME, elements: resolveBindings(sanitizeElements(data?.elements ?? [])) },
    };
    for (const n of Array.isArray(data?.scenes) ? data!.scenes! : []) {
      if (!n || typeof n.id !== 'string' || scenes[n.id]) continue;
      scenes[n.id] = { id: n.id, name: cleanName(String(n.name ?? '')) || 'untitled', elements: resolveBindings(sanitizeElements(Array.isArray(n.elements) ? n.elements : [])) };
    }
    return reconcile({ rootId, scenes });
  }

  loadScene(data: Partial<SceneFile> | null, opts: { keepCamera?: boolean } = {}) {
    this.doc = this.docFromFile(data);
    this.currentId = typeof data?.currentId === 'string' && this.doc.scenes[data.currentId] ? data.currentId : this.doc.rootId;
    this.cameras = data?.cameras && typeof data.cameras === 'object' ? { ...data.cameras } : {};
    this.files = data?.files && typeof data.files === 'object' ? { ...data.files } : {};
    this.taskSync = readTaskSync(data);
    this.idMap = null;
    this.committed = this.doc;
    this.committedAt = this.currentId;
    this.undoStack = [];
    this.redoStack = [];
    this.state = {
      ...this.state,
      selectedIds: [],
      editingTextId: null,
      pendingEraseIds: [],
      bindTargetId: null,
      multiPoint: false,
      viewBackgroundColor: data?.appState?.viewBackgroundColor ?? '#ffffff',
      gridOn: data?.appState?.gridOn ?? true,
    };
    if (!opts.keepCamera && data?.appState?.camera) this.renderer?.setCamera(data.appState.camera);
    this.emit();
  }

  /** Replace the scene with a new version of the same file, keeping the view and undo history. */
  replaceScene(data: Partial<SceneFile> | null) {
    this.commitQuiet();
    const doc = this.docFromFile(data);
    // stay in the same drawing when the new version still has it
    const at = doc.scenes[this.currentId] ? this.currentId : typeof data?.currentId === 'string' && doc.scenes[data.currentId] ? data.currentId : doc.rootId;
    this.undoStack.push({ before: this.committed, beforeAt: this.committedAt, after: doc, afterAt: at });
    this.redoStack = [];
    this.doc = doc;
    this.committed = doc;
    if (at !== this.currentId) {
      this.currentId = at;
      this.state = { ...this.state, selectedIds: [] };
    }
    this.committedAt = at;
    this.idMap = null;
    this.files = data?.files && typeof data.files === 'object' ? { ...data.files } : {};
    this.taskSync = readTaskSync(data);
    this.pruneSelection();
    this.state = {
      ...this.state,
      viewBackgroundColor: data?.appState?.viewBackgroundColor ?? this.state.viewBackgroundColor,
      gridOn: data?.appState?.gridOn ?? this.state.gridOn,
    };
    this.emit();
  }

  resetScene() {
    this.state = { ...this.state, selectedIds: [], dialog: null, viewBackgroundColor: '#ffffff' };
    this.setElements([], true);
  }

  // ---------- library ----------

  addSelectionToLibrary() {
    const els = withLabels(this.selected, this.elements);
    if (!els.length || !this.renderer) return;
    const files: Record<string, FileData> = {};
    for (const el of els) if (el.type === 'image' && this.files[el.fileId]) files[el.fileId] = this.files[el.fileId];
    const thumb = this.renderer.thumbnail(new Set(els.map((e) => e.id)));
    const scenes = scenesUnder(this.doc, els);
    for (const n of scenes) for (const e of n.elements) if (e.type === 'image' && this.files[e.fileId]) files[e.fileId] = this.files[e.fileId];
    const item: LibraryItem = { id: randomId(), name: `Item ${this.library.length + 1}`, elements: els, files, thumb, scenes };
    this.library = [item, ...this.library];
    this.setState({ libraryOpen: true });
    this.onLibraryChange?.();
  }

  insertLibraryItem(item: LibraryItem) {
    this.adoptScenes(item.scenes);
    this.insertElements(sanitizeElements(item.elements), item.files ?? {}, undefined, 'ground');
  }

  removeLibraryItem(id: string) {
    this.library = this.library.filter((i) => i.id !== id);
    this.emit();
    this.onLibraryChange?.();
  }

  setLibrary(items: LibraryItem[]) {
    this.library = Array.isArray(items) ? items : [];
    this.emit();
  }

  // ---------- misc ----------

  toast(message: string) {
    window.clearTimeout(this.toastTimer);
    this.setState({ toast: message });
    this.toastTimer = window.setTimeout(() => this.setState({ toast: null }), 2600);
  }

  toggleTheme() {
    this.setState({ theme: this.state.theme === 'light' ? 'dark' : 'light' });
  }
}

const FALLBACK = { ...DEFAULT_STYLE };

/** The ties to an outside task list as a file holds them, with anything malformed left out. */
function readTaskSync(data: Partial<SceneFile> | null): TaskSync {
  const raw = data?.taskSync as { list?: unknown; links?: unknown } | undefined;
  const links: Record<string, TaskLink> = {};
  if (raw && typeof raw === 'object' && raw.links && typeof raw.links === 'object') {
    for (const [taskId, v] of Object.entries(raw.links as Record<string, Partial<TaskLink> | null>)) {
      if (v && typeof v.id === 'string' && v.id) links[taskId] = { id: v.id, title: String(v.title ?? ''), done: !!v.done };
    }
  }
  return typeof raw?.list === 'string' && raw.list ? { list: raw.list, links } : { links };
}

/** Accept elements from a file or the clipboard, filling in anything missing. */
export function sanitizeElements(raw: unknown[]): El[] {
  const out: El[] = [];
  const types = new Set(['box', 'diamond', 'ellipsoid', 'cylinder', 'rectangle', 'rhombus', 'ellipse', 'arrow', 'line', 'freedraw', 'text', 'image']);
  const num3 = (v: unknown, d: Vec3): Vec3 =>
    Array.isArray(v) && v.length >= 3 && v.every((n) => Number.isFinite(n)) ? [v[0], v[1], v[2]] : d;
  for (const r of raw) {
    if (!r || typeof r !== 'object') continue;
    const e = r as Record<string, unknown>;
    if (typeof e.type !== 'string' || !types.has(e.type)) continue;
    const rot = Array.isArray(e.rot) && e.rot.length === 4 && e.rot.every((n) => Number.isFinite(n)) ? e.rot : [0, 0, 0, 1];
    const el = {
      ...e,
      id: typeof e.id === 'string' ? e.id : randomId(),
      pos: num3(e.pos, [0, 0, 0]),
      rot,
      size: num3(e.size, [0, 0, 0]),
      strokeColor: typeof e.strokeColor === 'string' ? e.strokeColor : FALLBACK.strokeColor,
      backgroundColor: typeof e.backgroundColor === 'string' ? e.backgroundColor : 'transparent',
      fillStyle: e.fillStyle ?? 'hachure',
      strokeWidth: Number.isFinite(e.strokeWidth) ? e.strokeWidth : 2,
      strokeStyle: e.strokeStyle ?? 'solid',
      roughness: Number.isFinite(e.roughness) ? e.roughness : 1,
      round: !!e.round,
      opacity: Number.isFinite(e.opacity) ? e.opacity : 100,
      seed: Number.isFinite(e.seed) ? e.seed : Math.floor(Math.random() * 2 ** 31),
      groupIds: Array.isArray(e.groupIds) ? e.groupIds : [],
      locked: !!e.locked,
    } as unknown as El;
    if (typeof e.note !== 'string' || !e.note) delete el.note;
    if (e.tasks !== undefined) {
      const tasks = (Array.isArray(e.tasks) ? (e.tasks as unknown[]) : [])
        .filter((t): t is Record<string, unknown> => !!t && typeof t === 'object' && typeof (t as { title?: unknown }).title === 'string')
        .map((t) => ({ id: typeof t.id === 'string' && t.id ? t.id : randomId(), title: t.title as string, done: !!t.done }));
      if (tasks.length) el.tasks = tasks;
      else delete el.tasks;
    }
    if (hasPoints(el)) {
      el.points = (Array.isArray(e.points) ? e.points : []).map((p) => num3(p, [0, 0, 0]));
      if (!el.points.length) continue;
    }
    if (isLinear(el)) {
      el.startBinding = el.startBinding ?? null;
      el.endBinding = el.endBinding ?? null;
      el.startArrowhead = el.startArrowhead ?? null;
      el.endArrowhead = el.endArrowhead ?? null;
    }
    if (el.type === 'text') {
      el.text = typeof e.text === 'string' ? e.text : '';
      el.fontSize = Number.isFinite(e.fontSize) ? (e.fontSize as number) : 20;
      el.fontFamily = e.fontFamily === 2 || e.fontFamily === 3 ? e.fontFamily : 1;
      el.textAlign = e.textAlign === 'left' || e.textAlign === 'right' ? e.textAlign : 'center';
      el.containerId = typeof e.containerId === 'string' ? e.containerId : null;
      el.billboard = e.billboard !== false;
      out.push(fitText(el));
      continue;
    }
    if (el.type === 'image') {
      if (typeof e.fileId !== 'string') continue;
      el.billboard = !!e.billboard;
    }
    out.push(el);
  }
  return out;
}

export { v3 };
