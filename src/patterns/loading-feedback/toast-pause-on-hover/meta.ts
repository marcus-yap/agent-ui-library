import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'toast-pause-on-hover',
  title: 'Pause-on-hover toast countdown',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Freezes an auto-dismiss toast timer the instant the user hovers or focuses it, then resumes smoothly on leave.',
  whenToUse: 'Toasts containing Undo, Retry, or short messages users need time to read.',
  prompt: 'Pause toast auto-dismiss timers whenever the pointer hovers the toast, keyboard focus sits inside, or document.hidden is true (animation-play-state: paused).',
  timingSpec: '4.5s linear countdown · hover pause',
  interactionHint: 'Hover toast to pause',
  touchHint: 'Hold the toast to pause',
  dos: [
    'Display a thin linear progress bar so remaining read time is visible.',
    'Always allow explicit close and action click while paused.',
  ],
  donts: [
    'Do not yank a toast away right as the user moves to click Undo.',
    'Do not auto-dismiss critical errors requiring user intervention.',
  ],
  codeSnippet: `@keyframes toast-progress {
  from { transform: scaleX(1); }
  to   { transform: scaleX(0); }
}
.toast .timer {
  transform-origin: left;
  animation: toast-progress 4.5s linear forwards;
}
.toast:hover .timer,
.toast:focus-within .timer {
  animation-play-state: paused;
}
@media (prefers-reduced-motion: reduce) {
  .toast .timer { animation: none; }
}`,
  tags: ['toast', 'timer', 'ux', 'hover', 'feedback'],
};
