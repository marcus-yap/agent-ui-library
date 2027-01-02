import { useEffect, useRef, useState } from 'react';
import type { ComponentProps } from 'react';
import { Undo2, X } from 'lucide-react';
import { useDragAway } from '../hooks/useDragAway';
import { prefersReducedMotion } from '../utils/motion';

export interface ToastNotice {
  id: number;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface UndoToastProps {
  toasts: ToastNotice[];
  onDismiss: (id: number) => void;
}

const AUTO_DISMISS_MS = 5000;

/** A toast that people can swipe away to the left or right. */
function SwipeRow({ onAway, ...props }: { onAway: () => void } & ComponentProps<'div'>) {
  const ref = useRef<HTMLDivElement | null>(null);
  const swipe = useDragAway({
    target: ref,
    direction: 'side',
    onAway: (distance) => {
      if (prefersReducedMotion()) return onAway();
      const gone = ref.current?.animate(
        { translate: [`${distance}px 0`, `${Math.sign(distance) * 120}% 0`], opacity: [1, 0] },
        { duration: 160, easing: 'ease-out', fill: 'forwards' },
      );
      if (gone) gone.onfinish = onAway;
      else onAway();
    },
  });
  return <div ref={ref} {...swipe} {...props} />;
}

export function UndoToast({ toasts, onDismiss }: UndoToastProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = hovered || focused;
  const remainingRef = useRef<Map<number, number>>(new Map());
  const startedAtRef = useRef<number>(Date.now());
  const timersRef = useRef<Map<number, number>>(new Map());

  const clearTimers = () => {
    for (const id of timersRef.current.values()) {
      window.clearTimeout(id);
    }
    timersRef.current.clear();
  };

  useEffect(() => {
    const activeIds = new Set(toasts.map((t) => t.id));
    for (const key of Array.from(remainingRef.current.keys())) {
      if (!activeIds.has(key)) remainingRef.current.delete(key);
    }
    for (const t of toasts) {
      if (!remainingRef.current.has(t.id)) {
        remainingRef.current.set(t.id, AUTO_DISMISS_MS);
      }
    }

    clearTimers();
    if (paused || toasts.length === 0) return;

    startedAtRef.current = Date.now();
    for (const t of toasts) {
      const rem = remainingRef.current.get(t.id) ?? AUTO_DISMISS_MS;
      const timer = window.setTimeout(() => {
        remainingRef.current.delete(t.id);
        onDismiss(t.id);
      }, Math.max(250, rem));
      timersRef.current.set(t.id, timer);
    }

    return () => {
      const elapsed = Date.now() - startedAtRef.current;
      for (const [id] of timersRef.current.entries()) {
        const prev = remainingRef.current.get(id) ?? AUTO_DISMISS_MS;
        remainingRef.current.set(id, Math.max(250, prev - elapsed));
      }
      clearTimers();
    };
  }, [toasts, paused, onDismiss]);

  useEffect(() => () => clearTimers(), []);

  // A toast that goes away under the pointer or with the focus sends no leave or blur event.
  const empty = toasts.length === 0;
  const regionRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (empty) setHovered(false);
    if (!regionRef.current?.contains(document.activeElement)) setFocused(false);
  }, [toasts, empty]);

  const visible = toasts.slice(-3).reverse();

  // The region stays in the page when it is empty. Screen readers announce only changes to a region they know.
  return (
    <div
      ref={regionRef}
      role="status"
      aria-live="polite"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
      className="fixed top-16 right-4 sm:right-5 z-[60] w-[calc(100vw-2rem)] max-w-[300px] pointer-events-none"
      style={{ height: empty ? 0 : paused ? `${visible.length * 58}px` : '56px' }}
    >
      {visible.map((toast, depth) => (
        <SwipeRow
          key={toast.id}
          onAway={() => onDismiss(toast.id)}
          style={{
            transform: paused
              ? `translateY(${depth * 56}px) scale(1)`
              : `translateY(${depth * 7}px) scale(${1 - depth * 0.045})`,
            opacity: paused ? 1 : Math.max(0.55, 1 - depth * 0.22),
            zIndex: 30 - depth,
          }}
          className="toast-enter pointer-events-auto touch-pan-y select-none absolute inset-x-0 top-0 overflow-hidden rounded-2xl bg-[var(--surface-elevated)] shadow-[var(--shadow-elevated)] px-3.5 py-2.5 flex items-center justify-between gap-2.5 transition-[transform,opacity] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <span className="text-[12.5px] font-medium text-[var(--ink)] truncate min-w-0">
            {toast.message}
          </span>
          <div className="flex items-center gap-1 shrink-0">
            {toast.onAction && (
              <button
                type="button"
                onClick={() => {
                  toast.onAction?.();
                  onDismiss(toast.id);
                }}
                className="h-7 px-2.5 rounded-full bg-[var(--accent-soft)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] text-[var(--accent-text)] text-[11.5px] font-semibold inline-flex items-center gap-1 active:scale-[0.96] transition-[background-color,color,transform] duration-150 cursor-pointer"
              >
                <Undo2 className="w-3 h-3" />
                <span>{toast.actionLabel ?? 'Undo'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="w-6 h-6 rounded-full hover:bg-[var(--surface-subtle)] text-[var(--ink-subtle)] hover:text-[var(--ink)] inline-flex items-center justify-center transition-[background-color,color] duration-150 cursor-pointer hit-slop-touch"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
          <span
            aria-hidden="true"
            className="demo-toast-timer absolute inset-x-0 bottom-0 h-[2px] bg-[var(--accent)]/80"
            style={{
              animationDuration: `${AUTO_DISMISS_MS}ms`,
              animationPlayState: paused ? 'paused' : 'running',
            }}
          />
        </SwipeRow>
      ))}
    </div>
  );
}
