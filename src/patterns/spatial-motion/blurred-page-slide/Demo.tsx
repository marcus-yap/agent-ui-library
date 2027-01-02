import { useState } from 'react';
import { useLater } from '../../useLater';

export function Demo() {
  const later = useLater();
  const [page, setPage] = useState<0 | 1>(0);
  const [transitioning, setTransitioning] = useState(false);

  const flip = (next: 0 | 1) => {
    if (next === page) return;
    setTransitioning(true);
    setPage(next);
    later(() => setTransitioning(false), 260);
  };

  return (
    <div className="w-56 flex flex-col gap-2">
      <div className="relative h-24 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] overflow-hidden">
        <div
          className="absolute inset-0 p-3 flex flex-col justify-between transition-[transform,filter,opacity] duration-260 ease-out"
          style={{
            transform: `translateX(${page === 0 ? 0 : -100}%)`,
            filter: transitioning ? 'blur(4px)' : 'blur(0px)',
            opacity: page === 0 ? 1 : 0.4,
          }}
        >
          <span className="text-xs font-semibold text-[var(--ink)]">Overview</span>
          <button type="button" onClick={() => flip(1)} className="self-start text-[11px] font-medium text-[var(--accent-text)] cursor-pointer">
            Open settings →
          </button>
        </div>
        <div
          className="absolute inset-0 p-3 flex flex-col justify-between transition-[transform,filter,opacity] duration-260 ease-out"
          style={{
            transform: `translateX(${page === 1 ? 0 : 100}%)`,
            filter: transitioning ? 'blur(4px)' : 'blur(0px)',
            opacity: page === 1 ? 1 : 0.4,
          }}
        >
          <span className="text-xs font-semibold text-[var(--ink)]">Settings</span>
          <button type="button" onClick={() => flip(0)} className="self-start text-[11px] font-medium text-[var(--accent-text)] cursor-pointer">
            ← Back to overview
          </button>
        </div>
      </div>
    </div>
  );
}
