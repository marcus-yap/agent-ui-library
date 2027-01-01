import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'delayed-spinner-threshold',
  title: 'Delayed spinner threshold',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Wait ~200ms before showing a spinner so fast responses never produce an annoying flash.',
  whenToUse: 'Search filters, form submits, inline saves, and quick API fetches.',
  prompt: 'Delay displaying loading spinners by 200ms using a timeout cleared on finish so responses faster than 200ms stay completely flash-free.',
  timingSpec: '200ms delay threshold',
  interactionHint: 'Compare Fast vs Slow buttons',
  dos: [
    'Keep buttons disabled during flight even before the spinner appears.',
    'Once visible, keep a spinner up briefly (~300ms) so it does not flicker.',
  ],
  donts: [
    'Do not flash a spinner for 40ms on cached local queries.',
    'Do not forget to clearTimeout if the request finishes early.',
  ],
  codeSnippet: `const t = setTimeout(() => setShowSpinner(true), 200);
await runRequest();
clearTimeout(t);
setShowSpinner(false);`,
  tags: ['spinner', 'delay', 'perceived-perf', 'flicker'],
};
