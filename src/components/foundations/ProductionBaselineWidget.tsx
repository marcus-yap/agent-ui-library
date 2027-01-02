import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useCopy } from '../../hooks/useCopy';

const BASELINE_SNIPPETS = [
  { id: 'gutter', label: 'No shift on modal', code: 'html { scrollbar-gutter: stable; }' },
  { id: 'wrap', label: 'Balanced headings', code: 'h1, h2, h3 { text-wrap: balance; }\np { text-wrap: pretty; }' },
  { id: 'dvh', label: 'Dynamic viewport', code: '.app-shell { min-height: 100vh; min-height: 100dvh; }' },
  { id: 'input', label: 'No iOS input zoom', code: '@media (max-width: 767px) { input, select, textarea { font-size: 16px; } }' },
  { id: 'overscroll', label: 'Contain sheet scroll', code: '.modal-body, .drawer-body { overscroll-behavior: contain; }' },
  { id: 'safe-area', label: 'Safe-area insets', code: '.bottom-bar { padding-bottom: max(12px, env(safe-area-inset-bottom)); }' },
  { id: 'smooth', label: 'Reduced-motion smooth', code: '@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }' },
  { id: 'idempotency', label: 'Idempotency-Key', code: '// Header per submit intent:\n"Idempotency-Key": crypto.randomUUID()' },
] as const;

/** Toggle the baseline rules and copy the result. */
export function ProductionBaselineWidget() {
  const [enabled, setEnabled] = useState<Set<string>>(
    () => new Set(BASELINE_SNIPPETS.map((s) => s.id)),
  );
  const { copied, copy } = useCopy(1400);

  const toggle = (id: string) => {
    setEnabled((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const assembled = BASELINE_SNIPPETS.filter((s) => enabled.has(s.id))
    .map((s) => s.code)
    .join('\n\n');

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11.5px] text-[var(--ink-muted)] tabular-nums">
          {enabled.size} of {BASELINE_SNIPPETS.length} rules active
        </span>
        <button
          type="button"
          onClick={() => copy(assembled)}
          disabled={!assembled}
          className="h-7 px-3 rounded-full bg-[var(--ink)] text-[var(--bg)] text-[11px] font-medium inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
          {copied ? 'Copied CSS' : 'Copy CSS Baseline'}
        </button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-1.5">
        {BASELINE_SNIPPETS.map((item) => {
          const on = enabled.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              aria-pressed={on}
              className={`px-2.5 py-2 rounded-lg text-left text-[11px] font-medium flex items-center gap-2 transition-colors cursor-pointer ${
                on
                  ? 'bg-[var(--surface)] text-[var(--ink)] shadow-[0_0_0_1px_var(--accent)]'
                  : 'bg-[var(--surface-subtle)] text-[var(--ink-subtle)]'
              }`}
            >
              <span
                className={`w-3.5 h-3.5 rounded flex items-center justify-center shrink-0 ${
                  on ? 'bg-[var(--accent)] text-[var(--on-accent)]' : 'bg-[var(--ring-strong)]'
                }`}
              >
                {on && <Check className="w-2.5 h-2.5" />}
              </span>
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
