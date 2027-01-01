import { useRef } from 'react';
import { Search, X } from 'lucide-react';

interface ClearableSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  ariaLabel: string;
  className?: string;
  inputClassName?: string;
}

export function ClearableSearchInput({
  value,
  onChange,
  placeholder,
  ariaLabel,
  className = '',
  inputClassName = '',
}: ClearableSearchInputProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div
      className={`relative flex items-center gap-2 px-3 rounded-[10px] bg-[var(--surface-subtle)] focus-within:ring-2 focus-within:ring-[var(--accent)]/40 transition-shadow ${className}`}
    >
      <Search className="w-3.5 h-3.5 text-[var(--ink-subtle)] shrink-0" />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        spellCheck={false}
        className={`w-full min-w-0 bg-transparent text-base sm:text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none ${inputClassName}`}
      />
      {value.length > 0 && (
        <button
          type="button"
          onClick={() => {
            onChange('');
            inputRef.current?.focus();
          }}
          aria-label="Clear search"
          className="w-4 h-4 rounded-full bg-[var(--ink-subtle)]/20 hover:bg-[var(--ink-subtle)]/35 text-[var(--ink)] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
        >
          <X className="w-2.5 h-2.5" strokeWidth={2.5} />
        </button>
      )}
    </div>
  );
}
