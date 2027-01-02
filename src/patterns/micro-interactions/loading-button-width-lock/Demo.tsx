import { useState } from 'react';
import { useLater } from '../../useLater';

export function Demo() {
  const later = useLater();
  const [loading, setLoading] = useState(false);
  const trigger = () => {
    if (loading) return;
    setLoading(true);
    later(() => setLoading(false), 1100);
  };
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        aria-busy={loading}
        onClick={trigger}
        className="inline-grid place-items-center h-9 px-4 rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-xs font-medium active:scale-95 transition cursor-pointer"
      >
        <span className={`col-start-1 row-start-1 transition-opacity duration-150 ${loading ? 'opacity-0' : 'opacity-100'}`}>
          Save changes
        </span>
        {loading && (
          <span
            aria-label="Saving"
            className="col-start-1 row-start-1 w-3.5 h-3.5 rounded-full border-2 border-white/35 border-t-white animate-spin"
          />
        )}
      </button>
      <button
        type="button"
        className="h-9 px-3 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-xs font-medium text-[var(--ink-muted)]"
      >
        Cancel
      </button>
    </div>
  );
}
