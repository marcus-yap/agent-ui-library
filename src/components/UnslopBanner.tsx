export function UnslopBanner() {
  const steps = [
    {
      num: '01',
      title: 'Show a reference',
      detail: 'Screenshot 1–2 sites you like and ask your agent to match or combine their structure and restraint.',
    },
    {
      num: '02',
      title: 'Load the unslop skill',
      detail: 'Point your agent at skills/ui-unslop/SKILL.md so it audits its own output against all 29 tells.',
    },
    {
      num: '03',
      title: 'Pick fonts and colors yourself',
      detail: 'Ask for 2–3 calm neutral variants, choose the winner yourself, and lock those tokens in CSS.',
    },
  ];

  return (
    <div className="rounded-[16px] bg-[var(--surface-subtle)] p-5 grid md:grid-cols-3 gap-6 mb-7">
      {steps.map((step) => (
        <div key={step.num} className="space-y-1.5">
          <div className="text-[11.5px] font-semibold tabular-nums text-[var(--accent-text)]">
            {step.num}
          </div>
          <h3 className="text-[14px] font-semibold tracking-[-0.012em] text-[var(--ink)]">
            {step.title}
          </h3>
          <p className="text-[13px] leading-[1.48] text-[var(--ink-muted)] text-pretty">
            {step.detail}
          </p>
        </div>
      ))}
    </div>
  );
}
