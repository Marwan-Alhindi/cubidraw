// The editor store: scene data, UI state, undo/redo and every action the UI can trigger.
import { Euler, Quaternion, Vector3 } from 'three';
import { APP_NAME, DEFAULT_STYLE, FLAT_OF, GRID_SIZE, SOLID_OF } from './constants';
import {
  cloneElements, cornersOf, expandGroups, qt, resizeAxis, resolveBindings, toQuat, toVec3, transformEl, v3, withLabels,
} from './elements';
import { randomId } from './random';
import type { Renderer } from './renderer';
import { measureText } from './text';
import {
  type AppState, type El, type FileData, type ImageEl, type ItemStyle, type LibraryItem, type SceneFile, type TextEl,
  type ToolType, type Vec3, hasPoints, isBoundText, isFlatType, isLinear, isShape,
} from './types';
import { newImage, newText } from './elements';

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
  elements: El[] = [];
  confirmRequest: ConfirmRequest | null = null;
  /** False where the host app owns Cmd+S / Cmd+O (the editor extension). */
  fileKeys = true;
  files: Record<string, FileData> = {};
  library: LibraryItem[] = [];
  state: AppState = initialState();
  renderer: Renderer | null = null;
  version = 0;
  clipboard: string | null = null;

  /** Called after anything that belongs in the saved file changes. */
  onChange: (() => void) | null = null;
  onLibraryChange: (() => void) | null = null;
  onPrefChange: (() => void) | null = null;
  openImagePicker: () => void = () => {};
  openScenePicker: () => void = () => {};
  saveSceneFile: () => void = () => {};
  startTextEdit: (id: string, isNew: boolean) => void = () => {};

  private listeners = new Set<() => void>();
  private undoStack: El[][] = [];
  private redoStack: El[][] = [];
  private committed: El[] = this.elements;
  private idMap: Map<string, El> | null = null;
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
    if (next === this.elements && !commit) return;
    this.elements = next;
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

  private commitQuiet() {
    if (this.elements === this.committed) return;
    this.undoStack.push(this.committed);
    if (this.undoStack.length > 300) this.undoStack.shift();
    this.committed = this.elements;
    this.redoStack = [];
  }

  /** Record the current scene as one undo step. */
  commit() {
    if (this.elements === this.committed) return;
    this.commitQuiet();
    this.emit();
  }

  get canUndo() { return this.undoStack.length > 0 || this.elements !== this.committed; }
  get canRedo() { return this.redoStack.length > 0; }

  undo() {
    if (this.state.editingTextId) return;
    this.commitQuiet();
    const prev = this.undoStack.pop();
    if (!prev) return;
    this.redoStack.push(this.elements);
    this.restore(prev);
  }

  redo() {
    if (this.state.editingTextId) return;
    const next = this.redoStack.pop();
    if (!next) return;
    this.undoStack.push(this.elements);
    this.restore(next);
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
    const next = this.elements.map((el) => {
      if (el.type !== 'text') return el;
      const f = fitText(el);
      if (f.size[0] === el.size[0] && f.size[1] === el.size[1]) return el;
      changed = true;
      return f;
    });
    if (changed) {
      const wasCommitted = this.elements === this.committed;
      this.elements = next;
      this.idMap = null;
      if (wasCommitted) this.committed = next;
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

  private restore(els: El[]) {
    this.elements = els;
    this.committed = els;
    this.idMap = null;
    this.pruneSelection();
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
    this.clipboard = JSON.stringify({ type: 'cubidraw/clipboard', elements: els, files });
    return this.clipboard;
  }

  /** Paste clipboard text: copied elements, or plain text as a text element. */
  paste(text: string | null, at?: Vector3) {
    const raw = text ?? this.clipboard;
    if (!raw) return;
    let data: { type?: string; elements?: El[]; files?: Record<string, FileData> } | null = null;
    try { data = JSON.parse(raw); } catch { data = null; }
    if (data && (data.type === 'cubidraw/clipboard' || data.type === 'cubidraw') && Array.isArray(data.elements)) {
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
    const used = new Set(this.elements.filter((e) => e.type === 'image').map((e) => (e as ImageEl).fileId));
    const files: Record<string, FileData> = {};
    for (const id of used) if (this.files[id]) files[id] = this.files[id];
    return {
      type: 'cubidraw',
      version: 1,
      source: APP_NAME,
      elements: this.elements,
      appState: {
        viewBackgroundColor: this.state.viewBackgroundColor,
        gridOn: this.state.gridOn,
        camera: this.renderer?.getCamera(),
      },
      files,
    };
  }

  loadScene(data: Partial<SceneFile> | null, opts: { keepCamera?: boolean } = {}) {
    const els = sanitizeElements(data?.elements ?? []);
    this.elements = resolveBindings(els);
    this.files = data?.files && typeof data.files === 'object' ? { ...data.files } : {};
    this.idMap = null;
    this.committed = this.elements;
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
    const els = resolveBindings(sanitizeElements(data?.elements ?? []));
    this.commitQuiet();
    this.undoStack.push(this.elements);
    this.redoStack = [];
    this.elements = els;
    this.committed = els;
    this.idMap = null;
    this.files = data?.files && typeof data.files === 'object' ? { ...data.files } : {};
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
    this.files = {};
  }

  // ---------- library ----------

  addSelectionToLibrary() {
    const els = withLabels(this.selected, this.elements);
    if (!els.length || !this.renderer) return;
    const files: Record<string, FileData> = {};
    for (const el of els) if (el.type === 'image' && this.files[el.fileId]) files[el.fileId] = this.files[el.fileId];
    const thumb = this.renderer.thumbnail(new Set(els.map((e) => e.id)));
    const item: LibraryItem = { id: randomId(), name: `Item ${this.library.length + 1}`, elements: els, files, thumb };
    this.library = [item, ...this.library];
    this.setState({ libraryOpen: true });
    this.onLibraryChange?.();
  }

  insertLibraryItem(item: LibraryItem) {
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
