// Getting around a file that holds drawings inside drawings: breadcrumbs, the tree panel and lookup.
import {
  IconArrowUp, IconBinaryTree, IconChevronRight, IconCube, IconHome, IconPackage, IconPencil, IconPlus, IconSearch,
  IconTrash, IconX,
} from '@tabler/icons-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { cleanName, pathIds, pathOf, treeRows } from '../editor/doc';
import type { Editor } from '../editor/editor';
import { MOD } from './Chrome';
import { noFocus } from './Toolbar';

/** A name shown as text that turns into a field while it is being renamed. */
function NameField({ value, onDone }: { value: string; onDone: (name: string | null) => void }) {
  const [text, setText] = useState(value);
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { ref.current?.focus(); ref.current?.select(); }, []);
  return (
    <input
      ref={ref}
      className="cd-name-input"
      value={text}
      aria-label="Name of the drawing"
      spellCheck={false}
      onChange={(e) => setText(e.target.value)}
      onClick={(e) => e.stopPropagation()}
      onBlur={() => onDone(text)}
      onKeyDown={(e) => {
        e.stopPropagation();
        if (e.key === 'Enter') onDone(text);
        if (e.key === 'Escape') onDone(null);
      }}
    />
  );
}

/** Where you are, and the buttons for moving between levels. Sits next to the menu button. */
export function NavBar({ ed }: { ed: Editor }) {
  const [renaming, setRenaming] = useState(false);
  const ids = pathIds(ed.doc, ed.currentId);
  const shown = ids.length > 3 ? ids.slice(-2) : ids;
  const parent = ed.parentId ? ed.doc.scenes[ed.parentId] : null;
  useEffect(() => setRenaming(false), [ed.currentId]);
  return (
    <div className="cd-island cd-nav">
      <button
        className={`cd-btn ${ed.state.treeOpen ? 'active' : ''}`}
        title="All drawings in this file"
        onMouseDown={noFocus}
        onClick={() => ed.setState({ treeOpen: !ed.state.treeOpen })}
      >
        <IconBinaryTree />
      </button>
      <button
        className="cd-btn cd-up"
        title={parent
          ? `Up to "${parent.name}" (${MOD}+Shift+↑)`
          : `Shrink this whole drawing into a cube inside a new, bigger drawing (${MOD}+Shift+↑). Undo brings it back`}
        onMouseDown={noFocus}
        onClick={() => ed.goUp()}
      >
        {parent ? <IconArrowUp /> : <IconPackage />}
        <span>{parent ? 'Up' : 'Shrink'}</span>
      </button>
      <div className="cd-crumbs">
        {ids.length > shown.length && <span className="cd-crumb-more" title={pathOf(ed.doc, ed.currentId)}>…</span>}
        {shown.map((id, i) => {
          const last = i === shown.length - 1;
          const name = ed.doc.scenes[id]?.name ?? '?';
          return (
            <span key={id} className="cd-crumb-wrap">
              {(i > 0 || ids.length > shown.length) && <IconChevronRight className="cd-crumb-sep" />}
              {last && renaming ? (
                <NameField value={name} onDone={(n) => { setRenaming(false); if (n !== null) ed.renameScene(id, n); }} />
              ) : (
                <button
                  className={`cd-crumb ${last ? 'current' : ''}`}
                  title={last ? 'Double-click to rename' : `Go to "${name}"`}
                  onMouseDown={noFocus}
                  onClick={() => { if (!last) ed.go(id); }}
                  onDoubleClick={() => { if (last) setRenaming(true); }}
                >
                  {name}
                </button>
              )}
            </span>
          );
        })}
      </div>
      <button className="cd-btn" title={`Look up or create a drawing (${MOD}+L)`} onMouseDown={noFocus} onClick={() => ed.runCommand('lookup')}>
        <IconSearch />
      </button>
    </div>
  );
}

/** Every drawing in the file as a tree. */
export function Tree({ ed }: { ed: Editor }) {
  const [renaming, setRenaming] = useState<string | null>(null);
  const rows = useMemo(() => treeRows(ed.doc), [ed.doc]);
  if (!ed.state.treeOpen) return null;
  return (
    <div className="cd-island cd-tree" onWheel={(e) => e.stopPropagation()}>
      <h3>
        Drawings
        <button className="cd-btn" style={{ width: 28, height: 28 }} title="Close" onClick={() => ed.setState({ treeOpen: false })}><IconX /></button>
      </h3>
      <div className="cd-tree-rows">
        {rows.map((row) => (
          <div
            key={row.id}
            className={`cd-tree-row ${row.id === ed.currentId ? 'current' : ''}`}
            style={{ paddingLeft: 6 + row.depth * 14 }}
            role="button"
            tabIndex={0}
            title={row.path}
            onClick={() => ed.go(row.id)}
            onDoubleClick={() => setRenaming(row.id)}
            onKeyDown={(e) => { if (e.key === 'Enter') ed.go(row.id); }}
          >
            {row.depth === 0 ? <IconHome /> : <IconCube />}
            {renaming === row.id ? (
              <NameField value={row.name} onDone={(n) => { setRenaming(null); if (n !== null) ed.renameScene(row.id, n); }} />
            ) : (
              <span className="cd-tree-name">{row.name}</span>
            )}
            <span className="cd-tree-actions">
              <button title="New drawing inside this one" onClick={(e) => { e.stopPropagation(); ed.newChild(row.id); }}><IconPlus /></button>
              <button title="Rename" onClick={(e) => { e.stopPropagation(); setRenaming(row.id); }}><IconPencil /></button>
              {row.depth > 0 && (
                <button title="Delete this drawing and everything inside it" onClick={(e) => { e.stopPropagation(); ed.deleteScene(row.id); }}><IconTrash /></button>
              )}
            </span>
          </div>
        ))}
      </div>
      <button className="cd-pill" onMouseDown={noFocus} onClick={() => ed.runCommand('lookup')}>
        <IconSearch /> Look up <span className="cd-short">{MOD}+L</span>
      </button>
    </div>
  );
}

