import { useState } from 'react';

export function Demo() {
  const [value, setValue] = useState('');
  const [touched, setTouched] = useState(false);
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const showError = touched && value.length > 0 && !valid;

  return (
    <div className="w-56 flex flex-col gap-1.5">
      <label className="text-[11px] font-medium text-[var(--ink)]" htmlFor="demo-email">
        Work email
      </label>
      <input
        id="demo-email"
        type="email"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={() => setTouched(true)}
        placeholder="name@company.com"
        className={`w-full px-3 py-1.5 rounded-lg bg-[var(--surface)] text-xs text-[var(--ink)] outline-none transition-shadow ${
          showError
            ? 'shadow-[0_0_0_1.5px_#dc2626]'
            : 'shadow-[0_0_0_1px_var(--ring-strong)] focus:shadow-[0_0_0_2px_var(--accent)]'
        }`}
      />
      <div className="h-4 text-[11px]">
        {showError ? (
          <span className="text-red-600 dark:text-red-400">Enter a valid email address.</span>
        ) : valid ? (
          <span className="text-emerald-600 dark:text-emerald-400">Looks good.</span>
        ) : (
          <span className="text-[var(--ink-subtle)]">Validates when you leave the field.</span>
        )}
      </div>
    </div>
  );
}
