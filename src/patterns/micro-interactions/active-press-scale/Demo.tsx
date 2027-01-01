export function Demo() {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        className="px-4 py-2 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-sm font-medium transition-transform duration-100 ease-out active:scale-[0.95] cursor-pointer"
      >
        Save
      </button>
      <button
        type="button"
        className="px-4 py-2 rounded-lg bg-[var(--surface)] text-[var(--ink)] text-sm font-medium shadow-[0_0_0_1px_var(--ring-strong)] transition-transform duration-100 ease-out active:scale-[0.95] cursor-pointer"
      >
        Cancel
      </button>
    </div>
  );
}
