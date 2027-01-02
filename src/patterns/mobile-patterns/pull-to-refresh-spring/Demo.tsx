import { useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { DemoModeToggle } from '../../DemoModeToggle';

export function Demo() {
  const [pull, setPull] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [crafted, setCrafted] = useState(true);
  const [version, setVersion] = useState(1);
  const startY = useRef(0);
  const refreshTimerRef = useRef<number | null>(null);
  const threshold = 44;
  const pct = Math.min(1, pull / threshold);

  useEffect(() => () => {
    if (refreshTimerRef.current !== null) clearTimeout(refreshTimerRef.current);
  }, []);

  const finishRefresh = () => {
    setRefreshing(true);
    setPull(crafted ? 36 : 0);
    if (refreshTimerRef.current !== null) clearTimeout(refreshTimerRef.current);
    refreshTimerRef.current = window.setTimeout(() => {
      setRefreshing(false);
      setPull(0);
      setVersion((v) => v + 1);
    }, crafted ? 700 : 240);
  };

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (refreshing) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    startY.current = e.clientY;
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const raw = Math.max(0, e.clientY - startY.current);
    if (!crafted) {
      if (raw >= 24) {
        setDragging(false);
        finishRefresh();
      }
      return;
    }
    setPull(Math.min(58, raw * 0.55));
  };
  const onUp = () => {
    setDragging(false);
    if (!crafted) {
      setPull(0);
      return;
    }
    if (pull >= threshold) {
      finishRefresh();
    } else {
      setPull(0);
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <DemoModeToggle
        crafted={crafted}
        onChange={(v) => {
          setCrafted(v);
          setPull(0);
          setRefreshing(false);
        }}
        craftedLabel="Damped ring"
        naiveLabel="Instant"
      />
      <div
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className="relative w-52 h-28 rounded-2xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden select-none touch-none cursor-grab active:cursor-grabbing"
      >
        {crafted && (
          <div
            className="absolute top-2 left-1/2 -translate-x-1/2 flex items-center justify-center"
            style={{ opacity: pull > 6 || refreshing ? 1 : 0 }}
          >
            {refreshing ? (
              <Loader2 className="w-4 h-4 text-[var(--accent-text)] animate-spin" />
            ) : (
              <svg viewBox="0 0 24 24" className="w-4 h-4 -rotate-90">
                <circle cx="12" cy="12" r="9" fill="none" stroke="rgba(113,113,122,0.25)" strokeWidth="2.5" />
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.5"
                  strokeDasharray="56.5"
                  strokeDashoffset={56.5 * (1 - pct)}
                  strokeLinecap="round"
                />
              </svg>
            )}
          </div>
        )}
        <div
          className="p-2.5 space-y-1.5"
          style={{
            transform: `translateY(${crafted ? pull : 0}px)`,
            transition: dragging || !crafted ? 'none' : 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <div className="h-9 rounded-lg bg-[var(--surface-subtle)] px-2.5 flex items-center justify-between text-[11px]">
            <span className="font-medium text-[var(--ink)]">Feed v{version}</span>
            {refreshing ? (
              <span role="status" className="text-[10px] text-[var(--ink-subtle)]">Refreshing…</span>
            ) : (
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={finishRefresh}
                className="text-[10px] font-medium text-[var(--accent-text)] cursor-pointer"
              >
                Pull, or tap to refresh
              </button>
            )}
          </div>
          <div className="h-9 rounded-lg bg-[var(--surface-subtle)] px-2.5 flex items-center text-[11px] text-[var(--ink-muted)]">
            {crafted ? 'Latest design notes' : 'Snaps with no progress cue'}
          </div>
        </div>
      </div>
    </div>
  );
}