function score(path: string, name: string, q: string): number {
  if (!q) return 2;
  if (path === q) return 0;
  if (path.startsWith(q)) return 1;
  if (name.startsWith(q)) return 2;
  if (path.includes(q)) return 3;
  // letters in order, like a fuzzy finder
  let i = 0;
  for (const ch of path) if (ch === q[i]) i++;
  return i === q.length ? 4 : -1;
}

/**
 * Lookup: type a dotted path to jump to a drawing, or to create it (and any missing levels above it).
 * It opens with the current path filled in, so typing ".name" makes a drawing inside the one you are in.
 */
export function Lookup({ ed }: { ed: Editor }) {
  const start = ed.isTop ? '' : pathOf(ed.doc, ed.currentId);
  const [q, setQ] = useState(start);
  const [index, setIndex] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const rows = useMemo(() => treeRows(ed.doc), [ed.doc]);
  useEffect(() => { input.current?.focus(); input.current?.select(); }, []);

  const query = q.trim().toLowerCase();
  const wanted = q.split('.').map(cleanName).filter(Boolean).join('.');
  const items = useMemo(() => {
    const found = rows
      .map((row) => ({ row, s: score(row.path.toLowerCase(), row.name.toLowerCase(), query) }))
      .filter((x) => x.s >= 0)
      .sort((a, b) => a.s - b.s || a.row.depth - b.row.depth || a.row.path.localeCompare(b.row.path))
      .map((x) => ({ kind: 'go' as const, id: x.row.id, path: x.row.path, depth: x.row.depth }));
    const exists = rows.some((row) => row.path.toLowerCase() === wanted.toLowerCase());
    return wanted && !exists ? [...found, { kind: 'create' as const, id: '', path: wanted, depth: 0 }] : found;
  }, [rows, query, wanted]);
  const at = Math.min(index, Math.max(0, items.length - 1));
  useEffect(() => { list.current?.querySelector('.active')?.scrollIntoView({ block: 'nearest' }); }, [at]);

  const close = () => ed.setState({ dialog: null });
  const run = (item: (typeof items)[number] | undefined) => {
    if (!item) return;
    close();
    if (item.kind === 'create') ed.openPath(item.path);
    else ed.go(item.id);
  };
  return (
    <div className="cd-backdrop cd-lookup-backdrop" onPointerDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="cd-island cd-lookup" role="dialog" aria-label="Look up a drawing">
        <div className="cd-lookup-field">
          <IconSearch />
          <input
            ref={input}
            value={q}
            placeholder="Type a path, like backend.api"
            aria-label="Path of the drawing"
            spellCheck={false}
            autoComplete="off"
            onChange={(e) => { setQ(e.target.value); setIndex(0); }}
            onKeyDown={(e) => {
              e.stopPropagation();
              if (e.key === 'ArrowDown') { e.preventDefault(); setIndex(Math.min(items.length - 1, at + 1)); }
              else if (e.key === 'ArrowUp') { e.preventDefault(); setIndex(Math.max(0, at - 1)); }
              else if (e.key === 'Enter') { e.preventDefault(); run(items[at]); }
              else if (e.key === 'Tab') { e.preventDefault(); if (items[at]) { setQ(items[at].path); setIndex(0); } }
              else if (e.key === 'Escape') { e.preventDefault(); close(); }
              else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'l') { e.preventDefault(); close(); }
            }}
          />
        </div>
        <div className="cd-lookup-list" ref={list}>
          {items.map((item, i) => (
            <button
              key={item.kind + item.id + item.path}
              className={`cd-lookup-item ${i === at ? 'active' : ''}`}
              onMouseEnter={() => setIndex(i)}
              onMouseDown={noFocus}
              onClick={() => run(item)}
            >
              {item.kind === 'create' ? <IconPlus /> : item.depth === 0 ? <IconHome /> : <IconCube />}
              <span className="cd-lookup-path">{item.kind === 'create' ? <>Create <b>{item.path}</b></> : item.path}</span>
              {item.kind === 'go' && item.id === ed.currentId && <span className="cd-short">here</span>}
              {item.kind === 'create' && <span className="cd-short">new drawing</span>}
            </button>
          ))}
          {!items.length && <div className="cd-empty" style={{ padding: 12 }}>Type a name to create a drawing.</div>}
        </div>
        <div className="cd-lookup-foot">
          <span><kbd>↑</kbd><kbd>↓</kbd> choose</span>
          <span><kbd>↵</kbd> open or create</span>
          <span><kbd>Tab</kbd> complete</span>
          <span>dots make levels: <b>a.b.c</b></span>
        </div>
      </div>
    </div>
  );
}
