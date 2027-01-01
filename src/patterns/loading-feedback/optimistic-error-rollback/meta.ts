import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'optimistic-error-rollback',
  title: 'Optimistic error rollback',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Applies a toggle immediately, rolls it back smoothly if the server rejects it, and shows inline Retry.',
  whenToUse: 'Every optimistic mutation in production apps.',
  prompt: 'When an optimistic update fails, revert the UI to the previous confirmed value, highlight the failure calmly inline, and provide a one-click Retry action.',
  timingSpec: '0ms optimistic · 550ms fail + rollback',
  interactionHint: 'Click toggle to test failure',
  dos: [
    'Keep rollback contextual right next to the control that failed.',
    'Give a clear human reason ("Save failed").',
  ],
  donts: [
    'Do not silently swallow errors while leaving fake checked state.',
    'Do not wipe the user typed input on network failure.',
  ],
  codeSnippet: `async function toggleWithRollback(next: boolean) {
  const prev = enabled;
  setEnabled(next);
  setError(null);
  try {
    const res = await fetch('/api/pref', { method: 'PATCH', body: JSON.stringify({ enabled: next }) });
    if (!res.ok) throw new Error('Request failed');
  } catch {
    setEnabled(prev);
    setError('Save failed. Retry.');
  }
}`,
  tags: ['optimistic', 'error', 'rollback', 'resilience'],
};
