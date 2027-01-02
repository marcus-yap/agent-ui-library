import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronRight, Circle, Loader2, X } from 'lucide-react';

type Status = 'waiting' | 'running' | 'done' | 'failed';

const STEPS = [
  { running: 'Reading cart.ts', done: 'Read cart.ts', input: 'read_file  src/cart.ts', output: 'File read. It exports addItem and total.', ms: 900 },
  { running: 'Running tests', done: 'Ran tests', input: 'run  npm test', output: 'All tests passed.', error: 'Timed out after 30 seconds.', ms: 1500 },
  { running: 'Editing cart.ts', done: 'Edited cart.ts', input: 'edit_file  src/cart.ts', output: 'Rounded the total to two decimals.', ms: 1100 },
];
const WORD: Record<Status, string> = { waiting: 'Waiting', running: 'Running', done: 'Done', failed: 'Failed' };

function StatusIcon({ status }: { status: Status }) {
  const size = 'w-3.5 h-3.5 shrink-0';
  if (status === 'running')
    return <Loader2 aria-hidden="true" className={`${size} text-[var(--accent-text)] animate-spin motion-reduce:animate-none`} />;
  if (status === 'done') return <Check aria-hidden="true" strokeWidth={2.5} className={`${size} text-[var(--ok)]`} />;
  if (status === 'failed') return <X aria-hidden="true" strokeWidth={2.5} className={`${size} text-[var(--err)]`} />;
  return <Circle aria-hidden="true" className={`${size} p-0.5 text-[var(--ink-subtle)]`} />;
}

export function Demo() {
  const id = useId();
  const [statuses, setStatuses] = useState<Status[]>(['done', 'failed', 'waiting']);
  const [willFail, setWillFail] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [message, setMessage] = useState('');
  const rows = useRef<(HTMLButtonElement | null)[]>([]);

  const current = statuses.indexOf('running');
  const failed = statuses.indexOf('failed');
  const finished = statuses.every((s) => s === 'done');

  useEffect(() => {
    if (current < 0) return;
    const timer = window.setTimeout(() => {
      const fails = current === 1 && willFail;
      setStatuses((prev) =>
        prev.map((s, i) => (i === current ? (fails ? 'failed' : 'done') : i === current + 1 && !fails ? 'running' : s)),
      );
      if (fails) setMessage('Running tests failed. Timed out after 30 seconds.');
      else if (current === STEPS.length - 1) setMessage('All steps done');
    }, STEPS[current].ms);
    return () => window.clearTimeout(timer);
  }, [current, willFail]);

  const retry = () => {
    setWillFail(false);
    setMessage('Trying again');
    setStatuses((prev) => prev.map((s) => (s === 'failed' ? 'running' : s)));
    rows.current[failed]?.focus(); // the Retry button goes away
  };

  const runAgain = () => {
    setWillFail(true);
    setOpen(null);
    setMessage('Started');
    setStatuses(['running', 'waiting', 'waiting']);
    rows.current[0]?.focus();
  };

  return (
    <div className="w-[calc(100%-20px)] max-w-[330px] h-[184px] flex flex-col rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
      <div className="h-9 shrink-0 pl-3 pr-1.5 flex items-center justify-between border-b border-[var(--ring)] text-xs">
        <span className="font-medium text-[var(--ink)]">Fix the cart total</span>
        {finished ? (
          <button
            type="button"
            onClick={runAgain}
            className="h-6 px-2 rounded-md font-medium text-[var(--accent-text)] hover:bg-[var(--accent-soft)] cursor-pointer"
          >
            Run again
          </button>
        ) : (
          <span className="pr-1.5 text-[11px] text-[var(--ink-muted)]">
            {failed >= 0 ? 'Needs you' : `Step ${current + 1} of ${STEPS.length}`}
          </span>
        )}
      </div>
      <ol className="flex-1 min-h-0 p-1 overflow-y-auto overscroll-contain demo-scroll">
        {STEPS.map((step, i) => {
          const status = statuses[i];
          const expanded = open === i;
          return (
            <li key={step.done}>
              <div className="flex items-center">
                <button
                  ref={(el) => {
                    rows.current[i] = el;
                  }}
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`${id}-${i}`}
                  onClick={() => setOpen(expanded ? null : i)}
                  className="flex-1 min-w-0 h-8 px-2 rounded-lg flex items-center gap-2 text-left text-xs hover:bg-[var(--surface-subtle)] focus-visible:-outline-offset-2 cursor-pointer"
                >
                  <StatusIcon status={status} />
                  <span className={`truncate ${status === 'waiting' ? 'text-[var(--ink-muted)]' : 'text-[var(--ink)]'}`}>
                    {status === 'done' ? step.done : step.running}
                  </span>
                  <span className={`ml-auto text-[11px] ${status === 'failed' ? 'text-[var(--err)]' : 'text-[var(--ink-muted)]'}`}>
                    {WORD[status]}
                  </span>
                  <ChevronRight
                    aria-hidden="true"
                    className={`w-3 h-3 shrink-0 text-[var(--ink-subtle)] transition-transform duration-150 motion-reduce:transition-none ${expanded ? 'rotate-90' : ''}`}
                  />
                </button>
                {status === 'failed' && (
                  <button
                    type="button"
                    aria-label={`Retry: ${step.running}`}
                    onClick={retry}
                    className="h-6 mx-1 px-2 rounded-md bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[11px] font-medium text-[var(--ink)] cursor-pointer"
                  >
                    Retry
                  </button>
                )}
              </div>
              {/* A failure gives its reason without a click. */}
              {status === 'failed' && !expanded && (
                <p className="pl-[30px] pr-2 pb-1 text-[11px] leading-tight text-[var(--err)]">{step.error}</p>
              )}
              <div id={`${id}-${i}`} hidden={!expanded} className="ml-[30px] mr-2 mb-1.5 text-[11px] leading-snug">
                <p className="px-2 py-1 rounded-md bg-[var(--surface-subtle)] font-mono text-[10.5px] text-[var(--ink)] break-words">
                  {step.input}
                </p>
                <p className={`pt-1 ${status === 'failed' ? 'text-[var(--err)]' : 'text-[var(--ink-muted)]'}`}>
                  {status === 'done'
                    ? step.output
                    : status === 'failed'
                      ? step.error
                      : status === 'running'
                        ? 'No output yet.'
                        : 'Starts after the step above.'}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
      <span role="status" className="sr-only">
        {message}
      </span>
    </div>
  );
}
