// Pointer, keyboard and clipboard handling: every tool, the selection handles and text editing.
import { Matrix4, Quaternion, Vector3 } from 'three';
import { ACCENT, AXIS_COLORS, FONT_FAMILIES, GRID_SIZE, LINE_HEIGHT, MAC, TOOL_KEYS, themeColor } from './constants';
import { type Editor, fitText, sanitizeElements } from './editor';
import {
  cloneElements, cornersOf, expandGroups, labelOf, localBounds, newFreedraw, newLinear, newShape, newText,
  qt, resizeAxis, toLocal, toQuat, toVec3, transformEl, withLabels, worldPoint,
} from './elements';
import { type Hit, lineParam, pick } from './hit';
import { randomId } from './random';
import type { Renderer } from './renderer';
import { faceAt } from './shapes';
import { taskCount } from './tasks';
import { type Aabb, type Guide, aabbFrom, pushOut, restHeight, snapBox } from './snap';
import {
  type El, type LinearEl, type LinearType, type ShapeEl, type ShapeType, type TextEl, type Vec3,
  hasPoints, isBoundText, isFlatType, isLinear, isPortal, isShape,
} from './types';

const UP = new Vector3(0, 1, 0);
const ZERO = new Vector3();
/** Cmd on a Mac, Ctrl elsewhere (on a Mac, Ctrl + click is the right button). */
const withMod = (e: { metaKey: boolean; ctrlKey: boolean }) => (MAC ? e.metaKey : e.ctrlKey);

interface Frame {
  c: Vector3;
  q: Quaternion;
  h: Vector3;
}

/** What the pointer would touch right now, shown before anything is drawn. */
interface Hover {
  kind: 'plane' | 'face' | 'attach' | 'anchor';
  p: Vector3;
  n: Vector3;
  el: El | null;
  /** Outline of the face under the pointer. */
  face: Vector3[] | null;
  label: string;
}

type HandleKind =
  | { kind: 'face'; axis: 0 | 1 | 2; sign: 1 | -1 }
  | { kind: 'corner'; signs: [number, number, number] }
  | { kind: 'rot'; axis: 0 | 1 | 2 }
  | { kind: 'lift' }
  | { kind: 'open' }
  | { kind: 'point'; index: number }
  | { kind: 'mid'; index: number };
export type Handle = HandleKind & { x: number; y: number; world: Vector3 };

type Drag =
  | { kind: 'pan'; x: number; y: number }
  | { kind: 'orbit'; x: number; y: number; cx: number; cy: number; moved: boolean }
  | { kind: 'marquee'; x0: number; y0: number; x1: number; y1: number; base: string[] }
  | { kind: 'move'; x0: number; y0: number; grab: Vector3; normal: Vector3; originals: Map<string, El> | null; moved: boolean; clicked: string; wasSelected: boolean; box: Aabb | null; others: Aabb[]; rest: boolean; level: number; skip: Set<number> | null; last: Vector3 }
  | { kind: 'handle'; handle: Handle; frame: Frame; originals: Map<string, El>; x0: number; y0: number; data: Record<string, any>; changed: boolean }
  | { kind: 'create'; el: ShapeEl; origin: Vector3; ux: Vector3; n: Vector3; uz: Vector3; q: Quaternion; ground: boolean; added: boolean; others: Aabb[] }
  | { kind: 'linear'; id: string; x0: number; y0: number; moved: boolean }
  | { kind: 'freedraw'; id: string; o: Vector3; n: Vector3; lx: number; ly: number }
  | { kind: 'erase'; ids: Set<string> }
  | { kind: 'laser' };

function isTyping(t: EventTarget | null): boolean {
  const el = t as HTMLElement | null;
  if (!el || !el.tagName) return false;
  return el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable;
}

const snap = (v: number) => Math.round(v / GRID_SIZE) * GRID_SIZE;

export class Interaction {
  handles: Handle[] = [];
  private frame: Frame | null = null;
  private drag: Drag | null = null;
  private multi: { id: string; tool: string } | null = null;
  private hoverBind: string | null = null;
  private hover: Hover | null = null;
  private guides: Guide[] = [];
  private supportId: string | null = null;
  private lastTool = '';
  private px = -1;
  private py = -1;
  private inside = false;
  private spaceDown = false;
  private lastDown = { t: 0, x: 0, y: 0 };
  private quietUntil = 0;
  private laser: { x: number; y: number; t: number }[] = [];
  private laserRaf = 0;
  private textarea: HTMLTextAreaElement | null = null;
  private textEdit: { id: string; isNew: boolean; bottom: number | null } | null = null;
  private off: (() => void)[] = [];

  constructor(private ed: Editor, private r: Renderer, private host: HTMLElement) {
    const on = <T extends EventTarget>(target: T, type: string, fn: (e: any) => void, opts?: AddEventListenerOptions) => {
      target.addEventListener(type, fn, opts);
      this.off.push(() => target.removeEventListener(type, fn, opts));
    };
    on(host, 'pointerdown', this.onDown);
    on(host, 'pointermove', this.onMove);
    on(host, 'pointerup', this.onUp);
    on(host, 'pointercancel', this.onUp);
    on(host, 'pointerleave', () => {
      this.inside = false;
      if (!this.drag && !this.multi && this.hover) { this.hover = null; this.r.requestOverlay(); }
    });
    on(host, 'dblclick', this.onDblClick);
    on(host, 'wheel', this.onWheel, { passive: false });
    on(host, 'contextmenu', (e: Event) => e.preventDefault());
    on(host, 'dragover', (e: Event) => e.preventDefault());
    on(host, 'drop', this.onDrop);
    on(window, 'keydown', this.onKeyDown);
    on(window, 'keyup', this.onKeyUp);
    on(window, 'blur', () => { this.spaceDown = false; this.setCursor(); });
    on(document, 'copy', this.onCopy);
    on(document, 'cut', this.onCut);
    on(document, 'paste', this.onPaste);
    r.overlayPainter = this.paint;
    r.frameCallbacks.add(this.placeTextarea);
    ed.startTextEdit = this.startTextEdit;
    this.off.push(ed.subscribe(this.onEditorChange));
    this.onEditorChange();
  }

  dispose() {
    this.finishText();
    for (const f of this.off) f();
    this.r.overlayPainter = null;
    this.r.frameCallbacks.delete(this.placeTextarea);
    cancelAnimationFrame(this.laserRaf);
  }

  private onEditorChange = () => {
    if (this.multi && this.ed.state.tool !== this.multi.tool) this.finishLinear(this.multi.id, true);
    if (this.ed.state.tool !== this.lastTool) {
      this.lastTool = this.ed.state.tool;
      this.hover = null;
      this.guides = [];
    }
    this.r.sync(this.ed.elements, this.ed.state, this.ed.files, this.ed.doc);
    this.setCursor();
  };

  private pos(e: { clientX: number; clientY: number }) {
    const rect = this.host.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  private setCursor() {
    const t = this.ed.state.tool;
    let c = 'default';
    if (this.drag?.kind === 'pan') c = 'grabbing';
    else if (this.spaceDown || t === 'hand') c = 'grab';
    else if (t === 'text') c = 'text';
    else if (t === 'eraser') c = 'cell';
    else if (t !== 'selection') c = 'crosshair';
    if (this.host.style.cursor !== c) this.host.style.cursor = c;
  }

  private replace(next: El, commit = false) {
    this.ed.setElements(this.ed.elements.map((e) => (e.id === next.id ? next : e)), commit);
  }

  // ---------- points in space ----------

  /** The plane free dragging happens in: the ground, or an upright plane when looking almost level. */
  private dragNormal(): Vector3 {
    const f = this.r.forward;
    if (Math.abs(f.y) < 0.2) return new Vector3(f.x, 0, f.z).normalize();
    return UP.clone();
  }

  private groundPoint(x: number, y: number): Vector3 | null {
    const p = this.r.planePoint(x, y, ZERO, UP) ?? this.r.planePoint(x, y, this.r.cam.target, this.r.forward);
    if (p && this.ed.state.snapOn) { p.x = snap(p.x); p.z = snap(p.z); }
    return p;
  }

  /** True when smart snapping should apply to the gesture in progress. */
  private smart(e: { metaKey: boolean; ctrlKey: boolean }): boolean {
    return this.ed.state.objectSnap && !this.ed.state.snapOn && !(e.metaKey || e.ctrlKey);
  }

  /** Boxes of everything a moving thing can line up with or rest on. */
  private snapTargets(exclude: Set<string>): Aabb[] {
    const out: Aabb[] = [];
    for (const el of this.ed.elements) {
      if (exclude.has(el.id) || !(isShape(el) || el.type === 'image')) continue;
      const pose = this.r.pose(el);
      out.push(aabbFrom(cornersOf(el, pose.pos, pose.quat), el.id));
    }
    return out;
  }

  /** The shape under the pointer, or failing that the nearest one within a few pixels: a forgiving target for arrows. */
  private pickNear(x: number, y: number): Hit | null {
    const direct = pick(this.r, this.ed.elements, x, y, { shapesOnly: true });
    if (direct) return direct;
    let best: Hit | null = null;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const h = pick(this.r, this.ed.elements, x + Math.cos(a) * 13, y + Math.sin(a) * 13, { shapesOnly: true });
      if (h && (!best || h.t < best.t)) best = h;
    }
    return best;
  }

  private faceOutline(el: El, normal: Vector3 | null): Vector3[] | null {
    if (!isShape(el) || !normal) return null;
    const nl = normal.clone().applyQuaternion(qt(el.rot).invert());
    const pts = faceAt(el.type, [el.size[0] / 2, el.size[1] / 2, el.size[2] / 2], [nl.x, nl.y, nl.z]);
    return pts ? pts.map((p) => worldPoint(el, p)) : null;
  }

  /** A corner, edge midpoint or the centre of a face, if the pointer is close to one. */
  private nearestAnchor(face: Vector3[], x: number, y: number): { p: Vector3; label: string } | null {
    const cands: { p: Vector3; label: string }[] = [];
    const centre = new Vector3();
    for (const p of face) centre.addScaledVector(p, 1 / face.length);
    cands.push({ p: centre, label: 'Centre' });
    if (face.length <= 8) {
      face.forEach((p, i) => {
        cands.push({ p, label: 'Corner' });
        cands.push({ p: p.clone().add(face[(i + 1) % face.length]).multiplyScalar(0.5), label: 'Middle of edge' });
      });
    } else {
      for (let i = 0; i < 4; i++) cands.push({ p: face[Math.floor((i * face.length) / 4)], label: 'Edge' });
    }
    let best: { p: Vector3; label: string } | null = null, bd = 12;
    for (const c of cands) {
      const s = this.r.project(c.p);
      if (!s.visible) continue;
      const d = Math.hypot(s.x - x, s.y - y);
      if (d < bd) { bd = d; best = c; }
    }
    return best ? { p: best.p.clone(), label: best.label } : null;
  }

