import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'ai-starter-prompt-chips',
  title: 'Starter prompt chips',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Pairs a blank AI chat input with 3 concrete starter chips so users recognize good prompts immediately instead of staring at an empty box.',
  whenToUse: 'AI assistants, search consoles, copilots, and fresh workspace empty states.',
  prompt: 'Apply recognition over recall to empty AI inputs: render 2-3 concise domain-specific starter chips directly beside or above the input that populate and focus the field on click.',
  timingSpec: '0ms populate · 140ms focus highlight',
  interactionHint: 'Click a starter chip',
  dos: [
    'Make chips specific to real user jobs ("Audit contrast", not "Ask anything").',
    'Hide chips calmly once the conversation starts.',
  ],
  donts: [
    'Do not flood the input with 12 noisy emoji starter cards.',
    'Do not send the prompt unexpectedly if the user wanted to edit it first.',
  ],
  codeSnippet: `const STARTERS = ['Audit contrast ratios', 'Shorten hero copy', 'Add reduced-motion'];
{messages.length === 0 && (
  <div role="group" aria-label="Starter prompts" className="flex flex-wrap gap-2">
    {STARTERS.map((label) => (
      <button
        key={label}
        type="button"
        onClick={() => { setPrompt(label); inputRef.current?.focus(); }}
        className="px-3 py-1.5 rounded-full text-xs font-medium bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800"
      >
        {label}
      </button>
    ))}
  </div>
)}`,
  tags: ['ai', 'chips', 'empty-state', 'ux', 'input'],
  platforms: ['web', 'mobile', 'desktop'],
  whyItWorks:
    'Starter chips apply recognition over recall, turning intimidating blank AI boxes into instant one-tap tasks tailored to the product domain.',
  realWorldExamples: ['Claude', 'Perplexity', 'Linear Ask', 'ChatGPT'],
};
