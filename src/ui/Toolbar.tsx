import {
  IconArrowNarrowRight, IconBooks, IconCircle, IconCube, IconCylinder, IconDiamond, IconEraser, IconHandStop, IconLine,
  IconLock, IconLockOpen, IconOctahedron, IconPencil, IconPhoto, IconPointer, IconPointerBolt, IconShare, IconSphere,
  IconPackage, IconSquare, IconTriangleSquareCircle, IconTypography,
} from '@tabler/icons-react';
import { useState, type ReactNode } from 'react';
import type { Editor } from '../editor/editor';
import { type ToolType, isPortal } from '../editor/types';
import type { Host } from '../host';
import { MainMenu } from './Chrome';
import { NavBar } from './Nav';

/** Keep keyboard focus on the canvas when toolbar buttons are clicked. */
export const noFocus = (e: React.MouseEvent) => e.preventDefault();

interface ToolDef { tool: ToolType; icon: ReactNode; label: string; keys: string; badge?: string }
const BEFORE: ToolDef[] = [
  { tool: 'hand', icon: <IconHandStop />, label: 'Hand (pan)', keys: 'H' },
  { tool: 'selection', icon: <IconPointer />, label: 'Selection', keys: 'V or 1', badge: '1' },
];
const SOLIDS: ToolDef[] = [
  { tool: 'box', icon: <IconCube />, label: 'Box', keys: 'R or 2', badge: '2' },
  { tool: 'diamond', icon: <IconOctahedron />, label: 'Diamond', keys: 'D or 3', badge: '3' },
  { tool: 'ellipsoid', icon: <IconSphere />, label: 'Sphere', keys: 'O or 4', badge: '4' },
];
const FLATS: ToolDef[] = [
  { tool: 'rectangle', icon: <IconSquare />, label: 'Rectangle', keys: 'R or 2', badge: '2' },
  { tool: 'rhombus', icon: <IconDiamond />, label: 'Diamond', keys: 'D or 3', badge: '3' },
  { tool: 'ellipse', icon: <IconCircle />, label: 'Ellipse', keys: 'O or 4', badge: '4' },
];
const AFTER: ToolDef[] = [
  { tool: 'arrow', icon: <IconArrowNarrowRight />, label: 'Arrow', keys: 'A or 5', badge: '5' },
  { tool: 'line', icon: <IconLine />, label: 'Line', keys: 'L or 6', badge: '6' },
  { tool: 'freedraw', icon: <IconPencil />, label: 'Draw', keys: 'P or 7', badge: '7' },
  { tool: 'text', icon: <IconTypography />, label: 'Text', keys: 'T or 8', badge: '8' },
  { tool: 'image', icon: <IconPhoto />, label: 'Insert image', keys: '9', badge: '9' },
  { tool: 'eraser', icon: <IconEraser />, label: 'Eraser', keys: 'E or 0', badge: '0' },
];

function hintFor(ed: Editor): string {
  const s = ed.state;
  if (s.multiPoint) return 'Click to add points. Press Enter or Escape, or double-click, to finish';
  switch (s.tool) {
    case 'box': case 'diamond': case 'ellipsoid': case 'cylinder':
      return 'Drag on the ground or on any face of a shape. Shift for equal sides, Alt to draw from the centre';
    case 'rectangle': case 'rhombus': case 'ellipse':
      return 'Drag a flat shape onto the ground or onto any face. Shift for equal sides. Rotate it afterwards to stand it up';
    case 'arrow':
      return 'Point at a shape until it lights up, then drag to another shape: the arrow stays attached to both';
    case 'line':
      return 'Drag for a single line, or click to place several points. Corners, edges and centres of faces catch the line';
    case 'freedraw': return 'Draw on the ground or straight onto a shape';
    case 'text': return 'Click to place text, or click a shape to label it';
    case 'eraser': return 'Drag across things to erase them';
    case 'laser': return 'Drag to point at things. Nothing is drawn';
    case 'portal': return 'Drag out a cube that holds its own drawing. Double-click it afterwards to go inside';
    case 'hand': return 'Drag to pan. Right-drag or Alt + scroll to orbit';
    default:
      if (ed.selected.length === 1 && isPortal(ed.selected[0])) return 'This cube holds a drawing. Double-click it, or press Enter, to go inside';
      if (s.selectedIds.length) return 'Drag to move: it snaps beside other shapes and climbs on top of them. Shift-drag lifts. Hold Ctrl/Cmd to move freely';
      return 'Right-drag or Alt + scroll to orbit. Scroll to pan. Ctrl/Cmd + scroll or pinch to zoom';
  }
}

