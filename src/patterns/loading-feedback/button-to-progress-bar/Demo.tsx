import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Check, Film, X } from 'lucide-react';

const SIZE = 48.2;
type Status = 'ready' | 'sending' | 'done';

export function Demo() {
  const [status, setStatus] = useState<Status>('ready');
  const [sent, setSent] = useState(0);
  const button = useRef<HTMLButtonElement | null>(null);
  const cancel = useRef<HTMLButtonElement | null>(null);
  const moveFocus = useRef(false);
  const sending = status === 'sending';

  useEffect(() => {
    if (!sending) return;
    const timer = window.setInterval(() => setSent((n) => Math.min(100, n + 4)), 110);
    return () => window.clearInterval(timer);
  }, [sending]);

  useEffect(() => {
    if (!sending || sent < 100) return;
    moveFocus.current = document.activeElement === cancel.current;
    const timer = window.setTimeout(() => setStatus('done'), 250);
    return () => window.clearTimeout(timer);
  }, [sending, sent]);

  // The button that had focus is gone. Give focus to the one that replaced it.
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    (sending ? cancel : button).current?.focus({ preventScroll: true });
  }, [sending]);

  const change = (next: Status) => {
    moveFocus.current = true;
    setSent(0);
    setStatus(next);
  };

  const detail = sending ? `${((sent / 100) * SIZE).toFixed(1)} of ${SIZE} MB` : status === 'done' ? 'Uploaded' : `${SIZE} MB`;

  return (
    <div className="w-[calc(100%-20px)] max-w-[280px] p-3 rounded-2xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
      <div className="h-10 flex items-center gap-2.5">
        <span className="w-10 h-10 shrink-0 rounded-lg bg-[var(--surface-hover)] text-[var(--ink-muted)] inline-flex items-center justify-center">
          <Film aria-hidden="true" className="w-4 h-4" />
        </span>
        <span className="min-w-0 flex-1 text-xs">
          <span className="block truncate font-medium text-[var(--ink)]">Launch film.mov</span>
          <span className={`mt-0.5 flex items-center gap-1 tabular-nums ${status === 'done' ? 'text-[var(--ok)]' : 'text-[var(--ink-muted)]'}`}>
            {status === 'done' && <Check aria-hidden="true" strokeWidth={2.5} className="w-3 h-3" />}
            {detail}
          </span>
        </span>
        {sending && (
          <button
            ref={cancel}
            type="button"
            aria-label="Cancel upload"
            title="Cancel upload"
            onClick={() => change('ready')}
            className="w-7 h-7 shrink-0 rounded-full text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)] inline-flex items-center justify-center cursor-pointer"
          >
            <X aria-hidden="true" className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="relative mt-3 h-10">
        {/* One shape: the button is the track of the bar, clipped from 40px to 6px. Nothing below it moves. */}
        <div
          className="absolute inset-0 bg-[var(--accent-soft)] transition-[clip-path] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ clipPath: sending ? 'inset(17px 0px 17px 0px round 20px)' : 'inset(0px 0px 0px 0px round 20px)' }}
        >
          <div
            role={sending ? 'progressbar' : undefined}
            aria-label={sending ? 'Launch film.mov' : undefined}
            aria-valuemin={sending ? 0 : undefined}
            aria-valuemax={sending ? 100 : undefined}
            aria-valuenow={sending ? sent : undefined}
            className="h-full"
          >
            <div
              className={`h-full bg-[var(--accent)] origin-left motion-reduce:transition-none ${
                sending ? 'transition-transform duration-150 ease-linear' : 'opacity-0 transition-opacity duration-200'
              }`}
              style={{ transform: `scaleX(${sent / 100})` }}
            />
          </div>
        </div>
        <button
          ref={button}
          type="button"
          inert={sending}
          onClick={() => change('sending')}
          className={`absolute inset-0 rounded-full text-[13px] font-medium text-[var(--accent-text)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-opacity ${
            sending ? 'opacity-0 duration-100' : 'opacity-100 duration-200 delay-100'
          }`}
        >
          <ArrowUp aria-hidden="true" className="w-3.5 h-3.5" />
          {status === 'done' ? 'Upload again' : 'Upload'}
        </button>
      </div>
      <span role="status" className="sr-only">
        {sending ? 'Uploading' : status === 'done' ? 'Launch film.mov uploaded' : ''}
      </span>
    </div>
  );
}
