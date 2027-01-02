import { useRef, useState, type ReactNode } from 'react';
import { Check, Copy, Download, Link2, Trash2, X } from 'lucide-react';
import { MAX_PACK_IDS } from '../../api/_contract';
import { BRAND_PRESETS, type BrandPresetId } from '../app/brandPresets';
import { buildPackUrl, toBrandSpec } from '../brand/bag';
import { resolveThemes, type Theme } from '../brand/palette';
import { buildBrandFile, type BrandExportFormat } from '../brand/spec';
import { useCopy } from '../hooks/useCopy';
import { useDialog } from '../hooks/useDialog';
import { SHEET_MEDIA, useDragAway } from '../hooks/useDragAway';
import { INDUSTRIES } from '../data/industries';
import { looksFor, withLook } from '../data/industryLooks';
import type { BrandBagState, BrandColorMode, Industry, IndustryLookId, TargetPlatformMode } from '../types/catalog';
import { countBrandBagItems, type ResolvedBrandBag } from '../utils/brandExport';

const PRESETS = Object.entries(BRAND_PRESETS) as [BrandPresetId, { label: string; note: string }][];

const FILES: { id: BrandExportFormat; label: string; note: string }[] = [
  { id: 'design', label: 'DESIGN.md', note: 'The full spec. Best when an agent builds something new.' },
  { id: 'claude', label: 'CLAUDE.md', note: 'Short rules that Claude Code reads on every task.' },
  { id: 'agents', label: 'AGENTS.md', note: 'Short rules for Codex and other agents.' },
  { id: 'cursorrules', label: 'Cursor', note: 'The same short rules, for .cursor/rules/ui.mdc.' },
  { id: 'tokens', label: 'Tokens', note: 'Colors, fonts, radius, and motion only.' },
];

type Slot = 'industryId' | 'styleKitId' | 'fontPairingId' | 'customAccent' | 'blueprintId';
type ListKey = 'patternIds' | 'soundIds' | 'foundationIds' | 'websiteIds' | 'promptIds';
type Tab = 'styles' | 'fonts' | 'colors' | 'blueprints' | 'patterns' | 'sound' | 'guidelines' | 'prompts' | 'explore';

interface BrandCheckoutDrawerProps {
  open: boolean;
  resolved: ResolvedBrandBag;
  onClose: () => void;
  onUpdateMeta: (patch: Partial<Pick<BrandBagState, 'projectName' | 'brief' | 'targetPlatform' | 'colorMode' | 'previewTintOnSite'>>) => void;
  onClearSlot: (slot: Slot) => void;
  onRemoveItem: (kind: ListKey, id: string) => void;
  onClearAll: () => void;
  onApplyPreset: (preset: BrandPresetId) => void;
  onApplyIndustry: (industry: Industry, look: IndustryLookId) => void;
  onIndustryLook: (look: IndustryLookId) => void;
  onCopySound?: () => void;
  onJumpToTab: (tab: Tab) => void;
}

const FIELD =
  'w-full rounded-[10px] bg-[var(--surface)] shadow-[inset_0_0_0_1px_var(--ring-strong)] text-base sm:text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none focus:shadow-[inset_0_0_0_2px_var(--accent)]';
const SECONDARY =
  'h-10 px-4 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[13px] font-medium text-[var(--ink)] inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition-[background-color,transform] duration-150 cursor-pointer disabled:opacity-45 disabled:pointer-events-none';
