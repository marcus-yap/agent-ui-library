import { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';

// The skeleton, the content, and the light share one distance, duration, and curve, so the edge stays in one place.
const SWEEP = 'duration-[800ms] ease-[cubic-bezier(0.45,0,0.25,1)]';

export function Demo() {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(() => setLoading(false), 1100);
    return () => window.clearTimeout(timer);
  }, [loading]);

  // Motion runs only when content arrives. A new load shows the skeleton at once.
  const wipe = loading ? '' : `transition-[clip-path] ${SWEEP} motion-reduce:transition-none`;

  return (
    <div className="w-[calc(100%-20px)] max-w-[280px] flex flex-col items-center gap-3">
      <div
        aria-busy={loading}
        className="relative w-full h-[116px] rounded-xl overflow-hidden bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]"
      >
        <div
          aria-hidden="true"
          className={`absolute inset-0 p-3 flex gap-3 ${wipe}`}
          style={{ clipPath: loading ? 'inset(0)' : 'inset(0 0 0 calc(100% + 64px))' }}
        >
          <span className="w-[92px] h-[92px] rounded-lg bg-[var(--surface-hover)]" />
          <span className="flex-1 pt-1.5 flex flex-col gap-2.5">
            <span className="h-3.5 w-4/5 rounded bg-[var(--surface-hover)]" />
            <span className="h-2.5 w-full rounded bg-[var(--surface-hover)]" />
            <span className="h-2.5 w-3/5 rounded bg-[var(--surface-hover)]" />
          </span>
        </div>

        <div
          className={`absolute inset-0 p-3 flex gap-3 ${loading ? 'invisible' : ''} ${wipe}`}
          style={{ clipPath: loading ? 'inset(0 100% 0 0)' : 'inset(0 -64px 0 0)' }}
        >
          <svg viewBox="0 0 92 92" aria-hidden="true" className="w-[92px] h-[92px] shrink-0 rounded-lg">
            <rect width="92" height="92" fill="#f5d9a8" />
            <circle cx="46" cy="48" r="33" fill="#fffaf0" />
            <circle cx="46" cy="48" r="25" fill="#e39a3b" />
            <path d="M46 48 46 23A25 25 0 0 1 67.6 35.5Z" fill="#fffaf0" />
            <circle cx="38" cy="54" r="5" fill="#fff4dc" />
          </svg>
          <div className="pt-0.5 min-w-0">
            <p className="text-[13px] font-semibold text-[var(--ink)]">Pumpkin pie</p>
            <p className="mt-1 text-xs leading-snug text-[var(--ink-muted)]">Spiced custard in a short crust. Serves eight.</p>
          </div>
        </div>

        {/* The right edge of this layer is the edge of the reveal. */}
        <span
          aria-hidden="true"
          className={`absolute inset-0 motion-reduce:hidden ${loading ? 'opacity-0' : `opacity-100 transition-transform ${SWEEP}`}`}
          style={{ transform: loading ? 'translateX(-100%)' : 'translateX(64px)' }}
        >
          <span className="absolute inset-y-0 right-0 w-16 bg-linear-to-r from-transparent to-white/80 dark:to-white/25" />
        </span>
      </div>
      <button
        type="button"
        onClick={() => setLoading(true)}
        className="h-7 px-3 rounded-full text-xs font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink-muted)] hover:text-[var(--ink)] inline-flex items-center gap-1.5 cursor-pointer"
      >
        <RefreshCw aria-hidden="true" className="w-3 h-3" />
        Load again
      </button>
      <span role="status" className="sr-only">
        {loading ? 'Loading recipe' : 'Recipe loaded'}
      </span>
    </div>
  );
}
