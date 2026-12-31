import { useEffect, useMemo, useRef, useState } from 'react';
import { CornerDownLeft, Search } from 'lucide-react';
import type {
  CatalogItem,
  EcosystemResource,
  FoundationChapter,
  PromptEntry,
  SoundEntry,
  StyleKit,
  WebsiteEntry,
} from '../types/catalog';
import { CATEGORY_MAP } from '../data/categories';
import {
  STARTER_SEARCH_CHIPS,
  rankEcosystem,
  rankFoundations,
  rankPatterns,
  rankPrompts,
  rankSounds,
  rankStyleKits,
  rankWebsites,
} from '../utils/smartSearch';

type ResultKind = 'all' | 'pattern' | 'sound' | 'style' | 'foundation' | 'prompt' | 'website' | 'ecosystem';

type UnifiedResult =
  | { kind: 'pattern'; id: string; title: string; subtitle: string; score: number; hint: string | null; item: CatalogItem }
  | { kind: 'sound'; id: string; title: string; subtitle: string; score: number; hint: string | null; item: SoundEntry }
  | { kind: 'style'; id: string; title: string; subtitle: string; score: number; hint: string | null; item: StyleKit }
  | { kind: 'foundation'; id: string; title: string; subtitle: string; score: number; hint: string | null; item: FoundationChapter }
  | { kind: 'prompt'; id: string; title: string; subtitle: string; score: number; hint: string | null; item: PromptEntry }
  | { kind: 'website'; id: string; title: string; subtitle: string; score: number; hint: string | null; item: WebsiteEntry }
  | { kind: 'ecosystem'; id: string; title: string; subtitle: string; score: number; hint: string | null; item: EcosystemResource };

interface CommandMenuModalProps {
  open: boolean;
  items: CatalogItem[];
  sounds: SoundEntry[];
  styleKits: StyleKit[];
  foundations: FoundationChapter[];
  prompts: PromptEntry[];
  websites: WebsiteEntry[];
  ecosystem: EcosystemResource[];
  onClose: () => void;
  onSelectPattern: (item: CatalogItem) => void;
  onSelectSound: (item: SoundEntry) => void;
  onSelectStyle: (item: StyleKit) => void;
  onSelectFoundation: (item: FoundationChapter) => void;
  onSelectPrompt: (item: PromptEntry) => void;
  onSelectWebsite: (item: WebsiteEntry) => void;
  onSelectEcosystem: (item: EcosystemResource) => void;
}

function formatHint(matchedIn: string | null, matchedVia: 'exact' | 'synonym' | 'fuzzy' | null): string | null {
  if (matchedIn && matchedVia === 'synonym') return `in ${matchedIn} · synonym`;
  if (matchedIn && matchedVia === 'fuzzy') return `in ${matchedIn} · fuzzy`;
  if (matchedIn) return `in ${matchedIn}`;
  if (matchedVia === 'synonym') return 'synonym';
  if (matchedVia === 'fuzzy') return 'fuzzy';
  return null;
}

const KIND_TABS: { id: ResultKind; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'pattern', label: 'Patterns' },
  { id: 'sound', label: 'Sound' },
  { id: 'style', label: 'Styles' },
  { id: 'foundation', label: 'Guides' },
  { id: 'prompt', label: 'Prompts' },
  { id: 'website', label: 'Websites' },
  { id: 'ecosystem', label: 'Tools' },
];

