import { useEffect, useRef, useState } from 'react';
import { Bold, ChevronDown, ChevronRight, FileText, Folder, Italic, LayoutGrid, Link2, Plus, Search, Table2, Underline, X } from 'lucide-react';
import { DemoModeToggle } from './DemoModeToggle';

function CommandMenuDemo() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const actions = [
    { name: 'Toggle theme', hint: '⌘T' },
    { name: 'Copy CSS snippet', hint: '⌘C' },
    { name: 'Open anti-patterns', hint: 'G A' },
  ];
  const filtered = actions.filter((a) => a.name.toLowerCase().includes(query.toLowerCase()));
  const activeIdx = Math.min(selected, Math.max(0, filtered.length - 1));

  return (
    <div className="w-56 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong),0_8px_20px_-10px_rgba(0,0,0,0.2)] overflow-hidden">
      <div className="flex items-center gap-2 px-2.5 h-8 border-b border-[var(--ring)]">
        <Search className="w-3.5 h-3.5 text-[var(--ink-subtle)] shrink-0" />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(0);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setSelected((s) => (filtered.length ? (s + 1) % filtered.length : 0));
            }
            if (e.key === 'ArrowUp') {
              e.preventDefault();
              setSelected((s) => (filtered.length ? (s - 1 + filtered.length) % filtered.length : 0));
            }
          }}
          placeholder="Type a command..."
          className="w-full bg-transparent text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none"
        />
      </div>
      <div className="p-1">
        {filtered.length === 0 ? (
          <div className="py-2 text-center text-[11px] text-[var(--ink-subtle)]">No matches</div>
        ) : (
          filtered.map((item, i) => (
            <button
              key={item.name}
              type="button"
              onPointerEnter={() => setSelected(i)}
              className={`w-full px-2 py-1.5 rounded-lg flex items-center justify-between text-xs cursor-pointer ${
                i === activeIdx
                  ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium'
                  : 'text-[var(--ink)]'
              }`}
            >
              <span>{item.name}</span>
              <kbd className="text-[10px] font-mono text-[var(--ink-muted)]">{item.hint}</kbd>
            </button>
          ))
        )}
      </div>
    </div>
  );
}

function ShortcutHintsDemo() {
  const [last, setLast] = useState<string | null>(null);
  const rows = [
    { label: 'Copy', keycap: '⌘C' },
    { label: 'Paste', keycap: '⌘V' },
    { label: 'Duplicate', keycap: '⌘D' },
    { label: 'Delete', keycap: '⌫' },
  ];
  return (
    <div className="w-48 p-1.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)]">
      {rows.map((r) => (
        <button
          key={r.label}
          type="button"
          onClick={() => setLast(r.label)}
          className={`w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between text-xs transition-colors cursor-pointer ${
            last === r.label
              ? 'bg-[var(--surface-subtle)] text-[var(--ink)] font-medium'
              : 'text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
          }`}
        >
          <span>{r.label}</span>
          <kbd
            className={`px-1.5 py-0.5 rounded text-[10px] font-mono transition ${
              last === r.label
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-[var(--surface-subtle)] text-[var(--ink-subtle)]'
            }`}
          >
            {r.keycap}
          </kbd>
        </button>
      ))}
    </div>
  );
}

