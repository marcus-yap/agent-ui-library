import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'sortable-sticky-table',
  title: 'Sortable table with sticky header and column',
  category: 'desktop-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'The header row and the first column stay in view while a wide table scrolls. Each header is a button that sorts.',
  whenToUse: 'Invoices, orders, users, and any table that is taller or wider than its space.',
  prompt: 'Build a sortable data table in its own scroll area. Use a real <table> with a <caption>, <th scope="col"> headers, and <th scope="row"> for the first column. Keep the header row fixed with position: sticky; top: 0 and the first column with left: 0. The corner cell needs both and the highest z-index. Give sticky cells an opaque background and use border-collapse: separate, because collapsed borders do not stick. Show an edge shadow beside the column only after scrollLeft > 0. Put a <button> that fills each header cell. The first click sorts text A to Z and amounts from high to low. The next click reverses the order. Set aria-sort="ascending" or "descending" only on the sorted column. Show an arrow on that column, and reserve its space in the others so widths never change. Compare numbers as numbers and dates as dates, keep equal rows in their old order, and put empty values last. Right-align numbers with tabular figures. Announce "Sorted by Amount, descending" in a role="status" element. Make the scroll area focusable with a label, and set scroll-padding to the sticky sizes so a focused header is never hidden.',
  timingSpec: '0ms sort · 150ms edge shadow · 32px rows',
  interactionHint: 'Click a header, then scroll both ways',
  dos: [
    'Sort on the raw value, not on the formatted text.',
    'Set scroll-padding to the size of the sticky header and column.',
    'Start with the sort that answers the most common question, such as the earliest due date.',
  ],
  donts: [
    'Do not put a click handler on <th> without a button inside it.',
    'Do not freeze more than one column on a narrow screen.',
    'Do not animate rows into place in a large table.',
  ],
  codeSnippet: `import { useState, type ReactNode } from 'react';

type Direction = 'ascending' | 'descending';
export type Column<Row> = {
  key: string;
  label: string;
  value: (row: Row) => string | number | null;
  render?: (row: Row) => ReactNode;
  firstSort?: Direction; // use 'descending' for amounts and dates where the largest matters most
};

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });
function compare(a: string | number | null, b: string | number | null, direction: Direction) {
  if (a === null || b === null) return Number(a === null) - Number(b === null); // empty values stay last
  const order = typeof a === 'number' && typeof b === 'number' ? a - b : collator.compare(String(a), String(b));
  return direction === 'ascending' ? order : -order;
}

type Props<Row> = { caption: string; columns: Column<Row>[]; rows: Row[]; rowKey: (row: Row) => string };
export function SortableTable<Row>({ caption, columns, rows, rowKey }: Props<Row>) {
  const [sort, setSort] = useState<{ key: string; direction: Direction } | null>(null);
  const by = columns.find((c) => c.key === sort?.key);
  const sorted = sort && by ? [...rows].sort((a, b) => compare(by.value(a), by.value(b), sort.direction)) : rows;

  const sortBy = ({ key, firstSort = 'ascending' }: Column<Row>) =>
    setSort((s) => ({ key, direction: s?.key !== key ? firstSort : s.direction === 'ascending' ? 'descending' : 'ascending' }));

  return (
    <>
      <div className="table-scroll" role="region" aria-label={caption} tabIndex={0}>
        <table>
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} scope="col" aria-sort={sort?.key === c.key ? sort.direction : undefined}>
                  <button type="button" onClick={() => sortBy(c)}>{c.label}<span className="arrow" aria-hidden="true" /></button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row) => (
              <tr key={rowKey(row)}>
                {columns.map((c, i) => {
                  const cell = c.render?.(row) ?? c.value(row);
                  return i === 0 ? <th key={c.key} scope="row">{cell}</th> : <td key={c.key}>{cell}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <span role="status" className="sr-only">{by && sort ? \`Sorted by \${by.label}, \${sort.direction}\` : ''}</span>
    </>
  );
}
/*
.table-scroll { max-height: 60vh; overflow: auto; scroll-padding: 40px 0 0 160px; }  // header height, first column width
table { border-collapse: separate; border-spacing: 0; }   // collapsed borders do not stick
th, td { background: var(--surface); }                    // opaque, or rows show through
thead th { position: sticky; top: 0; z-index: 2; }
tbody th, thead th:first-child { position: sticky; left: 0; z-index: 1; min-width: 160px; }
thead th:first-child { z-index: 3; }
.arrow { display: inline-block; width: 1em; }             // always reserve the space
[aria-sort="ascending"] .arrow::after { content: "↑"; }
[aria-sort="descending"] .arrow::after { content: "↓"; }
*/`,
  tags: ['table', 'sort', 'sticky', 'data', 'dashboard', 'scroll', 'desktop'],
  platforms: ['web', 'desktop'],
  useCases: ['saas-dashboard', 'desktop-tool'],
  whyItWorks:
    'A number means nothing without its row name and its column name. Keeping both in view lets people read any cell without scrolling back, and sorting brings the rows that matter to the top.',
  implementationGuide:
    'Web: CSS sticky needs no scroll listener for the layout. No ancestor between the cell and the scroll area may have overflow set. Sort on the server when the table is paged. Over about 1,000 rows, render only the visible ones. macOS: SwiftUI Table with sortOrder. Windows: a DataGrid control.',
  accessibilityNotes:
    'aria-sort goes on the <th>, not on the button, and only on one column. The arrow is decorative, so hide it with aria-hidden. Without scroll-padding, a header can receive focus while it is hidden behind the sticky column, which fails WCAG 2.4.11 Focus Not Obscured.',
  realWorldExamples: [],
};
