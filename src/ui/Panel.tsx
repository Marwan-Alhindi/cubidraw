import {
  IconAlignCenter, IconAlignLeft, IconAlignRight, IconBooks, IconCode, IconCopy, IconLayoutAlignCenter,
  IconLayoutAlignLeft, IconLayoutAlignRight, IconLetterCase, IconPencil, IconStack2, IconStackBack, IconStackFront,
  IconDoorEnter, IconRefresh, IconStackPop, IconTrash, IconX,
} from '@tabler/icons-react';
import { useEffect, useState, type ReactNode } from 'react';
import { Euler } from 'three';
import { BACKGROUND_COLORS, MORE_COLORS, STROKE_COLORS, parseHex } from '../editor/constants';
import type { Editor } from '../editor/editor';
import { qt } from '../editor/elements';
import { taskCount } from '../editor/tasks';
import {
  type Arrowhead, type El, type FillStyle, type FontFamily, type ImageEl, type ItemStyle, type LinearEl, type StrokeStyle,
  type TextAlign, type TextEl,
  hasPoints, isBoundText, isFlatType, isLinear, isPortal, isShape,
} from '../editor/types';
import { noFocus } from './Toolbar';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <div className="cd-sec-title">{title}</div>
      {children}
    </div>
  );
}

function Choice<T>({ value, options, onChange }: {
  value: T;
  options: { value: T; title: string; icon: ReactNode }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="cd-row">
      {options.map((o) => (
        <button
          key={String(o.value)}
          className={`cd-choice ${o.value === value ? 'active' : ''}`}
          title={o.title}
          onMouseDown={noFocus}
          onClick={() => onChange(o.value)}
        >
          {o.icon}
        </button>
      ))}
    </div>
  );
}

function Colors({ colors, value, onChange }: { colors: string[]; value: string; onChange: (c: string) => void }) {
  const [open, setOpen] = useState(false);
  const [hex, setHex] = useState(value);
  useEffect(() => setHex(value), [value]);
  const swatch = (c: string, key: string, extra?: () => void) => (
    <button
      key={key}
      className={`cd-swatch ${c === 'transparent' ? 'none' : ''} ${c === value && !extra ? 'active' : ''}`}
      style={c === 'transparent' ? undefined : { background: c }}
      title={c}
      onMouseDown={noFocus}
      onClick={extra ?? (() => onChange(c))}
    />
  );
  return (
    <div className="cd-colors">
      <div className="cd-row">
        {colors.map((c) => swatch(c, c))}
        <div className="cd-swatch-sep" />
        {swatch(value, 'current', () => setOpen(!open))}
      </div>
      {open && (
        <div className="cd-color-pop">
          {MORE_COLORS.map((c) => swatch(c, `m${c}`))}
          <input
            value={hex}
            spellCheck={false}
            aria-label="Hex colour"
            onChange={(e) => {
              setHex(e.target.value);
              const v = e.target.value.trim();
              if (parseHex(v)) onChange(v.startsWith('#') ? v : `#${v}`);
            }}
          />
        </div>
      )}
    </div>
  );
}

function Num({ value, onCommit, label }: { value: number; onCommit: (v: number) => void; label: string }) {
  const shown = String(Math.round(value * 10) / 10);
  const [text, setText] = useState(shown);
  useEffect(() => setText(shown), [shown]);
  const commit = () => {
    const v = parseFloat(text);
    if (Number.isFinite(v) && v !== Math.round(value * 10) / 10) onCommit(v);
    else setText(shown);
  };
  return (
    <input
      className="cd-num"
      value={text}
      aria-label={label}
      inputMode="decimal"
      onChange={(e) => setText(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === 'Enter') (e.target as HTMLInputElement).blur();
      }}
    />
  );
}

/** The name of the drawing a cube holds; editing it renames the drawing. */
function CubeName({ ed, sceneId }: { ed: Editor; sceneId: string }) {
  const name = ed.doc.scenes[sceneId]?.name ?? '';
  const [text, setText] = useState(name);
  useEffect(() => setText(name), [name]);
  return (
    <input
      className="cd-num"
      style={{ height: 29, fontFamily: 'inherit', fontSize: 13 }}
      value={text}
      aria-label="Name of the drawing inside"
      spellCheck={false}
      onChange={(e) => setText(e.target.value)}
      onBlur={() => { if (text.trim() && text !== name) ed.renameScene(sceneId, text); else setText(name); }}
      onKeyDown={(e) => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur(); }}
    />
  );
}

