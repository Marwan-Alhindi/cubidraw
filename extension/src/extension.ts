// VS Code / Cursor extension: opens .cubidraw files in the Cubidraw 3D editor (a webview running the web app).
import * as os from 'node:os';
import * as path from 'node:path';
import * as vscode from 'vscode';
import { drawingName, drawingsFolder, nameProblem } from './files';
import { ensureNote, findNotesFolder, isDir, validNoteName } from './notes';
import { AuthError, type LocalTask, type TaskLink, TickTick, syncTasks } from './ticktick';

const VIEW_TYPE = 'cubidraw.editor';
const unix = (s: string) => s.replace(/\r\n/g, '\n');

/** The drawing that has the focus, so keyboard commands reach the right one. */
let activeWebview: vscode.Webview | null = null;
/** Every open drawing, to tell them all when TickTick is connected or disconnected. */
const openWebviews = new Set<vscode.Webview>();
/** Where the TickTick API token is kept in the editor's secret storage. */
const TOKEN = 'cubidraw.ticktick.token';
/** The TickTick lists this editor has synced with (ids). A known list that is gone was deleted; an unknown one says nothing. */
const LISTS = 'cubidraw.ticktick.lists';

export function activate(context: vscode.ExtensionContext) {
  context.subscriptions.push(
    // Cmd/Ctrl+L while a drawing is focused: look up (or create) a nested drawing by path
    vscode.commands.registerCommand('cubidraw.lookup', () => {
      void activeWebview?.postMessage({ type: 'command', name: 'lookup' });
    }),
    vscode.window.registerCustomEditorProvider(VIEW_TYPE, new CubidrawEditor(context), {
      webviewOptions: { retainContextWhenHidden: true },
      supportsMultipleEditorsPerDocument: false,
    }),
    vscode.commands.registerCommand('cubidraw.newFile', newFile),
    vscode.commands.registerCommand('cubidraw.ticktick.connect', () => connectTickTick(context)),
    vscode.commands.registerCommand('cubidraw.ticktick.disconnect', () => disconnectTickTick(context)),
    vscode.commands.registerCommand('cubidraw.ticktick.sync', () => {
      void activeWebview?.postMessage({ type: 'command', name: 'sync-tasks' });
    }),
    // bound to undo/redo keys while a drawing is focused, so the editor's own undo history is used
    vscode.commands.registerCommand('cubidraw.noop', () => undefined),
  );
}

export function deactivate() {}

/** The name a drawing goes by in note names: its file name without the ending. */
const fileNameOf = (document: vscode.TextDocument) => path.posix.basename(document.uri.path).replace(/\.cubidraw(\.json)?$/i, '');

/** The folder notes are kept in: the one in the settings, or the vault of the Dendron workspace around the drawing or among the open folders. */
async function notesFolder(document: vscode.TextDocument): Promise<string | null> {
  const config = vscode.workspace.getConfiguration('cubidraw');
  const folders = (vscode.workspace.workspaceFolders ?? []).filter((f) => f.uri.scheme === 'file').map((f) => f.uri.fsPath);
  const chosen = (config.get<string>('notesFolder') ?? '').trim();
  if (chosen) {
    const abs = path.isAbsolute(chosen) ? chosen : path.resolve(folders[0] ?? '', chosen);
    if (isDir(abs)) return abs;
    void vscode.window.showWarningMessage(`Cubidraw: the notes folder "${chosen}" (setting cubidraw.notesFolder) is not there. Looking for a Dendron vault instead.`);
  }
  const found = findNotesFolder([...(document.uri.scheme === 'file' ? [path.dirname(document.uri.fsPath)] : []), ...folders]);
  if (found) return found;
  const pick = await vscode.window.showWarningMessage(
    'Cubidraw found no Dendron vault (a folder with a dendron.yml) around this drawing or among the open folders.',
    'Choose a folder for notes',
  );
  if (!pick) return null;
  const dirs = await vscode.window.showOpenDialog({ canSelectFolders: true, canSelectFiles: false, canSelectMany: false, openLabel: 'Keep notes here' });
  if (!dirs?.[0]) return null;
  await config.update('notesFolder', dirs[0].fsPath, vscode.workspace.workspaceFolders ? vscode.ConfigurationTarget.Workspace : vscode.ConfigurationTarget.Global);
  return dirs[0].fsPath;
}

