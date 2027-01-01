import { CHARLES_UNEMPLOYED_10_INSANE_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'reasoning-scroll',
  title: 'Reasoning scroll',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'AI reasoning steps scroll upward two lines at a time inside a softly masked vertical window.',
  whenToUse: 'Agent thinking indicators, build logs, and compact streaming transcripts.',
  prompt: 'Create a reasoning-scroll log: step upward cleanly on each incoming line inside a fixed-height container masked with linear-gradient top/bottom CSS mask-image.',
  timingSpec: '320ms step · CSS mask-image vertical fade',
  interactionHint: 'Click Step / Pause',
  dos: [
    'Keep the viewport fixed-height so messages below never bounce.',
    'Fade both top and bottom edges so clipped text looks intentional.',
  ],
  donts: [
    'Do not force-scroll the outer page to track reasoning steps.',
    'Do not scroll faster than humans can scan (~1s per step).',
  ],
  codeSnippet: `.reasoning-viewport {
  height: 92px; overflow: hidden;
  mask-image: linear-gradient(to bottom, transparent, black 22%, black 78%, transparent);
}`,
  tags: ['ai', 'scroll', 'mask', 'stream'],
  source: CHARLES_UNEMPLOYED_10_INSANE_TRANSITIONS,
};
