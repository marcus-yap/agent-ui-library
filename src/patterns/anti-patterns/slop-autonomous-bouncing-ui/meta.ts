import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'slop-autonomous-bouncing-ui',
  title: 'Autonomous pulsing & bouncing UI',
  category: 'anti-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Badges pulsing, CTAs bobbing, and ambient blobs drifting on their own distract readers; reserve motion strictly for user interaction.',
  whenToUse: 'Keep resting interfaces calm and trigger crisp 120-180ms cubic-bezier(0.22, 1, 0.36, 1) motion only on interaction.',
  prompt: 'Remove autonomous pulsing badges, bouncing CTA buttons, and drifting blobs. Trigger UI motion strictly on user interaction (120-180ms hover/press, 300-500ms entrances) using cubic-bezier(0.22, 1, 0.36, 1).',
  timingSpec: 'Anti-pattern · toggle Slop / Crafted',
  interactionHint: 'Toggle Slop vs Crafted',
  dos: ['Reserve expressive animation for 1-2 intentional user-driven moments.'],
  donts: ['Do not attach animate-bounce or animate-pulse to static landing buttons.'],
  codeSnippet: `.cta-button {
  transition: transform 140ms cubic-bezier(0.22, 1, 0.36, 1), background-color 140ms ease;
}
.cta-button:active { transform: scale(0.97); }
@media (prefers-reduced-motion: reduce) {
  .cta-button { transition: none; }
  .cta-button:active { transform: none; }
}`,
  tags: ['anti-pattern', 'slop', 'motion', 'distraction', 'pulse'],
  platforms: ['web', 'mobile', 'desktop'],
  useCases: ['design-audit', 'landing-page'],
  whyItWorks:
    'Elements that bounce, pulse, or ping without user action compete against reading flow. Triggering fast cubic-bezier(0.22, 1, 0.36, 1) motion strictly on interaction makes products feel calm and intentional.',
  realWorldExamples: ['Linear', 'Vercel', 'Braun digital interfaces'],
};
