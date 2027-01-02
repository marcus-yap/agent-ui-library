import { useId, useRef, useState } from 'react';
import { Check, CircleAlert } from 'lucide-react';

const FIELDS = [
  {
    name: 'name',
    label: 'Full name',
    type: 'text',
    autoComplete: 'name',
    check: (v: string) => (v.trim() ? '' : 'Enter your full name'),
  },
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    autoComplete: 'email',
    check: (v: string) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter an email like name@example.com'),
  },
  {
    name: 'guests',
    label: 'Number of guests',
    type: 'text',
    autoComplete: 'off',
    check: (v: string) => (/^[1-8]$/.test(v.trim()) ? '' : 'Enter a number from 1 to 8'),
  },
];
type Values = Record<string, string>;
const EMPTY: Values = { name: '', email: 'sam@', guests: '' };

export function Demo() {
  const id = useId();
  const [values, setValues] = useState(EMPTY);
  // The errors found at the last submit. The list stays put while the person fixes them.
  const [found, setFound] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  const errorOf = (name: string) => FIELDS.find((f) => f.name === name)!.check(values[name]);
  const openCount = found.filter(errorOf).length;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const invalid = FIELDS.map((f) => f.name).filter(errorOf);
    setFound(invalid);
    setSent(invalid.length === 0);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  if (sent) {
    return (
      <div className="w-[calc(100%-20px)] max-w-72 p-4 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex flex-col items-start gap-1">
        <h3 ref={headingRef} tabIndex={-1} className="text-[13px] font-semibold text-[var(--ink)] outline-hidden">
          Table requested
        </h3>
        <p className="text-xs text-[var(--ink-muted)] break-words max-w-full">We will reply to {values.email}.</p>
        <button
          type="button"
          onClick={() => {
            setValues(EMPTY);
            setFound([]);
            setSent(false);
          }}
          className="mt-2 h-7 px-3 rounded-lg bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-xs font-medium text-[var(--ink)] cursor-pointer"
        >
          Start again
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      aria-label="Book a table"
      className="relative w-[calc(100%-20px)] max-w-72 h-[186px] p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] overflow-y-auto overscroll-contain demo-scroll scroll-pb-12 flex flex-col gap-2.5"
    >
      {found.length > 0 && (
        <section
          aria-labelledby={`${id}-summary`}
          className="shrink-0 px-2.5 py-2 rounded-lg shadow-[inset_0_0_0_1.5px_var(--danger)]"
        >
          <h3
            ref={headingRef}
            id={`${id}-summary`}
            tabIndex={-1}
            className="scroll-mt-6 text-xs font-semibold text-[var(--ink)] flex items-center gap-1.5 outline-hidden"
          >
            {openCount > 0 ? (
              <CircleAlert aria-hidden="true" className="w-3.5 h-3.5 text-[var(--danger)]" />
            ) : (
              <Check aria-hidden="true" className="w-3.5 h-3.5 text-[var(--ok)]" />
            )}
            {openCount > 0 ? `Fix ${openCount} ${openCount === 1 ? 'field' : 'fields'} to continue` : 'All fixed. Send it again.'}
          </h3>
          <ul className="pt-0.5">
            {found.map((name) => {
              const field = FIELDS.find((f) => f.name === name)!;
              const error = errorOf(name);
              return (
                <li key={name}>
                  <a
                    href={`#${id}-${name}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(`${id}-${name}`)?.focus();
                    }}
                    className={`min-h-6 inline-flex items-center text-[11.5px] leading-tight underline underline-offset-2 rounded-sm ${
                      error ? 'text-[var(--err)]' : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    {error || `${field.label}: fixed`}
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      )}
      {FIELDS.map(({ name, label, type, autoComplete }) => {
        const error = found.includes(name) ? errorOf(name) : '';
        return (
          <div key={name} className="shrink-0 flex flex-col">
            <label htmlFor={`${id}-${name}`} className="pb-1 text-[11.5px] font-medium text-[var(--ink)]">
              {label}
            </label>
            <input
              id={`${id}-${name}`}
              name={name}
              type={type}
              inputMode={name === 'guests' ? 'numeric' : undefined}
              autoComplete={autoComplete}
              value={values[name]}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${id}-${name}-error` : undefined}
              onChange={(e) => setValues((prev) => ({ ...prev, [name]: e.target.value }))}
              className={`h-7 px-2 scroll-my-7 rounded-md bg-[var(--surface-subtle)] text-xs text-[var(--ink)] outline-hidden transition-shadow duration-150 focus:shadow-[0_0_0_2px_var(--accent)] ${
                error ? 'shadow-[0_0_0_1.5px_var(--danger)]' : 'shadow-[0_0_0_1px_var(--ring-strong)]'
              }`}
            />
            {/* The line keeps its height after a fix, so nothing below it moves. */}
            {found.includes(name) && (
              <p id={`${id}-${name}-error`} className="min-h-[18px] pt-1 text-[11px] leading-tight text-[var(--err)]">
                {error}
              </p>
            )}
          </div>
        );
      })}
      <div className="sticky -bottom-3 -mx-3 -mb-3 mt-auto shrink-0 px-3 py-2 bg-[var(--surface)] border-t border-[var(--ring)]">
      <button
        type="submit"
        className="w-full h-8 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-xs font-medium cursor-pointer"
      >
        Request table
      </button>
      </div>
    </form>
  );
}
