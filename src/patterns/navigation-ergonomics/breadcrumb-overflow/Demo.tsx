import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { ChevronRight, Ellipsis } from 'lucide-react';
import { DemoWidthFrame } from '../../DemoWidthFrame';

const PATH = ['Files', 'Clients', 'Northwind', 'Brand', 'Icon set'];
const ELLIPSIS_WIDTH = 24 + 16;

const Separator = () => (
  <ChevronRight aria-hidden="true" className="w-3 h-3 mx-0.5 shrink-0 text-[var(--ink-subtle)]" />
);

export function Demo() {
  const id = useId();
  const [depth, setDepth] = useState(PATH.length);
  const [hiddenCount, setHiddenCount] = useState(0);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const measureRef = useRef<HTMLDivElement | null>(null);
  const moreRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const path = PATH.slice(0, depth);
  const hidden = path.slice(1, 1 + hiddenCount);

  // Hide levels after the first one until the rest fits. The first and the current level always stay.
  useLayoutEffect(() => {
    const nav = navRef.current;
    const measure = measureRef.current;
    if (!nav || !measure) return;
    const fit = () => {
      const widths = Array.from(measure.children, (el) => (el as HTMLElement).offsetWidth);
      let used = widths.reduce((sum, w) => sum + w, 0);
      let hide = 0;
      while (used + (hide > 0 ? ELLIPSIS_WIDTH : 0) > nav.clientWidth && hide < widths.length - 2) {
        hide += 1;
        used -= widths[hide];
      }
      setHiddenCount(hide);
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [depth]);

  useEffect(() => {
    if (hiddenCount === 0) setOpen(false);
  }, [hiddenCount]);

  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector('a')?.focus();
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!menuRef.current?.contains(target) && !moreRef.current?.contains(target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const link = (label: string, className: string) => (
    <a
      href={`#${label.toLowerCase().replace(' ', '-')}`}
      onClick={(e) => {
        e.preventDefault();
        setDepth(PATH.indexOf(label) + 1);
        setOpen(false);
        navRef.current?.focus();
      }}
      className={`text-xs text-[var(--ink-muted)] hover:text-[var(--ink)] hover:underline underline-offset-2 ${className}`}
    >
      {label}
    </a>
  );

  return (
    <DemoWidthFrame min={130} initial={60}>
      <div className="h-[132px] flex flex-col rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
        <nav
          ref={navRef}
          aria-label="Breadcrumb"
          tabIndex={-1}
          className="relative mx-2 h-9 flex items-center border-b border-[var(--ring)] outline-hidden"
        >
          <ol className="w-full min-w-0 flex items-center">
            {path.map((label, i) => {
              if (i >= 1 && i <= hiddenCount) {
                if (i > 1) return null;
                return (
                  <li key="more" className="relative shrink-0 flex items-center">
                    <button
                      ref={moreRef}
                      type="button"
                      aria-label={`Show ${hiddenCount} hidden ${hiddenCount === 1 ? 'level' : 'levels'}`}
                      aria-expanded={open}
                      aria-controls={`${id}-menu`}
                      onClick={() => setOpen((o) => !o)}
                      className="w-6 h-6 rounded-md inline-flex items-center justify-center text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)] focus-visible:-outline-offset-2 cursor-pointer"
                    >
                      <Ellipsis aria-hidden="true" className="w-3.5 h-3.5" />
                    </button>
                    <Separator />
                    <div
                      ref={menuRef}
                      id={`${id}-menu`}
                      hidden={!open}
                      onKeyDown={(e) => {
                        if (e.key !== 'Escape') return;
                        e.stopPropagation();
                        setOpen(false);
                        moreRef.current?.focus();
                      }}
                      onBlur={(e) => {
                        const next = e.relatedTarget;
                        if (next && !e.currentTarget.contains(next) && next !== moreRef.current) setOpen(false);
                      }}
                      className="absolute z-10 left-0 top-full mt-1 w-28 p-1 rounded-lg bg-[var(--surface-elevated)] shadow-[0_0_0_1px_var(--ring-strong),0_10px_22px_-12px_rgba(0,0,0,0.35)] demo-fade-in"
                    >
                      <ul>
                        {hidden.map((name) => (
                          <li key={name}>
                            {link(name, 'h-6 px-2 rounded-md flex items-center hover:bg-[var(--surface-subtle)] focus-visible:-outline-offset-2')}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              }
              const current = i === path.length - 1;
              return (
                <li key={label} className={`flex items-center ${current ? 'min-w-0' : 'shrink-0'}`}>
                  {current ? (
                    <span aria-current="page" title={label} className="truncate text-xs font-medium text-[var(--ink)]">
                      {label}
                    </span>
                  ) : (
                    <>
                      {link(label, 'h-6 min-w-6 inline-flex items-center rounded-sm')}
                      <Separator />
                    </>
                  )}
                </li>
              );
            })}
          </ol>
          <div ref={measureRef} aria-hidden="true" className="absolute invisible h-0 overflow-hidden flex text-xs whitespace-nowrap">
            {path.map((label, i) => (
              <span key={label} className={`shrink-0 flex items-center ${i === path.length - 1 ? 'font-medium' : ''}`}>
                {label}
                {i < path.length - 1 && <Separator />}
              </span>
            ))}
          </div>
        </nav>
        <div className="flex-1 min-h-0 p-2.5 flex flex-col items-start justify-between">
          <p className="text-[11.5px] leading-snug text-[var(--ink-muted)]">You are in {path[path.length - 1]}.</p>
          {depth < PATH.length && (
            <button
              type="button"
              onClick={() => {
                setDepth(PATH.length);
                navRef.current?.focus();
              }}
              className="h-6 px-2 rounded-md bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[11px] font-medium text-[var(--ink)] cursor-pointer"
            >
              Open {PATH[PATH.length - 1]}
            </button>
          )}
        </div>
      </div>
    </DemoWidthFrame>
  );
}
