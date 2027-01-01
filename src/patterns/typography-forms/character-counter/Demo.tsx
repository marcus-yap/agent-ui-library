import { useEffect, useId, useRef, useState } from 'react';
import { CircleAlert } from 'lucide-react';

const LIMIT = 80;
const WARN_AT = 20;
const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
const countOf = (text: string) => [...segmenter.segment(text)].length;
const plural = (n: number) => `${n} ${n === 1 ? 'character' : 'characters'}`;

export function Demo() {
  const id = useId();
  const [text, setText] = useState('The new billing page is live. Tell us if an invoice');
  const [posted, setPosted] = useState(false);
  const [message, setMessage] = useState('');
  const fieldRef = useRef<HTMLTextAreaElement | null>(null);

  const left = LIMIT - countOf(text);
  const over = left < 0;
  const near = left <= WARN_AT;
  const label = over ? `${plural(-left)} over the limit` : `${plural(left)} left`;

  // Speak only when the count matters, and only after a pause in typing.
  useEffect(() => {
    const timer = window.setTimeout(() => setMessage(near ? label : ''), 1000);
    return () => window.clearTimeout(timer);
  }, [near, label]);

  const post = (e: React.FormEvent) => {
    e.preventDefault();
    if (over || !text.trim()) {
      setMessage(over ? `Not posted. ${label}.` : 'Not posted. Write a message first.');
      fieldRef.current?.focus();
      return;
    }
    setPosted(true);
  };

  return (
    <form onSubmit={post} className="w-[calc(100%-20px)] max-w-72 flex flex-col">
      <label htmlFor={`${id}-input`} className="pb-1.5 text-[11.5px] font-medium text-[var(--ink)]">
        Status update
      </label>
      <textarea
        ref={fieldRef}
        id={`${id}-input`}
        rows={4}
        value={text}
        aria-invalid={over}
        aria-describedby={`${id}-limit`}
        onChange={(e) => {
          setText(e.target.value);
          setPosted(false);
        }}
        className={`w-full p-2.5 rounded-lg bg-[var(--surface)] text-xs leading-[18px] text-[var(--ink)] resize-none outline-hidden overflow-y-auto demo-scroll transition-shadow duration-150 focus:shadow-[0_0_0_2px_var(--accent)] ${
          over ? 'shadow-[0_0_0_1.5px_var(--danger)]' : 'shadow-[0_0_0_1px_var(--ring-strong)]'
        }`}
      />
      <div className="pt-2 h-9 flex items-center justify-between gap-2">
        <span
          className={`text-[11.5px] tabular-nums inline-flex items-center gap-1 ${
            over ? 'text-[var(--err)] font-medium' : near ? 'text-amber-800 dark:text-amber-300 font-medium' : 'text-[var(--ink-muted)]'
          }`}
        >
          {near && <CircleAlert aria-hidden="true" className="w-3.5 h-3.5" />}
          {label}
        </span>
        <button
          type="submit"
          className="h-7 w-16 shrink-0 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-xs font-medium cursor-pointer"
        >
          {posted ? 'Posted' : 'Post'}
        </button>
      </div>
      <span id={`${id}-limit`} className="sr-only">
        You can enter up to {LIMIT} characters.
      </span>
      <span role="status" className="sr-only">
        {posted ? 'Posted' : message}
      </span>
    </form>
  );
}
