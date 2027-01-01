import { useEffect, useRef, useState } from 'react';
import { Check, Plus, X } from 'lucide-react';
import type { CatalogItem } from '../types/catalog';
import { CATEGORY_MAP } from '../data/categories';
import { useCopy } from '../hooks/useCopy';
import { useDialog } from '../hooks/useDialog';
import { CopyStatus } from './CopyButton';
import { PatternDemo } from './PatternDemo';

interface DetailDrawerProps {
  item: CatalogItem | null;
  inPack: boolean;
  onTogglePack: (id: string) => void;
  onClose: () => void;
}

interface TwoWaySwitchProps<Id extends string> {
  value: Id;
  options: [first: [id: Id, label: string], second: [id: Id, label: string]];
  onChange: (next: Id) => void;
}

function TwoWaySwitch<Id extends string>({ value, options, onChange }: TwoWaySwitchProps<Id>) {
  return (
    <div className="relative inline-grid grid-cols-2 p-[2px] rounded-full bg-[var(--surface-subtle)] text-[10.5px] font-medium">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[2px] bottom-[2px] left-[2px] w-[calc((100%-4px)/2)] rounded-full bg-[var(--surface)] dark:bg-[#3a3a3c] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_0_0_0.5px_rgba(0,0,0,0.04)] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: `translateX(${value === options[1][0] ? '100%' : '0%'})` }}
      />
      {options.map(([id, label]) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          className={`relative z-10 px-2.5 py-0.5 rounded-full transition-colors cursor-pointer ${
            value === id ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export function DetailDrawer({ item, inPack, onTogglePack, onClose }: DetailDrawerProps) {
  const [drawerScrolled, setDrawerScrolled] = useState(false);
  const [promptMode, setPromptMode] = useState<'quick' | 'verbose'>('quick');
  const [codeLang, setCodeLang] = useState<'web' | 'swiftui'>('web');
  const { copiedKey, copy } = useCopy();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const { dialogRef, closing, close } = useDialog({ open: item, exitMs: 135, initialFocusRef: closeBtnRef, onClose });

  useEffect(() => {
    if (!item) return;
    setDrawerScrolled(false);
    setPromptMode('quick');
    setCodeLang('web');
  }, [item]);

  if (!item) return null;

  const cat = CATEGORY_MAP[item.category];
  const activePrompt = promptMode === 'verbose' && item.verbosePrompt ? item.verbosePrompt : item.prompt;
  const hasSwiftUi = Boolean(item.swiftUiSnippet);
  const activeCode = codeLang === 'swiftui' && item.swiftUiSnippet ? item.swiftUiSnippet : item.codeSnippet;

  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-50 flex justify-end bg-black/30 dark:bg-black/60 backdrop-blur-[2px] backdrop-enter"
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        onScroll={(e) => setDrawerScrolled(e.currentTarget.scrollTop > 4)}
        className={`w-full max-w-xl h-full elevated-surface overflow-y-auto overscroll-contain demo-scroll flex flex-col ${
          closing ? 'drawer-exit' : 'drawer-enter'
        }`}
      >
        <div
          className={`sticky top-0 z-20 px-5 py-4 bg-[var(--surface-elevated)]/92 backdrop-blur-md transition-shadow duration-150 flex items-start justify-between gap-4 ${
            drawerScrolled
              ? 'shadow-[0_1px_0_var(--ring-strong),0_8px_18px_-10px_rgba(0,0,0,0.18)]'
              : 'shadow-[0_1px_0_var(--ring)]'
          }`}
        >
          <div className="min-w-0">
            <h2 className="font-display text-[22px] sm:text-[24px] font-semibold tracking-[-0.022em] leading-tight text-[var(--ink)]">
              {item.title}
            </h2>
            <p className="text-[12px] text-[var(--ink-subtle)] mt-1 capitalize">
              {cat.shortTitle} · {(item.platforms ?? ['web']).join(', ')} ·{' '}
              {item.renderMode === 'canvas' ? 'Canvas island' : 'Live CSS / JS'}
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onTogglePack(item.id)}
              className={`h-8 px-3 rounded-full text-xs font-medium inline-flex items-center gap-1 active:scale-[0.97] transition-[background-color,color,transform] duration-150 cursor-pointer ${
                inPack
                  ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                  : 'bg-[var(--surface-subtle)] text-[var(--ink)] hover:bg-[var(--surface-hover)]'
              }`}
            >
              {inPack ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              {inPack ? 'In pack' : 'Add to pack'}
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={close}
              aria-label="Close detail drawer"
              className="w-8 h-8 rounded-full hover:bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] active:scale-[0.95] transition-[background-color,transform] duration-150 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-5 space-y-5 flex-1">
          <div className="h-56 rounded-xl stage-surface flex items-center justify-center relative overflow-hidden">
            <PatternDemo id={item.id} category={item.category} />
          </div>

          <section className="space-y-1.5">
            <h3 className="text-xs font-semibold text-[var(--ink)]">What it does</h3>
            <p className="text-sm leading-relaxed text-[var(--ink-muted)] text-pretty">
              {item.summary}
            </p>
            <p className="text-xs text-[var(--ink-subtle)] pt-1">
              <strong className="font-medium text-[var(--ink-muted)]">Use when:</strong> {item.whenToUse}
            </p>
            <p className="text-xs font-mono text-[var(--ink-subtle)]">
              Spec: {item.timingSpec}
            </p>
          </section>

          {/* AI Prompt with Quick / Verbose switcher */}
          <section className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h3 className="text-xs font-semibold text-[var(--ink)]">AI agent prompt</h3>
                <TwoWaySwitch
                  value={promptMode}
                  options={[
                    ['quick', 'Quick'],
                    ['verbose', 'Verbose spec'],
                  ]}
                  onChange={setPromptMode}
                />
              </div>
              <button
                type="button"
                onClick={() => copy(activePrompt, 'prompt')}
                className="min-w-[66px] text-xs font-medium text-[var(--accent-text)] inline-flex items-center justify-end gap-1 hover:underline cursor-pointer"
              >
                <CopyStatus copied={copiedKey === 'prompt'} label="Copy" />
              </button>
            </div>
            <pre className="p-3 rounded-xl bg-[var(--surface-subtle)] shadow-[inset_0_0_0_1px_var(--ring)] text-xs leading-relaxed text-[var(--ink)] whitespace-pre-wrap break-words font-sans">
              {activePrompt}
            </pre>
          </section>

          {/* Verbose Guidance */}
          {item.whyItWorks && (
            <section className="space-y-1.5">
              <h3 className="text-xs font-semibold text-[var(--ink)]">Why it works</h3>
              <p className="text-xs leading-relaxed text-[var(--ink-muted)] text-pretty">
                {item.whyItWorks}
              </p>
            </section>
          )}

          {item.realWorldExamples && item.realWorldExamples.length > 0 && (
            <section className="space-y-1.5">
              <h3 className="text-xs font-semibold text-[var(--ink)]">Seen in production</h3>
              <p className="text-xs text-[var(--ink-muted)]">
                {item.realWorldExamples.join(' · ')}
              </p>
            </section>
          )}

          {item.implementationGuide && (
            <section className="space-y-1.5">
              <h3 className="text-xs font-semibold text-[var(--ink)]">Cross-platform implementation notes</h3>
              <p className="text-xs leading-relaxed text-[var(--ink-muted)] text-pretty">
                {item.implementationGuide}
              </p>
            </section>
          )}

          {item.accessibilityNotes && (
            <section className="p-3 rounded-xl bg-[var(--surface-subtle)] shadow-[inset_0_0_0_1px_var(--ring)] space-y-1">
              <h3 className="text-xs font-semibold text-[var(--ink)]">Accessibility & reduced motion</h3>
              <p className="text-xs leading-relaxed text-[var(--ink-muted)] text-pretty">
                {item.accessibilityNotes}
              </p>
            </section>
          )}

          <section className="grid sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-emerald-500/8 shadow-[inset_0_0_0_1px_rgba(22,163,74,0.18)] space-y-1.5">
              <h3 className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Do</h3>
              <ul className="space-y-1 text-xs text-[var(--ink-muted)]">
                {item.dos.map((d) => (
                  <li key={d} className="leading-snug">• {d}</li>
                ))}
              </ul>
            </div>
            <div className="p-3 rounded-xl bg-red-500/8 shadow-[inset_0_0_0_1px_rgba(220,38,38,0.18)] space-y-1.5">
              <h3 className="text-xs font-semibold text-red-700 dark:text-red-400">Avoid</h3>
              <ul className="space-y-1 text-xs text-[var(--ink-muted)]">
                {item.donts.map((d) => (
                  <li key={d} className="leading-snug">• {d}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h3 className="text-xs font-semibold text-[var(--ink)]">Reference snippet</h3>
                {hasSwiftUi && (
                  <TwoWaySwitch
                    value={codeLang}
                    options={[
                      ['web', 'Web'],
                      ['swiftui', 'SwiftUI'],
                    ]}
                    onChange={setCodeLang}
                  />
                )}
              </div>
              <button
                type="button"
                onClick={() => copy(activeCode, 'code')}
                className="min-w-[88px] text-xs font-medium text-[var(--accent-text)] inline-flex items-center justify-end gap-1 hover:underline cursor-pointer"
              >
                <CopyStatus copied={copiedKey === 'code'} label="Copy code" />
              </button>
            </div>
            <pre className="p-3.5 rounded-[14px] bg-[#1d1d1f] text-[#f5f5f7] text-[11.5px] leading-relaxed whitespace-pre-wrap break-words font-mono shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
              <code>{activeCode}</code>
            </pre>
          </section>

          <section className="pt-2 border-t border-[var(--ring)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-subtle)]">
            <span className="font-mono">id: {item.id}</span>
            <span className="font-mono">{cat.skillPath}</span>
          </section>
        </div>
      </aside>
    </div>
  );
}
