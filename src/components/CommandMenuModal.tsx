import { useEffect, useMemo, useRef, useState } from 'react';
import { CornerDownLeft, Search } from 'lucide-react';
import type {
  CatalogItem,
  EcosystemResource,
  FoundationChapter,
  PromptEntry,
  WebsiteEntry,
} from '../types/catalog';
import { CATEGORY_MAP } from '../data/categories';

type UnifiedResult =
  | { kind: 'pattern'; id: string; title: string; subtitle: string; item: CatalogItem }
  | { kind: 'foundation'; id: string; title: string; subtitle: string; item: FoundationChapter }
  | { kind: 'prompt'; id: string; title: string; subtitle: string; item: PromptEntry }
  | { kind: 'website'; id: string; title: string; subtitle: string; item: WebsiteEntry }
  | { kind: 'ecosystem'; id: string; title: string; subtitle: string; item: EcosystemResource };

interface CommandMenuModalProps {
  open: boolean;
  items: CatalogItem[];
  foundations: FoundationChapter[];
  prompts: PromptEntry[];
  websites: WebsiteEntry[];
  ecosystem: EcosystemResource[];
  onClose: () => void;
  onSelectPattern: (item: CatalogItem) => void;
  onSelectFoundation: (item: FoundationChapter) => void;
  onSelectPrompt: (item: PromptEntry) => void;
  onSelectWebsite: () => void;
  onSelectEcosystem: () => void;
}

export function CommandMenuModal({
  open,
  items,
  foundations,
  prompts,
  websites,
  ecosystem,
  onClose,
  onSelectPattern,
  onSelectFoundation,
  onSelectPrompt,
  onSelectWebsite,
  onSelectEcosystem,
}: CommandMenuModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  const results = useMemo<UnifiedResult[]>(() => {
    const q = query.trim().toLowerCase();
    const patternHits: UnifiedResult[] = items
      .filter(
        (i) =>
          !q ||
          i.title.toLowerCase().includes(q) ||
          i.summary.toLowerCase().includes(q) ||
          i.id.toLowerCase().includes(q) ||
          i.tags.some((t) => t.toLowerCase().includes(q)),
      )
      .slice(0, q ? 10 : 6)
      .map((i) => ({
        kind: 'pattern',
        id: `p-${i.id}`,
        title: i.title,
        subtitle: `${CATEGORY_MAP[i.category].shortTitle} · ${i.summary}`,
        item: i,
      }));

    const promptHits: UnifiedResult[] = prompts
      .filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)),
      )
      .slice(0, q ? 6 : 3)
      .map((p) => ({
        kind: 'prompt',
        id: `pr-${p.id}`,
        title: p.title,
        subtitle: `Prompt · ${p.summary}`,
        item: p,
      }));

    const ecoHits: UnifiedResult[] = ecosystem
      .filter(
        (e) =>
          q &&
          (e.name.toLowerCase().includes(q) ||
            e.summary.toLowerCase().includes(q) ||
            e.tags.some((t) => t.toLowerCase().includes(q))),
      )
      .slice(0, 4)
      .map((e) => ({
        kind: 'ecosystem',
        id: `e-${e.id}`,
        title: e.name,
        subtitle: `Ecosystem · ${e.summary}`,
        item: e,
      }));

    const websiteHits: UnifiedResult[] = websites
      .filter(
        (w) =>
          q
            ? w.name.toLowerCase().includes(q) ||
              w.domain.toLowerCase().includes(q) ||
              w.summary.toLowerCase().includes(q) ||
              w.tags.some((t) => t.toLowerCase().includes(q)) ||
              w.notablePatterns.some((p) => p.toLowerCase().includes(q))
            : false,
      )
      .slice(0, 5)
      .map((w) => ({
        kind: 'website',
        id: `w-${w.id}`,
        title: w.name,
        subtitle: `Website · ${w.domain} — ${w.summary}`,
        item: w,
      }));

    const foundationHits: UnifiedResult[] = foundations
      .filter(
        (f) =>
          !q ||
          f.title.toLowerCase().includes(q) ||
          f.summary.toLowerCase().includes(q) ||
          f.authority.toLowerCase().includes(q) ||
          f.tags.some((t) => t.toLowerCase().includes(q)),
      )
      .slice(0, q ? 6 : 3)
      .map((f) => ({
        kind: 'foundation',
        id: `f-${f.id}`,
        title: f.title,
        subtitle: `Foundation · ${f.summary}`,
        item: f,
      }));

    return [...foundationHits, ...patternHits, ...websiteHits, ...promptHits, ...ecoHits];
  }, [items, foundations, prompts, websites, ecosystem, query]);

  useEffect(() => {
    if (!open) return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    setQuery('');
    setActiveIndex(0);
    window.setTimeout(() => inputRef.current?.focus(), 0);
  }, [open]);

  if (!open) return null;

  const clamped = Math.min(activeIndex, Math.max(0, results.length - 1));

  const dismiss = () => {
    const target = prevFocusRef.current;
    prevFocusRef.current = null;
    onClose();
    if (target && target.isConnected) {
      window.setTimeout(() => target.focus(), 0);
    }
  };

  const choose = (r: UnifiedResult) => {
    prevFocusRef.current = null;
    if (r.kind === 'pattern') onSelectPattern(r.item);
    else if (r.kind === 'foundation') onSelectFoundation(r.item);
    else if (r.kind === 'prompt') onSelectPrompt(r.item);
    else if (r.kind === 'website') onSelectWebsite();
    else onSelectEcosystem();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/35 dark:bg-black/65 backdrop-blur-[2px] backdrop-enter"
      onClick={dismiss}
      role="dialog"
      aria-modal="true"
      aria-label="Search library"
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
                dismiss();
              } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIndex((i) => (results.length ? (i + 1) % results.length : 0));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
              } else if (e.key === 'Enter' && results[clamped]) {
                e.preventDefault();
                e.stopPropagation();
                choose(results[clamped]);
              }
            }}
            placeholder="Search patterns, HIG/WCAG, websites, prompts, or tools…"
            spellCheck={false}
            className="w-full bg-transparent text-base sm:text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none"
          />
          <kbd className="px-1.5 py-0.5 rounded bg-[var(--surface-subtle)] text-[10px] font-mono text-[var(--ink-subtle)]">
            Esc
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto overscroll-contain demo-scroll p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-xs text-[var(--ink-muted)]">
              No matches for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((res, i) => {
              const isSelected = i === clamped;
              return (
                <button
                  key={res.id}
                  type="button"
                  onPointerEnter={() => setActiveIndex(i)}
                  onClick={() => choose(res)}
                  className={`w-full px-3 py-2 rounded-xl flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                    isSelected ? 'bg-[var(--accent-soft)]' : 'hover:bg-[var(--surface-subtle)]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-medium truncate ${isSelected ? 'text-[var(--accent-text)]' : 'text-[var(--ink)]'}`}>
                        {res.title}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wide text-[var(--ink-subtle)] shrink-0">
                        {res.kind}
                      </span>
                    </div>
                    <div className="text-xs text-[var(--ink-muted)] truncate">{res.subtitle}</div>
                  </div>
                  {isSelected && <CornerDownLeft className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0" />}
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-[var(--ring)] flex items-center justify-between text-[11px] text-[var(--ink-subtle)]">
          <span>↑ ↓ navigate · Enter open · Esc close</span>
          <span className="tabular-nums">
            {items.length} patterns · {foundations.length} HIG · {prompts.length} prompts · {websites.length} sites · {ecosystem.length} tools
          </span>
        </div>
      </div>
    </div>
  );
}
