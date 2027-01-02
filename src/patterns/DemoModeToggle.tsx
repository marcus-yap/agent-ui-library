interface DemoModeToggleProps {
  crafted: boolean;
  onChange: (crafted: boolean) => void;
  craftedLabel?: string;
  naiveLabel?: string;
}

export function DemoModeToggle({
  crafted,
  onChange,
  craftedLabel = 'Crafted',
  naiveLabel = 'Naive',
}: DemoModeToggleProps) {
  return (
    <div
      role="group"
      aria-label="Demo comparison mode"
      className="inline-flex rounded-full p-0.5 bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[10px] pointer-coarse:text-[11px] font-medium shrink-0"
    >
      <button
        type="button"
        aria-pressed={crafted}
        onClick={() => onChange(true)}
        className={`px-2 py-0.5 pointer-coarse:px-3 pointer-coarse:py-1 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
          crafted
            ? 'bg-[var(--ink)] text-[var(--bg)]'
            : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
        }`}
      >
        {craftedLabel}
      </button>
      <button
        type="button"
        aria-pressed={!crafted}
        onClick={() => onChange(false)}
        className={`px-2 py-0.5 pointer-coarse:px-3 pointer-coarse:py-1 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
          !crafted
            ? 'bg-rose-600/90 text-white'
            : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
        }`}
      >
        {naiveLabel}
      </button>
    </div>
  );
}