/** A task's title: text until it is clicked, then a field. */
function TaskTitle({ value, onCommit }: { value: string; onCommit: (text: string) => void }) {
  const [text, setText] = useState(value);
  useEffect(() => setText(value), [value]);
  return (
    <input
      className="cd-task-title"
      value={text}
      title={value}
      aria-label="Task"
      spellCheck={false}
      onChange={(e) => setText(e.target.value)}
      onBlur={() => { const t = text.replace(/\s+/g, ' ').trim(); if (t && t !== value) onCommit(t); else setText(value); }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') (e.target as HTMLInputElement).blur();
        if (e.key === 'Escape') { setText(value); requestAnimationFrame(() => (e.target as HTMLInputElement).blur()); }
      }}
    />
  );
}

/** The things to do that belong to one shape. A cube also counts what is inside it. */
function Tasks({ ed, el }: { ed: Editor; el: El }) {
  const [text, setText] = useState('');
  useEffect(() => setText(''), [el.id]);
  const tasks = el.tasks ?? [];
  const count = taskCount(ed.doc, el);
  const inside = count.total - tasks.length;
  const add = () => { ed.addTask(el.id, text); setText(''); };
  return (
    <Section title={count.total ? `Tasks  ${count.done}/${count.total}` : 'Tasks'}>
      <div className="cd-tasks">
        {tasks.map((t) => (
          <div key={t.id} className={`cd-task ${t.done ? 'done' : ''}`}>
            <input type="checkbox" checked={t.done} aria-label={t.done ? 'Done' : 'Not done'} onChange={() => ed.setTask(el.id, t.id, { done: !t.done })} />
            <TaskTitle value={t.title} onCommit={(title) => ed.setTask(el.id, t.id, { title })} />
            <button title="Remove this task" onMouseDown={noFocus} onClick={() => ed.removeTask(el.id, t.id)}><IconX /></button>
          </div>
        ))}
        {inside > 0 && <div className="cd-task-more">{tasks.length ? 'and ' : ''}{inside} inside this cube</div>}
        <input
          className="cd-num cd-task-new"
          value={text}
          placeholder="Add a task"
          aria-label="New task"
          spellCheck={false}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') add(); }}
        />
        {ed.onSyncTasks && (
          <>
            <button className="cd-task-sync" disabled={ed.sync.busy} onMouseDown={noFocus} onClick={() => ed.onSyncTasks?.()}>
              <IconRefresh /> {ed.sync.busy ? 'Syncing' : ed.sync.connected ? 'Sync with TickTick' : 'Connect TickTick'}
            </button>
            {ed.sync.note && <div className="cd-task-more">{ed.sync.note}</div>}
          </>
        )}
      </div>
    </Section>
  );
}

const sv = (children: ReactNode) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);
const ICON = {
  hachure: sv(<><rect x="3" y="3" width="14" height="14" rx="2" /><path d="M4 12 12 4M5.5 16 16 5.5M10 16.5 16.5 10" /></>),
  cross: sv(<><rect x="3" y="3" width="14" height="14" rx="2" /><path d="M4 12 12 4M5.5 16 16 5.5M10 16.5 16.5 10M8 4l8 8M4 8l8 8M4.5 14l2 2" /></>),
  solid: sv(<rect x="3" y="3" width="14" height="14" rx="2" fill="currentColor" />),
  w1: sv(<path d="M4 10h12" strokeWidth="1.25" />),
  w2: sv(<path d="M4 10h12" strokeWidth="2.75" />),
  w4: sv(<path d="M4 10h12" strokeWidth="4.5" />),
  sSolid: sv(<path d="M3 10h14" />),
  sDashed: sv(<path d="M3 10h14" strokeDasharray="3.5 3" />),
  sDotted: sv(<path d="M3 10h14" strokeDasharray="0.5 3.2" strokeWidth="2" />),
  r0: sv(<path d="M3 13c4-8 10-8 14 0" />),
  r1: sv(<path d="M3 12c2-6 4 3 6-2s4-6 8 1M3.5 13c3-5 3 2 6-1s4-6 7 0" strokeWidth="1.1" />),
  r2: sv(<path d="M3 12c1-7 3 5 5-2s2 6 4-1 3-3 5 2M3 14c2-8 2 4 5-3s3 7 5-1 2 0 4 1" strokeWidth="1.1" />),
  sharp: sv(<path d="M4 16V4h12" />),
  round: sv(<path d="M4 16v-6a6 6 0 0 1 6-6h6" />),
  hNone: sv(<path d="M3 10h14" />),
  hArrow: sv(<path d="M3 10h14M12 6l5 4-5 4" />),
  hTri: sv(<><path d="M3 10h9" /><path d="M11.5 6.5 17 10l-5.5 3.5z" fill="currentColor" /></>),
  hBar: sv(<path d="M3 10h13M16 5.5v9" />),
  hDot: sv(<><path d="M3 10h10" /><circle cx="14.5" cy="10" r="2.5" fill="currentColor" /></>),
  cam: sv(<><circle cx="10" cy="10" r="3" /><path d="M2.5 10s3-5.5 7.5-5.5S17.5 10 17.5 10s-3 5.5-7.5 5.5S2.5 10 2.5 10z" /></>),
  pin: sv(<><rect x="4" y="5" width="12" height="9" rx="1.5" transform="skewX(-12)" /><path d="M10 14v3" /></>),
};