  /**
   * A point for drawing: on the shape under the pointer, else on a plane through `prev` (or the ground).
   * Also records what was found in `hover`, which is what the on-canvas marker shows.
   */
  private drawPoint(x: number, y: number, prev: Vector3 | null, surfaces = true, mode: 'attach' | 'anchor' | 'face' = 'face'): { p: Vector3; shape: El | null } | null {
    if (surfaces) {
      const hit = mode === 'attach' ? this.pickNear(x, y) : pick(this.r, this.ed.elements, x, y, { shapesOnly: true });
      if (hit) {
        const face = this.faceOutline(hit.el, hit.normal);
        let p = hit.point;
        let kind: Hover['kind'] = mode === 'attach' ? 'attach' : 'face';
        let label = mode === 'attach' ? 'Attach' : '';
        if (mode === 'anchor' && face) {
          const a = this.nearestAnchor(face, x, y);
          if (a) { p = a.p; kind = 'anchor'; label = a.label; }
        }
        this.hover = { kind, p, n: (hit.normal ?? UP).clone(), el: hit.el, face, label };
        return { p, shape: hit.el };
      }
    }
    let p: Vector3 | null;
    let n = UP;
    if (!prev) p = this.groundPoint(x, y);
    else {
      n = this.dragNormal();
      p = this.r.planePoint(x, y, prev, n) ?? this.r.planePoint(x, y, prev, this.r.forward);
      if (p && this.ed.state.snapOn) { p.x = snap(p.x); p.z = snap(p.z); }
    }
    if (!p) { this.hover = null; return null; }
    this.hover = { kind: 'plane', p, n: n.clone(), el: null, face: null, label: Math.abs(p.y) > 1.5 ? `Height ${Math.round(p.y)}` : '' };
    return { p, shape: null };
  }

  /** Line a point on the ground up with nearby objects. Moves `p` and returns the guides to show. */
  private snapGround(p: Vector3, others: Aabb[]): Guide[] {
    const res = snapBox(p, p, others, [0, 2], 7 / this.r.pxPerUnit(p));
    p.add(res.shift);
    return res.guides;
  }

  /** Before anything is pressed: work out what the active tool would touch, so it can be shown. */
  private updateHover(x: number, y: number, e: { metaKey: boolean; ctrlKey: boolean }) {
    const t = this.ed.state.tool;
    const free = e.metaKey || e.ctrlKey;
    this.guides = [];
    if (this.textarea) this.hover = null;
    else if (t === 'arrow') this.drawPoint(x, y, null, !free, 'attach');
    else if (t === 'line') this.drawPoint(x, y, null, !free, 'anchor');
    else if (t === 'freedraw') this.drawPoint(x, y, null, true);
    else if (isShapeTool(t)) {
      const res = this.drawPoint(x, y, null, true);
      if (res?.shape && this.hover) this.hover.label = 'Draw on this face';
      else if (res && this.smart(e)) this.guides = this.snapGround(res.p, this.snapTargets(new Set()));
    } else if (t === 'text') {
      const hit = pick(this.r, this.ed.elements, x, y, { rawLabels: true, flatInterior: true });
      if (hit && (isShape(hit.el) || hit.el.type === 'arrow')) {
        this.hover = { kind: 'attach', p: hit.point, n: (hit.normal ?? UP).clone(), el: hit.el, face: null, label: 'Label this' };
      } else if (hit) this.hover = null;
      else this.drawPoint(x, y, null, false);
    } else this.hover = null;
    this.r.requestOverlay();
  }

  // ---------- pointer ----------

  private onDown = (e: PointerEvent) => {
    const { x, y } = this.pos(e);
    this.px = x;
    this.py = y;
    this.inside = true;
    const now = performance.now();
    const double = now - this.lastDown.t < 380 && Math.hypot(x - this.lastDown.x, y - this.lastDown.y) < 6;
    this.lastDown = { t: now, x, y };
    const active = document.activeElement;
    if (active instanceof HTMLElement && active !== this.textarea && active !== document.body) active.blur();
    if (this.textarea) { this.finishText(); return; }
    const s = this.ed.state;
    if (s.contextMenu || s.menuOpen) this.ed.setState({ contextMenu: null, menuOpen: false });
    try { this.host.setPointerCapture(e.pointerId); } catch { /* not capturable */ }

    if (e.button === 2) { this.drag = { kind: 'orbit', x, y, cx: e.clientX, cy: e.clientY, moved: false }; return; }
    if (e.button === 1 || this.spaceDown || s.tool === 'hand') {
      e.preventDefault();
      this.drag = { kind: 'pan', x, y };
      this.setCursor();
      return;
    }
    if (e.button !== 0) return;
    if (this.multi && !isLinearTool(s.tool)) this.finishLinear(this.multi.id, true);

    switch (s.tool) {
      case 'selection': this.selectionDown(e, x, y); break;
      case 'box': case 'diamond': case 'ellipsoid': case 'cylinder':
      case 'rectangle': case 'rhombus': case 'ellipse':
        this.shapeDown(s.tool, x, y, e);
        break;
      case 'arrow': case 'line': this.linearDown(s.tool, e, x, y, double); break;
      case 'freedraw': this.freedrawDown(x, y); break;
      case 'text': this.textDown(x, y); break;
      case 'image': this.ed.openImagePicker(); break;
      case 'eraser':
        this.drag = { kind: 'erase', ids: new Set() };
        this.eraseAt(x, y);
        break;
      case 'laser':
        this.drag = { kind: 'laser' };
        this.addLaser(x, y);
        break;
      case 'portal':
        this.shapeDown('box', x, y, e, true);
        break;
    }
  };

  private onMove = (e: PointerEvent) => {
    const { x, y } = this.pos(e);
    const d = this.drag;
    this.inside = true;
    if (!d) {
      this.px = x;
      this.py = y;
      if (this.multi) this.linearUpdate(this.multi.id, x, y, e);
      else this.updateHover(x, y, e);
      return;
    }
    switch (d.kind) {
      case 'pan':
        this.r.pan(x - d.x, y - d.y);
        d.x = x; d.y = y;
        break;
      case 'orbit':
        if (!d.moved && Math.hypot(e.clientX - d.cx, e.clientY - d.cy) > 4) d.moved = true;
        if (d.moved) this.r.orbit(x - d.x, y - d.y);
        d.x = x; d.y = y;
        break;
      case 'marquee':
        d.x1 = x; d.y1 = y;
        this.marqueeSelect(d);
        break;
      case 'move': this.moveDrag(d, x, y, e); break;
      case 'handle': this.handleDrag(d, x, y, e); break;
      case 'create': this.shapeDrag(d, x, y, e); break;
      case 'linear':
        if (!d.moved && Math.hypot(x - d.x0, y - d.y0) > 6) d.moved = true;
        if (d.moved) this.linearUpdate(d.id, x, y, e);
        break;
      case 'freedraw': this.freedrawDrag(d, x, y); break;
      case 'erase': this.eraseAt(x, y); break;
      case 'laser': this.addLaser(x, y); break;
    }
    this.px = x;
    this.py = y;
  };

  private onUp = (e: PointerEvent) => {
    const d = this.drag;
    this.drag = null;
    this.guides = [];
    this.supportId = null;
    if (!this.multi) this.hover = null;
    try { this.host.releasePointerCapture(e.pointerId); } catch { /* fine */ }
    if (!d) return;
    switch (d.kind) {
      case 'orbit':
        if (!d.moved) this.openContextMenu(e);
        break;
      case 'marquee':
        this.r.requestRender();
        break;
      case 'move':
        if (d.moved) this.ed.commit();
        else if (withMod(e) && !e.shiftKey && this.ed.canNote && this.ed.byId(d.clicked)?.type !== 'text') this.ed.openNote(d.clicked);
        else if (!e.shiftKey && d.wasSelected && this.ed.state.selectedIds.length > 1) this.ed.select([d.clicked]);
        break;
      case 'handle':
        if (this.ed.state.bindTargetId) this.ed.setState({ bindTargetId: null });
        if (d.changed) this.ed.commit();
        else if (withMod(e) && !e.shiftKey && this.ed.canNote) {
          // a click that happened to land on one of the selected shape's own dots is still a click on the shape
          const { x, y } = this.pos(e);
          const hit = pick(this.r, this.ed.elements, x, y);
          if (hit && this.ed.state.selectedIds.includes(hit.el.id)) this.ed.openNote(hit.el.id);
        }
        break;
      case 'create': {
        if (!d.added) break;
        const el = this.ed.byId(d.el.id);
        if (!el || el.size[0] < 2 || el.size[2] < 2) {
          this.ed.setElements(this.ed.elements.filter((x) => x.id !== d.el.id));
          break;
        }
        this.ed.commit();
        if (!this.ed.state.toolLocked) this.ed.setState({ tool: 'selection', selectedIds: [el.id] });
        break;
      }
      case 'linear':
        if (d.moved) this.finishLinear(d.id, false);
        else {
          this.multi = { id: d.id, tool: this.ed.state.tool };
          this.ed.setState({ multiPoint: true });
        }
        break;
      case 'freedraw': {
        const el = this.ed.byId(d.id);
        if (el) this.ed.commit();
        break;
      }
      case 'erase': {
        const ids = new Set(d.ids);
        for (const el of this.ed.elements) if (el.type === 'text' && el.containerId && ids.has(el.containerId)) ids.add(el.id);
        this.ed.state = { ...this.ed.state, pendingEraseIds: [] };
        if (ids.size) this.ed.setElements(this.ed.elements.filter((x) => !ids.has(x.id)), true);
        else this.ed.setState({});
        break;
      }
    }
    this.setCursor();
    this.r.requestRender();
  };

  private openContextMenu(e: PointerEvent) {
    const { x, y } = this.pos(e);
    const hit = pick(this.r, this.ed.elements, x, y);
    if (hit && !this.ed.state.selectedIds.includes(hit.el.id)) this.ed.select([hit.el.id]);
    else if (!hit) this.ed.setState({ selectedIds: [] });
    this.ed.setState({ contextMenu: { x: e.clientX, y: e.clientY }, tool: 'selection' });
  }

  // ---------- selection tool ----------

  private handleAt(x: number, y: number): Handle | null {
    let best: Handle | null = null, bd = 11;
    for (const h of this.handles) {
      // the "Open" button is a wide pill, the rest are dots
      if (h.kind === 'open') {
        if (Math.abs(x - h.x) < 30 && Math.abs(y - h.y) < 13) return h;
        continue;
      }
      const d = Math.hypot(h.x - x, h.y - y) - (h.kind === 'point' ? 2 : 0);
      if (d < bd) { bd = d; best = h; }
    }
    return best;
  }

