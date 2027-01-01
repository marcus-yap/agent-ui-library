import { useRef, useState } from 'react';
import {
  FileCode2,
  Folder,
  GitBranch,
  Image as ImageIcon,
  PanelLeft,
  Redo2,
  Search,
  Settings,
  Terminal,
  Undo2,
  Upload,
} from 'lucide-react';

function ResizableSplitPaneDemo() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [pct, setPct] = useState(44);
  const [dragging, setDragging] = useState(false);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !wrapRef.current) return;
    const r = wrapRef.current.getBoundingClientRect();
    const next = ((e.clientX - r.left) / r.width) * 100;
    setPct(Math.max(25, Math.min(75, next)));
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={onMove}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      className="w-60 h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex overflow-hidden select-none touch-none"
    >
      <div style={{ width: `${pct}%` }} className="p-2.5 bg-[var(--surface-subtle)] flex flex-col justify-between text-[10.5px]">
        <span className="font-semibold text-[var(--ink)]">Tree</span>
        <span className="tabular-nums text-[var(--ink-subtle)]">{Math.round(pct)}%</span>
      </div>
      <div
        role="separator"
        aria-orientation="vertical"
        onDoubleClick={() => setPct(50)}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
        }}
        className={`w-2 -mx-0.5 z-10 cursor-col-resize flex items-center justify-center group`}
      >
        <span className={`w-[2px] h-full transition-colors ${dragging ? 'bg-[var(--accent)]' : 'bg-[var(--ring-strong)] group-hover:bg-[var(--accent)]'}`} />
      </div>
      <div className="flex-1 p-2.5 flex flex-col justify-between text-[10.5px]">
        <span className="font-semibold text-[var(--ink)]">Editor</span>
        <span className="tabular-nums text-[var(--ink-subtle)]">{Math.round(100 - pct)}%</span>
      </div>
    </div>
  );
}

function FigmaNumberScrubberDemo() {
  const [w, setW] = useState(240);
  const [r, setR] = useState(12);
  const dragRef = useRef<{ field: 'w' | 'r'; startX: number; startVal: number } | null>(null);

  const start = (e: React.PointerEvent<HTMLLabelElement>, field: 'w' | 'r') => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { field, startX: e.clientX, startVal: field === 'w' ? w : r };
  };
  const move = (e: React.PointerEvent<HTMLLabelElement>) => {
    if (!dragRef.current) return;
    const step = e.shiftKey ? 10 : 1;
    const delta = Math.round((e.clientX - dragRef.current.startX) / 3) * step;
    if (dragRef.current.field === 'w') setW(Math.max(40, Math.min(800, dragRef.current.startVal + delta)));
    else setR(Math.max(0, Math.min(64, dragRef.current.startVal + delta)));
  };

  return (
    <div className="flex gap-2.5">
      {[
        { id: 'w' as const, label: 'W', name: 'Width', val: w, set: setW },
        { id: 'r' as const, label: 'R', name: 'Corner radius', val: r, set: setR },
      ].map((f) => (
        <div key={f.id} className="flex items-center rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden">
          <label
            onPointerDown={(e) => start(e, f.id)}
            onPointerMove={move}
            onPointerUp={() => { dragRef.current = null; }}
            className="w-7 h-8 flex items-center justify-center text-[11px] font-semibold text-[var(--ink-subtle)] hover:text-[var(--accent-text)] cursor-ew-resize select-none touch-none"
          >
            {f.label}
          </label>
          <input
            type="text"
            aria-label={f.name}
            value={f.val}
            onChange={(e) => {
              const n = Number(e.target.value);
              if (!Number.isNaN(n)) f.set(n);
            }}
            className="w-14 h-8 pr-2 bg-transparent text-xs font-medium tabular-nums text-[var(--ink)] outline-none"
          />
        </div>
      ))}
    </div>
  );
}

