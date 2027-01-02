import type { ReactNode } from 'react';

interface EmptyResultsProps {
  title: string;
  hint: ReactNode;
  onClear: () => void;
}

export function EmptyResults({ title, hint, onClear }: EmptyResultsProps) {
  return (
    <div className="rounded-[18px] bg-[var(--surface-subtle)] py-16 text-center space-y-2.5">
      <p className="font-display text-lg font-semibold text-[var(--ink)]">{title}</p>
      <p className="text-[13px] text-[var(--ink-muted)]">{hint}</p>
      <button
        type="button"
        onClick={onClear}
        className="mt-2 px-4 py-1.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-xs font-medium cursor-pointer"
      >
        Clear filters
      </button>
    </div>
  );
}
