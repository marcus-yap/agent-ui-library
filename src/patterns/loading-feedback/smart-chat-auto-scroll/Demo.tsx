import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../../utils/motion';

export function Demo() {
  const [msgs, setMsgs] = useState([
    'Chunk 1: Checking layout rhythm…',
    'Chunk 2: Aligning tokens…',
    'Chunk 3: Auditing contrast…',
    'Chunk 4: Applying ease-out…',
  ]);
  const [pinned, setPinned] = useState(true);
  const [running, setRunning] = useState(() => !prefersReducedMotion());
  const feedRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setMsgs((prev) => {
        const nextNum = prev.length + 1;
        const base = prev.length > 14 ? prev.slice(-10) : prev;
        return [...base, `Chunk ${nextNum}: Streaming response line…`];
      });
    }, 1500);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    const el = feedRef.current;
    if (pinned && el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [msgs, pinned]);

  return (
    <div className="flex flex-col items-center gap-2 w-56">
      <div className="relative w-full">
      <div
        ref={feedRef}
        onScroll={(e) => {
          const el = e.currentTarget;
          setPinned(el.scrollHeight - el.scrollTop - el.clientHeight < 22);
        }}
        tabIndex={0}
        role="group"
        aria-label="Scrollable example"
        className="h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] p-2 overflow-y-auto demo-scroll overscroll-contain space-y-1 text-[10px] text-[var(--ink-muted)]"
      >
        {msgs.map((m, i) => (
          <div key={`${m}-${i}`} className="px-2 py-1 rounded-md bg-[var(--surface-subtle)]">
            {m}
          </div>
        ))}
      </div>
      {!pinned && (
        <button
          type="button"
          onClick={() => {
            setPinned(true);
            if (feedRef.current) feedRef.current.scrollTop = feedRef.current.scrollHeight;
          }}
          className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[var(--ink)] text-[var(--bg)] text-[9.5px] font-medium shadow-md cursor-pointer"
        >
          Jump to latest ↓
        </button>
      )}
      </div>
      <button
        type="button"
        onClick={() => setRunning((r) => !r)}
        className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink-muted)] cursor-pointer"
      >
        {running ? 'Pause' : 'Play'}
      </button>
    </div>
  );
}
