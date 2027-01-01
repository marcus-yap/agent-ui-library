import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'hold-to-confirm',
  title: 'Hold-to-confirm action',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'curated',
  summary: 'A destructive button requires a deliberate 1.2-second press with a live fill bar before firing.',
  whenToUse: 'High-stakes actions like clearing logs, deleting a project, or triggering a reset.',
  prompt: 'Implement a hold-to-confirm destructive button: fill a progress background from 0% to 100% over 1200ms while pressed, cancel if released early, and confirm at 100%.',
  timingSpec: '1200ms linear hold · 180ms cancel rollback',
  interactionHint: 'Press and hold',
  dos: [
    'Provide immediate feedback and clear label ("Hold to delete").',
    'Cancel cleanly on pointerleave or pointercancel.',
  ],
  donts: [
    'Do not replace confirmation dialogs for irreversible account deletion without keyboard fallback.',
    'Do not leave hold durations longer than 2 seconds.',
  ],
  codeSnippet: `// Fill scales smoothly via scaleX(progress) with transform-origin: left
<div className="fill" style={{ transform: \`scaleX(\${progress})\`, transformOrigin: 'left' }} />`,
  tags: ['destructive', 'safety', 'hold', 'confirm'],
};