const REMOVE =
  'hit-slop-touch w-6 h-6 rounded-full text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-hover)] inline-flex items-center justify-center shrink-0 cursor-pointer';

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="flex items-baseline justify-between gap-2">
        <span className="text-[12.5px] font-medium text-[var(--ink)]">{label}</span>
        {hint && <span className="text-[11.5px] text-[var(--ink-muted)]">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

/** The brand as a visitor would meet it, in one color mode. */
function ThemeSample({ theme, mode, resolved }: { theme: Theme; mode: 'Light' | 'Dark'; resolved: ResolvedBrandBag }) {
  const { state } = resolved;
  // With a template and no style of its own, the sample uses the look of the template.
  const { kit: styleKit, font: fontPairing } = toBrandSpec(resolved);
  const radius = styleKit?.radiusPx ?? 14;
  return (
    <div
      className="min-w-0 p-3.5 space-y-2.5"
      style={{
        borderRadius: Math.min(radius, 20),
        backgroundColor: theme.bg,
        color: theme.ink,
        boxShadow: `inset 0 0 0 1px ${theme.border}`,
        fontFamily: fontPairing?.bodyCss ?? styleKit?.bodyFontCss,
      }}
    >
      <p
        className="text-[19px] leading-tight font-semibold tracking-[-0.02em] truncate"
        style={{ fontFamily: fontPairing?.displayCss ?? styleKit?.displayFontCss }}
      >
        {state.projectName.trim() || 'Your product'}
      </p>
      <p className="text-[12px] leading-snug" style={{ color: theme.muted }}>
        {mode} mode, with a <span style={{ color: theme.accentText }} className="underline underline-offset-2">link</span>.
      </p>
      <span
        className="inline-flex px-3 py-1.5 text-[12px] font-semibold"
        style={{ backgroundColor: theme.accent, color: theme.onAccent, borderRadius: Math.min(radius, 12) }}
      >
        Continue
      </span>
    </div>
  );
}

function PresetGrid({ onApply }: { onApply: (id: BrandPresetId) => void }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {PRESETS.map(([id, { label, note }]) => (
        <button
          key={id}
          type="button"
          onClick={() => onApply(id)}
          className="p-3 rounded-xl bg-[var(--surface)] shadow-[inset_0_0_0_1px_var(--ring)] hover:shadow-[inset_0_0_0_1.5px_var(--accent)] text-left transition-shadow cursor-pointer"
        >
          <span className="block text-[13px] font-semibold text-[var(--ink)]">{label}</span>
          <span className="block mt-0.5 text-[11.5px] leading-snug text-[var(--ink-muted)]">{note}</span>
        </button>
      ))}
    </div>
  );
}

/** Templates with their colors, name, and words. */
function IndustryGrid({ onApply }: { onApply: (industry: Industry, look: IndustryLookId) => void }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {INDUSTRIES.map((item) => withLook(item, item.defaultLook)).map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onApply(item, item.defaultLook)}
          className="p-2.5 rounded-xl bg-[var(--surface)] shadow-[inset_0_0_0_1px_var(--ring)] hover:shadow-[inset_0_0_0_1.5px_var(--accent)] text-left flex items-center gap-2.5 transition-shadow cursor-pointer"
        >
          <span aria-hidden="true" className="w-8 h-8 shrink-0 rounded-lg grid place-items-center shadow-[inset_0_0_0_1px_var(--ring)]" style={{ backgroundColor: item.look.colors.bg }}>
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.look.colors.accent }} />
          </span>
          <span className="min-w-0 text-[13px] leading-tight font-medium text-[var(--ink)]">{item.name}</span>
        </button>
      ))}
    </div>
  );
}

