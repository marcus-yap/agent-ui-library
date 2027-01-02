import { useState } from 'react';
import { useLater } from '../../useLater';

export function Demo() {
  const later = useLater();
  const [enabled, setEnabled] = useState(false);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  const attempt = () => {
    if (busy) return;
    setError(false);
    setEnabled(true);
    setBusy(true);
    later(() => {
      setEnabled(false);
      setError(true);
      setBusy(false);
    }, 550);
  };

  return (
    <div className="w-56 flex flex-col gap-2">
      <div className="p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-between">
        <span className="text-xs font-medium text-[var(--ink)]">Auto-deploy</span>
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          aria-label="Test failing optimistic toggle"
          onClick={attempt}
          className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 cursor-pointer ${
            enabled ? 'bg-[var(--accent)]' : 'bg-zinc-300 dark:bg-zinc-700'
          }`}
        >
          <span
            className="block w-5 h-5 rounded-full bg-white shadow transition-transform duration-200"
            style={{ transform: enabled ? 'translateX(20px)' : 'translateX(0)' }}
          />
        </button>
      </div>
      <div className="h-5 flex items-center justify-between px-1 text-[11px]">
        {busy && <span className="text-[var(--ink-subtle)]">Saving...</span>}
        {error && (
          <>
            <span className="text-red-600 dark:text-red-400">Save failed. Rolled back.</span>
            <button type="button" onClick={attempt} className="font-medium text-[var(--accent-text)] cursor-pointer">
              Retry
            </button>
          </>
        )}
        {!busy && !error && <span className="text-[var(--ink-subtle)]">Simulates HTTP 500 error</span>}
      </div>
    </div>
  );
}
