import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'emotion-driven-captions',
  title: 'Emotion-driven kinetic captions',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Shifts typography weight, scale, color, and cadence to mirror vocal stress instead of rendering flat monochrome subtitles.',
  whenToUse: 'Voice AI assistants, video editors, podcast clips, and expressive onboarding demos.',
  prompt: 'Style spoken captions dynamically from vocal delivery (pitch, emphasis, pacing): enlarge and weight stressed words, mute quiet words, and adapt tracking and tint per emotional tone rather than flat subtitles.',
  timingSpec: '180ms ease-out typographic shifts',
  interactionHint: 'Click tone pills',
  dos: [
    'Preserve high WCAG contrast even on whispered or muted caption words.',
    'Respect prefers-reduced-motion by disabling kinetic scaling/bounce.',
  ],
  donts: [
    'Do not shake or flash entire paragraphs continuously during playback.',
    'Do not rely solely on color tint to convey tone without scale/weight contrast.',
  ],
  codeSnippet: `/* Vary scale, weight, tracking, and tint by vocal emphasis */
.caption-stressed { font-weight: 700; transform: scale(1.12); letter-spacing: -0.02em; }`,
  tags: ['ai', 'typography', 'captions', 'voice', 'motion'],
  platforms: ['web', 'mobile'],
  useCases: ['ai-app'],
  whyItWorks:
    'Flat monochrome subtitles discard vocal inflection and pacing. Scaling and weighting stressed words to mirror tone lets viewers read sarcasm, urgency, or whisper even with sound muted.',
  realWorldExamples: ['Voice AI companions', 'Modern short-form caption tools', 'Apple Live Captions'],
};