  private selectionDown(e: PointerEvent, x: number, y: number) {
    const handle = this.handleAt(x, y);
    if (handle?.kind === 'open') {
      const cube = this.ed.selected.find(isPortal);
      if (cube) this.ed.go(cube.sceneId);
      return;
    }
    if (handle) { this.startHandleDrag(handle, x, y); return; }
    const hit = pick(this.r, this.ed.elements, x, y);
    if (hit && !hit.el.locked) {
      let ids = this.ed.state.selectedIds;
      const hitIds = expandGroups([hit.el.id], this.ed.elements);
      const already = ids.includes(hit.el.id);
      if (e.shiftKey) {
        ids = already ? ids.filter((i) => !hitIds.includes(i)) : [...ids, ...hitIds];
        this.ed.setState({ selectedIds: ids });
        if (already) return;
      } else if (!already) {
        ids = hitIds;
        this.ed.setState({ selectedIds: ids });
      }
      this.drag = { kind: 'move', x0: x, y0: y, grab: hit.point.clone(), normal: this.dragNormal(), originals: null, moved: false, clicked: hit.el.id, wasSelected: already, box: null, others: [], rest: false, level: 0, skip: null, last: new Vector3() };
      return;
    }
    const base = e.shiftKey ? this.ed.state.selectedIds : [];
    if (!e.shiftKey && this.ed.state.selectedIds.length) this.ed.setState({ selectedIds: [] });
    this.drag = { kind: 'marquee', x0: x, y0: y, x1: x, y1: y, base };
  }

  private marqueeSelect(d: Extract<Drag, { kind: 'marquee' }>) {
    const x0 = Math.min(d.x0, d.x1), x1 = Math.max(d.x0, d.x1), y0 = Math.min(d.y0, d.y1), y1 = Math.max(d.y0, d.y1);
    const ids = new Set(d.base);
    for (const el of this.ed.elements) {
      if (isBoundText(el) || el.locked) continue;
      const pose = this.r.pose(el);
      let inside = true;
      for (const c of cornersOf(el, pose.pos, pose.quat)) {
        const p = this.r.project(c);
        if (!p.visible || p.x < x0 || p.x > x1 || p.y < y0 || p.y > y1) { inside = false; break; }
      }
      if (inside) ids.add(el.id);
    }
    const next = expandGroups([...ids], this.ed.elements);
    const cur = this.ed.state.selectedIds;
    if (next.length !== cur.length || next.some((id, i) => id !== cur[i])) this.ed.setState({ selectedIds: next });
    else this.r.requestRender();
  }

  private moveDrag(d: Extract<Drag, { kind: 'move' }>, x: number, y: number, e: PointerEvent) {
    if (!d.moved) {
      if (Math.hypot(x - d.x0, y - d.y0) < 4) return;
      d.moved = true;
      let sel = this.ed.selected;
      if (e.altKey) {
        // leave the originals where they are and drag fresh copies
        const clones = cloneElements(withLabels(sel, this.ed.elements));
        this.ed.state = { ...this.ed.state, selectedIds: clones.filter((c) => !isBoundText(c)).map((c) => c.id) };
        this.ed.setElements([...this.ed.elements, ...clones]);
        sel = this.ed.selected;
      }
      d.originals = new Map(sel.map((el) => [el.id, el]));
      // what the selection can line up with and rest on, and whether it starts out resting on something
      const pts: Vector3[] = [];
      for (const el of sel) {
        const pose = this.r.pose(el);
        pts.push(...cornersOf(el, pose.pos, pose.quat));
      }
      const box = aabbFrom(pts);
      d.box = box;
      d.others = this.snapTargets(new Set(d.originals.keys()));
      const body = sel.some((el) => isShape(el) || el.type === 'image' || el.type === 'text');
      const rest0 = restHeight((box.min.x + box.max.x) / 2, (box.min.z + box.max.z) / 2, box.max.y - box.min.y, d.others).y;
      d.rest = body && Math.abs(box.min.y - rest0) < 1.5;
      d.level = box.min.y;
    }
    const map = d.originals!;
    const box = d.box!;
    const ray = this.r.ray(x, y);
    const smart = this.smart(e);
    const tol = 7 / this.r.pxPerUnit(d.grab);
    let delta: Vector3 | null = null;
    let landed = false;
    this.guides = [];
    this.supportId = null;
    if (e.shiftKey) {
      const s = lineParam(ray, d.grab, UP);
      if (s !== null) {
        delta = new Vector3(0, this.ed.state.snapOn ? snap(s) : s, 0);
        if (smart) {
          const ground: Aabb = { id: '', min: new Vector3(box.min.x, 0, box.min.z), max: new Vector3(box.max.x, 0, box.max.z) };
          const res = snapBox(box.min.clone().add(delta), box.max.clone().add(delta), [...d.others, ground], [1], tol);
          delta.add(res.shift);
          this.guides = res.guides;
        }
      }
    } else if (smart && d.rest && d.normal.y > 0.9) {
      const res = this.land(d, x, y);
      delta = res.delta;
      this.supportId = res.support;
      landed = true;
    } else {
      const p = this.r.planePoint(x, y, d.grab, d.normal, ray);
      if (p) {
        delta = p.sub(d.grab);
        if (this.ed.state.snapOn) { delta.x = snap(delta.x); delta.y = snap(delta.y); delta.z = snap(delta.z); }
      }
    }
    if (!delta) return;
    if (smart && !e.shiftKey) {
      // line up with neighbours along the directions the drag is free to move in
      const axes = [0, 1, 2].filter((k) => Math.abs(d.normal.getComponent(k)) < 0.5 && !(landed && k === 1));
      const res = snapBox(box.min.clone().add(delta), box.max.clone().add(delta), d.others, axes, tol);
      if (res.shift.lengthSq() > 0) {
        const nd = delta.clone().add(res.shift);
        const cx = (box.min.x + box.max.x) / 2 + nd.x, cz = (box.min.z + box.max.z) / 2 + nd.z;
        // never let lining up knock the selection off (or onto) what it is resting on
        const clear = pushOut(box.min.clone().add(nd), box.max.clone().add(nd), d.others).lengthSq() < 0.01;
        if (!landed || (clear && Math.abs(restHeight(cx, cz, box.max.y - box.min.y, d.others).y - (box.min.y + nd.y)) < 0.05)) {
          delta = nd;
          this.guides = res.guides;
        }
      }
    }
    const dl = delta;
    this.ed.setElements(this.ed.elements.map((el) => {
      const o = map.get(el.id);
      if (!o) return el;
      const n = transformEl(o, ZERO, null, 1, dl);
      if (isLinear(n)) {
        // an arrow dragged away from a shape that stays behind lets go of it
        if (n.startBinding && !map.has(n.startBinding.elementId)) n.startBinding = null;
        if (n.endBinding && !map.has(n.endBinding.elementId)) n.endBinding = null;
      }
      return n;
    }));
  }

  /**
   * Where a resting selection goes while it is dragged.
   *
   * In the open it follows the pointer and settles on whatever is underneath: each candidate height is tried
   * with the grabbed point kept under the pointer, and the highest one it would really rest at wins. A spot
   * hidden behind another shape is never chosen. When the pointer is on another shape instead, the selection
   * sticks to the face being pointed at: on top of it, or flush against its side.
   */
  private land(d: Extract<Drag, { kind: 'move' }>, x: number, y: number): { delta: Vector3; support: string | null } {
    const box = d.box!;
    const h = box.max.y - box.min.y, base = box.min.y;
    const cx = (box.min.x + box.max.x) / 2, cz = (box.min.z + box.max.z) / 2;
    const ray = this.r.ray(x, y);
    const hit = pick(this.r, this.ed.elements, x, y, { shapesOnly: true, exclude: new Set(d.originals!.keys()) });
    const at = (level: number): Vector3 | null => {
      const p = this.r.planePoint(x, y, new Vector3(0, d.grab.y + (level - base), 0), UP, ray);
      return p ? new Vector3(p.x - d.grab.x, level - base, p.z - d.grab.z) : null;
    };
    const rests = (delta: Vector3, level: number) => {
      const r = restHeight(cx + delta.x, cz + delta.z, h, d.others);
      return Math.abs(r.y - level) < 0.05 ? r : null;
    };
    // would the grabbed point end up hidden behind the shape the pointer is on?
    const hidden = (delta: Vector3) => !!hit && hit.t < d.grab.clone().add(delta).sub(ray.origin).dot(ray.direction) - 1;
    const settle = (delta: Vector3, support: string | null) => {
      d.level = base + delta.y;
      d.last = delta.clone();
      return { delta, support };
    };

    // A spot the pointer leads to at a given height: not hidden, nudged out of anything it would run into,
    // and somewhere the selection would really come to rest.
    const place = (level: number): { delta: Vector3; support: string | null } | null => {
      const dl = at(level);
      if (!dl || hidden(dl)) return null;
      const lift = new Vector3(0, level - base, 0);
      const out = pushOut(box.min.clone().add(dl), box.max.clone().add(dl), d.others);
      dl.x += out.x;
      dl.z += out.z;
      if (out.lengthSq() > 0 && pushOut(box.min.clone().add(dl), box.max.clone().add(dl), d.others).lengthSq() > 0.01) return null;
      const r = rests(dl, level);
      return r ? { delta: dl.setY(lift.y), support: r.support } : null;
    };

    const levels = [...new Set([0, ...d.others.map((o) => Math.round(o.max.y * 100) / 100)])].sort((a, b) => b - a);
    if (!d.skip) {
      // heights that already "work" before the drag has moved are not places the user is pointing at yet
      d.skip = new Set(levels.filter((l) => l > base + 0.05 && !!place(l)));
    }
    for (const l of levels) {
      const spot = place(l);
      if (d.skip.has(l)) {
        if (!spot) d.skip.delete(l);
        continue;
      }
      if (spot) return settle(spot.delta, spot.support);
    }

    if (hit && hit.normal) {
      const n = hit.normal, s = hit.point;
      if (n.y > 0.6) {
        // on top of it, centred where the pointer is
        return settle(new Vector3(s.x - cx, s.y - base, s.z - cz), hit.el.id);
      }
      if (n.y > -0.6) {
        // flush against its side, still standing on whatever is below
        const nh = new Vector3(n.x, 0, n.z).normalize();
        const reach = Math.abs(nh.x) * (box.max.x - box.min.x) / 2 + Math.abs(nh.z) * (box.max.z - box.min.z) / 2;
        const px = s.x + nh.x * reach, pz = s.z + nh.z * reach;
        return settle(new Vector3(px - cx, restHeight(px, pz, h, d.others).y - base, pz - cz), hit.el.id);
      }
    }

    // nowhere sensible to go: stay where it last made sense
    return { delta: d.last.clone(), support: null };
  }

