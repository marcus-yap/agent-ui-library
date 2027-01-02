import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'ai-tool-call-steps',
  title: 'AI tool-call steps',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Each thing an agent does is one line with its state. Open a line for the details, or retry it when it fails.',
  whenToUse: 'Agents that search, read files, run code, or call APIs before they answer.',
  prompt: 'Show an agent\'s tool calls as an ordered list with one compact row per call. Each row has a status icon, a short title, a status word, and a chevron. There are four states: Waiting (hollow circle, muted text), Running (spinner, "Running tests"), Done (check, "Ran tests"), and Failed (× in the error color). Write titles in plain words, in the present tense while running and in the past tense when done. Do not show raw function names as titles. The row is a button with aria-expanded and aria-controls that opens a panel with the input and the output. Panels start closed. A failed row shows its reason in one sentence without a click, and a Retry button beside the row, not inside it. Retry runs the list again from that step. Move focus to the row when the Retry button goes away. Steps after a failure stay in Waiting. Announce only a failure or the end of the run in a role="status" element. With prefers-reduced-motion, stop the spinner and let the word "Running" show the state.',
  timingSpec: '32px rows · 150ms chevron turn · one announcement per run',
  interactionHint: 'Retry the failed step, open a row',
  dos: [
    'Give the reason for a failure in one plain sentence.',
    'Keep the technical input and output one click away.',
    'Ask for approval in the row before a step that deletes, sends, or buys something.',
  ],
  donts: [
    'Do not open every panel as it runs. The page jumps and nobody can read it.',
    'Do not hide a failure inside a closed panel.',
    'Do not show a percentage for work of unknown length.',
  ],
  codeSnippet: `import { useId, useRef, useState } from 'react';

export type ToolCall = {
  id: string;
  status: 'waiting' | 'running' | 'done' | 'failed';
  running: string; // "Running tests"
  done: string;    // "Ran tests"
  input: string;
  output?: string;
  error?: string;  // one sentence, in plain words
};
const WORD = { waiting: 'Waiting', running: 'Running', done: 'Done', failed: 'Failed' };

function Step({ call, onRetry }: { call: ToolCall; onRetry: (id: string) => void }) {
  const panel = useId();
  const row = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const title = call.status === 'done' ? call.done : call.running;
  return (
    <li data-status={call.status}>
      <button ref={row} type="button" aria-expanded={open} aria-controls={panel} onClick={() => setOpen(!open)}>
        <span className="status-icon" aria-hidden="true" />
        {title} <span className="status-word">{WORD[call.status]}</span>
      </button>
      {call.status === 'failed' && (
        <>
          {/* Move focus first: this button unmounts when the step runs again. */}
          <button type="button" aria-label={\`Retry: \${title}\`} onClick={() => { row.current?.focus(); onRetry(call.id); }}>Retry</button>
          <p className="error">{call.error}</p>
        </>
      )}
      <div id={panel} hidden={!open}>
        <pre>{call.input}</pre>
        {call.status !== 'failed' && <pre>{call.output ?? 'No output yet.'}</pre>}
      </div>
    </li>
  );
}

export function ToolCalls({ calls, onRetry }: { calls: ToolCall[]; onRetry: (id: string) => void }) {
  const failed = calls.find((c) => c.status === 'failed');
  const allDone = calls.length > 0 && calls.every((c) => c.status === 'done');
  return (
    <>
      <ol className="tool-calls">{calls.map((call) => <Step key={call.id} call={call} onRetry={onRetry} />)}</ol>
      {/* Announce only the result that matters, not each step. */}
      <p role="status" className="sr-only">
        {failed ? \`\${failed.running} failed. \${failed.error ?? ''}\` : allDone ? 'All steps done' : ''}
      </p>
    </>
  );
}`,
  tags: ['ai', 'agent', 'tools', 'disclosure', 'status', 'steps', 'error'],
  platforms: ['web', 'desktop', 'mobile'],
  useCases: ['ai-app', 'desktop-tool'],
  whyItWorks:
    'People trust an agent more when they can see what it did and check the details. One line per step is enough to follow along, and the details stay out of the way of the answer.',
  implementationGuide:
    'Web: key each row on the tool call ID, because results can arrive out of order. Cut very long output and link to the full text. Save the final states with the message, so an old conversation shows the same list. When many steps are done, fold them into one line such as "Ran 12 steps".',
  accessibilityNotes:
    'Never use color alone: each state has its own icon and its own word. Do not put the Retry button inside the disclosure button, because nested buttons are invalid HTML. Keep the panel in the page with the hidden attribute so aria-controls always points to an element.',
  realWorldExamples: ['Claude', 'Cursor'],
};
