import {
  IconArrowBackUp, IconArrowForwardUp, IconBooks, IconClipboard, IconCopy, IconDeviceFloppy, IconFocusCentered,
  IconFolderOpen, IconGridDots, IconHelp, IconHome, IconMagnet, IconMenu2, IconMinus, IconMoon, IconPhotoDown,
  IconPlus, IconScissors, IconStack2, IconStackPop, IconSun, IconTarget, IconTrash, IconX, IconBoxMultiple, IconZoomScan,
  IconArrowUp, IconBinaryTree, IconDoorEnter, IconNote, IconNoteOff, IconPackage, IconSearch,
} from '@tabler/icons-react';
import { useEffect, useRef } from 'react';
import { APP_NAME, AXIS_COLORS, CANVAS_COLORS, MAC } from '../editor/constants';
import type { Editor } from '../editor/editor';
import { isPortal, isShape } from '../editor/types';
import type { Host } from '../host';
import { noFocus } from './Toolbar';

export const MOD = MAC ? '⌘' : 'Ctrl';

export async function copySelection(ed: Editor) {
  const json = ed.copy();
  if (!json) return;
  try { await navigator.clipboard.writeText(json); } catch { /* the in-app clipboard still has it */ }
}

export async function pasteClipboard(ed: Editor) {
  let text: string | null = null;
  try { text = await navigator.clipboard.readText(); } catch { text = null; }
  ed.paste(text || null);
}

export function resetCanvas(ed: Editor) {
  ed.setState({ menuOpen: false, contextMenu: null });
  ed.confirm({
    title: 'Clear the canvas?',
    message: 'This removes everything from the drawing. You can still undo it.',
    confirmLabel: 'Clear canvas',
    onConfirm: () => ed.resetScene(),
  });
}

export function MainMenu({ ed, host }: { ed: Editor; host: Host }) {
  const s = ed.state;
  const close = () => ed.setState({ menuOpen: false });
  const run = (fn: () => void) => () => { close(); fn(); };
  return (
    <div className="cd-menu-wrap">
      <button className={`cd-btn soft ${s.menuOpen ? 'active' : ''}`} style={{ width: 36, height: 36 }} title="Menu" onMouseDown={noFocus} onClick={() => ed.setState({ menuOpen: !s.menuOpen, contextMenu: null })}>
        <IconMenu2 />
      </button>
      {s.menuOpen && (
        <div className="cd-island cd-menu">
          {host.kind !== 'vscode' && (
            <button className="cd-item" onClick={run(() => ed.openScenePicker())}>
              <IconFolderOpen /> Open <span className="cd-short">{MOD}+O</span>
            </button>
          )}
          {host.canSaveFiles() && (
            <button className="cd-item" onClick={run(() => ed.saveSceneFile())}>
              <IconDeviceFloppy /> {host.kind === 'vscode' ? 'Save a copy' : 'Save to file'}
              {host.kind !== 'vscode' && <span className="cd-short">{MOD}+S</span>}
            </button>
          )}
          <button className="cd-item" onClick={run(() => ed.setState({ dialog: 'export' }))}>
            <IconPhotoDown /> Export image <span className="cd-short">{MOD}+Shift+E</span>
          </button>
          <button className="cd-item" onClick={run(() => ed.runCommand('lookup'))}>
            <IconSearch /> Look up a drawing <span className="cd-short">{MOD}+L</span>
          </button>
          <button className="cd-item" onClick={run(() => ed.setState({ treeOpen: !s.treeOpen }))}>
            <IconBinaryTree /> {s.treeOpen ? 'Hide the list of drawings' : 'Show all drawings'}
          </button>
          <button className="cd-item" onClick={run(() => ed.setState({ dialog: 'help' }))}>
            <IconHelp /> Help and shortcuts <span className="cd-short">?</span>
          </button>
          <button className="cd-item danger" onClick={() => resetCanvas(ed)}>
            <IconTrash /> Reset the canvas
          </button>
          <div className="cd-sep" />
          <button className="cd-item" onClick={run(() => ed.renderer?.zoomToFit())}>
            <IconZoomScan /> Zoom to fit <span className="cd-short">Shift+1</span>
          </button>
          <button className="cd-item" onClick={run(() => ed.renderer?.resetView())}>
            <IconHome /> Reset view <span className="cd-short">Home</span>
          </button>
          <button className="cd-item" onClick={() => ed.setState({ gridOn: !s.gridOn })}>
            <IconGridDots /> {s.gridOn ? 'Hide grid' : 'Show grid'} <span className="cd-short">{MOD}+'</span>
          </button>
          <button className="cd-item" onClick={() => ed.setState({ objectSnap: !s.objectSnap })}>
            <IconTarget /> {s.objectSnap ? 'Snapping to objects: on' : 'Snap to objects'} <span className="cd-short">Alt+S</span>
          </button>
          <button className="cd-item" onClick={() => ed.setState({ snapOn: !s.snapOn })}>
            <IconMagnet /> {s.snapOn ? 'Snapping to grid: on' : 'Snap to grid'}
          </button>
          <button className="cd-item" onClick={() => ed.toggleTheme()}>
            {s.theme === 'dark' ? <IconSun /> : <IconMoon />} {s.theme === 'dark' ? 'Light mode' : 'Dark mode'}
            <span className="cd-short">Alt+Shift+D</span>
          </button>
          <div className="cd-sep" />
          <div className="cd-label">Canvas background</div>
          <div className="cd-row" style={{ padding: '0 9px 6px' }}>
            {CANVAS_COLORS.map((c) => (
              <button key={c} className={`cd-swatch ${s.viewBackgroundColor === c ? 'active' : ''}`} style={{ background: c }} title={c} onClick={() => ed.setState({ viewBackgroundColor: c })} />
            ))}
          </div>
          <div className="cd-label" style={{ marginBottom: 2 }}>{APP_NAME}, a 3D sketching whiteboard</div>
        </div>
      )}
    </div>
  );
}

