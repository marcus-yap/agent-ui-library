import { useEffect, useState } from 'react';
import { Loader2, RefreshCw } from 'lucide-react';
import { DemoModeToggle } from '../../DemoModeToggle';

export function Demo() {
  const [loading, setLoading] = useState(true);
  const [crafted, setCrafted] = useState(true);
  useEffect(() => {
    if (!loading) return;
    const t = window.setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, [loading, crafted]);

  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <DemoModeToggle
        crafted={crafted}
        onChange={(v) => {
          setCrafted(v);
          setLoading(true);
        }}
        craftedLabel="Skeleton"
        naiveLabel="Spinner"
      />
      <div className="w-full p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-center gap-3">
        {loading ? (
          crafted ? (
            <>
              <div className="w-9 h-9 rounded-full demo-shimmer shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-3/4 rounded demo-shimmer" />
                <div className="h-2.5 w-1/2 rounded demo-shimmer" />
              </div>
            </>
          ) : (
            <div className="h-8 flex items-center justify-center">
              <Loader2 className="w-4 h-4 animate-spin text-[var(--ink-subtle)]" />
            </div>
          )
        ) : (
          <div className="flex items-center gap-3 w-full demo-fade-in">
            <div className="w-9 h-9 rounded-full bg-[var(--accent)] text-[var(--on-accent)] text-xs font-semibold flex items-center justify-center shrink-0">
              CL
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[var(--ink)] truncate">Charles Liu</div>
              <div className="text-[11px] text-[var(--ink-muted)] truncate">Motion designer</div>
            </div>
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={() => setLoading(true)}
        className="px-3 py-0.5 rounded-full text-[11px] font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink-muted)] hover:text-[var(--ink)] inline-flex items-center gap-1 cursor-pointer"
      >
        <RefreshCw className="w-3 h-3" />
        Reload
      </button>
    </div>
  );
}
