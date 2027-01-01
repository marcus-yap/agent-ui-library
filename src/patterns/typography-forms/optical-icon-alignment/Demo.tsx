import { useState } from 'react';
import { Play } from 'lucide-react';

export function Demo() {
  const [optical, setOptical] = useState(true);
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-16 h-16 rounded-full bg-[var(--ink)] text-[var(--bg)] flex items-center justify-center">
        <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px bg-red-400/50" />
        <Play
          className="w-7 h-7 fill-current transition-transform duration-200"
          style={{ transform: optical ? 'translateX(2.5px)' : 'translateX(0px)' }}
        />
      </div>
      <button
        type="button"
        onClick={() => setOptical((o) => !o)}
        className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink)] cursor-pointer"
      >
        {optical ? 'Optical (+2.5px)' : 'Geometric (0px)'}
      </button>
    </div>
  );
}
