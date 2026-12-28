export type Vec3 = [number, number, number];
export type Quat = [number, number, number, number]; // x, y, z, w

/** Flat shapes lie in their local x/z plane and have no height. */
export type FlatType = 'rectangle' | 'rhombus' | 'ellipse';
export type ShapeType = 'box' | 'diamond' | 'ellipsoid' | 'cylinder' | FlatType;
export type LinearType = 'arrow' | 'line';
export type ElType = ShapeType | LinearType | 'freedraw' | 'text' | 'image';
/** `portal` draws a cube that holds another drawing. */
export type ToolType = 'selection' | 'hand' | ElType | 'eraser' | 'laser' | 'portal';

export type FillStyle = 'hachure' | 'cross-hatch' | 'solid';
export type StrokeStyle = 'solid' | 'dashed' | 'dotted';
export type Arrowhead = 'arrow' | 'triangle' | 'bar' | 'dot' | null;
export type TextAlign = 'left' | 'center' | 'right';
export type FontFamily = 1 | 2 | 3; // hand-drawn, normal, code

export interface Binding {
  elementId: string;
}

export interface ElBase {
  id: string;
  type: ElType;
  /** Centre (shapes, text, image) or local origin (linear, freedraw), in world units. */
  pos: Vec3;
  rot: Quat;
  /** Full extents along the local axes: width (x), height (y), depth (z). */
  size: Vec3;
  strokeColor: string;
  backgroundColor: string;
  fillStyle: FillStyle;
  strokeWidth: number;
  strokeStyle: StrokeStyle;
  roughness: number;
  round: boolean;
  opacity: number;
  seed: number;
  groupIds: string[];
  locked: boolean;
  /** The note this element opens. Set the first time its note is opened, and kept when the element is renamed or moved. */
  note?: string;
  /** Things to do that belong to this element. */
  tasks?: Task[];
}

export interface Task {
  id: string;
  title: string;
  done: boolean;
}

/** What a task list outside the app (TickTick) held for a task the last time the two were compared. */
export interface TaskLink {
  /** The task's id over there. */
  id: string;
  title: string;
  done: boolean;
}

/** What ties the tasks of a file to a list outside the app: the list, and a link per task, by task id. */
export interface TaskSync {
  list?: string;
  links: Record<string, TaskLink>;
}

export interface ShapeEl extends ElBase {
  type: ShapeType;
  /** A box with this set is a doorway: it holds another drawing, shown inside in miniature, that can be entered. */
  sceneId?: string;
}

export interface LinearEl extends ElBase {
  type: LinearType;
  /** Points in the element's local frame. */
  points: Vec3[];
  startBinding: Binding | null;
  endBinding: Binding | null;
  startArrowhead: Arrowhead;
  endArrowhead: Arrowhead;
}

export interface FreedrawEl extends ElBase {
  type: 'freedraw';
  points: Vec3[];
}

export interface TextEl extends ElBase {
  type: 'text';
  text: string;
  fontSize: number;
  fontFamily: FontFamily;
  textAlign: TextAlign;
  /** When set, the text is the label of that element and follows it. */
  containerId: string | null;
  /** Always turn to face the camera. */
  billboard: boolean;
}

export interface ImageEl extends ElBase {
  type: 'image';
  fileId: string;
  billboard: boolean;
}

export type El = ShapeEl | LinearEl | FreedrawEl | TextEl | ImageEl;

export interface FileData {
  id: string;
  mimeType: string;
  dataURL: string;
}

export interface CameraState {
  target: Vec3;
  theta: number;
  phi: number;
  zoom: number;
}

export interface ItemStyle {
  strokeColor: string;
  backgroundColor: string;
  fillStyle: FillStyle;
  strokeWidth: number;
  strokeStyle: StrokeStyle;
  roughness: number;
  round: boolean;
  opacity: number;
  fontFamily: FontFamily;
  fontSize: number;
  textAlign: TextAlign;
  startArrowhead: Arrowhead;
  endArrowhead: Arrowhead;
}

export type DialogName = 'help' | 'export' | 'share' | 'lookup' | null;

export interface AppState {
  tool: ToolType;
  toolLocked: boolean;
  selectedIds: string[];
  editingTextId: string | null;
  theme: 'light' | 'dark';
  viewBackgroundColor: string;
  gridOn: boolean;
  snapOn: boolean;
  /** The shape tools draw flat 2D shapes instead of solids. */
  flatMode: boolean;
  /** Moving and drawing snap to other objects: beside them, on top of them, lined up with them. */
  objectSnap: boolean;
  zoom: number;
  style: ItemStyle;
  dialog: DialogName;
  menuOpen: boolean;
  libraryOpen: boolean;
  /** The panel listing every drawing in the file. */
  treeOpen: boolean;
  contextMenu: { x: number; y: number } | null;
  toast: string | null;
  /** Transient: elements the eraser is about to remove. */
  pendingEraseIds: string[];
  /** Transient: shape an arrow end would attach to. */
  bindTargetId: string | null;
  /** True while a multi-click line is being placed. */
  multiPoint: boolean;
}

/** One drawing. Drawings nest: a cube in one drawing can hold another. */
export interface SceneNode {
  id: string;
  name: string;
  elements: El[];
}

/** Everything in a file: all its drawings, and which one is the top. */
export interface Doc {
  rootId: string;
  scenes: Record<string, SceneNode>;
}

export interface SceneFile {
  type: 'cubidraw';
  version: 1 | 2;
  source: string;
  /** The top drawing. Version 1 files have only this. */
  elements: El[];
  appState: {
    viewBackgroundColor: string;
    gridOn: boolean;
    camera?: CameraState;
  };
  files: Record<string, FileData>;
  /** Name and id of the top drawing. */
  name?: string;
  rootId?: string;
  /** The drawing that was open when the file was saved. */
  currentId?: string;
  /** Every drawing below the top one. */
  scenes?: SceneNode[];
  /** Where the camera was left in each drawing. */
  cameras?: Record<string, CameraState>;
  /** Only written once tasks have been mirrored to a list outside the app. */
  taskSync?: TaskSync;
}

export interface LibraryItem {
  id: string;
  name: string;
  elements: El[];
  files: Record<string, FileData>;
  thumb: string;
  /** Drawings held by any cubes in the item. */
  scenes?: SceneNode[];
}

export const isFlatType = (t: string): t is FlatType => t === 'rectangle' || t === 'rhombus' || t === 'ellipse';
export const isShape = (el: El): el is ShapeEl =>
  el.type === 'box' || el.type === 'diamond' || el.type === 'ellipsoid' || el.type === 'cylinder' || isFlatType(el.type);
/** A cube that holds another drawing. */
export const isPortal = (el: El): el is ShapeEl & { sceneId: string } => el.type === 'box' && typeof (el as ShapeEl).sceneId === 'string' && !!(el as ShapeEl).sceneId;
export const isLinear = (el: El): el is LinearEl => el.type === 'arrow' || el.type === 'line';
export const isFreedraw = (el: El): el is FreedrawEl => el.type === 'freedraw';
export const isText = (el: El): el is TextEl => el.type === 'text';
export const isImage = (el: El): el is ImageEl => el.type === 'image';
export const hasPoints = (el: El): el is LinearEl | FreedrawEl => isLinear(el) || isFreedraw(el);
export const isBoundText = (el: El): boolean => el.type === 'text' && !!el.containerId;
