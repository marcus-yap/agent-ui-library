import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'streaming-answer-stop',
  title: 'Streaming answer with a stop button',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'curated',
  summary: 'An AI answer appears as it is written. One button stops it at once, keeps the text, and then continues it.',
  whenToUse: 'Chat assistants, writing tools, code generation, and any response that takes more than a second or two to finish.',
  prompt: 'Build a streaming answer view. Add text as chunks arrive, with a small caret at the end. While it writes, the main button reads "Stop" with a square icon. Stop, or Escape, aborts the request at once, keeps the partial text, and shows "You stopped this". Then offer "Continue" and "Start over". When the answer is complete, the same button reads "Ask again". Use one button element with a fixed width for all these states, so it does not move and does not lose focus. Ignore clicks for 500ms after the answer ends, because a late click on Stop must not start a new request. Scroll with the text only while the reader is within 24px of the bottom. Set aria-busy="true" on the answer while it writes. Do not make the answer a live region. Use a separate role="status" element that says "Writing", "You stopped this", or "Finished". With prefers-reduced-motion, hide the caret animation and add text in phrases, not word by word. If the connection fails, keep the text and offer to try again.',
  timingSpec: '0ms stop · 500ms click guard · 24px scroll threshold',
  interactionHint: 'Press Continue, then Stop',
  dos: [
    'Abort the request on the server too, so generation and cost really stop.',
    'Keep the partial text after a stop or an error.',
    'Keep the button in one place with one width in every state.',
  ],
  donts: [
    'Do not read every new word to screen readers.',
    'Do not fake a typing effect on text that has already arrived.',
    'Do not pull readers back to the bottom after they scroll up.',
  ],
  codeSnippet: `import { useEffect, useRef, useState } from 'react';

type Status = 'idle' | 'writing' | 'stopped' | 'done' | 'failed';
const LABEL: Record<Status, string> = { idle: '', writing: 'Writing', stopped: 'You stopped this', done: 'Finished', failed: 'Connection lost' };

/** endpoint returns the answer as a plain text stream. It must stop generating when the request is aborted. */
export function StreamingAnswer({ endpoint, prompt }: { endpoint: string; prompt: string }) {
  const [text, setText] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const request = useRef<AbortController | null>(null);
  const endedAt = useRef(0);

  const ask = async () => {
    const controller = (request.current = new AbortController());
    setText('');
    setStatus('writing');
    try {
      const response = await fetch(endpoint, { method: 'POST', body: prompt, signal: controller.signal });
      if (!response.ok || !response.body) throw new Error(\`HTTP \${response.status}\`);
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      for (let chunk = await reader.read(); !chunk.done; chunk = await reader.read()) {
        const piece = chunk.value;
        setText((t) => t + piece);
      }
      endedAt.current = performance.now();
      setStatus('done');
    } catch {
      // Keep the partial text in every case.
      if (!controller.signal.aborted) setStatus('failed');
    }
  };

  const stop = () => { request.current?.abort(); setStatus('stopped'); };
  useEffect(() => () => request.current?.abort(), []);

  const onClick = () => {
    if (status === 'writing') stop();
    else if (performance.now() - endedAt.current > 500) void ask(); // ignore a late Stop click
  };

  return (
    <section onKeyDown={(e) => { if (e.key === 'Escape' && status === 'writing') stop(); }}>
      <div role="group" aria-label="Answer" aria-busy={status === 'writing'} tabIndex={0}>{text}</div>
      <p role="status">{LABEL[status]}</p>
      {/* One button with a fixed width, so it does not move or lose focus between states. */}
      <button type="button" onClick={onClick} style={{ width: 96 }}>
        {status === 'writing' ? 'Stop' : status === 'idle' ? 'Ask' : 'Ask again'}
      </button>
    </section>
  );
}`,
  tags: ['ai', 'chat', 'stream', 'stop', 'llm', 'loading'],
  platforms: ['web', 'mobile', 'desktop'],
  useCases: ['ai-app', 'saas-dashboard'],
  whyItWorks:
    'People can tell after one sentence if an answer is going the wrong way. A stop button that works at once puts them in charge, saves time and cost, and makes a long answer feel safe to start.',
  implementationGuide:
    'Web: read response.body with a stream reader and stop with AbortController. Join small chunks and render at most once per frame. To continue, send the partial answer back with the request. iOS: cancel the Task that reads URLSession.bytes. Android: cancel the coroutine that collects the Flow.',
  accessibilityNotes:
    'A live region on streaming text interrupts itself all the time, so announce only the start and the end. Make the answer area focusable when it scrolls. The Stop label must be text, not only a square icon. Escape must not also close the dialog or the panel around it.',
  realWorldExamples: ['ChatGPT', 'Claude'],
};
