import { useId } from 'react';
import { CONTRAST_PRESET_PAIRS } from '../../data/styles';
import { contrastRatio } from '../../utils/contrast';

export interface ColorPair {
  fg: string;
  bg: string;
}

const GRADES = [
  ['AA Large / UI (3:1)', 3],
  ['AA Normal (4.5:1)', 4.5],
  ['AAA (7:1)', 7],
] as const;

interface HexFieldProps {
  label: string;
  pickerLabel: string;
  value: string;
  /** Shown by the color picker while the typed text is not a full hex color. */
  fallback: string;
  onChange: (next: string) => void;
}

function HexField({ label, pickerLabel, value, fallback, onChange }: HexFieldProps) {
  const textId = useId();
  return (
    <div className="space-y-1">
      <label htmlFor={textId} className="text-[var(--ink-muted)]">{label}</label>
      <div className="h-9 px-2 rounded-[9px] bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center gap-2">
        <input
          type="color"
          aria-label={pickerLabel}
          value={/^#[0-9a-fA-F]{6}$/.test(value.trim()) ? value.trim() : fallback}
          onChange={(e) => onChange(e.target.value.toUpperCase())}
          className="w-6 h-6 pointer-coarse:w-7 pointer-coarse:h-7 rounded border-0 bg-transparent p-0 cursor-pointer shrink-0"
        />
        <input
          id={textId}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          spellCheck={false}
          className="w-full bg-transparent font-mono text-base sm:text-[12.5px] text-[var(--ink)] outline-none min-w-0"
        />
      </div>
    </div>
  );
}

interface ContrastCheckerProps {
  pair: ColorPair;
  onChange: (next: ColorPair) => void;
}

export function ContrastChecker({ pair: { fg, bg }, onChange }: ContrastCheckerProps) {
  const ratio = contrastRatio(fg, bg);

  return (
    <div className="rounded-[18px] bg-[var(--surface-subtle)] p-5 space-y-4">
      <div className="space-y-0.5">
        <h3 className="font-display text-[17px] font-semibold text-[var(--ink)]">
          WCAG 2.2 contrast checker
        </h3>
        <p className="text-[12.5px] text-[var(--ink-muted)]">
          Verify AA Normal (4.5:1), AA Large/UI (3:1), and AAA (7:1) luminance math.
        </p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {CONTRAST_PRESET_PAIRS.map((pair) => (
          <button
            key={pair.label}
            type="button"
            onClick={() => onChange({ fg: pair.fg, bg: pair.bg })}
            className="px-2.5 py-1 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[11px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            {pair.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 text-[12px]">
        <HexField
          label="Foreground hex"
          pickerLabel="Pick foreground color"
          value={fg}
          fallback="#242428"
          onChange={(next) => onChange({ fg: next, bg })}
        />
        <HexField
          label="Background hex"
          pickerLabel="Pick background color"
          value={bg}
          fallback="#FFFFFF"
          onChange={(next) => onChange({ fg, bg: next })}
        />
      </div>
      <div
        className="rounded-xl p-4 flex items-center justify-between gap-3"
        style={{ backgroundColor: bg, color: fg, boxShadow: 'inset 0 0 0 1px var(--ring)' }}
      >
        <div>
          <div className="text-[15px] font-semibold">Sample UI headline</div>
          <div className="text-[12.5px]">Normal body copy legibility check.</div>
        </div>
        <span className="font-mono text-[22px] font-semibold tabular-nums shrink-0">
          {ratio ? `${ratio.toFixed(1)}:1` : '—'}
        </span>
      </div>
      {ratio !== null && (
        <div className="flex flex-wrap gap-2 text-[11px] font-medium">
          {GRADES.map(([label, minimum]) => {
            const pass = ratio >= minimum;
            return (
              <span
                key={label}
                className={`px-2.5 py-1 rounded-full ${
                  pass
                    ? 'bg-emerald-500/14 text-emerald-800 dark:text-emerald-400'
                    : 'bg-red-500/14 text-red-800 dark:text-red-400'
                }`}
              >
                {pass ? 'PASS' : 'FAIL'} · {label}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}
