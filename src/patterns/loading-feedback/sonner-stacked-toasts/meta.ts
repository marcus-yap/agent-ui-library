import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'sonner-stacked-toasts',
  title: 'Expandable stacked toasts',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Multiple notifications collapse into a crisp stacked deck at rest and fan out smoothly on hover.',
  whenToUse: 'Apps emitting concurrent background notifications without cluttering the viewport corner.',
  prompt: 'Build Sonner-style expandable stacked toasts: stack items vertically with depth scaling (scale 1 - i*0.05, translateY -i*8px) at rest, then fan out to full gap height cleanly on hover.',
  timingSpec: '240ms · cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Hover deck or compare Flat',
  touchHint: 'Tap the stack to open it',
  dos: [
    'Limit visible collapsed depth to 3 notifications.',
    'Allow keyboard focus and individual close buttons when expanded.',
  ],
  donts: [
    'Do not auto-hide error messages requiring user action.',
    'Do not cover primary corner controls with tall permanent stacks.',
  ],
  codeSnippet: `transform: expanded
  ? \`translateY(\${-depth * 42}px) scale(1)\`
  : \`translateY(\${-depth * 8}px) scale(\${1 - depth * 0.05})\`;`,
  tags: ['toast', 'sonner', 'stack', 'hover', 'feedback'],
  platforms: ['web', 'desktop'],
  useCases: ['saas-dashboard', 'ai-app', 'forms-checkout'],
  whyItWorks:
    'Stacked toasts keep viewport noise low when multiple background jobs finish simultaneously, while fanning out smoothly on hover lets users inspect and dismiss individual alerts at their own pace.',
  realWorldExamples: ['Sonner (Emil Kowalski)', 'Vercel Dashboard', 'Linear'],
};