function DesktopContextMenuDemo() {
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);

  const openAt = (clientX: number, clientY: number) => {
    const r = boxRef.current?.getBoundingClientRect();
    if (!r) return;
    setMenu({
      x: Math.min(r.width - 134, Math.max(8, clientX - r.left)),
      y: Math.min(r.height - 96, Math.max(8, clientY - r.top)),
    });
  };

  return (
    <div
      ref={boxRef}
      onClick={() => setMenu(null)}
      onContextMenu={(e) => {
        e.preventDefault();
        openAt(e.clientX, e.clientY);
      }}
      className="relative w-60 h-32 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-center justify-center text-xs text-[var(--ink-muted)] overflow-hidden"
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          openAt(e.clientX, e.clientY);
        }}
        className="px-3 py-1.5 rounded-lg bg-[var(--surface-subtle)] text-[var(--ink)] font-medium cursor-pointer"
      >
        Right-click or tap here
      </button>
      {menu && (
        <div
          role="menu"
          onClick={(e) => e.stopPropagation()}
          style={{ left: menu.x, top: menu.y }}
          className="absolute z-20 w-32 p-1 rounded-xl bg-[var(--surface)] shadow-xl ring-1 ring-black/12 dark:ring-white/15 text-[11px] demo-fade-in"
        >
          <button type="button" onClick={() => setMenu(null)} className="w-full px-2 py-1 rounded flex justify-between text-[var(--ink)] hover:bg-[var(--surface-subtle)] cursor-pointer">
            <span>Copy</span><kbd className="font-mono text-[9.5px] text-[var(--ink-subtle)]">⌘C</kbd>
          </button>
          <button type="button" onClick={() => setMenu(null)} className="w-full px-2 py-1 rounded flex justify-between text-[var(--ink)] hover:bg-[var(--surface-subtle)] cursor-pointer">
            <span>Rename</span><kbd className="font-mono text-[9.5px] text-[var(--ink-subtle)]">R</kbd>
          </button>
          <div className="my-1 h-px bg-[var(--ring)]" />
          <button type="button" onClick={() => setMenu(null)} className="w-full px-2 py-1 rounded text-left text-red-600 dark:text-red-400 hover:bg-red-500/10 cursor-pointer">
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

function VimMasterDetailListDemo() {
  const rows = [
    { id: 'UI-12', title: 'Audit contrast', detail: 'Check dark surface text ratios.' },
    { id: 'UI-18', title: 'Add split pane', detail: 'Persist width in localStorage.' },
    { id: 'UI-24', title: 'Fix focus ring', detail: 'Restore focus on Escape.' },
  ];
  const [idx, setIdx] = useState(0);

  return (
    <div
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'j' || e.key === 'ArrowDown') {
          e.preventDefault();
          setIdx((i) => Math.min(rows.length - 1, i + 1));
        } else if (e.key === 'k' || e.key === 'ArrowUp') {
          e.preventDefault();
          setIdx((i) => Math.max(0, i - 1));
        }
      }}
      className="w-60 h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] grid grid-cols-2 overflow-hidden outline-none focus:shadow-[0_0_0_2px_var(--accent)]"
    >
      <div className="border-r border-[var(--ring)] p-1 flex flex-col justify-center gap-0.5">
        {rows.map((r, i) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setIdx(i)}
            className={`px-2 py-1 rounded-md text-left text-[10.5px] truncate cursor-pointer ${
              i === idx ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium' : 'text-[var(--ink-muted)]'
            }`}
          >
            {r.title}
          </button>
        ))}
      </div>
      <div className="p-2.5 flex flex-col justify-center">
        <span className="text-[10px] font-mono text-[var(--ink-subtle)]">{rows[idx].id}</span>
        <span className="text-[11px] font-semibold text-[var(--ink)] mt-0.5">{rows[idx].title}</span>
        <span className="text-[10px] text-[var(--ink-muted)] mt-0.5 leading-snug">{rows[idx].detail}</span>
      </div>
    </div>
  );
}