/** Open a shape's note beside the drawing, making the note first if there is none. */
async function openNote(document: vscode.TextDocument, note: unknown, title: unknown) {
  if (typeof note !== 'string' || !validNoteName(note)) {
    void vscode.window.showErrorMessage(`Cubidraw: "${String(note)}" cannot be used as the name of a note.`);
    return;
  }
  const folder = await notesFolder(document);
  if (!folder) return;
  try {
    const file = ensureNote(folder, note, typeof title === 'string' && title.trim() ? title.trim() : note.slice(note.lastIndexOf('.') + 1));
    const doc = await vscode.workspace.openTextDocument(vscode.Uri.file(file));
    await vscode.window.showTextDocument(doc, { viewColumn: vscode.ViewColumn.Beside, preview: false });
  } catch (e) {
    void vscode.window.showErrorMessage(`Cubidraw could not open the note "${note}": ${e instanceof Error ? e.message : String(e)}`);
  }
}

/** Ask for a TickTick API token, check it, and keep it. The token is typed into the editor's own box and never shown again. */
async function connectTickTick(context: vscode.ExtensionContext): Promise<boolean> {
  const step = await vscode.window.showInformationMessage(
    'Cubidraw mirrors the tasks of a drawing to TickTick with an API token. In the TickTick web app, click your avatar, then Settings, Account, API Token. Create a token, copy it, and paste it here.',
    'Open TickTick',
    'I have a token',
  );
  if (!step) return false;
  if (step === 'Open TickTick') await vscode.env.openExternal(vscode.Uri.parse('https://ticktick.com/webapp/'));
  const token = (await vscode.window.showInputBox({
    title: 'TickTick API token',
    password: true,
    ignoreFocusOut: true,
    placeHolder: 'Paste the token',
    prompt: 'Kept in this editor\'s secret storage and sent only to api.ticktick.com.',
  }))?.trim();
  if (!token) return false;
  try {
    await new TickTick(token).projects();
  } catch (e) {
    void vscode.window.showErrorMessage(e instanceof AuthError ? 'TickTick did not accept that token.' : `Cubidraw could not reach TickTick: ${e instanceof Error ? e.message : String(e)}`);
    return false;
  }
  await context.secrets.store(TOKEN, token);
  await context.globalState.update(LISTS, []); // possibly another account: nothing is known about its lists yet
  for (const w of openWebviews) void w.postMessage({ type: 'tasks-status', connected: true });
  void vscode.window.showInformationMessage('TickTick is connected. The tasks of each drawing sync to a list named after its file.');
  return true;
}

async function disconnectTickTick(context: vscode.ExtensionContext) {
  await context.secrets.delete(TOKEN);
  for (const w of openWebviews) void w.postMessage({ type: 'tasks-status', connected: false, note: 'TickTick is disconnected' });
  void vscode.window.showInformationMessage('TickTick is disconnected. Tasks stay in your drawings and in TickTick; they are just no longer kept in step.');
}

/** What a drawing says about its tasks, with anything malformed left out. */
function readTasks(m: { tasks?: unknown; links?: unknown; list?: unknown }): { tasks: LocalTask[]; links: Record<string, TaskLink>; list?: string } {
  const tasks: LocalTask[] = [];
  for (const t of Array.isArray(m.tasks) ? (m.tasks as Partial<LocalTask>[]) : []) {
    if (t && typeof t.id === 'string' && typeof t.title === 'string' && t.title.trim()) tasks.push({ id: t.id, title: t.title, done: !!t.done, where: typeof t.where === 'string' ? t.where : '' });
  }
  const links: Record<string, TaskLink> = {};
  if (m.links && typeof m.links === 'object') {
    for (const [taskId, l] of Object.entries(m.links as Record<string, Partial<TaskLink> | null>)) {
      if (l && typeof l.id === 'string' && l.id) links[taskId] = { id: l.id, title: String(l.title ?? ''), done: !!l.done };
    }
  }
  return { tasks, links, list: typeof m.list === 'string' && m.list ? m.list : undefined };
}

