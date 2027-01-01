export function Demo() {
  return (
    <div className="relative w-56 h-20 flex items-center justify-between px-2">
      <svg aria-hidden="true" viewBox="0 0 220 40" className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-10">
        <line x1="36" y1="20" x2="184" y2="20" stroke="var(--ring-strong)" strokeWidth="2" />
        <line x1="36" y1="20" x2="184" y2="20" stroke="var(--accent)" strokeWidth="2" className="demo-beam-line" strokeLinecap="round" />
      </svg>
      {['Prompt', 'Agent', 'UI'].map((node) => (
        <span
          key={node}
          className="relative z-10 px-2.5 py-1.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[11px] font-medium text-[var(--ink)]"
        >
          {node}
        </span>
      ))}
    </div>
  );
}
