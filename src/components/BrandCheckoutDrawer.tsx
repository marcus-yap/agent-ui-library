import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, Link2, Sparkles, Trash2, X } from 'lucide-react';
import type { BrandColorMode, TargetPlatformMode } from '../types/catalog';
import {
  buildPackUrl,
  countBrandBagItems,
  generateBrandExport,
  type BrandExportFormat,
  type ResolvedBrandBag,
} from '../utils/brandExport';

export type BrandPresetId =
  | 'apple-native'
  | 'warm-editorial'
  | 'dark-devtool'
  | 'swiss-minimal'
  | 'playful-consumer'
  | 'luxury-atelier';

const STARTER_PRESETS: readonly [BrandPresetId, string, string][] = [
  ['apple-native', 'Apple Native', 'SF Pro + HIG + Sound'],
  ['warm-editorial', 'Warm Editorial', 'Newsreader + Press'],
  ['dark-devtool', 'Dark Devtool', 'Linear + Inter + Mono'],
  ['swiss-minimal', 'Swiss Industrial', 'Braun + 4px Grid'],
  ['playful-consumer', 'Playful Consumer', 'Springs + Tactile'],
  ['luxury-atelier', 'Luxury Atelier', 'Cormorant + Quiet'],
];

interface BrandCheckoutDrawerProps {
  open: boolean;
  resolved: ResolvedBrandBag;
  onClose: () => void;
  onUpdateMeta: (patch: Partial<Pick<ResolvedBrandBag['state'], 'projectName' | 'targetPlatform' | 'colorMode' | 'previewTintOnSite'>>) => void;
  onClearSlot: (slot: 'styleKitId' | 'fontPairingId' | 'customAccent' | 'blueprintId') => void;
  onRemoveItem: (kind: 'patternIds' | 'soundIds' | 'foundationIds' | 'websiteIds' | 'promptIds', id: string) => void;
  onClearAll: () => void;
  onApplyPreset: (preset: BrandPresetId) => void;
  onCopySound?: () => void;
  onJumpToTab: (tab: 'styles' | 'fonts' | 'colors' | 'blueprints' | 'patterns' | 'sound' | 'guidelines' | 'prompts' | 'explore') => void;
}

const EXPORT_TABS: { id: BrandExportFormat; label: string }[] = [
  { id: 'design', label: 'DESIGN.md' },
  { id: 'claude', label: 'CLAUDE.md' },
  { id: 'agents', label: 'AGENTS.md' },
  { id: 'cursorrules', label: '.cursorrules' },
  { id: 'tokens', label: 'tokens.css' },
];

