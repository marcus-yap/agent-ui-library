import type { ReactNode } from 'react';
import { ArrowRight, Check, Code2, Copy, Play, Plus } from 'lucide-react';
import { industryPrompt } from '../../brand/industry';
import { withLook } from '../../data/industryLooks';
import { useCopy } from '../../hooks/useCopy';
import type { BrandBagState, CatalogItem } from '../../types/catalog';
import { playUiSound } from '../../utils/uiSoundEngine';
import { CopyStatus } from '../CopyButton';
import { PatternDemo } from '../PatternDemo';
import type { Result, ResultOf } from './results';

const ACTION = 'h-8 px-3 rounded-full text-[11.5px] inline-flex items-center gap-1 cursor-pointer';
const QUIET = 'bg-[var(--surface-subtle)] text-[var(--ink)] font-medium';

function JumpButton({ label, onClick, className = '' }: { label: string; onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${ACTION} bg-[var(--accent)] text-[var(--on-accent)] font-semibold ${className}`}
    >
      {label} <ArrowRight className="w-3 h-3" />
    </button>
  );
}

interface CopyActionProps {
  copied: boolean;
  label: string;
  onClick: () => void;
}

function CopyAction({ copied, label, onClick }: CopyActionProps) {
  return (
    <button type="button" onClick={onClick} className={`${ACTION} ${QUIET}`}>
      {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
      {copied ? 'Copied' : label}
    </button>
  );
}

/** Copy button with a minimum width, set in `className`, so its neighbors do not move when the text changes. */
function SteadyCopyAction({ copied, label, onClick, className }: CopyActionProps & { className: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${ACTION} ${QUIET} justify-center transition-[background-color,color] duration-150 ${className}`}
    >
      <CopyStatus copied={copied} label={label} iconSize="w-3 h-3" />
    </button>
  );
}

interface BrandToggle {
  selected: boolean;
  onToggle: () => void;
}

/** Renders nothing for entries that the brand bag cannot hold. */
function BrandAction({ brand, className = '' }: { brand: BrandToggle | undefined; className?: string }) {
  if (!brand) return null;
  const { selected, onToggle } = brand;
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`${ACTION} font-medium ${
        selected
          ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
          : `bg-[var(--surface-subtle)] text-[var(--ink-muted)] ${className}`
      }`}
    >
      {selected ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
      {selected ? 'In brand' : 'Brand'}
    </button>
  );
}

function PreviewLayout({ children, actions }: { children: ReactNode; actions: ReactNode }) {
  return (
    <div className="flex flex-col h-full gap-3.5">
      {children}
      <div className="mt-auto flex flex-wrap gap-1.5 pt-2">{actions}</div>
    </div>
  );
}

function PromptText({ text, maxHeight }: { text: string; maxHeight: string }) {
  return (
    <pre
      tabIndex={0}
      className={`flex-1 ${maxHeight} p-3 rounded-xl bg-[var(--surface-subtle)] font-mono text-[10.5px] leading-[1.5] text-[var(--ink-muted)] overflow-auto demo-scroll whitespace-pre-wrap`}
    >
      {text}
    </pre>
  );
}

interface PreviewProps<R extends Result> {
  result: R;
  onJump: () => void;
  copied: boolean;
  onCopy: (text: string) => void;
  brand: BrandToggle | undefined;
}

interface PatternPreviewProps extends PreviewProps<ResultOf<'pattern'>> {
  onInspect: () => void;
}

function PatternPreview({ result: { item }, onJump, copied, onCopy, brand, onInspect }: PatternPreviewProps) {
  return (
    <PreviewLayout
      actions={
        <>
          <JumpButton label="Jump to card" onClick={onJump} className="hover:bg-[var(--accent-hover)]" />
          <SteadyCopyAction
            copied={copied}
            label="Copy prompt"
            onClick={() => onCopy(item.prompt)}
            className="min-w-[104px] hover:bg-[var(--surface-hover)]"
          />
          <BrandAction brand={brand} className="hover:text-[var(--ink)]" />
          <button
            type="button"
            onClick={onInspect}
            className="h-8 px-2.5 rounded-full hover:bg-[var(--surface-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink)] text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer"
          >
            <Code2 className="w-3 h-3" /> Code
          </button>
        </>
      }
    >
      <div className="h-44 rounded-2xl specimen-stage flex items-center justify-center overflow-hidden p-3">
        <PatternDemo id={item.id} category={item.category} />
      </div>
      <div className="space-y-1">
        <div className="text-[15px] font-semibold text-[var(--ink)]">{item.title}</div>
        <div className="text-[11px] font-mono text-[var(--ink-subtle)]">{item.timingSpec}</div>
        <p className="text-[12.5px] leading-[1.5] text-[var(--ink-muted)]">{item.summary}</p>
      </div>
    </PreviewLayout>
  );
}

