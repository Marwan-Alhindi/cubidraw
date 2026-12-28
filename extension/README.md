# Cubidraw

A hand-drawn style 3D whiteboard inside VS Code and Cursor.

- Run **Cubidraw: New File (3D drawing)** from the command palette, or create any file ending in `.cubidraw`.
- Set `cubidraw.newFileFolder` to a folder and New File asks for a name and saves the drawing there.
- Drawings are plain JSON, so they diff and commit like any other file.
- Right-drag (or Alt + scroll) to orbit, scroll to pan, Ctrl/Cmd + scroll to zoom. Press `?` for all shortcuts.
- Cmd/Ctrl + click a labelled shape to open its note: a markdown file named `file.drawing.label`, made the first time, in the Dendron vault of the workspace (or the folder set in `cubidraw.notesFolder`).
- Select a shape to give it tasks. Run **Cubidraw: Connect TickTick** to keep them in step with a TickTick list named after the file.

The same editor runs as a web app; see the project root for how to build and host it.
