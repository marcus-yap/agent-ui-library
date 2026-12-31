export function UnslopBanner() {
  const steps = [
    {
      title: 'Show a reference',
      detail: 'Screenshot 1–2 sites you like and ask your agent to match or combine their structure and restraint.',
    },
    {
      title: 'Load the unslop skill',
      detail: 'Point your agent at skills/ui-unslop/SKILL.md so it audits its own output against all 27 tells.',
    },
    {
      title: 'Pick fonts and colors yourself',
      detail: 'Ask for 2–3 calm neutral variants, choose the winner yourself, and lock those tokens in CSS.',
    },
  ];

  return (
    <div className="card-shell rounded-2xl p-4 sm:p-5 grid md:grid-cols-3 gap-4 mb-5">
      {steps.map((step) => (
        <div key={step.title} className="space-y-1">
          <h3 className="text-sm font-semibold text-[var(--ink)]">{step.title}</h3>
          <p className="text-xs leading-relaxed text-[var(--ink-muted)] text-pretty">
            {step.detail}
          </p>
        </div>
      ))}
    </div>
  );
}
