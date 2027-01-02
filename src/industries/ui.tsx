import { useState, type ReactNode } from 'react';

/** Small pieces that several previews share. Colors and fonts come from the variables that IndustryPreview sets. */
export const H = 'font-[family-name:var(--t-display)] [font-weight:var(--t-weight)] text-balance';

interface MainButtonProps {
  children: ReactNode;
  /** The reply after a press. It takes the place of the label. */
  done: string;
  /** The choices that the press was about. The label comes back when they change. */
  about?: string;
  className?: string;
}

export function MainButton({ children, done, about = '', className = '' }: MainButtonProps) {
  const [pressedFor, setPressedFor] = useState<string | null>(null);
  const replied = pressedFor === about;
  return (
    <>
      <button
        type="button"
        onClick={() => setPressedFor(about)}
        className={`min-h-10 px-4 rounded-[var(--t-radius-control)] bg-[var(--t-accent)] text-[var(--t-on-accent)] text-[13px] font-semibold cursor-pointer active:scale-[0.98] transition-transform duration-150 ${className}`}
      >
        {/* Both texts share one place, so that the button keeps its width. */}
        <span className="grid place-items-center">
          <span className={`[grid-area:1/1] inline-flex items-center gap-2.5 ${replied ? 'invisible' : ''}`}>{children}</span>
          <span className={`[grid-area:1/1] ${replied ? '' : 'invisible'}`}>{done}</span>
        </span>
      </button>
      <span role="status" className="sr-only">{replied && done}</span>
    </>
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