export function CommandMenuModal({
  open,
  items,
  sounds,
  styleKits,
  foundations,
  prompts,
  websites,
  ecosystem,
  onClose,
  onSelectPattern,
  onSelectSound,
  onSelectStyle,
  onSelectFoundation,
  onSelectPrompt,
  onSelectWebsite,
  onSelectEcosystem,
}: CommandMenuModalProps) {
  const [query, setQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<ResultKind>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  const ranked = useMemo(() => {
    const q = query.trim();
    const patternMatches = rankPatterns(items, q).map<UnifiedResult>((m) => ({
      kind: 'pattern',
      id: `p-${m.item.id}`,
      title: m.item.title,
      subtitle: `${CATEGORY_MAP[m.item.category].shortTitle} · ${m.item.summary}`,
      score: m.score,
      hint: q ? formatHint(m.matchedIn, m.matchedVia) : null,
      item: m.item,
    }));

    const soundMatches = rankSounds(sounds, q).map<UnifiedResult>((m) => ({
      kind: 'sound',
      id: `sn-${m.item.id}`,
      title: m.item.title,
      subtitle: `Sound · ${m.item.timingSpec} — ${m.item.summary}`,
      score: m.score,
      hint: q ? formatHint(m.matchedIn, m.matchedVia) : null,
      item: m.item,
    }));

    const styleMatches = rankStyleKits(styleKits, q).map<UnifiedResult>((m) => ({
      kind: 'style',
      id: `st-${m.item.id}`,
      title: m.item.name,
      subtitle: `Style Kit · ${m.item.vibe} — ${m.item.summary}`,
      score: m.score,
      hint: q ? formatHint(m.matchedIn, m.matchedVia) : null,
      item: m.item,
    }));

    const foundationMatches = rankFoundations(foundations, q).map<UnifiedResult>((m) => ({
      kind: 'foundation',
      id: `f-${m.item.id}`,
      title: m.item.title,
      subtitle: `Guideline · ${m.item.summary}`,
      score: m.score,
      hint: q ? formatHint(m.matchedIn, m.matchedVia) : null,
      item: m.item,
    }));

    const promptMatches = rankPrompts(prompts, q).map<UnifiedResult>((m) => ({
      kind: 'prompt',
      id: `pr-${m.item.id}`,
      title: m.item.title,
      subtitle: `Prompt · ${m.item.summary}`,
      score: m.score,
      hint: q ? formatHint(m.matchedIn, m.matchedVia) : null,
      item: m.item,
    }));

    const websiteMatches = rankWebsites(websites, q).map<UnifiedResult>((m) => ({
      kind: 'website',
      id: `w-${m.item.id}`,
      title: m.item.name,
      subtitle: `Website · ${m.item.domain} — ${m.item.summary}`,
      score: m.score,
      hint: q ? formatHint(m.matchedIn, m.matchedVia) : null,
      item: m.item,
    }));

    const ecoMatches = rankEcosystem(ecosystem, q).map<UnifiedResult>((m) => ({
      kind: 'ecosystem',
      id: `e-${m.item.id}`,
      title: m.item.name,
      subtitle: `Tool · ${m.item.summary}`,
      score: m.score,
      hint: q ? formatHint(m.matchedIn, m.matchedVia) : null,
      item: m.item,
    }));

    return {
      pattern: patternMatches,
      sound: soundMatches,
      style: styleMatches,
      foundation: foundationMatches,
      prompt: promptMatches,
      website: websiteMatches,
      ecosystem: ecoMatches,
      counts: {
        all:
          patternMatches.length +
          soundMatches.length +
          styleMatches.length +
          foundationMatches.length +
          promptMatches.length +
          websiteMatches.length +
          ecoMatches.length,
        pattern: patternMatches.length,
        sound: soundMatches.length,
        style: styleMatches.length,
        foundation: foundationMatches.length,
        prompt: promptMatches.length,
        website: websiteMatches.length,
        ecosystem: ecoMatches.length,
      } as Record<ResultKind, number>,
    };
  }, [items, sounds, styleKits, foundations, prompts, websites, ecosystem, query]);

  const results = useMemo<UnifiedResult[]>(() => {
    const q = query.trim();
    if (kindFilter !== 'all') {
      return ranked[kindFilter].slice(0, q ? 20 : 12);
    }
    if (!q) {
      return [
        ...ranked.pattern.slice(0, 4),
        ...ranked.sound.slice(0, 2),
        ...ranked.style.slice(0, 2),
        ...ranked.foundation.slice(0, 2),
        ...ranked.prompt.slice(0, 2),
      ];
    }
    return [
      ...ranked.sound,
      ...ranked.style,
      ...ranked.foundation,
      ...ranked.pattern,
      ...ranked.website,
      ...ranked.prompt,
      ...ranked.ecosystem,
    ]
      .sort((a, b) => b.score - a.score)
      .slice(0, 24);
  }, [ranked, kindFilter, query]);

  useEffect(() => {
    if (!open) return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    setQuery('');
    setKindFilter('all');
    setActiveIndex(0);
    window.setTimeout(() => inputRef.current?.focus(), 0);
  }, [open]);

  if (!open) return null;

  const clamped = Math.min(activeIndex, Math.max(0, results.length - 1));
  const hasQuery = query.trim().length > 0;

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
    else if (r.kind === 'sound') onSelectSound(r.item);
    else if (r.kind === 'style') onSelectStyle(r.item);
    else if (r.kind === 'foundation') onSelectFoundation(r.item);
    else if (r.kind === 'prompt') onSelectPrompt(r.item);
    else if (r.kind === 'website') onSelectWebsite(r.item);
    else onSelectEcosystem(r.item);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-black/35 dark:bg-black/65 backdrop-blur-[2px] backdrop-enter"
      onClick={dismiss}
      role="dialog"
      aria-modal="true"
      aria-label="Search library"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-2xl elevated-surface overflow-hidden modal-enter"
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
            placeholder="Try “click sound”, “brand kit”, “dark glass”, or a typo…"
            spellCheck={false}
            className="w-full bg-transparent text-base sm:text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none"
          />
          <kbd className="px-1.5 py-0.5 rounded bg-[var(--surface-subtle)] text-[10px] font-mono text-[var(--ink-subtle)]">
            Esc
          </kbd>
        </div>

        {/* Section filter tabs */}
        <div className="px-3 py-2 border-b border-[var(--ring)] flex items-center gap-1 overflow-x-auto demo-no-scrollbar">
          {KIND_TABS.map((tab) => {
            const active = kindFilter === tab.id;
            const count = ranked.counts[tab.id];
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setKindFilter(tab.id);
                  setActiveIndex(0);
                }}
                className={`px-2.5 py-1 rounded-full text-[11.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--ink)] text-[var(--bg)]'
                    : hasQuery && count === 0
                    ? 'text-[var(--ink-subtle)] opacity-45 hover:opacity-80'
                    : 'text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
                }`}
              >
                {tab.label}
                {hasQuery && (
                  <span className={`ml-1 text-[10px] tabular-nums ${active ? 'opacity-75' : 'text-[var(--ink-subtle)]'}`}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Starter search chips when input is empty */}
        {!hasQuery && (
          <div className="px-3.5 py-2.5 border-b border-[var(--ring)] flex flex-wrap items-center gap-1.5 bg-[var(--surface-subtle)]/40">
            <span className="text-[10.5px] text-[var(--ink-subtle)] mr-1">Try:</span>
            {STARTER_SEARCH_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => {
                  setQuery(chip);
                  setKindFilter('all');
                  setActiveIndex(0);
                  inputRef.current?.focus();
                }}
                className="px-2.5 py-0.5 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-text)] text-[11px] text-[var(--ink-muted)] transition-colors cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>
        )}

        <div className="max-h-80 overflow-y-auto overscroll-contain demo-scroll p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-xs text-[var(--ink-muted)] space-y-2">
              <p>No matches for &ldquo;{query}&rdquo;.</p>
              {kindFilter !== 'all' && (
                <button
                  type="button"
                  onClick={() => setKindFilter('all')}
                  className="text-[var(--accent-text)] font-medium hover:underline cursor-pointer"
                >
                  Search all sections instead
                </button>
              )}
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
                      {res.hint && (
                        <span className="px-1.5 py-0.5 rounded bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[9.5px] font-medium text-[var(--ink-subtle)] shrink-0">
                          {res.hint}
                        </span>
                      )}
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
          <span className="tabular-nums hidden sm:inline">
            {items.length} patterns · {sounds.length} sounds · {styleKits.length} kits · {foundations.length} guides · {prompts.length} prompts
          </span>
        </div>
      </div>
    </div>
  );
}