function TravelingTooltipDemo() {
  const items = [
    { label: 'Bold', Icon: Bold },
    { label: 'Italic', Icon: Italic },
    { label: 'Underline', Icon: Underline },
    { label: 'Link', Icon: Link2 },
  ];
  const [hovered, setHovered] = useState<number | null>(null);
  const [warm, setWarm] = useState(false);
  const delayRef = useRef<number | null>(null);
  const coolRef = useRef<number | null>(null);
  const btnWidth = 40;

  const enter = (i: number) => {
    if (coolRef.current !== null) clearTimeout(coolRef.current);
    if (delayRef.current !== null) clearTimeout(delayRef.current);
    if (warm) {
      setHovered(i);
    } else {
      delayRef.current = window.setTimeout(() => {
        setWarm(true);
        setHovered(i);
      }, 300);
    }
  };

  const leaveGroup = () => {
    if (delayRef.current !== null) clearTimeout(delayRef.current);
    setHovered(null);
    coolRef.current = window.setTimeout(() => setWarm(false), 500);
  };

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative pt-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 px-2 py-0.5 rounded-md bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-[10px] font-medium whitespace-nowrap transition-[opacity,transform] duration-200 ease-out"
          style={{
            opacity: hovered !== null ? 1 : 0,
            transform: `translateX(${((hovered ?? 0) * btnWidth) + btnWidth / 2}px) translateX(-50%)`,
          }}
        >
          {hovered !== null ? items[hovered].label : ''}
        </div>
        <div
          onPointerLeave={leaveGroup}
          className="inline-flex rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] p-1"
        >
          {items.map(({ label, Icon }, i) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onPointerEnter={() => enter(i)}
              onFocus={() => enter(i)}
              className="w-10 h-8 rounded-lg hover:bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--ink)] cursor-pointer"
            >
              <Icon className="w-4 h-4" />
            </button>
          ))}
        </div>
      </div>
      <span className="text-[10.5px] text-[var(--ink-subtle)]">
        {warm ? 'Warm: 0ms glide between siblings' : 'Cold: 300ms delay · 500ms warm window'}
      </span>
    </div>
  );
}

function DropdownMenusDemo() {
  const [open, setOpen] = useState(false);
  const [crafted, setCrafted] = useState(true);
  return (
    <div className="relative w-48 flex flex-col items-start gap-2">
      <div className="w-full flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="px-3 py-1.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-xs font-medium text-[var(--ink)] inline-flex items-center gap-1.5 cursor-pointer"
        >
          Actions
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
        <DemoModeToggle crafted={crafted} onChange={setCrafted} />
      </div>
      <div
        inert={!open}
        className={`w-40 p-1 rounded-xl bg-[var(--surface)] shadow-lg ring-1 ring-black/10 dark:ring-white/10 transition-[opacity,transform] ${
          crafted ? 'origin-top-left' : 'origin-center'
        }`}
        style={{
          opacity: open ? 1 : 0,
          transform: open ? 'scale(1)' : crafted ? 'scale(0.94)' : 'scale(0.65)',
          transitionDuration: crafted ? (open ? '160ms' : '110ms') : '340ms',
          transitionTimingFunction: crafted ? (open ? 'cubic-bezier(0.16, 1, 0.3, 1)' : 'ease-in') : 'linear',
          pointerEvents: open ? 'auto' : 'none',
        }}
      >
        <button type="button" onClick={() => setOpen(false)} className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-[var(--ink)] hover:bg-[var(--surface-subtle)] cursor-pointer">
          Rename
        </button>
        <button type="button" onClick={() => setOpen(false)} className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-[var(--ink)] hover:bg-[var(--surface-subtle)] cursor-pointer">
          Duplicate
        </button>
        <div className="my-1 h-px bg-[var(--ring)]" />
        <button type="button" onClick={() => setOpen(false)} className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-red-600 dark:text-red-400 hover:bg-red-500/10 cursor-pointer">
          Delete
        </button>
      </div>
    </div>
  );
}

