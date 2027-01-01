import { useEffect, useRef, useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';

type Status = 'uploading' | 'done' | 'failed' | 'canceled';
interface Upload {
  name: string;
  megabytes: number;
  sent: number; // percent
  status: Status;
  failsAt?: number;
}

const FRESH: Upload[] = [
  { name: 'beach.jpg', megabytes: 2, sent: 0, status: 'uploading' },
  { name: 'contract.pdf', megabytes: 5, sent: 0, status: 'uploading' },
  { name: 'interview.mov', megabytes: 8, sent: 0, status: 'uploading', failsAt: 62 },
];
const INITIAL: Upload[] = [
  { ...FRESH[0], sent: 100, status: 'done' },
  { ...FRESH[1], sent: 30 },
  { ...FRESH[2], sent: 62, status: 'failed', failsAt: undefined },
];

function advance(file: Upload): Upload {
  if (file.status !== 'uploading') return file;
  const sent = Math.min(100, file.sent + 14 / file.megabytes);
  if (file.failsAt && sent >= file.failsAt) return { ...file, sent: file.failsAt, status: 'failed', failsAt: undefined };
  return { ...file, sent, status: sent === 100 ? 'done' : 'uploading' };
}

const detail = (file: Upload) => {
  if (file.status === 'done') return `${file.megabytes} MB`;
  if (file.status === 'failed') return 'Connection lost';
  if (file.status === 'canceled') return 'Canceled';
  return `${Math.floor(file.sent)}%`;
};

export function Demo() {
  const [files, setFiles] = useState(INITIAL);
  const resetRef = useRef<HTMLButtonElement | null>(null);
  const busy = files.some((f) => f.status === 'uploading');

  useEffect(() => {
    if (!busy) return;
    const timer = window.setInterval(() => setFiles((prev) => prev.map(advance)), 140);
    return () => window.clearInterval(timer);
  }, [busy]);

  const update = (name: string, change: Partial<Upload>) =>
    setFiles((prev) => prev.map((f) => (f.name === name ? { ...f, ...change } : f)));

  const countOf = (status: Status) => files.filter((f) => f.status === status).length;
  const failed = countOf('failed');
  const summary =
    files.length === 0 ? 'No files' : `${countOf('done')} of ${files.length} uploaded${failed ? `, ${failed} failed` : ''}`;

  return (
    <div className="w-[calc(100%-20px)] max-w-[330px] h-[184px] rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-xs">
      <div className="h-9 pl-3 pr-1.5 flex items-center justify-between border-b border-[var(--ring)]">
        {/* Changes only when a file finishes or fails, so a screen reader is not read every percent. */}
        <span role="status" className="font-medium text-[var(--ink)]">
          {summary}
        </span>
        <button
          ref={resetRef}
          type="button"
          onClick={() => setFiles(FRESH)}
          className="h-6 px-2 rounded-md font-medium text-[var(--accent-text)] hover:bg-[var(--accent-soft)] cursor-pointer"
        >
          Restart
        </button>
      </div>
      <ul className="py-1">
        {files.map((file) => {
          const { name, status } = file;
          const stopped = status === 'failed' || status === 'canceled';
          const label = stopped ? `Retry ${name}` : status === 'done' ? `Remove ${name}` : `Cancel ${name}`;
          return (
            <li key={name} className="h-[45px] pl-3 pr-1.5 flex items-center gap-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="truncate text-[var(--ink)]">{name}</span>
                  {status === 'done' && (
                    <>
                      <Check aria-hidden="true" strokeWidth={2.5} className="w-3.5 h-3.5 shrink-0 text-[var(--ok)]" />
                      <span className="sr-only">Uploaded</span>
                    </>
                  )}
                  <span
                    className={`ml-auto shrink-0 text-[11px] tabular-nums ${
                      status === 'failed' ? 'text-[var(--err)]' : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    {detail(file)}
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label={name}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.floor(file.sent)}
                  aria-valuetext={stopped ? `${detail(file)} at ${Math.floor(file.sent)}%` : undefined}
                  className="mt-1.5 h-1 rounded-full bg-[var(--ring-strong)] overflow-hidden"
                >
                  <div
                    style={{ transform: `scaleX(${file.sent / 100})` }}
                    className={`h-full origin-left transition-transform duration-150 ease-linear motion-reduce:transition-none ${
                      status === 'failed'
                        ? 'bg-[var(--danger)]'
                        : status === 'canceled'
                          ? 'bg-[var(--ink-subtle)]'
                          : status === 'done'
                            ? 'bg-[var(--success)]'
                            : 'bg-[var(--accent)]'
                    }`}
                  />
                </div>
              </div>
              {/* One button that changes meaning, so keyboard focus stays on the row. */}
              <button
                type="button"
                aria-label={label}
                title={label}
                onClick={() => {
                  if (stopped) update(name, { status: 'uploading', sent: status === 'canceled' ? 0 : file.sent });
                  else if (status === 'uploading') update(name, { status: 'canceled' });
                  else {
                    setFiles((prev) => prev.filter((f) => f.name !== name));
                    resetRef.current?.focus();
                  }
                }}
                className={`w-7 h-7 shrink-0 rounded-lg inline-flex items-center justify-center hover:bg-[var(--surface-subtle)] focus-visible:-outline-offset-2 cursor-pointer ${
                  stopped ? 'text-[var(--accent-text)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {stopped ? <RotateCcw aria-hidden="true" className="w-3.5 h-3.5" /> : <X aria-hidden="true" className="w-3.5 h-3.5" />}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
