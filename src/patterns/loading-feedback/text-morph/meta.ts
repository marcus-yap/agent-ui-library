import { CHARLES_UNEMPLOYED_10_HIGH_CRAFT_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'text-morph',
  title: 'Text morph',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Button status text transitions cleanly between states ("Signing in" -> "Signed in") without jarring flicker.',
  whenToUse: 'Auth buttons, save indicators, publish buttons, and inline status badges.',
  prompt: 'Animate label state changes with a text-morph transition: translate the outgoing label slightly up while fading out, and lift the incoming label from +6px below.',
  timingSpec: '220ms · cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Click button',
  dos: [
    'Give the container a min-width or smooth inline width transition.',
    'Keep both strings concise and parallel in length.',
  ],
  donts: [
    'Do not jump-cut button width when switching from short to long labels.',
    'Do not morph multi-sentence paragraphs.',
  ],
  codeSnippet: `.label-enter { opacity: 0; transform: translateY(6px); }
.label-active { opacity: 1; transform: translateY(0); }
.label-exit { opacity: 0; transform: translateY(-6px); }`,
  tags: ['text', 'button', 'morph', 'status'],
  source: CHARLES_UNEMPLOYED_10_HIGH_CRAFT_TRANSITIONS,
};
