import { useState } from 'react';

export function Demo() {
  const [shakeKey, setShakeKey] = useState(0);
  const [failed, setFailed] = useState(false);

  const submitWrong = () => {
    setFailed(true);
    setShakeKey((k) => k + 1);
  };

  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div
        key={shakeKey}
        className={`w-full px-3 py-1.5 rounded-lg bg-[var(--surface)] text-xs font-mono text-[var(--ink)] flex items-center justify-between ${
          failed
            ? 'shadow-[0_0_0_1.5px_#dc2626] demo-error-shake'
            : 'shadow-[0_0_0_1px_var(--ring-strong)]'
        }`}
      >
        <span>••••••••</span>
        <span className="text-[10px] text-[var(--ink-subtle)]">PIN</span>
      </div>
      <div className="h-3.5 text-[10.5px] text-red-600 dark:text-red-400">
        {failed ? 'Incorrect code. Try again.' : ''}
      </div>
      <button
        type="button"
        onClick={submitWrong}
        className="px-3 py-1 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-[11px] font-medium active:scale-[0.97] transition-transform cursor-pointer"
      >
        Submit wrong code
      </button>
    </div>
  );
}
