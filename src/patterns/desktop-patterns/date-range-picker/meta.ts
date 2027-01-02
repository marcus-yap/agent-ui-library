import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'date-range-picker',
  title: 'Date range picker',
  category: 'desktop-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Two clicks set a start and an end, with a live preview between them. Arrow keys reach every day.',
  whenToUse: 'Hotel stays, report periods, leave requests, and any filter with a start and an end date.',
  prompt: 'Build a date range picker as a month grid. The first click sets the start. Until the second click, preview the range up to the day under the pointer or the focused day. The second click sets the end. If it is before the start, swap the two. A third click starts a new range. Show the result as text ("Mar 10 to Mar 14") in a role="status" element. Use a table with role="grid" and cells with role="gridcell", and keep only one day in the tab order. Keys: Left and Right move one day, Up and Down one week, Home and End go to the start and end of the week, PageUp and PageDown change the month, and Shift+PageUp and Shift+PageDown change the year. Moving past the last day shows the next month. Enter or Space picks the day. Escape cancels a range that is not finished. Name each cell with the full date ("Tuesday, March 10, 2026") and add "start of range" or "end of range". Set aria-selected on the days in the range and aria-current="date" on today. Always draw six week rows, so the height does not change between months. Fill the two ends with the accent color and tint the days between them. Store plain dates without a time or a time zone.',
  timingSpec: '0ms preview · 6 fixed week rows · 24px minimum cells',
  interactionHint: 'Pick two days, or use the arrow keys',
  touchHint: 'Tap two days',
  dos: [
    'Also offer two text inputs, so people can type or paste a date.',
    'Start the week on the day that the locale uses.',
    'Add presets such as "Last 7 days" for report filters.',
  ],
  donts: [
    'Do not reject an end date that is before the start. Swap them.',
    'Do not store the dates as local midnight. They shift by a day in other time zones.',
    'Do not use a calendar for a birthday. Typing is much faster.',
  ],
  codeSnippet: `import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

// Dates are whole UTC days, so time zones and clock changes cannot shift them.
const DAY = 86_400_000;
export const toDay = (year: number, month: number, date: number) => Date.UTC(year, month, date) / DAY;
const read = (day: number) => {
  const d = new Date(day * DAY);
  return { year: d.getUTCFullYear(), month: d.getUTCMonth(), date: d.getUTCDate() };
};
const weekday = (day: number) => (((day + 4) % 7) + 7) % 7; // 0 is Sunday
const addMonths = (day: number, n: number) => {
  const { year, month, date } = read(day);
  return toDay(year, month + n, Math.min(date, read(toDay(year, month + n + 1, 0)).date));
};
const format = (day: number, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(undefined, { ...options, timeZone: 'UTC' }).format(day * DAY);

export type Range = { start: number | null; end: number | null };
type Props = { value: Range; onChange: (range: Range) => void; initialDay: number };

export function DateRangeGrid({ value: { start, end }, onChange, initialDay }: Props) {
  const [cursor, setCursor] = useState(initialDay); // the one day in the tab order
  const [hover, setHover] = useState<number | null>(null);
  const grid = useRef<HTMLTableElement>(null);
  const byKeyboard = useRef(false);

  useEffect(() => {
    if (byKeyboard.current) grid.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
    byKeyboard.current = false;
  }, [cursor]);

  const { year, month } = read(cursor);
  const first = toDay(year, month, 1);
  const last = toDay(year, month + 1, 0);
  const tail = end ?? hover ?? cursor; // preview the range until the end is chosen

  const pick = (day: number) => {
    setCursor(day);
    setHover(null);
    if (start === null || end !== null) onChange({ start: day, end: null });
    else onChange({ start: Math.min(start, day), end: Math.max(start, day) });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); return pick(cursor); }
    if (e.key === 'Escape' && start !== null && end === null) { e.stopPropagation(); return onChange({ start: null, end: null }); }
    const months = e.shiftKey ? 12 : 1;
    const next = {
      ArrowLeft: cursor - 1, ArrowRight: cursor + 1, ArrowUp: cursor - 7, ArrowDown: cursor + 7,
      Home: cursor - weekday(cursor), End: cursor + 6 - weekday(cursor),
      PageUp: addMonths(cursor, -months), PageDown: addMonths(cursor, months),
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    byKeyboard.current = next !== cursor;
    setHover(null);
    setCursor(next);
  };

  const gridStart = first - weekday(first);
  return (
    <div className="date-range">
      <button type="button" aria-label="Previous month" onClick={() => setCursor(addMonths(cursor, -1))}>‹</button>
      <span id="range-month" aria-live="polite">{format(first, { month: 'long', year: 'numeric' })}</span>
      <button type="button" aria-label="Next month" onClick={() => setCursor(addMonths(cursor, 1))}>›</button>
      <table ref={grid} role="grid" aria-labelledby="range-month" onKeyDown={onKeyDown}>
        <thead>
          <tr>{Array.from({ length: 7 }, (_, i) => <th key={i} scope="col" abbr={format(gridStart + i, { weekday: 'long' })}>{format(gridStart + i, { weekday: 'short' })}</th>)}</tr>
        </thead>
        <tbody onPointerLeave={() => setHover(null)}>
          {Array.from({ length: 6 }, (_, week) => (
            <tr key={week}>
              {Array.from({ length: 7 }, (_, i) => {
                const day = gridStart + week * 7 + i;
                if (day < first || day > last) return <td key={i} />;
                const inRange = start !== null && day >= Math.min(start, tail) && day <= Math.max(start, tail);
                return (
                  <td key={i} role="gridcell" tabIndex={day === cursor ? 0 : -1} aria-selected={inRange}
                    aria-label={format(day, { dateStyle: 'full' })} data-edge={day === start || day === end}
                    onClick={() => pick(day)} onPointerMove={(e) => e.pointerType === 'mouse' && setHover(day)}>
                    {read(day).date}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}`,
  tags: ['date', 'calendar', 'range', 'picker', 'keyboard', 'forms', 'booking'],
  platforms: ['web', 'desktop', 'mobile'],
  useCases: ['saas-dashboard', 'forms-checkout', 'desktop-tool'],
  whyItWorks:
    'A range is one idea, so it should take one calendar, not two separate fields. The live preview shows the length and the weekdays before the person commits to the second click.',
  implementationGuide:
    'Web: no native input takes a range. Calculate with whole UTC days or Temporal.PlainDate, and format with Intl.DateTimeFormat. Read the first weekday from Intl.Locale where it is available. iOS: MultiDatePicker, or two compact DatePickers. Android: Material 3 DateRangePicker.',
  accessibilityNotes:
    'Follow the ARIA date grid pattern with a roving tabindex. Announce the month when it changes with aria-live="polite". Show the ends with a solid fill and bold text, not only with a different tint. Cells need at least 24px on desktop and 44px on touch screens.',
  realWorldExamples: ['Airbnb', 'Google Flights'],
};
