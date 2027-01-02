import { useState } from 'react';

const ROWS = [
  { name: 'Oak Dental', due: 1240.5, paid: 1240.5 },
  { name: 'Birch Cafe', due: 98, paid: 0 },
  { name: 'Elm Studio', due: 11730.25, paid: null },
];
const money = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 2 });

/** One table with careless and with careful number formatting. */
export function TablesWidget() {
  const [careful, setCareful] = useState(true);
  const number = careful ? 'text-right tabular-nums' : 'text-left';
  const show = (n: number | null) => (careful ? (n === null ? 'Not billed yet' : money(n)) : n === null ? '0' : String(n));

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3.5">
      <label className="flex items-center gap-2 text-[12px] text-[var(--ink)] cursor-pointer">
        <input type="checkbox" checked={careful} onChange={(e) => setCareful(e.target.checked)} className="w-4 h-4 accent-[var(--accent)]" />
        Align and format the numbers
      </label>
      <div className="max-w-lg overflow-x-auto rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]" role="region" aria-label="Invoices" tabIndex={0}>
        <table className="w-full text-[12.5px] text-[var(--ink)]">
          <thead>
            <tr className="border-b border-[var(--ring-strong)] text-[var(--ink-muted)]">
              <th scope="col" className="px-3.5 py-2 text-left font-medium">Customer</th>
              <th scope="col" className={`px-3.5 py-2 font-medium ${careful ? 'text-right' : 'text-left'}`}>Due{careful ? ' (USD)' : ''}</th>
              <th scope="col" className={`px-3.5 py-2 font-medium ${careful ? 'text-right' : 'text-left'}`}>Paid{careful ? ' (USD)' : ''}</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.name} className="border-b border-[var(--ring)] last:border-0">
                <th scope="row" className="px-3.5 py-2 text-left font-medium whitespace-nowrap">{row.name}</th>
                <td className={`px-3.5 py-2 ${number}`}>{show(row.due)}</td>
                <td className={`px-3.5 py-2 whitespace-nowrap ${number} ${careful && row.paid === null ? 'text-[var(--ink-muted)]' : ''}`}>{show(row.paid)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[12px] text-[var(--ink-muted)]">
        {careful
          ? 'The decimal points line up, so the largest amount is easy to find. A missing value says why it is missing.'
          : 'Digits do not line up, and Elm Studio looks as if it paid nothing.'}
      </p>
    </div>
  );
}
