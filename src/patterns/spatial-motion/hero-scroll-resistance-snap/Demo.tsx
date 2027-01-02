import { useEffect, useRef, useState } from 'react';

type Chapter = 'hero' | 'tabs';

const PUSH_PX = 135;
const MAX_STEP = 75;
const SPRING_BACK_MS = 200;

export function Demo() {
  const [chapter, setChapter] = useState<Chapter>('hero');
  const [pull, setPull] = useState(0);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const pushed = useRef(0);
  const dragFrom = useRef<number | null>(null);
  const springTimer = useRef(0);
  const snappedAt = useRef(0);

  const turnTo = (next: Chapter) => {
    window.clearTimeout(springTimer.current);
    pushed.current = 0;
    snappedAt.current = performance.now();
    setPull(0);
    setChapter(next);
  };

  /** Adds to the push. Down leaves the hero, and up leaves the tabs. Returns false if this chapter does not use it. */
  const push = (px: number) => {
    if (chapter === 'hero' ? px <= 0 : px >= 0) return false;
    pushed.current += Math.min(MAX_STEP, Math.abs(px));
    if (pushed.current >= PUSH_PX) {
      turnTo(chapter === 'hero' ? 'tabs' : 'hero');
      return true;
    }
    setPull(pushed.current / PUSH_PX);
    window.clearTimeout(springTimer.current);
    // Only the look springs back. The push is kept, so the next step of a slow wheel gets through.
    if (dragFrom.current === null) springTimer.current = window.setTimeout(() => setPull(0), SPRING_BACK_MS);
    return true;
  };

  // React adds wheel listeners as passive, and those cannot hold the page.
  useEffect(() => {
    const frame = frameRef.current!;
    let pointed = false; // a card that scrolls under a still mouse must not catch the wheel
    const onPointerMove = (e: PointerEvent) => {
      if (e.movementX || e.movementY) pointed = true;
    };
    const onPointerLeave = () => {
      pointed = false;
    };
    const onWheel = (e: WheelEvent) => {
      if (!pointed || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const settling = performance.now() - snappedAt.current < 400;
      if (settling || push(e.deltaY)) e.preventDefault();
    };
    frame.addEventListener('pointermove', onPointerMove);
    frame.addEventListener('pointerleave', onPointerLeave);
    frame.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      frame.removeEventListener('pointermove', onPointerMove);
      frame.removeEventListener('pointerleave', onPointerLeave);
      frame.removeEventListener('wheel', onWheel);
    };
  }, [chapter]);

  useEffect(() => () => window.clearTimeout(springTimer.current), []);

  const release = () => {
    if (dragFrom.current === null) return;
    dragFrom.current = null;
    pushed.current = 0;
    setPull(0);
  };

  const progress = Math.round(pull * 100);

  return (
    <div className="w-56 flex flex-col gap-2">
      <div
        ref={frameRef}
        onPointerDown={(e) => {
          dragFrom.current = e.clientY;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (dragFrom.current === null) return;
          const moved = dragFrom.current - e.clientY;
          if (Math.abs(moved) <= 4) return;
          dragFrom.current = e.clientY;
          if (performance.now() - snappedAt.current > 400) push(moved * 1.6);
        }}
        onPointerUp={release}
        onPointerCancel={release}
        className="relative h-24 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden select-none touch-none cursor-ns-resize"
      >
        {/* Two stacked miniature chapters */}
        <div
          className="w-full h-[200%] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `translateY(${chapter === 'hero' ? -pull * 14 : -50 + pull * 14}%)` }}
        >
          <div className="h-1/2 p-2.5 flex flex-col items-center justify-center bg-gradient-to-b from-[var(--surface)] to-[var(--surface-subtle)] gap-1">
            <span className="text-[11px] font-semibold tracking-tight text-[var(--ink)]">Overview Hero</span>
            <span className="text-[9.5px] text-[var(--ink-subtle)]">
              {pull > 0 && chapter === 'hero' ? 'Keep going' : 'Scroll ↓ or drag'}
            </span>
          </div>
          <div className="h-1/2 p-2.5 flex flex-col items-center justify-center bg-[var(--accent-soft)]/50 gap-1.5">
            <div className="flex gap-1">
              <span className="px-2 py-0.5 rounded-full bg-[var(--surface)] text-[9px] font-medium text-[var(--ink)] shadow-sm">
                Patterns
              </span>
              <span className="px-2 py-0.5 rounded-full text-[9px] text-[var(--ink-muted)]">HIG</span>
              <span className="px-2 py-0.5 rounded-full text-[9px] text-[var(--ink-muted)]">Prompts</span>
            </div>
            <span className="text-[9.5px] text-[var(--accent-text)]">
              {pull > 0 && chapter === 'tabs' ? 'Keep going' : 'Snapped to tabs ↑'}
            </span>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[var(--ring)]">
          <div
            className="h-full bg-[var(--accent)] origin-left transition-transform duration-75 motion-reduce:transition-none"
            style={{ transform: `scaleX(${pull})` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-[10.5px]">
        <button
          type="button"
          onClick={() => turnTo(chapter === 'hero' ? 'tabs' : 'hero')}
          className="font-medium text-[var(--accent-text)] cursor-pointer hover:underline"
        >
          {chapter === 'hero' ? 'Push ↓ to tabs' : 'Pull ↑ to hero'}
        </button>
        <span className="font-mono tabular-nums text-[var(--ink-subtle)]">{progress}%</span>
      </div>
    </div>
  );
}
