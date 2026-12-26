// Three.js scene: turns elements into sketchy 3D objects and owns the orbit camera.
import * as THREE from 'three';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import { themeColor } from './constants';
import { cornersOf, localBounds, pathMidpoint, pathOf, qt, v3, worldPoint } from './elements';
import { mulberry32 } from './random';
import {
  buildShapeGeo, cylinderSilhouette, ellipsoidSilhouette, silhouetteParams, silhouetteSegmentCount, supportShape,
} from './shapes';
import { type P3, type Stroke, catmullRom, sketchCurve, sketchLine } from './sketch';
import { rasterizeText } from './text';
import {
  type AppState, type Arrowhead, type CameraState, type Doc, type El, type FileData, type FreedrawEl, type ImageEl,
  type LinearEl, type ShapeEl, type TextEl, isBoundText, isFlatType, isLinear, isPortal, isShape,
} from './types';

// Fat lines get a small pull towards the camera so wobbly strokes are not swallowed by the faces they sit on.
const lineLib = (THREE.ShaderLib as unknown as Record<string, { uniforms: Record<string, { value: unknown }>; vertexShader: string }>).line;
// Strokes of flat 2D shapes instead take the exact depth of the shape's plane (plus a tiny layer step), so
// overlapping flat shapes stack cleanly at any viewing angle while the stroke keeps its width on screen.
if (lineLib && !lineLib.uniforms.depthBias) {
  lineLib.uniforms.depthBias = { value: 0 };
  lineLib.uniforms.planeOn = { value: 0 };
  lineLib.uniforms.planeN = { value: new THREE.Vector3(0, 0, 1) };
  lineLib.uniforms.planeD = { value: 0 };
  lineLib.uniforms.planeLift = { value: 0 };
  lineLib.vertexShader = lineLib.vertexShader
    .replace(
      '#include <logdepthbuf_vertex>',
      `if ( planeOn > 0.5 ) {
				vec2 pNdc = gl_Position.xy / gl_Position.w;
				vec3 pDir = vec3( pNdc.x / projectionMatrix[ 0 ][ 0 ], pNdc.y / projectionMatrix[ 1 ][ 1 ], - 1.0 );
				float pDen = dot( pDir, planeN );
				if ( abs( pDen ) > 1e-5 ) {
					float pT = planeD / pDen;
					if ( pT > 0.0 ) {
						float pNdcZ = ( - projectionMatrix[ 2 ][ 2 ] * pT + projectionMatrix[ 3 ][ 2 ] ) / pT;
						gl_Position.z = ( pNdcZ - planeLift ) * gl_Position.w;
					}
				}
			}
			#include <logdepthbuf_vertex>`,
    )
    .replace('uniform float linewidth;', 'uniform float linewidth;\nuniform float depthBias;\nuniform float planeOn;\nuniform vec3 planeN;\nuniform float planeD;\nuniform float planeLift;')
    .replace(
      'vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );',
      `vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );
			if ( start.z < - 1.0 ) start.xyz *= 1.0 - min( 0.5, depthBias / ( - start.z ) );
			if ( end.z < - 1.0 ) end.xyz *= 1.0 - min( 0.5, depthBias / ( - end.z ) );`,
    );
}

const FOV = 32;
const TAN = Math.tan((FOV * Math.PI) / 360);
const UP = new THREE.Vector3(0, 1, 0);
/** Depth step (in normalised device depth) between flat shapes stacked in the same plane. Far below anything visible. */
const LAYER = 4e-6;
const HOME_THETA = 0.32;
const HOME_PHI = 0.98;
export const MIN_ZOOM = 0.1;
export const MAX_ZOOM = 30;

const FILL_VERT = /* glsl */ `
uniform float uLift;
varying vec3 vWorldNormal;
void main() {
  vWorldNormal = normalize( mat3( modelMatrix ) * normal );
  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
  // a hair closer in depth only: decides which of several flat shapes in one plane is on top
  gl_Position.z -= uLift * gl_Position.w;
}`;
const FILL_FRAG = /* glsl */ `
uniform vec3 uColor;
uniform float uOpacity;
uniform float uShade;
varying vec3 vWorldNormal;
void main() {
  vec3 n = normalize( vWorldNormal );
  if ( ! gl_FrontFacing ) n = - n;
  float l = dot( n, normalize( vec3( 0.35, 1.0, 0.55 ) ) ) * 0.5 + 0.5;
  gl_FragColor = vec4( uColor * mix( 1.0 - uShade, 1.0, l ), uOpacity );
  #include <colorspace_fragment>
}`;

