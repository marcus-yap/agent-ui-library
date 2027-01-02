import type { ReactNode } from 'react';

interface ViewHeaderProps {
  title: string;
  subtitle: ReactNode;
  /** Number of entries, or "3 of 14" while a filter is on. */
  count?: { shown: number; total: number; filtered: boolean };
  /** Search box and other controls. */
  children?: ReactNode;
}

export function ViewHeader({ title, subtitle, count, children }: ViewHeaderProps) {
  return (
    <div className="pb-5 border-b border-[var(--ring)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div className="space-y-1 min-w-0">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <h2 className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)]">
            {title}
          </h2>
          {count && (
            <span className="text-[13px] text-[var(--ink-subtle)] tabular-nums">
              {count.filtered ? `${count.shown} of ${count.total}` : count.total}
            </span>
          )}
        </div>
        <p className="text-[13.5px] text-[var(--ink-muted)]">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}
