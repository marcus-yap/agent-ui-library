import { useState } from 'react';
import { DemoModeToggle } from '../../DemoModeToggle';

export function Demo() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [crafted, setCrafted] = useState(true);
  const labels = ['1 · Account', '2 · Preferences', '3 · Ready'];

  const go = (next: number) => {
    setDir(next > step ? 1 : -1);
    setStep(next);
  };

  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <DemoModeToggle
        crafted={crafted}
        onChange={setCrafted}
        craftedLabel="Directional"
        naiveLabel="Static fade"
      />
      <div className="w-full h-14 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden relative flex items-center justify-center">
        <div
          key={`${step}-${crafted}`}
          className={`text-xs font-semibold text-[var(--ink)] ${
            crafted
              ? dir > 0
                ? 'demo-slide-from-right'
                : 'demo-slide-from-left'
              : 'demo-fade-in'
          }`}
        >
          {labels[step]} {dir > 0 ? '→' : '←'}
        </div>
      </div>
      <div className="w-full flex items-center justify-between text-[11px]">
        <button
          type="button"
          disabled={step === 0}
          onClick={() => go(step - 1)}
          className="px-2.5 py-0.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
        >
          Back
        </button>
        <span className="tabular-nums text-[var(--ink-subtle)]">{step + 1} / 3</span>
        <button
          type="button"
          disabled={step === 2}
          onClick={() => go(step + 1)}
          className="px-2.5 py-0.5 rounded-lg bg-[var(--ink)] text-[var(--bg)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  );
}