const GRID_VERT = /* glsl */ `
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4( position, 1.0 );
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;
const GRID_FRAG = /* glsl */ `
uniform vec3 uColor;
uniform vec3 uAxisX;
uniform vec3 uAxisZ;
uniform vec3 uCenter;
uniform float uFade;
uniform float uAlpha;
varying vec3 vWorld;
float gridLine( vec2 p, float size ) {
  vec2 c = p / size;
  vec2 g = abs( fract( c - 0.5 ) - 0.5 ) / fwidth( c );
  return 1.0 - min( min( g.x, g.y ), 1.0 );
}
void main() {
  vec2 p = vWorld.xz;
  float fade = 1.0 - smoothstep( uFade * 0.4, uFade, distance( vWorld, uCenter ) );
  float density = max( fwidth( p.x ), fwidth( p.y ) ) / 20.0;
  float minor = gridLine( p, 20.0 ) * ( 1.0 - smoothstep( 0.12, 0.45, density ) );
  float major = gridLine( p, 100.0 ) * ( 1.0 - smoothstep( 0.6, 2.2, density ) );
  float a = max( minor * 0.45, major ) * uAlpha;
  vec3 col = uColor;
  float ax = 1.0 - min( abs( p.y ) / fwidth( p.y ), 1.0 );
  float az = 1.0 - min( abs( p.x ) / fwidth( p.x ), 1.0 );
  col = mix( col, uAxisX, ax );
  col = mix( col, uAxisZ, az );
  a = max( a, max( ax, az ) * 0.5 ) * fade;
  if ( a < 0.004 ) discard;
  gl_FragColor = vec4( col, a );
  #include <colorspace_fragment>
}`;

class FatLines {
  readonly mesh: LineSegments2;
  /** How far the stroke is pulled towards the camera, in the units of the drawing it belongs to. */
  readonly bias: number;
  constructor(public mat: LineMaterial, public baseWidth: number) {
    this.bias = (mat.uniforms as unknown as Record<string, { value: number }>).depthBias.value;
    this.mesh = new LineSegments2(new LineSegmentsGeometry(), mat);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
  }

  set(segments: Float32Array, distances?: Float32Array) {
    if (!segments.length) { this.mesh.visible = false; return; }
    this.mesh.visible = true;
    const cur = this.mesh.geometry.getAttribute('instanceStart') as THREE.InterleavedBufferAttribute | undefined;
    if (cur && !distances && cur.data.array.length === segments.length) {
      (cur.data.array as Float32Array).set(segments);
      cur.data.needsUpdate = true;
      return;
    }
    this.mesh.geometry.dispose();
    const g = new LineSegmentsGeometry();
    g.setPositions(segments);
    if (distances) {
      const buf = new THREE.InstancedInterleavedBuffer(distances, 2, 1);
      g.setAttribute('instanceDistanceStart', new THREE.InterleavedBufferAttribute(buf, 1, 0));
      g.setAttribute('instanceDistanceEnd', new THREE.InterleavedBufferAttribute(buf, 1, 1));
    }
    this.mesh.geometry = g;
  }

  dispose() {
    this.mesh.geometry.dispose();
    this.mat.dispose();
  }
}

function strokesToBuffers(strokes: Stroke[], withDistances: boolean) {
  let n = 0;
  for (const s of strokes) n += Math.max(0, s.length / 3 - 1);
  const seg = new Float32Array(n * 6);
  const dist = withDistances ? new Float32Array(n * 2) : undefined;
  let o = 0, k = 0;
  for (const s of strokes) {
    let acc = 0;
    for (let i = 0; i + 5 < s.length; i += 3) {
      seg[o++] = s[i]; seg[o++] = s[i + 1]; seg[o++] = s[i + 2];
      seg[o++] = s[i + 3]; seg[o++] = s[i + 4]; seg[o++] = s[i + 5];
      if (dist) {
        const l = Math.hypot(s[i + 3] - s[i], s[i + 4] - s[i + 1], s[i + 5] - s[i + 2]);
        dist[k++] = acc;
        acc += l;
        dist[k++] = acc;
      }
    }
  }
  return { seg, dist };
}

interface ElObj {
  el: El;
  group: THREE.Group;
  lines: FatLines[];
  trash: { dispose(): void }[];
  /** Redraw the parts that depend on where the camera is (camera position in local space). */
  update?: (camLocal: THREE.Vector3) => void;
  /** Stroke materials of a flat shape, which need to know where its plane is on every frame. */
  planeMats?: LineMaterial[];
  /** Name plate of a cube that holds a drawing; turns to face the camera. */
  tag?: THREE.Mesh;
  /** The drawing inside such a cube, shown in miniature. */
  mini?: { group: THREE.Group; scale: number; byId: Map<string, El> };
  kids?: ElObj[];
  key: string;
  stale?: boolean;
}

/**
 * The coordinate system some objects live in: the drawing on screen, or a miniature inside a cube.
 * Everything that depends on the camera is worked out with the camera as seen from inside that space.
 */
interface Space {
  camPos: THREE.Vector3;
  camQuat: THREE.Quaternion;
  byId: Map<string, El>;
  /** Size of one unit of this space in world units. */
  scale: number;
  /** Space to world. Null for the drawing on screen, where they are the same. */
  matrix: THREE.Matrix4 | null;
  quat: THREE.Quaternion | null;
}

const uids = new WeakMap<object, number>();
let uidNext = 1;
/** A number that stays the same for as long as it is the same object. */
function uid(o: object | undefined): number {
  if (!o) return 0;
  let n = uids.get(o);
  if (!n) { n = uidNext++; uids.set(o, n); }
  return n;
}


export interface Pose {
  pos: THREE.Vector3;
  quat: THREE.Quaternion;
}

const SKIP_KEYS = new Set(['pos', 'rot', 'groupIds', 'locked', 'startBinding', 'endBinding']);
function sameLook(a: El, b: El) {
  const x = a as unknown as Record<string, unknown>, y = b as unknown as Record<string, unknown>;
  for (const k in x) {
    if (SKIP_KEYS.has(k) || x[k] === y[k]) continue;
    if (k === 'size') {
      const s = a.size, t = b.size;
      if (s[0] === t[0] && s[1] === t[1] && s[2] === t[2]) continue;
    }
    return false;
  }
  return true;
}

export class Renderer {
  readonly gl: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(FOV, 1, 1, 100000);
  readonly overlay: HTMLCanvasElement;
  readonly cam = { target: new THREE.Vector3(0, 0, 0), theta: HOME_THETA, phi: HOME_PHI, zoom: 1 };
  width = 1;
  height = 1;
  elements: El[] = [];

  /** Draws selection boxes, handles and other 2D helpers on top of the scene. */
  overlayPainter: ((ctx: CanvasRenderingContext2D) => void) | null = null;
  onZoom: ((zoom: number) => void) | null = null;
  onCameraChange: (() => void) | null = null;
  readonly frameCallbacks = new Set<() => void>();

  private root = new THREE.Group();
  private grid: THREE.Mesh;
  private gridMat: THREE.ShaderMaterial;
  private objs = new Map<string, ElObj>();
  private byId = new Map<string, El>();
  private files: Record<string, FileData> = {};
  private textures = new Map<string, { tex: THREE.Texture | null }>();
  private state: AppState | null = null;
  private layerOf = new Map<string, number>();
  private doc: Doc | null = null;
  /** What the builders below look things up in: the drawing on screen, or the one inside a cube. */
  private ctx: { byId: Map<string, El>; layerOf: Map<string, number>; mini: boolean } = { byId: this.byId, layerOf: this.layerOf, mini: false };
  private texEpoch = 0;
  private theme: 'light' | 'dark' = 'light';
  private paperHex = '#ffffff';
  private raf = 0;
  private dirty = true;
  private overlayDirty = false;
  private viewProj = new THREE.Matrix4();
  private forwardV = new THREE.Vector3(0, 0, -1);
  private raycaster = new THREE.Raycaster();
  private ro: ResizeObserver;
  private anim = 0;
  private disposed = false;

  constructor(private container: HTMLElement) {
    this.gl = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const style = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
    this.gl.domElement.style.cssText = style;
    this.overlay = document.createElement('canvas');
    this.overlay.style.cssText = style + 'pointer-events:none;';
    container.appendChild(this.gl.domElement);
    container.appendChild(this.overlay);

    this.gridMat = new THREE.ShaderMaterial({
      vertexShader: GRID_VERT,
      fragmentShader: GRID_FRAG,
      uniforms: {
        uColor: { value: new THREE.Color('#000000') },
        uAxisX: { value: new THREE.Color('#e03131') },
        uAxisZ: { value: new THREE.Color('#1971c2') },
        uCenter: { value: new THREE.Vector3() },
        uFade: { value: 3000 },
        uAlpha: { value: 0.14 },
      },
      // drawn first, as a backdrop: everything else simply paints over it, so the grid never shows through a filled shape lying on the ground
      transparent: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.SrcAlphaFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      blendSrcAlpha: THREE.OneFactor,
      blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
      depthWrite: false,
      depthTest: false,
      side: THREE.DoubleSide,
    });
    const plane = new THREE.PlaneGeometry(1, 1);
    plane.rotateX(-Math.PI / 2);
    this.grid = new THREE.Mesh(plane, this.gridMat);
    this.grid.frustumCulled = false;
    this.grid.renderOrder = -1000;
    this.scene.add(this.grid);
    this.scene.add(this.root);

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(container);
    this.resize();
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    cancelAnimationFrame(this.anim);
    this.ro.disconnect();
    for (const o of this.objs.values()) this.disposeObj(o);
    this.objs.clear();
    for (const t of this.textures.values()) t.tex?.dispose();
    this.gridMat.dispose();
    this.grid.geometry.dispose();
    this.gl.dispose();
    this.gl.domElement.remove();
    this.overlay.remove();
  }

  // ---------- camera ----------

  private resize() {
    const w = Math.max(1, this.container.clientWidth), h = Math.max(1, this.container.clientHeight);
    this.width = w;
    this.height = h;
    this.gl.setSize(w, h, false);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.overlay.width = Math.round(w * dpr);
    this.overlay.height = Math.round(h * dpr);
    this.applyCamera();
  }

  get distance() {
    return this.height / (2 * TAN) / this.cam.zoom;
  }

  applyCamera() {
    const c = this.cam, d = this.distance, sp = Math.sin(c.phi);
    this.camera.aspect = this.width / this.height;
    this.camera.position.set(c.target.x + d * sp * Math.sin(c.theta), c.target.y + d * Math.cos(c.phi), c.target.z + d * sp * Math.cos(c.theta));
    this.camera.near = Math.max(0.5, d * 0.02);
    this.camera.far = d * 60 + 8000;
    this.camera.up.copy(UP);
    this.camera.lookAt(c.target);
    this.camera.updateProjectionMatrix();
    this.camera.updateMatrixWorld(true);
    this.viewProj.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse);
    this.camera.getWorldDirection(this.forwardV);
    this.requestRender();
  }

  private cameraChanged() {
    this.applyCamera();
    this.onCameraChange?.();
  }

  get forward() { return this.forwardV; }

  getCamera(): CameraState {
    const t = this.cam.target;
    const r = (x: number) => Math.round(x * 1000) / 1000;
    return { target: [r(t.x), r(t.y), r(t.z)], theta: r(this.cam.theta), phi: r(this.cam.phi), zoom: r(this.cam.zoom) };
  }

  /** The view a new drawing starts with. */
  homeCamera() {
    this.setCamera({ target: [0, 0, 0], theta: HOME_THETA, phi: HOME_PHI, zoom: 1 });
  }

  /** Play the zoom that goes with entering a cube ('in'), leaving one ('out') or jumping elsewhere. */
  transition(kind: 'in' | 'out' | 'jump', origin: { x: number; y: number } | null) {
    const el = this.container;
    el.style.transformOrigin = origin ? `${origin.x}px ${origin.y}px` : '50% 50%';
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = `cd-zoom-${kind} 380ms cubic-bezier(.2, .8, .2, 1)`;
  }

  setCamera(s: CameraState) {
    if (!s || !Array.isArray(s.target)) return;
    this.cam.target.set(s.target[0] || 0, s.target[1] || 0, s.target[2] || 0);
    if (Number.isFinite(s.theta)) this.cam.theta = s.theta;
    if (Number.isFinite(s.phi)) this.cam.phi = Math.min(Math.PI - 0.02, Math.max(0.02, s.phi));
    if (Number.isFinite(s.zoom)) this.cam.zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, s.zoom));
    this.applyCamera();
    this.onZoom?.(this.cam.zoom);
  }

  pan(dxPx: number, dyPx: number) {
    const k = 1 / this.cam.zoom;
    const e = this.camera.matrixWorld.elements;
    this.cam.target.x += (-dxPx * e[0] + dyPx * e[4]) * k;
    this.cam.target.y += (-dxPx * e[1] + dyPx * e[5]) * k;
    this.cam.target.z += (-dxPx * e[2] + dyPx * e[6]) * k;
    this.cameraChanged();
  }

  orbit(dxPx: number, dyPx: number) {
    this.cam.theta -= dxPx * 0.006;
    this.cam.phi = Math.min(Math.PI - 0.02, Math.max(0.02, this.cam.phi - dyPx * 0.006));
    this.cameraChanged();
  }

  /** Zoom, keeping the point under (x, y) still. */
  setZoom(zoom: number, x = this.width / 2, y = this.height / 2) {
    const z = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom));
    const k = z / this.cam.zoom;
    if (k === 1) return;
    const p = this.planePoint(x, y, this.cam.target, this.forwardV);
    if (p) this.cam.target.sub(p).divideScalar(k).add(p);
    this.cam.zoom = z;
    this.cameraChanged();
    this.onZoom?.(z);
  }

  /** Glide to a viewing direction. */
  setView(theta: number, phi: number) {
    cancelAnimationFrame(this.anim);
    const t0 = this.cam.theta, p0 = this.cam.phi;
    let dt = (theta - t0) % (Math.PI * 2);
    if (dt > Math.PI) dt -= Math.PI * 2;
    if (dt < -Math.PI) dt += Math.PI * 2;
    const p1 = Math.min(Math.PI - 0.02, Math.max(0.02, phi));
    const start = performance.now();
    const step = () => {
      const k = Math.min(1, (performance.now() - start) / 260);
      const e = 1 - Math.pow(1 - k, 3);
      this.cam.theta = t0 + dt * e;
      this.cam.phi = p0 + (p1 - p0) * e;
      this.cameraChanged();
      if (k < 1 && !this.disposed) this.anim = requestAnimationFrame(step);
    };
    step();
  }

  resetView() {
    this.cam.target.set(0, 0, 0);
    this.cam.zoom = 1;
    this.onZoom?.(1);
    this.setView(HOME_THETA, HOME_PHI);
  }

  /** Frame the given elements (or everything). */
  zoomToFit(els: El[] = this.elements) {
    const box = new THREE.Box3();
    for (const el of els) {
      const pose = this.pose(el);
      const b = localBounds(el);
      for (const x of [b.min[0], b.max[0]]) for (const y of [b.min[1], b.max[1]]) for (const z of [b.min[2], b.max[2]]) {
        box.expandByPoint(new THREE.Vector3(x, y, z).applyQuaternion(pose.quat).add(pose.pos));
      }
    }
    if (box.isEmpty()) { this.resetView(); return; }
    const sphere = box.getBoundingSphere(new THREE.Sphere());
    this.cam.target.copy(sphere.center);
    const r = Math.max(20, sphere.radius);
    this.cam.zoom = Math.min(2, Math.max(MIN_ZOOM, (Math.min(this.width, this.height) * 0.42) / r));
    this.cameraChanged();
    this.onZoom?.(this.cam.zoom);
  }

  // ---------- projection helpers ----------

  ray(x: number, y: number): THREE.Ray {
    this.raycaster.setFromCamera(new THREE.Vector2((x / this.width) * 2 - 1, -(y / this.height) * 2 + 1), this.camera);
    return this.raycaster.ray.clone();
  }

  project(v: THREE.Vector3): { x: number; y: number; visible: boolean } {
    const p = new THREE.Vector4(v.x, v.y, v.z, 1).applyMatrix4(this.viewProj);
    if (p.w <= 1e-4) return { x: 0, y: 0, visible: false };
    return { x: (p.x / p.w * 0.5 + 0.5) * this.width, y: (-p.y / p.w * 0.5 + 0.5) * this.height, visible: true };
  }

  /** A world-space segment in screen pixels, clipped against the camera plane. */
  projectSegment(a: THREE.Vector3, b: THREE.Vector3): [number, number, number, number] | null {
    const A = new THREE.Vector4(a.x, a.y, a.z, 1).applyMatrix4(this.viewProj);
    const B = new THREE.Vector4(b.x, b.y, b.z, 1).applyMatrix4(this.viewProj);
    const eps = this.camera.near;
    if (A.w < eps && B.w < eps) return null;
    if (A.w < eps) A.lerp(B, (eps - A.w) / (B.w - A.w));
    else if (B.w < eps) B.lerp(A, (eps - B.w) / (A.w - B.w));
    return [
      (A.x / A.w * 0.5 + 0.5) * this.width, (-A.y / A.w * 0.5 + 0.5) * this.height,
      (B.x / B.w * 0.5 + 0.5) * this.width, (-B.y / B.w * 0.5 + 0.5) * this.height,
    ];
  }

  /** Screen pixels covered by one world unit at that point. */
  pxPerUnit(p: THREE.Vector3): number {
    const depth = Math.max(this.camera.near, (p.x - this.camera.position.x) * this.forwardV.x + (p.y - this.camera.position.y) * this.forwardV.y + (p.z - this.camera.position.z) * this.forwardV.z);
    return this.height / 2 / (TAN * depth);
  }

  /** Where the pointer ray meets a plane, if it does so in front of the camera and not absurdly far away. */
  planePoint(x: number, y: number, origin: THREE.Vector3, normal: THREE.Vector3, ray = this.ray(x, y)): THREE.Vector3 | null {
    const denom = ray.direction.dot(normal);
    if (Math.abs(denom) < 1e-5) return null;
    const t = origin.clone().sub(ray.origin).dot(normal) / denom;
    if (t <= 0 || t > this.distance * 40 + 20000) return null;
    return ray.origin.clone().addScaledVector(ray.direction, t);
  }

  /** The ground point in the middle of the view. */
  viewCenterOnGround(): THREE.Vector3 {
    const p = this.planePoint(this.width / 2, this.height / 2, new THREE.Vector3(), UP);
    if (p && p.distanceTo(this.cam.target) < this.distance * 4) return p;
    return new THREE.Vector3(this.cam.target.x, 0, this.cam.target.z);
  }

  /** Where an element is drawn. Labels and camera-facing elements differ from their stored pose. */
  pose(el: El): Pose {
    return this.poseIn(el, this.mainSpace());
  }

  private mainSpace(): Space {
    return { camPos: this.camera.position, camQuat: this.camera.quaternion, byId: this.byId, scale: 1, matrix: null, quat: null };
  }

  private poseIn(el: El, sp: Space): Pose {
    if (el.type === 'text' && el.containerId) {
      const c = sp.byId.get(el.containerId);
      if (c) return { pos: this.labelPos(c, sp.camPos), quat: sp.camQuat.clone() };
    }
    if ((el.type === 'text' || el.type === 'image') && el.billboard) return { pos: v3(el.pos), quat: sp.camQuat.clone() };
    return { pos: v3(el.pos), quat: qt(el.rot) };
  }

  private labelPos(c: El, camPos: THREE.Vector3): THREE.Vector3 {
    if (isShape(c)) {
      const center = v3(c.pos);
      const dir = camPos.clone().sub(center).normalize();
      const local = dir.clone().applyQuaternion(qt(c.rot).invert());
      const s = supportShape(c.type, [c.size[0] / 2, c.size[1] / 2, c.size[2] / 2], [local.x, local.y, local.z]);
      // far enough out that the shape's own (camera-biased) outline never cuts through the text
      return center.addScaledVector(dir, s + 9);
    }
    if (isLinear(c)) {
      const mid = worldPoint(c, pathMidpoint(c));
      return mid.addScaledVector(camPos.clone().sub(mid).normalize(), 9);
    }
    return v3(c.pos);
  }

  // ---------- scene sync ----------

  sync(elements: El[], state: AppState, files: Record<string, FileData>, doc: Doc | null = this.doc) {
    this.doc = doc;
    const paper = themeColor(state.viewBackgroundColor, state.theme);
    if (paper !== this.paperHex || state.theme !== this.theme) {
      this.paperHex = paper;
      this.theme = state.theme;
      for (const o of this.objs.values()) o.stale = true;
      const dark = state.theme === 'dark';
      (this.gridMat.uniforms.uColor.value as THREE.Color).set(dark ? '#ffffff' : '#000000');
      this.gridMat.uniforms.uAlpha.value = dark ? 0.16 : 0.13;
    }
    this.gl.setClearColor(new THREE.Color(paper), 1);
    this.grid.visible = state.gridOn;
    this.elements = elements;
    this.files = files;
    this.state = state;
    this.byId = new Map(elements.map((e) => [e.id, e]));
    this.layerOf = this.layers(elements);
    this.ctx = { byId: this.byId, layerOf: this.layerOf, mini: false };

    const erase = state.pendingEraseIds.length ? new Set(state.pendingEraseIds) : null;
    const seen = new Set<string>();
    for (const el of elements) {
      seen.add(el.id);
      const erasing = !!erase && (erase.has(el.id) || (el.type === 'text' && !!el.containerId && erase.has(el.containerId)));
      const key = `${erasing ? 1 : 0}|${this.contextKey(el)}`;
      let obj = this.objs.get(el.id);
      if (obj && (obj.stale || obj.key !== key || (obj.el !== el && !sameLook(obj.el, el)))) {
        this.disposeObj(obj);
        obj = undefined;
      }
      if (!obj) {
        obj = this.build(el, (el.opacity / 100) * (erasing ? 0.25 : 1));
        obj.key = key;
        this.objs.set(el.id, obj);
        this.root.add(obj.group);
      }
      obj.el = el;
      obj.group.visible = el.id !== state.editingTextId;
    }
    for (const [id, obj] of this.objs) {
      if (!seen.has(id)) {
        this.disposeObj(obj);
        this.objs.delete(id);
      }
    }
    this.requestRender();
  }

  /**
   * Flat shapes that overlap in the same plane would fight for the same depth. Each gets a layer number
   * by drawing order: later is on top.
   */
  private layers(elements: El[]): Map<string, number> {
    const out = new Map<string, number>();
    const flats: { c: THREE.Vector3; n: THREE.Vector3; r: number; rank: number }[] = [];
    for (const el of elements) {
      if (!isShape(el) || !isFlatType(el.type)) continue;
      const n = new THREE.Vector3(0, 1, 0).applyQuaternion(qt(el.rot));
      const c = v3(el.pos);
      const r = Math.hypot(el.size[0], el.size[2]) / 2;
      let rank = 0;
      for (const f of flats) {
        if (f.rank < rank || Math.abs(f.n.dot(n)) < 0.996) continue;
        if (Math.abs(c.clone().sub(f.c).dot(f.n)) < 1.5 && c.distanceTo(f.c) < r + f.r) rank = f.rank + 1;
      }
      rank = Math.min(rank, 40);
      flats.push({ c, n, r, rank });
      if (rank) out.set(el.id, rank);
    }
    return out;
  }

  /** Things outside the element that change how it is drawn. */
  private contextKey(el: El): string {
    if (isPortal(el)) {
      // redraw the cube when the drawing inside it, or its name, changes
      const node = this.doc?.scenes[el.sceneId];
      return `P${uid(node?.elements)}|${node?.name ?? ''}|${this.texEpoch}`;
    }
    const layer = this.layerOf.get(el.id);
    if (layer) return `L${layer}`;
    if (el.type === 'text' && el.containerId) {
      const c = this.byId.get(el.containerId);
      return c && isLinear(c) ? 'plate' : '';
    }
    if (el.type === 'image') return this.textures.get(el.fileId)?.tex ? 'ready' : 'wait';
    return '';
  }

  private disposeObj(o: ElObj) {
    this.root.remove(o.group);
    for (const k of o.kids ?? []) this.disposeObj(k);
    for (const l of o.lines) l.dispose();
    for (const t of o.trash) t.dispose();
  }

  /** Redraw all text, for example once the fonts have arrived. */
  refreshText() {
    for (const o of this.objs.values()) if (o.el.type === 'text') o.stale = true;
    if (this.state) this.sync(this.elements, this.state, this.files);
  }

  requestRender() {
    this.dirty = true;
    if (!this.raf && !this.disposed) this.raf = requestAnimationFrame(this.frame);
  }

  /** Repaint just the 2D helpers on top (hover marks, guides), without redrawing the scene. */
  requestOverlay() {
    this.overlayDirty = true;
    if (!this.raf && !this.disposed) this.raf = requestAnimationFrame(this.frame);
  }

  private frame = () => {
    this.raf = 0;
    if (this.disposed) return;
    if (this.dirty) {
      this.dirty = false;
      this.overlayDirty = false;
      this.draw();
      this.drawOverlay();
      for (const cb of this.frameCallbacks) cb();
    } else if (this.overlayDirty) {
      this.overlayDirty = false;
      this.drawOverlay();
    }
  };

  /** Place one object for this frame and refresh the parts of it that depend on the camera. */
  private tick(obj: ElObj, sp: Space) {
    const pose = this.poseIn(obj.el, sp);
    obj.group.position.copy(pose.pos);
    obj.group.quaternion.copy(pose.quat);
    // the same pose in world terms (different only inside a miniature)
    const wp = sp.matrix ? pose.pos.clone().applyMatrix4(sp.matrix) : pose.pos;
    const wq = sp.quat ? sp.quat.clone().multiply(pose.quat) : pose.quat;
    const ppu = this.pxPerUnit(wp) * sp.scale;
    for (const l of obj.lines) {
      l.mat.linewidth = Math.min(64, Math.max(sp.matrix ? 0.6 : 0.8, l.baseWidth * ppu));
      if (sp.matrix) (l.mat.uniforms as unknown as Record<string, { value: number }>).depthBias.value = l.bias * sp.scale;
    }
    if (obj.update) obj.update(sp.camPos.clone().sub(pose.pos).applyQuaternion(pose.quat.clone().invert()));
    if (obj.planeMats) {
      // the shape's plane in camera space
      const n = new THREE.Vector3(0, 1, 0).applyQuaternion(wq).transformDirection(this.camera.matrixWorldInverse);
      const d = wp.clone().applyMatrix4(this.camera.matrixWorldInverse).dot(n);
      for (const m of obj.planeMats) {
        const u = m.uniforms as unknown as Record<string, { value: unknown }>;
        (u.planeN.value as THREE.Vector3).copy(n);
        u.planeD.value = d;
      }
    }
    if (obj.tag) obj.tag.quaternion.copy(pose.quat).invert().multiply(sp.camQuat);
    if (obj.kids && obj.mini) {
      const s = obj.mini.scale;
      const matrix = new THREE.Matrix4().compose(wp, wq, new THREE.Vector3(1, 1, 1))
        .multiply(new THREE.Matrix4().compose(obj.mini.group.position, new THREE.Quaternion(), new THREE.Vector3(s, s, s)));
      const inner: Space = {
        camPos: this.camera.position.clone().applyMatrix4(matrix.clone().invert()),
        camQuat: wq.clone().invert().multiply(this.camera.quaternion),
        byId: obj.mini.byId,
        scale: sp.scale * s,
        matrix,
        quat: wq,
      };
      for (const k of obj.kids) this.tick(k, inner);
    }
  }

  private draw() {
    const main = this.mainSpace();
    for (const obj of this.objs.values()) if (obj.group.visible) this.tick(obj, main);
    const fade = this.distance * 2.4 + 700;
    this.grid.position.set(this.cam.target.x, 0, this.cam.target.z);
    this.grid.scale.set(fade * 2.2, 1, fade * 2.2);
    (this.gridMat.uniforms.uCenter.value as THREE.Vector3).set(this.cam.target.x, 0, this.cam.target.z);
    this.gridMat.uniforms.uFade.value = fade;
    this.gl.render(this.scene, this.camera);
  }

  private drawOverlay() {
    const ctx = this.overlay.getContext('2d');
    if (!ctx) return;
    const dpr = this.overlay.width / this.width;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, this.width, this.height);
    this.overlayPainter?.(ctx);
  }

  // ---------- building objects ----------

  private color(hex: string): THREE.Color {
    return new THREE.Color(themeColor(hex, this.theme));
  }

  private lineMat(color: THREE.Color, opacity: number, dash: [number, number] | null, bias: number): LineMaterial {
    const m = new LineMaterial({
      color: color.getHex(),
      linewidth: 1,
      worldUnits: false,
      transparent: opacity < 1,
      opacity,
      depthWrite: opacity >= 1,
    });
    if (dash) {
      m.dashed = true;
      m.dashSize = dash[0];
      m.gapSize = dash[1];
    }
    (m.uniforms as unknown as Record<string, { value: number }>).depthBias.value = bias;
    return m;
  }

  private fillMat(color: THREE.Color, opacity: number, shade: number, lift = -1): THREE.ShaderMaterial {
    const flat = lift >= 0;
    return new THREE.ShaderMaterial({
      vertexShader: FILL_VERT,
      fragmentShader: FILL_FRAG,
      uniforms: { uColor: { value: color }, uOpacity: { value: opacity }, uShade: { value: shade }, uLift: { value: flat ? lift : 0 } },
      side: THREE.DoubleSide,
      transparent: opacity < 1,
      depthWrite: opacity >= 1,
      // faces of solids sit a touch behind their outlines; flat shapes are ordered by their lift instead
      polygonOffset: !flat,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 2,
    });
  }

  /** Stroke material for a flat shape: drawn at the depth of the shape's plane, `step` layers up. */
  private planeLineMat(obj: ElObj, color: THREE.Color, opacity: number, dash: [number, number] | null, lift: number): LineMaterial {
    const m = this.lineMat(color, opacity, dash, 0);
    const u = m.uniforms as unknown as Record<string, { value: number }>;
    u.planeOn.value = 1;
    u.planeLift.value = lift;
    (obj.planeMats ??= []).push(m);
    return m;
  }

  private build(el: El, opacity: number): ElObj {
    const obj: ElObj = { el, group: new THREE.Group(), lines: [], trash: [], key: '' };
    if (isShape(el)) {
      this.buildShape(obj, el, opacity);
      if (isPortal(el)) this.buildPortal(obj, el, opacity);
    }
    else if (isLinear(el)) this.buildLinear(obj, el, opacity);
    else if (el.type === 'freedraw') this.buildFreedraw(obj, el, opacity);
    else if (el.type === 'text') this.buildText(obj, el, opacity);
    else this.buildImage(obj, el, opacity);
    return obj;
  }

  private addLines(obj: ElObj, mat: LineMaterial, width: number, seg: Float32Array, dist?: Float32Array): FatLines {
    const fl = new FatLines(mat, width);
    fl.set(seg, dist);
    obj.group.add(fl.mesh);
    obj.lines.push(fl);
    return fl;
  }

  private dashOf(el: El): [number, number] | null {
    if (el.strokeStyle === 'dashed') return [8, 8 + el.strokeWidth];
    if (el.strokeStyle === 'dotted') return [1.5, 6 + el.strokeWidth];
    return null;
  }

  private buildShape(obj: ElObj, src: ShapeEl, opacity: number) {
    const flat = isFlatType(src.type);
    const el: ShapeEl = { ...src, size: [Math.max(0.02, src.size[0]), flat ? 0 : Math.max(0.02, src.size[1]), Math.max(0.02, src.size[2])] };
    const rng = mulberry32(el.seed);
    const geo = buildShapeGeo(el, rng);
    const h: P3 = [el.size[0] / 2, el.size[1] / 2, el.size[2] / 2];
    // flat shapes: fill, hatching and outline each get their own hair-thin depth layer
    const base = flat ? (2 * (this.ctx.layerOf.get(el.id) ?? 0) + 1) * LAYER : -1;
    const bias = 1.4 + el.roughness * 1.3 + el.strokeWidth * 0.4;

    if (el.backgroundColor !== 'transparent') {
      const solid = el.fillStyle === 'solid';
      let g: THREE.BufferGeometry;
      if (geo.fill) {
        g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(geo.fill.positions, 3));
        g.setAttribute('normal', new THREE.Float32BufferAttribute(geo.fill.normals, 3));
      } else if (el.type === 'ellipsoid') {
        g = new THREE.SphereGeometry(1, 44, 28);
        g.scale(h[0], h[1], h[2]);
      } else {
        g = new THREE.CylinderGeometry(1, 1, 2, 56, 1);
        g.scale(h[0], h[1], h[2]);
      }
      const mat = this.fillMat(solid ? this.color(el.backgroundColor) : new THREE.Color(this.paperHex), opacity, solid ? 0.2 : 0, base);
      const mesh = new THREE.Mesh(g, mat);
      mesh.frustumCulled = false;
      obj.group.add(mesh);
      obj.trash.push(g, mat);
      if (geo.hachure.length) {
        const hatch = flat ? this.planeLineMat(obj, this.color(el.backgroundColor), opacity, null, base + 0.6 * LAYER) : this.lineMat(this.color(el.backgroundColor), opacity, null, 0.7);
        this.addLines(obj, hatch, Math.max(0.6, el.strokeWidth / 2), new Float32Array(geo.hachure));
      }
    }

    if (el.strokeColor === 'transparent') return;
    const dash = this.dashOf(el);
    const width = el.strokeWidth + (dash ? 0.5 : 0);
    const stroke = this.color(el.strokeColor);
    if (geo.strokes.length) {
      const { seg, dist } = strokesToBuffers(geo.strokes, !!dash);
      this.addLines(obj, flat ? this.planeLineMat(obj, stroke, opacity, dash, base + LAYER) : this.lineMat(stroke, opacity, dash, bias), width, seg, dist);
    }
    if (el.type === 'ellipsoid' || el.type === 'cylinder') {
      const sp = silhouetteParams(el, rng);
      const buf = new Float32Array(silhouetteSegmentCount(el.type, sp) * 6);
      const fl = this.addLines(obj, this.lineMat(stroke, opacity, null, bias), width, buf);
      const fn = el.type === 'ellipsoid' ? ellipsoidSilhouette : cylinderSilhouette;
      obj.update = (cam) => {
        fn(h, [cam.x, cam.y, cam.z], sp, buf);
        fl.set(buf);
      };
    }
  }

  private buildLinear(obj: ElObj, el: LinearEl, opacity: number) {
    if (el.points.length < 2 || el.strokeColor === 'transparent') return;
    const rng = mulberry32(el.seed);
    const dash = this.dashOf(el);
    const double = !dash;
    const stroke = this.color(el.strokeColor);
    const width = el.strokeWidth + (dash ? 0.5 : 0);
    const bias = 1.4 + el.roughness * 1.3 + el.strokeWidth * 0.4;
    let strokes: Stroke[] = [];
    if (el.round && el.points.length > 2) strokes = sketchCurve(el.points, rng, el.roughness, double);
    else for (let i = 0; i + 1 < el.points.length; i++) strokes.push(...sketchLine(el.points[i], el.points[i + 1], rng, el.roughness, double));
    const { seg, dist } = strokesToBuffers(strokes, !!dash);
    this.addLines(obj, this.lineMat(stroke, opacity, dash, bias), width, seg, dist);

    // arrowheads face the camera, so they are redrawn as the view changes
    const path = pathOf(el);
    const n = path.length / 3;
    let total = 0;
    for (let i = 3; i < path.length; i += 3) total += Math.hypot(path[i] - path[i - 3], path[i + 1] - path[i - 2], path[i + 2] - path[i - 1]);
    const heads: { tip: THREE.Vector3; dir: THREE.Vector3; type: Exclude<Arrowhead, null>; size: number; jit: number[]; tri?: THREE.BufferAttribute }[] = [];
    const addHead = (type: Arrowhead, atEnd: boolean) => {
      if (!type || n < 2) return;
      const i = atEnd ? n - 1 : 0;
      const tip = new THREE.Vector3(path[i * 3], path[i * 3 + 1], path[i * 3 + 2]);
      const dir = new THREE.Vector3();
      for (let s = 1; s < n; s++) {
        const j = atEnd ? n - 1 - s : s;
        dir.set(tip.x - path[j * 3], tip.y - path[j * 3 + 1], tip.z - path[j * 3 + 2]);
        if (dir.lengthSq() > 1e-6) break;
      }
      if (dir.lengthSq() < 1e-8) return;
      dir.normalize();
      const size = Math.min((type === 'arrow' ? 25 : 15) * (0.7 + 0.3 * el.strokeWidth), total * 0.5);
      const jit: number[] = [];
      for (let k = 0; k < 12; k++) jit.push((rng() * 2 - 1) * el.roughness * 1.2);
      if (type === 'dot') {
        const r = size * 0.32;
        const g = new THREE.SphereGeometry(r, 18, 12);
        const m = new THREE.MeshBasicMaterial({ color: stroke, transparent: opacity < 1, opacity });
        const mesh = new THREE.Mesh(g, m);
        mesh.position.copy(tip).addScaledVector(dir, -r);
        obj.group.add(mesh);
        obj.trash.push(g, m);
        return;
      }
      const head: (typeof heads)[number] = { tip, dir, type, size, jit };
      if (type === 'triangle') {
        const g = new THREE.BufferGeometry();
        head.tri = new THREE.BufferAttribute(new Float32Array(9), 3);
        g.setAttribute('position', head.tri);
        const m = new THREE.MeshBasicMaterial({ color: stroke, side: THREE.DoubleSide, transparent: opacity < 1, opacity });
        const mesh = new THREE.Mesh(g, m);
        mesh.frustumCulled = false;
        obj.group.add(mesh);
        obj.trash.push(g, m);
      }
      heads.push(head);
    };
    addHead(el.startArrowhead, false);
    addHead(el.endArrowhead, true);
    if (!heads.length) return;
    const count = heads.reduce((s, hd) => s + (hd.type === 'arrow' ? 4 : hd.type === 'triangle' ? 3 : 2), 0);
    const buf = new Float32Array(count * 6);
    const fl = this.addLines(obj, this.lineMat(stroke, opacity, null, bias), width, buf);
    const side = new THREE.Vector3(), back = new THREE.Vector3(), w1 = new THREE.Vector3(), w2 = new THREE.Vector3();
    obj.update = (cam) => {
      let o = 0;
      const put = (a: THREE.Vector3, b: THREE.Vector3, j: number[] | null, k: number) => {
        buf[o++] = a.x + (j ? j[k] : 0); buf[o++] = a.y + (j ? j[k + 1] : 0); buf[o++] = a.z + (j ? j[k + 2] : 0);
        buf[o++] = b.x + (j ? j[k + 3] : 0); buf[o++] = b.y + (j ? j[k + 4] : 0); buf[o++] = b.z + (j ? j[k + 5] : 0);
      };
      for (const hd of heads) {
        side.copy(cam).sub(hd.tip).cross(hd.dir);
        if (side.lengthSq() < 1e-8) side.set(hd.dir.y, -hd.dir.x, 0);
        if (side.lengthSq() < 1e-8) side.set(1, 0, 0);
        side.normalize();
        if (hd.type === 'bar') {
          w1.copy(hd.tip).addScaledVector(side, hd.size / 2);
          w2.copy(hd.tip).addScaledVector(side, -hd.size / 2);
          put(w1, w2, null, 0);
          put(w1, w2, hd.jit, 0);
          continue;
        }
        const ang = ((hd.type === 'arrow' ? 20 : 25) * Math.PI) / 180;
        back.copy(hd.tip).addScaledVector(hd.dir, -hd.size * Math.cos(ang));
        w1.copy(back).addScaledVector(side, hd.size * Math.sin(ang));
        w2.copy(back).addScaledVector(side, -hd.size * Math.sin(ang));
        if (hd.type === 'arrow') {
          put(w1, hd.tip, null, 0);
          put(w2, hd.tip, null, 0);
          put(w1, hd.tip, hd.jit, 0);
          put(w2, hd.tip, hd.jit, 6);
        } else {
          put(hd.tip, w1, null, 0);
          put(w1, w2, null, 0);
          put(w2, hd.tip, null, 0);
          const t = hd.tri!;
          t.setXYZ(0, hd.tip.x, hd.tip.y, hd.tip.z);
          t.setXYZ(1, w1.x, w1.y, w1.z);
          t.setXYZ(2, w2.x, w2.y, w2.z);
          t.needsUpdate = true;
        }
      }
      fl.set(buf);
    };
  }

  private buildFreedraw(obj: ElObj, el: FreedrawEl, opacity: number) {
    if (!el.points.length || el.strokeColor === 'transparent') return;
    let stroke: Stroke;
    if (el.points.length === 1) {
      const p = el.points[0];
      stroke = [p[0], p[1], p[2], p[0] + 0.02, p[1], p[2]];
    } else if (el.points.length === 2) stroke = [...el.points[0], ...el.points[1]];
    else stroke = catmullRom(el.points, 3);
    const { seg } = strokesToBuffers([stroke], false);
    this.addLines(obj, this.lineMat(this.color(el.strokeColor), opacity, null, 1.2 + el.strokeWidth * 0.6), el.strokeWidth * 2.2, seg);
  }

  /** A cube that holds a drawing: its name on a plate above it, and the drawing itself in miniature inside. */
  private buildPortal(obj: ElObj, el: ShapeEl & { sceneId: string }, opacity: number) {
    const node = this.doc?.scenes[el.sceneId];
    const ink = themeColor(el.strokeColor === 'transparent' ? '#1e1e1e' : el.strokeColor, this.theme);
    const r = rasterizeText(node?.name ?? 'untitled', 15, 2, 'center', ink, this.paperHex);
    const tex = new THREE.CanvasTexture(r.canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(8, this.gl.capabilities.getMaxAnisotropy());
    const g = new THREE.PlaneGeometry(r.w, r.h);
    const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity });
    const tag = new THREE.Mesh(g, m);
    tag.renderOrder = 2;
    tag.position.set(0, el.size[1] / 2 + r.h / 2 + 7, 0);
    obj.group.add(tag);
    obj.tag = tag;
    obj.trash.push(g, m, tex);
    // inside a miniature, cubes keep their name but are not opened up a second time
    if (this.ctx.mini) return;

    const inside = (node?.elements ?? []).slice(0, 500);
    const min = new THREE.Vector3(Infinity, Infinity, Infinity), max = new THREE.Vector3(-Infinity, -Infinity, -Infinity);
    for (const e of inside) if (!isBoundText(e)) for (const c of cornersOf(e)) { min.min(c); max.max(c); }
    if (!Number.isFinite(min.x)) return;
    // shrink the drawing to fit, standing on the floor of the cube
    const floor = Math.min(0, min.y);
    const fill = 0.8;
    const s = Math.min(1.5, fill * Math.min(el.size[0] / Math.max(1, max.x - min.x), el.size[1] / Math.max(1, max.y - floor), el.size[2] / Math.max(1, max.z - min.z)));
    const mini = new THREE.Group();
    mini.scale.setScalar(s);
    mini.position.set(-((min.x + max.x) / 2) * s, -el.size[1] / 2 + (el.size[1] * (1 - fill)) / 2 - floor * s, -((min.z + max.z) / 2) * s);
    obj.group.add(mini);
    const outer = this.ctx;
    this.ctx = { byId: new Map(inside.map((e) => [e.id, e])), layerOf: this.layers(inside), mini: true };
    obj.kids = inside.map((e) => {
      const k = this.build(e, (e.opacity / 100) * opacity);
      mini.add(k.group);
      return k;
    });
    obj.mini = { group: mini, scale: s, byId: this.ctx.byId };
    this.ctx = outer;
  }

  private buildText(obj: ElObj, el: TextEl, opacity: number) {
    const container = el.containerId ? this.ctx.byId.get(el.containerId) : undefined;
    const plate = container && isLinear(container) ? this.paperHex : null;
    const r = rasterizeText(el.text || ' ', el.fontSize, el.fontFamily, el.textAlign, themeColor(el.strokeColor, this.theme), plate);
    const tex = new THREE.CanvasTexture(r.canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(8, this.gl.capabilities.getMaxAnisotropy());
    const g = new THREE.PlaneGeometry(r.w, r.h);
    const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity });
    const mesh = new THREE.Mesh(g, m);
    mesh.renderOrder = 2;
    obj.group.add(mesh);
    obj.trash.push(g, m, tex);
  }

  private buildImage(obj: ElObj, el: ImageEl, opacity: number) {
    const g = new THREE.PlaneGeometry(Math.max(1, el.size[0]), Math.max(1, el.size[1]));
    let entry = this.textures.get(el.fileId);
    const file = this.files[el.fileId];
    if (!entry && file) {
      const e: { tex: THREE.Texture | null } = { tex: null };
      entry = e;
      this.textures.set(el.fileId, e);
      const img = new Image();
      img.onload = () => {
        if (this.disposed) return;
        const tex = new THREE.Texture(img);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.min(8, this.gl.capabilities.getMaxAnisotropy());
        tex.needsUpdate = true;
        e.tex = tex;
        this.texEpoch++;
        if (this.state) this.sync(this.elements, this.state, this.files);
      };
      img.src = file.dataURL;
    }
    const m = entry?.tex
      ? new THREE.MeshBasicMaterial({ map: entry.tex, transparent: true, side: THREE.DoubleSide, opacity, alphaTest: 0.02 })
      : new THREE.MeshBasicMaterial({ color: this.color('#ced4da'), transparent: true, opacity: 0.5 * opacity, side: THREE.DoubleSide, depthWrite: false });
    const mesh = new THREE.Mesh(g, m);
    obj.group.add(mesh);
    obj.trash.push(g, m);
  }

  // ---------- pictures ----------

  /** Render the current view to a PNG data URL. */
  exportPNG(opts: { scale: number; background: boolean; grid: boolean }): string {
    const ratio = this.gl.getPixelRatio();
    const gridWas = this.grid.visible;
    this.gl.setPixelRatio(Math.min(4, Math.max(1, opts.scale)));
    this.gl.setSize(this.width, this.height, false);
    this.grid.visible = gridWas && opts.grid;
    this.gl.setClearColor(new THREE.Color(this.paperHex), opts.background ? 1 : 0);
    this.draw();
    const url = this.gl.domElement.toDataURL('image/png');
    this.gl.setPixelRatio(ratio);
    this.gl.setSize(this.width, this.height, false);
    this.grid.visible = gridWas;
    this.gl.setClearColor(new THREE.Color(this.paperHex), 1);
    this.requestRender();
    return url;
  }

  /** A small picture of some elements, used for library items. */
  thumbnail(ids: Set<string>, size = 132): string {
    const saved = { target: this.cam.target.clone(), theta: this.cam.theta, phi: this.cam.phi, zoom: this.cam.zoom };
    const hidden: THREE.Object3D[] = [];
    for (const [id, o] of this.objs) if (!ids.has(id) && o.group.visible) { o.group.visible = false; hidden.push(o.group); }
    const gridWas = this.grid.visible;
    this.grid.visible = false;
    const zoomCb = this.onZoom, camCb = this.onCameraChange;
    this.onZoom = null;
    this.onCameraChange = null;
    this.cam.theta = 0.6;
    this.cam.phi = 1.0;
    this.zoomToFit(this.elements.filter((e) => ids.has(e.id)));
    this.gl.setClearColor(new THREE.Color(this.paperHex), 0);
    this.draw();
    const out = document.createElement('canvas');
    out.width = out.height = size * 2;
    const src = this.gl.domElement;
    const side = Math.min(src.width, src.height);
    out.getContext('2d')!.drawImage(src, (src.width - side) / 2, (src.height - side) / 2, side, side, 0, 0, out.width, out.height);
    const url = out.toDataURL('image/png');
    for (const g of hidden) g.visible = true;
    this.grid.visible = gridWas;
    this.cam.target.copy(saved.target);
    this.cam.theta = saved.theta;
    this.cam.phi = saved.phi;
    this.cam.zoom = saved.zoom;
    this.gl.setClearColor(new THREE.Color(this.paperHex), 1);
    this.applyCamera();
    this.onZoom = zoomCb;
    this.onCameraChange = camCb;
    return url;
  }
}
