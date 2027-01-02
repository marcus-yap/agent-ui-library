import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

export function Demo() {
  const [active, setActive] = useState('Design');
  const [showOverlay, setShowOverlay] = useState(true);
  const subItems: Record<string, string[]> = {
    Design: ['Tokens', 'Motion', 'Icons'],
    Code: ['React', 'CSS', 'Canvas'],
    Docs: ['Skills', 'llms.txt', 'Guides'],
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative flex w-56 h-24 pointer-coarse:h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden">
        <div className="w-24 border-r border-[var(--ring)] p-1 flex flex-col justify-center gap-0.5">
          {Object.keys(subItems).map((cat) => (
            <button
              key={cat}
              type="button"
              onPointerEnter={() => setActive(cat)}
              onFocus={() => setActive(cat)}
              className={`px-2 py-1 pointer-coarse:py-2 rounded-md text-[11px] flex items-center justify-between cursor-pointer ${
                active === cat ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium' : 'text-[var(--ink-muted)]'
              }`}
            >
              <span>{cat}</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          ))}
        </div>
        <div className="flex-1 p-2 flex flex-col justify-center gap-1">
          {subItems[active].map((item) => (
            <div key={item} className="text-[11px] text-[var(--ink)] px-1.5 py-0.5">
              {item}
            </div>
          ))}
        </div>
        {showOverlay && (
          <svg
            aria-hidden="true"
            viewBox="0 0 224 96"
            className="pointer-events-none absolute inset-0 w-full h-full"
          >
            <polygon points="56,30 96,4 96,92" fill="rgba(37,99,235,0.16)" stroke="rgba(37,99,235,0.55)" strokeWidth="1" strokeDasharray="3 2" />
          </svg>
        )}
      </div>
      <button
        type="button"
        onClick={() => setShowOverlay((s) => !s)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {showOverlay ? 'Hide triangle corridor' : 'Show triangle corridor'}
      </button>
    </div>
  );
}