function RaycastActionBarDemo() {
  const [actionsOpen, setActionsOpen] = useState(false);
  return (
    <div className="relative w-60 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong),0_8px_20px_-12px_rgba(0,0,0,0.2)] overflow-hidden">
      <div className="p-2 space-y-1">
        <div className="px-2 py-1.5 rounded-lg bg-[var(--accent-soft)] text-xs font-medium text-[var(--accent-text)]">
          agent-ui-library
        </div>
        <div className="px-2 py-1 rounded-lg text-xs text-[var(--ink-muted)]">
          skills/ui-unslop
        </div>
      </div>
      {actionsOpen && (
        <div className="absolute right-2 bottom-9 w-36 p-1 rounded-lg bg-[var(--surface)] shadow-xl ring-1 ring-black/12 dark:ring-white/15 text-[11px] demo-fade-in">
          <button type="button" onClick={() => setActionsOpen(false)} className="w-full text-left px-2 py-1 rounded hover:bg-[var(--surface-subtle)] text-[var(--ink)] cursor-pointer">
            Copy GitHub URL
          </button>
          <button type="button" onClick={() => setActionsOpen(false)} className="w-full text-left px-2 py-1 rounded hover:bg-[var(--surface-subtle)] text-[var(--ink)] cursor-pointer">
            Open in editor
          </button>
        </div>
      )}
      <div className="h-8 px-2.5 border-t border-[var(--ring)] bg-[var(--surface-subtle)]/70 flex items-center justify-between text-[10px]">
        <span className="text-[var(--ink-subtle)]">Launcher</span>
        <div className="flex items-center gap-2">
          <span className="text-[var(--ink)] font-medium">↵ Open</span>
          <button
            type="button"
            onClick={() => setActionsOpen((o) => !o)}
            className="px-1.5 py-0.5 rounded bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[var(--ink)] font-medium cursor-pointer"
          >
            ⌘K Actions
          </button>
        </div>
      </div>
    </div>
  );
}

function DesktopMarqueeSelectionDemo() {
  const areaRef = useRef<HTMLDivElement | null>(null);
  const [box, setBox] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const [selected, setSelected] = useState<number[]>([]);
  const originRef = useRef<{ x: number; y: number } | null>(null);
  const items = [0, 1, 2, 3, 4, 5];
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);

  const updateBox = (clientX: number, clientY: number) => {
    const area = areaRef.current?.getBoundingClientRect();
    const orig = originRef.current;
    if (!area || !orig) return;
    const cx = Math.max(0, Math.min(area.width, clientX - area.left));
    const cy = Math.max(0, Math.min(area.height, clientY - area.top));
    const next = {
      x: Math.min(orig.x, cx),
      y: Math.min(orig.y, cy),
      w: Math.abs(cx - orig.x),
      h: Math.abs(cy - orig.y),
    };
    setBox(next);

    const hits: number[] = [];
    tileRefs.current.forEach((el, i) => {
      if (!el) return;
      const tr = el.getBoundingClientRect();
      const rel = { l: tr.left - area.left, r: tr.right - area.left, t: tr.top - area.top, b: tr.bottom - area.top };
      const overlap = !(rel.r < next.x || rel.l > next.x + next.w || rel.b < next.y || rel.t > next.y + next.h);
      if (overlap) hits.push(i);
    });
    setSelected(hits);
  };

  return (
    <div
      ref={areaRef}
      onPointerDown={(e) => {
        const area = areaRef.current?.getBoundingClientRect();
        if (!area) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        originRef.current = { x: e.clientX - area.left, y: e.clientY - area.top };
        setBox({ x: originRef.current.x, y: originRef.current.y, w: 0, h: 0 });
        setSelected([]);
      }}
      onPointerMove={(e) => { if (originRef.current) updateBox(e.clientX, e.clientY); }}
      onPointerUp={() => { originRef.current = null; setBox(null); }}
      onPointerCancel={() => { originRef.current = null; setBox(null); }}
      className="relative w-60 h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] p-3 grid grid-cols-3 gap-2 select-none touch-none cursor-crosshair overflow-hidden"
    >
      {items.map((i) => {
        const hit = selected.includes(i);
        return (
          <div
            key={i}
            ref={(el) => { tileRefs.current[i] = el; }}
            className={`rounded-lg flex items-center justify-center text-[10px] font-medium transition-colors ${
              hit
                ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] ring-1 ring-[var(--accent)]'
                : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)]'
            }`}
          >
            File {i + 1}
          </div>
        );
      })}
      {box && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute border border-[var(--accent)] bg-[var(--accent)]/15 rounded-[2px]"
          style={{ left: box.x, top: box.y, width: box.w, height: box.h }}
        />
      )}
    </div>
  );
}

