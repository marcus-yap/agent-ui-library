import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'resizable-table-columns',
  title: 'Resizable table columns',
  category: 'desktop-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Drag the line between two headers to change a column width. Arrow keys work too, and a double-click fits the content.',
  whenToUse: 'File lists, CRMs, log viewers, and spreadsheets, where people need different columns at different times.',
  prompt: 'Make these table columns resizable. Use table-layout: fixed with one <col> width per column, and set the table width to max(100%, sum of the column widths), so a wider column makes the table scroll instead of squeezing the others. On the right edge of each header put a handle: a 1px line inside a 24px-wide hit area with cursor: col-resize and touch-action: none. Use pointer capture, and make the edge follow the pointer exactly, with no easing. Limit widths to a range such as 56–480px. Double-click, or Enter on a focused handle, fits the column to its longest content. Escape during a drag restores the old width. Each handle has role="separator", aria-orientation="vertical", tabindex="0", the name "Resize Name column", and aria-valuenow, aria-valuemin, and aria-valuemax. Left and Right change the width by 8px, or 32px with Shift. Home and End go to the limits. On hover, focus, and drag the line becomes 2px wide in the accent color. Cut long text with an ellipsis, and save the widths for each user.',
  timingSpec: '0ms drag tracking · 150ms handle highlight · 8px key step',
  interactionHint: 'Drag a header edge, double-click to fit',
  touchHint: 'Drag a header edge, double-tap to fit',
  dos: [
    'Make the hit area about 24px wide, even if the line is 1px.',
    'Turn off text selection and keep the resize cursor during the whole drag.',
    'Save widths per user and offer a way to reset them.',
  ],
  donts: [
    'Do not let a column shrink to nothing.',
    'Do not take the width from the next column. That starts a chain of fixes.',
    'Do not start a sort when the person lets go of the handle.',
  ],
  codeSnippet: `import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';

type Props = {
  label: string;
  width: number;
  min?: number;
  max?: number;
  onResize: (width: number) => void;
  /** Return the width of the longest content in this column. */
  measure: () => number;
};

/** Put one in each <th>. The table needs table-layout: fixed and one <col style={{ width }}> per column. */
export function ColumnResizer({ label, width, min = 64, max = 480, onResize, measure }: Props) {
  const [dragging, setDragging] = useState(false);
  const start = useRef({ x: 0, width: 0 });
  const resize = (next: number) => onResize(Math.round(Math.min(max, Math.max(min, next))));

  const onPointerDown = (e: PointerEvent<HTMLSpanElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, width };
    setDragging(true);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && dragging) {
      setDragging(false);
      return resize(start.current.width);
    }
    const step = e.shiftKey ? 32 : 8;
    const next = { ArrowLeft: width - step, ArrowRight: width + step, Home: min, End: max }[e.key]
      ?? (e.key === 'Enter' ? measure() : undefined);
    if (next === undefined) return;
    e.preventDefault();
    resize(next);
  };

  return (
    <span
      role="separator" aria-orientation="vertical" aria-label={\`Resize \${label} column\`} tabIndex={0}
      aria-valuenow={width} aria-valuemin={min} aria-valuemax={max} aria-valuetext={\`\${width} pixels\`}
      data-dragging={dragging} className="column-resizer" onKeyDown={onKeyDown}
      onDoubleClick={() => resize(measure())} onPointerDown={onPointerDown}
      onPointerMove={(e) => dragging && resize(start.current.width + e.clientX - start.current.x)}
      onLostPointerCapture={() => setDragging(false)}
    />
  );
}

/** A range measures the full text, even where the cell cuts it off with an ellipsis. */
export function contentWidth(cells: Iterable<Element>, padding = 24) {
  const range = document.createRange();
  const widths = Array.from(cells, (cell) => {
    range.selectNodeContents(cell);
    return range.getBoundingClientRect().width;
  });
  return Math.ceil(Math.max(0, ...widths)) + padding;
}
/*
th { position: relative; }
.column-resizer { position: absolute; inset: 0 -12px 0 auto; width: 24px; z-index: 1; cursor: col-resize; touch-action: none; }
.column-resizer::after { content: ""; position: absolute; inset: 0 auto 0 50%; width: 1px; background: var(--ring-strong); }
.column-resizer:is(:hover, :focus-visible, [data-dragging="true"])::after { width: 2px; background: var(--accent); }
*/`,
  tags: ['table', 'resize', 'columns', 'drag', 'keyboard', 'data', 'desktop'],
  platforms: ['desktop', 'web'],
  useCases: ['desktop-tool', 'saas-dashboard'],
  whyItWorks:
    'No default width suits every dataset. Direct control at the exact place of the problem is faster than a settings dialog, and fit-to-content solves the most common case in one step.',
  implementationGuide:
    'Web: measure content with a DOM Range, which returns the full text width even when the cell shows an ellipsis. In a large table, set the width through a CSS variable on the table and save it on pointer up. macOS: NSTableView and SwiftUI Table resize columns without extra code.',
  accessibilityNotes:
    'A focusable separator with a value is a standard ARIA widget and needs arrow keys. WCAG 2.5.7 asks for a way to do this without dragging: the keys help keyboard users, so also offer "Fit column" in a header menu for people who tap. Show cut text in full through a tooltip or a detail view.',
  realWorldExamples: ['Microsoft Excel', 'macOS Finder', 'Windows File Explorer'],
};