export function TopBar({ ed, host }: { ed: Editor; host: Host }) {
  const s = ed.state;
  const [more, setMore] = useState(false);
  const pick = (tool: ToolType) => {
    setMore(false);
    ed.setTool(tool);
  };
  const button = (t: ToolDef) => (
    <button
      key={t.tool}
      className={`cd-btn ${s.tool === t.tool ? 'active' : ''}`}
      title={`${t.label} (${t.keys})`}
      aria-label={t.label}
      onMouseDown={noFocus}
      onClick={() => pick(t.tool)}
    >
      {t.icon}
      {t.badge && <span className="cd-key">{t.badge}</span>}
    </button>
  );
  return (
    <div className="cd-top">
      <div className="cd-top-left">
        <MainMenu ed={ed} host={host} />
        <NavBar ed={ed} />
      </div>
      <div className="cd-top-mid">
        <div className="cd-island cd-toolbar">
          <button
            className={`cd-btn ${s.toolLocked ? 'active' : ''}`}
            title="Keep the chosen tool active after drawing (Q)"
            onMouseDown={noFocus}
            onClick={() => ed.setState({ toolLocked: !s.toolLocked })}
          >
            {s.toolLocked ? <IconLock /> : <IconLockOpen />}
          </button>
          <div className="cd-divider" />
          {BEFORE.map(button)}
          <div className="cd-seg" role="group" aria-label="Draw flat or solid shapes" title="Draw flat 2D shapes or solid 3D shapes (F)">
            <button className={s.flatMode ? 'active' : ''} onMouseDown={noFocus} onClick={() => ed.setFlatMode(true)}>2D</button>
            <button className={s.flatMode ? '' : 'active'} onMouseDown={noFocus} onClick={() => ed.setFlatMode(false)}>3D</button>
          </div>
          {(s.flatMode ? FLATS : SOLIDS).map(button)}
          {AFTER.map(button)}
          <div className="cd-divider" />
          <div className="cd-more">
            <button
              className={`cd-btn ${more || s.tool === 'cylinder' || s.tool === 'laser' || s.tool === 'portal' ? 'active' : ''}`}
              title="More tools"
              onMouseDown={noFocus}
              onClick={() => setMore(!more)}
            >
              {s.tool === 'cylinder' ? <IconCylinder /> : s.tool === 'laser' ? <IconPointerBolt /> : s.tool === 'portal' ? <IconPackage /> : <IconTriangleSquareCircle />}
            </button>
            {more && (
              <div className="cd-island cd-popover">
                <button className="cd-item" onMouseDown={noFocus} onClick={() => pick('cylinder')}>
                  <IconCylinder /> Cylinder <span className="cd-short">C</span>
                </button>
                <button className="cd-item" onMouseDown={noFocus} onClick={() => pick('portal')}>
                  <IconPackage /> Cube with a drawing inside <span className="cd-short">N</span>
                </button>
                <button className="cd-item" onMouseDown={noFocus} onClick={() => pick('laser')}>
                  <IconPointerBolt /> Laser pointer <span className="cd-short">K</span>
                </button>
              </div>
            )}
          </div>
        </div>
        <div className="cd-hint">{hintFor(ed)}</div>
      </div>
      <div className="cd-top-right">
        {host.kind !== 'vscode' && (
          <button className="cd-pill primary" onMouseDown={noFocus} onClick={() => ed.setState({ dialog: 'share' })}>
            <IconShare /> <span>Share</span>
          </button>
        )}
        <button
          className={`cd-pill ${s.libraryOpen ? 'active' : ''}`}
          onMouseDown={noFocus}
          onClick={() => ed.setState({ libraryOpen: !s.libraryOpen })}
        >
          <IconBooks /> <span>Library</span>
        </button>
      </div>
    </div>
  );
}
