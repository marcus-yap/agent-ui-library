import { useId, useState } from 'react';

const problem = (value: string) =>
  value.trim() === '' ? 'Enter your email.' : /^\S+@\S+\.\S+$/.test(value) ? '' : 'Enter an email like name@example.com.';

/** The same email field, checked on every key or only when the person leaves it. */
export function FormsWidget() {
  const id = useId();
  const [value, setValue] = useState('');
  const [patient, setPatient] = useState(true);
  const [touched, setTouched] = useState(false);
  const error = (patient ? touched : value !== '') ? problem(value) : '';

  const start = (next: boolean) => {
    setPatient(next);
    setValue('');
    setTouched(false);
  };

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3.5">
      <div role="group" aria-label="When to check the field" className="inline-flex p-[3px] rounded-full bg-[var(--surface-hover)]">
        {[
          { on: true, label: 'After they leave it' },
          { on: false, label: 'On every key' },
        ].map((option) => (
          <button
            key={option.label}
            type="button"
            aria-pressed={patient === option.on}
            onClick={() => start(option.on)}
            className={`px-3 py-1 min-h-6 rounded-full text-[11.5px] font-medium cursor-pointer transition-colors ${
              patient === option.on ? 'bg-[var(--surface)] text-[var(--ink)] shadow-sm' : 'text-[var(--ink-muted)]'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
      <div className="max-w-sm">
        <label htmlFor={id} className="block pb-1.5 text-[12.5px] font-medium text-[var(--ink)]">
          Email
        </label>
        <input
          id={id}
          type="email"
          autoComplete="off"
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={`${id}-note`}
          onChange={(e) => setValue(e.target.value)}
          onBlur={() => value && setTouched(true)}
          className={`w-full h-10 px-3 rounded-lg bg-[var(--surface)] text-base sm:text-[13px] text-[var(--ink)] outline-none focus:shadow-[0_0_0_2px_var(--accent)] ${
            error ? 'shadow-[0_0_0_1.5px_var(--danger)]' : 'shadow-[0_0_0_1px_var(--ring-strong)]'
          }`}
        />
        <p id={`${id}-note`} className={`min-h-[34px] pt-1.5 text-[12px] leading-snug ${error ? 'text-[var(--err)]' : 'text-[var(--ink-muted)]'}`}>
          {error ||
            (patient ? 'Type half an address, then press Tab. The error waits until you are done.' : 'Type one letter. It is already wrong.')}
        </p>
      </div>
    </div>
  );
}
