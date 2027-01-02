import { useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';

const COLUMNS = [
  { key: 'customer', label: 'Customer', firstSort: 'ascending' },
  { key: 'status', label: 'Status', firstSort: 'ascending' },
  { key: 'due', label: 'Due', firstSort: 'ascending' },
  { key: 'amount', label: 'Amount', firstSort: 'descending' },
] as const;
type Key = (typeof COLUMNS)[number]['key'];
type Direction = 'ascending' | 'descending';

const ROWS = [
  { customer: 'Alder Bikes', status: 'Paid', due: '2026-03-02', amount: 420 },
  { customer: 'Birch Cafe', status: 'Overdue', due: '2026-02-11', amount: 96 },
  { customer: 'Cedar Print', status: 'Sent', due: '2026-04-20', amount: 1280 },
  { customer: 'Elm Studio', status: 'Paid', due: '2026-01-15', amount: 310 },
  { customer: 'Fir Yoga', status: 'Draft', due: '2026-05-06', amount: 75 },
  { customer: 'Hazel Books', status: 'Sent', due: '2026-04-03', amount: 645 },
  { customer: 'Oak Dental', status: 'Overdue', due: '2026-02-27', amount: 2150 },
];
const date = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export function Demo() {
  const [sort, setSort] = useState<{ key: Key; direction: Direction }>({ key: 'due', direction: 'ascending' });
  const [message, setMessage] = useState('');
  const [edge, setEdge] = useState({ x: false, y: false });

  const rows = [...ROWS].sort((a, b) => {
    const [x, y] = [a[sort.key], b[sort.key]];
    const order = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y));
    return sort.direction === 'ascending' ? order : -order;
  });

  const sortBy = ({ key, label, firstSort }: (typeof COLUMNS)[number]) => {
    const flipped = sort.direction === 'ascending' ? 'descending' : 'ascending';
    const direction: Direction = sort.key === key ? flipped : firstSort;
    setSort({ key, direction });
    setMessage(`Sorted by ${label}, ${direction}`);
  };

  const columnShadow = edge.x ? 'shadow-[1px_0_0_var(--ring-strong),8px_0_10px_-10px_rgba(0,0,0,0.45)]' : '';

  return (
    <div className="w-[calc(100%-20px)] max-w-[330px]">
      <div
        role="region"
        aria-label="Invoices"
        tabIndex={0}
        onScroll={(e) => setEdge({ x: e.currentTarget.scrollLeft > 0, y: e.currentTarget.scrollTop > 0 })}
        className="h-[176px] overflow-auto overscroll-contain demo-scroll scroll-pl-[104px] scroll-pt-8 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)]"
      >
        <table className="w-[400px] table-fixed border-separate border-spacing-0 text-left text-xs">
          <caption className="sr-only">Invoices. Use the column buttons to sort.</caption>
          <colgroup>
            <col className="w-[104px]" />
            <col className="w-[96px]" />
            <col className="w-[96px]" />
            <col className="w-[104px]" />
          </colgroup>
          <thead>
            <tr>
              {COLUMNS.map((column, i) => {
                const on = sort.key === column.key;
                const numeric = column.key === 'amount';
                const Arrow = (on ? sort.direction : column.firstSort) === 'ascending' ? ArrowUp : ArrowDown;
                return (
                  <th
                    key={column.key}
                    scope="col"
                    aria-sort={on ? sort.direction : undefined}
                    className={`sticky top-0 h-8 p-0 bg-[var(--surface-subtle)] font-medium transition-shadow duration-150 ${
                      i === 0 ? `left-0 z-20 ${columnShadow}` : 'z-10'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => sortBy(column)}
                      className={`group/sort w-full h-8 px-3 flex items-center gap-1 focus-visible:-outline-offset-2 cursor-pointer ${
                        numeric ? 'flex-row-reverse' : ''
                      } ${on ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'}`}
                    >
                      {column.label}
                      <Arrow
                        aria-hidden="true"
                        className={`w-3 h-3 ${
                          on
                            ? 'text-[var(--accent-text)]'
                            : 'opacity-0 group-hover/sort:opacity-100 group-focus-visible/sort:opacity-100'
                        }`}
                      />
                    </button>
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-px ${edge.y ? 'bg-[var(--ring-strong)]' : 'bg-[var(--ring)]'}`}
                    />
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.customer} className="text-[var(--ink-muted)]">
                <th
                  scope="row"
                  className={`sticky left-0 z-[5] h-8 px-3 bg-[var(--surface)] font-medium text-[var(--ink)] whitespace-nowrap transition-shadow duration-150 ${columnShadow}`}
                >
                  {row.customer}
                </th>
                <td className="px-3">{row.status}</td>
                <td className="px-3 tabular-nums">{date.format(new Date(row.due))}</td>
                <td className="px-3 text-right tabular-nums text-[var(--ink)]">{money.format(row.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <span role="status" className="sr-only">
        {message}
      </span>
    </div>
  );
}
