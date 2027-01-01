import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'fab-speed-dial',
  title: 'FAB morphing speed dial',
  category: 'mobile-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Tapping the floating + button rotates it 45° into × while fanning out labeled quick actions.',
  whenToUse: 'Mobile creation flows with 2–4 distinct create actions (Note, Task, Photo).',
  prompt: 'Build a Material 3 FAB speed dial: rotate the circular + trigger 45deg to × and stagger 3 labeled mini-actions upward with 40ms delay each.',
  timingSpec: '220ms · 40ms stagger per action',
  interactionHint: 'Tap + button',
  dos: [
    'Limit speed dial items to 3–4 clear actions.',
    'Keep action labels legible beside each mini icon.',
  ],
  donts: [
    'Do not hide the sole core action behind a speed dial if one tap suffices.',
    'Do not cover critical table rows without a scroll spacer.',
  ],
  codeSnippet: `.fab-icon { transform: rotate(open ? '45deg' : '0deg'); transition: transform 200ms ease-out; }
.dial-item { transition-delay: calc(var(--i) * 40ms); }`,
  tags: ['android', 'material', 'fab', 'menu', 'mobile'],
};