function DictionaryPreview({ result: { item }, onJump, copied, onCopy }: PreviewProps<ResultOf<'dictionary'>>) {
  return (
    <PreviewLayout
      actions={
        <>
          <JumpButton label="Jump to term" onClick={onJump} />
          <CopyAction copied={copied} label="Copy prompt" onClick={() => onCopy(item.prompt)} />
        </>
      }
    >
      <div className="rounded-2xl bg-[var(--surface-subtle)] p-4 space-y-1.5">
        <div className="text-[11px] text-[var(--ink-subtle)]">
          <span className="line-through">&ldquo;{item.vaguePrompt}&rdquo;</span>
          <span className="mx-1.5">→</span>
          <span className="font-semibold text-[var(--accent-text)]">{item.term}</span>
        </div>
        <p className="text-[13.5px] font-medium text-[var(--ink)] leading-[1.45]">{item.shortDef}</p>
        <div className="flex items-center gap-2 pt-1 text-[10.5px] font-mono text-[var(--ink-subtle)]">
          <span>Avoid: {item.badLabel}</span>
          <span>·</span>
          <span>Use: {item.goodLabel}</span>
        </div>
      </div>
      <PromptText text={item.prompt} maxHeight="max-h-44" />
    </PreviewLayout>
  );
}

function SoundPreview({ result: { item }, onJump, copied, onCopy, brand }: PreviewProps<ResultOf<'sound'>>) {
  return (
    <PreviewLayout
      actions={
        <>
          <JumpButton label="Jump to card" onClick={onJump} />
          <CopyAction copied={copied} label="Copy prompt" onClick={() => onCopy(item.prompt)} />
          <BrandAction brand={brand} />
        </>
      }
    >
      <div className="h-36 rounded-2xl specimen-stage flex flex-col items-center justify-center gap-3 p-4">
        <span className="font-mono text-[11px] text-[var(--ink-subtle)]">{item.frequencySpec}</span>
        <button
          type="button"
          onClick={() => playUiSound(item.preset, { volume: 0.55 })}
          className="h-10 px-5 rounded-full bg-[var(--ink)] text-[var(--bg)] text-[12.5px] font-semibold inline-flex items-center gap-2 hover:opacity-90 active:scale-95 transition cursor-pointer"
        >
          <Play className="w-3.5 h-3.5 fill-current" /> Audition sound
        </button>
      </div>
      <div className="space-y-1">
        <div className="text-[15px] font-semibold text-[var(--ink)]">{item.title}</div>
        <p className="text-[12.5px] text-[var(--ink-muted)] leading-[1.5]">{item.summary}</p>
        <p className="text-[11px] text-[var(--ink-subtle)]">Haptics: {item.hapticPairing}</p>
      </div>
    </PreviewLayout>
  );
}

