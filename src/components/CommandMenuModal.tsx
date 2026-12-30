import { useEffect, useMemo, useRef, useState } from 'react';
import { CornerDownLeft, Search } from 'lucide-react';
import type { CatalogItem } from '../types/catalog';
import { CATEGORY_MAP } from '../data/categories';

interface CommandMenuModalProps {
  open: boolean;
  items: CatalogItem[];
  onClose: () => void;
  onSelect: (item: CatalogItem) => void;
}

export function CommandMenuModal({ open, items, onClose, onSelect }: CommandMenuModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 12);
    return items
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q) ||
          item.id.toLowerCase().includes(q) ||
          item.tags.some((tag) => tag.toLowerCase().includes(q)),
      )
      .slice(0, 16);
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    window.setTimeout(() => inputRef.current?.focus(), 0);
  }, [open]);

  if (!open) return null;

  const clamped = Math.min(activeIndex, Math.max(0, results.length - 1));

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/35 dark:bg-black/65 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search patterns"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl elevated-surface overflow-hidden modal-enter"
      >
        <div className="flex items-center gap-3 px-4 h-12 border-b border-[var(--ring)]">
          <Search className="w-4 h-4 text-[var(--ink-subtle)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                e.preventDefault();
                onClose();
              } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIndex((i) => (results.length ? (i + 1) % results.length : 0));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
              } else if (e.key === 'Enter' && results[clamped]) {
                e.preventDefault();
                e.stopPropagation();
                onSelect(results[clamped]);
                onClose();
              }
            }}
            placeholder="Search animations, anti-patterns, or tags..."
            className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none"
          />
          <kbd className="px-1.5 py-0.5 rounded bg-[var(--surface-subtle)] text-[10px] font-mono text-[var(--ink-subtle)]">
            Esc
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto demo-scroll p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-xs text-[var(--ink-muted)]">
              No patterns match &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item, i) => {
              const cat = CATEGORY_MAP[item.category];
              const isSelected = i === clamped;
              return (
                <button
                  key={item.id}
                  type="button"
                  onPointerEnter={() => setActiveIndex(i)}
                  onClick={() => {
                    onSelect(item);
                    onClose();
                  }}
                  className={`w-full px-3 py-2 rounded-xl flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                    isSelected ? 'bg-[var(--accent-soft)]' : 'hover:bg-[var(--surface-subtle)]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className={`text-sm font-medium truncate ${isSelected ? 'text-[var(--accent)]' : 'text-[var(--ink)]'}`}>
                      {item.title}
                    </div>
                    <div className="text-xs text-[var(--ink-muted)] truncate">
                      {cat.shortTitle} · {item.summary}
                    </div>
                  </div>
                  {isSelected && <CornerDownLeft className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />}
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-[var(--ring)] flex items-center justify-between text-[11px] text-[var(--ink-subtle)]">
          <span>Use ↑ ↓ to navigate, Enter to inspect</span>
          <span className="tabular-nums">{items.length} patterns</span>
        </div>
      </div>
    </div>
  );
}
