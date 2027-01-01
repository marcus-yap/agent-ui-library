import { useEffect, useId, useState } from 'react';
import { Check, X } from 'lucide-react';

const COMMON = ['password', 'qwerty', 'letmein', 'welcome', 'abc123', '123456', 'iloveyou', 'admin'];
const NAME = 'sam';

const RULES = [
  { label: 'At least 12 characters', test: (v: string) => v.length >= 12 },
  { label: `Does not contain your name (${NAME})`, test: (v: string) => !v.toLowerCase().includes(NAME) },
  {
    label: 'Not a common or repeated password',
    test: (v: string) => new Set(v).size >= 5 && !COMMON.some((word) => v.toLowerCase().includes(word)),
  },
];

export function Demo() {
  const id = useId();
  const [value, setValue] = useState('');
  const [shown, setShown] = useState(false);
  const [left, setLeft] = useState(false);
  const [message, setMessage] = useState('');

  const met = RULES.map((rule) => value.length > 0 && rule.test(value));
  const count = met.filter(Boolean).length;
  const valid = count === RULES.length;
  const level = !value ? 0 : !valid ? 1 : value.length < 16 ? 2 : 3;
  const strength = ['Not set', 'Weak', 'Good', 'Strong'][level];
  const showErrors = left && value.length > 0 && !valid;

  // Wait for a pause in typing, so a screen reader hears one summary instead of one per key.
  useEffect(() => {
    if (!value) return setMessage('');
    const timer = window.setTimeout(
      () => setMessage(`${strength}. ${count} of ${RULES.length} requirements met.`),
      700,
    );
    return () => window.clearTimeout(timer);
  }, [value, count, strength]);

  return (
    <div className="w-[calc(100%-20px)] max-w-64 flex flex-col">
      <label htmlFor={`${id}-input`} className="pb-1.5 text-[11.5px] font-medium text-[var(--ink)]">
        New password
      </label>
      <div
        className={`h-8 pl-2.5 pr-1 flex items-center rounded-lg bg-[var(--surface)] transition-shadow duration-150 has-[input:focus]:shadow-[0_0_0_2px_var(--accent)] ${
          showErrors ? 'shadow-[0_0_0_1.5px_var(--danger)]' : 'shadow-[0_0_0_1px_var(--ring-strong)]'
        }`}
      >
        <input
          id={`${id}-input`}
          type={shown ? 'text' : 'password'}
          autoComplete="new-password"
          autoCapitalize="none"
          spellCheck={false}
          value={value}
          aria-invalid={showErrors}
          aria-describedby={`${id}-rules`}
          onChange={(e) => setValue(e.target.value)}
          onBlur={() => setLeft(true)}
          className="w-full h-full min-w-0 bg-transparent text-[13px] text-[var(--ink)] outline-hidden"
        />
        <button
          type="button"
          aria-label={shown ? 'Hide password' : 'Show password'}
          aria-controls={`${id}-input`}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => setShown((s) => !s)}
          className="h-6 w-11 shrink-0 rounded-md text-[11.5px] font-medium text-[var(--accent-text)] hover:bg-[var(--surface-subtle)] focus-visible:-outline-offset-2 cursor-pointer"
        >
          {shown ? 'Hide' : 'Show'}
        </button>
      </div>

      <div className="pt-2.5 flex items-center gap-2">
        <div aria-hidden="true" className="flex-1 grid grid-cols-3 gap-1">
          {[1, 2, 3].map((step) => (
            <span
              key={step}
              className={`h-1 rounded-full transition-colors duration-200 ${
                step > level ? 'bg-[var(--ring-strong)]' : level === 1 ? 'bg-[var(--danger)]' : 'bg-[var(--success)]'
              }`}
            />
          ))}
        </div>
        <span className="w-11 text-right text-[11px] font-medium text-[var(--ink-muted)]">{strength}</span>
      </div>

      <ul id={`${id}-rules`} className="pt-2 space-y-1">
        {RULES.map((rule, i) => {
          const failed = showErrors && !met[i];
          return (
            <li
              key={rule.label}
              className={`flex items-center gap-2 text-[11.5px] leading-[18px] transition-colors duration-150 ${
                met[i] ? 'text-[var(--ok)]' : failed ? 'text-[var(--err)]' : 'text-[var(--ink-muted)]'
              }`}
            >
              <span aria-hidden="true" className="w-3.5 h-3.5 shrink-0 flex items-center justify-center">
                {met[i] ? (
                  <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                ) : failed ? (
                  <X className="w-3.5 h-3.5" strokeWidth={2.5} />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full border border-current" />
                )}
              </span>
              <span className="sr-only">{met[i] ? 'Met:' : 'Not met:'}</span>
              {rule.label}
            </li>
          );
        })}
      </ul>
      <span role="status" className="sr-only">
        {message}
      </span>
    </div>
  );
}
