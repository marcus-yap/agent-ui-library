import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'copy-to-clipboard-morph',
  title: 'Copy-to-clipboard morph',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Clicking copy swaps the clipboard icon into a green checkmark with "Copied", then resets cleanly.',
  whenToUse: 'Code blocks, API keys, prompt snippets, share links, and invite codes.',
  prompt: 'Create a copy-to-clipboard button that swaps icon + label to a checkmark and "Copied" for 1500ms, then cleanly resets without changing button width.',
  timingSpec: '180ms swap · 1500ms reset timer',
  interactionHint: 'Click · compare Snap',
  dos: [
    'Lock min-width so surrounding toolbar icons do not jump.',
    'Announce the copy event to screen readers via aria-live.',
  ],
  donts: [
    'Do not pop a heavy global toast just to confirm a small copy action.',
    'Do not forget to clear the timeout on unmount.',
  ],
  codeSnippet: `const copy = async (text: string) => {
  await navigator.clipboard.writeText(text);
  setCopied(true);
  clearTimeout(timerRef.current);
  timerRef.current = window.setTimeout(() => setCopied(false), 1500);
};`,
  tags: ['copy', 'clipboard', 'feedback', 'morph'],
};