  // ---------- selection frame and handles ----------

  private frameOf(sel: El[]): Frame | null {
    if (!sel.length) return null;
    if (sel.length === 1) {
      const el = sel[0];
      const pose = this.r.pose(el);
      const b = localBounds(el);
      const lc = new Vector3((b.min[0] + b.max[0]) / 2, (b.min[1] + b.max[1]) / 2, (b.min[2] + b.max[2]) / 2);
      return {
        c: lc.applyQuaternion(pose.quat).add(pose.pos),
        q: pose.quat.clone(),
        h: new Vector3((b.max[0] - b.min[0]) / 2, (b.max[1] - b.min[1]) / 2, (b.max[2] - b.min[2]) / 2),
      };
    }
    const min = new Vector3(Infinity, Infinity, Infinity), max = new Vector3(-Infinity, -Infinity, -Infinity);
    for (const el of sel) {
      const pose = this.r.pose(el);
      for (const c of cornersOf(el, pose.pos, pose.quat)) { min.min(c); max.max(c); }
    }
    return { c: min.clone().add(max).multiplyScalar(0.5), q: new Quaternion(), h: max.sub(min).multiplyScalar(0.5) };
  }

  private axes(q: Quaternion): [Vector3, Vector3, Vector3] {
    return [new Vector3(1, 0, 0).applyQuaternion(q), new Vector3(0, 1, 0).applyQuaternion(q), new Vector3(0, 0, 1).applyQuaternion(q)];
  }

  private buildHandles(sel: El[], f: Frame): Handle[] {
    const out: Handle[] = [];
    const single = sel.length === 1 ? sel[0] : null;
    const add = (h: HandleKind, world: Vector3) => {
      const s = this.r.project(world);
      if (s.visible) out.push({ ...h, world, x: s.x, y: s.y } as Handle);
    };
    const ax = this.axes(f.q);
    const hs = [f.h.x, f.h.y, f.h.z];
    const ppu = this.r.pxPerUnit(f.c);
    const extentUp = Math.abs(ax[0].y) * hs[0] + Math.abs(ax[1].y) * hs[1] + Math.abs(ax[2].y) * hs[2];
    // the lift handle floats just above the highest point of the frame as seen on screen
    const liftWorld = f.c.clone().addScaledVector(UP, extentUp);
    const addLift = () => {
      const top = this.r.project(liftWorld);
      if (!top.visible) return;
      let minY = top.y;
      for (let i = 0; i < 8; i++) {
        const c = f.c.clone()
          .addScaledVector(ax[0], (i & 4 ? 1 : -1) * hs[0])
          .addScaledVector(ax[1], (i & 2 ? 1 : -1) * hs[1])
          .addScaledVector(ax[2], (i & 1 ? 1 : -1) * hs[2]);
        const s = this.r.project(c);
        if (s.visible && s.y < minY) minY = s.y;
      }
      out.push({ kind: 'lift', world: liftWorld, x: top.x, y: minY - 26 });
      // a cube that holds a drawing gets a button to go inside
      if (single && isPortal(single)) out.push({ kind: 'open', world: liftWorld, x: top.x + 52, y: minY - 26 });
    };

    if (single && isLinear(single)) {
      single.points.forEach((p, i) => add({ kind: 'point', index: i }, worldPoint(single, p)));
      if (single.points.length < 24) {
        for (let i = 0; i + 1 < single.points.length; i++) {
          const a = single.points[i], b = single.points[i + 1];
          add({ kind: 'mid', index: i }, worldPoint(single, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]));
        }
      }
      addLift();
      return out;
    }

