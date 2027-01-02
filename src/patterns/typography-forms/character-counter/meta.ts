import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'character-counter',
  title: 'Character counter with a soft limit',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Counts down the characters left, warns near the limit, and lets people go over it so they can edit down.',
  whenToUse: 'Short posts, bios, SMS text, meta descriptions, and any field with a real length limit.',
  prompt: 'Add a character counter under this textarea. Show what is left, in words: "31 characters left". At 20 or fewer, change the text to a warning color and add an icon. Past the limit show "4 characters over the limit" in the error color, set aria-invalid="true", and outline the field in red. Do not use maxlength and do not cut pasted text: let the person go over and edit down. If they submit while over the limit, do not send the form. Keep the text and move focus to the field. Count graphemes with Intl.Segmenter, so an emoji counts as one, and use the same rule on the server. Use tabular numbers so the text does not jitter. For screen readers, connect "You can enter up to 80 characters" with aria-describedby, and announce the count in a role="status" element only when 20 or fewer are left and typing has stopped for one second.',
  timingSpec: 'Warn at 20 left · 1000ms announcement delay',
  interactionHint: 'Type past the limit',
  dos: [
    'Show the count from the start, so the limit is not a surprise.',
    'Count in the same way in the browser and on the server.',
    'Use words as well as color: "left" and "over the limit".',
  ],
  donts: [
    'Do not silently cut off pasted text with maxlength.',
    'Do not announce every key press to screen readers.',
    'Do not add a counter to a field that has no meaningful limit.',
  ],
  codeSnippet: `import { useEffect, useId, useState } from 'react';

const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
/** Counts what the reader sees: one emoji is one character. Use the same rule on the server. */
export const countCharacters = (text: string) => [...segmenter.segment(text)].length;

export function LimitedTextarea({ label, limit, warnAt = 20 }: { label: string; limit: number; warnAt?: number }) {
  const id = useId();
  const [text, setText] = useState('');
  const [message, setMessage] = useState('');
  const left = limit - countCharacters(text);
  const unit = Math.abs(left) === 1 ? 'character' : 'characters';
  const status = left < 0 ? \`\${-left} \${unit} over the limit\` : \`\${left} \${unit} left\`;
  const near = left <= warnAt;

  // Silent until the limit is near, then one message after a one-second pause.
  useEffect(() => {
    const timer = setTimeout(() => setMessage(near ? status : ''), 1000);
    return () => clearTimeout(timer);
  }, [near, status]);

  return (
    <div className="limited-textarea">
      <label htmlFor={id}>{label}</label>
      {/* No maxLength: a long paste stays whole, and the writer decides what to cut. */}
      <textarea id={id} rows={4} value={text} onChange={(e) => setText(e.target.value)}
        aria-invalid={left < 0} aria-describedby={\`\${id}-limit\`} />
      <p data-state={left < 0 ? 'over' : near ? 'near' : 'ok'} style={{ fontVariantNumeric: 'tabular-nums' }}>{status}</p>
      <span id={\`\${id}-limit\`} className="sr-only">You can enter up to {limit} characters.</span>
      <span role="status" className="sr-only">{message}</span>
    </div>
  );
}`,
  tags: ['forms', 'textarea', 'counter', 'limit', 'validation'],
  platforms: ['web', 'mobile', 'desktop'],
  useCases: ['forms-checkout', 'saas-dashboard', 'mobile-app'],
  whyItWorks:
    'People write first and trim second. A hard stop breaks a sentence in the middle and hides what was lost, while a soft limit shows exactly how much to cut.',
  implementationGuide:
    'Web: Intl.Segmenter works in all current browsers. If the server counts bytes or UTF-16 units, match that rule instead and say so. SwiftUI: String.count already counts graphemes. Kotlin: use BreakIterator, because String.length counts UTF-16 units.',
  accessibilityNotes:
    'Keep the visible counter out of the live region and use a separate role="status" element that updates after a pause. Warning and error text need a contrast of 4.5:1. If Post is pressed while the text is too long, announce why nothing was sent.',
  realWorldExamples: ['GOV.UK Design System', 'X post composer'],
};
