import { Download } from 'lucide-react';
import type { CustomAccentSelection } from '../../types/catalog';
import { CopyButton } from '../CopyButton';
import { ContrastChecker, type ColorPair } from './ContrastChecker';
import { OklchRamp, type Accent } from './OklchRamp';

const TOKEN_PRESETS = [
  { id: 'apple-hig', title: 'Apple HIG Light & Dark', summary: 'SF Pro system stack, soft neutral surfaces, and blue accent pairs.', css: `:root {\n  --bg: #f7f7f9;\n  --surface: #ffffff;\n  --ink: #242428;\n  --accent: #0071e3;\n}\n.dark {\n  --bg: #18181b;\n  --surface: #202024;\n  --ink: #ececf0;\n  --accent: #3b9eff;\n}` },
  { id: 'dark-ladder', title: 'Dark Mode Elevation Ladder', summary: '4-step luminance ramp (#121212 → #383838) with alpha hairlines.', css: `:root.dark {\n  --elev-0: #121212;\n  --elev-1: #1e1e1e;\n  --elev-2: #2d2d2d;\n  --elev-3: #383838;\n}` },
  { id: 'motion', title: 'Motion & Easing Scale', summary: 'ease-out/ease-in curves, press timing, and reduced-motion baseline.', css: `:root {\n  --dur-press: 100ms;\n  --dur-micro: 180ms;\n  --dur-transition: 240ms;\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);\n}` },
  { id: 'all', title: 'Complete Starter Tokens', summary: 'Palette, dark elevation ladder, radii, and motion curves combined.', css: `:root {\n  --bg: #f7f7f9;\n  --surface: #ffffff;\n  --ink: #242428;\n  --accent: #0071e3;\n  --radius-md: 12px;\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);\n}` },
];

function DarkModeReference() {
  return (
    <div className="rounded-[18px] bg-[var(--surface-subtle)] p-5 space-y-5">
      <div className="space-y-2.5">
        <h3 className="font-display text-[17px] font-semibold text-[var(--ink)]">
          Dark mode luminance ladder
        </h3>
        <div className="grid grid-cols-4 gap-2">
          {[['Base', '#121212'], ['Card', '#1E1E1E'], ['Pop', '#2D2D2D'], ['Hover', '#383838']].map(([lbl, hex]) => (
            <div key={hex} className="h-16 rounded-xl p-2 flex flex-col justify-between text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]" style={{ backgroundColor: hex }}>
              <span className="text-[10px] opacity-75">{lbl}</span>
              <span className="font-mono text-[10px]">{hex}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-2.5">
        <h3 className="font-display text-[15px] font-semibold text-[var(--ink)]">
          2-stop linear vs. 6-stop eased scrim
        </h3>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="relative h-24 rounded-xl overflow-hidden flex items-end p-2.5 text-white" style={{ background: 'linear-gradient(135deg, #2563eb, #f59e0b)' }}>
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 35%, rgba(0,0,0,0.72) 100%)' }} />
            <span className="relative text-[11px] font-medium">2-stop (harsh band)</span>
          </div>
          <div className="relative h-24 rounded-xl overflow-hidden flex items-end p-2.5 text-white" style={{ background: 'linear-gradient(135deg, #2563eb, #f59e0b)' }}>
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.03) 26%, rgba(0,0,0,0.12) 48%, rgba(0,0,0,0.3) 68%, rgba(0,0,0,0.54) 85%, rgba(0,0,0,0.72) 100%)' }} />
            <span className="relative text-[11px] font-medium">6-stop eased (smooth)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function TokenPresets() {
  return (
    <section className="space-y-4">
      <div>
        <h3 className="font-display text-[19px] font-semibold text-[var(--ink)]">Starter token presets</h3>
        <p className="text-[12.5px] text-[var(--ink-muted)] mt-0.5">Copy or download ready-to-import CSS tokens.</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
        {TOKEN_PRESETS.map((preset) => (
          <div key={preset.id} className="border-t border-[var(--ring)] pt-3.5 flex flex-col gap-2">
            <div>
              <h4 className="text-[13.5px] font-semibold text-[var(--ink)]">{preset.title}</h4>
              <p className="text-[12px] text-[var(--ink-muted)] mt-0.5">{preset.summary}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <CopyButton text={preset.css} label="Copy CSS" />
              <a href={`/api/tokens?preset=${encodeURIComponent(preset.id)}&download=1`} download={`${preset.id}-tokens.css`} className="h-8 px-3 rounded-full border border-[var(--ring-strong)] hover:bg-[var(--surface-subtle)] text-[12px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] inline-flex items-center gap-1.5 transition-colors">
                <Download className="w-3.5 h-3.5" />
                .css
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

interface ColorsPanelProps {
  accent: Accent;
  onAccentChange: (next: Accent) => void;
  onSaveAccent?: (accent: CustomAccentSelection) => void;
  contrastPair: ColorPair;
  onContrastPairChange: (next: ColorPair) => void;
}

export function ColorsPanel({ accent, onAccentChange, onSaveAccent, contrastPair, onContrastPairChange }: ColorsPanelProps) {
  return (
    <div className="space-y-8">
      <OklchRamp accent={accent} onChange={onAccentChange} onSaveAccent={onSaveAccent} />
      <section className="grid lg:grid-cols-2 gap-6">
        <ContrastChecker pair={contrastPair} onChange={onContrastPairChange} />
        <DarkModeReference />
      </section>
      <TokenPresets />
    </div>
  );
}
