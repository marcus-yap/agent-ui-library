import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'wrong-password-shake',
  title: 'Wrong-password horizontal shake',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Triggers a damped horizontal shake (360ms) alongside red border focus and clear inline text when validation rejects input.',
  whenToUse: 'Passcode inputs, login forms, confirmation codes, and inline PIN dialogs.',
  prompt: 'When a passcode or login submit fails, pair the red ring and inline error text with a damped horizontal shake keyframe (0, -10, 10, -6, 6, -3, 0px over 360ms ease-out). Disable motion under prefers-reduced-motion.',
  timingSpec: '360ms · ease-out damped shake',
  interactionHint: 'Click Submit wrong code',
  dos: [
    'Always pair motion with color and text error messaging for accessibility.',
    'Re-trigger cleanly on repeated failed attempts by keying the animation class.',
  ],
  donts: [
    'Do not shake the entire page or modal card aggressively.',
    'Do not wipe the user typed input immediately during the shake.',
  ],
  codeSnippet: `@keyframes error-shake {
  0%, 100% { transform: translateX(0); }
  16% { transform: translateX(-10px); }
  33% { transform: translateX(10px); }
  50% { transform: translateX(-6px); }
  66% { transform: translateX(6px); }
  83% { transform: translateX(-3px); }
}
@media (prefers-reduced-motion: reduce) {
  .shake-error { animation: none; }
}`,
  tags: ['forms', 'error', 'shake', 'validation', 'auth'],
  platforms: ['web', 'mobile', 'desktop'],
  whyItWorks:
    'A damped 360ms horizontal shake pairs physical rejection feedback with clear red outline and error copy so failed submissions register instantly even in peripheral vision.',
  realWorldExamples: ['macOS login screen', 'iOS Passcode lock', 'Stripe Checkout'],
};
