import { useEffect, useRef, useState } from 'react';
import { Archive, MailOpen, X } from 'lucide-react';

interface Message {
  id: number;
  from: string;
  subject: string;
  read: boolean;
}

const MESSAGES: Message[] = [
  { id: 1, from: 'Priya', subject: 'Homepage copy is ready', read: false },
  { id: 2, from: 'Tom', subject: 'Notes from the pricing call', read: false },
  { id: 3, from: 'Lena', subject: 'New icon set', read: true },
  { id: 4, from: 'Marco', subject: 'Can we move the review?', read: false },
];

export function Demo() {
  const [messages, setMessages] = useState(MESSAGES);
  const [selected, setSelected] = useState<number[]>([]);
  const [undo, setUndo] = useState<{ text: string; previous: Message[] } | null>(null);
  const allRef = useRef<HTMLInputElement | null>(null);
  const anchor = useRef<number | null>(null);
  const shift = useRef(false);

  const count = selected.length;
  const all = count > 0 && count === messages.length;

  useEffect(() => {
    if (allRef.current) allRef.current.indeterminate = count > 0 && !all;
  }, [count, all]);

  const toggle = (id: number, on: boolean) => {
    const ids = messages.map((m) => m.id);
    const from = anchor.current === null ? -1 : ids.indexOf(anchor.current);
    const to = ids.indexOf(id);
    const range = shift.current && from >= 0 ? ids.slice(Math.min(from, to), Math.max(from, to) + 1) : [id];
    setSelected((prev) => (on ? [...new Set([...prev, ...range])] : prev.filter((i) => !range.includes(i))));
    anchor.current = id;
    setUndo(null);
  };

  const apply = (text: string, next: Message[]) => {
    setUndo({ text: `${count} ${text}`, previous: messages });
    setMessages(next);
    setSelected([]);
    anchor.current = null;
    allRef.current?.focus(); // the action buttons are about to go away
  };

  const clear = () => {
    setSelected([]);
    allRef.current?.focus();
  };

  const action =
    'h-7 px-2 rounded-md inline-flex items-center gap-1.5 font-medium text-[var(--accent-text)] hover:bg-[var(--surface)] focus-visible:-outline-offset-2 cursor-pointer';

  return (
    <div
      onKeyDown={(e) => {
        shift.current = e.shiftKey;
        if (e.key === 'Escape' && count > 0) {
          e.stopPropagation();
          clear();
        }
      }}
      onPointerDown={(e) => {
        shift.current = e.shiftKey;
      }}
      className="@container dark:scheme-dark w-[calc(100%-20px)] max-w-[340px] rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden text-xs select-none"
    >
      {/* The bar takes the place of the header, so no row moves and no row is covered. */}
      <div
        className={`h-10 pr-1 flex items-center border-b border-[var(--ring)] transition-colors duration-150 ${
          count > 0 ? 'bg-[var(--accent-soft)]' : 'bg-[var(--surface-subtle)]'
        }`}
      >
        <label className="h-10 w-10 shrink-0 flex items-center justify-center cursor-pointer">
          <input
            ref={allRef}
            type="checkbox"
            aria-label="Select all messages"
            checked={all}
            onChange={() => {
              setSelected(all ? [] : messages.map((m) => m.id));
              setUndo(null);
            }}
            className="w-4 h-4 accent-[var(--accent)] cursor-pointer"
          />
        </label>
        <span role="status" className="flex-1 min-w-0 truncate font-medium text-[var(--ink)] tabular-nums">
          {count > 0 ? `${count} selected` : undo ? undo.text : `${messages.length} messages`}
        </span>
        {count > 0 ? (
          <div role="group" aria-label="Actions for selected messages" className="shrink-0 flex items-center">
            <button
              type="button"
              aria-label="Archive"
              title="Archive"
              onClick={() => apply('archived', messages.filter((m) => !selected.includes(m.id)))}
              className={action}
            >
              <Archive aria-hidden="true" className="w-3.5 h-3.5" />
              <span className="hidden @min-[320px]:inline">Archive</span>
            </button>
            <button
              type="button"
              aria-label="Mark as read"
              title="Mark as read"
              onClick={() =>
                apply('marked as read', messages.map((m) => (selected.includes(m.id) ? { ...m, read: true } : m)))
              }
              className={action}
            >
              <MailOpen aria-hidden="true" className="w-3.5 h-3.5" />
            </button>
            <button type="button" aria-label="Clear selection" title="Clear selection" onClick={clear} className={action}>
              <X aria-hidden="true" className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          undo && (
            <button
              type="button"
              onClick={() => {
                setMessages(undo.previous);
                setUndo(null);
                allRef.current?.focus();
              }}
              className={action}
            >
              Undo
            </button>
          )
        )}
      </div>
      <ul className="h-[136px]">
        {messages.map((m) => {
          const on = selected.includes(m.id);
          return (
            <li key={m.id}>
              <label
                className={`h-[34px] pr-3 flex items-center cursor-pointer transition-colors duration-100 ${
                  on ? 'bg-[var(--accent-soft)]' : 'hover:bg-[var(--surface-subtle)]'
                }`}
              >
                <span className="w-10 shrink-0 flex justify-center">
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={(e) => toggle(m.id, e.target.checked)}
                    className="w-4 h-4 accent-[var(--accent)] cursor-pointer"
                  />
                </span>
                <span className={`w-12 shrink-0 text-[var(--ink)] ${m.read ? '' : 'font-semibold'}`}>{m.from}</span>
                <span className="min-w-0 truncate text-[var(--ink-muted)]">{m.subject}</span>
                {!m.read && <span className="sr-only">, unread</span>}
              </label>
            </li>
          );
        })}
        {messages.length === 0 && <li className="h-full flex items-center justify-center text-[var(--ink-muted)]">No messages left.</li>}
      </ul>
    </div>
  );
}