const HEADS: { value: Arrowhead; title: string; icon: ReactNode }[] = [
  { value: null, title: 'None', icon: ICON.hNone },
  { value: 'arrow', title: 'Arrow', icon: ICON.hArrow },
  { value: 'triangle', title: 'Triangle', icon: ICON.hTri },
  { value: 'bar', title: 'Bar', icon: ICON.hBar },
  { value: 'dot', title: 'Dot', icon: ICON.hDot },
];
const flip = (n: ReactNode) => <span style={{ display: 'inline-flex', transform: 'scaleX(-1)' }}>{n}</span>;

export function Panel({ ed }: { ed: Editor }) {
  const s = ed.state;
  const sel = ed.selected;
  const drawing = s.tool !== 'selection' && s.tool !== 'hand' && s.tool !== 'eraser' && s.tool !== 'laser' && s.tool !== 'image';
  if (!sel.length && !drawing) return null;
  if (s.editingTextId) return null;

  // What kinds of thing are we styling: the selection, or whatever the active tool will make.
  const kinds = new Set<string>(sel.length ? sel.map((e) => e.type) : [s.tool]);
  const labels = sel.length ? ed.elements.filter((e) => e.type === 'text' && e.containerId && s.selectedIds.includes(e.containerId)) : [];
  const any = (...t: string[]) => t.some((x) => kinds.has(x));
  const shapes = any('box', 'diamond', 'ellipsoid', 'cylinder', 'rectangle', 'rhombus', 'ellipse');
  const lines = any('arrow', 'line');
  const text = any('text') || labels.length > 0;
  const first: El | undefined = sel[0];
  const firstText = (sel.find((e) => e.type === 'text') ?? labels[0]) as TextEl | undefined;
  const firstArrow = sel.find((e) => e.type === 'arrow') as LinearEl | undefined;
  const flat = sel.filter((e) => (e.type === 'text' || e.type === 'image') && !isBoundText(e)) as (TextEl | ImageEl)[];

  const val = <K extends keyof ItemStyle>(key: K): ItemStyle[K] => {
    const src = (key === 'fontFamily' || key === 'fontSize' || key === 'textAlign' ? firstText : key === 'startArrowhead' || key === 'endArrowhead' ? firstArrow : first) as unknown as Record<string, unknown> | undefined;
    return src && key in src ? (src[key] as ItemStyle[K]) : s.style[key];
  };
  const set = (patch: Partial<ItemStyle>) => ed.applyStyle(patch);
  const bg = val('backgroundColor');
  const single: El | null = sel.length === 1 && !isBoundText(sel[0]) ? sel[0] : null;
  const singleFaces = !!single && (single.type === 'text' || single.type === 'image') && single.billboard;
  const euler = single ? new Euler().setFromQuaternion(qt(single.rot), 'YXZ') : null;
  const deg = (r: number) => (r * 180) / Math.PI;

  return (
    <div className="cd-island cd-panel" onWheel={(e) => e.stopPropagation()}>
      {single && isShape(single) && <Tasks ed={ed} el={single} />}
      {!(kinds.size === 1 && kinds.has('image')) && (
        <Section title="Stroke">
          <Colors colors={STROKE_COLORS} value={val('strokeColor')} onChange={(c) => set({ strokeColor: c })} />
        </Section>
      )}
      {shapes && (
        <Section title="Background">
          <Colors colors={BACKGROUND_COLORS} value={bg} onChange={(c) => set({ backgroundColor: c })} />
        </Section>
      )}
      {shapes && bg !== 'transparent' && (
        <Section title="Fill">
          <Choice<FillStyle>
            value={val('fillStyle')}
            onChange={(v) => set({ fillStyle: v })}
            options={[
              { value: 'hachure', title: 'Hachure', icon: ICON.hachure },
              { value: 'cross-hatch', title: 'Cross-hatch', icon: ICON.cross },
              { value: 'solid', title: 'Solid', icon: ICON.solid },
            ]}
          />
        </Section>
      )}
      {(shapes || lines || any('freedraw')) && (
        <Section title="Stroke width">
          <Choice
            value={val('strokeWidth')}
            onChange={(v) => set({ strokeWidth: v })}
            options={[
              { value: 1, title: 'Thin', icon: ICON.w1 },
              { value: 2, title: 'Bold', icon: ICON.w2 },
              { value: 4, title: 'Extra bold', icon: ICON.w4 },
            ]}
          />
        </Section>
      )}
      {(shapes || lines) && (
        <Section title="Stroke style">
          <Choice<StrokeStyle>
            value={val('strokeStyle')}
            onChange={(v) => set({ strokeStyle: v })}
            options={[
              { value: 'solid', title: 'Solid', icon: ICON.sSolid },
              { value: 'dashed', title: 'Dashed', icon: ICON.sDashed },
              { value: 'dotted', title: 'Dotted', icon: ICON.sDotted },
            ]}
          />
        </Section>
      )}
      {(shapes || lines) && (
        <Section title="Sloppiness">
          <Choice
            value={val('roughness')}
            onChange={(v) => set({ roughness: v })}
            options={[
              { value: 0, title: 'Architect', icon: ICON.r0 },
              { value: 1, title: 'Artist', icon: ICON.r1 },
              { value: 2, title: 'Cartoonist', icon: ICON.r2 },
            ]}
          />
        </Section>
      )}
      {(any('box', 'diamond', 'rectangle', 'rhombus') || lines) && (
        <Section title="Edges">
          <Choice
            value={val('round')}
            onChange={(v) => set({ round: v })}
            options={[
              { value: false, title: 'Sharp', icon: ICON.sharp },
              { value: true, title: 'Round', icon: ICON.round },
            ]}
          />
        </Section>
      )}
      {any('arrow') && (
        <Section title="Arrowheads">
          <div className="cd-row" style={{ marginBottom: 5 }}>
            <Choice value={val('startArrowhead')} onChange={(v) => set({ startArrowhead: v })} options={HEADS.map((h) => ({ ...h, title: `Start: ${h.title}`, icon: flip(h.icon) }))} />
          </div>
          <Choice value={val('endArrowhead')} onChange={(v) => set({ endArrowhead: v })} options={HEADS.map((h) => ({ ...h, title: `End: ${h.title}` }))} />
        </Section>
      )}
      {text && (
        <>
          <Section title="Font family">
            <Choice<FontFamily>
              value={val('fontFamily')}
              onChange={(v) => set({ fontFamily: v })}
              options={[
                { value: 1, title: 'Hand-drawn', icon: <IconPencil /> },
                { value: 2, title: 'Normal', icon: <IconLetterCase /> },
                { value: 3, title: 'Code', icon: <IconCode /> },
              ]}
            />
          </Section>
          <Section title="Font size">
            <Choice
              value={val('fontSize')}
              onChange={(v) => set({ fontSize: v })}
              options={[
                { value: 16, title: 'Small', icon: 'S' },
                { value: 20, title: 'Medium', icon: 'M' },
                { value: 28, title: 'Large', icon: 'L' },
                { value: 36, title: 'Very large', icon: 'XL' },
              ]}
            />
          </Section>
          <Section title="Text align">
            <Choice<TextAlign>
              value={val('textAlign')}
              onChange={(v) => set({ textAlign: v })}
              options={[
                { value: 'left', title: 'Left', icon: <IconAlignLeft /> },
                { value: 'center', title: 'Centre', icon: <IconAlignCenter /> },
                { value: 'right', title: 'Right', icon: <IconAlignRight /> },
              ]}
            />
          </Section>
        </>
      )}
      {flat.length > 0 && (
        <Section title="Facing">
          <Choice
            value={flat[0].billboard}
            onChange={(v) => ed.setBillboard(v)}
            options={[
              { value: true, title: 'Always face the camera', icon: ICON.cam },
              { value: false, title: 'Fixed in space (can be rotated)', icon: ICON.pin },
            ]}
          />
        </Section>
      )}
      {single && isPortal(single) && (
        <Section title="Drawing inside this cube">
          <CubeName key={single.sceneId} ed={ed} sceneId={single.sceneId} />
          <button className="cd-pill primary" style={{ width: '100%', marginTop: 7, justifyContent: 'center' }} onMouseDown={noFocus} onClick={() => ed.go(single.sceneId)}>
            <IconDoorEnter /> Go inside
          </button>
        </Section>
      )}
      <Section title="Opacity">
        <input
          className="cd-range"
          type="range"
          min={0}
          max={100}
          step={10}
          value={val('opacity')}
          aria-label="Opacity"
          onChange={(e) => set({ opacity: Number(e.target.value) })}
        />
      </Section>
      {single && (
        <Section title="Position, size, rotation">
          <div className="cd-fields">
            <span title="Position">P</span>
            {([0, 1, 2] as const).map((a) => (
              <Num key={a} label={`Position ${'XYZ'[a]}`} value={single.pos[a]} onCommit={(v) => ed.setPosition(a, v)} />
            ))}
          </div>
          {!hasPoints(single) && single.type !== 'text' && (
            <div className="cd-fields">
              <span title="Size: width, height, depth">S</span>
              {([0, 1, 2] as const).map((a) =>
                (single.type === 'image' && a === 2) || (isFlatType(single.type) && a === 1) ? <span key={a} /> : (
                  <Num key={a} label={`Size ${'WHD'[a]}`} value={single.size[a]} onCommit={(v) => ed.setSize(a, v)} />
                ),
              )}
            </div>
          )}
          {euler && !singleFaces && (
            <div className="cd-fields">
              <span title="Rotation in degrees">R</span>
              {([0, 1, 2] as const).map((a) => (
                <Num key={a} label={`Rotation ${'XYZ'[a]}`} value={deg([euler.x, euler.y, euler.z][a])} onCommit={(v) => ed.setRotation(a, v)} />
              ))}
            </div>
          )}
        </Section>
      )}
      {sel.length > 1 && (
        <Section title="Align">
          {([0, 1, 2] as const).map((a) => (
            <div className="cd-row" key={a} style={{ marginBottom: 4 }}>
              <span className="cd-axis" style={{ width: 14 }}>{'XYZ'[a]}</span>
              <button className="cd-choice" title={`Align to lowest ${'XYZ'[a]}`} onMouseDown={noFocus} onClick={() => ed.align(a, 'min')}><IconLayoutAlignLeft /></button>
              <button className="cd-choice" title={`Centre on ${'XYZ'[a]}`} onMouseDown={noFocus} onClick={() => ed.align(a, 'center')}><IconLayoutAlignCenter /></button>
              <button className="cd-choice" title={`Align to highest ${'XYZ'[a]}`} onMouseDown={noFocus} onClick={() => ed.align(a, 'max')}><IconLayoutAlignRight /></button>
            </div>
          ))}
        </Section>
      )}
      {sel.length > 0 && (
        <Section title="Actions">
          <div className="cd-row">
            <button className="cd-choice" title="Duplicate (Ctrl/Cmd + D)" onMouseDown={noFocus} onClick={() => ed.duplicateSelected()}><IconCopy /></button>
            <button className="cd-choice" title="Delete" onMouseDown={noFocus} onClick={() => ed.deleteSelected()}><IconTrash /></button>
            {sel.length > 1 && (
              <button className="cd-choice" title="Group (Ctrl/Cmd + G)" onMouseDown={noFocus} onClick={() => ed.groupSelected()}><IconStack2 /></button>
            )}
            {sel.some((e) => e.groupIds.length > 0) && (
              <button className="cd-choice" title="Ungroup (Ctrl/Cmd + Shift + G)" onMouseDown={noFocus} onClick={() => ed.ungroupSelected()}><IconStackPop /></button>
            )}
            <button className="cd-choice" title="Add to library" onMouseDown={noFocus} onClick={() => ed.addSelectionToLibrary()}><IconBooks /></button>
            {sel.some((e) => isFlatType(e.type)) && (
              <>
                <button className="cd-choice" title="Bring to front (on top of flat shapes it overlaps)" onMouseDown={noFocus} onClick={() => ed.reorder('front')}><IconStackFront /></button>
                <button className="cd-choice" title="Send to back (under flat shapes it overlaps)" onMouseDown={noFocus} onClick={() => ed.reorder('back')}><IconStackBack /></button>
              </>
            )}
          </div>
        </Section>
      )}
    </div>
  );
}

export { isLinear, isShape };
