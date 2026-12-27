import { IconCopy, IconDownload, IconX } from '@tabler/icons-react';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Editor } from '../editor/editor';
import { analyticsOn } from '../analytics';
import { type Host, makeShareLink } from '../host';
import { MOD } from './Chrome';
import { Lookup } from './Nav';

function Dialog({ title, small, onClose, children }: { title: string; small?: boolean; onClose: () => void; children: ReactNode }) {
  return (
    <div className="cd-backdrop" onPointerDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`cd-island cd-dialog ${small ? 'small' : ''}`} role="dialog" aria-label={title}>
        <h2>
          {title}
          <button className="cd-btn" title="Close" onClick={onClose}><IconX /></button>
        </h2>
        {children}
      </div>
    </div>
  );
}

function dataUrlToBlob(url: string): Blob {
  const [head, body] = url.split(',');
  const mime = /:(.*?);/.exec(head)?.[1] ?? 'image/png';
  const bin = atob(body);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

const K = ({ children }: { children: ReactNode }) => <kbd>{children}</kbd>;

function Help({ ed }: { ed: Editor }) {
  const rows = (items: [string, string][]) => items.map(([a, b]) => <div key={a}><span>{a}</span><K>{b}</K></div>);
  return (
    <Dialog title="Help and shortcuts" onClose={() => ed.setState({ dialog: null })}>
      <div className="cd-keys">
        <h4>Moving around</h4>
        {rows([
          ['Orbit', 'Right-drag / Alt + scroll'],
          ['Pan', 'Scroll / Space + drag / H'],
          ['Zoom', `${MOD} + scroll / pinch`],
          ['Zoom to fit', 'Shift + 1'],
          ['Zoom to selection', 'Shift + 2'],
          ['Reset view', 'Home'],
          ['Look along an axis', 'Click the compass'],
          ['Show or hide grid', `${MOD} + '`],
        ])}
        <h4>Drawings inside drawings</h4>
        {rows([
          ['Look up or create a drawing', `${MOD} + L`],
          ['Go inside a cube', 'Double-click / Enter'],
          ['Up one level', `${MOD} + Shift + ↑`],
          ['Shrink the top drawing into a cube', `${MOD} + Shift + ↑ at the top`],
          ['Into the selected cube', `${MOD} + Shift + ↓`],
          ['New cube with a drawing inside', 'N'],
          ['Make a level in lookup', 'Type a dot: a.b.c'],
        ])}
        {ed.canNote && (
          <>
            <h4>Notes</h4>
            {rows([
              ['Open a shape\'s note, or make it', `${MOD} + click`],
              ['Named after', 'file.drawing.label'],
              ['Forget a note', 'Right-click the shape'],
            ])}
          </>
        )}
        <h4>Tools</h4>
        {rows([
          ['Selection', 'V or 1'], ['Flat 2D or solid 3D shapes', 'F'], ['Box / rectangle', 'R or 2'], ['Diamond', 'D or 3'], ['Sphere / ellipse', 'O or 4'],
          ['Arrow', 'A or 5'], ['Line', 'L or 6'], ['Draw', 'P or 7'], ['Text', 'T or 8'],
          ['Insert image', '9'], ['Eraser', 'E or 0'], ['Cylinder', 'C'], ['Laser pointer', 'K'],
          ['Hand', 'H'], ['Keep tool active', 'Q'],
        ])}
        <h4>Drawing</h4>
        {rows([
          ['Draw on a shape', 'Start on one of its faces'],
          ['Attach an arrow', 'Start or end on a shape'],
          ['Equal sides', 'Shift while dragging'],
          ['Draw from the centre', 'Alt while dragging'],
          ['Several line points', 'Click, click, then Enter'],
          ['Label a shape or arrow', 'Double-click / Enter'],
          ['Finish editing text', `Esc / ${MOD} + Enter`],
        ])}
        <h4>Editing</h4>
        {rows([
          ['Move along the ground', 'Drag'],
          ['Stack on another shape', 'Drag onto it'],
          ['Snap beside or in line with shapes', 'Drag near them'],
          ['Move without snapping', `Hold ${MOD}`],
          ['Snap to objects on / off', 'Alt + S'],
          ['Lift up or down', 'Shift + drag / ▲▼ handle'],
          ['Resize one side', 'Drag a face dot'],
          ['Scale', 'Drag a corner'],
          ['Rotate (15° steps: Shift)', 'Drag a coloured dot'],
          ['Duplicate', `${MOD} + D / Alt + drag`],
          ['Nudge', 'Arrow keys (Shift: 10)'],
          ['Nudge up or down', 'PageUp / PageDown'],
          ['Delete', 'Delete / Backspace'],
          ['Group / ungroup', `${MOD} + G / ${MOD} + Shift + G`],
          ['Select all', `${MOD} + A`],
          ['Copy / cut / paste', `${MOD} + C / X / V`],
          ['Undo / redo', `${MOD} + Z / ${MOD} + Shift + Z`],
          ['Light or dark mode', 'Alt + Shift + D'],
        ])}
      </div>
      {analyticsOn() && (
        <p style={{ margin: '16px 0 0', color: 'var(--muted)', fontSize: 12 }}>
          This site counts visits and which tools get used, anonymously and without cookies (GoatCounter). Your drawings never leave your browser.
        </p>
      )}
    </Dialog>
  );
}

function Export({ ed, host }: { ed: Editor; host: Host }) {
  const [bg, setBg] = useState(true);
  const [grid, setGrid] = useState(false);
  const [scale, setScale] = useState(2);
  const [note, setNote] = useState('');
  const url = useMemo(() => ed.renderer?.exportPNG({ scale, background: bg, grid }) ?? '', [ed, bg, grid, scale]);
  const canCopy = typeof ClipboardItem !== 'undefined' && !!navigator.clipboard?.write;
  const save = async () => {
    ed.onUsage?.('export-image');
    const ok = await host.saveFile('cubidraw.png', dataUrlToBlob(url));
    setNote(ok ? '' : 'Could not save from here. Right-click the picture and choose "Save image as".');
    if (ok && host.kind === 'web') ed.setState({ dialog: null });
  };
  const copy = async () => {
    ed.onUsage?.('export-image');
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': dataUrlToBlob(url) })]);
      ed.toast('Image copied');
    } catch {
      setNote('Could not copy from here. Right-click the picture and choose "Copy image".');
    }
  };
  return (
    <Dialog title="Export image" onClose={() => ed.setState({ dialog: null })}>
      {url && <img className="cd-preview" src={url} alt="Preview of the exported picture" />}
      <div className="cd-opts">
        <label><input type="checkbox" checked={bg} onChange={(e) => setBg(e.target.checked)} /> Background</label>
        <label><input type="checkbox" checked={grid} onChange={(e) => setGrid(e.target.checked)} /> Grid</label>
        <span>Scale</span>
        {[1, 2, 3].map((n) => (
          <button key={n} className={`cd-choice ${scale === n ? 'active' : ''}`} onClick={() => setScale(n)}>{n}×</button>
        ))}
      </div>
      <p style={{ margin: '12px 0 0', color: 'var(--muted)' }}>{note || 'The picture shows the scene from the current camera angle.'}</p>
      <div className="cd-actions">
        {canCopy && <button className="cd-pill" onClick={copy}><IconCopy /> Copy to clipboard</button>}
        {host.canSaveFiles() && <button className="cd-pill primary" onClick={save}><IconDownload /> Save PNG</button>}
      </div>
    </Dialog>
  );
}

