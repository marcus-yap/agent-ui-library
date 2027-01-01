export function Demo() {
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="flex gap-2.5">
        <button
          type="button"
          className="px-3.5 py-1.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-xs font-medium text-[var(--ink)] cursor-pointer"
        >
          Tab to me
        </button>
        <button
          type="button"
          className="px-3.5 py-1.5 rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-xs font-medium cursor-pointer"
        >
          Or click
        </button>
      </div>
      <span className="text-[11px] text-[var(--ink-muted)]">Ring appears on keyboard Tab only.</span>
    </div>
  );
}
