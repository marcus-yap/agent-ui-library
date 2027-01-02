import type { ComponentType } from 'react';
import { ChevronDown } from 'lucide-react';
import { useCopy } from '../../hooks/useCopy';
import type { FoundationChapter } from '../../types/catalog';
import { BrandToggleButton } from '../BrandToggleButton';
import { SolidCopyButton } from '../CopyButton';
import { AccentAndTypeWidget } from './AccentAndTypeWidget';
import { AppleHigWidget } from './AppleHigWidget';
import { Fluent2Widget } from './Fluent2Widget';
import { GestaltWidget } from './GestaltWidget';
import { Material3Widget } from './Material3Widget';
import { MotionVocabWidget } from './MotionVocabWidget';
import { OklchDarkWidget } from './OklchDarkWidget';
import { ProductionBaselineWidget } from './ProductionBaselineWidget';
import { TypographyZIndexWidget } from './TypographyZIndexWidget';
import { VercelEmilWidget } from './VercelEmilWidget';
import { Wcag22Widget } from './Wcag22Widget';
import { TablesWidget } from './TablesWidget';
import { AiInterfacesWidget } from './AiInterfacesWidget';
import { FormsWidget } from './FormsWidget';
import { ResponsiveLayoutWidget } from './ResponsiveLayoutWidget';

/** The interactive example of each chapter, by chapter ID. */
const WIDGETS: Partial<Record<string, ComponentType>> = {
  'apple-hig-liquid-glass': AppleHigWidget,
  'material-design-3-expressive': Material3Widget,
  'fluent-2-desktop-conventions': Fluent2Widget,
  'vercel-web-interface-guidelines': VercelEmilWidget,
  'oklch-color-dark-mode': OklchDarkWidget,
  'typography-spacing-zindex': TypographyZIndexWidget,
  'wcag-22-accessibility': Wcag22Widget,
  'gestalt-laws-of-ux': GestaltWidget,
  'accent-color-and-non-ai-typography': AccentAndTypeWidget,
  'motion-vocabulary-and-sync-rules': MotionVocabWidget,
  'production-css-baseline': ProductionBaselineWidget,
  'tables-data-display': TablesWidget,
  'ai-agent-interfaces': AiInterfacesWidget,
  'forms-and-validation': FormsWidget,
  'responsive-adaptive-layout': ResponsiveLayoutWidget,
};

interface FoundationCardProps {
  chapter: FoundationChapter;
  index: number;
  highlighted: boolean;
  inPack: boolean;
  onTogglePack: (id: string) => void;
}

export function FoundationCard({ chapter, index, highlighted, inPack, onTogglePack }: FoundationCardProps) {
  const { copied, copy } = useCopy();
  const Widget = WIDGETS[chapter.id];

  const chapterNum = String(index + 1).padStart(2, '0');

  return (
    <article
      id={`foundation-${chapter.id}`}
      className={`py-9 border-b border-[var(--ring)] first:pt-2 space-y-6 scroll-mt-32 ${highlighted ? 'focus-highlight' : ''}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-[var(--ink-subtle)]">
            <span className="font-semibold text-[var(--accent-text)] tabular-nums">{chapterNum}</span>
            <span>·</span>
            <span>{chapter.authority}</span>
            <span>·</span>
            <span className="capitalize">{chapter.platforms.join(', ')}</span>
          </div>
          <h3 className="font-display text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)]">
            {chapter.title}
          </h3>
          <p className="text-[13.5px] leading-[1.45] text-[var(--ink-muted)] line-clamp-1">
            {chapter.summary}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <BrandToggleButton selected={inPack} onClick={() => onTogglePack(chapter.id)} />
          <SolidCopyButton copied={copied} label="Copy Rules for Agent" onCopy={() => copy(chapter.agentRules)} />
        </div>
      </div>

      {/* Live interactive sandbox widget */}
      {Widget && <Widget />}

      {/* Hairline-ruled authoritative metrics (no orphan box holes) */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
        {chapter.metrics.map((m) => (
          <div
            key={m.label}
            className="border-t border-[var(--ring)] pt-2.5 flex flex-col gap-0.5"
          >
            <span className="text-[11px] text-[var(--ink-subtle)]">{m.label}</span>
            <span className="text-[12.5px] font-medium font-mono tabular-nums text-[var(--ink)]">
              {m.value}
            </span>
            {m.note && <span className="text-[11px] text-[var(--ink-muted)]">{m.note}</span>}
          </div>
        ))}
      </div>

      {/* Core rules — visual Avoid/Use first, rationale + pitfalls tucked behind toggle */}
      <div className="space-y-3">
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
          {chapter.rules.map((r) => (
            <div key={r.rule} className="border-t border-[var(--ring)] pt-3 space-y-1">
              <div className="text-[13.5px] font-semibold tracking-[-0.01em] text-[var(--ink)]">{r.rule}</div>
              {(r.bad || r.good) && (
                <div className="space-y-0.5 text-[12px]">
                  {r.bad && (
                    <div className="text-red-700 dark:text-red-400">
                      <span className="font-semibold">Avoid:</span> {r.bad}
                    </div>
                  )}
                  {r.good && (
                    <div className="text-emerald-700 dark:text-emerald-400">
                      <span className="font-semibold">Use:</span> {r.good}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Progressive disclosure for rationale & pitfalls */}
      <details className="group/details border-t border-[var(--ring)] pt-3">
        <summary className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--ink-subtle)] hover:text-[var(--ink)] cursor-pointer list-none select-none">
          <span>Details &amp; pitfalls</span>
          <ChevronDown className="w-3.5 h-3.5 transition-transform duration-150 group-open/details:rotate-180" />
        </summary>
        <div className="mt-3 space-y-4 text-[12.5px] text-[var(--ink-muted)]">
          <div className="grid md:grid-cols-2 gap-x-8 gap-y-3">
            {chapter.rules.map((r) => (
              <div key={`${r.rule}-why`} className="space-y-0.5">
                <div className="font-semibold text-[var(--ink)]">{r.rule}</div>
                <p className="leading-[1.48]">{r.rationale}</p>
              </div>
            ))}
          </div>
          <div className="space-y-1">
            <div className="text-[12px] font-semibold text-amber-700 dark:text-amber-400">Common Pitfalls</div>
            <ul className="list-disc list-inside leading-relaxed space-y-0.5">
              {chapter.pitfalls.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </details>
    </article>
  );
}
