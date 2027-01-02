import { useRef, useState } from 'react';
import { ByInput } from '../../touch';

export function Demo() {
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const hold = useRef(0);
  const held = useRef(false);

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
      onClick={() => {
        // The click that ends a long press must not close the menu it opened.
        if (held.current) held.current = false;
        else setMenu(null);
      }}
      // iPhones send no contextmenu event, so time the press.
      onPointerDown={(e) => {
        held.current = false;
        if (e.pointerType === 'mouse' || (e.target as Element).closest('button')) return;
        const { clientX, clientY } = e;
        hold.current = window.setTimeout(() => {
          held.current = true;
          openAt(clientX, clientY);
        }, 450);
      }}
      onPointerUp={() => window.clearTimeout(hold.current)}
      onPointerCancel={() => window.clearTimeout(hold.current)}
      onContextMenu={(e) => {
        e.preventDefault();
        openAt(e.clientX, e.clientY);
      }}
      className="touch-pan-y select-none relative w-60 h-32 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-center justify-center text-xs text-[var(--ink-muted)] overflow-hidden"
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          openAt(e.clientX, e.clientY);
        }}
        className="px-3 py-1.5 rounded-lg bg-[var(--surface-subtle)] text-[var(--ink)] font-medium cursor-pointer"
      >
        <ByInput mouse="Right-click, or click here" touch="Hold the box, or tap here" />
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
