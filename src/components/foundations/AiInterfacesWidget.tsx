import { useState } from 'react';
import { Check, Undo2, X } from 'lucide-react';

type Step = 'ask' | 'approved' | 'rejected';
const BUTTON = 'h-9 px-4 rounded-full text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors';

/** An agent asks before it does something that cannot be taken back. */
export function AiInterfacesWidget() {
  const [specific, setSpecific] = useState(true);
  const [step, setStep] = useState<Step>('ask');

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3.5">
      <label className="flex items-center gap-2 text-[12px] text-[var(--ink)] cursor-pointer">
        <input
          type="checkbox"
          checked={specific}
          onChange={(e) => {
            setSpecific(e.target.checked);
            setStep('ask');
          }}
          className="w-4 h-4 accent-[var(--accent)]"
        />
        Show exactly what will happen
      </label>

      <div className="max-w-md rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-4 space-y-3">
        <p className="text-[13.5px] font-semibold text-[var(--ink)]">{specific ? 'Send this email to 42 customers?' : 'Allow this action?'}</p>
        {specific ? (
          <dl className="grid grid-cols-[72px_1fr] gap-y-1 text-[12.5px]">
            <dt className="text-[var(--ink-muted)]">Subject</dt>
            <dd className="text-[var(--ink)]">Your invoice date is changing</dd>
            <dt className="text-[var(--ink-muted)]">To</dt>
            <dd className="text-[var(--ink)]">Customers billed on the 1st</dd>
            <dt className="text-[var(--ink-muted)]">Undo</dt>
            <dd className="text-[var(--ink)]">Not possible after sending</dd>
          </dl>
        ) : (
          <p className="text-[12.5px] text-[var(--ink-muted)]">The assistant wants to use a tool: send_email.</p>
        )}
        {step === 'ask' ? (
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setStep('approved')} className={`${BUTTON} bg-[var(--accent)] text-[var(--on-accent)] hover:bg-[var(--accent-hover)]`}>
              {specific ? 'Send 42 emails' : 'Allow'}
            </button>
            <button type="button" onClick={() => setStep('rejected')} className={`${BUTTON} bg-[var(--surface-subtle)] text-[var(--ink)] hover:bg-[var(--surface-hover)]`}>
              {specific ? "Don't send" : 'Deny'}
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setStep('ask')} className={`${BUTTON} bg-[var(--surface-subtle)] text-[var(--ink)] hover:bg-[var(--surface-hover)]`}>
            <Undo2 className="w-3.5 h-3.5" />
            Ask again
          </button>
        )}
        <p role="status" className="min-h-[18px] flex items-center gap-1.5 text-[12px] text-[var(--ink-muted)]">
          {step === 'approved' && <Check aria-hidden="true" className="w-3.5 h-3.5 text-[var(--ok)]" />}
          {step === 'rejected' && <X aria-hidden="true" className="w-3.5 h-3.5 text-[var(--err)]" />}
          {step === 'ask' ? '' : step === 'rejected' ? 'Nothing was sent.' : specific ? 'Sent to 42 customers.' : 'Done. Did you know it emailed 42 people?'}
        </p>
      </div>
    </div>
  );
}
