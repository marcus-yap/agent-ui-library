import { useId, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';

const TEAMS = ['Design', 'Engineering', 'Finance', 'Legal', 'Research', 'Sales', 'Support'];

export function Demo() {
  const id = useId();
  const [picked, setPicked] = useState(['Design', 'Support']);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [message, setMessage] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const fieldRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  const matches = TEAMS.filter((team) => team.toLowerCase().includes(query.trim().toLowerCase()));

  const show = () => {
    if (!open) setActive(0);
    setOpen(true);
  };

  const remove = (team: string) => {
    setPicked((prev) => prev.filter((t) => t !== team));
    setMessage(`${team} removed`);
  };

  const toggle = (team: string) => {
    if (picked.includes(team)) remove(team);
    else {
      setPicked((prev) => [...prev, team]);
      setMessage(`${team} added`);
      requestAnimationFrame(() => fieldRef.current?.scrollTo({ top: fieldRef.current.scrollHeight }));
    }
    if (query) {
      setQuery('');
      setActive(TEAMS.indexOf(team));
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) return show();
      if (matches.length === 0) return;
      const next = (active + (e.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length;
      setActive(next);
      listRef.current?.children[next]?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && open) {
      e.preventDefault();
      if (matches[active]) toggle(matches[active]);
    } else if (e.key === 'Backspace' && !query && picked.length > 0) {
      remove(picked[picked.length - 1]);
    } else if (e.key === 'Escape' && open) {
      e.stopPropagation();
      setOpen(false);
    }
  };

  return (
    <div className="w-[calc(100%-20px)] max-w-72 h-[184px] flex flex-col">
      <label htmlFor={`${id}-input`} className="pb-1.5 text-[11.5px] font-medium text-[var(--ink)]">
        Teams to notify
      </label>
      <div className="relative">
        <div
          ref={fieldRef}
          onMouseDown={(e) => {
            if (e.target !== e.currentTarget) return;
            e.preventDefault();
            inputRef.current?.focus();
            show();
          }}
          className="max-h-16 p-1 flex flex-wrap gap-1 overflow-y-auto overscroll-contain demo-scroll rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] has-[input:focus]:shadow-[0_0_0_2px_var(--accent)] transition-shadow duration-150 cursor-text"
        >
          <ul aria-label="Selected teams" className="contents">
            {picked.map((team) => (
              <li
                key={team}
                className="h-6 pl-2 rounded-md bg-[var(--surface-subtle)] text-[11.5px] text-[var(--ink)] inline-flex items-center cursor-default"
              >
                {team}
                <button
                  type="button"
                  aria-label={`Remove ${team}`}
                  onClick={() => {
                    remove(team);
                    inputRef.current?.focus();
                  }}
                  className="w-6 h-6 rounded-md inline-flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] focus-visible:-outline-offset-2 cursor-pointer"
                >
                  <X aria-hidden="true" className="w-3 h-3" />
                </button>
              </li>
            ))}
          </ul>
          <input
            ref={inputRef}
            id={`${id}-input`}
            type="text"
            role="combobox"
            aria-expanded={open}
            aria-controls={`${id}-list`}
            aria-autocomplete="list"
            aria-activedescendant={open && matches[active] ? `${id}-${matches[active]}` : undefined}
            autoComplete="off"
            value={query}
            placeholder={picked.length === 0 ? 'Add a team' : ''}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
              setOpen(true);
            }}
            onClick={show}
            onKeyDown={onKeyDown}
            onBlur={() => {
              setOpen(false);
              setQuery('');
            }}
            className="h-6 min-w-16 flex-1 px-1.5 bg-transparent text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-hidden"
          />
        </div>
        {open && (
          <div className="absolute z-10 inset-x-0 top-full mt-1.5 p-1 rounded-lg bg-[var(--surface-elevated)] shadow-[0_0_0_1px_var(--ring-strong),0_10px_22px_-12px_rgba(0,0,0,0.35)] demo-fade-in">
            <ul
              ref={listRef}
              id={`${id}-list`}
              role="listbox"
              aria-label="Teams"
              aria-multiselectable="true"
              hidden={matches.length === 0}
              className="max-h-[78px] overflow-y-auto overscroll-contain demo-scroll"
            >
              {matches.map((team, i) => {
                const on = picked.includes(team);
                return (
                  <li
                    key={team}
                    id={`${id}-${team}`}
                    role="option"
                    aria-selected={on}
                    onMouseDown={(e) => e.preventDefault()}
                    onMouseMove={() => setActive(i)}
                    onClick={() => toggle(team)}
                    className={`h-[26px] px-2 rounded-md flex items-center justify-between text-xs cursor-pointer ${
                      i === active ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]' : 'text-[var(--ink)]'
                    } ${on ? 'font-medium' : ''}`}
                  >
                    {team}
                    {on && <Check aria-hidden="true" className="w-3.5 h-3.5" />}
                  </li>
                );
              })}
            </ul>
            {matches.length === 0 && (
              <p className="px-2 py-1.5 text-[11.5px] text-[var(--ink-muted)] break-words">No team matches “{query}”.</p>
            )}
          </div>
        )}
      </div>
      <p className="pt-2 text-[11px] text-[var(--ink-subtle)]">
        {picked.length === 0 ? 'No teams selected.' : `${picked.length} of ${TEAMS.length} teams selected.`}
      </p>
      <span role="status" className="sr-only">
        {message}
      </span>
    </div>
  );
}
