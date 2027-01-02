import type { ButtonHTMLAttributes, ReactNode } from 'react';

/** Small pieces that several previews share. Colors and fonts come from the variables that IndustryPreview sets. */
export const H = 'font-[family-name:var(--t-display)] [font-weight:var(--t-weight)] text-balance';

export function MainButton({ className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={`min-h-10 px-4 rounded-[var(--t-radius-control)] bg-[var(--t-accent)] text-[var(--t-on-accent)] text-[13px] font-semibold cursor-pointer active:scale-[0.98] transition-transform duration-150 ${className}`}
      {...props}
    />
  );
}

/** The name of the business, and one fact that people look for first. */
export function Top({ name, children }: { name: string; children?: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3 text-[12px]">
      <span className={`${H} text-[15px]`}>{name}</span>
      <span className="text-[var(--t-muted)]">{children}</span>
    </div>
  );
}

export const money = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