function StylePreview({ result: { item }, onJump, copied, onCopy, brand }: PreviewProps<ResultOf<'style'>>) {
  const p = item.light;
  return (
    <PreviewLayout
      actions={
        <>
          <JumpButton label="Jump to kit" onClick={onJump} />
          <CopyAction copied={copied} label="DESIGN.md" onClick={() => onCopy(item.designMdPrompt)} />
          <BrandAction brand={brand} />
        </>
      }
    >
      <div
        className="rounded-2xl p-4 space-y-2"
        style={{ backgroundColor: p.bg, color: p.ink, boxShadow: `inset 0 0 0 1px ${p.border}`, fontFamily: item.bodyFontCss }}
      >
        <div className="text-[11px] font-mono opacity-75">{item.name}</div>
        <div className="text-[20px] font-semibold leading-tight" style={{ fontFamily: item.displayFontCss }}>{item.vibe}</div>
        <div className="flex items-center gap-1.5 pt-1">
          {[p.bg, p.surface, p.accent, p.ink].map((hex, i) => (
            <span
              key={`${hex}-${i}`}
              className="w-5 h-5 rounded-full shadow-[inset_0_0_0_1px_rgba(128,128,128,0.4)]"
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-[12.5px] text-[var(--ink-muted)] leading-[1.5]">{item.summary}</p>
        <p className="text-[11px] text-[var(--ink-subtle)]">{item.fontPair} · {item.radiusSpec}</p>
      </div>
    </PreviewLayout>
  );
}

function FontPreview({ result: { item }, onJump, copied, onCopy, brand }: PreviewProps<ResultOf<'font'>>) {
  return (
    <PreviewLayout
      actions={
        <>
          <JumpButton label="Jump to font" onClick={onJump} />
          <SteadyCopyAction copied={copied} label="Copy CSS" onClick={() => onCopy(item.cssTokens)} className="min-w-[96px]" />
          <BrandAction brand={brand} />
        </>
      }
    >
      <div className="rounded-2xl bg-[var(--surface-subtle)] p-4 space-y-2">
        <div
          className="text-[24px] font-semibold leading-tight tracking-[-0.025em] text-[var(--ink)]"
          style={{ fontFamily: item.displayCss }}
        >
          Aa — Calm craft.
        </div>
        <div className="text-[12px] text-[var(--ink-muted)]" style={{ fontFamily: item.bodyCss }}>
          {item.displayFont} + {item.bodyFont}
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-[12.5px] text-[var(--ink-muted)] leading-[1.5]">{item.summary}</p>
        <div className="text-[11px] font-mono text-[var(--ink-subtle)]">{item.trackingSpec}</div>
      </div>
    </PreviewLayout>
  );
}

type TextResult = ResultOf<'foundation' | 'prompt' | 'website' | 'industry' | 'ecosystem'>;

/** Title, summary, and the start of the text to copy. */
function TextPreview({ result, onJump, copied, onCopy, brand }: PreviewProps<TextResult>) {
  const text =
    result.kind === 'foundation'
      ? result.item.agentRules
      : result.kind === 'prompt'
      ? result.item.prompt
      : result.kind === 'website'
      ? result.item.stylePrompt
      : result.kind === 'industry'
      ? industryPrompt(withLook(result.item, result.item.defaultLook))
      : result.item.installOrRef;

  return (
    <PreviewLayout
      actions={
        <>
          <JumpButton label="Jump to card" onClick={onJump} />
          <SteadyCopyAction copied={copied} label="Copy" onClick={() => onCopy(text)} className="min-w-[78px]" />
          <BrandAction brand={brand} />
        </>
      }
    >
      <div className="space-y-1">
        <div className="text-[10.5px] font-mono uppercase text-[var(--ink-subtle)]">{result.kind === 'industry' ? 'template' : result.kind}</div>
        <div className="text-[16px] font-semibold text-[var(--ink)]">{result.title}</div>
        <p className="text-[12.5px] text-[var(--ink-muted)] leading-[1.5]">{result.item.summary}</p>
      </div>
      <PromptText text={text.slice(0, 600)} maxHeight="max-h-48" />
    </PreviewLayout>
  );
}

export interface BrandActions {
  onToggleBrandPattern: (id: string) => void;
  onToggleBrandSound: (id: string) => void;
  onSelectBrandStyle: (id: string) => void;
  onSelectBrandFont: (id: string) => void;
  onToggleBrandFoundation: (id: string) => void;
  onToggleBrandPrompt: (id: string) => void;
  onToggleBrandWebsite: (id: string) => void;
}

function brandToggle({ kind, item: { id } }: Result, bag: BrandBagState, actions: BrandActions): BrandToggle | undefined {
  switch (kind) {
    case 'pattern':
      return { selected: bag.patternIds.includes(id), onToggle: () => actions.onToggleBrandPattern(id) };
    case 'sound':
      return { selected: bag.soundIds.includes(id), onToggle: () => actions.onToggleBrandSound(id) };
    case 'style':
      return { selected: bag.styleKitId === id, onToggle: () => actions.onSelectBrandStyle(id) };
    case 'font':
      return { selected: bag.fontPairingId === id, onToggle: () => actions.onSelectBrandFont(id) };
    case 'foundation':
      return { selected: bag.foundationIds.includes(id), onToggle: () => actions.onToggleBrandFoundation(id) };
    case 'prompt':
      return { selected: bag.promptIds.includes(id), onToggle: () => actions.onToggleBrandPrompt(id) };
    case 'website':
      return { selected: bag.websiteIds.includes(id), onToggle: () => actions.onToggleBrandWebsite(id) };
    default:
      return undefined;
  }
}

interface ResultPreviewProps {
  result: Result;
  brandBag: BrandBagState;
  brandActions: BrandActions;
  onJump: () => void;
  onInspectPattern: (item: CatalogItem) => void;
}

export function ResultPreview({ result, brandBag, brandActions, onJump, onInspectPattern }: ResultPreviewProps) {
  const { copiedKey, copy } = useCopy(1400);
  const common = {
    onJump,
    copied: copiedKey === result.id,
    onCopy: (text: string) => copy(text, result.id),
    brand: brandToggle(result, brandBag, brandActions),
  };

  switch (result.kind) {
    case 'pattern':
      return <PatternPreview result={result} {...common} onInspect={() => onInspectPattern(result.item)} />;
    case 'dictionary':
      return <DictionaryPreview result={result} {...common} />;
    case 'sound':
      return <SoundPreview result={result} {...common} />;
    case 'style':
      return <StylePreview result={result} {...common} />;
    case 'font':
      return <FontPreview result={result} {...common} />;
    default:
      return <TextPreview result={result} {...common} />;
  }
}
