import { useRef, useState } from 'react';
import { Home, Search, User } from 'lucide-react';

export function Demo() {
  const [active, setActive] = useState(0);
  const [hidden, setHidden] = useState(false);
  const lastTop = useRef(0);
  const tabs = [Home, Search, User];

  return (
    <div className="relative w-48 h-36 rounded-2xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden">
      <div
        onScroll={(e) => {
          const top = e.currentTarget.scrollTop;
          setHidden(top > lastTop.current && top > 28);
          lastTop.current = top;
        }}
        tabIndex={0}
        role="group"
        aria-label="Scrollable example"
        className="h-full overflow-y-auto demo-no-scrollbar p-2.5 pb-12 space-y-2"
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-10 rounded-lg bg-[var(--surface-subtle)] px-2.5 flex items-center text-[11px] text-[var(--ink-muted)]">
            {i === 0 ? 'Scroll down to hide bar' : `Feed item ${i + 1}`}
          </div>
        ))}
      </div>
      <div
        className="absolute bottom-2 left-1/2 flex p-1 rounded-full bg-zinc-900/92 dark:bg-zinc-100/92 text-white dark:text-zinc-900 shadow-lg backdrop-blur-md transition-[opacity,transform] duration-240 ease-out"
        style={{
          transform: hidden ? 'translate(-50%, 140%)' : 'translate(-50%, 0)',
          opacity: hidden ? 0 : 1,
        }}
      >
        {tabs.map((Icon, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Tab ${i + 1}`}
            onClick={() => setActive(i)}
            className={`w-8 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              active === i ? 'bg-white/22 dark:bg-black/15' : 'opacity-65 hover:opacity-100'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
          </button>
        ))}
      </div>
    </div>
  );
}
