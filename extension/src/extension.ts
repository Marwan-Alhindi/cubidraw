// VS Code / Cursor extension: opens .cubidraw files in the Cubidraw 3D editor (a webview running the web app).
import * as vscode from 'vscode';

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

    webview.onDidReceiveMessage(async (m: { type?: string; text?: string; theme?: string; items?: unknown; name?: string; base64?: string }) => {
      switch (m?.type) {
        case 'ready':
          void webview.postMessage({
            type: 'init',
            text: unix(document.getText()),
            theme: this.context.globalState.get('cubidraw.theme'),
            library: this.context.globalState.get('cubidraw.library'),
          });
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
