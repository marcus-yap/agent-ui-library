import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'auto-growing-textarea',
  title: 'Auto-growing textarea',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Expands height cleanly as the user types multiple lines so content never hides behind tiny scrollbars.',
  whenToUse: 'Chat composers, comment boxes, notes, and prompt inputs.',
  prompt: 'Make this textarea auto-grow smoothly with content up to a sensible max-height (field-sizing: content with JS scrollHeight fallback).',
  timingSpec: 'Progressive CSS + scrollHeight fallback',
  interactionHint: 'Type or press Enter',
  touchHint: 'Type a few lines',
  dos: [
    'Set a max-height (e.g., 160px or 40vh) so long pastes stay navigable.',
    'Pair cleanly with Enter-to-submit or Shift+Enter for newlines.',
  ],
  donts: [
    'Do not ship fixed 2-row boxes for long prompt editors.',
    'Do not forget to shrink height when text is deleted.',
  ],
  codeSnippet: `textarea.autogrow {
  field-sizing: content;
  min-height: 44px;
  max-height: 160px;
  overflow-y: auto;
  resize: none;
}
/* Fallback when field-sizing is unsupported */
function syncHeight(el: HTMLTextAreaElement) {
  el.style.height = 'auto';
  el.style.height = \`\${Math.min(el.scrollHeight, 160)}px\`;
}`,
  tags: ['forms', 'textarea', 'composer', 'input'],
};
