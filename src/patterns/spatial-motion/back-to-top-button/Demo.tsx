import { useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function Demo() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [show, setShow] = useState(false);

  return (
    <div className="relative w-56 h-36 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] overflow-hidden">
      <div
        ref={ref}
        onScroll={(e) => setShow(e.currentTarget.scrollTop > 70)}
        tabIndex={0}
        role="group"
        aria-label="Scrollable example"
        className="h-full overflow-y-auto demo-scroll p-3 space-y-2"
      >
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="h-10 rounded-lg bg-[var(--surface-subtle)] px-3 flex items-center text-[11px] text-[var(--ink-muted)]">
            {i === 0 ? 'Scroll down to show ↑' : `Paragraph ${i + 1}`}
          </div>
        ))}
      </div>
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => ref.current?.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`absolute right-2.5 bottom-2.5 w-7 h-7 rounded-full bg-[var(--ink)] text-[var(--bg)] shadow-md flex items-center justify-center transition-[opacity,translate] duration-200 cursor-pointer ${
          show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
