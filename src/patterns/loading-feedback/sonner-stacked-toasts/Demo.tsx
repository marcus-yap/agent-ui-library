import { useState } from 'react';
import { DemoModeToggle } from '../../DemoModeToggle';

export function Demo() {
  const [expanded, setExpanded] = useState(false);
  const [crafted, setCrafted] = useState(true);
  const toasts = ['Changes saved', 'Bundle built (493 kB)', 'Pages deploy passed'];
  const isFanned = !crafted || expanded;
  return (
    <div className="w-56 flex flex-col items-center gap-1">
      <DemoModeToggle
        crafted={crafted}
        onChange={setCrafted}
        craftedLabel="Stacked"
        naiveLabel="Flat spam"
      />
      <div
        onPointerEnter={(e) => e.pointerType === 'mouse' && setExpanded(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setExpanded(false)}
        onClick={() => {
          if (crafted) setExpanded((e) => !e);
        }}
        className="relative w-full h-[112px] flex items-end justify-center pb-1 cursor-pointer"
      >
        {toasts.map((msg, depth) => (
          <div
            key={msg}
            style={{
              transform: isFanned
                ? `translateY(${-depth * 34}px) scale(1)`
                : `translateY(${-depth * 8}px) scale(${1 - depth * 0.05})`,
              opacity: isFanned ? 1 : Math.max(0.55, 1 - depth * 0.2),
              zIndex: 10 - depth,
            }}
            className="absolute inset-x-0 bottom-1 h-8 px-3 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong),0_6px_16px_-8px_rgba(0,0,0,0.22)] flex items-center justify-between text-[11px] text-[var(--ink)] font-medium transition-[transform,opacity] duration-240 ease-out"
          >
            <span>{msg}</span>
            <span className="text-[9.5px] text-[var(--ink-subtle)]">Now</span>
          </div>
        ))}
      </div>
    </div>
  );
}
