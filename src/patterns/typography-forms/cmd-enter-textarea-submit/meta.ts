import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'cmd-enter-textarea-submit',
  title: '⌘/Ctrl+Enter textarea submit',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Lets Enter insert normal newlines inside textareas while ⌘/Ctrl+Enter submits cleanly with a subtle keycap hint.',
  whenToUse: 'Comment boxes, issue descriptions, feedback forms, and multi-line prompt composers.',
  prompt: 'In multi-line <textarea> fields, keep Enter for newlines and bind (e.metaKey || e.ctrlKey) && e.key === "Enter" to submit the form, showing a matching ⌘↵ or Ctrl+↵ hint beside the button.',
  timingSpec: '0ms shortcut commit',
  interactionHint: 'Type & press ⌘/Ctrl+Enter',
  touchHint: 'Type, then tap Send',
  dos: [
    'Show platform-aware hint text (⌘↵ on Mac, Ctrl+↵ on Windows/Linux).',
    'Skip submission if the textarea is empty or already submitting.',
  ],
  donts: [
    'Do not hijack plain Enter inside long-form description boxes.',
    'Do not hide the visible Submit button for mouse or mobile users.',
  ],
  codeSnippet: `onKeyDown={(e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
    e.preventDefault();
    submit();
  }
}}`,
  tags: ['forms', 'keyboard', 'textarea', 'vercel', 'desktop'],
  platforms: ['web', 'desktop'],
  useCases: ['forms-checkout', 'ai-app', 'saas-dashboard'],
  whyItWorks:
    'Users expect Enter to break lines in multi-line editors. Reserving ⌘/Ctrl+Enter for submit prevents half-written messages while keeping keyboard-only workflows fast.',
  realWorldExamples: ['GitHub PR comments', 'Linear', 'Slack composer option', 'Notion'],
};
