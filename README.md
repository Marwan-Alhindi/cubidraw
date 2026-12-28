# Cubidraw

A hand-drawn style whiteboard in 3D. Same idea as a sketchy 2D whiteboard (boxes, arrows, text, freehand, images), but everything lives in space: you orbit around it, stack shapes on each other, and draw straight onto their faces.

It runs in two places from one codebase:

- **Web app**: a static site in `dist/` that works on any static host.
- **Cursor / VS Code extension**: opens `.cubidraw` files in the same editor.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173, rebuilds on save
npm run build      # production build into dist/
npm run typecheck
```

## Use it in Cursor or VS Code

```bash
npm run ext:package                      # builds cubidraw.vsix
cursor --install-extension cubidraw.vsix # or: code --install-extension cubidraw.vsix
```

Then run **Cubidraw: New File (3D drawing)** from the command palette, or open any `.cubidraw` file. To keep all new drawings in one place, set `cubidraw.newFileFolder` to a folder: the command then asks for a name and saves the drawing there. Drawings are plain JSON text documents, so saving, dirty markers, hot exit and git diffs all work as usual. Undo and redo inside a drawing use the editor's own history.

## Put it on the web

Live at **https://marwan-alhindi.github.io/cubidraw/** (GitHub Pages). To publish a new version:

```bash
npm run deploy   # builds dist/ and pushes it to the gh-pages branch
```

`dist/` is plain static files with relative paths, so it also works on Netlify, Vercel, S3 or anything similar.

On a normal web host the **Share** button makes a link that carries the whole drawing after the `#`, so nothing is uploaded and no server is needed. Drawings autosave in the browser (localStorage) and can be saved to and opened from `.cubidraw` files.

### Usage counts