export function BrandCheckoutDrawer({
  open,
  resolved,
  onClose,
  onUpdateMeta,
  onClearSlot,
  onRemoveItem,
  onClearAll,
  onApplyPreset,
  onCopySound,
  onJumpToTab,
}: BrandCheckoutDrawerProps) {
  const [format, setFormat] = useState<BrandExportFormat>('design');
  const [copied, setCopied] = useState(false);
  const [urlCopied, setUrlCopied] = useState(false);
  const [closing, setClosing] = useState(false);
  const [drawerScrolled, setDrawerScrolled] = useState(false);
  const closingRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const { state, styleKit, fontPairing, blueprint, patterns, sounds, foundations, websites, prompts } = resolved;
  const total = countBrandBagItems(state);

  const handleClose = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    if (closeTimerRef.current !== null) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      closingRef.current = false;
      setClosing(false);
      onClose();
      const target = prevFocusRef.current;
      prevFocusRef.current = null;
      if (target && target.isConnected) {
        window.setTimeout(() => target.focus(), 0);
      }
    }, 135);
  };

  useEffect(() => {
    if (!open) return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    closingRef.current = false;
    setClosing(false);
    setDrawerScrolled(false);
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 0);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => () => {
    if (closeTimerRef.current !== null) clearTimeout(closeTimerRef.current);
  }, []);

  if (!open) return null;

  const out = generateBrandExport(format, resolved);
  const livePalette =
    state.colorMode === 'dark' && styleKit?.dark
      ? styleKit.dark
      : styleKit?.light ?? { bg: '#f7f7f9', surface: '#ffffff', accent: '#0071e3', ink: '#242428', muted: '#5b5b64', border: 'rgba(0,0,0,0.1)' };
  const previewAccent = state.customAccent?.hex ?? livePalette.accent;

  const copyContent = async () => {
    try {
      await navigator.clipboard.writeText(out.content);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = out.content;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    onCopySound?.();
    window.setTimeout(() => setCopied(false), 1600);
  };

  const downloadContent = () => {
    const blob = new Blob([out.content], { type: `${out.mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = out.filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyLiveUrl = async () => {
    const url = buildPackUrl(window.location.origin, state, format);
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setUrlCopied(true);
    onCopySound?.();
    window.setTimeout(() => setUrlCopied(false), 1600);
  };

  const Chip = ({ label, onRemove }: { label: string; onRemove: () => void }) => (
    <span className="inline-flex items-center gap-1 pl-2.5 pr-1 py-1 rounded-full bg-[var(--surface-subtle)] text-[11.5px] text-[var(--ink)]">
      <span className="truncate max-w-[200px]">{label}</span>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${label}`}
        className="w-4 h-4 rounded-full hover:bg-black/10 dark:hover:bg-white/10 inline-flex items-center justify-center cursor-pointer"
      >
        <X className="w-3 h-3" />
      </button>
    </span>
  );

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end bg-black/35 dark:bg-black/65 backdrop-blur-[2px] transition-opacity duration-[135ms] ${
        closing ? 'opacity-0' : 'backdrop-enter'
      }`}
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Build Your Brand Checkout"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-xl h-full bg-[var(--bg)] shadow-[var(--shadow-elevated)] flex flex-col overflow-hidden ${
          closing ? 'drawer-exit' : 'drawer-enter'
        }`}
      >
        {/* Header */}
        <div
          className={`relative z-20 px-5 h-14 flex items-center justify-between gap-3 shrink-0 transition-shadow duration-150 ${
            drawerScrolled
              ? 'shadow-[0_1px_0_var(--ring-strong),0_8px_18px_-10px_rgba(0,0,0,0.18)]'
              : 'shadow-[0_1px_0_var(--ring)]'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <h2 className="font-display text-[17px] font-semibold tracking-[-0.02em] text-[var(--ink)] truncate">
              Brand Checkout
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent-text)] text-[11px] font-semibold tabular-nums">
              {total}
            </span>
          </div>
          <div className="flex items-center gap-1">
            {total > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                className="hit-slop-touch h-8 px-2.5 rounded-full text-[11.5px] font-medium text-red-700 dark:text-red-400 hover:bg-red-500/10 inline-flex items-center gap-1 transition-[background-color,color] duration-150 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear
              </button>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={handleClose}
              aria-label="Close Brand Checkout"
              className="hit-slop-touch w-8 h-8 rounded-full hover:bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] transition-[background-color,color] duration-150 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div
          onScroll={(e) => setDrawerScrolled(e.currentTarget.scrollTop > 4)}
          className="flex-1 overflow-y-auto overscroll-contain demo-scroll p-5 space-y-6"
        >
          {/* Live Brand Preview Card */}
          <div
            className="rounded-[18px] p-4 space-y-3 transition-colors"
            style={{
              backgroundColor: livePalette.bg,
              color: livePalette.ink,
              boxShadow: `inset 0 0 0 1px ${livePalette.border}`,
              fontFamily: fontPairing?.bodyCss ?? styleKit?.bodyFontCss,
            }}
          >
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="font-semibold tracking-tight opacity-85">
                {state.projectName.trim() || 'Your Brand Preview'}
              </span>
              <span className="font-mono text-[10px] opacity-70">
                {styleKit?.name ?? 'Default'} · {fontPairing?.displayFont ?? 'SF Pro'}
              </span>
            </div>
            <div
              className="text-[20px] font-semibold tracking-[-0.028em] leading-tight"
              style={{ fontFamily: fontPairing?.displayCss ?? styleKit?.displayFontCss }}
            >
              Built with taste, zero slop.
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="px-3 py-1 rounded-full text-[11px] font-semibold text-white"
                  style={{ backgroundColor: previewAccent }}
                >
                  Primary Action
                </span>
                <span
                  className="px-2.5 py-1 text-[11px]"
                  style={{
                    borderRadius: styleKit?.radiusPx ?? 10,
                    backgroundColor: livePalette.surface,
                    border: `1px solid ${livePalette.border}`,
                    color: livePalette.muted,
                  }}
                >
                  {previewAccent}
                </span>
              </div>
              <label className="inline-flex items-center gap-1.5 text-[11px] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={state.previewTintOnSite}
                  onChange={(e) => onUpdateMeta({ previewTintOnSite: e.target.checked })}
                  className="accent-[var(--accent)] cursor-pointer"
                />
                <span className="opacity-85">Preview tint on site</span>
              </label>
            </div>
          </div>

          {/* Starter bundles: prominent grid when empty, compact switcher when populated */}
          {total === 0 ? (
            <div className="rounded-2xl bg-[var(--surface-subtle)] p-4 space-y-3">
              <div className="flex items-center gap-1.5 text-[13px] font-semibold text-[var(--ink)]">
                <Sparkles className="w-4 h-4 text-[var(--accent-text)]" />
                <span>Start from a starter bundle</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {STARTER_PRESETS.map(([id, name, desc]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onApplyPreset(id)}
                    className="p-2.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] hover:shadow-[0_0_0_1.5px_var(--accent)] text-left transition cursor-pointer"
                  >
                    <div className="text-[12px] font-semibold text-[var(--ink)]">{name}</div>
                    <div className="text-[10.5px] text-[var(--ink-muted)] mt-0.5">{desc}</div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <details className="group/presets rounded-xl bg-[var(--surface-subtle)] px-3 py-2">
              <summary className="flex items-center justify-between text-[12px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer list-none select-none">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[var(--accent-text)]" />
                  <span>Switch starter bundle</span>
                </span>
                <span className="text-[10.5px] text-[var(--ink-subtle)]">6 presets</span>
              </summary>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 pt-2.5 pb-0.5">
                {STARTER_PRESETS.map(([id, name, desc]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onApplyPreset(id)}
                    className="p-2 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] hover:shadow-[0_0_0_1.5px_var(--accent)] text-left transition cursor-pointer"
                  >
                    <div className="text-[11.5px] font-semibold text-[var(--ink)]">{name}</div>
                    <div className="text-[10px] text-[var(--ink-muted)] mt-0.5 truncate">{desc}</div>
                  </button>
                ))}
              </div>
            </details>
          )}

          {/* Project Context */}
          <div className="grid sm:grid-cols-3 gap-2.5 text-[12px]">
            <label className="space-y-1 sm:col-span-1">
              <span className="text-[11px] font-medium text-[var(--ink-subtle)]">Project name</span>
              <input
                type="text"
                value={state.projectName}
                onChange={(e) => onUpdateMeta({ projectName: e.target.value })}
                placeholder="Acme Studio"
                className="w-full h-9 px-3 rounded-[9px] bg-[var(--surface-subtle)] text-base sm:text-[12.5px] text-[var(--ink)] outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[11px] font-medium text-[var(--ink-subtle)]">Platform</span>
              <select
                value={state.targetPlatform}
                onChange={(e) => onUpdateMeta({ targetPlatform: e.target.value as TargetPlatformMode })}
                className="w-full h-9 px-2.5 rounded-[9px] bg-[var(--surface-subtle)] text-base sm:text-[12.5px] text-[var(--ink)] outline-none"
              >
                <option value="cross-platform">Cross-platform</option>
                <option value="web">Web</option>
                <option value="ios">iOS / macOS</option>
                <option value="desktop">Desktop</option>
              </select>
            </label>
            <label className="space-y-1">
              <span className="text-[11px] font-medium text-[var(--ink-subtle)]">Color mode</span>
              <select
                value={state.colorMode}
                onChange={(e) => onUpdateMeta({ colorMode: e.target.value as BrandColorMode })}
                className="w-full h-9 px-2.5 rounded-[9px] bg-[var(--surface-subtle)] text-base sm:text-[12.5px] text-[var(--ink)] outline-none"
              >
                <option value="both">Light &amp; Dark</option>
                <option value="light">Light only</option>
                <option value="dark">Dark only</option>
              </select>
            </label>
          </div>

          {/* Selected Brand Slots */}
          <div className="space-y-4 border-t border-[var(--ring)] pt-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11.5px]">
                <span className="font-semibold text-[var(--ink-subtle)]">Foundation slots (1 each)</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[12px]">
                {[
                  {
                    label: 'Style Kit',
                    value: styleKit?.name,
                    onClear: () => onClearSlot('styleKitId'),
                    onBrowse: () => { handleClose(); onJumpToTab('styles'); },
                  },
                  {
                    label: 'Font Pairing',
                    value: fontPairing?.name,
                    onClear: () => onClearSlot('fontPairingId'),
                    onBrowse: () => { handleClose(); onJumpToTab('fonts'); },
                  },
                  {
                    label: 'OKLCH Accent',
                    value: state.customAccent ? `${state.customAccent.hex} (${state.customAccent.hue}°)` : undefined,
                    onClear: () => onClearSlot('customAccent'),
                    onBrowse: () => { handleClose(); onJumpToTab('colors'); },
                  },
                  {
                    label: 'Layout Blueprint',
                    value: blueprint?.name,
                    onClear: () => onClearSlot('blueprintId'),
                    onBrowse: () => { handleClose(); onJumpToTab('blueprints'); },
                  },
                ].map((slot) => (
                  <div
                    key={slot.label}
                    className="p-2.5 rounded-xl bg-[var(--surface-subtle)] flex items-center justify-between gap-2 min-w-0"
                  >
                    <div className="min-w-0">
                      <div className="text-[10px] text-[var(--ink-subtle)]">{slot.label}</div>
                      {slot.value ? (
                        <div className="text-[12px] font-medium text-[var(--ink)] truncate">{slot.value}</div>
                      ) : (
                        <button
                          type="button"
                          onClick={slot.onBrowse}
                          className="text-[11.5px] text-[var(--accent-text)] font-medium hover:underline cursor-pointer"
                        >
                          Pick →
                        </button>
                      )}
                    </div>
                    {slot.value && (
                      <button
                        type="button"
                        onClick={slot.onClear}
                        aria-label={`Clear ${slot.label}`}
                        className="w-5 h-5 rounded-full hover:bg-black/10 dark:hover:bg-white/10 inline-flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {patterns.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-[var(--ink-subtle)]">Patterns ({patterns.length})</div>
                <div className="flex flex-wrap gap-1.5">
                  {patterns.map((p) => (
                    <Chip key={p.id} label={p.title} onRemove={() => onRemoveItem('patternIds', p.id)} />
                  ))}
                </div>
              </div>
            )}

            {sounds.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-[var(--ink-subtle)]">Sounds ({sounds.length})</div>
                <div className="flex flex-wrap gap-1.5">
                  {sounds.map((s) => (
                    <Chip key={s.id} label={s.title} onRemove={() => onRemoveItem('soundIds', s.id)} />
                  ))}
                </div>
              </div>
            )}

            {websites.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-[var(--ink-subtle)]">Website References ({websites.length})</div>
                <div className="flex flex-wrap gap-1.5">
                  {websites.map((w) => (
                    <Chip key={w.id} label={w.name} onRemove={() => onRemoveItem('websiteIds', w.id)} />
                  ))}
                </div>
              </div>
            )}

            {foundations.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-[var(--ink-subtle)]">Guidelines ({foundations.length})</div>
                <div className="flex flex-wrap gap-1.5">
                  {foundations.map((f) => (
                    <Chip key={f.id} label={f.shortTitle} onRemove={() => onRemoveItem('foundationIds', f.id)} />
                  ))}
                </div>
              </div>
            )}

            {prompts.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-[var(--ink-subtle)]">Prompts ({prompts.length})</div>
                <div className="flex flex-wrap gap-1.5">
                  {prompts.map((pr) => (
                    <Chip key={pr.id} label={pr.title} onRemove={() => onRemoveItem('promptIds', pr.id)} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Export Format Switcher & Preview */}
          <div className="space-y-3 border-t border-[var(--ring)] pt-4">
            <div className="overflow-x-auto demo-no-scrollbar">
              <div className="inline-flex items-center p-[3px] rounded-full bg-[var(--surface-subtle)] min-w-max">
                {EXPORT_TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setFormat(t.id)}
                    className={`px-3 py-1 rounded-full text-[11.5px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                      format === t.id
                        ? 'bg-[var(--surface)] dark:bg-[#3a3a3c] text-[var(--ink)] shadow-sm'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <pre tabIndex={0} className="p-3.5 rounded-xl bg-[#18181b] text-[#ececf0] font-mono text-[11px] leading-[1.55] max-h-56 overflow-auto demo-scroll whitespace-pre-wrap">
              <code>{out.content}</code>
            </pre>
          </div>
        </div>

        {/* Sticky Checkout Actions Footer */}
        <div className="px-5 py-3.5 border-t border-[var(--ring)] bg-[var(--surface)] flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={copyContent}
            className="flex-1 h-9 px-4 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition-[background-color,transform] duration-150 cursor-pointer"
          >
            <span className="relative w-3.5 h-3.5 flex items-center justify-center shrink-0">
              <Copy
                className={`w-3.5 h-3.5 absolute transition-[opacity,transform,filter] duration-[180ms] ease-out ${
                  copied ? 'opacity-0 scale-75 blur-[3px]' : 'opacity-100 scale-100 blur-0'
                }`}
              />
              <Check
                className={`w-3.5 h-3.5 absolute transition-[opacity,transform,filter] duration-[180ms] ease-out ${
                  copied ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-75 blur-[3px]'
                }`}
              />
            </span>
            <span>{copied ? `Copied ${out.filename}` : `Copy ${out.filename}`}</span>
          </button>
          <button
            type="button"
            onClick={downloadContent}
            className="h-9 px-3.5 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink)] text-[12px] font-medium inline-flex items-center gap-1.5 active:scale-[0.98] transition-[background-color,transform] duration-150 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </button>
          <button
            type="button"
            onClick={copyLiveUrl}
            className="min-w-[104px] h-9 px-3.5 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink)] text-[12px] font-medium inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition-[background-color,color,transform] duration-150 cursor-pointer"
          >
            <span className="relative w-3.5 h-3.5 flex items-center justify-center shrink-0">
              <Link2
                className={`w-3.5 h-3.5 absolute transition-[opacity,transform,filter] duration-[180ms] ease-out ${
                  urlCopied ? 'opacity-0 scale-75 blur-[3px]' : 'opacity-100 scale-100 blur-0'
                }`}
              />
              <Check
                className={`w-3.5 h-3.5 absolute text-emerald-700 dark:text-emerald-400 transition-[opacity,transform,filter] duration-[180ms] ease-out ${
                  urlCopied ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-75 blur-[3px]'
                }`}
              />
            </span>
            <span className={urlCopied ? 'text-emerald-700 dark:text-emerald-400' : ''}>
              {urlCopied ? 'URL copied' : 'Live URL'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
