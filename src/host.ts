// Where the app is running decides how drawings are loaded, saved and exported:
// a normal web page, a VS Code / Cursor custom editor, or a sandboxed hosted page.
import { FILE_EXT } from './editor/constants';
import type { Editor } from './editor/editor';
import { allTasks, taskPlace } from './editor/tasks';
import type { LibraryItem, SceneFile, TaskLink } from './editor/types';

export interface Host {
  kind: 'web' | 'vscode' | 'sandbox';
  /** Links that carry the drawing in the URL only work on a normal web page. */
  canShareLink: boolean;
  canSaveFiles(): boolean;
  /** File name to use for a saved drawing. */
  sceneFileName(): string;
  saveFile(name: string, data: Blob): Promise<boolean>;
  start(): Promise<void>;
}

interface VsCodeApi {
  postMessage(msg: unknown): void;
}

const SCENE_KEY = 'cubidraw:scene';
const PREFS_KEY = 'cubidraw:prefs';
const LIB_KEY = 'cubidraw:library';

function debounce(fn: () => void, ms: number) {
  let t = 0;
  const run = () => {
    window.clearTimeout(t);
    t = window.setTimeout(fn, ms);
  };
  run.flush = () => {
    window.clearTimeout(t);
    fn();
  };
  return run;
}

export function parseScene(text: string): Partial<SceneFile> | null {
  if (!text.trim()) return { elements: [] };
  try {
    const data = JSON.parse(text);
    if (data && typeof data === 'object' && Array.isArray(data.elements)) return data;
  } catch { /* not JSON */ }
  return null;
}

// ---------- share links ----------

function toBase64Url(bytes: Uint8Array): string {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(s: string): Uint8Array {
  const b = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
  const out = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) out[i] = b.charCodeAt(i);
  return out;
}

async function pipe(bytes: Uint8Array, stream: TransformStream<Uint8Array, Uint8Array>): Promise<Uint8Array> {
  const out = new Blob([bytes as unknown as BlobPart]).stream().pipeThrough(stream);
  return new Uint8Array(await new Response(out).arrayBuffer());
}

/** A link to this page that carries the whole drawing after the #. */
export async function makeShareLink(scene: SceneFile): Promise<string> {
  const bytes = new TextEncoder().encode(JSON.stringify(scene));
  let payload: string;
  if ('CompressionStream' in window) payload = 'z' + toBase64Url(await pipe(bytes, new CompressionStream('deflate-raw') as unknown as TransformStream<Uint8Array, Uint8Array>));
  else payload = 'j' + toBase64Url(bytes);
  return `${location.origin}${location.pathname}#scene=${payload}`;
}

