import { useState } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { useLater } from '../../useLater';

export function Demo() {
  const later = useLater();
  const states = ['Sign in', 'Signing in...', 'Signed in'] as const;
  const [idx, setIdx] = useState(0);

  const cycle = () => {
    if (idx === 1) return;
    if (idx === 2) {
      setIdx(0);
      return;
    }
    setIdx(1);
    later(() => setIdx(2), 850);
  };

  return (
    <button
      type="button"
      onClick={cycle}
      className={`h-10 px-5 rounded-full text-sm font-medium inline-flex items-center justify-center overflow-hidden transition-[min-width,background-color,color,scale] duration-220 ease-out active:scale-95 cursor-pointer ${
        idx === 2
          ? 'bg-emerald-700 text-white'
          : 'bg-[var(--ink)] text-[var(--bg)]'
      }`}
      style={{ minWidth: idx === 1 ? 132 : 108 }}
    >
      <span key={idx} className="inline-flex items-center gap-1.5 demo-fade-in">
        {idx === 1 && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
        {idx === 2 && <Check className="w-3.5 h-3.5" />}
        {states[idx]}
      </span>
    </button>
  );
}
