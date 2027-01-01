import { useEffect, useRef, useState } from 'react';

export function Demo() {
  const [chapter, setChapter] = useState<'hero' | 'tabs'>('hero');
  const [pull, setPull] = useState(0);
  const timerRef = useRef<number | null>(null);
  const dragStartY = useRef<number | null>(null);

  const resetPullLater = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setPull(0), 220);
  };

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  const applyDelta = (delta: number) => {
    if (chapter === 'hero' && delta > 0) {
      setPull((prev) => {
        const next = Math.min(1, prev + Math.min(0.42, delta / 140));
        if (next >= 1) {
          if (timerRef.current !== null) window.clearTimeout(timerRef.current);
          window.setTimeout(() => {
            setChapter('tabs');
            setPull(0);
          }, 90);
        } else {
          resetPullLater();
        }
        return next;
      });
    } else if (chapter === 'tabs' && delta < 0) {
      setPull((prev) => {
        const next = Math.min(1, prev + Math.min(0.42, Math.abs(delta) / 140));
        if (next >= 1) {
          if (timerRef.current !== null) window.clearTimeout(timerRef.current);
          window.setTimeout(() => {
            setChapter('hero');
            setPull(0);
          }, 90);
        } else {
          resetPullLater();
        }
        return next;
      });
    }
  };

  const progress = Math.round(pull * 100);

  return (
    <div className="w-56 flex flex-col gap-2" data-scroll-isolated="true">
      <div
        onWheel={(e) => {
          e.preventDefault();
          e.stopPropagation();
          applyDelta(e.deltaY);
        }}
        onPointerDown={(e) => {
          dragStartY.current = e.clientY;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (dragStartY.current === null) return;
          const dy = dragStartY.current - e.clientY;
          if (Math.abs(dy) > 4) {
            applyDelta(dy * 0.7);
            dragStartY.current = e.clientY;
          }
        }}
        onPointerUp={() => {
          dragStartY.current = null;
          if (pull < 1) resetPullLater();
        }}
        className="relative h-24 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden select-none touch-none cursor-ns-resize"
      >
        {/* Two stacked miniature chapters */}
        <div
          className="w-full h-[200%] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform:
              chapter === 'hero'
                ? `translateY(${-pull * 14}%)`
                : `translateY(${-50 + pull * 14}%)`,
          }}
        >
          <div className="h-1/2 p-2.5 flex flex-col items-center justify-center bg-gradient-to-b from-[var(--surface)] to-[var(--surface-subtle)] gap-1">
            <span className="text-[11px] font-semibold tracking-tight text-[var(--ink)]">
              Overview Hero
            </span>
            <span className="text-[9.5px] text-[var(--ink-subtle)]">
              {pull > 0 && chapter === 'hero' ? `Resistance ${progress}%` : 'Scroll ↓ or drag'}
            </span>
          </div>
          <div className="h-1/2 p-2.5 flex flex-col items-center justify-center bg-[var(--accent-soft)]/50 gap-1.5">
            <div className="flex gap-1">
              <span className="px-2 py-0.5 rounded-full bg-[var(--surface)] text-[9px] font-medium text-[var(--ink)] shadow-sm">
                Patterns
              </span>
              <span className="px-2 py-0.5 rounded-full text-[9px] text-[var(--ink-muted)]">
                HIG
              </span>
              <span className="px-2 py-0.5 rounded-full text-[9px] text-[var(--ink-muted)]">
                Prompts
              </span>
            </div>
            <span className="text-[9.5px] text-[var(--accent-text)]">
              {pull > 0 && chapter === 'tabs' ? `Pulling back ${progress}%` : 'Snapped to tabs ↑'}
            </span>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[var(--ring)]">
          <div
            className="h-full bg-[var(--accent)] origin-left transition-transform duration-75"
            style={{ transform: `scaleX(${pull})` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-[10.5px]">
        <button
          type="button"
          onClick={() => {
            setPull(0);
            setChapter((c) => (c === 'hero' ? 'tabs' : 'hero'));
          }}
          className="font-medium text-[var(--accent-text)] cursor-pointer hover:underline"
        >
          {chapter === 'hero' ? 'Push ↓ to tabs' : 'Pull ↑ to hero'}
        </button>
        <span className="font-mono tabular-nums text-[var(--ink-subtle)]">{progress}%</span>
      </div>
    </div>
  );
}
