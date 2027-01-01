export function Demo() {
  return (
    <div className="relative w-56 h-32 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-12 z-10 flex items-start px-3 pt-2"
        style={{
          backdropFilter: 'blur(10px)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 42%, transparent 100%)',
          maskImage: 'linear-gradient(to bottom, black 42%, transparent 100%)',
          background: 'color-mix(in srgb, var(--surface) 60%, transparent)',
        }}
      />
      <div className="pointer-events-none absolute top-2 left-3 z-20 text-xs font-semibold text-[var(--ink)]">
        Scroll underneath
      </div>
      <div tabIndex={0} role="group" aria-label="Scrollable example" className="h-full overflow-y-auto demo-scroll pt-9 px-3 pb-3 space-y-2">
        {['from-blue-500 to-indigo-600', 'from-amber-400 to-rose-500', 'from-emerald-500 to-teal-600'].map((g, i) => (
          <div key={i} className={`h-14 rounded-lg bg-gradient-to-r ${g} opacity-90 flex items-center px-3 text-[11px] font-medium text-white`}>
            Card {i + 1}
          </div>
        ))}
      </div>
    </div>
  );
}
