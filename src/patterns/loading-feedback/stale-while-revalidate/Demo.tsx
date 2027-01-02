import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { useLater } from '../../useLater';

export function Demo() {
  const later = useLater();
  const [visits, setVisits] = useState(1240);
  const [updating, setUpdating] = useState(false);

  const refresh = () => {
    if (updating) return;
    setUpdating(true);
    later(() => {
      setVisits((v) => v + 12 + Math.floor(Math.random() * 28));
      setUpdating(false);
    }, 750);
  };

  return (
    <div className="w-56 p-3.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-[var(--ink-muted)]">Visits today</span>
        <span className="text-[10px] text-[var(--accent-text)] font-medium">
          {updating ? 'Revalidating...' : 'Cached'}
        </span>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-semibold tabular-nums text-[var(--ink)]">
          {visits.toLocaleString()}
        </span>
        <button
          type="button"
          onClick={refresh}
          className="px-2.5 py-1 rounded-lg bg-[var(--surface-subtle)] text-[var(--ink)] text-[11px] font-medium inline-flex items-center gap-1 hover:opacity-90 active:scale-95 transition cursor-pointer"
        >
          <RefreshCw className={`w-3 h-3 ${updating ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>
    </div>
  );
}
