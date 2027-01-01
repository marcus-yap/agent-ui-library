import { useEffect, useRef, useState } from 'react';
import { Archive, Undo2 } from 'lucide-react';

export function Demo() {
  const [archived, setArchived] = useState(false);
  const [toastKey, setToastKey] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
  }, []);

  const archive = () => {
    setArchived(true);
    setToastKey((k) => k + 1);
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setArchived(false), 4500);
  };

  const undo = () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    setArchived(false);
  };

  return (
    <div className="relative w-60 h-24 flex flex-col items-center justify-center">
      {!archived ? (
        <div className="w-full px-3 py-2.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-between">
          <span className="text-xs font-medium text-[var(--ink)]">Q4 Release Notes</span>
          <button
            type="button"
            onClick={archive}
            className="px-2 py-1 rounded-md text-[11px] font-medium text-[var(--ink-muted)] hover:text-red-600 hover:bg-red-500/10 inline-flex items-center gap-1 cursor-pointer"
          >
            <Archive className="w-3 h-3" />
            Archive
          </button>
        </div>
      ) : (
        <div
          key={toastKey}
          className="w-full rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 overflow-hidden shadow-lg demo-fade-in"
        >
          <div className="px-3 py-2.5 flex items-center justify-between text-xs">
            <span>Item archived</span>
            <button
              type="button"
              onClick={undo}
              className="font-semibold text-blue-300 dark:text-blue-700 inline-flex items-center gap-1 hover:underline cursor-pointer"
            >
              <Undo2 className="w-3 h-3" />
              Undo
            </button>
          </div>
          <div className="h-0.5 w-full bg-white/15 dark:bg-black/15">
            <div className="h-full bg-blue-400 dark:bg-blue-600 demo-toast-timer" />
          </div>
        </div>
      )}
    </div>
  );
}
