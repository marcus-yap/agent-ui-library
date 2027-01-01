import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  CornerDownLeft,
  Play,
  Plus,
  Search,
  X,
} from 'lucide-react';
import type {
  BrandBagState,
  CatalogItem,
  DictionaryEntry,
  EcosystemResource,
  FontPairing,
  FoundationChapter,
  PromptEntry,
  SoundEntry,
  StyleKit,
  WebsiteEntry,
} from '../types/catalog';
import { CATEGORY_MAP } from '../data/categories';
import { PatternDemo } from './PatternDemo';
import { playUiSound } from '../utils/uiSoundEngine';
import {
  STARTER_SEARCH_CHIPS,
  rankDictionary,
  rankEcosystem,
  rankFonts,
  rankFoundations,
  rankPatterns,
  rankPrompts,
  rankSounds,
  rankStyleKits,
  rankWebsites,
} from '../utils/smartSearch';

type ResultKind = 'all' | 'pattern' | 'dictionary' | 'sound' | 'style' | 'font' | 'foundation' | 'prompt' | 'website' | 'ecosystem';

type UnifiedResult =
  | { kind: 'pattern'; id: string; title: string; subtitle: string; score: number; hint: string | null; item: CatalogItem }
  | { kind: 'dictionary'; id: string; title: string; subtitle: string; score: number; hint: string | null; item: DictionaryEntry }
  | { kind: 'sound'; id: string; title: string; subtitle: string; score: number; hint: string | null; item: SoundEntry }
  | { kind: 'style'; id: string; title: string; subtitle: string; score: number; hint: string | null; item: StyleKit }
  | { kind: 'font'; id: string; title: string; subtitle: string; score: number; hint: string | null; item: FontPairing }
  | { kind: 'foundation'; id: string; title: string; subtitle: string; score: number; hint: string | null; item: FoundationChapter }
  | { kind: 'prompt'; id: string; title: string; subtitle: string; score: number; hint: string | null; item: PromptEntry }
  | { kind: 'website'; id: string; title: string; subtitle: string; score: number; hint: string | null; item: WebsiteEntry }
  | { kind: 'ecosystem'; id: string; title: string; subtitle: string; score: number; hint: string | null; item: EcosystemResource };

interface CommandMenuModalProps {
  open: boolean;
  items: CatalogItem[];
  dictionary: DictionaryEntry[];
  sounds: SoundEntry[];
  styleKits: StyleKit[];
  fonts: FontPairing[];
  foundations: FoundationChapter[];
  prompts: PromptEntry[];
  websites: WebsiteEntry[];
  ecosystem: EcosystemResource[];
  brandBag: BrandBagState;
  onClose: () => void;
  onJumpToPattern: (item: CatalogItem) => void;
  onInspectPattern: (item: CatalogItem) => void;
  onSelectDictionary: (item: DictionaryEntry) => void;
  onSelectSound: (item: SoundEntry) => void;
  onSelectStyle: (item: StyleKit) => void;
  onSelectFont: (item: FontPairing) => void;
  onSelectFoundation: (item: FoundationChapter) => void;
  onSelectPrompt: (item: PromptEntry) => void;
  onSelectWebsite: (item: WebsiteEntry) => void;
  onSelectEcosystem: (item: EcosystemResource) => void;
  onToggleBrandPattern: (id: string) => void;
  onToggleBrandSound: (id: string) => void;
  onSelectBrandStyle: (id: string) => void;
  onSelectBrandFont: (id: string) => void;
  onToggleBrandFoundation: (id: string) => void;
  onToggleBrandPrompt: (id: string) => void;
  onToggleBrandWebsite: (id: string) => void;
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
  { id: 'dictionary', label: 'Dictionary' },
  { id: 'sound', label: 'Sound' },
  { id: 'style', label: 'Styles' },
  { id: 'font', label: 'Fonts' },
  { id: 'foundation', label: 'Guides' },
  { id: 'prompt', label: 'Prompts' },
  { id: 'website', label: 'Websites' },
  { id: 'ecosystem', label: 'Tools' },
];

