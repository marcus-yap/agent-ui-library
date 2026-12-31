import { useState } from 'react';
import { Check, ChevronUp, Copy, Link2, Trash2, X } from 'lucide-react';
import type { CatalogItem, FoundationChapter, PromptEntry } from '../types/catalog';

interface PromptPackBarProps {
  selectedPatterns: CatalogItem[];
  selectedFoundations: FoundationChapter[];
  selectedPrompts: PromptEntry[];
  onRemovePattern: (id: string) => void;
  onRemoveFoundation: (id: string) => void;
  onRemovePrompt: (id: string) => void;
  onClearAll: () => void;
  aboveMobileDock?: boolean;
}

export function PromptPackBar({
  selectedPatterns,
  selectedFoundations,
  selectedPrompts,
  onRemovePattern,
  onRemoveFoundation,
  onRemovePrompt,
  onClearAll,
  aboveMobileDock = false,
}: PromptPackBarProps) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [urlCopied, setUrlCopied] = useState(false);
  const total = selectedPatterns.length + selectedFoundations.length + selectedPrompts.length;

  if (total === 0) return null;

  const buildBrief = () => {
    const lines: string[] = [
      '# Frontend Build Spec (from agent-ui-library)',
      '',
      'Follow these selected foundation rules, UI patterns, anti-slop checks, and prompts when implementing our UI.',
      '',
    ];
    if (selectedFoundations.length > 0) {
      lines.push(`## Selected Design Foundations & HIG Rules (${selectedFoundations.length})`, '');
      for (const f of selectedFoundations) {
        lines.push(`### ${f.title} (\`${f.id}\`)`, '', f.agentRules, '');
      }
    }
    if (selectedPatterns.length > 0) {
      lines.push(`## Selected UI Patterns (${selectedPatterns.length})`, '');
      for (const p of selectedPatterns) {
        lines.push(`### ${p.title} (\`${p.id}\`)`);
        lines.push(`- Spec: ${p.timingSpec} | Platforms: ${(p.platforms ?? ['web']).join(', ')}`);
        lines.push(`- Instruction: ${p.prompt}`);
        lines.push(`- Avoid: ${p.donts.join(' ')}`);
        if (p.accessibilityNotes) lines.push(`- A11y: ${p.accessibilityNotes}`);
        lines.push('');
      }
    }
    if (selectedPrompts.length > 0) {
      lines.push(`## Selected Agent Prompts (${selectedPrompts.length})`, '');
      for (const pr of selectedPrompts) {
        lines.push(`### ${pr.title}`, '', pr.prompt, '');
      }
    }
    return lines.join('\n');
  };

  const copyBrief = async () => {
    const brief = buildBrief();
    try {
      await navigator.clipboard.writeText(brief);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = brief;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const copyPackUrl = async () => {
    const allIds = [
      ...selectedFoundations.map((f) => f.id),
      ...selectedPatterns.map((p) => p.id),
      ...selectedPrompts.map((p) => p.id),
    ];
    const url = `${window.location.origin}/api/pack?ids=${encodeURIComponent(allIds.join(','))}`;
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
    window.setTimeout(() => setUrlCopied(false), 1600);
  };

  return (
    <div
      className={`fixed left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-2xl transition-[bottom] duration-200 ${
        aboveMobileDock
          ? 'bottom-[calc(max(12px,env(safe-area-inset-bottom))+68px)] md:bottom-[max(1rem,env(safe-area-inset-bottom))]'
          : 'bottom-[max(1rem,env(safe-area-inset-bottom))]'
      }`}
    >
      {expanded && (
        <div className="mb-2 p-3 rounded-2xl elevated-surface max-h-60 overflow-y-auto demo-scroll space-y-2 pack-bar-enter">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--ink)]">
            <span>Selected brief items ({total})</span>
            <button
              type="button"
              onClick={onClearAll}
              className="text-[11px] font-medium text-red-600 dark:text-red-400 inline-flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3 h-3" /> Clear all
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {selectedFoundations.map((f) => (
              <span
                key={f.id}
                className="inline-flex items-center gap-1 pl-2.5 pr-1 py-1 rounded-full bg-emerald-500/12 text-[11px] text-emerald-700 dark:text-emerald-400"
              >
                HIG: {f.shortTitle}
                <button
                  type="button"
                  onClick={() => onRemoveFoundation(f.id)}
                  aria-label={`Remove ${f.title}`}
                  className="p-0.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            {selectedPatterns.map((p) => (
              <span
                key={p.id}
                className="inline-flex items-center gap-1 pl-2.5 pr-1 py-1 rounded-full bg-[var(--surface-subtle)] text-[11px] text-[var(--ink)]"
              >
                {p.title}
                <button
                  type="button"
                  onClick={() => onRemovePattern(p.id)}
                  aria-label={`Remove ${p.title}`}
                  className="p-0.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            {selectedPrompts.map((p) => (
              <span
                key={p.id}
                className="inline-flex items-center gap-1 pl-2.5 pr-1 py-1 rounded-full bg-[var(--accent-soft)] text-[11px] text-[var(--accent-text)]"
              >
                Prompt: {p.title}
                <button
                  type="button"
                  onClick={() => onRemovePrompt(p.id)}
                  aria-label={`Remove ${p.title}`}
                  className="p-0.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-2xl bg-[#1d1d1f]/95 dark:bg-[#f5f5f7]/95 backdrop-blur-xl text-[#f5f5f7] dark:text-[#1d1d1f] shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_18px_36px_-12px_rgba(0,0,0,0.45)] flex items-center justify-between gap-2 sm:gap-3 pack-bar-enter">
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="inline-flex items-center gap-1.5 sm:gap-2 text-xs font-medium cursor-pointer whitespace-nowrap shrink-0"
        >
          <ChevronUp className={`w-4 h-4 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`} />
          <span className="tabular-nums">
            {total}
            <span className="hidden sm:inline"> selected</span>
          </span>
          <span className="hidden md:inline opacity-70">
            ({selectedPatterns.length} {selectedPatterns.length === 1 ? 'pattern' : 'patterns'} · {selectedFoundations.length} {selectedFoundations.length === 1 ? 'foundation' : 'foundations'} · {selectedPrompts.length} {selectedPrompts.length === 1 ? 'prompt' : 'prompts'})
          </span>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={copyPackUrl}
            className="inline-grid place-items-center h-8 px-2.5 sm:px-3 rounded-full bg-white/12 hover:bg-white/20 dark:bg-black/10 dark:hover:bg-black/16 text-[#f5f5f7] dark:text-[#1d1d1f] text-xs font-medium whitespace-nowrap active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer"
          >
            <span
              className={`col-start-1 row-start-1 inline-flex items-center gap-1.5 transition-[opacity,filter] duration-150 ${
                urlCopied ? 'opacity-0 blur-[2px]' : 'opacity-100 blur-0'
              }`}
            >
              <Link2 className="w-3.5 h-3.5 shrink-0" />
              <span className="sm:hidden">Live URL</span>
              <span className="hidden sm:inline">Copy Live URL</span>
            </span>
            <span
              className={`col-start-1 row-start-1 inline-flex items-center gap-1.5 transition-[opacity,filter] duration-150 ${
                urlCopied ? 'opacity-100 blur-0' : 'opacity-0 blur-[2px]'
              }`}
            >
              <Check className="w-3.5 h-3.5 shrink-0" />
              URL copied
            </span>
          </button>

          <button
            type="button"
            onClick={copyBrief}
            className="inline-grid place-items-center h-8 px-3 sm:px-3.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-medium whitespace-nowrap active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer"
          >
            <span
              className={`col-start-1 row-start-1 inline-flex items-center gap-1.5 transition-[opacity,filter] duration-150 ${
                copied ? 'opacity-0 blur-[2px]' : 'opacity-100 blur-0'
              }`}
            >
              <Copy className="w-3.5 h-3.5 shrink-0" />
              <span className="sm:hidden">Copy Brief</span>
              <span className="hidden sm:inline">Copy Combined Agent Brief</span>
            </span>
            <span
              className={`col-start-1 row-start-1 inline-flex items-center gap-1.5 transition-[opacity,filter] duration-150 ${
                copied ? 'opacity-100 blur-0' : 'opacity-0 blur-[2px]'
              }`}
            >
              <Check className="w-3.5 h-3.5 shrink-0" />
              Brief copied
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