async function readShareHash(): Promise<Partial<SceneFile> | null> {
  const m = /[#&]scene=([A-Za-z0-9_-]+)/.exec(location.hash);
  if (!m) return null;
  try {
    const tag = m[1][0];
    let bytes = fromBase64Url(m[1].slice(1));
    if (tag === 'z') bytes = await pipe(bytes, new DecompressionStream('deflate-raw') as unknown as TransformStream<Uint8Array, Uint8Array>);
    return parseScene(new TextDecoder().decode(bytes));
  } catch {
    return null;
  }
}

// ---------- hosts ----------

function download(name: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function webHost(ed: Editor, sandbox: boolean): Host {
  const store = {
    get(key: string): string | null {
      try { return localStorage.getItem(key); } catch { return null; }
    },
    set(key: string, value: string): boolean {
      try { localStorage.setItem(key, value); return true; } catch { return false; }
    },
  };
  type Downloads = { save(req: { filename: string; data: Blob }): Promise<unknown> };
  let downloads: Downloads | null = null;
  const claude = (window as unknown as { claude?: { use?: (n: string) => Promise<unknown>; hot?: { snapshot?: (fn: () => unknown) => void; ready?: (fn: (d: unknown) => void) => void; data?: unknown } } }).claude;
  let warned = false;

  const save = debounce(() => {
    const ok = store.set(SCENE_KEY, JSON.stringify(ed.serialize()));
    if (!ok && !warned && ed.elements.length) {
      warned = true;
      ed.toast('This drawing is too big to autosave here. Use "Save to file".');
    }
  }, 500);

  return {
    kind: sandbox ? 'sandbox' : 'web',
    canShareLink: !sandbox,
    canSaveFiles: () => !sandbox || !!downloads,
    sceneFileName: () => (sandbox ? `drawing.${FILE_EXT}.json` : `drawing.${FILE_EXT}`),
    async saveFile(name, data) {
      if (sandbox) {
        if (!downloads) return false;
        try {
          await downloads.save({ filename: name, data });
          return true;
        } catch {
          return false;
        }
      }
      download(name, data);
      return true;
    },
    async start() {
      try {
        const prefs = JSON.parse(store.get(PREFS_KEY) ?? '{}');
        if (prefs.theme === 'dark' || prefs.theme === 'light') ed.setState({ theme: prefs.theme });
        const lib = JSON.parse(store.get(LIB_KEY) ?? '[]') as LibraryItem[];
        if (Array.isArray(lib)) ed.setLibrary(lib);
      } catch { /* start fresh */ }

      const local = parseScene(store.get(SCENE_KEY) ?? '');
      const shared = sandbox ? null : await readShareHash();
      if (shared) {
        const openShared = () => {
          ed.loadScene(shared);
          history.replaceState(null, '', location.pathname + location.search);
          save();
        };
        if (local?.elements?.length) {
          ed.loadScene(local);
          ed.confirm({
            title: 'Open shared drawing?',
            message: 'This link carries a drawing. Opening it replaces the drawing saved in this browser.',
            confirmLabel: 'Open shared drawing',
            onConfirm: openShared,
            onCancel: () => history.replaceState(null, '', location.pathname + location.search),
          });
        } else openShared();
      } else if (local) ed.loadScene(local);

      ed.onChange = save;
      // which drawing is open is remembered too
      ed.onViewChange = save;
      ed.onPrefChange = () => store.set(PREFS_KEY, JSON.stringify({ theme: ed.state.theme }));
      ed.onLibraryChange = () => {
        if (!store.set(LIB_KEY, JSON.stringify(ed.library))) ed.toast('The library is too big to keep in this browser');
      };
      if (ed.renderer) ed.renderer.onCameraChange = save;
      window.addEventListener('pagehide', () => save.flush());

      if (sandbox && claude) {
        claude.use?.('downloads').then((ns) => { downloads = (ns as Downloads) ?? null; }).catch(() => {});
        // keep the drawing when the hosted page is republished while someone has it open
        try {
          claude.hot?.snapshot?.(() => ({ scene: JSON.stringify(ed.serialize()) }));
          const restore = (d: unknown) => {
            const scene = (d as { scene?: string } | null)?.scene;
            const parsed = typeof scene === 'string' ? parseScene(scene) : null;
            if (parsed?.elements?.length) ed.loadScene(parsed);
          };
          if (claude.hot?.ready) claude.hot.ready(restore);
          else restore(claude.hot?.data);
        } catch { /* optional */ }
      }
    },
  };
}

function vscodeHost(ed: Editor, vs: VsCodeApi): Host {
  let lastText = '';
  let resolveInit: (() => void) | null = null;
  const push = debounce(() => {
    const text = JSON.stringify(ed.serialize(), null, 2) + '\n';
    if (text === lastText) return;
    lastText = text;
    vs.postMessage({ type: 'change', text });
  }, 250);

  // Tasks mirrored to a list outside the app (TickTick). The editor does the talking; this side says what the drawing holds
  // and takes over what comes back.
  let fileName = '';
  /** The tasks as they stood when the list last agreed with them. */
  let agreed = '';
  /** The tasks as they stood when an exchange was asked for; null while none is running. */
  let asked: string | null = null;
  const tasksNow = () => JSON.stringify(allTasks(ed.doc).map(({ task }) => [task.id, task.title, task.done]).sort());
  const exchange = (manual: boolean) => {
    const tasks = allTasks(ed.doc).map(({ task, el, sceneId }) => ({ id: task.id, title: task.title, done: task.done, where: taskPlace(ed.doc, sceneId, el, fileName) }));
    if (!manual && ((!tasks.length && !Object.keys(ed.taskSync.links).length) || asked !== null)) return;
    push.flush();
    asked = tasksNow();
    if (manual) ed.setSync({ busy: true });
    vs.postMessage({ type: 'tasks-sync', manual, tasks, links: ed.taskSync.links, list: ed.taskSync.list });
  };
  const later = debounce(() => { if (ed.sync.connected && tasksNow() !== agreed) exchange(false); }, 2500);

  window.addEventListener('message', (ev: MessageEvent) => {
    const m = ev.data as {
      type?: string; text?: string; theme?: string; library?: LibraryItem[]; name?: string; file?: string;
      tasks?: boolean; connected?: boolean; note?: string; list?: string; links?: Record<string, TaskLink>;
      changes?: Record<string, { title?: string; done?: boolean } | null>;
    };
    if (!m || typeof m !== 'object') return;
    if (typeof m.text === 'string') m.text = m.text.replace(/\r\n/g, '\n');
    if (m.type === 'init') {
      lastText = m.text ?? '';
      const scene = parseScene(lastText);
      if (scene) ed.loadScene(scene);
      else ed.toast('This file is not a Cubidraw drawing');
      if (m.theme === 'dark' || m.theme === 'light') ed.setState({ theme: m.theme });
      if (Array.isArray(m.library)) ed.setLibrary(m.library);
      if (typeof m.file === 'string') {
        // the editor can open notes: they are named after this file, and it makes them when needed
        ed.noteRoot = m.file;
        ed.onOpenNote = (note, title) => {
          push.flush(); // the drawing remembers the note before the editor moves on to it
          vs.postMessage({ type: 'open-note', note, title });
        };
      }
      ed.onChange = push;
      if (m.tasks) {
        fileName = m.file ?? '';
        ed.onSyncTasks = () => exchange(true);
        ed.setSync({ connected: !!m.connected });
        ed.onChange = () => { push(); later(); };
        if (m.connected) exchange(false);
      }
      ed.onPrefChange = () => vs.postMessage({ type: 'prefs', theme: ed.state.theme });
      ed.onLibraryChange = () => vs.postMessage({ type: 'library', items: ed.library });
      resolveInit?.();
    } else if (m.type === 'command' && typeof m.name === 'string') {
      // a keyboard shortcut the host app caught for us (lookup)
      ed.runCommand(m.name);
    } else if (m.type === 'tasks-synced') {
      // the drawing may have changed while the editor was talking to the list: then another round follows
      const quiet = asked !== null && tasksNow() === asked;
      asked = null;
      if (m.links && m.changes) {
        ed.applyTaskSync({ list: m.list, links: m.links, changes: m.changes });
        if (quiet) agreed = tasksNow();
        else later();
      }
      ed.setSync({ busy: false, note: m.note ?? '', ...(typeof m.connected === 'boolean' ? { connected: m.connected } : {}) });
    } else if (m.type === 'tasks-poll') {
      // the editor looks in on the list now and then, so a change made over there shows up here by itself
      if (ed.sync.connected) exchange(false);
    } else if (m.type === 'tasks-status') {
      ed.setSync({ connected: !!m.connected, note: m.note ?? '' });
      if (m.connected) exchange(false);
    } else if (m.type === 'update') {
      // the file changed outside this editor (git, another editor, a revert)
      const text = m.text ?? '';
      if (text === lastText) return;
      lastText = text;
      const scene = parseScene(text);
      if (scene) ed.replaceScene(scene);
    }
  });
  window.addEventListener('blur', () => push.flush());

  return {
    kind: 'vscode',
    canShareLink: false,
    canSaveFiles: () => true,
    sceneFileName: () => `drawing.${FILE_EXT}`,
    async saveFile(name, data) {
      const bytes = new Uint8Array(await data.arrayBuffer());
      vs.postMessage({ type: 'save-file', name, base64: btoa(Array.from(bytes, (b) => String.fromCharCode(b)).join('')) });
      return true;
    },
    start() {
      return new Promise<void>((res) => {
        resolveInit = res;
        vs.postMessage({ type: 'ready' });
      });
    },
  };
}

export function createHost(ed: Editor): Host {
  const w = window as unknown as { acquireVsCodeApi?: () => VsCodeApi; claude?: unknown };
  if (typeof w.acquireVsCodeApi === 'function') return vscodeHost(ed, w.acquireVsCodeApi());
  return webHost(ed, !!w.claude);
}
