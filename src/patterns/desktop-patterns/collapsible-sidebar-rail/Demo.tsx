import { useRef, useState } from 'react';
import { PanelLeft } from 'lucide-react';
import { ByInput } from '../../touch';

export function Demo() {
  const [collapsed, setCollapsed] = useState(true);
  const [peek, setPeek] = useState(false);
  const swipeFrom = useRef<number | null>(null);

  return (
    <div
      // On touch, swipe right to open the rail and left to close it.
      onPointerDown={(e) => {
        swipeFrom.current = e.pointerType === 'mouse' ? null : e.clientX;
      }}
      onPointerMove={(e) => {
        if (swipeFrom.current === null || !collapsed) return;
        const moved = e.clientX - swipeFrom.current;
        if (Math.abs(moved) > 24) setPeek(moved > 0);
      }}
      onPointerUp={() => {
        swipeFrom.current = null;
      }}
      className="touch-pan-y select-none relative w-60 h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden flex"
    >
      {/* Persistent or peeking sidebar */}
      <div
        onPointerLeave={(e) => e.pointerType === 'mouse' && setPeek(false)}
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
          onPointerEnter={(e) => e.pointerType === 'mouse' && setPeek(true)}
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
          {collapsed ? <ByInput mouse="Hover left edge to peek" touch="Swipe right to peek" /> : 'Sidebar pinned'}
        </span>
      </div>
    </div>
  );
}