function AmazonSafeTriangleDemo() {
  const [active, setActive] = useState('Design');
  const [showOverlay, setShowOverlay] = useState(true);
  const subItems: Record<string, string[]> = {
    Design: ['Tokens', 'Motion', 'Icons'],
    Code: ['React', 'CSS', 'Canvas'],
    Docs: ['Skills', 'llms.txt', 'Guides'],
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative flex w-56 h-24 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden">
        <div className="w-24 border-r border-[var(--ring)] p-1 flex flex-col justify-center gap-0.5">
          {Object.keys(subItems).map((cat) => (
            <button
              key={cat}
              type="button"
              onPointerEnter={() => setActive(cat)}
              className={`px-2 py-1 rounded-md text-[11px] flex items-center justify-between cursor-pointer ${
                active === cat ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium' : 'text-[var(--ink-muted)]'
              }`}
            >
              <span>{cat}</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          ))}
        </div>
        <div className="flex-1 p-2 flex flex-col justify-center gap-1">
          {subItems[active].map((item) => (
            <div key={item} className="text-[11px] text-[var(--ink)] px-1.5 py-0.5">
              {item}
            </div>
          ))}
        </div>
        {showOverlay && (
          <svg
            aria-hidden="true"
            viewBox="0 0 224 96"
            className="pointer-events-none absolute inset-0 w-full h-full"
          >
            <polygon points="56,30 96,4 96,92" fill="rgba(37,99,235,0.16)" stroke="rgba(37,99,235,0.55)" strokeWidth="1" strokeDasharray="3 2" />
          </svg>
        )}
      </div>
      <button
        type="button"
        onClick={() => setShowOverlay((s) => !s)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {showOverlay ? 'Hide triangle corridor' : 'Show triangle corridor'}
      </button>
    </div>
  );
}

function HitSlopDemo() {
  const [reveal, setReveal] = useState(true);
  const [clicks, setClicks] = useState(0);
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => setClicks((c) => c + 1)}
          aria-label="Close with expanded hit slop"
          className={`relative w-5 h-5 rounded-full bg-[var(--ink)] text-[var(--bg)] flex items-center justify-center cursor-pointer`}
        >
          <span
            aria-hidden="true"
            className={`absolute -inset-3 rounded-xl transition-[background-color,box-shadow] ${
              reveal
                ? 'bg-blue-500/18 ring-1 ring-dashed ring-[var(--accent)]'
                : 'bg-transparent'
            }`}
          />
          <X className="w-3 h-3 relative z-10" />
        </button>
        <div className="text-xs text-[var(--ink-muted)] leading-snug">
          <div>Visual: <span className="tabular-nums text-[var(--ink)] font-medium">20×20px</span></div>
          <div>Hit area: <span className="tabular-nums text-[var(--accent-text)] font-medium">44×44px</span> ({clicks} taps)</div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setReveal((r) => !r)}
        className="px-3 py-1 rounded-full text-[11px] font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink)] cursor-pointer"
      >
        {reveal ? 'Hide hit area' : 'Show hit area'}
      </button>
    </div>
  );
}

function RovingTabindexDemo() {
  const labels = ['All', 'Open', 'Done'];
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (next: number) => {
    const wrapped = (next + labels.length) % labels.length;
    setActive(wrapped);
    refs.current[wrapped]?.focus();
  };

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div role="toolbar" aria-label="Filter toolbar" className="inline-flex gap-1.5 p-1 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)]">
        {labels.map((label, i) => (
          <button
            key={label}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') move(i + 1);
              if (e.key === 'ArrowLeft') move(i - 1);
            }}
            className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer ${
              i === active ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <span className="text-[11px] font-mono text-[var(--ink-muted)]">
        tabIndex: [{labels.map((_, i) => (i === active ? '0' : '-1')).join(', ')}]
      </span>
    </div>
  );
}

function FocusVisiblePolishDemo() {
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="flex gap-2.5">
        <button
          type="button"
          className="px-3.5 py-1.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-xs font-medium text-[var(--ink)] cursor-pointer"
        >
          Tab to me
        </button>
        <button
          type="button"
          className="px-3.5 py-1.5 rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-xs font-medium cursor-pointer"
        >
          Or click
        </button>
      </div>
      <span className="text-[11px] text-[var(--ink-muted)]">Ring appears on keyboard Tab only.</span>
    </div>
  );
}

