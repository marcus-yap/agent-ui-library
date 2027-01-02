import { Check, Plus } from 'lucide-react';

/** Adds an entry to the brand bag or removes it. */
export function BrandToggleButton({ selected, onClick }: { selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`h-8 px-3 rounded-full text-[12px] font-medium inline-flex items-center gap-1 active:scale-[0.97] transition cursor-pointer shrink-0 ${
        selected
          ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
          : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
      }`}
    >
      {selected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
      <span>{selected ? 'In brand' : 'Brand'}</span>
    </button>
  );
}
