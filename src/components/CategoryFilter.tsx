interface CategoryFilterProps<Id extends string> {
  categories: readonly { id: Id; label: string; description?: string }[];
  /** Every entry of the view. Each button shows how many of them it selects. */
  entries: readonly { category: string }[];
  value: 'all' | Id;
  onChange: (next: 'all' | Id) => void;
}

const BUTTON = 'px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer';
const ACTIVE = 'bg-[var(--ink)] text-[var(--bg)]';

function withCounts<Id extends string>({ categories, entries }: Pick<CategoryFilterProps<Id>, 'categories' | 'entries'>) {
  const all: { id: 'all' | Id; label: string; description?: string; count: number } = {
    id: 'all',
    label: 'All',
    count: entries.length,
  };
  return [all, ...categories.map((c) => ({ ...c, count: entries.filter((e) => e.category === c.id).length }))];
}

/** One row of categories that scrolls sideways on narrow screens. */
export function CategoryStrip<Id extends string>({ value, onChange, ...rest }: CategoryFilterProps<Id>) {
  return (
    <div className="overflow-x-auto demo-no-scrollbar pb-1">
      <div className="flex items-center gap-1.5 min-w-max">
        {withCounts(rest).map((c) => {
          const active = value === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onChange(c.id)}
              className={`${BUTTON} whitespace-nowrap shrink-0 ${
                active
                  ? ACTIVE
                  : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {c.label}{' '}
              <span className={`text-[11px] tabular-nums ml-0.5 ${active ? 'opacity-75' : 'text-[var(--ink-subtle)]'}`}>
                {c.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Categories that wrap onto more rows. */
export function CategoryGroup<Id extends string>({
  ariaLabel,
  value,
  onChange,
  ...rest
}: CategoryFilterProps<Id> & { ariaLabel: string }) {
  return (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label={ariaLabel}>
      {withCounts(rest).map((c) => (
        <button
          key={c.id}
          type="button"
          title={c.description}
          onClick={() => onChange(c.id)}
          className={`${BUTTON} ${
            value === c.id ? ACTIVE : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          {c.label} <span className="opacity-70 tabular-nums ml-1">{c.count}</span>
        </button>
      ))}
    </div>
  );
}