export function BrandCheckoutDrawer({
  open,
  resolved,
  onClose,
  onUpdateMeta,
  onClearSlot,
  onRemoveItem,
  onClearAll,
  onApplyPreset,
  onApplyIndustry,
  onIndustryLook,
  onCopySound,
  onJumpToTab,
}: BrandCheckoutDrawerProps) {
  const [format, setFormat] = useState<BrandExportFormat>('design');
  const fileCopy = useCopy();
  const linkCopy = useCopy();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const { dialogRef, closing, close } = useDialog({ open, exitMs: 160, initialFocusRef: closeBtnRef, onClose });
  const panelRef = useRef<HTMLDivElement | null>(null);
  const pullDown = useDragAway({ target: panelRef, direction: 'down', onAway: close, media: SHEET_MEDIA });

  if (!open) return null;

  const { state, styleKit, fontPairing, blueprint, patterns, sounds, foundations, websites, prompts } = resolved;
  const total = countBrandBagItems(state);
  const spec = toBrandSpec(resolved);
  const themes = resolveThemes(spec.kit, spec.mode, spec.accent);
  const file = buildBrandFile(format, spec);
  const link = buildPackUrl(window.location.origin, state, format);

  const copyFile = async () => {
    if (await fileCopy.copy(file.content)) onCopySound?.();
  };
  const copyLink = async () => {
    if (link && (await linkCopy.copy(link))) onCopySound?.();
  };
  const downloadFile = () => {
    const url = URL.createObjectURL(new Blob([file.content], { type: `${file.mime};charset=utf-8` }));
    const a = document.createElement('a');
    a.href = url;
    a.download = file.filename;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 10_000); // Safari reads the file after the click
  };
  const browse = (tab: Tab) => {
    onClose();
    onJumpToTab(tab);
  };

  const slots: { slot: Slot; label: string; value?: string; tab: Tab; swatch?: string }[] = [
    { slot: 'industryId', label: 'Template', value: resolved.industry?.name, tab: 'explore' },
    { slot: 'styleKitId', label: 'Style', value: styleKit?.name, tab: 'styles' },
    { slot: 'fontPairingId', label: 'Fonts', value: fontPairing?.name, tab: 'fonts' },
    { slot: 'customAccent', label: 'Accent', value: state.customAccent?.hex.toUpperCase(), tab: 'colors', swatch: state.customAccent?.hex },
    { slot: 'blueprintId', label: 'Layout', value: blueprint?.name, tab: 'blueprints' },
  ];
  const lists: { kind: ListKey; label: string; tab: Tab; items: { id: string; label: string }[] }[] = [
    { kind: 'patternIds', label: 'Patterns', tab: 'patterns', items: patterns.map((p) => ({ id: p.id, label: p.title })) },
    { kind: 'foundationIds', label: 'Guidelines', tab: 'guidelines', items: foundations.map((f) => ({ id: f.id, label: f.shortTitle })) },
    { kind: 'soundIds', label: 'Sounds', tab: 'sound', items: sounds.map((s) => ({ id: s.id, label: s.title })) },
    { kind: 'websiteIds', label: 'References', tab: 'explore', items: websites.map((w) => ({ id: w.id, label: w.name })) },
    { kind: 'promptIds', label: 'Follow-up prompts', tab: 'prompts', items: prompts.map((p) => ({ id: p.id, label: p.title })) },
  ];

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end bg-black/40 dark:bg-black/65 transition-opacity duration-[135ms] ${
        closing ? 'opacity-0' : 'backdrop-enter'
      }`}
      onClick={close}
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="brand-checkout-title"
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-xl h-full bg-[var(--bg)] shadow-[var(--shadow-elevated)] flex flex-col overflow-hidden ${
          total > 0 ? 'lg:max-w-[1120px]' : ''
        } ${closing ? 'drawer-exit' : 'drawer-enter'}`}
      >
        <header {...pullDown} className="relative max-sm:touch-none px-5 h-14 flex items-center justify-between gap-3 shrink-0 border-b border-[var(--ring)]">
          <span aria-hidden="true" className="sm:hidden absolute top-1.5 left-1/2 -translate-x-1/2 w-9 h-1 rounded-full bg-[var(--ink-subtle)] opacity-40" />
          <h2 id="brand-checkout-title" className="font-display text-[17px] font-semibold tracking-[-0.02em] text-[var(--ink)] truncate">
            Brand checkout
          </h2>
          <div className="hit-slop-row flex items-center gap-1">
            {total > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                className="hit-slop-touch h-8 px-3 rounded-full text-[12.5px] font-medium text-red-700 dark:text-red-400 hover:bg-red-500/10 inline-flex items-center gap-1.5 transition-colors duration-150 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear all
              </button>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={close}
              aria-label="Close brand checkout"
              className="hit-slop-touch w-8 h-8 rounded-full hover:bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors duration-150 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {total === 0 ? (
          <div className="flex-1 overflow-y-auto overscroll-contain p-5 space-y-5">
            <div className="space-y-1">
              <h3 className="font-display text-[20px] font-semibold tracking-[-0.022em] text-[var(--ink)]">Start with a bundle</h3>
              <p className="text-[13px] leading-relaxed text-[var(--ink-muted)]">
                Or close this and press Brand on anything you like. Your picks become one file that your coding agent can build from.
              </p>
            </div>
            <section aria-label="Kinds of business" className="space-y-2">
              <h4 className="text-[13px] font-semibold text-[var(--ink)]">By kind of business</h4>
              <IndustryGrid onApply={onApplyIndustry} />
            </section>
            <section aria-label="Styles" className="space-y-2">
              <h4 className="text-[13px] font-semibold text-[var(--ink)]">By style</h4>
              <PresetGrid onApply={onApplyPreset} />
            </section>
          </div>
        ) : (
          <div className="flex-1 min-h-0 overflow-y-auto lg:overflow-hidden overscroll-contain lg:grid lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
            <div className="p-5 space-y-6 lg:overflow-y-auto lg:overscroll-contain demo-scroll">
              <section aria-label="Project" className="space-y-3.5">
                <Field label="Project name">
                  <input
                    type="text"
                    value={state.projectName}
                    onChange={(e) => onUpdateMeta({ projectName: e.target.value })}
                    maxLength={80}
                    placeholder="Acme Studio"
                    className={`${FIELD} h-10 px-3`}
                  />
                </Field>
                <Field label="What are you building?" hint="Improves the result most">
                  <textarea
                    value={state.brief}
                    onChange={(e) => onUpdateMeta({ brief: e.target.value })}
                    maxLength={300}
                    rows={2}
                    placeholder="A habit tracker for busy parents. People check off habits and see their week."
                    className={`${FIELD} px-3 py-2.5 leading-snug resize-none`}
                  />
                </Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Platform">
                    <select
                      value={state.targetPlatform}
                      onChange={(e) => onUpdateMeta({ targetPlatform: e.target.value as TargetPlatformMode })}
                      className={`${FIELD} h-10 px-2.5`}
                    >
                      <option value="cross-platform">All platforms</option>
                      <option value="web">Web</option>
                      <option value="ios">iOS and macOS</option>
                      <option value="desktop">Desktop app</option>
                    </select>
                  </Field>
                  <Field label="Color mode">
                    <select
                      value={state.colorMode}
                      onChange={(e) => onUpdateMeta({ colorMode: e.target.value as BrandColorMode })}
                      className={`${FIELD} h-10 px-2.5`}
                    >
                      <option value="both">Light and dark</option>
                      <option value="light">Light only</option>
                      <option value="dark">Dark only</option>
                    </select>
                  </Field>
                </div>
              </section>

              <section aria-label="Look" className="space-y-2.5">
                <div className={`grid gap-2 ${themes.light && themes.dark ? 'grid-cols-2' : ''}`}>
                  {themes.light && <ThemeSample theme={themes.light} mode="Light" resolved={resolved} />}
                  {themes.dark && <ThemeSample theme={themes.dark} mode="Dark" resolved={resolved} />}
                </div>
                {themes.derived && (
                  <p className="text-[12px] leading-snug text-[var(--ink-muted)]">
                    {spec.kit?.name} has no {themes.derived} colors, so these were worked out from its own.
                  </p>
                )}
                <label className="inline-flex items-center gap-2 text-[12.5px] text-[var(--ink)] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={state.previewTintOnSite}
                    onChange={(e) => onUpdateMeta({ previewTintOnSite: e.target.checked })}
                    className="w-4 h-4 accent-[var(--accent)] cursor-pointer"
                  />
                  Try this accent on ui.md
                </label>
                {resolved.industry && (
                  <Field label="Look of the template">
                    <select value={state.industryLook} onChange={(e) => onIndustryLook(e.target.value as IndustryLookId)} className={`${FIELD} h-10 px-2.5`}>
                      {looksFor(resolved.industry, state.industryLook).map((look) => <option key={look.id} value={look.id}>{look.name}</option>)}
                    </select>
                  </Field>
                )}
                <dl className="divide-y divide-[var(--ring)]">
                  {slots.map(({ slot, label, value, tab, swatch }) => (
                    <div key={slot} className="min-h-10 flex items-center gap-3 text-[13px]">
                      <dt className="w-16 shrink-0 text-[var(--ink-muted)]">{label}</dt>
                      <dd className="flex-1 min-w-0 flex items-center justify-between gap-2">
                        {value ? (
                          <>
                            <span className="min-w-0 inline-flex items-center gap-2 text-[var(--ink)]">
                              {swatch && <span aria-hidden="true" className="w-3.5 h-3.5 rounded-full shrink-0" style={{ backgroundColor: swatch }} />}
                              <span className="truncate">{value}</span>
                            </span>
                            <button type="button" onClick={() => onClearSlot(slot)} aria-label={`Remove ${label.toLowerCase()} ${value}`} className={REMOVE}>
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </>
                        ) : (
                          <button type="button" onClick={() => browse(tab)} className="py-1.5 font-medium text-[var(--accent-text)] hover:underline cursor-pointer">
                            {resolved.industry && (slot === 'styleKitId' || slot === 'fontPairingId') ? 'From the template. Change' : 'Choose'}
                          </button>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              {lists.map(({ kind, label, tab, items }) => (
                <section key={kind} aria-label={label}>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[13px] font-semibold text-[var(--ink)]">{label}</h3>
                    <button
                      type="button"
                      onClick={() => browse(tab)}
                      aria-label={`Add ${label.toLowerCase()}`}
                      className="py-1 text-[12.5px] font-medium text-[var(--accent-text)] hover:underline cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                  {items.length > 0 && (
                    <ul className="mt-1">
                      {items.map((item) => (
                        <li key={item.id} className="min-h-8 flex items-center justify-between gap-2 text-[13px] text-[var(--ink)]">
                          <span className="truncate">{item.label}</span>
                          <button type="button" onClick={() => onRemoveItem(kind, item.id)} aria-label={`Remove ${item.label}`} className={REMOVE}>
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <details>
                <summary className="text-[13px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer">Switch to another bundle</summary>
                <div className="pt-3">
                  <IndustryGrid onApply={onApplyIndustry} />
                  <h3 className="mt-4 mb-2 text-[13px] font-semibold text-[var(--ink)]">Styles</h3>
                  <PresetGrid onApply={onApplyPreset} />
                </div>
              </details>
            </div>

            <section aria-label="Your file" className="p-5 pt-0 lg:pt-5 lg:border-l border-[var(--ring)] flex flex-col gap-3 min-h-0">
              <div className="overflow-x-auto demo-no-scrollbar -mx-1 px-1">
                <div role="group" aria-label="File type" className="inline-flex items-center p-[3px] rounded-full bg-[var(--surface-subtle)] min-w-max">
                  {FILES.map(({ id, label }) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={format === id}
                      onClick={() => {
                        setFormat(id);
                        fileCopy.reset();
                        linkCopy.reset();
                      }}
                      className={`px-3 py-1.5 rounded-full text-[12.5px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                        format === id
                          ? 'bg-[var(--surface)] dark:bg-[#3a3a3c] text-[var(--ink)] shadow-sm'
                          : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-[12.5px] text-[var(--ink-muted)]">{FILES.find((f) => f.id === format)?.note}</p>
              <pre
                tabIndex={0}
                aria-label={`${file.filename} contents`}
                className="p-4 rounded-2xl bg-[#18181b] text-[#ececf0] font-mono text-[12px] leading-[1.6] max-h-[60dvh] lg:max-h-none lg:flex-1 overflow-auto demo-scroll whitespace-pre-wrap [overflow-wrap:anywhere]"
              >
                <code>{file.content}</code>
              </pre>
              {!link && (
                <p className="text-[12.5px] text-[var(--ink-muted)]">
                  {state.customAccent && total === 1
                    ? 'A link needs one more pick, such as a style or a pattern. Copy or download the file instead.'
                    : `A link can hold ${MAX_PACK_IDS} picks. Copy or download the file instead.`}
                </p>
              )}
            </section>
          </div>
        )}

        {total > 0 && (
          <footer className="px-5 py-3 border-t border-[var(--ring)] bg-[var(--surface)] flex flex-wrap lg:justify-end items-center gap-2 shrink-0">
            <button type="button" onClick={copyLink} disabled={!link} className={SECONDARY}>
              {linkCopy.copied ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
              <span aria-live="polite">{linkCopy.copied ? 'Copied' : 'Copy link'}</span>
            </button>
            <button type="button" onClick={downloadFile} className={SECONDARY}>
              <Download className="w-4 h-4" />
              Download
            </button>
            <button
              type="button"
              onClick={copyFile}
              className="flex-1 lg:flex-none lg:min-w-[190px] h-10 px-5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-[13px] font-semibold whitespace-nowrap inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition-[background-color,transform] duration-150 cursor-pointer"
            >
              {fileCopy.copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span aria-live="polite">{fileCopy.copied ? `Copied ${file.filename}` : `Copy ${file.filename}`}</span>
            </button>
          </footer>
        )}
      </div>
    </div>
  );
}
