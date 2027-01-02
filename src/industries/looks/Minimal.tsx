import { Choices, Photo, useStudio, type LookProps } from './shared';

/** One text size. The page is the same color as the backdrop, so the photo has no edge. */
export default function Minimal({ industry }: LookProps) {
  const s = useStudio(industry);
  return (
    <div className="relative h-full overflow-hidden p-6 @lg:p-8 flex flex-col text-[15px] leading-[1.4] tracking-[-0.01em]">
      <Photo
        industry={industry}
        className="absolute left-1/2 top-[44%] w-[330px] max-w-none @lg:w-[440px] -translate-x-1/2 -translate-y-1/2 [mask-image:radial-gradient(closest-side,#000_72%,transparent)]"
      />
      <div className="relative flex justify-between gap-6">
        <h3 className="max-w-[17ch] font-medium text-pretty">{s.headline}</h3>
        <p className="text-right text-[var(--t-muted)]">{s.business}</p>
      </div>
      <div className="relative mt-auto">
        <Choices
          label={s.question}
          choices={s.choices}
          index={s.index}
          onChoose={s.choose}
          className="-mx-1 flex flex-wrap gap-x-4"
          button={(on) => `h-10 px-1 underline-offset-[6px] decoration-1 ${on ? 'font-medium underline' : 'text-[var(--t-muted)]'}`}
        />
        <div className="mt-1 flex items-end justify-between gap-5">
          <p className="min-h-[63px] max-w-[34ch]" aria-live="polite">
            <span className="block font-medium tabular-nums">{s.choice.value}</span>
            <span className="text-[var(--t-muted)]">{s.line}</span>
          </p>
          <button type="button" onClick={s.press} className="shrink-0 h-10 px-4 bg-[var(--t-accent)] text-[var(--t-on-accent)] font-medium cursor-pointer active:opacity-80">
            {s.action}
          </button>
        </div>
      </div>
    </div>
  );
}