/** One exchange between a drawing and its TickTick list. Always answers the drawing, so it never waits forever. */
async function exchangeTasks(context: vscode.ExtensionContext, document: vscode.TextDocument, webview: vscode.Webview, m: { manual?: unknown; tasks?: unknown; links?: unknown; list?: unknown }) {
  const manual = m.manual === true;
  let token = await context.secrets.get(TOKEN);
  if (!token && manual && (await connectTickTick(context))) token = await context.secrets.get(TOKEN);
  if (!token) {
    void webview.postMessage({ type: 'tasks-synced', connected: false });
    return;
  }
  try {
    const said = readTasks(m);
    const lists = context.globalState.get<string[]>(LISTS) ?? [];
    const found = await syncTasks(new TickTick(token), { name: fileNameOf(document) || 'Cubidraw', ...said, known: !!said.list && lists.includes(said.list) });
    if (found.list && !lists.includes(found.list)) await context.globalState.update(LISTS, [...lists, found.list].slice(-500));
    const at = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const note = found.problems.length ? `${found.problems.length} task${found.problems.length === 1 ? '' : 's'} could not sync` : `In step with TickTick at ${at}`;
    void webview.postMessage({ type: 'tasks-synced', connected: true, list: found.list, links: found.links, changes: found.changes, note });
    if (found.problems.length && manual) void vscode.window.showWarningMessage(`Cubidraw: ${found.problems.slice(0, 3).join(' ')}`);
  } catch (e) {
    if (e instanceof AuthError) {
      void webview.postMessage({ type: 'tasks-synced', connected: false, note: 'TickTick no longer accepts the token' });
      if (manual) {
        const again = await vscode.window.showErrorMessage('TickTick no longer accepts the API token Cubidraw has.', 'Connect again');
        if (again) void connectTickTick(context);
      }
    } else {
      void webview.postMessage({ type: 'tasks-synced', connected: true, note: 'Could not reach TickTick' });
      if (manual) void vscode.window.showErrorMessage(`Cubidraw could not sync with TickTick: ${e instanceof Error ? e.message : String(e)}`);
    }
  }
}

/**
 * A new drawing in the folder set for them (cubidraw.newFileFolder): asks for its name, makes the file there and opens it.
 * The name matters, since its notes and its TickTick list are named after it.
 */
async function newFileIn(dir: string) {
  const typed = await vscode.window.showInputBox({
    title: 'New drawing',
    placeHolder: 'Name, for example checkout-flow',
    prompt: `Saved in ${dir}. Its notes and its TickTick list are named after it.`,
    ignoreFocusOut: true,
    validateInput: nameProblem,
  });
  if (typed === undefined || nameProblem(typed)) return;
  const name = drawingName(typed);
  const uri = vscode.Uri.file(path.join(dir, `${name}.cubidraw`));
  try {
    await vscode.workspace.fs.createDirectory(vscode.Uri.file(dir));
    let there = true;
    try {
      await vscode.workspace.fs.stat(uri);
    } catch {
      there = false;
    }
    // an existing drawing is opened as it is, never written over
    if (there) void vscode.window.showInformationMessage(`"${name}.cubidraw" is already there, so it was opened.`);
    else await vscode.workspace.fs.writeFile(uri, new Uint8Array());
    await vscode.commands.executeCommand('vscode.openWith', uri, VIEW_TYPE);
  } catch (e) {
    void vscode.window.showErrorMessage(`Cubidraw could not make "${name}.cubidraw" in ${dir}: ${e instanceof Error ? e.message : String(e)}`);
  }
}

async function newFile() {
  const firstOpen = vscode.workspace.workspaceFolders?.find((f) => f.uri.scheme === 'file')?.uri.fsPath;
  const dir = drawingsFolder(vscode.workspace.getConfiguration('cubidraw').get<string>('newFileFolder'), os.homedir(), firstOpen);
  if (dir) {
    await newFileIn(dir);
    return;
  }
  const folder = vscode.workspace.workspaceFolders?.[0];
  for (let n = 1; n < 1000; n++) {
    const name = `Untitled-${n}.cubidraw`;
    const onDisk = folder ? vscode.Uri.joinPath(folder.uri, name) : undefined;
    const uri = onDisk ? onDisk.with({ scheme: 'untitled' }) : vscode.Uri.parse(`untitled:${name}`);
    if (vscode.workspace.textDocuments.some((d) => d.uri.toString() === uri.toString())) continue;
    if (onDisk) {
      try {
        await vscode.workspace.fs.stat(onDisk);
        continue;
      } catch {
        // free name
      }
    }
    await vscode.commands.executeCommand('vscode.openWith', uri, VIEW_TYPE);
    return;
  }
}

class CubidrawEditor implements vscode.CustomTextEditorProvider {
  constructor(private readonly context: vscode.ExtensionContext) {}

