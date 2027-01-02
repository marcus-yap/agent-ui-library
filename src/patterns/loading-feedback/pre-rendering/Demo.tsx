import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { ByInput } from '../../touch';
import { useLater } from '../../useLater';

export function Demo() {
  const later = useLater();
  const [tab, setTab] = useState<'overview' | 'metrics'>('overview');
  const [prefetched, setPrefetched] = useState(false);
  const [loading, setLoading] = useState(false);

  const select = (next: 'overview' | 'metrics') => {
    if (next === tab) return;
    if (next === 'metrics' && !prefetched) {
      setLoading(true);
      setTab(next);
      later(() => setLoading(false), 450);
    } else {
      setLoading(false);
      setTab(next);
    }
  };

  return (
    <div className="w-56 flex flex-col gap-2.5">
      <div className="flex gap-1.5">
        <button
          type="button"
          onClick={() => select('overview')}
          className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'overview' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
          }`}
        >
          Overview
        </button>
        <button
          type="button"
          onPointerEnter={() => setPrefetched(true)}
          onFocus={() => setPrefetched(true)}
          onClick={() => select('metrics')}
          className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'metrics' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
          }`}
        >
          Metrics {prefetched ? '•' : ''}
        </button>
      </div>
      <div className="h-14 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] px-3 flex items-center justify-between text-xs">
        {loading ? (
          <span className="text-[var(--ink-subtle)] inline-flex items-center gap-1.5">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            Cold loading (450ms)...
          </span>
        ) : tab === 'overview' ? (
          <span className="text-[var(--ink-muted)]"><ByInput mouse="Hover Metrics to prefetch." touch="A touch on Metrics starts the load." /></span>
        ) : (
          <span className="text-emerald-700 dark:text-emerald-400 font-medium">
            {prefetched ? 'Loaded at 0ms (prefetched)' : 'Loaded'}
          </span>
        )}
      </div>
      {prefetched && (
        <button
          type="button"
          onClick={() => {
            setTab('overview');
            setPrefetched(false);
          }}
          className="text-[11px] text-[var(--ink-subtle)] underline self-end cursor-pointer"
        >
          Reset cache
        </button>
      )}
    </div>
  );
}
