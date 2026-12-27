// VS Code / Cursor extension: opens .cubidraw files in the Cubidraw 3D editor (a webview running the web app).
import * as path from 'node:path';
import * as vscode from 'vscode';
import { ensureNote, findNotesFolder, isDir, validNoteName } from './notes';

const VIEW_TYPE = 'cubidraw.editor';
const unix = (s: string) => s.replace(/\r\n/g, '\n');

/** The drawing that has the focus, so keyboard commands reach the right one. */
let activeWebview: vscode.Webview | null = null;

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

async function newFile() {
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

    activeWebview = webview;
    panel.onDidChangeViewState(() => {
      if (panel.active) activeWebview = webview;
    });

    const changes = vscode.workspace.onDidChangeTextDocument((e) => {
      if (e.document.uri.toString() !== document.uri.toString() || !e.contentChanges.length) return;
      const text = unix(document.getText());
      if (text === written) return;
      void webview.postMessage({ type: 'update', text });
    });
    panel.onDidDispose(() => {
      changes.dispose();
      if (activeWebview === webview) activeWebview = null;
    });

    webview.onDidReceiveMessage(async (m: { type?: string; text?: string; theme?: string; items?: unknown; name?: string; base64?: string; note?: unknown; title?: unknown }) => {
      switch (m?.type) {
        case 'ready':
          void webview.postMessage({
            type: 'init',
            text: unix(document.getText()),
            theme: this.context.globalState.get('cubidraw.theme'),
            library: this.context.globalState.get('cubidraw.library'),
            file: fileNameOf(document),
          });
          break;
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
