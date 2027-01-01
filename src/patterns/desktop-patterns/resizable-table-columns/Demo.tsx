import { useId, useRef, useState } from 'react';

const COLUMNS = ['Name', 'Owner', 'Edited'];
const ROWS = [
  ['Homepage copy', 'Priya Nair', 'Today'],
  ['Pricing research notes', 'Tom Okafor', 'Yesterday'],
  ['Icon set', 'Lena Fischer', 'Monday'],
  ['Onboarding email draft', 'Marco Silva', 'Last week'],
];
const MIN = 56;
const MAX = 240;
const DEFAULT_WIDTHS = [104, 74, 62];
const clamp = (width: number) => Math.round(Math.max(MIN, Math.min(MAX, width)));

export function Demo() {
  const id = useId();
  const [widths, setWidths] = useState(DEFAULT_WIDTHS);
  const [dragging, setDragging] = useState(-1);
  const start = useRef({ x: 0, width: 0 });
  const tableRef = useRef<HTMLTableElement | null>(null);

  const resize = (column: number, width: number) =>
    setWidths((prev) => prev.map((w, i) => (i === column ? clamp(width) : w)));

  // The range measures the full text, even where the cell cuts it off.
  const fitToContent = (column: number) => {
    const range = document.createRange();
    const cells = tableRef.current?.querySelectorAll(`[data-column="${column}"]`) ?? [];
    const widest = Math.max(
      ...Array.from(cells, (cell) => {
        range.selectNodeContents(cell);
        return range.getBoundingClientRect().width;
      }),
    );
    resize(column, Math.ceil(widest) + 24);
  };

  const onKeyDown = (e: React.KeyboardEvent, column: number) => {
    if (e.key === 'Escape' && dragging === column) {
      e.stopPropagation();
      resize(column, start.current.width);
      setDragging(-1);
      return;
    }
    const step = e.shiftKey ? 32 : 8;
    const next = {
      ArrowLeft: widths[column] - step,
      ArrowRight: widths[column] + step,
      Home: MIN,
      End: MAX,
    }[e.key];
    if (next !== undefined) {
      e.preventDefault();
      resize(column, next);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      fitToContent(column);
    }
  };

  const total = widths.reduce((sum, w) => sum + w, 0);

  return (
    <div className="w-[calc(100%-20px)] max-w-[340px]">
      <div
        className={`overflow-x-auto overscroll-x-contain demo-scroll rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] ${
          dragging >= 0 ? 'select-none cursor-col-resize' : ''
        }`}
      >
        <table
          ref={tableRef}
          style={{ width: `max(100%, ${total}px)` }}
          className="table-fixed border-separate border-spacing-0 text-left text-xs"
        >
          <caption className="sr-only">Documents</caption>
          <colgroup>
            {widths.map((width, i) => (
              <col key={COLUMNS[i]} style={{ width }} />
            ))}
            <col />
          </colgroup>
          <thead>
            <tr>
              {COLUMNS.map((column, i) => (
                <th
                  key={column}
                  scope="col"
                  id={`${id}-${i}`}
                  className="relative h-8 pl-3 pr-2 bg-[var(--surface-subtle)] border-b border-[var(--ring)] font-medium text-[var(--ink-muted)]"
                >
                  <span data-column={i} className="block truncate">
                    {column}
                  </span>
                  <span
                    role="separator"
                    aria-orientation="vertical"
                    aria-label={`Resize ${column} column`}
                    aria-valuemin={MIN}
                    aria-valuemax={MAX}
                    aria-valuenow={widths[i]}
                    aria-valuetext={`${widths[i]} pixels`}
                    tabIndex={0}
                    onKeyDown={(e) => onKeyDown(e, i)}
                    onDoubleClick={() => fitToContent(i)}
                    onPointerDown={(e) => {
                      if (e.button !== 0) return;
                      e.currentTarget.setPointerCapture(e.pointerId);
                      start.current = { x: e.clientX, width: widths[i] };
                      setDragging(i);
                    }}
                    onPointerMove={(e) => {
                      if (dragging === i) resize(i, start.current.width + e.clientX - start.current.x);
                    }}
                    onPointerUp={() => setDragging(-1)}
                    onPointerCancel={() => setDragging(-1)}
                    onLostPointerCapture={() => setDragging(-1)}
                    className="group/handle absolute z-10 top-0 -right-3 h-full w-6 flex justify-center cursor-col-resize touch-none outline-hidden"
                  >
                    <span
                      className={`h-full transition-[width,background-color] duration-150 ${
                        dragging === i
                          ? 'w-0.5 bg-[var(--accent)]'
                          : 'w-px bg-[var(--ring-strong)] group-hover/handle:w-0.5 group-hover/handle:bg-[var(--accent)] group-focus-visible/handle:w-[3px] group-focus-visible/handle:bg-[var(--accent)]'
                      }`}
                    />
                  </span>
                </th>
              ))}
              <td className="bg-[var(--surface-subtle)] border-b border-[var(--ring)]" />
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, i) => (
                  <td key={COLUMNS[i]} className="h-8 pl-3 pr-2 text-[var(--ink-muted)] first:text-[var(--ink)]">
                    <span data-column={i} title={cell} className="block truncate">
                      {cell}
                    </span>
                  </td>
                ))}
                <td />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
