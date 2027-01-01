import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Square } from 'lucide-react';

const WORDS =
  'Keep your sourdough starter in the fridge if you bake once a week. Feed it the night before you bake: one part starter, one part flour, one part water. Leave it on the counter until it doubles in size. If a spoonful floats in water, it is ready to use.'.split(
    ' ',
  );

type Status = 'writing' | 'stopped' | 'done';

export function Demo() {
  const [count, setCount] = useState(17);
  const [status, setStatus] = useState<Status>('stopped');
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const pinned = useRef(true);
  const finishedAt = useRef(0);

  useEffect(() => {
    if (status !== 'writing') return;
    // With reduced motion, show whole phrases at a slower pace instead of a word at a time.
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setInterval(() => setCount((c) => Math.min(WORDS.length, c + (calm ? 8 : 1))), calm ? 700 : 90);
    return () => window.clearInterval(timer);
  }, [status]);

  useEffect(() => {
    if (status === 'writing' && count === WORDS.length) {
      finishedAt.current = performance.now();
      setStatus('done');
    }
  }, [count, status]);

  // Follow the text only while the reader is at the bottom.
  useEffect(() => {
    const body = bodyRef.current;
    if (body && pinned.current && status === 'writing') body.scrollTop = body.scrollHeight;
  }, [count, status]);

  const restart = () => {
    pinned.current = true;
    setCount(0);
    setStatus('writing');
  };

  const onPrimary = () => {
    if (status === 'writing') setStatus('stopped');
    else if (status === 'stopped') setStatus('writing');
    // A click meant for Stop can land just after the answer ends. Do not let it ask again.
    else if (performance.now() - finishedAt.current > 500) restart();
  };

  return (
    <div
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || status !== 'writing') return;
        e.stopPropagation();
        setStatus('stopped');
      }}
      className="w-[calc(100%-20px)] max-w-[330px] h-[184px] flex flex-col rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]"
    >
      <p className="mt-2.5 mr-2.5 self-end px-2.5 py-1.5 rounded-lg bg-[var(--surface-subtle)] text-[11.5px] leading-tight text-[var(--ink)]">
        How do I store sourdough starter?
      </p>
      <div
        ref={bodyRef}
        role="group"
        aria-label="Answer"
        aria-busy={status === 'writing'}
        tabIndex={0}
        onScroll={(e) => {
          const el = e.currentTarget;
          pinned.current = el.scrollHeight - el.scrollTop - el.clientHeight < 24;
        }}
        className="flex-1 min-h-0 m-1 px-2 py-1 rounded-lg overflow-y-auto overscroll-contain demo-scroll text-xs leading-[18px] text-[var(--ink)]"
      >
        {WORDS.slice(0, count).join(' ')}
        {status === 'writing' && (
          <span
            aria-hidden="true"
            className="inline-block align-[-2px] ml-1 w-1.5 h-3 rounded-[1px] bg-[var(--accent)] animate-pulse motion-reduce:animate-none"
          />
        )}
      </div>
      <div className="h-10 px-2 flex items-center gap-1.5 border-t border-[var(--ring)]">
        <span role="status" className="flex-1 pl-1 text-[11px] text-[var(--ink-muted)]">
          {{ writing: 'Writing', stopped: 'You stopped this', done: 'Finished' }[status]}
        </span>
        {status === 'stopped' && (
          <button
            type="button"
            aria-label="Start over"
            title="Start over"
            onClick={restart}
            className="w-7 h-7 rounded-lg inline-flex items-center justify-center text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)] cursor-pointer"
          >
            <RotateCcw aria-hidden="true" className="w-3.5 h-3.5" />
          </button>
        )}
        <button
          type="button"
          onClick={onPrimary}
          className="h-7 w-[84px] rounded-lg bg-[var(--ink)] text-[var(--bg)] text-[11.5px] font-medium inline-flex items-center justify-center gap-1.5 active:scale-[0.97] transition-transform duration-150 cursor-pointer"
        >
          {status === 'writing' && <Square aria-hidden="true" className="w-2.5 h-2.5" fill="currentColor" />}
          {{ writing: 'Stop', stopped: 'Continue', done: 'Ask again' }[status]}
        </button>
      </div>
    </div>
  );
}
