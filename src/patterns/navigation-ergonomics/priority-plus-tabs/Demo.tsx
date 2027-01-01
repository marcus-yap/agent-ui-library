import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { DemoWidthFrame } from '../../DemoWidthFrame';

const TABS = ['Overview', 'Files', 'Activity', 'Members', 'Billing', 'Settings'];
const TAB_CLASS = 'h-8 px-2.5 shrink-0 text-xs font-medium whitespace-nowrap';

export function Demo() {
  const id = useId();
  const [active, setActive] = useState('Overview');
  const [fitCount, setFitCount] = useState(TABS.length);
  const [open, setOpen] = useState(false);
  const rowRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<HTMLDivElement | null>(null);
  const moreRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const focusTab = useRef(false);

  // Keep the order fixed, but give the last visible slot to the active tab when it would be hidden.
  let visible = TABS.slice(0, fitCount);
  if (!visible.includes(active)) visible = [...visible.slice(0, -1), active];
  const overflow = TABS.filter((tab) => !visible.includes(tab));

  useLayoutEffect(() => {
    const row = rowRef.current;
    const measure = measureRef.current;
    if (!row || !measure) return;
    const fit = () => {
      const widths = Array.from(measure.children, (el) => (el as HTMLElement).offsetWidth);
      const more = widths.pop()!;
      const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);
      const activeIndex = TABS.indexOf(active);
      let count = widths.length;
      if (sum(widths) > row.clientWidth) {
        const needed = (n: number) =>
          more + (activeIndex < n ? sum(widths.slice(0, n)) : sum(widths.slice(0, n - 1)) + widths[activeIndex]);
        do count -= 1;
        while (count > 1 && needed(count) > row.clientWidth);
      }
      setFitCount(count);
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(row);
    return () => observer.disconnect();
  }, [active]);

  useEffect(() => {
    if (!focusTab.current) return;
    focusTab.current = false;
    rowRef.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus();
  }, [active, fitCount]);

  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!menuRef.current?.contains(target) && !moreRef.current?.contains(target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  useEffect(() => {
    if (overflow.length === 0) setOpen(false);
  }, [overflow.length]);

  const select = (tab: string) => {
    focusTab.current = true;
    setActive(tab);
    setOpen(false);
  };

  const onTabKey = (e: React.KeyboardEvent) => {
    const at = visible.indexOf(active);
    const last = visible.length - 1;
    const next = { ArrowRight: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    if (next !== at) select(visible[next]);
  };

  const onMenuKey = (e: React.KeyboardEvent) => {
    const items = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
    const at = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'Escape') {
      e.stopPropagation();
      setOpen(false);
      moreRef.current?.focus();
    } else if (e.key === 'Tab') {
      setOpen(false);
    } else if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
      e.preventDefault();
      const to = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: -1 }[e.key]!;
      items[(to + items.length) % items.length]?.focus();
    }
  };

  return (
    <DemoWidthFrame min={150} initial={80}>
      <div className="h-[138px] flex flex-col rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
        <div ref={rowRef} className="relative mx-1.5 flex border-b border-[var(--ring)]">
          <div role="tablist" aria-label="Project sections" onKeyDown={onTabKey} className="flex min-w-0">
            {visible.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                id={`${id}-${tab}`}
                aria-selected={tab === active}
                aria-controls={`${id}-panel`}
                tabIndex={tab === active ? 0 : -1}
                onClick={() => select(tab)}
                className={`${TAB_CLASS} -mb-px border-b-2 transition-colors duration-150 focus-visible:-outline-offset-2 rounded-t-md cursor-pointer ${
                  tab === active
                    ? 'border-[var(--accent)] text-[var(--ink)]'
                    : 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          {overflow.length > 0 && (
            <div className="relative shrink-0">
              <button
                ref={moreRef}
                type="button"
                aria-haspopup="menu"
                aria-expanded={open}
                aria-controls={`${id}-menu`}
                onClick={() => setOpen((o) => !o)}
                onKeyDown={(e) => {
                  if (e.key !== 'ArrowDown') return;
                  e.preventDefault();
                  setOpen(true);
                }}
                className={`${TAB_CLASS} inline-flex items-center gap-1 rounded-md text-[var(--ink-muted)] hover:text-[var(--ink)] focus-visible:-outline-offset-2 cursor-pointer`}
              >
                More
                <ChevronDown aria-hidden="true" className="w-3 h-3" />
              </button>
              {open && (
                <div
                  ref={menuRef}
                  id={`${id}-menu`}
                  role="menu"
                  aria-label="More sections"
                  onKeyDown={onMenuKey}
                  className="absolute z-10 right-0 top-full mt-1 w-24 max-h-[130px] overflow-y-auto demo-scroll p-1 rounded-lg bg-[var(--surface-elevated)] shadow-[0_0_0_1px_var(--ring-strong),0_10px_22px_-12px_rgba(0,0,0,0.35)] demo-fade-in"
                >
                  {overflow.map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      role="menuitem"
                      tabIndex={-1}
                      onClick={() => select(tab)}
                      className="w-full h-6 px-2 rounded-md text-left text-xs text-[var(--ink)] hover:bg-[var(--surface-subtle)] focus:bg-[var(--surface-subtle)] focus-visible:-outline-offset-2 cursor-pointer"
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
          <div ref={measureRef} aria-hidden="true" className="absolute invisible h-0 overflow-hidden flex">
            {TABS.map((tab) => (
              <span key={tab} className={TAB_CLASS}>
                {tab}
              </span>
            ))}
            <span className={`${TAB_CLASS} inline-flex items-center gap-1`}>
              More
              <ChevronDown className="w-3 h-3" />
            </span>
          </div>
        </div>
        <div
          role="tabpanel"
          id={`${id}-panel`}
          aria-labelledby={`${id}-${active}`}
          tabIndex={0}
          className="flex-1 m-1 p-2 rounded-lg text-[11.5px] leading-snug text-[var(--ink-muted)]"
        >
          {active} content.
          {overflow.length > 0 && ` ${overflow.length} more ${overflow.length === 1 ? 'section is' : 'sections are'} in the menu.`}
        </div>
      </div>
    </DemoWidthFrame>
  );
}