export function Footer({ ed }: { ed: Editor }) {
  const r = ed.renderer;
  const zoom = ed.state.zoom;
  return (
    <div className="cd-footer">
      <div className="cd-island cd-group">
        <button className="cd-btn" title={`Zoom out (${MOD} + -)`} onMouseDown={noFocus} onClick={() => r?.setZoom(zoom / 1.2)}><IconMinus /></button>
        <button className="cd-zoom" title="Reset zoom" onMouseDown={noFocus} onClick={() => r?.setZoom(1)}>{Math.round(zoom * 100)}%</button>
        <button className="cd-btn" title={`Zoom in (${MOD} + +)`} onMouseDown={noFocus} onClick={() => r?.setZoom(zoom * 1.2)}><IconPlus /></button>
      </div>
      <div className="cd-island cd-group">
        <button className="cd-btn" title={`Undo (${MOD} + Z)`} disabled={!ed.canUndo} onMouseDown={noFocus} onClick={() => ed.undo()}><IconArrowBackUp /></button>
        <button className="cd-btn" title={`Redo (${MOD} + Shift + Z)`} disabled={!ed.canRedo} onMouseDown={noFocus} onClick={() => ed.redo()}><IconArrowForwardUp /></button>
      </div>
    </div>
  );
}

/** Small compass in the corner: shows which way the axes point, drag to orbit, click an axis to look along it. */
export function Gizmo({ ed }: { ed: Editor }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const r = ed.renderer;
    const svg = ref.current;
    if (!r || !svg) return;
    const draw = () => {
      const m = r.camera.matrixWorldInverse.elements;
      const dark = ed.state.theme === 'dark';
      const C = 46, R = 30;
      const items: { x: number; y: number; z: number; html: string }[] = [];
      const names = ['x', 'y', 'z'];
      for (let i = 0; i < 3; i++) {
        const vx = m[i * 4], vy = m[i * 4 + 1], vz = m[i * 4 + 2];
        for (const sign of [1, -1]) {
          const x = C + vx * R * sign, y = C - vy * R * sign;
          const col = AXIS_COLORS[i];
          const view = `${sign > 0 ? '+' : '-'}${names[i]}`;
          let html = '';
          if (sign > 0) {
            html += `<line x1="${C}" y1="${C}" x2="${x}" y2="${y}" stroke="${col}" stroke-width="2" stroke-linecap="round"/>`;
            html += `<circle class="nub" data-view="${view}" cx="${x}" cy="${y}" r="8.5" fill="${col}"/>`;
            html += `<text x="${x}" y="${y + 3.5}" text-anchor="middle" fill="#fff">${names[i].toUpperCase()}</text>`;
          } else {
            html += `<circle class="nub" data-view="${view}" cx="${x}" cy="${y}" r="6.5" fill="${dark ? '#232329' : '#ffffff'}" stroke="${col}" stroke-width="1.6" opacity="0.85"/>`;
          }
          items.push({ x, y, z: vz * sign, html });
        }
      }
      items.sort((a, b) => a.z - b.z);
      svg.innerHTML = items.map((i) => i.html).join('');
    };
    r.frameCallbacks.add(draw);
    draw();

    let start: { x: number; y: number; view: string | null; moved: boolean } | null = null;
    const down = (e: PointerEvent) => {
      const view = (e.target as Element).getAttribute?.('data-view') ?? null;
      start = { x: e.clientX, y: e.clientY, view, moved: false };
      svg.setPointerCapture(e.pointerId);
      e.preventDefault();
    };
    const move = (e: PointerEvent) => {
      if (!start) return;
      const dx = e.clientX - start.x, dy = e.clientY - start.y;
      if (!start.moved && Math.hypot(dx, dy) < 3) return;
      start.moved = true;
      r.orbit(dx * 1.6, dy * 1.6);
      start.x = e.clientX;
      start.y = e.clientY;
    };
    const up = () => {
      const s = start;
      start = null;
      if (!s || s.moved || !s.view) return;
      const H = Math.PI / 2;
      const views: Record<string, [number, number]> = {
        '+x': [H, H], '-x': [-H, H], '+z': [0, H], '-z': [Math.PI, H], '+y': [r.cam.theta, 0.02], '-y': [r.cam.theta, Math.PI - 0.02],
      };
      const v = views[s.view];
      if (v) r.setView(v[0], v[1]);
    };
    svg.addEventListener('pointerdown', down);
    svg.addEventListener('pointermove', move);
    svg.addEventListener('pointerup', up);
    svg.addEventListener('pointercancel', up);
    return () => {
      r.frameCallbacks.delete(draw);
      svg.removeEventListener('pointerdown', down);
      svg.removeEventListener('pointermove', move);
      svg.removeEventListener('pointerup', up);
      svg.removeEventListener('pointercancel', up);
    };
  }, [ed]);
  return (
    <svg ref={ref} className="cd-gizmo" viewBox="0 0 92 92" role="img" aria-label="View direction. Drag to orbit, click an axis to look along it">
      <title>Drag to orbit. Click an axis to look along it</title>
    </svg>
  );
}