The official site (marwan-alhindi.github.io/cubidraw) counts visits and which features get used with [GoatCounter](https://www.goatcounter.com): no cookies, nothing personal, and nothing about the drawings themselves (not even the part of a share link after the `#`). Each feature is reported at most once per visit, and browsers that send "Do Not Track" are not counted. It is switched on by address in `src/editor/constants.ts` (`ANALYTICS`), so the editor extension, local dev servers and forks hosted elsewhere never report anything; change or remove that entry to use your own counter or none.

## Drawings inside drawings

One file can hold a whole tree of drawings, in the spirit of Dendron's note hierarchies.

- A drawing sits inside its parent as a **cube** with its name on top and a live miniature of its contents inside. Double-click the cube (or press Enter, or use its "Open" button) to go in.
- **Up** goes back out (`Ctrl/Cmd + Shift + ↑`). At the top level the same button reads **Shrink**: the whole drawing becomes a cube inside a new, bigger drawing. Undo brings it back.
- **Lookup** (`Ctrl/Cmd + L`): type a dotted path such as `backend.api` to jump there. If it does not exist it is created, along with any missing levels above it. It opens with the current path filled in, so typing `.name` makes a drawing inside the one you are in.
- The **tree button** next to the menu lists every drawing; from there you can open, add, rename and delete them. The breadcrumb beside it shows where you are (double-click the last part to rename).
- `N` draws a new cube by hand, and "Put inside a new cube" in the right-click menu moves the selected shapes into one. Arrows can attach to cubes like to any other shape.
- Copying or duplicating a cube copies everything inside it. Deleting a cube deletes what is inside (undo restores it).

A file with a single drawing is saved exactly as before; the nested drawings are only written when there are any.

## Notes for the things you draw

In Cursor or VS Code, a shape can have a note: a markdown file named after where the shape sits, one level per dot, the way [Dendron](https://www.dendron.so) names notes.

- **Cmd/Ctrl + click** a labelled shape (or use "Make a note for it" in the right-click menu) to open its note beside the drawing. The note is made the first time, with a Dendron header and nothing else.
- The name is the file's name, then the drawings on the way down, then the shape's label: in `hr-agents.cubidraw`, the "Read balance (HRIS)" shape inside `agents` > `leave` opens `hr-agents.agents.leave.read-balance-hris.md`. A cube is named like the drawing inside it (`hr-agents.agents.leave`).
- Nothing gets a note until you ask for one. A shape with a note carries a small page mark, and keeps that note when it is renamed or moved; "Forget its note" in the right-click menu unties them (the file is left alone). A copy of a shape starts without a note.
- Notes go into the Dendron vault of the workspace: the folder that the `dendron.yml` around the drawing, or in one of the open folders, names. To keep them somewhere else, set `cubidraw.notesFolder`.

The web app cannot open files in an editor, so there Cmd/Ctrl + click is an ordinary click.

## Tasks on the things you draw

Any shape can carry tasks. Select it and the panel shows its list: type to add, tick to finish, click a title to rename, hover for the cross that removes it.

- A shape with tasks wears a small count (2/5, green when all are done). A cube counts its own tasks and everything inside it, so the top drawing shows how far each part has come.
- Tasks are part of the drawing: they are saved in the file and work everywhere, the web app included. A copy of a shape gets tasks of its own.

In Cursor or VS Code the tasks can be kept in step with [TickTick](https://ticktick.com):

- Run **Cubidraw: Connect TickTick** (or press "Connect TickTick" in the panel) and paste an API token. You make one in the TickTick web app: your avatar, Settings, Account, API Token. It is kept in the editor's secret storage.
- Each file gets one TickTick list named after it, and the list is flat: one TickTick task per task, with where it sits in the drawing (`hr-agents > gateway > SSO login`) as its description. Shapes and cubes never make anything in TickTick by themselves, so a deep drawing does not fill it.
- It goes both ways. Finish, reopen, rename or remove a task on either side and the other follows. The drawing looks in on TickTick when it opens, every half minute while it is in view, the moment the editor window gets the focus back, a few seconds after its tasks change, and when you press "Sync with TickTick". If a title changed on both sides, the drawing's wins.
- Deleting a task in TickTick removes it from the drawing, and deleting the whole list removes all of its tasks from the drawing (undo brings them back, and the next sync puts them in TickTick again). Moving a task to another list counts as deleting it.
- Tasks made straight in TickTick have no shape to sit on, so they stay in TickTick. TickTick's API cannot reopen a finished task, so unticking one in the drawing makes a fresh task there.

## How it maps to a 2D whiteboard

| 2D | Here |
| --- | --- |
| Rectangle, diamond, ellipse | The 2D / 3D switch in the toolbar (key `F`) picks between flat shapes (rectangle, diamond, ellipse) and solids (box, octahedron, ellipsoid, plus a cylinder under "more tools") |
| Drag to draw | Drag a footprint on the ground, or on any face of an existing shape |
| Move | Drag along the ground; Shift-drag or the ▲▼ handle lifts |
| Resize | Face dots resize one side, corners scale |
| Rotate | Three coloured dots, one per axis (Shift snaps to 15°) |
| Arrow binding | Point at a shape and it lights up with an "Attach" tag (it catches the arrow even if you are a few pixels off). Arrow ends follow the shapes they are attached to |
| Snapping | Every tool shows what the pointer is touching before you click: the face, a corner or edge, or a ring on the ground. Dragging a shape onto another stacks it, dragging it into one leaves them touching, and pink guides show when edges or centres line up. Hold Ctrl/Cmd to move freely, Alt+S turns it off |
| Layer order | Only matters for flat shapes that overlap in the same plane: later ones are on top, with bring to front / send to back |
| Text | Faces the camera by default, or can be fixed in space |
| Pan / zoom | Scroll / Ctrl or Cmd + scroll, plus right-drag or Alt + scroll to orbit |

Press `?` in the app for every shortcut.

## Ad video

`ad/cubidraw-ad.mp4` is a 127 second, 1080p promo. It is rendered by `ad/make-ad.mjs`, which builds the app, drives it in headless Chrome with real mouse and keyboard input, and pipes each frame to ffmpeg. Only the cursor, captions and title cards are overlaid.

The last scene shows an AI assistant writing an HR agent system (`hr-agents.cubidraw`), changing it on request, writing an org chart (`org-chart.cubidraw`), and then putting both under one drawing (`organisation.cubidraw`). The video works from its own copies of these in `ad/drawings/`, so the ones in `examples/` can be opened and changed freely. The editor window and the assistant panel in it are drawn for the video. The drawing beside them is the real app: each step rewrites the file's text and the app picks it up the way the extension does when a file changes on disk.

After that comes the notes scene: Cmd + click on a shape in `hr-agents.cubidraw` opens its note beside the drawing, in a workspace with a Dendron vault. The request for the note comes from the real app; the editor window that answers it (the explorer, the note and its Dendron header) is drawn for the video.

```bash
node ad/make-ad.mjs             # full render (about 2 minutes, needs ffmpeg and Google Chrome)
node ad/make-ad.mjs --preview   # quick half-size render
node ad/make-ad.mjs --part 2    # one part only (1 to 6; 4 is the editor scene, 5 the AI assistant scene, 6 the notes scene)
```

The script checks each step (shape drawn, arrow attached, label created) and stops with a message if the app stops behaving the way the storyboard expects.

## Code map

- `src/editor/sketch.ts`: the hand-drawn line maths (double strokes, bowing, hachure) in 3D.
- `src/editor/shapes.ts`: geometry, outlines, hatching and ray tests for each solid.
- `src/editor/renderer.ts`: Three.js scene, orbit camera, grid, PNG export.
- `src/editor/interaction.ts`: tools, selection handles, text editing, keyboard and clipboard.
- `src/editor/editor.ts`: the store (elements, undo/redo, actions).
- `src/editor/doc.ts`: the tree of drawings in a file (paths, parents, copying and cleaning up nested drawings).
- `src/editor/notes.ts`: the note name a shape gets from where it sits in the file.
- `src/editor/tasks.ts`: tasks on shapes, and the counts a cube shows for what is inside it.
- `src/host.ts`: loading and saving for each host (web page, editor extension, sandboxed page).
- `src/ui/`: React toolbar, panels, menus and dialogs (`Nav.tsx` has the breadcrumb, tree and lookup).
- `extension/`: the VS Code / Cursor custom editor that wraps the web bundle (`notes.ts` finds the Dendron vault and writes new notes; `ticktick.ts` keeps tasks and a TickTick list in step).

## Not built yet

Live collaboration, frames, embeds and links, element locking, flipping, SVG export, and touch gestures (pinch, two-finger orbit).
