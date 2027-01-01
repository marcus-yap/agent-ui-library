import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';

export function Demo() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  return (
    <div
      className="relative h-10 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-center overflow-hidden transition-[width] duration-260 ease-out"
      style={{ width: open ? 220 : 40 }}
    >
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open search"
        className="w-10 h-10 shrink-0 flex items-center justify-center text-[var(--ink)] cursor-pointer"
      >
        <Search className="w-4 h-4" />
      </button>
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setValue('');
            setOpen(false);
          }
        }}
        onBlur={() => {
          if (!value) setOpen(false);
        }}
        placeholder="Search patterns..."
        tabIndex={open ? 0 : -1}
        className={`w-full pr-8 bg-transparent text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none transition-opacity duration-150 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {open && (
        <button
          type="button"
          aria-label="Clear search"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            setValue('');
            setOpen(false);
          }}
          className="absolute right-2 w-5 h-5 rounded-full hover:bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--ink-muted)] cursor-pointer"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </div>
  );
}