export function BottomRight({ ed }: { ed: Editor }) {
  return (
    <div className="cd-br">
      <Gizmo ed={ed} />
      <div className="cd-island cd-group">
        <button className="cd-btn" title="Reset view (Home)" onMouseDown={noFocus} onClick={() => ed.renderer?.resetView()}><IconHome /></button>
        <button className="cd-btn" title="Zoom to fit (Shift + 1)" onMouseDown={noFocus} onClick={() => ed.renderer?.zoomToFit()}><IconFocusCentered /></button>
        <button className="cd-btn" title="Help and shortcuts (?)" onMouseDown={noFocus} onClick={() => ed.setState({ dialog: 'help' })}><IconHelp /></button>
      </div>
    </div>
  );
}

export function Welcome() {
  return (
    <div className="cd-welcome">
      <svg width="74" height="74" viewBox="0 0 74 74" fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M37 7c9 4 17 9 26 14-8 6-17 10-26 15-9-5-17-9-26-15 9-5 17-10 26-14z" />
        <path d="M11 22c1 10 0 20 1 30 8 5 16 10 25 15 0-10 1-20 0-30M63 21c1 11 0 21-1 31-8 5-16 9-25 15" />
        <path d="M17 31l14 8M17 39l14 8M17 47l14 8" strokeWidth="1.3" opacity=".7" />
      </svg>
      <h1>{APP_NAME}</h1>
      <p>Pick a tool and start sketching in 3D</p>
      <table>
        <tbody>
          <tr><td>Orbit</td><td>right-drag, or Alt + scroll</td></tr>
          <tr><td>Pan</td><td>scroll, or Space + drag</td></tr>
          <tr><td>Zoom</td><td>{MOD} + scroll, or pinch</td></tr>
          <tr><td>Label a shape</td><td>double-click it</td></tr>
        </tbody>
      </table>
    </div>
  );
}

