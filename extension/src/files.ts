// New drawings: where they go when a folder is set for them, and what they may be called.
import * as path from 'node:path';

/**
 * The folder set for new drawings as a full path: `~` is the home folder, and a relative path
 * counts from the first open folder. Null when none is set, or a relative one has nothing to count from.
 */
export function drawingsFolder(setting: string | undefined, home: string, firstOpenFolder: string | undefined): string | null {
  const chosen = (setting ?? '').trim();
  if (!chosen) return null;
  const expanded = chosen === '~' || chosen.startsWith('~/') ? path.join(home, chosen.slice(1)) : chosen;
  if (path.isAbsolute(expanded)) return path.normalize(expanded);
  return firstOpenFolder ? path.resolve(firstOpenFolder, expanded) : null;
}

/** The name as it is used for the file: trimmed, and without the ending if it was typed. */
export const drawingName = (typed: string) => typed.trim().replace(/\.cubidraw(\.json)?$/i, '').trim();

/** What is wrong with a name for a drawing, or null when it can be used. */
export function nameProblem(typed: string): string | null {
  const name = drawingName(typed);
  if (!name) return 'Give the drawing a name.';
  if (name.length > 100) return 'That name is too long.';
  if (/[\\/:*?"<>|\x00-\x1f]/.test(name)) return 'A name cannot contain / \\ : * ? " < > |';
  if (name.startsWith('.')) return 'A name cannot start with a dot.';
  return null;
}