function ScrollShadowStickyHeaderDemo() {
  const [stuck, setStuck] = useState(false);
  return (
    <div
      onScroll={(e) => setStuck(e.currentTarget.scrollTop > 2)}
      tabIndex={0}
      role="group"
      aria-label="Scrollable example"
      className="w-56 h-32 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] overflow-y-auto demo-scroll"
    >
      <div
        className={`sticky top-0 px-3 py-2 bg-[var(--surface)] text-[11px] font-semibold text-[var(--ink)] transition-shadow duration-150 ${
          stuck ? 'shadow-[0_1px_0_var(--ring-strong),0_6px_12px_-6px_rgba(0,0,0,0.16)]' : ''
        }`}
      >
        Name · Status
      </div>
      <div className="px-3 pb-2 space-y-1.5">
        {['Auth API', 'Billing', 'Search', 'Sync', 'Worker', 'Cache'].map((row) => (
          <div key={row} className="h-7 rounded-md bg-[var(--surface-subtle)] px-2 flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
            <span className="text-[var(--ink)]">{row}</span>
            <span>OK</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CheckboxNoDeadZoneDemo() {
  const [checked, setChecked] = useState(true);
  const [hits, setHits] = useState(0);
  return (
    <div className="flex flex-col items-center gap-2 w-56">
      <label className="w-full flex items-center gap-4 px-3.5 py-2.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] hover:bg-[var(--surface-subtle)] transition cursor-pointer select-none">
        <input
          type="checkbox"
          checked={checked}
          onChange={() => {
            setChecked((c) => !c);
            setHits((h) => h + 1);
          }}
          className="accent-[var(--accent)] cursor-pointer"
        />
        <span className="text-xs font-medium text-[var(--ink)]">Email release notes</span>
      </label>
      <span className="text-[10.5px] text-[var(--ink-subtle)] tabular-nums">
        Entire row & gap are clickable ({hits} toggles)
      </span>
    </div>
  );
}

function UrlSyncedFilterStateDemo() {
  const [tab, setTab] = useState<'all' | 'open' | 'done'>('open');
  const queryPreview = tab === 'all' ? '/issues' : `/issues?status=${tab}`;
  return (
    <div className="w-56 flex flex-col items-center gap-2.5">
      <div className="w-full px-2.5 py-1.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] font-mono text-[10.5px] text-[var(--accent-text)] truncate">
        {queryPreview}
      </div>
      <div className="flex gap-1.5">
        {(['all', 'open', 'done'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium capitalize cursor-pointer ${
              tab === t ? 'bg-[var(--ink)] text-[var(--bg)]' : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

function AlignmentLineReductionDemo() {
  const [snapped, setSnapped] = useState(true);
  const rows = [
    { label: 'Account', count: '2', messyIndent: 0, messyEnd: 8 },
    { label: 'Notifications', count: '14', messyIndent: 14, messyEnd: 2 },
    { label: 'Security', count: 'OK', messyIndent: 26, messyEnd: 16 },
  ];

  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div className="relative w-full p-2.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] space-y-1.5 overflow-hidden">
        {snapped ? (
          <>
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[18px] w-px bg-[var(--accent)]/45" />
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[38px] w-px bg-[var(--accent)]/45" />
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-[14px] w-px bg-[var(--accent)]/45" />
          </>
        ) : (
          [14, 28, 42, 68, 180, 200].map((lx) => (
            <span
              key={lx}
              aria-hidden="true"
              style={{ left: lx }}
              className="pointer-events-none absolute inset-y-0 w-px bg-red-500/35"
            />
          ))
        )}
        {rows.map((row) => (
          <div
            key={row.label}
            className="relative z-10 h-6 flex items-center text-[11px]"
            style={{
              paddingLeft: snapped ? 4 : row.messyIndent,
              paddingRight: snapped ? 4 : row.messyEnd,
            }}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-400/70 shrink-0 mr-2.5" />
            <span className="font-medium text-[var(--ink)] flex-1 truncate">{row.label}</span>
            <span className="text-[10px] tabular-nums text-[var(--ink-subtle)]">{row.count}</span>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setSnapped((s) => !s)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {snapped ? '3 snapped rails (show 6 messy)' : '6 messy rails (snap to 3)'}
      </button>
    </div>
  );
}

function ZeroFlickerHoverGapsDemo() {
  const rows = ['General', 'Billing', 'Members'];
  const [hovered, setHovered] = useState<number | null>(null);
  const [bridged, setBridged] = useState(true);

  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div
        onPointerLeave={() => setHovered(null)}
        className={`w-full p-1.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex flex-col ${
          bridged ? 'gap-0' : 'gap-2.5'
        }`}
      >
        {rows.map((label, i) => (
          <div
            key={label}
            onPointerEnter={() => setHovered(i)}
            className={`${bridged ? 'py-1' : 'py-0'} cursor-pointer`}
          >
            <div
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors ${
                hovered === i
                  ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                  : 'text-[var(--ink-muted)]'
              }`}
            >
              {label}
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between w-full text-[10.5px]">
        <span className="text-[var(--ink-subtle)]">
          Hover: <strong className="text-[var(--ink)]">{hovered !== null ? rows[hovered] : 'gap/none'}</strong>
        </span>
        <button
          type="button"
          onClick={() => setBridged((b) => !b)}
          className="text-[var(--accent-text)] font-medium cursor-pointer"
        >
          {bridged ? 'Zero-gap (show gap)' : 'Gapped (fix)'}
        </button>
      </div>
    </div>
  );
}

function DetailsFragmentDeepLinkDemo() {
  const [opened, setOpened] = useState(false);

  return (
    <div className="w-56 flex flex-col gap-2">
      <button
        type="button"
        onClick={() => setOpened(true)}
        className="self-start text-[11px] font-medium text-[var(--accent-text)] underline underline-offset-2 cursor-pointer"
      >
        Jump to #refund-answer
      </button>
      <details
        open={opened}
        onToggle={(e) => setOpened(e.currentTarget.open)}
        className="rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] px-3 py-2 text-[11px]"
      >
        <summary className="font-medium text-[var(--ink)] cursor-pointer select-none">
          Refund policy
        </summary>
        <p
          id="demo-refund-answer"
          className={`mt-1.5 text-[10.5px] leading-snug text-[var(--ink-muted)] ${
            opened ? 'bg-[var(--accent-soft)]/70 rounded px-1.5 py-1 text-[var(--ink)]' : ''
          }`}
        >
          Full refund within 30 days.
        </p>
      </details>
    </div>
  );
}

function BrushingAndLinkingDemo() {
  const items = [
    { id: 'web', label: 'Web', val: 82 },
    { id: 'ios', label: 'iOS', val: 56 },
    { id: 'desk', label: 'Desktop', val: 38 },
  ];
  const [active, setActive] = useState<string | null>('web');

  return (
    <div
      onPointerLeave={() => setActive(null)}
      className="w-56 p-2.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] grid grid-cols-2 gap-3 items-end"
    >
      <div className="h-16 flex items-end gap-2">
        {items.map((it) => (
          <button
            key={it.id}
            type="button"
            aria-label={`${it.label} ${it.val}%`}
            onPointerEnter={() => setActive(it.id)}
            onFocus={() => setActive(it.id)}
            style={{ height: `${it.val}%` }}
            className={`flex-1 rounded-t-md transition-opacity cursor-pointer ${
              active === it.id ? 'bg-[var(--accent)] opacity-100' : active ? 'bg-zinc-400 opacity-35' : 'bg-zinc-400/70'
            }`}
          />
        ))}
      </div>
      <div className="space-y-1">
        {items.map((it) => (
          <div
            key={it.id}
            onPointerEnter={() => setActive(it.id)}
            className={`px-1.5 py-0.5 rounded flex justify-between text-[10.5px] cursor-pointer ${
              active === it.id ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] font-semibold' : 'text-[var(--ink-muted)]'
            }`}
          >
            <span>{it.label}</span>
            <span className="tabular-nums">{it.val}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function NotionSlashCommandMenuDemo() {
  const blocks = ['Heading', 'Callout', 'Checklist', 'Code block'];
  const [val, setVal] = useState('');
  const [idx, setIdx] = useState(0);
  const open = val.includes('/');
  const q = open ? val.slice(val.lastIndexOf('/') + 1).toLowerCase() : '';
  const matches = blocks.filter((b) => b.toLowerCase().includes(q));
  const clamped = Math.min(idx, Math.max(0, matches.length - 1));

  const insert = (label: string) => {
    const prefix = val.slice(0, val.lastIndexOf('/'));
    setVal(`${prefix}[${label}] `);
    setIdx(0);
  };

  return (
    <div className="relative w-56 flex flex-col gap-1.5">
      <input
        type="text"
        value={val}
        onChange={(e) => {
          setVal(e.target.value);
          setIdx(0);
        }}
        onKeyDown={(e) => {
          if (!open || matches.length === 0) return;
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setIdx((i) => (i + 1) % matches.length);
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setIdx((i) => (i - 1 + matches.length) % matches.length);
          } else if (e.key === 'Enter') {
            e.preventDefault();
            insert(matches[clamped]);
          } else if (e.key === 'Escape') {
            setVal(val.replace(/\/[^/]*$/, ''));
          }
        }}
        placeholder="Type / for blocks…"
        className="w-full h-8 px-2.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[11px] text-[var(--ink)] outline-none"
      />
      {open ? (
        <div className="rounded-xl elevated-surface p-1 space-y-0.5">
          {matches.length === 0 ? (
            <div className="px-2 py-1 text-[10px] text-[var(--ink-subtle)]">No blocks</div>
          ) : (
            matches.map((m, i) => (
              <button
                key={m}
                type="button"
                onClick={() => insert(m)}
                className={`w-full px-2 py-1 rounded-md text-left text-[10.5px] font-medium cursor-pointer ${
                  i === clamped ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]' : 'text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
                }`}
              >
                {m}
              </button>
            ))
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setVal('/')}
          className="self-start text-[10.5px] font-medium text-[var(--accent-text)] cursor-pointer hover:underline"
        >
          Insert / trigger
        </button>
      )}
    </div>
  );
}

const CREATE_ITEMS = [
  { id: 'doc', label: 'Document', Icon: FileText },
  { id: 'sheet', label: 'Spreadsheet', Icon: Table2 },
  { id: 'board', label: 'Board', Icon: LayoutGrid },
  { id: 'folder', label: 'Folder', Icon: Folder },
] as const;

function CreateMenuMorphDemo() {
  const [crafted, setCrafted] = useState(true);
  const [open, setOpen] = useState(false);
  const [lastCreated, setLastCreated] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const statusTimerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (statusTimerRef.current !== null) clearTimeout(statusTimerRef.current);
  }, []);

  const closeMenu = () => {
    setOpen(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const handleSelect = (label: string) => {
    setLastCreated(`Created ${label}`);
    if (statusTimerRef.current !== null) clearTimeout(statusTimerRef.current);
    statusTimerRef.current = window.setTimeout(() => setLastCreated(null), 1600);
    closeMenu();
  };

  return (
    <div
      className="flex flex-col items-center gap-1.5"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          e.stopPropagation();
          closeMenu();
        }
      }}
    >
      <div className="flex items-center gap-2">
        <DemoModeToggle
          crafted={crafted}
          onChange={setCrafted}
          craftedLabel="Morph"
          naiveLabel="Pop"
        />
        {lastCreated && (
          <span role="status" className="text-[10px] font-medium text-[var(--accent-text)] whitespace-nowrap">
            {lastCreated}
          </span>
        )}
      </div>
      <div className="relative h-[134px] w-[220px] flex items-start justify-center pt-0.5">
        <div
          data-open={open}
          className={`relative overflow-hidden ${
            crafted
              ? 'transition-[width,height,border-radius,background-color,box-shadow] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'
              : 'transition-none'
          } ${
            open
              ? 'w-[216px] h-[132px] rounded-2xl bg-[var(--surface)] text-[var(--ink)] shadow-[0_0_0_1px_var(--ring-strong),0_12px_28px_-12px_rgba(0,0,0,0.28)]'
              : 'w-[104px] h-[34px] rounded-full bg-[var(--ink)] text-[var(--bg)] shadow-[0_2px_8px_-2px_rgba(0,0,0,0.24)]'
          }`}
        >
          <button
            ref={triggerRef}
            type="button"
            aria-expanded={open}
            aria-haspopup="menu"
            onClick={() => (open ? closeMenu() : setOpen(true))}
            className={`w-full flex items-center px-3 cursor-pointer ${
              open ? 'h-8 justify-between border-b border-[var(--ring)] text-[var(--ink)]' : 'h-[34px] justify-center gap-1.5 text-[var(--bg)]'
            }`}
          >
            <span className="text-[11px] font-semibold whitespace-nowrap">Create</span>
            <Plus
              className={`w-3.5 h-3.5 shrink-0 ${
                crafted ? 'transition-transform duration-200 motion-reduce:transition-none' : ''
              } ${open ? 'rotate-45 text-[var(--ink-muted)]' : 'rotate-0'}`}
            />
          </button>
          <div
            role="menu"
            aria-label="Create new item"
            className={`p-1 space-y-0.5 ${
              crafted ? 'transition-opacity duration-150 delay-75 motion-reduce:transition-none' : ''
            } ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
          >
            {CREATE_ITEMS.map(({ id, label, Icon }, idx) => (
              <button
                key={id}
                type="button"
                role="menuitem"
                tabIndex={open ? 0 : -1}
                onClick={() => handleSelect(label)}
                style={crafted ? { transitionDelay: open ? `${idx * 25}ms` : '0ms' } : undefined}
                className={`w-full h-[21px] px-2 rounded-lg flex items-center gap-2 text-left text-[10.5px] font-medium text-[var(--ink)] hover:bg-[var(--surface-subtle)] cursor-pointer ${
                  crafted ? 'transition-[opacity,transform,background-color] duration-150 motion-reduce:transition-none' : ''
                } ${open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'}`}
              >
                <Icon className="w-3 h-3 text-[var(--ink-muted)] shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export const NAVIGATION_ERGONOMICS_DEMOS = {
  'command-menu': CommandMenuDemo,
  'shortcut-hints': ShortcutHintsDemo,
  'traveling-tooltip': TravelingTooltipDemo,
  'dropdown-menus': DropdownMenusDemo,
  'amazon-safe-triangle': AmazonSafeTriangleDemo,
  'hit-slop': HitSlopDemo,
  'roving-tabindex': RovingTabindexDemo,
  'focus-visible-polish': FocusVisiblePolishDemo,
  'scroll-shadow-sticky-header': ScrollShadowStickyHeaderDemo,
  'checkbox-no-dead-zone': CheckboxNoDeadZoneDemo,
  'url-synced-filter-state': UrlSyncedFilterStateDemo,
  'alignment-line-reduction': AlignmentLineReductionDemo,
  'zero-flicker-hover-gaps': ZeroFlickerHoverGapsDemo,
  'details-fragment-deep-link': DetailsFragmentDeepLinkDemo,
  'brushing-and-linking': BrushingAndLinkingDemo,
  'notion-slash-command-menu': NotionSlashCommandMenuDemo,
  'create-menu-morph': CreateMenuMorphDemo,
};