  resolveCustomTextEditor(document: vscode.TextDocument, panel: vscode.WebviewPanel): void {
    const media = vscode.Uri.joinPath(this.context.extensionUri, 'media');
    const webview = panel.webview;
    webview.options = { enableScripts: true, localResourceRoots: [media] };

    // The last text this webview wrote, so its own edits are not echoed back to it.
    let written: string | null = null;
    // exchanges with TickTick run one after another, never side by side
    let exchanges: Promise<void> = Promise.resolve();
    openWebviews.add(webview);

    activeWebview = webview;
    // TickTick cannot tell us when something changes there, so the drawing asks: every half minute while it is in view,
    // and at once when the window or the drawing gets the focus back (the moment you return from TickTick).
    const look = () => { if (panel.visible && vscode.window.state.focused) void webview.postMessage({ type: 'tasks-poll' }); };
    const timer = setInterval(look, 30_000);
    const focus = vscode.window.onDidChangeWindowState((state) => { if (state.focused) look(); });
    panel.onDidChangeViewState(() => {
      if (panel.active) {
        activeWebview = webview;
        look();
      }
    });

    const changes = vscode.workspace.onDidChangeTextDocument((e) => {
      if (e.document.uri.toString() !== document.uri.toString() || !e.contentChanges.length) return;
      const text = unix(document.getText());
      if (text === written) return;
      void webview.postMessage({ type: 'update', text });
    });
    panel.onDidDispose(() => {
      changes.dispose();
      clearInterval(timer);
      focus.dispose();
      openWebviews.delete(webview);
      if (activeWebview === webview) activeWebview = null;
    });

    webview.onDidReceiveMessage(async (m: { type?: string; text?: string; theme?: string; items?: unknown; name?: string; base64?: string; note?: unknown; title?: unknown; manual?: unknown; tasks?: unknown; links?: unknown; list?: unknown }) => {
      switch (m?.type) {
        case 'ready':
          void webview.postMessage({
            type: 'init',
            text: unix(document.getText()),
            theme: this.context.globalState.get('cubidraw.theme'),
            library: this.context.globalState.get('cubidraw.library'),
            file: fileNameOf(document),
            tasks: true,
            connected: !!(await this.context.secrets.get(TOKEN)),
          });
          break;
        case 'tasks-sync': {
          const run = () => exchangeTasks(this.context, document, webview, m);
          exchanges = exchanges.then(run, run);
          break;
        }
        case 'open-note':
          await openNote(document, m.note, m.title);
          break;
        case 'change': {
          if (typeof m.text !== 'string' || m.text === unix(document.getText())) return;
          written = m.text;
          const edit = new vscode.WorkspaceEdit();
          edit.replace(document.uri, new vscode.Range(0, 0, document.lineCount, 0), m.text);
          await vscode.workspace.applyEdit(edit);
          break;
        }
        case 'prefs':
          void this.context.globalState.update('cubidraw.theme', m.theme);
          break;
        case 'library':
          void this.context.globalState.update('cubidraw.library', m.items);
          break;
        case 'save-file': {
          if (typeof m.name !== 'string' || typeof m.base64 !== 'string') return;
          const dir = document.uri.scheme === 'file' ? vscode.Uri.joinPath(document.uri, '..') : vscode.workspace.workspaceFolders?.[0]?.uri;
          const target = await vscode.window.showSaveDialog({ defaultUri: dir ? vscode.Uri.joinPath(dir, m.name) : undefined });
          if (target) await vscode.workspace.fs.writeFile(target, Buffer.from(m.base64, 'base64'));
          break;
        }
      }
    });

    webview.html = this.html(webview, media);
  }

  private html(webview: vscode.Webview, media: vscode.Uri): string {
    const js = webview.asWebviewUri(vscode.Uri.joinPath(media, 'app.js'));
    const css = webview.asWebviewUri(vscode.Uri.joinPath(media, 'app.css'));
    let nonce = '';
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    for (let i = 0; i < 32; i++) nonce += chars[Math.floor(Math.random() * chars.length)];
    const src = webview.cspSource;
    const csp = [
      "default-src 'none'",
      `img-src ${src} data: blob:`,
      `style-src ${src} 'unsafe-inline'`,
      `font-src ${src}`,
      `script-src 'nonce-${nonce}'`,
      `connect-src ${src} data: blob:`,
    ].join('; ');
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Cubidraw</title>
<link rel="stylesheet" href="${css}">
</head>
<body>
<div id="root"></div>
<script nonce="${nonce}" src="${js}"></script>
</body>
</html>`;
  }
}
