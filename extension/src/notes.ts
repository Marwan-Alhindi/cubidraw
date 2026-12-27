// Notes opened from a drawing: finding the Dendron vault they belong in, and writing a new note the way Dendron does.
import { randomInt } from 'node:crypto';
import * as fs from 'node:fs';
import * as path from 'node:path';

export const isDir = (p: string) => { try { return fs.statSync(p).isDirectory(); } catch { return false; } };
const isFile = (p: string) => { try { return fs.statSync(p).isFile(); } catch { return false; } };

/** The nearest folder at or above `dir` that is a Dendron workspace (it has a dendron.yml). */
export function dendronRootAbove(dir: string): string | null {
  let cur = path.resolve(dir);
  for (let i = 0; i < 50; i++) {
    if (isFile(path.join(cur, 'dendron.yml'))) return cur;
    const up = path.dirname(cur);
    if (up === cur) break;
    cur = up;
  }
  return null;
}

/** The folders of a Dendron workspace that hold notes, as its dendron.yml lists them, most likely first. */
export function vaultFolders(root: string): string[] {
  let yml = '';
  try { yml = fs.readFileSync(path.join(root, 'dendron.yml'), 'utf8'); } catch { /* no config to read: the usual places are tried below */ }
  const found: string[] = [];
  const add = (p: string) => { if (isDir(p) && !found.includes(p)) found.push(p); };

  // Each vault is a list item under "vaults:". It has an fsPath, and selfContained when its notes sit in a "notes" folder.
  const lines = yml.split(/\r?\n/);
  const at = lines.findIndex((l) => /^\s*vaults:\s*$/.test(l));
  if (at >= 0) {
    const indent = lines[at].search(/\S/);
    const block: string[] = [];
    for (let i = at + 1; i < lines.length; i++) {
      if (lines[i].trim() && lines[i].search(/\S/) <= indent) break;
      block.push(lines[i]);
    }
    for (const item of block.join('\n').split(/^\s*-/m).slice(1)) {
      const fsPath = /^\s*fsPath:\s*['"]?([^'"\n#]+?)['"]?\s*$/m.exec(item)?.[1];
      if (!fsPath) continue;
      const base = path.resolve(root, fsPath);
      if (/^\s*selfContained:\s*true\s*$/m.test(item)) add(path.join(base, 'notes'));
      add(base);
    }
  }
  add(path.join(root, 'notes'));
  add(root);
  // every vault has a root.md, so folders with one come first
  const looksLikeVault = (p: string) => isFile(path.join(p, 'root.md'));
  return [...found.filter(looksLikeVault), ...found.filter((p) => !looksLikeVault(p))];
}

/** Where notes go: the vault of the Dendron workspace around one of the given folders, the first that has one. */
export function findNotesFolder(starts: string[]): string | null {
  for (const dir of starts) {
    const root = dendronRootAbove(dir);
    const vault = root ? vaultFolders(root)[0] : undefined;
    if (vault) return vault;
  }
  return null;
}

/** A name is usable when it stays one file inside the vault: no slashes, no empty levels, nothing a file name cannot hold. */
export function validNoteName(name: string): boolean {
  return name.length > 0 && name.length <= 200 && !/[\\/:*?"<>|\x00-\x1f]/.test(name) && name.split('.').every((level) => level.trim().length > 0);
}

/** The text of a new, empty Dendron note. */
export function noteText(title: string, now = Date.now()): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let id = '';
  for (let i = 0; i < 23; i++) id += chars[randomInt(chars.length)];
  // a plain YAML value only when the title is plainly safe; quoted otherwise
  const value = /^[A-Za-z0-9][A-Za-z0-9 .,()&+_-]*$/.test(title) && !/\s$/.test(title) ? title : JSON.stringify(title);
  return `---\nid: ${id}\ntitle: ${value}\ndesc: ''\nupdated: ${now}\ncreated: ${now}\n---\n\n`;
}

/** Make the note if it is not there yet, and return its path. An existing note is never touched. */
export function ensureNote(folder: string, name: string, title: string): string {
  const file = path.join(folder, `${name}.md`);
  try {
    fs.writeFileSync(file, noteText(title), { flag: 'wx' });
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== 'EEXIST') throw e;
  }
  return file;
}