function WindowFileDropzoneDemo() {
  const [dragging, setDragging] = useState(false);
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-56 h-24 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] p-3 flex flex-col justify-center overflow-hidden">
        <div className="text-xs font-semibold text-[var(--ink)]">Project workspace</div>
        <div className="text-[11px] text-[var(--ink-muted)]">3 files loaded</div>
        <div
          className={`absolute inset-1.5 rounded-lg border-2 border-dashed border-[var(--accent)] bg-[var(--surface)]/94 flex flex-col items-center justify-center gap-1 transition-opacity duration-160 ${
            dragging ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <Upload className="w-4 h-4 text-[var(--accent-text)]" />
          <span className="text-[11px] font-medium text-[var(--accent-text)]">Drop .fig, .png, or .svg</span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setDragging((d) => !d)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {dragging ? 'Hide drop overlay' : 'Simulate file drag'}
      </button>
    </div>
  );
}

function CollapsibleSidebarRailDemo() {
  const [collapsed, setCollapsed] = useState(true);
  const [peek, setPeek] = useState(false);

  return (
    <div className="relative w-60 h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden flex">
      {/* Persistent or peeking sidebar */}
      <div
        onPointerLeave={() => setPeek(false)}
        className={`h-full w-24 bg-[var(--surface-subtle)] border-r border-[var(--ring)] p-2 flex flex-col gap-1.5 transition-transform duration-220 ease-out z-20 ${
          collapsed
            ? peek
              ? 'absolute inset-y-0 left-0 translate-x-0 shadow-xl'
              : 'absolute inset-y-0 left-0 -translate-x-full'
            : 'relative shrink-0'
        }`}
      >
        <span className="text-[10.5px] font-semibold text-[var(--ink)]">Inbox</span>
        <span className="text-[10.5px] text-[var(--ink-muted)]">Drafts</span>
        <span className="text-[10.5px] text-[var(--ink-muted)]">Archive</span>
      </div>

      {/* Left hover edge trigger */}
      {collapsed && (
        <div
          onPointerEnter={() => setPeek(true)}
          className="w-3 h-full bg-transparent hover:bg-[var(--accent)]/15 transition-colors cursor-e-resize shrink-0"
          title="Hover to peek sidebar"
        />
      )}

      <div className="flex-1 p-2.5 flex flex-col justify-between">
        <button
          type="button"
          onClick={() => { setCollapsed((c) => !c); setPeek(false); }}
          className="self-start inline-flex items-center gap-1 text-[10.5px] font-medium text-[var(--accent-text)] cursor-pointer"
        >
          <PanelLeft className="w-3.5 h-3.5" />
          {collapsed ? 'Pin rail' : 'Collapse'}
        </button>
        <span className="text-[10px] text-[var(--ink-subtle)]">
          {collapsed ? 'Hover left edge to peek' : 'Sidebar pinned'}
        </span>
      </div>
    </div>
  );
}

function MacosDockMagnificationDemo() {
  const icons = [Folder, Search, FileCode2, ImageIcon, Terminal, Settings];
  const [pointerX, setPointerX] = useState<number | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  return (
    <div
      ref={barRef}
      onPointerMove={(e) => {
        const r = barRef.current?.getBoundingClientRect();
        if (r) setPointerX(e.clientX - r.left);
      }}
      onPointerLeave={() => setPointerX(null)}
      className="h-16 px-3 rounded-2xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong),0_10px_24px_-12px_rgba(0,0,0,0.2)] flex items-end pb-2.5 gap-2"
    >
      {icons.map((Icon, i) => {
        const center = 12 + i * 38 + 15;
        const dist = pointerX === null ? 999 : Math.abs(pointerX - center);
        const scale = dist < 64 ? 1 + Math.cos((dist / 64) * (Math.PI / 2)) * 0.42 : 1;
        return (
          <div
            key={i}
            style={{
              transform: `scale(${scale})`,
              transformOrigin: 'bottom center',
              transition: pointerX === null ? 'transform 180ms ease-out' : 'transform 60ms linear',
            }}
            className="w-[30px] h-[30px] rounded-lg bg-[var(--surface-subtle)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-center text-[var(--ink)]"
          >
            <Icon className="w-4 h-4" />
          </div>
        );
      })}
    </div>
  );
}

function UndoRedoHistoryStackDemo() {
  const [history, setHistory] = useState<boolean[][]>([[true, false, false, true]]);
  const [index, setIndex] = useState(0);
  const current = history[index];

  const toggle = (cell: number) => {
    const next = current.map((v, i) => (i === cell ? !v : v));
    const trimmed = history.slice(0, index + 1);
    trimmed.push(next);
    setHistory(trimmed);
    setIndex(trimmed.length - 1);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-2">
        {current.map((on, i) => (
          <button
            key={i}
            type="button"
            onClick={() => toggle(i)}
            aria-label={`Toggle block ${i + 1}`}
            className={`w-9 h-9 rounded-lg transition-colors cursor-pointer ${
              on ? 'bg-[var(--accent)]' : 'bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)]'
            }`}
          />
        ))}
      </div>
      <div className="flex items-center gap-2 text-xs">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          className="px-2 py-1 rounded-md bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] disabled:opacity-35 inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
        >
          <Undo2 className="w-3 h-3" /> Undo
        </button>
        <span className="tabular-nums text-[11px] font-mono text-[var(--ink-muted)]">
          {index + 1}/{history.length}
        </span>
        <button
          type="button"
          disabled={index === history.length - 1}
          onClick={() => setIndex((i) => Math.min(history.length - 1, i + 1))}
          className="px-2 py-1 rounded-md bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] disabled:opacity-35 inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
        >
          Redo <Redo2 className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}

function InactiveWindowDimmingDemo() {
  const [active, setActive] = useState(true);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div
        className={`w-56 rounded-xl bg-[var(--surface)] overflow-hidden transition-[box-shadow,opacity] duration-180 ${
          active
            ? 'shadow-[0_0_0_1px_var(--ring-strong),0_12px_28px_-10px_rgba(0,0,0,0.28)]'
            : 'shadow-[0_0_0_1px_var(--ring)] opacity-85'
        }`}
      >
        <div className="h-7 px-2.5 bg-[var(--surface-subtle)] flex items-center justify-between border-b border-[var(--ring)]">
          <div className="flex gap-1.5">
            {['bg-red-500', 'bg-amber-400', 'bg-emerald-500'].map((c, i) => (
              <span key={i} className={`w-2.5 h-2.5 rounded-full transition-colors ${active ? c : 'bg-zinc-400/60'}`} />
            ))}
          </div>
          <span className={`text-[10.5px] font-medium ${active ? 'text-[var(--ink)]' : 'text-[var(--ink-subtle)]'}`}>
            {active ? 'Focused' : 'Background'}
          </span>
        </div>
        <div className="p-3 text-xs text-[var(--ink-muted)]">Document content stays legible.</div>
      </div>
      <button
        type="button"
        onClick={() => setActive((a) => !a)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        Toggle {active ? 'inactive' : 'active'} window
      </button>
    </div>
  );
}

function StatusBarBackgroundSyncDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative w-60 h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex flex-col justify-between overflow-hidden">
      <div className="p-3 text-xs text-[var(--ink-muted)]">Active workspace</div>
      {open && (
        <div className="absolute right-2 bottom-7 w-44 p-2 rounded-lg bg-[var(--surface)] shadow-xl ring-1 ring-black/10 dark:ring-white/15 text-[10.5px] space-y-1 demo-fade-in">
          <div className="flex justify-between"><span className="text-[var(--ink)]">Typecheck</span><span className="text-emerald-600 dark:text-emerald-400">OK</span></div>
          <div className="flex justify-between"><span className="text-[var(--ink)]">Index</span><span className="tabular-nums text-[var(--ink-subtle)]">180 items</span></div>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="h-6 px-2.5 border-t border-[var(--ring)] bg-[var(--surface-subtle)] flex items-center justify-between text-[10px] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
      >
        <span className="inline-flex items-center gap-1"><GitBranch className="w-3 h-3" /> main</span>
        <span className="tabular-nums">Synced · 0 errors</span>
      </button>
    </div>
  );
}

function PlatformDialogButtonOrderDemo() {
  const [os, setOs] = useState<'macos' | 'windows'>('macos');
  return (
    <div className="w-56 flex flex-col items-center gap-2.5">
      <div className="w-full p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] space-y-2.5">
        <div className="text-[11px] font-semibold text-[var(--ink)]">Export preset?</div>
        <div className="flex justify-end gap-1.5 text-[10.5px] font-medium">
          {os === 'macos' ? (
            <>
              <span className="px-2.5 py-1 rounded-md bg-[var(--surface-subtle)] text-[var(--ink)]">Cancel</span>
              <span className="px-2.5 py-1 rounded-md bg-[var(--accent)] text-[var(--on-accent)]">Save</span>
            </>
          ) : (
            <>
              <span className="px-2.5 py-1 rounded-md bg-[var(--accent)] text-[var(--on-accent)]">Save</span>
              <span className="px-2.5 py-1 rounded-md bg-[var(--surface-subtle)] text-[var(--ink)]">Cancel</span>
            </>
          )}
        </div>
      </div>
      <div className="flex gap-1.5 text-[10.5px]">
        <button
          type="button"
          onClick={() => setOs('macos')}
          className={`px-2.5 py-0.5 rounded-full cursor-pointer ${os === 'macos' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'}`}
        >
          macOS (right)
        </button>
        <button
          type="button"
          onClick={() => setOs('windows')}
          className={`px-2.5 py-0.5 rounded-full cursor-pointer ${os === 'windows' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'}`}
        >
          Windows (left)
        </button>
      </div>
    </div>
  );
}