export function ContextMenu({ ed }: { ed: Editor }) {
  const c = ed.state.contextMenu;
  if (!c) return null;
  const sel = ed.selected;
  const close = () => ed.setState({ contextMenu: null });
  const run = (fn: () => void) => () => { close(); fn(); };
  const x = Math.min(c.x, window.innerWidth - 220), y = Math.min(c.y, window.innerHeight - (sel.length ? 330 : 220));
  return (
    <div className="cd-island cd-ctx" style={{ left: Math.max(4, x), top: Math.max(4, y) }} onContextMenu={(e) => e.preventDefault()}>
      {sel.length > 0 && (
        <>
          <button className="cd-item" onClick={run(() => { void copySelection(ed).then(() => ed.deleteSelected()); })}><IconScissors /> Cut <span className="cd-short">{MOD}+X</span></button>
          <button className="cd-item" onClick={run(() => void copySelection(ed))}><IconCopy /> Copy <span className="cd-short">{MOD}+C</span></button>
        </>
      )}
      <button className="cd-item" onClick={run(() => void pasteClipboard(ed))}><IconClipboard /> Paste <span className="cd-short">{MOD}+V</span></button>
      {sel.length > 0 ? (
        <>
          {sel.length === 1 && isPortal(sel[0]) && (
            <button className="cd-item" onClick={run(() => ed.goDown())}><IconDoorEnter /> Go inside <span className="cd-short">Enter</span></button>
          )}
          {sel.length === 1 && isShape(sel[0]) && ed.canNote && (
            <>
              <button className="cd-item" title={sel[0].note} onClick={run(() => ed.openNote(sel[0].id))}>
                <IconNote /> {sel[0].note ? 'Open its note' : 'Make a note for it'} <span className="cd-short">{MOD}+click</span>
              </button>
              {sel[0].note && <button className="cd-item" onClick={run(() => ed.forgetNote(sel[0].id))}><IconNoteOff /> Forget its note</button>}
            </>
          )}
          <button className="cd-item" onClick={run(() => ed.nestSelection())}><IconPackage /> Put inside a new cube</button>
          <button className="cd-item" onClick={run(() => ed.duplicateSelected())}><IconBoxMultiple /> Duplicate <span className="cd-short">{MOD}+D</span></button>
          {sel.length > 1 && <button className="cd-item" onClick={run(() => ed.groupSelected())}><IconStack2 /> Group <span className="cd-short">{MOD}+G</span></button>}
          {sel.some((e) => e.groupIds.length > 0) && <button className="cd-item" onClick={run(() => ed.ungroupSelected())}><IconStackPop /> Ungroup</button>}
          <button className="cd-item" onClick={run(() => ed.addSelectionToLibrary())}><IconBooks /> Add to library</button>
          <button className="cd-item" onClick={run(() => ed.renderer?.zoomToFit(ed.selected))}><IconZoomScan /> Zoom to selection <span className="cd-short">Shift+2</span></button>
          <div className="cd-sep" />
          <button className="cd-item danger" onClick={run(() => ed.deleteSelected())}><IconTrash /> Delete</button>
        </>
      ) : (
        <>
          <button className="cd-item" onClick={run(() => ed.selectAll())}><IconBoxMultiple /> Select all <span className="cd-short">{MOD}+A</span></button>
          <button className="cd-item" onClick={run(() => ed.goUp())}>
            {ed.isTop ? <IconPackage /> : <IconArrowUp />} {ed.isTop ? 'Shrink this drawing into a cube' : 'Up one level'}
          </button>
          <button className="cd-item" onClick={run(() => ed.runCommand('lookup'))}><IconSearch /> Look up a drawing <span className="cd-short">{MOD}+L</span></button>
          <div className="cd-sep" />
          <button className="cd-item" onClick={run(() => ed.setState({ gridOn: !ed.state.gridOn }))}><IconGridDots /> {ed.state.gridOn ? 'Hide grid' : 'Show grid'}</button>
          <button className="cd-item" onClick={run(() => ed.renderer?.zoomToFit())}><IconZoomScan /> Zoom to fit</button>
          <button className="cd-item" onClick={run(() => ed.renderer?.resetView())}><IconHome /> Reset view</button>
        </>
      )}
    </div>
  );
}

export function Library({ ed }: { ed: Editor }) {
  if (!ed.state.libraryOpen) return null;
  const hasSel = ed.state.selectedIds.length > 0;
  return (
    <div className="cd-island cd-library" onWheel={(e) => e.stopPropagation()}>
      <h3>
        Library
        <button className="cd-btn" style={{ width: 28, height: 28 }} title="Close" onClick={() => ed.setState({ libraryOpen: false })}><IconX /></button>
      </h3>
      <button className="cd-pill" disabled={!hasSel} onMouseDown={noFocus} onClick={() => ed.addSelectionToLibrary()}>
        <IconPlus /> Add selected shapes
      </button>
      {ed.library.length === 0 ? (
        <div className="cd-empty">Nothing here yet. Select something you drew and add it, then click it here any time to drop a copy into the scene.</div>
      ) : (
        <div className="cd-lib-grid">
          {ed.library.map((item) => (
            <div key={item.id} className="cd-lib-item" role="button" tabIndex={0} title="Add to the scene" onClick={() => ed.insertLibraryItem(item)} onKeyDown={(e) => { if (e.key === 'Enter') ed.insertLibraryItem(item); }}>
              <img src={item.thumb} alt={item.name} draggable={false} />
              <button className="cd-lib-x" title="Remove from library" onClick={(e) => { e.stopPropagation(); ed.removeLibraryItem(item.id); }}><IconX /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
