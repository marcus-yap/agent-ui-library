import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'bulk-action-bar',
  title: 'Bulk action bar',
  category: 'desktop-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Selecting rows swaps the list header for a bar with the count and the actions, in the same space.',
  whenToUse: 'Inboxes, file lists, order tables, and admin screens where people change many rows at once.',
  prompt: 'Add bulk actions to this list. Each row has a checkbox and the whole row toggles it. The header has a "Select all" checkbox that shows the mixed state when only some rows are selected. When one or more rows are selected, replace the header content with an action bar of the same height: the count ("3 selected"), the actions, and a Clear button. The rows must not move and the bar must not cover a row. Shift+click, or Shift+Space, selects the range from the last row that was toggled. Escape clears the selection. After an action, run it at once and show "3 archived" with an Undo button in the same bar. Do not ask for confirmation unless the action cannot be undone. Put the count in a role="status" element. Group the buttons with role="group" and the label "Actions for selected messages". When the bar goes away, move focus to the "Select all" checkbox so it is not lost. If the list has more pages, say what is selected: "All 25 on this page".',
  timingSpec: '150ms color change · 0ms layout shift',
  interactionHint: 'Select rows, then Archive and Undo',
  dos: [
    'Keep the header and the action bar exactly the same height.',
    'Show only actions that work for every selected row.',
    'Offer Undo after the action instead of a question before it.',
  ],
  donts: [
    'Do not push the rows down when the bar appears. The next click lands on the wrong row.',
    'Do not hide the checkboxes until hover. Touch users never see them.',
    'Do not keep rows selected after a filter hides them.',
  ],
  codeSnippet: `import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

/** Selection for a list: single, Shift range, select all with a mixed state, and Escape to clear. */
export function useBulkSelection<Id extends string | number>(ids: Id[]) {
  const [selected, setSelected] = useState<ReadonlySet<Id>>(new Set());
  const all = useRef<HTMLInputElement>(null);
  const anchor = useRef<Id | null>(null);
  const shift = useRef(false);
  const count = ids.filter((id) => selected.has(id)).length;

  useEffect(() => {
    if (all.current) all.current.indeterminate = count > 0 && count < ids.length;
  }, [count, ids.length]);

  const clear = () => {
    setSelected(new Set());
    anchor.current = null;
    all.current?.focus(); // the action buttons unmount, so put focus on something that stays
  };

  const toggle = (id: Id, on: boolean) => {
    const from = anchor.current === null ? -1 : ids.indexOf(anchor.current);
    const to = ids.indexOf(id);
    const range = shift.current && from >= 0 ? ids.slice(Math.min(from, to), Math.max(from, to) + 1) : [id];
    setSelected((prev) => {
      const next = new Set(prev);
      for (const each of range) on ? next.add(each) : next.delete(each);
      return next;
    });
    anchor.current = id;
  };

  return {
    selected, count, clear, toggle,
    /** Spread on the element around the header and the rows. */
    rootProps: {
      onPointerDown: (e: { shiftKey: boolean }) => { shift.current = e.shiftKey; },
      onKeyDown: (e: KeyboardEvent) => {
        shift.current = e.shiftKey;
        if (e.key === 'Escape' && count > 0) { e.stopPropagation(); clear(); }
      },
    },
    /** Spread on the "Select all" checkbox. */
    allProps: {
      ref: all, type: 'checkbox' as const, checked: count > 0 && count === ids.length,
      onChange: () => setSelected(count === ids.length ? new Set<Id>() : new Set(ids)),
    },
  };
}
/*
<div {...rootProps}>
  <header>   // one fixed height for both states
    <input aria-label="Select all messages" {...allProps} />
    <span role="status">{count > 0 ? \`\${count} selected\` : \`\${messages.length} messages\`}</span>
    {count > 0 && <div role="group" aria-label="Actions for selected messages">Archive, Mark as read, Clear</div>}
  </header>
  {messages.map((m) => (
    <label key={m.id}><input type="checkbox" checked={selected.has(m.id)} onChange={(e) => toggle(m.id, e.target.checked)} /> {m.subject}</label>
  ))}
</div>
*/`,
  tags: ['table', 'selection', 'bulk', 'checkbox', 'toolbar', 'keyboard', 'desktop'],
  platforms: ['web', 'desktop'],
  useCases: ['saas-dashboard', 'desktop-tool'],
  whyItWorks:
    'The actions appear only when they can be used, next to the thing that triggered them. Because nothing moves, people can keep clicking down a column of checkboxes without looking up.',
  implementationGuide:
    'Web: set the mixed state with the indeterminate property in JavaScript. There is no HTML attribute for it. Send one request with all the IDs and report partial failures ("2 of 3 archived"). Mobile: enter a selection mode with a long press or an Edit button, and put the bar at the bottom.',
  accessibilityNotes:
    'Use native checkboxes and include the row name in each label. Icon buttons need a name and a target of at least 24×24px. The live region reads "3 selected", which tells screen reader users that the bar is there without moving their focus.',
  realWorldExamples: ['Gmail'],
};
