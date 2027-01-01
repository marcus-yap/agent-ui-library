import { useEffect, useRef, useState } from 'react';

export function Demo() {
  const [title, setTitle] = useState('Q1 Roadmap');
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(title);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  const commit = () => {
    const clean = draft.trim();
    if (clean) setTitle(clean);
    else setDraft(title);
    setEditing(false);
  };

  return (
    <div className="w-56 flex flex-col items-center gap-1.5">
      {editing ? (
        <input
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') commit();
            if (e.key === 'Escape') {
              setDraft(title);
              setEditing(false);
            }
          }}
          className="w-full px-2.5 py-1 rounded-lg bg-[var(--surface)] shadow-[0_0_0_2px_var(--accent)] text-sm font-semibold text-[var(--ink)] text-center outline-none"
        />
      ) : (
        <button
          type="button"
          onClick={() => {
            setDraft(title);
            setEditing(true);
          }}
          className="w-full px-2.5 py-1 rounded-lg hover:bg-[var(--surface)] text-sm font-semibold text-[var(--ink)] transition-colors cursor-text"
        >
          {title}
        </button>
      )}
      <span className="text-[10.5px] text-[var(--ink-subtle)]">Enter saves · Esc reverts</span>
    </div>
  );
}
