import { useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';

export function Demo() {
  const [status, setStatus] = useState<'idle' | 'pending' | 'done'>('idle');
  const [showSpinner, setShowSpinner] = useState(false);
  const [lastMs, setLastMs] = useState<number | null>(null);
  const spinTimer = useRef<number | null>(null);
  const endTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (spinTimer.current !== null) clearTimeout(spinTimer.current);
    if (endTimer.current !== null) clearTimeout(endTimer.current);
  }, []);

  const run = (ms: number) => {
    if (spinTimer.current !== null) clearTimeout(spinTimer.current);
    if (endTimer.current !== null) clearTimeout(endTimer.current);
    setStatus('pending');
    setShowSpinner(false);
    setLastMs(ms);
    spinTimer.current = window.setTimeout(() => setShowSpinner(true), 200);
    endTimer.current = window.setTimeout(() => {
      if (spinTimer.current !== null) clearTimeout(spinTimer.current);
      setShowSpinner(false);
      setStatus('done');
    }, ms);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => run(120)}
          className="px-3 py-1.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-xs font-medium text-[var(--ink)] active:scale-95 cursor-pointer"
        >
          Fast 120ms
        </button>
        <button
          type="button"
          onClick={() => run(900)}
          className="px-3 py-1.5 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-xs font-medium active:scale-95 cursor-pointer"
        >
          Slow 900ms
        </button>
      </div>
      <div className="h-6 flex items-center gap-1.5 text-xs text-[var(--ink-muted)] tabular-nums">
        {status === 'pending' && showSpinner && (
          <>
            <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--accent-text)]" />
            <span>Spinner shown (&gt;200ms)</span>
          </>
        )}
        {status === 'pending' && !showSpinner && <span>Waiting quietly (&lt;200ms)...</span>}
        {status === 'done' && (
          <span className="text-emerald-700 dark:text-emerald-400">
            Done in {lastMs}ms ({lastMs && lastMs < 200 ? 'no spinner flash' : 'spinner shown'})
          </span>
        )}
        {status === 'idle' && <span>200ms delay threshold</span>}
      </div>
    </div>
  );
}
