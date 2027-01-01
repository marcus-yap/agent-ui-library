import { Check, Copy } from 'lucide-react';
import { useCopy } from '../hooks/useCopy';

interface CopyStatusProps {
  copied: boolean;
  label: string;
  doneLabel?: string;
  iconSize?: string;
}

/** The icon and text inside a copy button. The copy icon fades into a green check. */
export function CopyStatus({ copied, label, doneLabel = 'Copied', iconSize = 'w-3.5 h-3.5' }: CopyStatusProps) {
  const icon = `${iconSize} absolute transition-[opacity,transform,filter] duration-[180ms] ease-out`;
  const shown = 'opacity-100 scale-100 blur-0';
  const hidden = 'opacity-0 scale-75 blur-[3px]';
  const done = 'text-emerald-700 dark:text-emerald-400';
  return (
    <>
      <span className={`relative ${iconSize} flex items-center justify-center shrink-0`}>
        <Copy className={`${icon} ${copied ? hidden : shown}`} />
        <Check className={`${icon} ${done} ${copied ? shown : hidden}`} />
      </span>
      <span className={copied ? done : ''}>{copied ? doneLabel : label}</span>
    </>
  );
}

const PILL_SIZES = {
  md: { pill: 'h-8 px-3 text-[12px]', icon: 'w-3.5 h-3.5' },
  sm: { pill: 'h-7 px-2.5 text-[11.5px]', icon: 'w-3 h-3' },
};

interface CopyButtonProps {
  text: string;
  label: string;
  doneLabel?: string;
  size?: keyof typeof PILL_SIZES;
}

/** Quiet pill that copies one text. */
export function CopyButton({ text, label, doneLabel, size = 'md' }: CopyButtonProps) {
  const { copied, copy } = useCopy();
  const { pill, icon } = PILL_SIZES[size];
  return (
    <button
      type="button"
      onClick={() => copy(text)}
      className={`${pill} rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] font-medium text-[var(--ink)] inline-flex items-center gap-1.5 active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer shrink-0`}
    >
      <CopyStatus copied={copied} label={label} doneLabel={doneLabel} iconSize={icon} />
    </button>
  );
}

interface SolidCopyButtonProps {
  copied: boolean;
  label: string;
  onCopy: () => void;
  className?: string;
}

/** Ink-filled copy button for the main action of a row. It keeps its width when the text changes. */
export function SolidCopyButton({ copied, label, onCopy, className = '' }: SolidCopyButtonProps) {
  const layer =
    'col-start-1 row-start-1 inline-flex items-center gap-1.5 transition-[opacity,transform,filter] duration-150';
  const shown = 'opacity-100 scale-100 blur-0';
  const hidden = 'opacity-0 scale-95 blur-[2px]';
  return (
    <button
      type="button"
      onClick={onCopy}
      className={`inline-grid place-items-center h-8 px-3.5 rounded-full bg-[var(--ink)] text-[var(--bg)] text-xs font-medium active:scale-[0.97] transition-transform duration-150 cursor-pointer ${className}`}
    >
      <span className={`${layer} ${copied ? hidden : shown}`}>
        <Copy className="w-3.5 h-3.5" />
        {label}
      </span>
      <span className={`${layer} ${copied ? shown : hidden}`}>
        <Check className="w-3.5 h-3.5" />
        Copied
      </span>
    </button>
  );
}
