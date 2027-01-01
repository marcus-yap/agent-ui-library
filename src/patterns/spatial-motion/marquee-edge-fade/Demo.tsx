export function Demo() {
  const tags = ['Linear', 'Stripe', 'Vercel', 'Figma', 'Raycast'];
  return (
    <div className="demo-marquee-wrap demo-fade-mask-x w-56 overflow-hidden py-2">
      <div className="demo-marquee-track flex gap-2 w-max">
        {[...tags, ...tags].map((t, i) => (
          <span
            key={i}
            className="px-3 py-1 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-xs font-medium text-[var(--ink-muted)]"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
