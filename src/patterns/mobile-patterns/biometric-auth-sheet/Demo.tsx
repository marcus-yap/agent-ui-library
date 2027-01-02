import { useState } from 'react';
import { Check, Fingerprint } from 'lucide-react';
import { useLater } from '../../useLater';

export function Demo() {
  const later = useLater();
  const [state, setState] = useState<'idle' | 'scanning' | 'verified'>('idle');

  const trigger = () => {
    if (state === 'scanning') return;
    if (state === 'verified') {
      setState('idle');
      return;
    }
    setState('scanning');
    later(() => setState('verified'), 750);
  };

  return (
    <button
      type="button"
      onClick={trigger}
      className="w-48 p-3.5 rounded-2xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex flex-col items-center gap-2 cursor-pointer"
    >
      <div
        className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-240 ${
          state === 'verified'
            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
            : 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
        }`}
      >
        {state === 'scanning' && (
          <span className="absolute inset-0 rounded-full border-2 border-[var(--accent)] animate-ping opacity-40" />
        )}
        {state === 'verified' ? (
          <Check className="w-6 h-6 demo-fade-in" />
        ) : (
          <Fingerprint className="w-6 h-6" />
        )}
      </div>
      <span className="text-xs font-medium text-[var(--ink)]">
        {state === 'idle' ? 'Verify with Passkey' : state === 'scanning' ? 'Scanning...' : 'Verified · Reset'}
      </span>
    </button>
  );
}
