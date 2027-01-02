import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'multi-select-tokens',
  title: 'Multi-select token input',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Selected items become removable tokens inside the field, next to a filter that keeps the list open between choices.',
  whenToUse: 'Picking several items from a known set: labels, recipients, teams, skills, or permissions.',
  prompt: 'Build a multi-select token input. One bordered field holds the selected items as tokens, then a text input with role="combobox" that filters a listbox with aria-multiselectable="true". Enter or a click toggles an option, clears the filter text, and keeps the list open for the next choice. Selected options stay in the list with a check mark and aria-selected="true". Show the highlighted option in a different way from the selected ones, and point aria-activedescendant at it. Down and Up move the highlight with wrap-around. Escape closes the list. Backspace in an empty input removes the last token. Each token has a real button named "Remove Design" of at least 24×24px. After a removal, focus goes back to the input. Announce "Design added" and "Design removed" in a role="status" element. Tokens wrap to new lines up to two rows, then the field scrolls. Show the total count under the field.',
  timingSpec: '0ms toggle · 180ms list fade · 24px tokens',
  interactionHint: 'Click the field, pick teams, Backspace removes',
  touchHint: 'Tap the field and pick teams',
  dos: [
    'Keep the list open after each choice, so picking five items needs one opening.',
    'Limit the height of the field and scroll it when there are many tokens.',
    'Let a click on empty space in the field focus the input.',
  ],
  donts: [
    'Do not hide an option once it is selected. People look for it to turn it off.',
    'Do not use tiny × icons with a hit area under 24px.',
    'Do not use this for two to seven choices. Plain checkboxes are faster.',
  ],
  codeSnippet: `import { useId, useRef, useState, type KeyboardEvent } from 'react';

type Props = { label: string; options: string[]; value: string[]; onChange: (next: string[]) => void };

export function TokenSelect({ label, options, value, onChange }: Props) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [message, setMessage] = useState('');
  const matches = options.filter((o) => o.toLowerCase().includes(query.trim().toLowerCase()));

  const toggle = (option: string) => {
    const on = value.includes(option);
    onChange(on ? value.filter((v) => v !== option) : [...value, option]);
    setMessage(\`\${option} \${on ? 'removed' : 'added'}\`);
    if (query) { setQuery(''); setActive(options.indexOf(option)); }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step) {
      e.preventDefault();
      if (!open) setOpen(true);
      else if (matches.length) setActive((i) => (i + step + matches.length) % matches.length);
    } else if (e.key === 'Enter' && open) {
      e.preventDefault();
      if (matches[active]) toggle(matches[active]);
    } else if (e.key === 'Backspace' && !query && value.length) {
      toggle(value[value.length - 1]);
    } else if (e.key === 'Escape') setOpen(false);
  };

  return (
    <div className="token-select">
      <label htmlFor={id}>{label}</label>
      <div className="field">
        <ul aria-label={\`Selected: \${label}\`}>
          {value.map((v) => (
            <li key={v}>
              {v}
              <button type="button" aria-label={\`Remove \${v}\`} onClick={() => { toggle(v); input.current?.focus(); }}>×</button>
            </li>
          ))}
        </ul>
        <input ref={input} id={id} role="combobox" autoComplete="off" aria-autocomplete="list" aria-expanded={open}
          aria-controls={\`\${id}-list\`} aria-activedescendant={open && matches[active] ? \`\${id}-\${active}\` : undefined}
          value={query} onKeyDown={onKeyDown} onClick={() => setOpen(true)}
          onChange={(e) => { setQuery(e.target.value); setActive(0); setOpen(true); }}
          onBlur={() => { setOpen(false); setQuery(''); }} />
      </div>
      <ul id={\`\${id}-list\`} role="listbox" aria-multiselectable="true" aria-label={label} hidden={!open || !matches.length}>
        {matches.map((o, i) => (
          <li key={o} id={\`\${id}-\${i}\`} role="option" aria-selected={value.includes(o)} data-active={i === active}
            onMouseDown={(e) => e.preventDefault()} onClick={() => toggle(o)}>
            {o}
          </li>
        ))}
      </ul>
      {open && !matches.length && <p>No match for “{query}”.</p>}
      <span role="status" className="sr-only">{message}</span>
    </div>
  );
}`,
  tags: ['forms', 'multi-select', 'tokens', 'chips', 'tags', 'keyboard', 'combobox'],
  platforms: ['web', 'desktop'],
  useCases: ['forms-checkout', 'saas-dashboard'],
  whyItWorks:
    'The field always shows the full answer, so nobody has to open the list to check it. Keeping the list open and the focus in one place turns a slow repeated task into a short run of keys.',
  implementationGuide:
    'Web: keep the tokens in a real list beside the input, not inside its value. Post the values as repeated hidden inputs or JSON. Mobile: a full-screen list with check marks is easier to use than tokens above an on-screen keyboard.',
  accessibilityNotes:
    'Give the token list a label such as "Selected teams". In the listbox, aria-selected means chosen and aria-activedescendant means highlighted. Do not mix the two. Every removal must also work from the list, so nobody depends on Backspace or the × button.',
  realWorldExamples: ['Gmail recipient field'],
};