    // text and images are flat in z, 2D shapes in y, a stroke on the ground in whichever axis it has no extent
    const thin = [hs[0] < 1e-3, hs[1] < 1e-3, hs[2] < 1e-3];
    const flat = thin[0] || thin[1] || thin[2];
    const billboard = !!single && (single.type === 'text' || single.type === 'image') && single.billboard;
    const corner = (sx: number, sy: number, sz: number) =>
      f.c.clone().addScaledVector(ax[0], sx * hs[0]).addScaledVector(ax[1], sy * hs[1]).addScaledVector(ax[2], sz * hs[2]);
    for (const sx of thin[0] ? [1] : [-1, 1]) for (const sy of thin[1] ? [1] : [-1, 1]) for (const sz of thin[2] ? [1] : [-1, 1]) {
      add({ kind: 'corner', signs: [sx, sy, sz] }, corner(sx, sy, sz));
    }
    const sizePx = Math.max(hs[0], hs[1], hs[2]) * 2 * ppu;
    if (single && (isShape(single) || single.type === 'image') && sizePx > 46) {
      for (const axis of [0, 1, 2] as const) {
        if (thin[axis]) continue;
        for (const sign of [1, -1] as const) {
          const center = f.c.clone().addScaledVector(ax[axis], sign * hs[axis]);
          if (!flat && ax[axis].dot(this.r.camera.position.clone().sub(center)) * sign <= 0) continue;
          add({ kind: 'face', axis, sign }, center);
        }
      }
    }
    if (!billboard) {
      const toCam = this.r.camera.position.clone().sub(f.c);
      const rotAxes: (0 | 1 | 2)[] = single ? [0, 1, 2] : [1];
      for (const k of rotAxes) {
        const i = (k + 1) % 3, j = (k + 2) % 3;
        const si = ax[i].dot(toCam) >= 0 ? 1 : -1, sj = ax[j].dot(toCam) >= 0 ? 1 : -1;
        const m = new Vector3().addScaledVector(ax[i], si * hs[i]).addScaledVector(ax[j], sj * hs[j]);
        const dir = m.lengthSq() > 1e-8 ? m.clone().normalize() : ax[i].clone();
        add({ kind: 'rot', axis: k }, f.c.clone().add(m).addScaledVector(dir, 26 / ppu));
      }
    }
    addLift();
    return out;
  }

  private startHandleDrag(h: Handle, x: number, y: number) {
    const f = this.frame;
    const sel = this.ed.selected;
    if (!f || !sel.length) return;
    const ray = this.r.ray(x, y);
    const originals = new Map(sel.map((el) => [el.id, el]));
    const ax = this.axes(f.q);
    let handle = h;
    let data: Record<string, any> = {};
    switch (h.kind) {
      case 'face': {
        const dir = ax[h.axis].clone().multiplyScalar(h.sign);
        data = { dir, p0: h.world.clone(), s0: lineParam(ray, h.world, dir) ?? 0, size0: f.h.getComponent(h.axis) * 2 };
        break;
      }
      case 'corner': {
        const offv = new Vector3().addScaledVector(ax[0], h.signs[0] * f.h.x).addScaledVector(ax[1], h.signs[1] * f.h.y).addScaledVector(ax[2], h.signs[2] * f.h.z);
        const half = offv.length();
        if (half < 1e-6) return;
        const dir = offv.clone().divideScalar(half);
        const corner = f.c.clone().add(offv);
        data = { dir, corner, anchor: f.c.clone().sub(offv), half, s0: lineParam(ray, corner, dir) ?? 0 };
        break;
      }
      case 'lift': {
        const pts: Vector3[] = [];
        for (const el of sel) {
          const pose = this.r.pose(el);
          pts.push(...cornersOf(el, pose.pos, pose.quat));
        }
        data = { p0: h.world.clone(), s0: lineParam(ray, h.world, UP) ?? 0, box: aabbFrom(pts), others: this.snapTargets(new Set(originals.keys())) };
        break;
      }
      case 'rot': {
        const a = ax[h.axis].clone();
        const rv = h.world.clone().sub(f.c);
        rv.addScaledVector(a, -rv.dot(a));
        const R = rv.length() || 1;
        const r0 = rv.clone().divideScalar(R);
        const e2 = a.clone().cross(r0);
        const usePlane = Math.abs(ray.direction.dot(a)) > 0.25;
        let ang0 = 0;
        if (usePlane) {
          const p = this.r.planePoint(x, y, f.c, a, ray);
          if (p) { const v = p.sub(f.c); ang0 = Math.atan2(v.dot(e2), v.dot(r0)); }
        }
        const eps = 0.05;
        const s0 = this.r.project(h.world);
        const s1 = this.r.project(f.c.clone().addScaledVector(a, h.world.clone().sub(f.c).dot(a)).addScaledVector(r0, R * Math.cos(eps)).addScaledVector(e2, R * Math.sin(eps)));
        const tx = (s1.x - s0.x) / eps, ty = (s1.y - s0.y) / eps;
        data = { a, r0, e2, usePlane, ang0, tx, ty, k2: Math.max(1, tx * tx + ty * ty) };
        break;
      }
      case 'point':
        data = { index: h.index, world0: h.world.clone() };
        break;
      case 'mid': {
        const el = sel[0] as LinearEl;
        const pts = el.points.slice();
        const a = pts[h.index], b = pts[h.index + 1];
        pts.splice(h.index + 1, 0, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]);
        const el2 = { ...el, points: pts };
        originals.set(el.id, el2);
        this.replace(el2);
        handle = { kind: 'point', index: h.index + 1, x: h.x, y: h.y, world: h.world };
        data = { index: h.index + 1, world0: h.world.clone() };
        break;
      }
    }
    this.drag = { kind: 'handle', handle, frame: { c: f.c.clone(), q: f.q.clone(), h: f.h.clone() }, originals, x0: x, y0: y, data, changed: false };
  }

  private handleDrag(d: Extract<Drag, { kind: 'handle' }>, x: number, y: number, e: PointerEvent) {
    const ray = this.r.ray(x, y);
    const f = d.frame, h = d.handle, data = d.data;
    const snapOn = this.ed.state.snapOn;
    let apply: ((el: El) => El) | null = null;
    switch (h.kind) {
      case 'face': {
        const s = lineParam(ray, data.p0, data.dir);
        if (s === null) return;
        let size = data.size0 + (s - data.s0) * (e.altKey ? 2 : 1);
        if (snapOn) size = snap(size);
        size = Math.max(1, size);
        apply = (el) => resizeAxis(el, f.q, h.axis, h.sign, size, e.altKey);
        break;
      }
      case 'corner': {
        const s = lineParam(ray, data.corner, data.dir);
        if (s === null) return;
        const len0 = e.altKey ? data.half : data.half * 2;
        const k = Math.max(0.02, (len0 + (s - data.s0)) / len0);
        const pivot = e.altKey ? f.c : data.anchor;
        apply = (el) => transformEl(el, pivot, null, k, null);
        break;
      }
      case 'lift': {
        const s = lineParam(ray, data.p0, UP);
        if (s === null) return;
        const t = new Vector3(0, snapOn ? snap(s - data.s0) : s - data.s0, 0);
        this.guides = [];
        if (this.smart(e)) {
          // stop level with the ground and with the tops, bottoms and middles of other shapes
          const box: Aabb = data.box;
          const ground: Aabb = { id: '', min: new Vector3(box.min.x, 0, box.min.z), max: new Vector3(box.max.x, 0, box.max.z) };
          const res = snapBox(box.min.clone().add(t), box.max.clone().add(t), [...(data.others as Aabb[]), ground], [1], 7 / this.r.pxPerUnit(f.c));
          t.add(res.shift);
          this.guides = res.guides;
        }
        apply = (el) => transformEl(el, ZERO, null, 1, t);
        break;
      }
      case 'rot': {
        let ang: number;
        if (data.usePlane) {
          const p = this.r.planePoint(x, y, f.c, data.a, ray);
          if (!p) return;
          const v = p.sub(f.c);
          ang = Math.atan2(v.dot(data.e2), v.dot(data.r0)) - data.ang0;
        } else {
          ang = ((x - d.x0) * data.tx + (y - d.y0) * data.ty) / data.k2;
        }
        if (e.shiftKey) ang = Math.round(ang / (Math.PI / 12)) * (Math.PI / 12);
        const q = new Quaternion().setFromAxisAngle(data.a, ang);
        apply = (el) => transformEl(el, f.c, q, 1, null);
        break;
      }
      case 'point':
        this.pointDrag(d, x, y, e);
        return;
      default:
        return;
    }
    const fn = apply;
    d.changed = true;
    this.ed.setElements(this.ed.elements.map((el) => {
      const o = d.originals.get(el.id);
      return o ? fn(o) : el;
    }));
  }

  private pointDrag(d: Extract<Drag, { kind: 'handle' }>, x: number, y: number, e: PointerEvent) {
    const el0 = [...d.originals.values()][0] as LinearEl;
    const idx: number = d.data.index;
    const isEnd = idx === 0 || idx === el0.points.length - 1;
    let p: Vector3 | null = null;
    let bind: El | null = null;
    if (e.shiftKey) {
      const s = lineParam(this.r.ray(x, y), d.data.world0, UP);
      if (s !== null) p = (d.data.world0 as Vector3).clone().addScaledVector(UP, this.ed.state.snapOn ? snap(s) : s);
    } else {
      const res = this.drawPoint(x, y, d.data.world0, !(e.metaKey || e.ctrlKey), isEnd && el0.type === 'arrow' ? 'attach' : 'anchor');
      if (res) {
        p = res.p;
        if (isEnd && el0.type === 'arrow' && res.shape) {
          const other = idx === 0 ? el0.endBinding : el0.startBinding;
          if (other?.elementId !== res.shape.id) bind = res.shape;
        }
      }
    }
    if (!p) return;
    const points = el0.points.slice();
    points[idx] = toLocal(el0, p);
    const next: LinearEl = { ...el0, points };
    if (isEnd && el0.type === 'arrow') {
      if (idx === 0) next.startBinding = bind ? { elementId: bind.id } : null;
      else next.endBinding = bind ? { elementId: bind.id } : null;
    }
    d.changed = true;
    if ((bind?.id ?? null) !== this.ed.state.bindTargetId) this.ed.state = { ...this.ed.state, bindTargetId: bind?.id ?? null };
    this.replace(next);
  }

  // ---------- shape tools ----------

  private shapeDown(type: ShapeType, x: number, y: number, e: PointerEvent, portal = false) {
    const hit = pick(this.r, this.ed.elements, x, y, { shapesOnly: true });
    let origin: Vector3, n: Vector3, ux: Vector3, uz: Vector3, ground = false;
    if (hit && hit.normal) {
      // draw on the surface that was clicked, so shapes stack and stick to walls
      origin = hit.point;
      n = hit.normal.clone().normalize();
      let ref: Vector3;
      if (hit.el.type === 'box') {
        const q = qt(hit.el.rot);
        const ly = new Vector3(0, 1, 0).applyQuaternion(q);
        ref = Math.abs(n.dot(ly)) < 0.9 ? ly : new Vector3(0, 0, -1).applyQuaternion(q);
      } else ref = Math.abs(n.y) < 0.9 ? UP.clone() : new Vector3(0, 0, -1);
      ux = ref.cross(n).normalize();
      uz = ux.clone().cross(n);
    } else {
      const g = this.groundPoint(x, y);
      if (!g) return;
      origin = g;
      n = UP.clone();
      ux = new Vector3(1, 0, 0);
      uz = new Vector3(0, 0, 1);
      ground = true;
    }
    const others = ground ? this.snapTargets(new Set()) : [];
    if (ground && this.smart(e)) this.snapGround(origin, others);
    this.hover = null;
    const q = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(ux, n, uz));
    // a cube that holds a drawing is a see-through box carrying the id of that (new, empty) drawing
    const el: ShapeEl = portal
      ? { ...newShape('box', { ...this.ed.state.style, backgroundColor: 'transparent', strokeStyle: 'solid' }), sceneId: randomId() }
      : newShape(type, this.ed.state.style);
    this.drag = { kind: 'create', el, origin, ux, n, uz, q, ground, added: false, others };
  }

  private shapeDrag(d: Extract<Drag, { kind: 'create' }>, x: number, y: number, e: PointerEvent) {
    const p = this.r.planePoint(x, y, d.origin, d.n);
    if (!p) return;
    const rel = p.sub(d.origin);
    let a = rel.dot(d.ux), b = rel.dot(d.uz);
    if (this.ed.state.snapOn && d.ground) {
      a = snap(d.origin.x + a) - d.origin.x;
      b = snap(d.origin.z + b) - d.origin.z;
    }
    this.guides = [];
    if (d.ground && this.smart(e)) {
      // the corner being dragged lines up with the edges and centres of other shapes
      const corner = new Vector3(d.origin.x + a, d.origin.y, d.origin.z + b);
      this.guides = this.snapGround(corner, d.others);
      a = corner.x - d.origin.x;
      b = corner.z - d.origin.z;
    }
    if (e.shiftKey) {
      const m = Math.max(Math.abs(a), Math.abs(b));
      a = (a < 0 ? -1 : 1) * m;
      b = (b < 0 ? -1 : 1) * m;
    }
    let w = Math.abs(a), dp = Math.abs(b);
    const center = d.origin.clone();
    if (e.altKey) { w *= 2; dp *= 2; } else center.addScaledVector(d.ux, a / 2).addScaledVector(d.uz, b / 2);
    const hgt = isFlatType(d.el.type) ? 0 : Math.min(w, dp);
    center.addScaledVector(d.n, hgt / 2);
    const r3 = (v: number) => Math.round(v * 1000) / 1000;
    const el: ShapeEl = { ...d.el, size: [r3(w), r3(hgt), r3(dp)], pos: toVec3(center), rot: toQuat(d.q) };
    if (!d.added) {
      if (w < 1 && dp < 1) return;
      d.added = true;
      this.ed.setElements([...this.ed.elements, el]);
    } else this.replace(el);
  }

  // ---------- arrows and lines ----------

  private linearDown(type: LinearType, e: PointerEvent, x: number, y: number, double: boolean) {
    if (this.multi) {
      const id = this.multi.id;
      this.linearUpdate(id, x, y, e);
      const el = this.ed.byId(id) as LinearEl | undefined;
      if (!el) { this.multi = null; return; }
      const n = el.points.length;
      const a = this.r.project(worldPoint(el, el.points[n - 1])), b = this.r.project(worldPoint(el, el.points[n - 2]));
      if (double || Math.hypot(a.x - b.x, a.y - b.y) < 6) { this.finishLinear(id, true); return; }
      if (this.hoverBind) { this.finishLinear(id, false); return; }
      this.replace({ ...el, points: [...el.points, el.points[n - 1]] });
      return;
    }
    const s = this.drawPoint(x, y, null, !(e.metaKey || e.ctrlKey), type === 'arrow' ? 'attach' : 'anchor');
    if (!s) return;
    const el = newLinear(type, this.ed.state.style, s.p);
    if (type === 'arrow' && s.shape) el.startBinding = { elementId: s.shape.id };
    this.hoverBind = null;
    this.ed.setElements([...this.ed.elements, el]);
    this.drag = { kind: 'linear', id: el.id, x0: x, y0: y, moved: false };
  }

  /** Move the last (preview) point of a line being drawn. */
  private linearUpdate(id: string, x: number, y: number, e: { metaKey: boolean; ctrlKey: boolean }) {
    const el = this.ed.byId(id) as LinearEl | undefined;
    if (!el) return;
    const n = el.points.length;
    const s = this.drawPoint(x, y, worldPoint(el, el.points[n - 2]), !(e.metaKey || e.ctrlKey), el.type === 'arrow' ? 'attach' : 'anchor');
    if (!s) return;
    const points = el.points.slice();
    points[n - 1] = toLocal(el, s.p);
    const bind = el.type === 'arrow' && s.shape && s.shape.id !== el.startBinding?.elementId ? s.shape.id : null;
    if (el.type === 'arrow' && s.shape && !bind && this.hover) this.hover.label = '';
    this.hoverBind = bind;
    if (bind !== this.ed.state.bindTargetId) this.ed.state = { ...this.ed.state, bindTargetId: bind };
    this.replace({ ...el, points });
  }

  private finishLinear(id: string, dropPreview: boolean) {
    this.multi = null;
    this.quietUntil = performance.now() + 450;
    const el = this.ed.byId(id) as LinearEl | undefined;
    const bind = this.hoverBind;
    this.hoverBind = null;
    this.ed.state = { ...this.ed.state, multiPoint: false, bindTargetId: null };
    if (!el) { this.ed.setState({}); return; }
    let points = dropPreview ? el.points.slice(0, -1) : el.points.slice();
    const same = (a: Vec3, b: Vec3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 0.5;
    while (points.length > 1 && same(points[points.length - 1], points[points.length - 2])) points = points.slice(0, -1);
    if (points.length < 2) {
      this.ed.setElements(this.ed.elements.filter((x) => x.id !== id));
      this.ed.setState({});
      return;
    }
    const next: LinearEl = { ...el, points, endBinding: el.type === 'arrow' && bind && !dropPreview ? { elementId: bind } : null };
    const stay = this.ed.state.toolLocked;
    this.ed.state = { ...this.ed.state, tool: stay ? this.ed.state.tool : 'selection', selectedIds: stay ? [] : [id] };
    this.replace(next, true);
  }

  // ---------- freehand ----------

  private freedrawDown(x: number, y: number) {
    const hit = pick(this.r, this.ed.elements, x, y, { shapesOnly: true });
    let o: Vector3, n: Vector3;
    if (hit && hit.normal) { o = hit.point; n = hit.normal.clone(); }
    else {
      const g = this.r.planePoint(x, y, ZERO, UP) ?? this.r.planePoint(x, y, this.r.cam.target, this.r.forward);
      if (!g) return;
      o = g;
      n = UP.clone();
    }
    const el = newFreedraw(this.ed.state.style, o);
    this.hover = null;
    this.ed.setElements([...this.ed.elements, el]);
    this.drag = { kind: 'freedraw', id: el.id, o: o.clone(), n, lx: x, ly: y };
  }

  private freedrawDrag(d: Extract<Drag, { kind: 'freedraw' }>, x: number, y: number) {
    if (Math.hypot(x - d.lx, y - d.ly) < 2.5) return;
    const el = this.ed.byId(d.id);
    if (!el || el.type !== 'freedraw') return;
    const hit = pick(this.r, this.ed.elements, x, y, { shapesOnly: true });
    let p: Vector3 | null;
    if (hit && hit.normal) {
      p = hit.point;
      d.o.copy(hit.point);
      d.n.copy(hit.normal);
    } else p = this.r.planePoint(x, y, d.o, d.n);
    if (!p) return;
    d.lx = x; d.ly = y;
    this.replace({ ...el, points: [...el.points, toLocal(el, p)] });
  }

  // ---------- eraser and laser ----------

  private eraseAt(x: number, y: number) {
    const d = this.drag;
    if (!d || d.kind !== 'erase') return;
    const hit = pick(this.r, this.ed.elements, x, y, { exclude: d.ids });
    if (!hit || hit.el.locked) return;
    d.ids.add(hit.el.id);
    this.ed.setState({ pendingEraseIds: [...d.ids] });
  }

  private addLaser(x: number, y: number) {
    this.laser.push({ x, y, t: performance.now() });
    if (!this.laserRaf) this.laserTick();
  }

  private laserTick = () => {
    const now = performance.now();
    while (this.laser.length && now - this.laser[0].t > 900) this.laser.shift();
    this.r.requestRender();
    this.laserRaf = this.laser.length ? requestAnimationFrame(this.laserTick) : 0;
  };

  // ---------- text ----------

  private textDown(x: number, y: number) {
    const hit = pick(this.r, this.ed.elements, x, y, { rawLabels: true, flatInterior: true });
    if (hit) {
      if (hit.el.type === 'text') { this.startTextEdit(hit.el.id, false); return; }
      if (isPortal(hit.el)) return;
      if (isShape(hit.el) || hit.el.type === 'arrow') { this.editLabel(hit.el); return; }
    }
    this.newTextAt(x, y);
  }

  private newTextAt(x: number, y: number) {
    const g = this.groundPoint(x, y);
    if (!g) return;
    const t = fitText(newText(this.ed.state.style));
    t.pos = toVec3(new Vector3(g.x, g.y + t.size[1] / 2 + 1, g.z));
    this.ed.setElements([...this.ed.elements, t]);
    this.startTextEdit(t.id, true);
  }

  private editLabel(container: El) {
    const existing = labelOf(container, this.ed.elements);
    if (existing) { this.startTextEdit(existing.id, false); return; }
    const style = this.ed.state.style;
    const label = fitText({
      ...newText(style),
      containerId: container.id,
      textAlign: 'center' as const,
      strokeColor: container.strokeColor === 'transparent' ? style.strokeColor : container.strokeColor,
    });
    this.ed.setElements([...this.ed.elements, label]);
    this.startTextEdit(label.id, true);
  }

  startTextEdit = (id: string, isNew: boolean) => {
    this.finishText();
    const el = this.ed.byId(id);
    if (!el || el.type !== 'text') return;
    const ta = document.createElement('textarea');
    ta.className = 'cd-text-editor';
    ta.value = el.text;
    ta.spellcheck = false;
    ta.wrap = 'off';
    ta.dir = 'auto';
    this.host.appendChild(ta);
    this.textarea = ta;
    this.textEdit = { id, isNew, bottom: el.containerId ? null : el.pos[1] - el.size[1] / 2 };
    this.ed.setState({ editingTextId: id, selectedIds: [] });
    for (const type of ['pointerdown', 'pointermove', 'pointerup', 'dblclick', 'wheel']) ta.addEventListener(type, (ev) => ev.stopPropagation());
    ta.addEventListener('input', () => {
      const cur = this.ed.byId(id);
      const te = this.textEdit;
      if (!cur || cur.type !== 'text' || !te) return;
      const next = fitText({ ...cur, text: ta.value });
      if (te.bottom !== null) next.pos = [cur.pos[0], Math.round((te.bottom + next.size[1] / 2) * 1000) / 1000, cur.pos[2]];
      this.replace(next);
      this.placeTextarea();
    });
    ta.addEventListener('keydown', (ev) => {
      ev.stopPropagation();
      if (ev.key === 'Escape' || (ev.key === 'Enter' && (ev.metaKey || ev.ctrlKey))) {
        ev.preventDefault();
        this.finishText();
      }
    });
    ta.addEventListener('blur', () => this.finishText());
    this.placeTextarea();
    requestAnimationFrame(() => {
      if (this.textarea !== ta) return;
      ta.focus();
      if (!isNew) ta.select();
    });
  };

  private finishText() {
    const te = this.textEdit, ta = this.textarea;
    if (!te || !ta) return;
    this.textEdit = null;
    this.textarea = null;
    ta.remove();
    const el = this.ed.byId(te.id) as TextEl | undefined;
    const empty = !el || !el.text.trim();
    const selectId = el && !empty ? el.containerId ?? el.id : null;
    const tool = this.ed.state.tool === 'text' && !this.ed.state.toolLocked ? 'selection' : this.ed.state.tool;
    this.ed.state = { ...this.ed.state, editingTextId: null, tool, selectedIds: selectId && tool === 'selection' ? [selectId] : [] };
    if (el && empty) this.ed.setElements(this.ed.elements.filter((x) => x.id !== el.id), !te.isNew);
    else this.ed.setElements(this.ed.elements, true);
    this.ed.setState({});
  }

  private placeTextarea = () => {
    const ta = this.textarea, te = this.textEdit;
    if (!ta || !te) return;
    const el = this.ed.byId(te.id);
    if (!el || el.type !== 'text') return;
    const pose = this.r.pose(el);
    const s = this.r.project(pose.pos);
    const ppu = this.r.pxPerUnit(pose.pos);
    const fs = Math.max(4, el.fontSize * ppu);
    const st = ta.style;
    st.display = s.visible ? 'block' : 'none';
    st.font = `${fs}px ${FONT_FAMILIES[el.fontFamily]}`;
    st.lineHeight = String(LINE_HEIGHT);
    st.color = themeColor(el.strokeColor, this.ed.state.theme);
    st.textAlign = el.textAlign;
    st.padding = `0 ${fs * 0.6}px`;
    st.width = `${el.size[0] * ppu + fs * 1.2 + 2}px`;
    st.height = `${Math.max(el.size[1] * ppu, fs * LINE_HEIGHT) + 2}px`;
    st.left = `${s.x}px`;
    st.top = `${s.y}px`;
  };

  private onDblClick = (e: MouseEvent) => {
    // the double-click that ends a line must not also start a label on it
    if (performance.now() < this.quietUntil) return;
    if (this.textarea || this.ed.state.tool !== 'selection') return;
    const { x, y } = this.pos(e);
    const hit = pick(this.r, this.ed.elements, x, y, { rawLabels: true, flatInterior: true });
    if (!hit) { this.newTextAt(x, y); return; }
    if (hit.el.type === 'text') this.startTextEdit(hit.el.id, false);
    else if (isPortal(hit.el)) this.ed.go(hit.el.sceneId);
    else if (isShape(hit.el) || hit.el.type === 'arrow') this.editLabel(hit.el);
  };

  // ---------- wheel, drop, clipboard ----------

  private onWheel = (e: WheelEvent) => {
    e.preventDefault();
    const { x, y } = this.pos(e);
    let dx = e.deltaX, dy = e.deltaY;
    if (e.deltaMode === 1) { dx *= 16; dy *= 16; }
    if (e.ctrlKey || e.metaKey) {
      this.r.setZoom(this.r.cam.zoom * Math.exp(-Math.max(-80, Math.min(80, dy)) * 0.012), x, y);
    } else if (e.altKey) this.r.orbit(-dx, -dy);
    else if (e.shiftKey && !dx) this.r.pan(-dy, 0);
    else this.r.pan(-dx, -dy);
    if (this.multi) this.linearUpdate(this.multi.id, x, y, e);
    else if (!this.drag) this.updateHover(x, y, e);
  };

  private onDrop = async (e: DragEvent) => {
    e.preventDefault();
    const files = [...(e.dataTransfer?.files ?? [])];
    const { x, y } = this.pos(e);
    const at = this.groundPoint(x, y) ?? undefined;
    for (const file of files) {
      if (file.type.startsWith('image/')) await this.ed.addImage(file, at);
      else if (/\.(cubidraw|json)$/i.test(file.name)) {
        try {
          const data = JSON.parse(await file.text());
          if (!Array.isArray(data?.elements)) throw new Error('bad file');
          this.ed.replaceScene({ ...data, elements: sanitizeElements(data.elements) });
          this.ed.toast(`Opened ${file.name}`);
        } catch {
          this.ed.toast('That file is not a Cubidraw drawing');
        }
      }
    }
  };

  private pointerGround(): Vector3 | undefined {
    if (!this.inside || this.px < 0) return undefined;
    return this.groundPoint(this.px, this.py) ?? undefined;
  }

  private onCopy = (e: ClipboardEvent) => {
    if (isTyping(document.activeElement)) return;
    const json = this.ed.copy();
    if (!json) return;
    e.clipboardData?.setData('text/plain', json);
    e.preventDefault();
  };

  private onCut = (e: ClipboardEvent) => {
    if (isTyping(document.activeElement)) return;
    const json = this.ed.copy();
    if (!json) return;
    e.clipboardData?.setData('text/plain', json);
    e.preventDefault();
    this.ed.deleteSelected();
  };

  private onPaste = (e: ClipboardEvent) => {
    if (isTyping(document.activeElement)) return;
    e.preventDefault();
    const file = [...(e.clipboardData?.files ?? [])].find((f) => f.type.startsWith('image/'));
    if (file) { void this.ed.addImage(file, this.pointerGround()); return; }
    this.ed.paste(e.clipboardData?.getData('text/plain') || null, this.pointerGround());
  };

  // ---------- keyboard ----------

  private onKeyUp = (e: KeyboardEvent) => {
    if (e.key === ' ') { this.spaceDown = false; this.setCursor(); }
  };

  private onKeyDown = (e: KeyboardEvent) => {
    const ed = this.ed;
    const mod = e.metaKey || e.ctrlKey;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    // lookup works from anywhere, even while a field has the focus
    if (mod && !e.shiftKey && !e.altKey && k === 'l') {
      e.preventDefault();
      if (!ed.confirmRequest) ed.runCommand('lookup');
      return;
    }
    if (isTyping(e.target)) return;
    if (ed.confirmRequest) {
      if (k === 'Escape') ed.closeConfirm(false);
      return;
    }
    if (ed.state.dialog) {
      if (k === 'Escape') ed.setState({ dialog: null });
      return;
    }
    if (k === ' ') { this.spaceDown = true; this.setCursor(); e.preventDefault(); return; }

    if (mod) {
      let handled = true;
      if (k === 'z') { if (e.shiftKey) ed.undoRedo('redo'); else ed.undoRedo('undo'); }
      else if (k === 'y') ed.undoRedo('redo');
      else if (k === 'a') ed.selectAll();
      else if (k === 'd') ed.duplicateSelected();
      else if (k === 'g') { if (e.shiftKey) ed.ungroupSelected(); else ed.groupSelected(); }
      else if (k === '=' || k === '+') this.r.setZoom(this.r.cam.zoom * 1.2);
      else if (k === '-') this.r.setZoom(this.r.cam.zoom / 1.2);
      else if (k === '0') this.r.setZoom(1);
      else if (k === "'") ed.setState({ gridOn: !ed.state.gridOn });
      else if (k === 's' && ed.fileKeys) ed.saveSceneFile();
      else if (k === 'o' && ed.fileKeys) ed.openScenePicker();
      else if (k === 'e' && e.shiftKey) ed.setState({ dialog: 'export' });
      else if (k === 'ArrowUp' && e.shiftKey) ed.goUp();
      else if (k === 'ArrowDown' && e.shiftKey) ed.goDown();
      else handled = false;
      if (handled) e.preventDefault();
      return;
    }

    if (k === 'Escape') {
      if (this.multi) this.finishLinear(this.multi.id, true);
      else if (ed.state.contextMenu || ed.state.menuOpen) ed.setState({ contextMenu: null, menuOpen: false });
      else if (ed.state.selectedIds.length) ed.setState({ selectedIds: [] });
      else if (ed.state.tool !== 'selection') ed.setTool('selection');
      return;
    }
    if (k === 'Enter') {
      if (this.multi) { this.finishLinear(this.multi.id, true); return; }
      const sel = ed.selected;
      if (sel.length === 1) {
        e.preventDefault();
        if (sel[0].type === 'text') this.startTextEdit(sel[0].id, false);
        else if (isPortal(sel[0])) ed.go(sel[0].sceneId);
        else if (isShape(sel[0]) || sel[0].type === 'arrow') this.editLabel(sel[0]);
      }
      return;
    }
    if (k === 'Delete' || k === 'Backspace') { e.preventDefault(); ed.deleteSelected(); return; }
    if (k.startsWith('Arrow') || k === 'PageUp' || k === 'PageDown') {
      if (!ed.state.selectedIds.length) return;
      e.preventDefault();
      const step = e.shiftKey ? 10 : 1;
      const m = this.r.camera.matrixWorld.elements;
      const right = Math.abs(m[0]) >= Math.abs(m[2]) ? new Vector3(Math.sign(m[0]) || 1, 0, 0) : new Vector3(0, 0, Math.sign(m[2]) || 1);
      const away = UP.clone().cross(right);
      const d = new Vector3();
      if (k === 'ArrowLeft') d.copy(right).multiplyScalar(-step);
      else if (k === 'ArrowRight') d.copy(right).multiplyScalar(step);
      else if (k === 'PageUp' || (k === 'ArrowUp' && e.altKey)) d.set(0, step, 0);
      else if (k === 'PageDown' || (k === 'ArrowDown' && e.altKey)) d.set(0, -step, 0);
      else if (k === 'ArrowUp') d.copy(away).multiplyScalar(step);
      else d.copy(away).multiplyScalar(-step);
      ed.nudge(d);
      return;
    }
    if (e.altKey && e.shiftKey && e.code === 'KeyD') { e.preventDefault(); ed.toggleTheme(); return; }
    if (e.altKey && e.code === 'KeyS') {
      e.preventDefault();
      ed.setState({ objectSnap: !ed.state.objectSnap });
      ed.toast(ed.state.objectSnap ? 'Snapping to objects is on' : 'Snapping to objects is off');
      return;
    }
    if (e.altKey) return;
    if (k === '?') { ed.setState({ dialog: 'help' }); return; }
    if (e.shiftKey && e.code === 'Digit1') { this.r.zoomToFit(); return; }
    if (e.shiftKey && e.code === 'Digit2') { const sel = ed.selected; if (sel.length) this.r.zoomToFit(sel); return; }
    if (e.shiftKey) return;
    if (k === 'q') { ed.setState({ toolLocked: !ed.state.toolLocked }); return; }
    if (k === 'f') { ed.setFlatMode(!ed.state.flatMode); return; }
    if (k === 'Home') { this.r.resetView(); return; }
    const tool = TOOL_KEYS[k];
    if (tool) { e.preventDefault(); ed.setTool(ed.shapeTool(tool)); }
  };

  // ---------- 2D overlay ----------

  private strokeBox(ctx: CanvasRenderingContext2D, f: Frame, pad = 0) {
    const ax = this.axes(f.q);
    const p = pad / this.r.pxPerUnit(f.c);
    const cs: Vector3[] = [];
    for (let i = 0; i < 8; i++) {
      cs.push(f.c.clone()
        .addScaledVector(ax[0], (i & 4 ? 1 : -1) * (f.h.x + p))
        .addScaledVector(ax[1], (i & 2 ? 1 : -1) * (f.h.y + p))
        .addScaledVector(ax[2], (i & 1 ? 1 : -1) * (f.h.z + p)));
    }
    ctx.beginPath();
    for (let i = 0; i < 8; i++) for (const bit of [1, 2, 4]) {
      const j = i | bit;
      if (j === i) continue;
      const s = this.r.projectSegment(cs[i], cs[j]);
      if (!s) continue;
      ctx.moveTo(s[0], s[1]);
      ctx.lineTo(s[2], s[3]);
    }
    ctx.stroke();
  }

  private paint = (ctx: CanvasRenderingContext2D) => {
    const st = this.ed.state;
    const dark = st.theme === 'dark';
    const accent = dark ? '#3bc9db' : ACCENT;
    const paper = dark ? '#1b1b1f' : '#ffffff';
    this.handles = [];
    this.frame = null;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // a small page at the top corner of every shape that has a note
    for (const el of this.ed.elements) {
      if (!el.note || !isShape(el)) continue;
      const p = this.r.project(new Vector3(el.size[0] / 2, el.size[1] / 2, -el.size[2] / 2).applyQuaternion(qt(el.rot)).add(new Vector3(el.pos[0], el.pos[1], el.pos[2])));
      if (!p.visible) continue;
      const x = Math.round(p.x) + 5.5, y = Math.round(p.y) - 17.5;
      ctx.beginPath();
      ctx.moveTo(x, y); ctx.lineTo(x + 7, y); ctx.lineTo(x + 11, y + 4); ctx.lineTo(x + 11, y + 14); ctx.lineTo(x, y + 14);
      ctx.closePath();
      ctx.fillStyle = paper;
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + 7, y); ctx.lineTo(x + 7, y + 4); ctx.lineTo(x + 11, y + 4);
      ctx.moveTo(x + 3, y + 7.5); ctx.lineTo(x + 8, y + 7.5);
      ctx.moveTo(x + 3, y + 10.5); ctx.lineTo(x + 8, y + 10.5);
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // how far along its tasks are, at the other top corner (a cube counts everything inside it)
    ctx.font = "700 11px Nunito, 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const el of this.ed.elements) {
      if (!isShape(el)) continue;
      const n = taskCount(this.ed.doc, el);
      if (!n.total) continue;
      const p = this.r.project(new Vector3(-el.size[0] / 2, el.size[1] / 2, -el.size[2] / 2).applyQuaternion(qt(el.rot)).add(new Vector3(el.pos[0], el.pos[1], el.pos[2])));
      if (!p.visible) continue;
      const text = `${n.done}/${n.total}`, all = n.done === n.total;
      const w = Math.ceil(ctx.measureText(text).width) + 12, h = 17;
      const x = Math.round(p.x) - w - 3, y = Math.round(p.y) - h - 3;
      ctx.beginPath();
      ctx.roundRect(x + 0.5, y + 0.5, w, h, 8.5);
      ctx.fillStyle = all ? '#2f9e44' : paper;
      ctx.fill();
      ctx.strokeStyle = all ? '#2f9e44' : accent;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = all ? '#ffffff' : accent;
      ctx.fillText(text, x + 0.5 + w / 2, y + 1 + h / 2);
    }
    ctx.textAlign = 'start';
    ctx.textBaseline = 'alphabetic';

    if (st.bindTargetId) {
      const el = this.ed.byId(st.bindTargetId);
      const f = el && this.frameOf([el]);
      if (f) {
        ctx.strokeStyle = accent;
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 3;
        this.strokeBox(ctx, f, 5);
        ctx.globalAlpha = 1;
      }
    }

    if (this.supportId && this.supportId !== st.bindTargetId) {
      // what the dragged selection is about to rest on
      const el = this.ed.byId(this.supportId);
      const f = el && this.frameOf([el]);
      if (f) {
        ctx.strokeStyle = accent;
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 3;
        this.strokeBox(ctx, f, 5);
        ctx.globalAlpha = 1;
      }
    }

    const sel = st.editingTextId || st.tool !== 'selection' ? [] : this.ed.selected;
    if (sel.length) {
      const single = sel.length === 1 ? sel[0] : null;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1;
      if (!single) {
        ctx.globalAlpha = 0.55;
        for (const el of sel) { const f = this.frameOf([el]); if (f) this.strokeBox(ctx, f); }
        ctx.globalAlpha = 1;
        ctx.setLineDash([5, 4]);
      }
      const f = this.frameOf(sel)!;
      this.frame = f;
      if (!(single && isLinear(single))) this.strokeBox(ctx, f, single ? 0 : 6);
      ctx.setLineDash([]);
      this.dropCue(ctx, f);
      if (single && single.type === 'arrow') {
        // show what a selected arrow is attached to
        ctx.save();
        ctx.globalAlpha = 0.5;
        ctx.lineWidth = 2;
        ctx.setLineDash([2, 5]);
        for (const b of [single.startBinding, single.endBinding]) {
          const target = b && this.ed.byId(b.elementId);
          const tf = target && this.frameOf([target]);
          if (tf) this.strokeBox(ctx, tf, 4);
        }
        ctx.restore();
      }
      const d = this.drag;
      if (!d || d.kind === 'handle') {
        const pad: Frame = single ? f : { c: f.c, q: f.q, h: f.h.clone().addScalar(6 / this.r.pxPerUnit(f.c)) };
        this.handles = this.buildHandles(sel, pad);
        if (!single) this.frame = pad;
        this.drawHandles(ctx, accent, paper);
      }
    }

    const d = this.drag;
    if (d?.kind === 'marquee') {
      const x = Math.min(d.x0, d.x1), y = Math.min(d.y0, d.y1), w = Math.abs(d.x1 - d.x0), h = Math.abs(d.y1 - d.y0);
      ctx.fillStyle = accent;
      ctx.globalAlpha = 0.08;
      ctx.fillRect(x, y, w, h);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, y + 0.5, w, h);
    }

    if (this.laser.length > 1) {
      const now = performance.now();
      for (let i = 1; i < this.laser.length; i++) {
        const a = this.laser[i - 1], b = this.laser[i];
        const life = 1 - (now - b.t) / 900;
        if (life <= 0) continue;
        ctx.strokeStyle = '#ff3b30';
        ctx.globalAlpha = life;
        ctx.lineWidth = 1.5 + 4.5 * life;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    this.paintGuides(ctx);
    this.paintHover(ctx, accent, paper);
  };

  /** A circle lying in the plane through `p` with normal `n`: reads as a mark on that surface. */
  private ring(ctx: CanvasRenderingContext2D, p: Vector3, n: Vector3, radiusPx: number) {
    const r = radiusPx / this.r.pxPerUnit(p);
    const nn = n.clone().normalize();
    const u = (Math.abs(nn.y) < 0.9 ? new Vector3(0, 1, 0) : new Vector3(1, 0, 0)).cross(nn).normalize();
    const v = nn.clone().cross(u);
    ctx.beginPath();
    let prev: Vector3 | null = null;
    for (let i = 0; i <= 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const q = p.clone().addScaledVector(u, Math.cos(a) * r).addScaledVector(v, Math.sin(a) * r);
      if (prev) {
        const s = this.r.projectSegment(prev, q);
        if (s) { ctx.moveTo(s[0], s[1]); ctx.lineTo(s[2], s[3]); }
      }
      prev = q;
    }
    ctx.stroke();
  }

  private pill(ctx: CanvasRenderingContext2D, x: number, y: number, text: string, accent: string, paper: string) {
    ctx.font = '700 11px Nunito, system-ui, sans-serif';
    const w = ctx.measureText(text).width + 14;
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.roundRect(x, y - 10, w, 20, 10);
    ctx.fill();
    ctx.fillStyle = paper;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillText(text, x + 7, y + 0.5);
  }

  /** The mark that shows what the pointer is touching: a face, a shape to attach to, a snap point, or the ground. */
  private paintHover(ctx: CanvasRenderingContext2D, accent: string, paper: string) {
    const h = this.hover;
    if (!h) return;
    const s = this.r.project(h.p);
    if (!s.visible) return;
    ctx.save();
    ctx.strokeStyle = accent;
    ctx.fillStyle = accent;
    ctx.setLineDash([]);
    if (h.kind === 'attach' && h.el && h.el.id !== this.ed.state.bindTargetId) {
      const f = this.frameOf([h.el]);
      if (f) {
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 3;
        this.strokeBox(ctx, f, 5);
        ctx.globalAlpha = 1;
      }
    }
    if (h.face && h.kind !== 'attach') {
      const pts = h.face.map((p) => this.r.project(p));
      if (pts.every((p) => p.visible)) {
        ctx.beginPath();
        pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
        ctx.closePath();
        ctx.globalAlpha = 0.12;
        ctx.fill();
        ctx.globalAlpha = 0.85;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
    if (h.kind === 'anchor') {
      ctx.beginPath();
      ctx.arc(s.x, s.y, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = paper;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.strokeStyle = accent;
    } else {
      ctx.lineWidth = 1.75;
      this.ring(ctx, h.p, h.n, 9);
      ctx.beginPath();
      ctx.arc(s.x, s.y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!h.el && Math.abs(h.p.y) > 1.5) {
      // a free point in mid-air: show how high above the grid it is
      const g = new Vector3(h.p.x, 0, h.p.z);
      const seg = this.r.projectSegment(h.p, g);
      if (seg) {
        ctx.globalAlpha = 0.7;
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.moveTo(seg[0], seg[1]);
        ctx.lineTo(seg[2], seg[3]);
        ctx.stroke();
        ctx.setLineDash([]);
        this.ring(ctx, g, UP, 5);
        ctx.globalAlpha = 1;
      }
    }
    if (h.label) this.pill(ctx, s.x + 14, s.y - 18, h.label, accent, paper);
    ctx.restore();
  }

  /** Lines showing what the thing being moved or drawn has lined up with. */
  private paintGuides(ctx: CanvasRenderingContext2D) {
    if (!this.guides.length) return;
    ctx.save();
    ctx.strokeStyle = '#e64980';
    ctx.lineWidth = 1.25;
    ctx.setLineDash([]);
    for (const g of this.guides) {
      const s = this.r.projectSegment(g.a, g.b);
      if (!s || Math.hypot(s[2] - s[0], s[3] - s[1]) < 4) continue;
      ctx.beginPath();
      ctx.moveTo(s[0], s[1]);
      ctx.lineTo(s[2], s[3]);
      for (const [px, py] of [[s[0], s[1]], [s[2], s[3]]]) {
        ctx.moveTo(px - 3, py - 3);
        ctx.lineTo(px + 3, py + 3);
        ctx.moveTo(px - 3, py + 3);
        ctx.lineTo(px + 3, py - 3);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  /** For things floating above (or sunk below) the ground: show where they sit over the grid. */
  private dropCue(ctx: CanvasRenderingContext2D, f: Frame) {
    const ax = this.axes(f.q);
    const pts: Vector3[] = [];
    let lowest = Infinity;
    for (let i = 0; i < 8; i++) {
      const c = f.c.clone()
        .addScaledVector(ax[0], (i & 4 ? 1 : -1) * f.h.x)
        .addScaledVector(ax[1], (i & 2 ? 1 : -1) * f.h.y)
        .addScaledVector(ax[2], (i & 1 ? 1 : -1) * f.h.z);
      if (c.y < lowest) lowest = c.y;
      pts.push(c);
    }
    if (Math.abs(lowest) < 1.5) return;
    // outline of the frame's footprint on the ground (convex hull in x/z)
    const p2 = pts.map((p) => [p.x, p.z] as [number, number]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const turn = (o: number[], a: number[], b: number[]) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const hull: [number, number][] = [];
    for (const p of p2) { while (hull.length >= 2 && turn(hull[hull.length - 2], hull[hull.length - 1], p) <= 0) hull.pop(); hull.push(p); }
    const lower = hull.length + 1;
    for (let i = p2.length - 2; i >= 0; i--) { const p = p2[i]; while (hull.length >= lower && turn(hull[hull.length - 2], hull[hull.length - 1], p) <= 0) hull.pop(); hull.push(p); }
    hull.pop();
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    const seg = (a: Vector3, b: Vector3) => {
      const s = this.r.projectSegment(a, b);
      if (!s) return;
      ctx.moveTo(s[0], s[1]);
      ctx.lineTo(s[2], s[3]);
    };
    for (let i = 0; i < hull.length; i++) {
      const a = hull[i], b = hull[(i + 1) % hull.length];
      seg(new Vector3(a[0], 0, a[1]), new Vector3(b[0], 0, b[1]));
    }
    seg(new Vector3(f.c.x, lowest, f.c.z), new Vector3(f.c.x, 0, f.c.z));
    ctx.stroke();
    ctx.restore();
  }

  private drawHandles(ctx: CanvasRenderingContext2D, accent: string, paper: string) {
    const only = this.ed.selected.length === 1 ? this.ed.selected[0] : null;
    const line = only && isLinear(only) ? only : null;
    for (const h of this.handles) {
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = accent;
      ctx.fillStyle = paper;
      ctx.globalAlpha = 1;
      ctx.beginPath();
      switch (h.kind) {
        case 'corner':
          ctx.roundRect(h.x - 4, h.y - 4, 8, 8, 2);
          ctx.fill();
          ctx.stroke();
          break;
        case 'face':
          ctx.arc(h.x, h.y, 4, 0, Math.PI * 2);
          ctx.fillStyle = accent;
          ctx.fill();
          ctx.strokeStyle = paper;
          ctx.stroke();
          break;
        case 'rot': {
          ctx.arc(h.x, h.y, 5.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = AXIS_COLORS[h.axis];
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(h.x, h.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = AXIS_COLORS[h.axis];
          ctx.fill();
          break;
        }
        case 'open': {
          ctx.font = '700 11px Nunito, system-ui, sans-serif';
          ctx.roundRect(h.x - 27, h.y - 11, 54, 22, 11);
          ctx.fillStyle = accent;
          ctx.fill();
          ctx.fillStyle = paper;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('Open ↵', h.x, h.y + 0.5);
          break;
        }
        case 'lift':
          ctx.moveTo(h.x, h.y - 9);
          ctx.lineTo(h.x + 6, h.y - 2);
          ctx.lineTo(h.x - 6, h.y - 2);
          ctx.closePath();
          ctx.moveTo(h.x, h.y + 9);
          ctx.lineTo(h.x + 6, h.y + 2);
          ctx.lineTo(h.x - 6, h.y + 2);
          ctx.closePath();
          ctx.fillStyle = accent;
          ctx.fill();
          ctx.strokeStyle = paper;
          ctx.lineWidth = 1;
          ctx.stroke();
          break;
        case 'point': {
          // an end that is attached to a shape is drawn solid
          const bound = !!line && ((h.index === 0 && !!line.startBinding) || (h.index === line.points.length - 1 && !!line.endBinding));
          ctx.arc(h.x, h.y, bound ? 5.5 : 5, 0, Math.PI * 2);
          if (bound) ctx.fillStyle = accent;
          ctx.fill();
          if (bound) ctx.strokeStyle = paper;
          ctx.stroke();
          break;
        }
        case 'mid':
          ctx.arc(h.x, h.y, 4, 0, Math.PI * 2);
          ctx.fillStyle = accent;
          ctx.globalAlpha = 0.4;
          ctx.fill();
          ctx.globalAlpha = 1;
          break;
      }
    }
  }
}

function isLinearTool(t: string) {
  return t === 'arrow' || t === 'line';
}

function isShapeTool(t: string) {
  return t === 'box' || t === 'diamond' || t === 'ellipsoid' || t === 'cylinder' || t === 'portal' || isFlatType(t);
}

export { hasPoints };
