import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

export function Demo() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<number[]>([0]);
  const [seed, setSeed] = useState(0);
  const [variant, setVariant] = useState<'rise' | 'scale' | 'blur'>('rise');

  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;
    const nodes = root.querySelectorAll<HTMLElement>('[data-reveal-idx]');
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-reveal-idx'));
            setVisible((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
            io.unobserve(entry.target);
          }
        }
      },
      { root, threshold: 0.25 },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [seed]);

  const reset = () => {
    setVisible([0]);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    setSeed((s) => s + 1);
  };

  const getHiddenStyle = () => {
    if (variant === 'scale') {
      return { transform: 'scale(0.92)', filter: 'blur(0px)' };
    }
    if (variant === 'blur') {
      return { transform: 'translateY(6px)', filter: 'blur(6px)' };
    }
    return { transform: 'translateY(14px)', filter: 'blur(0px)' };
  };

  return (
    <div className="w-56 flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <div
          role="group"
          aria-label="Scroll reveal variant"
          className="inline-flex rounded-full p-0.5 bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[10px] font-medium"
        >
          {(['rise', 'scale', 'blur'] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={variant === v}
              onClick={() => {
                setVariant(v);
                reset();
              }}
              className={`px-2 py-0.5 rounded-full capitalize cursor-pointer ${
                variant === v ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={reset}
          aria-label="Replay scroll reveal"
          className="p-1 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
        </button>
      </div>
      <div className="relative w-56 h-[118px] rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] overflow-hidden">
        <div tabIndex={0} role="group" aria-label="Scrollable example" ref={scrollRef} className="h-full overflow-y-auto demo-scroll p-2.5 space-y-2">
          {['Intro block', 'Layout rhythm', 'Typography scale', 'Motion curve'].map((label, i) => {
            const shown = visible.includes(i);
            const hidden = getHiddenStyle();
            return (
              <div
                key={`${seed}-${label}`}
                data-reveal-idx={i}
                className="h-12 rounded-lg bg-[var(--surface-subtle)] px-3 flex items-center text-xs font-medium text-[var(--ink)] transition-[opacity,transform,filter] duration-380 ease-out"
                style={{
                  opacity: shown ? 1 : 0,
                  transform: shown ? 'translateY(0) scale(1)' : hidden.transform,
                  filter: shown ? 'blur(0px)' : hidden.filter,
                }}
              >
                {label}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
