import { useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';

const PAGE = 4;
const TOTAL = 16;
const TREES = ['Alder', 'Ash', 'Beech', 'Birch', 'Cedar', 'Cherry', 'Elm', 'Fir', 'Hazel', 'Holly', 'Hornbeam', 'Juniper', 'Larch', 'Linden', 'Maple', 'Oak'];
const MODES = [
  { id: 'button', label: 'Load more' },
  { id: 'scroll', label: 'Infinite scroll' },
] as const;
type Mode = (typeof MODES)[number]['id'];

export function Demo() {
  const [mode, setMode] = useState<Mode>('button');
  const [count, setCount] = useState(PAGE);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const focusFrom = useRef<number | null>(null);
  const atEnd = count >= TOTAL;

  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(() => {
      setCount((c) => Math.min(TOTAL, c + PAGE));
      setLoading(false);
    }, 800);
    return () => window.clearTimeout(timer);
  }, [loading]);

  useEffect(() => {
    if (count > PAGE) setMessage(`${count} of ${TOTAL} trees shown`);
    // After a button load, continue from the first new row instead of the old button.
    if (focusFrom.current !== null && focusFrom.current < count) {
      (listRef.current?.children[focusFrom.current] as HTMLElement | undefined)?.focus({ preventScroll: true });
      focusFrom.current = null;
    }
  }, [count]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (mode !== 'scroll' || loading || atEnd || !sentinel) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setLoading(true), {
      root: scrollRef.current,
      rootMargin: '0px 0px 24px',
    });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [mode, loading, atEnd, count]);

  const change = (next: Mode) => {
    setMode(next);
    setCount(PAGE);
    setLoading(false);
    setMessage('');
    focusFrom.current = null;
    scrollRef.current?.scrollTo({ top: 0 });
  };

  return (
    <div className="w-[calc(100%-20px)] max-w-[300px] flex flex-col gap-2">
      <div role="group" aria-label="Paging style" className="p-0.5 grid grid-cols-2 rounded-lg bg-[var(--surface-hover)] text-[11.5px] font-medium">
        {MODES.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={mode === id}
            onClick={() => change(id)}
            className={`h-6 rounded-md transition-colors duration-150 cursor-pointer ${
              mode === id
                ? 'bg-[var(--surface)] text-[var(--ink)] shadow-[0_0_0_1px_var(--ring)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div
        ref={scrollRef}
        role="region"
        aria-label="Trees"
        tabIndex={0}
        className="h-[148px] overflow-y-auto overscroll-contain demo-scroll rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-xs"
      >
        <ul ref={listRef} className="px-1 pt-1">
          {TREES.slice(0, count).map((tree, i) => (
            <li
              key={tree}
              tabIndex={-1}
              className="h-7 px-2 rounded-md flex items-center justify-between text-[var(--ink)] focus-visible:-outline-offset-2"
            >
              {tree}
              <span className="text-[11px] tabular-nums text-[var(--ink-subtle)]">{i + 1}</span>
            </li>
          ))}
        </ul>
        <div ref={sentinelRef} className="h-9 px-2 flex items-center justify-center text-[11.5px] text-[var(--ink-muted)]">
          {atEnd ? (
            `That is all ${TOTAL} trees.`
          ) : mode === 'button' ? (
            <button
              type="button"
              aria-disabled={loading}
              onClick={() => {
                if (loading) return;
                focusFrom.current = count;
                setLoading(true);
              }}
              className="w-full h-7 rounded-lg bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] font-medium text-[var(--ink)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {loading && <Loader2 aria-hidden="true" className="w-3 h-3 animate-spin motion-reduce:animate-none" />}
              {loading ? 'Loading' : `Load ${Math.min(PAGE, TOTAL - count)} more`}
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5">
              <Loader2 aria-hidden="true" className="w-3 h-3 animate-spin motion-reduce:animate-none" />
              Loading more
            </span>
          )}
        </div>
        <p className="mt-1 px-3 py-2 border-t border-[var(--ring)] text-[11px] text-[var(--ink-muted)]">
          Page footer: help, contact, terms
        </p>
      </div>
      <span role="status" className="sr-only">
        {loading ? 'Loading more trees' : message}
      </span>
    </div>
  );
}
