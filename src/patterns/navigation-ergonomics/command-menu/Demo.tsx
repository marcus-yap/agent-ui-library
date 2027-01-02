import { useState } from 'react';
import { Search } from 'lucide-react';

export function Demo() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const actions = [
    { name: 'Toggle theme', hint: '⌘T' },
    { name: 'Copy CSS snippet', hint: '⌘C' },
    { name: 'Open anti-patterns', hint: 'G A' },
  ];
  const filtered = actions.filter((a) => a.name.toLowerCase().includes(query.toLowerCase()));
  const activeIdx = Math.min(selected, Math.max(0, filtered.length - 1));

  return (
    <div className="w-56 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong),0_8px_20px_-10px_rgba(0,0,0,0.2)] overflow-hidden">
      <div className="flex items-center gap-2 px-2.5 h-8 border-b border-[var(--ring)]">
        <Search className="w-3.5 h-3.5 text-[var(--ink-subtle)] shrink-0" />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(0);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setSelected((s) => (filtered.length ? (s + 1) % filtered.length : 0));
            }
            if (e.key === 'ArrowUp') {
              e.preventDefault();
              setSelected((s) => (filtered.length ? (s - 1 + filtered.length) % filtered.length : 0));
            }
          }}
          placeholder="Type a command..."
          className="h-full w-full bg-transparent text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none"
        />
      </div>
      <div className="p-1">
        {filtered.length === 0 ? (
          <div className="py-2 text-center text-[11px] text-[var(--ink-subtle)]">No matches</div>
        ) : (
          filtered.map((item, i) => (
            <button
              key={item.name}
              type="button"
              onPointerEnter={() => setSelected(i)}
              className={`w-full px-2 py-1.5 rounded-lg flex items-center justify-between text-xs cursor-pointer ${
                i === activeIdx
                  ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium'
                  : 'text-[var(--ink)]'
              }`}
            >
              <span>{item.name}</span>
              <kbd className="text-[10px] font-mono text-[var(--ink-muted)]">{item.hint}</kbd>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
