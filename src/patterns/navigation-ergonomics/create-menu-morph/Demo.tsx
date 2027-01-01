import { useEffect, useRef, useState } from 'react';
import { FileText, Folder, LayoutGrid, Plus, Table2 } from 'lucide-react';
import { DemoModeToggle } from '../../DemoModeToggle';

const CREATE_ITEMS = [
  { id: 'doc', label: 'Document', Icon: FileText },
  { id: 'sheet', label: 'Spreadsheet', Icon: Table2 },
  { id: 'board', label: 'Board', Icon: LayoutGrid },
  { id: 'folder', label: 'Folder', Icon: Folder },
] as const;

export function Demo() {
  const [crafted, setCrafted] = useState(true);
  const [open, setOpen] = useState(false);
  const [lastCreated, setLastCreated] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const statusTimerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (statusTimerRef.current !== null) clearTimeout(statusTimerRef.current);
  }, []);

  const closeMenu = () => {
    setOpen(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const handleSelect = (label: string) => {
    setLastCreated(`Created ${label}`);
    if (statusTimerRef.current !== null) clearTimeout(statusTimerRef.current);
    statusTimerRef.current = window.setTimeout(() => setLastCreated(null), 1600);
    closeMenu();
  };

  return (
    <div
      className="flex flex-col items-center gap-1.5"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          e.stopPropagation();
          closeMenu();
        }
      }}
    >
      <div className="flex items-center gap-2">
        <DemoModeToggle
          crafted={crafted}
          onChange={setCrafted}
          craftedLabel="Morph"
          naiveLabel="Pop"
        />
        {lastCreated && (
          <span role="status" className="text-[10px] font-medium text-[var(--accent-text)] whitespace-nowrap">
            {lastCreated}
          </span>
        )}
      </div>
      <div className="relative h-[134px] w-[220px] flex items-start justify-center pt-0.5">
        <div
          data-open={open}
          className={`relative overflow-hidden ${
            crafted
              ? 'transition-[width,height,border-radius,background-color,box-shadow] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'
              : 'transition-none'
          } ${
            open
              ? 'w-[216px] h-[132px] rounded-2xl bg-[var(--surface)] text-[var(--ink)] shadow-[0_0_0_1px_var(--ring-strong),0_12px_28px_-12px_rgba(0,0,0,0.28)]'
              : 'w-[104px] h-[34px] rounded-full bg-[var(--ink)] text-[var(--bg)] shadow-[0_2px_8px_-2px_rgba(0,0,0,0.24)]'
          }`}
        >
          <button
            ref={triggerRef}
            type="button"
            aria-expanded={open}
            aria-haspopup="menu"
            onClick={() => (open ? closeMenu() : setOpen(true))}
            className={`w-full flex items-center px-3 cursor-pointer ${
              open ? 'h-8 justify-between border-b border-[var(--ring)] text-[var(--ink)]' : 'h-[34px] justify-center gap-1.5 text-[var(--bg)]'
            }`}
          >
            <span className="text-[11px] font-semibold whitespace-nowrap">Create</span>
            <Plus
              className={`w-3.5 h-3.5 shrink-0 ${
                crafted ? 'transition-transform duration-200 motion-reduce:transition-none' : ''
              } ${open ? 'rotate-45 text-[var(--ink-muted)]' : 'rotate-0'}`}
            />
          </button>
          <div
            role="menu"
            aria-label="Create new item"
            className={`p-1 space-y-0.5 ${
              crafted ? 'transition-opacity duration-150 delay-75 motion-reduce:transition-none' : ''
            } ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
          >
            {CREATE_ITEMS.map(({ id, label, Icon }, idx) => (
              <button
                key={id}
                type="button"
                role="menuitem"
                tabIndex={open ? 0 : -1}
                onClick={() => handleSelect(label)}
                style={crafted ? { transitionDelay: open ? `${idx * 25}ms` : '0ms' } : undefined}
                className={`w-full h-[21px] px-2 rounded-lg flex items-center gap-2 text-left text-[10.5px] font-medium text-[var(--ink)] hover:bg-[var(--surface-subtle)] cursor-pointer ${
                  crafted ? 'transition-[opacity,transform,background-color] duration-150 motion-reduce:transition-none' : ''
                } ${open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'}`}
              >
                <Icon className="w-3 h-3 text-[var(--ink-muted)] shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
