import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        className="w-12 h-12 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-center justify-center active:scale-95 transition cursor-pointer"
      >
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[var(--ink)]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line
            x1="4" y1="6" x2="20" y2="6"
            className="origin-center transition-transform duration-240 ease-out"
            style={{
              transformBox: 'view-box',
              transform: open ? 'translateY(6px) rotate(45deg)' : 'translateY(0) rotate(0deg)',
            }}
          />
          <line
            x1="4" y1="12" x2="20" y2="12"
            className="origin-center transition-[opacity,transform] duration-180 ease-out"
            style={{
              transformBox: 'view-box',
              opacity: open ? 0 : 1,
              transform: open ? 'scaleX(0)' : 'scaleX(1)',
            }}
          />
          <line
            x1="4" y1="18" x2="20" y2="18"
            className="origin-center transition-transform duration-240 ease-out"
            style={{
              transformBox: 'view-box',
              transform: open ? 'translateY(-6px) rotate(-45deg)' : 'translateY(0) rotate(0deg)',
            }}
          />
        </svg>
      </button>
      <span className="text-xs text-[var(--ink-muted)] inline-flex items-center gap-1">
        {open ? <X className="w-3 h-3" /> : <Menu className="w-3 h-3" />}
        {open ? 'Close state' : 'Menu state'}
      </span>
    </div>
  );
}
