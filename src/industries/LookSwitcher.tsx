import { looksFor } from '../data/industryLooks';
import type { Industry, IndustryLookId } from '../types/catalog';
import { moveWithArrows } from '../utils/moveWithArrows';

/** Changes the look of one template. The business, its words, and its needs stay the same. */
export function LookSwitcher({ industry, value, onChange, className = '' }: { industry: Industry; value: IndustryLookId; onChange: (id: IndustryLookId) => void; className?: string }) {
  return (
    <div role="radiogroup" aria-label={`Look of ${industry.name}`} onKeyDown={moveWithArrows} className={`flex flex-wrap gap-x-0.5 gap-y-1 ${className}`}>
      {looksFor(industry, value).map((look) => (
        <button
          key={look.id}
          type="button"
          role="radio"
          aria-checked={value === look.id}
          tabIndex={value === look.id ? 0 : -1}
          title={look.summary}
          onClick={() => onChange(look.id)}
          className={`h-8 px-2.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
            value === look.id ? 'bg-[var(--surface-subtle)] text-[var(--ink)] shadow-[inset_0_0_0_1px_var(--ring-strong)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          {look.name}
        </button>
      ))}
    </div>
  );
}
