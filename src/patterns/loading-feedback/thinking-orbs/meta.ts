import { CHARLES_UNEMPLOYED_10_HIGH_CRAFT_UI_EFFECTS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'thinking-orbs',
  title: 'Thinking orbs',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'A compact dark AI status pill whose dot cluster switches motion choreography by agent phase (Listening, Working, Searching) so users read state at a glance.',
  whenToUse: 'Voice assistants, coding agent status pills, streaming composers, and multi-stage tool-call indicators.',
  prompt: 'Build a compact dark status pill containing 5 thinking orb dots and a concise phase label (Listening, Working, Searching). Assign distinct staggered CSS transform/opacity keyframes per phase (symmetric vertical wave for Listening, breathing pulse cascade for Working, left-to-right scan sweep for Searching). Expose role="status" and aria-live="polite", and stop dot animations under prefers-reduced-motion: reduce.',
  timingSpec: '0.85s–1.15s staggered per phase',
  interactionHint: 'Switch Listening / Working / Searching',
  dos: [
    'Pair distinct dot choreography with a plain-text status label so color is never the sole cue.',
    'Keep dot size and capsule width steady so switching phases avoids layout jump.',
  ],
  donts: [
    'Do not reuse the exact same generic spinner across listening, working, and searching states.',
    'Do not strobe dots rapidly or omit aria-live="polite" status announcements.',
  ],
  codeSnippet: `<div role="status" aria-live="polite" className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-3.5 py-2">
  <span className="flex items-center gap-1" aria-hidden="true">
    {[0, 1, 2, 3, 4].map((i) => (
      <span key={i} className={\`h-1.5 w-1.5 rounded-full \${orbClass}\`} style={{ animationDelay: \`\${i * delayMs}ms\` }} />
    ))}
  </span>
  <span className="text-xs font-medium text-zinc-100">{label}</span>
</div>
@media (prefers-reduced-motion: reduce) { .orb { animation: none; opacity: 0.7; } }`,
  tags: ['ai', 'orbs', 'thinking', 'status', 'loader', 'dots', 'pill'],
  source: CHARLES_UNEMPLOYED_10_HIGH_CRAFT_UI_EFFECTS,
};