export function CommandMenuModal({
  open,
  items,
  dictionary,
  sounds,
  styleKits,
  fonts,
  foundations,
  prompts,
  websites,
  ecosystem,
  brandBag,
  onClose,
  onJumpToPattern,
  onInspectPattern,
  onSelectDictionary,
  onSelectSound,
  onSelectStyle,
  onSelectFont,
  onSelectFoundation,
  onSelectPrompt,
  onSelectWebsite,
  onSelectEcosystem,
  onToggleBrandPattern,
  onToggleBrandSound,
  onSelectBrandStyle,
  onSelectBrandFont,
  onToggleBrandFoundation,
  onToggleBrandPrompt,
  onToggleBrandWebsite,
}: CommandMenuModalProps) {
  // Persists last query and section tab across opens!
  const [query, setQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<ResultKind>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [closing, setClosing] = useState(false);
  const closingRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);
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

    const dictionaryMatches = rankDictionary(dictionary, q).map<UnifiedResult>((m) => ({
      kind: 'dictionary',
      id: `d-${m.item.id}`,
      title: m.item.term,
      subtitle: `“${m.item.vaguePrompt}” → ${m.item.shortDef}`,
      score: m.score,
      hint: q ? formatHint(m.matchedIn, m.matchedVia) : null,
      item: m.item,
    }));

    const soundMatches = rankSounds(sounds, q).map<UnifiedResult>((m) => ({
      kind: 'sound',
      id: `sn-${m.item.id}`,
      title: m.item.title,
      subtitle: `Sound · ${m.item.timingSpec}`,
      score: m.score,
      hint: q ? formatHint(m.matchedIn, m.matchedVia) : null,
      item: m.item,
    }));

    const styleMatches = rankStyleKits(styleKits, q).map<UnifiedResult>((m) => ({
      kind: 'style',
      id: `st-${m.item.id}`,
      title: m.item.name,
      subtitle: `Style Kit · ${m.item.vibe}`,
      score: m.score,
      hint: q ? formatHint(m.matchedIn, m.matchedVia) : null,
      item: m.item,
    }));

    const fontMatches = rankFonts(fonts, q).map<UnifiedResult>((m) => ({
      kind: 'font',
      id: `fn-${m.item.id}`,
      title: m.item.name,
      subtitle: `Font · ${m.item.displayFont}`,
      score: m.score,
      hint: q ? formatHint(m.matchedIn, m.matchedVia) : null,
      item: m.item,
    }));

    const foundationMatches = rankFoundations(foundations, q).map<UnifiedResult>((m) => ({
      kind: 'foundation',
      id: `f-${m.item.id}`,
      title: m.item.title,
      subtitle: `Guideline · ${m.item.authority}`,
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
      subtitle: `Website · ${m.item.domain}`,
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
      dictionary: dictionaryMatches,
      sound: soundMatches,
      style: styleMatches,
      font: fontMatches,
      foundation: foundationMatches,
      prompt: promptMatches,
      website: websiteMatches,
      ecosystem: ecoMatches,
      counts: {
        all:
          patternMatches.length +
          dictionaryMatches.length +
          soundMatches.length +
          styleMatches.length +
          fontMatches.length +
          foundationMatches.length +
          promptMatches.length +
          websiteMatches.length +
          ecoMatches.length,
        pattern: patternMatches.length,
        dictionary: dictionaryMatches.length,
        sound: soundMatches.length,
        style: styleMatches.length,
        font: fontMatches.length,
        foundation: foundationMatches.length,
        prompt: promptMatches.length,
        website: websiteMatches.length,
        ecosystem: ecoMatches.length,
      } as Record<ResultKind, number>,
    };
  }, [items, dictionary, sounds, styleKits, fonts, foundations, prompts, websites, ecosystem, query]);

  const results = useMemo<UnifiedResult[]>(() => {
    const q = query.trim();
    if (kindFilter !== 'all') {
      return ranked[kindFilter].slice(0, q ? 20 : 12);
    }
    if (!q) {
      return [
        ...ranked.pattern.slice(0, 2),
        ...ranked.dictionary.slice(0, 2),
        ...ranked.sound.slice(0, 2),
        ...ranked.style.slice(0, 2),
        ...ranked.font.slice(0, 1),
        ...ranked.foundation.slice(0, 2),
        ...ranked.prompt.slice(0, 1),
      ];
    }
    return [
      ...ranked.dictionary,
      ...ranked.sound,
      ...ranked.style,
      ...ranked.font,
      ...ranked.foundation,
      ...ranked.pattern,
      ...ranked.website,
      ...ranked.prompt,
      ...ranked.ecosystem,
    ]
      .sort((a, b) => b.score - a.score)
      .slice(0, 28);
  }, [ranked, kindFilter, query]);

  useEffect(() => {
    if (!open) return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    closingRef.current = false;
    setClosing(false);
    // Preserve last query and auto-select so typing starts fresh while arrows browse previous results
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 0);
    return () => clearTimeout(focusTimer);
  }, [open]);

  useEffect(() => () => {
    if (closeTimerRef.current !== null) clearTimeout(closeTimerRef.current);
  }, []);

  if (!open) return null;

  const clamped = Math.min(activeIndex, Math.max(0, results.length - 1));
  const activeResult = results[clamped] ?? null;
  const hasQuery = query.trim().length > 0;

  const dismiss = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    if (closeTimerRef.current !== null) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      closingRef.current = false;
      setClosing(false);
      const target = prevFocusRef.current;
      prevFocusRef.current = null;
      onClose();
      if (target && target.isConnected) {
        window.setTimeout(() => target.focus(), 0);
      }
    }, 110);
  };

  const choose = (r: UnifiedResult) => {
    prevFocusRef.current = null;
    if (r.kind === 'pattern') onJumpToPattern(r.item);
    else if (r.kind === 'dictionary') onSelectDictionary(r.item);
    else if (r.kind === 'sound') onSelectSound(r.item);
    else if (r.kind === 'style') onSelectStyle(r.item);
    else if (r.kind === 'font') onSelectFont(r.item);
    else if (r.kind === 'foundation') onSelectFoundation(r.item);
    else if (r.kind === 'prompt') onSelectPrompt(r.item);
    else if (r.kind === 'website') onSelectWebsite(r.item);
    else onSelectEcosystem(r.item);
    onClose();
  };

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1400);
  };

  const renderPreview = (res: UnifiedResult) => {
    if (res.kind === 'pattern') {
      const inBrand = brandBag.patternIds.includes(res.item.id);
      return (
        <div className="flex flex-col h-full gap-3.5">
          <div className="h-44 rounded-2xl specimen-stage flex items-center justify-center overflow-hidden p-3">
            <PatternDemo id={res.item.id} category={res.item.category} />
          </div>
          <div className="space-y-1">
            <div className="text-[15px] font-semibold text-[var(--ink)]">{res.item.title}</div>
            <div className="text-[11px] font-mono text-[var(--ink-subtle)]">{res.item.timingSpec}</div>
            <p className="text-[12.5px] leading-[1.5] text-[var(--ink-muted)]">{res.item.summary}</p>
          </div>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
            <button type="button" onClick={() => choose(res)} className="h-8 px-3 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-[11.5px] font-semibold inline-flex items-center gap-1 cursor-pointer">
              Jump to card <ArrowRight className="w-3 h-3" />
            </button>
            <button type="button" onClick={() => copyText(res.id, res.item.prompt)} className="min-w-[104px] h-8 px-3 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink)] text-[11.5px] font-medium inline-flex items-center justify-center gap-1 transition-[background-color,color] duration-150 cursor-pointer">
              <span className="relative w-3 h-3 flex items-center justify-center shrink-0">
                <Copy className={`w-3 h-3 absolute transition-[opacity,transform,filter] duration-[180ms] ease-out ${copiedId === res.id ? 'opacity-0 scale-75 blur-[3px]' : 'opacity-100 scale-100 blur-0'}`} />
                <Check className={`w-3 h-3 absolute text-emerald-700 dark:text-emerald-400 transition-[opacity,transform,filter] duration-[180ms] ease-out ${copiedId === res.id ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-75 blur-[3px]'}`} />
              </span>
              <span className={copiedId === res.id ? 'text-emerald-700 dark:text-emerald-400' : ''}>{copiedId === res.id ? 'Copied' : 'Copy prompt'}</span>
            </button>
            <button type="button" onClick={() => onToggleBrandPattern(res.item.id)} className={`h-8 px-3 rounded-full text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer ${inBrand ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]' : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink)]'}`}>
              {inBrand ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
              {inBrand ? 'In brand' : 'Brand'}
            </button>
            <button type="button" onClick={() => { onInspectPattern(res.item); onClose(); }} className="h-8 px-2.5 rounded-full hover:bg-[var(--surface-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink)] text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer">
              <Code2 className="w-3 h-3" /> Code
            </button>
          </div>
        </div>
      );
    }

    if (res.kind === 'dictionary') {
      return (
        <div className="flex flex-col h-full gap-3.5">
          <div className="rounded-2xl bg-[var(--surface-subtle)] p-4 space-y-1.5">
            <div className="text-[11px] text-[var(--ink-subtle)]">
              <span className="line-through">&ldquo;{res.item.vaguePrompt}&rdquo;</span>
              <span className="mx-1.5">→</span>
              <span className="font-semibold text-[var(--accent-text)]">{res.item.term}</span>
            </div>
            <p className="text-[13.5px] font-medium text-[var(--ink)] leading-[1.45]">
              {res.item.shortDef}
            </p>
            <div className="flex items-center gap-2 pt-1 text-[10.5px] font-mono text-[var(--ink-subtle)]">
              <span>Avoid: {res.item.badLabel}</span>
              <span>·</span>
              <span>Use: {res.item.goodLabel}</span>
            </div>
          </div>
          <pre tabIndex={0} className="flex-1 max-h-44 p-3 rounded-xl bg-[var(--surface-subtle)] font-mono text-[10.5px] leading-[1.5] text-[var(--ink-muted)] overflow-auto demo-scroll whitespace-pre-wrap">
            {res.item.prompt}
          </pre>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
            <button type="button" onClick={() => choose(res)} className="h-8 px-3 rounded-full bg-[var(--accent)] text-[var(--on-accent)] text-[11.5px] font-semibold inline-flex items-center gap-1 cursor-pointer">
              Jump to term <ArrowRight className="w-3 h-3" />
            </button>
            <button type="button" onClick={() => copyText(res.id, res.item.prompt)} className="h-8 px-3 rounded-full bg-[var(--surface-subtle)] text-[var(--ink)] text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer">
              {copiedId === res.id ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
              {copiedId === res.id ? 'Copied' : 'Copy prompt'}
            </button>
          </div>
        </div>
      );
    }

    if (res.kind === 'sound') {
      const inBrand = brandBag.soundIds.includes(res.item.id);
      return (
        <div className="flex flex-col h-full gap-3.5">
          <div className="h-36 rounded-2xl specimen-stage flex flex-col items-center justify-center gap-3 p-4">
            <span className="font-mono text-[11px] text-[var(--ink-subtle)]">{res.item.frequencySpec}</span>
            <button
              type="button"
              onClick={() => playUiSound(res.item.preset, { volume: 0.55 })}
              className="h-10 px-5 rounded-full bg-[var(--ink)] text-[var(--bg)] text-[12.5px] font-semibold inline-flex items-center gap-2 hover:opacity-90 active:scale-95 transition cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" /> Audition sound
            </button>
          </div>
          <div className="space-y-1">
            <div className="text-[15px] font-semibold text-[var(--ink)]">{res.item.title}</div>
            <p className="text-[12.5px] text-[var(--ink-muted)] leading-[1.5]">{res.item.summary}</p>
            <p className="text-[11px] text-[var(--ink-subtle)]">Haptics: {res.item.hapticPairing}</p>
          </div>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
            <button type="button" onClick={() => choose(res)} className="h-8 px-3 rounded-full bg-[var(--accent)] text-[var(--on-accent)] text-[11.5px] font-semibold inline-flex items-center gap-1 cursor-pointer">
              Jump to card <ArrowRight className="w-3 h-3" />
            </button>
            <button type="button" onClick={() => copyText(res.id, res.item.prompt)} className="h-8 px-3 rounded-full bg-[var(--surface-subtle)] text-[var(--ink)] text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer">
              {copiedId === res.id ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
              {copiedId === res.id ? 'Copied' : 'Copy prompt'}
            </button>
            <button type="button" onClick={() => onToggleBrandSound(res.item.id)} className={`h-8 px-3 rounded-full text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer ${inBrand ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]' : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)]'}`}>
              {inBrand ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
              {inBrand ? 'In brand' : 'Brand'}
            </button>
          </div>
        </div>
      );
    }

    if (res.kind === 'style') {
      const p = res.item.light;
      const inBrand = brandBag.styleKitId === res.item.id;
      return (
        <div className="flex flex-col h-full gap-3.5">
          <div className="rounded-2xl p-4 space-y-2" style={{ backgroundColor: p.bg, color: p.ink, boxShadow: `inset 0 0 0 1px ${p.border}`, fontFamily: res.item.bodyFontCss }}>
            <div className="text-[11px] font-mono opacity-75">{res.item.name}</div>
            <div className="text-[20px] font-semibold leading-tight" style={{ fontFamily: res.item.displayFontCss }}>{res.item.vibe}</div>
            <div className="flex items-center gap-1.5 pt-1">
              {[p.bg, p.surface, p.accent, p.ink].map((hex, i) => (
                <span key={`${hex}-${i}`} className="w-5 h-5 rounded-full shadow-[inset_0_0_0_1px_rgba(128,128,128,0.4)]" style={{ backgroundColor: hex }} />
              ))}
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-[12.5px] text-[var(--ink-muted)] leading-[1.5]">{res.item.summary}</p>
            <p className="text-[11px] text-[var(--ink-subtle)]">{res.item.fontPair} · {res.item.radiusSpec}</p>
          </div>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
            <button type="button" onClick={() => choose(res)} className="h-8 px-3 rounded-full bg-[var(--accent)] text-[var(--on-accent)] text-[11.5px] font-semibold inline-flex items-center gap-1 cursor-pointer">
              Jump to kit <ArrowRight className="w-3 h-3" />
            </button>
            <button type="button" onClick={() => copyText(res.id, res.item.designMdPrompt)} className="h-8 px-3 rounded-full bg-[var(--surface-subtle)] text-[var(--ink)] text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer">
              {copiedId === res.id ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
              {copiedId === res.id ? 'Copied' : 'DESIGN.md'}
            </button>
            <button type="button" onClick={() => onSelectBrandStyle(res.item.id)} className={`h-8 px-3 rounded-full text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer ${inBrand ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]' : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)]'}`}>
              {inBrand ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
              {inBrand ? 'In brand' : 'Brand'}
            </button>
          </div>
        </div>
      );
    }

    if (res.kind === 'font') {
      const inBrand = brandBag.fontPairingId === res.item.id;
      return (
        <div className="flex flex-col h-full gap-3.5">
          <div className="rounded-2xl bg-[var(--surface-subtle)] p-4 space-y-2">
            <div className="text-[24px] font-semibold leading-tight tracking-[-0.025em] text-[var(--ink)]" style={{ fontFamily: res.item.displayCss }}>
              Aa — Calm craft.
            </div>
            <div className="text-[12px] text-[var(--ink-muted)]" style={{ fontFamily: res.item.bodyCss }}>
              {res.item.displayFont} + {res.item.bodyFont}
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-[12.5px] text-[var(--ink-muted)] leading-[1.5]">{res.item.summary}</p>
            <div className="text-[11px] font-mono text-[var(--ink-subtle)]">{res.item.trackingSpec}</div>
          </div>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
            <button type="button" onClick={() => choose(res)} className="h-8 px-3 rounded-full bg-[var(--accent)] text-[var(--on-accent)] text-[11.5px] font-semibold inline-flex items-center gap-1 cursor-pointer">
              Jump to font <ArrowRight className="w-3 h-3" />
            </button>
            <button type="button" onClick={() => copyText(res.id, res.item.cssTokens)} className="min-w-[96px] h-8 px-3 rounded-full bg-[var(--surface-subtle)] text-[var(--ink)] text-[11.5px] font-medium inline-flex items-center justify-center gap-1 transition-[background-color,color] duration-150 cursor-pointer">
              <span className="relative w-3 h-3 flex items-center justify-center shrink-0">
                <Copy className={`w-3 h-3 absolute transition-[opacity,transform,filter] duration-[180ms] ease-out ${copiedId === res.id ? 'opacity-0 scale-75 blur-[3px]' : 'opacity-100 scale-100 blur-0'}`} />
                <Check className={`w-3 h-3 absolute text-emerald-700 dark:text-emerald-400 transition-[opacity,transform,filter] duration-[180ms] ease-out ${copiedId === res.id ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-75 blur-[3px]'}`} />
              </span>
              <span className={copiedId === res.id ? 'text-emerald-700 dark:text-emerald-400' : ''}>{copiedId === res.id ? 'Copied' : 'Copy CSS'}</span>
            </button>
            <button type="button" onClick={() => onSelectBrandFont(res.item.id)} className={`h-8 px-3 rounded-full text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer ${inBrand ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]' : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)]'}`}>
              {inBrand ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
              {inBrand ? 'In brand' : 'Brand'}
            </button>
          </div>
        </div>
      );
    }

    const copyBody =
      res.kind === 'foundation'
        ? res.item.agentRules
        : res.kind === 'prompt'
        ? res.item.prompt
        : res.kind === 'website'
        ? res.item.stylePrompt
        : res.item.installOrRef;
    const canBrand = res.kind === 'foundation' || res.kind === 'prompt' || res.kind === 'website';
    const inBrand =
      res.kind === 'foundation'
        ? brandBag.foundationIds.includes(res.item.id)
        : res.kind === 'prompt'
        ? brandBag.promptIds.includes(res.item.id)
        : res.kind === 'website'
        ? brandBag.websiteIds.includes(res.item.id)
        : false;
    const toggleBrand = () => {
      if (res.kind === 'foundation') onToggleBrandFoundation(res.item.id);
      else if (res.kind === 'prompt') onToggleBrandPrompt(res.item.id);
      else if (res.kind === 'website') onToggleBrandWebsite(res.item.id);
    };

    return (
      <div className="flex flex-col h-full gap-3.5">
        <div className="space-y-1">
          <div className="text-[10.5px] font-mono uppercase text-[var(--ink-subtle)]">{res.kind}</div>
          <div className="text-[16px] font-semibold text-[var(--ink)]">{res.title}</div>
          <p className="text-[12.5px] text-[var(--ink-muted)] leading-[1.5]">
            {'summary' in res.item ? res.item.summary : res.subtitle}
          </p>
        </div>
        <pre tabIndex={0} className="flex-1 max-h-48 p-3 rounded-xl bg-[var(--surface-subtle)] font-mono text-[10.5px] leading-[1.5] text-[var(--ink-muted)] overflow-auto demo-scroll whitespace-pre-wrap">
          {copyBody.slice(0, 600)}
        </pre>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          <button type="button" onClick={() => choose(res)} className="h-8 px-3 rounded-full bg-[var(--accent)] text-[var(--on-accent)] text-[11.5px] font-semibold inline-flex items-center gap-1 cursor-pointer">
            Jump to card <ArrowRight className="w-3 h-3" />
          </button>
          <button type="button" onClick={() => copyText(res.id, copyBody)} className="min-w-[78px] h-8 px-3 rounded-full bg-[var(--surface-subtle)] text-[var(--ink)] text-[11.5px] font-medium inline-flex items-center justify-center gap-1 transition-[background-color,color] duration-150 cursor-pointer">
            <span className="relative w-3 h-3 flex items-center justify-center shrink-0">
              <Copy className={`w-3 h-3 absolute transition-[opacity,transform,filter] duration-[180ms] ease-out ${copiedId === res.id ? 'opacity-0 scale-75 blur-[3px]' : 'opacity-100 scale-100 blur-0'}`} />
              <Check className={`w-3 h-3 absolute text-emerald-700 dark:text-emerald-400 transition-[opacity,transform,filter] duration-[180ms] ease-out ${copiedId === res.id ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-75 blur-[3px]'}`} />
            </span>
            <span className={copiedId === res.id ? 'text-emerald-700 dark:text-emerald-400' : ''}>{copiedId === res.id ? 'Copied' : 'Copy'}</span>
          </button>
          {canBrand && (
            <button type="button" onClick={toggleBrand} className={`h-8 px-3 rounded-full text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer ${inBrand ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]' : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)]'}`}>
              {inBrand ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
              {inBrand ? 'In brand' : 'Brand'}
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-start justify-center pt-[8vh] px-4 bg-black/35 dark:bg-black/65 backdrop-blur-[2px] transition-opacity duration-[110ms] ${
        closing ? 'opacity-0' : 'backdrop-enter'
      }`}
      onClick={dismiss}
      role="dialog"
      aria-modal="true"
      aria-label="Search library"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-4xl rounded-2xl elevated-surface overflow-hidden ${
          closing ? 'modal-exit' : 'modal-enter'
        }`}
      >
        {/* Top search input */}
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
            placeholder="Try “make it pop”, “optical center”, “sf pro”, “click sound”…"
            spellCheck={false}
            className="w-full bg-transparent text-base sm:text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none"
          />
          {hasQuery && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveIndex(0);
                inputRef.current?.focus();
              }}
              aria-label="Clear search query"
              className="w-6 h-6 rounded-full hover:bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--ink-subtle)] hover:text-[var(--ink)] cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <kbd className="px-1.5 py-0.5 rounded bg-[var(--surface-subtle)] text-[10px] font-mono text-[var(--ink-subtle)] shrink-0">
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

        {/* Starter chips when empty */}
        {!hasQuery && (
          <div className="px-3.5 py-2 border-b border-[var(--ring)] flex flex-wrap items-center gap-1.5 bg-[var(--surface-subtle)]/40">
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

        {/* Spotlight 2-pane split body */}
        <div className="md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
          <div className="max-h-[410px] overflow-y-auto overscroll-contain demo-scroll p-2">
            {results.length === 0 ? (
              <div className="py-12 text-center text-xs text-[var(--ink-muted)] space-y-2">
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
                    className={`w-full px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                      isSelected ? 'bg-[var(--accent-soft)]' : 'hover:bg-[var(--surface-subtle)]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className={`text-[13.5px] font-medium truncate ${isSelected ? 'text-[var(--accent-text)]' : 'text-[var(--ink)]'}`}>
                          {res.title}
                        </span>
                        <span className="font-mono text-[9.5px] uppercase tracking-wide text-[var(--ink-muted)] shrink-0">
                          {res.kind}
                        </span>
                        {res.hint && (
                          <span className="hidden sm:inline px-1.5 py-0.5 rounded bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[9px] font-medium text-[var(--ink-subtle)] shrink-0">
                            {res.hint}
                          </span>
                        )}
                      </div>
                      <div className="text-[11.5px] text-[var(--ink-muted)] truncate">{res.subtitle}</div>
                    </div>
                    {isSelected && <CornerDownLeft className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0" />}
                  </button>
                );
              })
            )}
          </div>

          {/* Right Live Preview Pane (Desktop) */}
          <div className="hidden md:flex flex-col border-l border-[var(--ring)] p-4 min-h-[380px] bg-[var(--bg)]/50">
            {activeResult ? (
              renderPreview(activeResult)
            ) : (
              <div className="m-auto text-xs text-[var(--ink-subtle)]">Select a result to preview</div>
            )}
          </div>
        </div>

        <div className="px-4 py-2 border-t border-[var(--ring)] flex items-center justify-between gap-2 text-[11px] text-[var(--ink-subtle)]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-[var(--surface-subtle)] shadow-[inset_0_0_0_1px_var(--ring)] font-mono text-[10px] leading-none text-[var(--ink-muted)]">↑↓</kbd>
              <span>Navigate</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-[var(--surface-subtle)] shadow-[inset_0_0_0_1px_var(--ring)] font-mono text-[10px] leading-none text-[var(--ink-muted)]">↵</kbd>
              <span>Open</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-[var(--surface-subtle)] shadow-[inset_0_0_0_1px_var(--ring)] font-mono text-[10px] leading-none text-[var(--ink-muted)]">Esc</kbd>
              <span>Close</span>
            </span>
          </div>
          <span className="tabular-nums hidden sm:inline">
            {items.length} patterns · {dictionary.length} terms · {sounds.length} sounds · {styleKits.length} kits
          </span>
        </div>
      </div>
    </div>
  );
}
