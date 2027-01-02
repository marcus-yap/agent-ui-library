import { H } from '../ui';
import { Choices, Photo, useStudio, type LookProps } from './shared';

/** A printed card: a double line around it, an old photo in an oval, and a list with dots. */
export default function Vintage({ industry }: LookProps) {
  const s = useStudio(industry);
  return (
    <div className="h-full p-2.5 @lg:p-4 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(94,66,28,0.16))]">
      <div className="h-full p-3 @lg:p-5 border-[3px] border-double border-[var(--t-ink)] flex flex-col @lg:flex-row @lg:items-stretch gap-x-7 text-center">
        <div className="flex-1 min-h-0 @lg:flex-none @lg:w-[40%] flex items-center justify-center">
          <div className="relative h-full @lg:h-[88%] aspect-[4/5] max-w-full rounded-[50%] overflow-hidden border border-[var(--t-ink)] outline outline-1 outline-offset-[3px] outline-[var(--t-ink)]">
            <Photo industry={industry} className="absolute inset-0 w-full h-full object-cover object-[50%_70%] grayscale contrast-[1.1] mix-blend-multiply" />
            <span aria-hidden="true" className="absolute inset-0 bg-[#8A5A2B] mix-blend-soft-light" />
          </div>
        </div>
        <div className="shrink-0 @lg:shrink @lg:flex-1 min-w-0 flex flex-col @lg:justify-center">
          <p className={`${H} mt-2.5 @lg:mt-0 text-[19px] leading-none`}>{s.business}</p>
          <p aria-hidden="true" className="my-1.5 @lg:my-3 flex items-center justify-center gap-2 text-[11px] leading-none">
            <span className="w-10 h-px bg-[var(--t-ink)]" />◆<span className="w-10 h-px bg-[var(--t-ink)]" />
          </p>
          <h3 className={`${H} text-[29px] @lg:text-[38px] @2xl:text-[44px] leading-[1.02]`}>{s.headline}</h3>
          <Choices
            label={s.question}
            choices={s.choices}
            index={s.index}
            onChoose={s.choose}
            className="mt-2 @lg:mt-4"
            button={(on) => `w-full h-9 @lg:h-10 flex items-baseline gap-2 text-[16px] leading-9 @lg:leading-10 ${on ? 'font-bold' : ''}`}
          >
            {(choice, on) => (
              <>
                <span>{on ? '☞ ' : ''}{choice.label}</span>
                <span aria-hidden="true" className="flex-1 border-b-2 border-dotted border-[var(--t-muted)]" />
                <span>{choice.value}</span>
              </>
            )}
          </Choices>
          <p className="mt-1.5 min-h-[42px] text-[14.5px] leading-[1.4] text-balance" aria-live="polite">{s.line}</p>
          <button type="button" onClick={s.press} className="mt-1.5 @lg:mt-3 min-h-11 px-5 bg-[var(--t-accent)] text-[var(--t-on-accent)] text-[16px] cursor-pointer active:opacity-80">
            {s.action}
          </button>
        </div>
      </div>
    </div>
  );
}
