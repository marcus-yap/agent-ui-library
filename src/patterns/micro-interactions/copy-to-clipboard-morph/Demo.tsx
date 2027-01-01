import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { DemoModeToggle } from '../../DemoModeToggle';

export function Demo() {
  const [copied, setCopied] = useState(false);
  const [crafted, setCrafted] = useState(true);
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
  }, []);

  const handleCopy = () => {
    setCopied(true);
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex flex-col items-center gap-2.5">
      <DemoModeToggle
        crafted={crafted}
        onChange={setCrafted}
        craftedLabel="Morph"
        naiveLabel="Snap"
      />
      <button
        type="button"
        onClick={handleCopy}
        className={`${crafted ? 'min-w-[118px]' : ''} px-3.5 py-2 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-xs font-medium inline-flex items-center justify-center gap-2 active:scale-95 transition-transform cursor-pointer`}
      >
        <span className="relative w-3.5 h-3.5 flex items-center justify-center shrink-0">
          <Copy
            className={`w-3.5 h-3.5 absolute text-[var(--ink-muted)] ${
              crafted ? 'transition-[opacity,scale,filter] duration-180 ease-out' : 'transition-none'
            } ${
              copied
                ? crafted
                  ? 'opacity-0 scale-50 blur-[3px]'
                  : 'opacity-0'
                : 'opacity-100 scale-100 blur-0'
            }`}
          />
          <Check
            className={`w-3.5 h-3.5 absolute text-emerald-600 dark:text-emerald-400 ${
              crafted ? 'transition-[opacity,scale,filter] duration-180 ease-out' : 'transition-none'
            } ${
              copied
                ? 'opacity-100 scale-100 blur-0'
                : crafted
                  ? 'opacity-0 scale-50 blur-[3px]'
                  : 'opacity-0'
            }`}
          />
        </span>
        <span className={copied ? 'text-emerald-700 dark:text-emerald-400' : 'text-[var(--ink)]'}>
          {copied ? (crafted ? 'Copied' : 'Copied!') : 'Copy prompt'}
        </span>
      </button>
    </div>
  );
}
