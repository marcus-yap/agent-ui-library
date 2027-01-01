import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'unsaved-changes-guard',
  title: 'Unsaved changes guard',
  category: 'desktop-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Shows a calm dirty-state dot and intercepts close/navigation until the user explicitly chooses Keep editing or Discard.',
  whenToUse: 'Settings editors, document composers, multi-field drawers, and desktop forms.',
  prompt: 'Track form dirty state with a subtle header indicator dot. If the user tries to close or leave with unsaved edits, prompt with a clear Keep editing / Discard dialog (and wire beforeunload).',
  timingSpec: 'Instant dirty indicator · 1-click guard',
  interactionHint: 'Edit field, then try Close',
  dos: [
    'Clear the dirty indicator immediately after successful save or revert.',
    'Use clear action verbs ("Discard changes", not "OK").',
  ],
  donts: [
    'Do not silently throw away 5 minutes of typing on an accidental backdrop click.',
    'Do not nag users with a warning when no fields actually changed.',
  ],
  codeSnippet: `useEffect(() => {
  if (!dirty) return;
  const onBeforeUnload = (e: BeforeUnloadEvent) => { e.preventDefault(); };
  window.addEventListener('beforeunload', onBeforeUnload);
  return () => window.removeEventListener('beforeunload', onBeforeUnload);
}, [dirty]);`,
  tags: ['desktop', 'forms', 'vercel', 'safety', 'modal'],
  platforms: ['web', 'desktop'],
  useCases: ['forms-checkout', 'desktop-tool', 'saas-dashboard'],
  whyItWorks:
    'A subtle dirty indicator plus guarded close dialog protects users from losing careful edits on accidental backdrop clicks or tab refreshes without nagging on clean forms.',
  realWorldExamples: ['Notion', 'Linear', 'GitHub', 'Vercel Project Settings'],
};
