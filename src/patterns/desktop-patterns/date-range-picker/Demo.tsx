import { useEffect, useId, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// A day is a whole number of UTC days, so time zones and clock changes cannot shift it.
const DAY_MS = 86_400_000;
const dayOf = (year: number, month: number, date: number) => Date.UTC(year, month, date) / DAY_MS;
const parts = (day: number) => {
  const d = new Date(day * DAY_MS);
  return { year: d.getUTCFullYear(), month: d.getUTCMonth(), date: d.getUTCDate() };
};
const weekday = (day: number) => (day + 4) % 7; // 0 is Sunday
const format = (day: number, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'UTC' }).format(new Date(day * DAY_MS));
const short = (day: number) => format(day, { month: 'short', day: 'numeric' });
const addMonths = (day: number, step: number) => {
  const { year, month, date } = parts(day);
  const lastDate = parts(dayOf(year, month + step + 1, 0)).date;
  return dayOf(year, month + step, Math.min(date, lastDate));
};
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function Demo() {
  const id = useId();
  const [today] = useState(() => {
    const now = new Date();
    return dayOf(now.getFullYear(), now.getMonth(), now.getDate());
  });
  const first = today - parts(today).date + 1;
  const [start, setStart] = useState<number | null>(first + 9);
  const [end, setEnd] = useState<number | null>(first + 13);
  const [cursor, setCursor] = useState(first + 9);
  const [hover, setHover] = useState<number | null>(null);
  const tableRef = useRef<HTMLTableElement | null>(null);
  const moveFocus = useRef(false);

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    tableRef.current?.querySelector<HTMLElement>('td[tabindex="0"]')?.focus();
  }, [cursor]);

  const { year, month } = parts(cursor);
  const monthStart = dayOf(year, month, 1);
  const monthEnd = dayOf(year, month + 1, 0);
  const gridStart = monthStart - weekday(monthStart);

  // While the end is open, preview the range up to the pointer or the keyboard position.
  const tail = end ?? hover ?? cursor;
  const from = start === null ? null : Math.min(start, tail);
  const to = start === null ? null : Math.max(start, tail);

  const pick = (day: number) => {
    setCursor(day);
    setHover(null);
    if (start === null || end !== null) {
      setStart(day);
      setEnd(null);
    } else {
      setStart(Math.min(start, day));
      setEnd(Math.max(start, day));
    }
  };

  const onKeyDown = (e: React.KeyboardEvent, day: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      pick(day);
      return;
    }
    if (e.key === 'Escape' && start !== null && end === null) {
      e.stopPropagation();
      setStart(null);
      return;
    }
    const next = {
      ArrowLeft: day - 1,
      ArrowRight: day + 1,
      ArrowUp: day - 7,
      ArrowDown: day + 7,
      Home: day - weekday(day),
      End: day + 6 - weekday(day),
      PageUp: addMonths(day, e.shiftKey ? -12 : -1),
      PageDown: addMonths(day, e.shiftKey ? 12 : 1),
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    moveFocus.current = next !== day;
    setHover(null);
    setCursor(next);
  };

  const summary =
    start === null ? 'Pick a start date' : end === null ? `${short(start)} to …` : `${short(start)} to ${short(end)}`;
  const nights = start !== null && end !== null ? end - start : 0;
  const navButton =
    'w-6 h-6 rounded-md inline-flex items-center justify-center text-[var(--ink-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)] cursor-pointer';

  return (
    <div className="w-[calc(100%-24px)] max-w-[272px] h-[188px] text-xs">
      <div className="h-[28px] flex items-center gap-0.5">
        <button type="button" aria-label="Previous month" onClick={() => setCursor(addMonths(cursor, -1))} className={navButton}>
          <ChevronLeft aria-hidden="true" className="w-3.5 h-3.5" />
        </button>
        <span id={`${id}-month`} aria-live="polite" className="w-[58px] text-center font-semibold text-[var(--ink)]">
          {format(monthStart, { month: 'short', year: 'numeric' })}
        </span>
        <button type="button" aria-label="Next month" onClick={() => setCursor(addMonths(cursor, 1))} className={navButton}>
          <ChevronRight aria-hidden="true" className="w-3.5 h-3.5" />
        </button>
        <span role="status" className="flex-1 text-right text-[11px] text-[var(--ink-muted)] tabular-nums whitespace-nowrap">
          {summary}
          <span className="sr-only">{nights > 0 ? `, ${nights} ${nights === 1 ? 'night' : 'nights'}` : ''}</span>
        </span>
      </div>
      <table ref={tableRef} role="grid" aria-labelledby={`${id}-month`} className="w-full table-fixed border-separate border-spacing-0">
        <thead>
          <tr>
            {WEEKDAYS.map((name) => (
              <th key={name} scope="col" abbr={name} className="h-4 text-[10px] font-medium text-[var(--ink-subtle)]">
                {name.slice(0, 2)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody onPointerLeave={() => setHover(null)}>
          {Array.from({ length: 6 }, (_, week) => (
            <tr key={week}>
              {Array.from({ length: 7 }, (_, i) => {
                const day = gridStart + week * 7 + i;
                if (day < monthStart || day > monthEnd) return <td key={i} className="h-6" />;
                const inRange = from !== null && to !== null && day >= from && day <= to;
                const isStart = inRange && day === from;
                const isEnd = inRange && day === to;
                const solid = day === start || day === end;
                const role = start === end && solid ? 'start and end of range' : isStart ? 'start of range' : isEnd && end !== null ? 'end of range' : '';
                return (
                  <td
                    key={i}
                    role="gridcell"
                    tabIndex={day === cursor ? 0 : -1}
                    aria-selected={inRange && (end !== null || day === start)}
                    aria-current={day === today ? 'date' : undefined}
                    aria-label={`${format(day, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}${role && `, ${role}`}`}
                    onClick={() => pick(day)}
                    onPointerMove={(e) => e.pointerType === 'mouse' && setHover(day)}
                    onKeyDown={(e) => onKeyDown(e, day)}
                    className={`h-6 p-0 text-center tabular-nums cursor-pointer focus-visible:-outline-offset-2 ${
                      isStart || i === 0 || day === monthStart ? 'rounded-l-md' : ''
                    } ${isEnd || i === 6 || day === monthEnd || !inRange ? 'rounded-r-md' : ''} ${inRange ? '' : 'rounded-l-md'} ${
                      solid
                        ? 'bg-[var(--accent)] text-[var(--on-accent)] font-semibold focus-visible:outline-[var(--on-accent)]'
                        : inRange
                          ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                          : 'text-[var(--ink)] hover:bg-[var(--surface-hover)]'
                    }`}
                  >
                    <span className={day === today ? 'underline underline-offset-2 decoration-2' : ''}>{parts(day).date}</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
