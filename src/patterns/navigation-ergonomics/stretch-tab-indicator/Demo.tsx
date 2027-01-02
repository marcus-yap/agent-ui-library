import { useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';

const TABS = [
  ['Songs', '1,204 songs'],
  ['Albums', '86 albums'],
  ['Artists', '142 artists'],
  ['Playlists', '24 playlists'],
] as const;

export function Demo() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const highlight = useRef<HTMLDivElement | null>(null);
  const previous = useRef<number | null>(null);

  useLayoutEffect(() => {
    const layer = highlight.current;
    const place = (from: number, to: number) => {
      const a = tabs.current[from];
      const b = tabs.current[to];
      if (!a || !b || !layer) return '';
      const start = Math.min(a.offsetLeft, b.offsetLeft) - layer.offsetLeft;
      const end = Math.max(a.offsetLeft + a.offsetWidth, b.offsetLeft + b.offsetWidth) - layer.offsetLeft;
      return `inset(0px ${layer.offsetWidth - end}px 0px ${start}px round 999px)`;
    };
    if (!layer) return;
    const from = previous.current;
    previous.current = active;
    const current = getComputedStyle(layer).clipPath; // where it is now, even in the middle of a move
    const end = place(active, active);
    layer.style.clipPath = end;
    if (from !== null && from !== active && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      layer.getAnimations().forEach((a) => a.cancel());
      layer.animate(
        [
          { clipPath: current, easing: 'cubic-bezier(0.3, 0, 0.3, 1)' },
          { clipPath: place(from, active), offset: 0.42, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
          { clipPath: end },
        ],
        { duration: 380 },
      );
    }
    const resized = new ResizeObserver(() => {
      layer.style.clipPath = place(active, active);
    });
    resized.observe(layer);
    return () => resized.disconnect();
  }, [active]);

  const onKeyDown = (e: KeyboardEvent) => {
    const last = TABS.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  const tab = 'h-8 px-3 rounded-full text-xs font-medium inline-flex items-center justify-center whitespace-nowrap';

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative rounded-full bg-[var(--surface-hover)] p-1">
        <div role="tablist" aria-label="Library" onKeyDown={onKeyDown} className="flex">
          {TABS.map(([name], i) => (
            <button
              key={name}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`stretch-tab-${i}`}
              aria-selected={active === i}
              aria-controls="stretch-panel"
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              className={`${tab} text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer`}
            >
              {name}
            </button>
          ))}
        </div>
        {/* A second copy of the row in the selected style. The clip shows only the part under the highlight. */}
        <div ref={highlight} aria-hidden="true" className="absolute inset-1 flex bg-[var(--ink)] pointer-events-none">
          {TABS.map(([name]) => (
            <span key={name} className={`${tab} text-[var(--bg)]`}>
              {name}
            </span>
          ))}
        </div>
      </div>
      <p role="tabpanel" id="stretch-panel" aria-labelledby={`stretch-tab-${active}`} className="text-xs text-[var(--ink-muted)]">
        {TABS[active][1]}
      </p>
    </div>
  );
}