function UnsavedChangesGuardDemo() {
  const [text, setText] = useState('Draft v1');
  const [saved, setSaved] = useState('Draft v1');
  const [prompt, setPrompt] = useState(false);
  const dirty = text !== saved;

  return (
    <div className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] space-y-2">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-semibold text-[var(--ink)] inline-flex items-center gap-1.5">
          Note
          {dirty && <span className="w-1.5 h-1.5 rounded-full bg-amber-500" title="Unsaved changes" />}
        </span>
        <button
          type="button"
          onClick={() => (dirty ? setPrompt(true) : setSaved(text))}
          className="text-[10.5px] text-[var(--accent-text)] font-medium cursor-pointer"
        >
          Close
        </button>
      </div>
      <input
        type="text"
        aria-label="Note"
        value={text}
        onChange={(e) => { setText(e.target.value); setPrompt(false); }}
        className="w-full px-2 py-1 rounded-md bg-[var(--surface-subtle)] text-xs text-[var(--ink)] outline-none"
      />
      {prompt && (
        <div className="flex items-center justify-between pt-1 text-[10px] demo-fade-in">
          <span className="text-amber-700 dark:text-amber-400 font-medium">Unsaved!</span>
          <div className="flex gap-1.5">
            <button type="button" onClick={() => setPrompt(false)} className="px-1.5 py-0.5 rounded bg-[var(--surface-subtle)] text-[var(--ink)] cursor-pointer">
              Keep
            </button>
            <button type="button" onClick={() => { setText(saved); setPrompt(false); }} className="px-1.5 py-0.5 rounded bg-red-600 text-white cursor-pointer">
              Discard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ThemeSwitchNoTransitionFlashDemo() {
  const [darkCard, setDarkCard] = useState(false);
  const [atomic, setAtomic] = useState(true);

  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div
        className="w-full p-2.5 rounded-xl flex items-center justify-between"
        style={{
          backgroundColor: darkCard ? '#121212' : '#fafafa',
          boxShadow: darkCard ? '0 0 0 1px rgba(255,255,255,0.12)' : '0 0 0 1px rgba(0,0,0,0.08)',
          transition: atomic ? 'none' : 'background-color 650ms ease',
        }}
      >
        <div
          className="px-2 py-1 rounded-lg text-[10.5px] font-medium"
          style={{
            backgroundColor: darkCard ? '#25252b' : '#ffffff',
            color: darkCard ? '#e4e4e7' : '#111113',
            transition: atomic ? 'none' : 'background-color 140ms ease, color 500ms ease',
          }}
        >
          Nested card
        </div>
        <button
          type="button"
          onClick={() => setDarkCard((d) => !d)}
          className="px-2 py-0.5 rounded bg-[var(--accent)] text-[var(--on-accent)] text-[10px] font-medium cursor-pointer"
        >
          Flip
        </button>
      </div>
      <button
        type="button"
        onClick={() => setAtomic((a) => !a)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {atomic ? 'Atomic swap (0ms)' : 'Laggy mismatched fades'}
      </button>
    </div>
  );
}

function InfiniteCanvasPanZoomDemo() {
  const [view, setView] = useState({ x: 0, y: 0, s: 1 });
  const dragRef = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const zoomAt = (factor: number, mx = 112, my = 50) => {
    setView((prev) => {
      const nextS = Math.min(2.4, Math.max(0.6, prev.s * factor));
      const ratio = nextS / prev.s;
      return {
        x: mx - (mx - prev.x) * ratio,
        y: my - (my - prev.y) * ratio,
        s: nextS,
      };
    });
  };

  return (
    <div className="w-56 flex flex-col gap-1.5" data-scroll-isolated="true">
      <div
        ref={stageRef}
        onWheel={(e) => {
          e.preventDefault();
          e.stopPropagation();
          const rect = stageRef.current?.getBoundingClientRect();
          const mx = rect ? e.clientX - rect.left : 112;
          const my = rect ? e.clientY - rect.top : 50;
          zoomAt(e.deltaY < 0 ? 1.12 : 0.89, mx, my);
        }}
        onPointerDown={(e) => {
          dragRef.current = { sx: e.clientX, sy: e.clientY, ox: view.x, oy: view.y };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!dragRef.current) return;
          setView((prev) => ({
            ...prev,
            x: dragRef.current!.ox + (e.clientX - dragRef.current!.sx),
            y: dragRef.current!.oy + (e.clientY - dragRef.current!.sy),
          }));
        }}
        onPointerUp={() => {
          dragRef.current = null;
        }}
        className="relative h-24 rounded-xl bg-[var(--surface-subtle)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden cursor-grab active:cursor-grabbing select-none touch-none"
        style={{ backgroundImage: 'radial-gradient(var(--stage-dot) 1px, transparent 1px)', backgroundSize: '12px 12px' }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center origin-top-left"
          style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.s})` }}
        >
          <div className="px-3 py-2 rounded-lg bg-[var(--surface)] shadow-md text-[10.5px] font-semibold text-[var(--ink)] border border-[var(--accent)]/40">
            Frame A
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between text-[10px]">
        <div className="flex gap-1">
          <button type="button" onClick={() => zoomAt(0.85)} className="w-5 h-5 rounded bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] cursor-pointer">−</button>
          <button type="button" onClick={() => zoomAt(1.18)} className="w-5 h-5 rounded bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] cursor-pointer">+</button>
        </div>
        <button type="button" onClick={() => setView({ x: 0, y: 0, s: 1 })} className="font-mono tabular-nums text-[var(--accent-text)] cursor-pointer">
          {Math.round(view.s * 100)}% · Reset
        </button>
      </div>
    </div>
  );
}

function RadialPieMenuDemo() {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState('Click stage');
  const items = [
    { label: 'Select', x: 0, y: -32 },
    { label: 'Cut', x: 42, y: 0 },
    { label: 'Fill', x: 0, y: 32 },
    { label: 'Note', x: -42, y: 0 },
  ];

  return (
    <div
      onClick={() => setOpen((o) => !o)}
      className="relative w-56 h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-center justify-center cursor-pointer select-none overflow-hidden"
    >
      {!open ? (
        <span className="text-[11px] font-medium text-[var(--ink-muted)]">
          {last} · open wheel
        </span>
      ) : (
        <div className="relative flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="w-7 h-7 rounded-full bg-[var(--ink)] text-[var(--bg)] text-[10px] font-semibold cursor-pointer"
          >
            ×
          </button>
          {items.map((it) => (
            <button
              key={it.label}
              type="button"
              onClick={() => {
                setLast(`Picked ${it.label}`);
                setOpen(false);
              }}
              className="absolute px-2 py-0.5 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] text-[10px] font-medium text-[var(--ink)] shadow-sm transition-colors cursor-pointer"
              style={{ transform: `translate(${it.x}px, ${it.y}px)` }}
            >
              {it.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export const DESKTOP_PATTERN_DEMOS = {
  'resizable-split-pane': ResizableSplitPaneDemo,
  'figma-number-scrubber': FigmaNumberScrubberDemo,
  'desktop-context-menu': DesktopContextMenuDemo,
  'vim-master-detail-list': VimMasterDetailListDemo,
  'raycast-action-bar': RaycastActionBarDemo,
  'desktop-marquee-selection': DesktopMarqueeSelectionDemo,
  'window-file-dropzone': WindowFileDropzoneDemo,
  'collapsible-sidebar-rail': CollapsibleSidebarRailDemo,
  'macos-dock-magnification': MacosDockMagnificationDemo,
  'undo-redo-history-stack': UndoRedoHistoryStackDemo,
  'inactive-window-dimming': InactiveWindowDimmingDemo,
  'status-bar-background-sync': StatusBarBackgroundSyncDemo,
  'platform-dialog-button-order': PlatformDialogButtonOrderDemo,
  'unsaved-changes-guard': UnsavedChangesGuardDemo,
  'theme-switch-no-transition-flash': ThemeSwitchNoTransitionFlashDemo,
  'infinite-canvas-pan-zoom': InfiniteCanvasPanZoomDemo,
  'radial-pie-menu': RadialPieMenuDemo,
};