function Share({ ed, host }: { ed: Editor; host: Host }) {
  const [link, setLink] = useState('');
  useEffect(() => {
    if (!host.canShareLink) return;
    let live = true;
    void makeShareLink(ed.serialize()).then((l) => { if (live) setLink(l); });
    return () => { live = false; };
  }, [ed, host]);
  const copyText = async (text: string, done: string) => {
    try {
      await navigator.clipboard.writeText(text);
      ed.toast(done);
    } catch {
      ed.toast('Could not copy from here');
    }
  };
  const close = () => ed.setState({ dialog: null });
  if (host.canShareLink) {
    return (
      <Dialog title="Share this drawing" small onClose={close}>
        <p>Anyone who opens this link gets their own copy of the drawing. Nothing is uploaded: the drawing travels inside the link itself.</p>
        <input className="cd-link" readOnly value={link || 'Making the link…'} onFocus={(e) => e.target.select()} aria-label="Link to this drawing" />
        {link.length > 60000 && <p style={{ marginTop: 10, color: 'var(--danger)' }}>This link is very long (pictures make it big) and some apps will cut it short. Saving to a file is safer.</p>}
        <div className="cd-actions">
          <button className="cd-pill" onClick={() => { close(); ed.saveSceneFile(); }}><IconDownload /> Save to file</button>
          <button className="cd-pill primary" disabled={!link} onClick={() => { ed.onUsage?.('share-link'); void copyText(link, 'Link copied'); }}><IconCopy /> Copy link</button>
        </div>
      </Dialog>
    );
  }
  return (
    <Dialog title="Share this drawing" small onClose={close}>
      <p>To share the app itself, use the Share button of the page it is hosted on. To send someone this drawing, copy it and have them paste it into their own canvas ({MOD} + V), or save it as a file they can open from the menu.</p>
      <div className="cd-actions">
        {host.canSaveFiles() && <button className="cd-pill" onClick={() => { close(); ed.saveSceneFile(); }}><IconDownload /> Save to file</button>}
        <button className="cd-pill primary" onClick={() => copyText(JSON.stringify(ed.serialize()), 'Drawing copied. Paste it into another canvas')}><IconCopy /> Copy drawing</button>
      </div>
    </Dialog>
  );
}

export function Dialogs({ ed, host }: { ed: Editor; host: Host }) {
  const req = ed.confirmRequest;
  if (req) {
    return (
      <Dialog title={req.title} small onClose={() => ed.closeConfirm(false)}>
        <p>{req.message}</p>
        <div className="cd-actions">
          <button className="cd-pill" onClick={() => ed.closeConfirm(false)}>Cancel</button>
          <button className="cd-pill danger" onClick={() => ed.closeConfirm(true)}>{req.confirmLabel}</button>
        </div>
      </Dialog>
    );
  }
  switch (ed.state.dialog) {
    case 'help': return <Help ed={ed} />;
    case 'export': return <Export ed={ed} host={host} />;
    case 'share': return <Share ed={ed} host={host} />;
    case 'lookup': return <Lookup ed={ed} />;
    default: return null;
  }
}
