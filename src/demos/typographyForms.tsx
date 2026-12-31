import { useEffect, useRef, useState } from 'react';
import { Check, Play } from 'lucide-react';

function TabularNumbersDemo() {
  const [ms, setMs] = useState(12480);
  useEffect(() => {
    const id = window.setInterval(() => setMs((v) => (v + 137) % 99999), 140);
    return () => clearInterval(id);
  }, []);
  const formatted = (ms / 1000).toFixed(2);
  return (
    <div className="w-56 space-y-2">
      <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
        <span className="text-[11px] text-[var(--ink-muted)]">Proportional</span>
        <span className="text-sm font-semibold text-[var(--ink)]" style={{ fontVariantNumeric: 'proportional-nums' }}>
          ${formatted}1
        </span>
      </div>
      <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--accent)]">
        <span className="text-[11px] text-[var(--accent)] font-medium">Tabular</span>
        <span className="text-sm font-semibold text-[var(--ink)] tabular-nums">
          ${formatted}1
        </span>
      </div>
    </div>
  );
}

function BalancedHeadlinesDemo() {
  const [width, setWidth] = useState(195);
  return (
    <div className="w-56 flex flex-col items-center gap-2.5">
      <div className="flex flex-col gap-2 items-center w-full">
        <div style={{ width }} className="px-2 py-1.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
          <div className="text-[9px] text-[var(--ink-subtle)]">Default</div>
          <div className="text-xs font-semibold leading-snug text-[var(--ink)]" style={{ textWrap: 'wrap' }}>
            Ship calm interfaces faster
          </div>
        </div>
        <div style={{ width }} className="px-2 py-1.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--accent)]">
          <div className="text-[9px] text-[var(--accent)] font-medium">text-wrap: balance</div>
          <div className="text-xs font-semibold leading-snug text-[var(--ink)] text-balance">
            Ship calm interfaces faster
          </div>
        </div>
      </div>
      <input
        type="range"
        min={130}
        max={220}
        value={width}
        onChange={(e) => setWidth(Number(e.target.value))}
        aria-label="Headline container width"
        className="w-full accent-[var(--accent)] cursor-pointer"
      />
    </div>
  );
}

function ContinuousCornersDemo() {
  const [smooth, setSmooth] = useState(true);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="relative w-24 h-24 flex items-center justify-center">
        {smooth ? (
          <svg viewBox="0 0 100 100" className="w-24 h-24 drop-shadow-sm" aria-label="Continuous squircle corner">
            <path
              d="M50,4 C80,4 96,20 96,50 C96,80 80,96 50,96 C20,96 4,80 4,50 C4,20 20,4 50,4 Z"
              fill="var(--accent)"
            />
          </svg>
        ) : (
          <div className="w-[88px] h-[88px] rounded-[24px] bg-zinc-700 dark:bg-zinc-300 shadow-sm" />
        )}
      </div>
      <button
        type="button"
        onClick={() => setSmooth((s) => !s)}
        className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink)] cursor-pointer"
      >
        {smooth ? 'Continuous (squircle)' : 'Standard border-radius'}
      </button>
    </div>
  );
}

function OneTimeCodeAutofillDemo() {
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const full = digits.join('');

  const handleChange = (i: number, val: string) => {
    const clean = val.replace(/\D/g, '');
    if (clean.length > 1) {
      const next = clean.slice(0, 6).split('');
      setDigits(Array.from({ length: 6 }, (_, idx) => next[idx] ?? ''));
      refs.current[Math.min(5, next.length)]?.focus();
      return;
    }
    setDigits((prev) => prev.map((d, idx) => (idx === i ? clean : d)));
    if (clean && i < 5) refs.current[i + 1]?.focus();
  };

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="flex gap-1.5">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
            maxLength={6}
            value={d}
            aria-label={`Digit ${i + 1}`}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' && !d && i > 0) refs.current[i - 1]?.focus();
            }}
            className="w-8 h-9 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-center text-sm font-semibold tabular-nums text-[var(--ink)] outline-none focus:shadow-[0_0_0_2px_var(--accent)]"
          />
        ))}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setDigits('482910'.split(''))}
          className="text-[11px] font-medium text-[var(--accent)] cursor-pointer hover:underline"
        >
          Paste 482910
        </button>
        {full.length === 6 && (
          <span className="inline-flex items-center gap-0.5 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
            <Check className="w-3 h-3" /> Verified
          </span>
        )}
      </div>
    </div>
  );
}

function IdempotencyKeysDemo() {
  const [safe, setSafe] = useState(true);
  const [charges, setCharges] = useState(0);
  const seenKeys = useRef(new Set<string>());
  const currentKey = useRef('key-01');

  const pay = () => {
    if (safe) {
      if (!seenKeys.current.has(currentKey.current)) {
        seenKeys.current.add(currentKey.current);
        setCharges((c) => c + 1);
      }
    } else {
      setCharges((c) => c + 1);
    }
  };

  const reset = () => {
    setCharges(0);
    seenKeys.current.clear();
    currentKey.current = `key-${Math.floor(Math.random() * 90 + 10)}`;
  };

  return (
    <div className="w-56 flex flex-col items-center gap-2.5">
      <div className="inline-flex rounded-full p-0.5 bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[11px] font-medium">
        <button
          type="button"
          onClick={() => { setSafe(true); reset(); }}
          className={`px-2.5 py-0.5 rounded-full cursor-pointer ${safe ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)]'}`}
        >
          Idempotent
        </button>
        <button
          type="button"
          onClick={() => { setSafe(false); reset(); }}
          className={`px-2.5 py-0.5 rounded-full cursor-pointer ${!safe ? 'bg-red-600 text-white' : 'text-[var(--ink-muted)]'}`}
        >
          Unsafe
        </button>
      </div>
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={pay}
          className="px-4 py-1.5 rounded-lg bg-[var(--accent)] text-white text-xs font-medium active:scale-95 transition cursor-pointer"
        >
          Pay $24 (click 2×)
        </button>
      </div>
      <div className="text-[11px] tabular-nums text-[var(--ink-muted)]">
        Charges created:{' '}
        <span className={charges > 1 ? 'text-red-600 dark:text-red-400 font-semibold' : 'text-[var(--ink)] font-semibold'}>
          {charges}
        </span>{' '}
        {charges > 0 && (
          <button type="button" onClick={reset} className="ml-1 underline cursor-pointer">
            Reset
          </button>
        )}
      </div>
    </div>
  );
}

function ConcentricBorderRadiiDemo() {
  const [pad, setPad] = useState(12);
  const [matched, setMatched] = useState(true);
  const innerR = 10;
  const outerR = matched ? innerR + pad : innerR;

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div
        className="bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] transition-all"
        style={{ padding: pad, borderRadius: outerR }}
      >
        <div
          className="w-36 h-12 bg-[var(--accent-soft)] shadow-[inset_0_0_0_1px_rgba(37,99,235,0.3)] flex items-center justify-center text-[11px] font-medium text-[var(--accent)] tabular-nums"
          style={{ borderRadius: innerR }}
        >
          outer {outerR}px · inner {innerR}px
        </div>
      </div>
      <div className="flex items-center gap-2 w-52">
        <input
          type="range"
          min={4}
          max={20}
          value={pad}
          onChange={(e) => setPad(Number(e.target.value))}
          aria-label="Outer padding"
          className="flex-1 accent-[var(--accent)] cursor-pointer"
        />
        <button
          type="button"
          onClick={() => setMatched((m) => !m)}
          className="text-[11px] font-medium text-[var(--accent)] shrink-0 cursor-pointer"
        >
          {matched ? 'Concentric' : 'Equal'}
        </button>
      </div>
    </div>
  );
}

function OpticalIconAlignmentDemo() {
  const [optical, setOptical] = useState(true);
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-16 h-16 rounded-full bg-[var(--ink)] text-[var(--bg)] flex items-center justify-center">
        <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px bg-red-400/50" />
        <Play
          className="w-7 h-7 fill-current transition-transform duration-200"
          style={{ transform: optical ? 'translateX(2.5px)' : 'translateX(0px)' }}
        />
      </div>
      <button
        type="button"
        onClick={() => setOptical((o) => !o)}
        className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink)] cursor-pointer"
      >
        {optical ? 'Optical (+2.5px)' : 'Geometric (0px)'}
      </button>
    </div>
  );
}

function HairlineTranslucentBordersDemo() {
  const [translucent, setTranslucent] = useState(true);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="p-3 rounded-xl bg-gradient-to-br from-blue-50 to-zinc-100 dark:from-zinc-900 dark:to-blue-950/40 flex gap-2.5">
        <div
          className={`w-24 h-16 rounded-lg bg-[var(--surface)] p-2.5 flex flex-col justify-center text-[11px] ${
            translucent
              ? 'shadow-[0_0_0_1px_rgba(17,17,19,0.08),0_2px_6px_-2px_rgba(0,0,0,0.06)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.1)]'
              : 'border-2 border-zinc-400 dark:border-zinc-500'
          }`}
        >
          <span className="font-semibold text-[var(--ink)]">Surface</span>
          <span className="text-[10px] text-[var(--ink-muted)]">{translucent ? 'Hairline' : 'Opaque'}</span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setTranslucent((t) => !t)}
        className="text-[11px] font-medium text-[var(--accent)] cursor-pointer"
      >
        {translucent ? 'Compare harsh solid border' : 'Use translucent hairline'}
      </button>
    </div>
  );
}

function BlurTimeValidationDemo() {
  const [value, setValue] = useState('');
  const [touched, setTouched] = useState(false);
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const showError = touched && value.length > 0 && !valid;

  return (
    <div className="w-56 flex flex-col gap-1.5">
      <label className="text-[11px] font-medium text-[var(--ink)]" htmlFor="demo-email">
        Work email
      </label>
      <input
        id="demo-email"
        type="email"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={() => setTouched(true)}
        placeholder="name@company.com"
        className={`w-full px-3 py-1.5 rounded-lg bg-[var(--surface)] text-xs text-[var(--ink)] outline-none transition-shadow ${
          showError
            ? 'shadow-[0_0_0_1.5px_#dc2626]'
            : 'shadow-[0_0_0_1px_var(--ring-strong)] focus:shadow-[0_0_0_2px_var(--accent)]'
        }`}
      />
      <div className="h-4 text-[11px]">
        {showError ? (
          <span className="text-red-600 dark:text-red-400">Enter a valid email address.</span>
        ) : valid ? (
          <span className="text-emerald-600 dark:text-emerald-400">Looks good.</span>
        ) : (
          <span className="text-[var(--ink-subtle)]">Validates when you leave the field.</span>
        )}
      </div>
    </div>
  );
}

function AutoGrowingTextareaDemo() {
  const [text, setText] = useState('Press Enter to add lines');
  const ref = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.style.height = 'auto';
    ref.current.style.height = `${Math.min(ref.current.scrollHeight, 112)}px`;
  }, [text]);

  return (
    <textarea
      ref={ref}
      rows={1}
      value={text}
      onChange={(e) => setText(e.target.value)}
      aria-label="Auto growing note"
      className="w-56 px-3 py-2 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-xs text-[var(--ink)] resize-none outline-none focus:shadow-[0_0_0_2px_var(--accent)] overflow-y-auto demo-scroll"
    />
  );
}

function PrettyWrapAndSteCopyDemo() {
  const [ste, setSte] = useState(true);
  return (
    <div className="w-56 flex flex-col gap-2.5">
      <div className="p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
        <p className="text-xs leading-relaxed text-[var(--ink)] text-pretty">
          {ste
            ? 'Before you accept the unit, check all cable connections.'
            : 'Prior to the seamless acceptance of the unit, verification of all relevant connections is recommended.'}
        </p>
      </div>
      <button
        type="button"
        onClick={() => setSte((s) => !s)}
        className="self-center px-3 py-1 rounded-full text-[11px] font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--accent)] cursor-pointer"
      >
        {ste ? 'Show bloated copy' : 'Show ASD-STE100'}
      </button>
    </div>
  );
}

function InlineClickToRenameDemo() {
  const [title, setTitle] = useState('Q1 Roadmap');
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(title);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  const commit = () => {
    const clean = draft.trim();
    if (clean) setTitle(clean);
    else setDraft(title);
    setEditing(false);
  };

  return (
    <div className="w-56 flex flex-col items-center gap-1.5">
      {editing ? (
        <input
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') commit();
            if (e.key === 'Escape') {
              setDraft(title);
              setEditing(false);
            }
          }}
          className="w-full px-2.5 py-1 rounded-lg bg-[var(--surface)] shadow-[0_0_0_2px_var(--accent)] text-sm font-semibold text-[var(--ink)] text-center outline-none"
        />
      ) : (
        <button
          type="button"
          onClick={() => {
            setDraft(title);
            setEditing(true);
          }}
          className="w-full px-2.5 py-1 rounded-lg hover:bg-[var(--surface)] text-sm font-semibold text-[var(--ink)] transition-colors cursor-text"
        >
          {title}
        </button>
      )}
      <span className="text-[10.5px] text-[var(--ink-subtle)]">Enter saves · Esc reverts</span>
    </div>
  );
}

function CmdEnterTextareaSubmitDemo() {
  const [val, setVal] = useState('Line 1 — press Enter for newline');
  const [sent, setSent] = useState(0);
  const submit = () => {
    if (!val.trim()) return;
    setSent((s) => s + 1);
  };
  return (
    <div className="w-56 flex flex-col gap-1.5">
      <textarea
        rows={2}
        value={val}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={(e) => {
          if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
            e.preventDefault();
            submit();
          }
        }}
        className="w-full px-2.5 py-1.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-xs text-[var(--ink)] resize-none outline-none focus:shadow-[0_0_0_2px_var(--accent)]"
      />
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-[var(--ink-subtle)] tabular-nums">
          {sent > 0 ? `Sent ${sent}×` : '⌘/Ctrl+Enter submits'}
        </span>
        <button
          type="button"
          onClick={submit}
          className="px-2.5 py-1 rounded-md bg-[var(--accent)] text-white text-[10.5px] font-medium cursor-pointer"
        >
          Send <kbd className="font-mono opacity-80 ml-0.5">⌘↵</kbd>
        </button>
      </div>
    </div>
  );
}

function Mobile16pxNoZoomInputDemo() {
  const [safe, setSafe] = useState(true);
  return (
    <div className="w-56 flex flex-col items-center gap-2.5">
      <input
        type="text"
        defaultValue="hello@domain.com"
        spellCheck={false}
        style={{ fontSize: safe ? 16 : 12 }}
        className="w-full px-3 py-1.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink)] outline-none focus:shadow-[0_0_0_2px_var(--accent)] transition-all"
      />
      <button
        type="button"
        onClick={() => setSafe((s) => !s)}
        className="px-3 py-1 rounded-full text-[11px] font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--accent)] cursor-pointer"
      >
        {safe ? '16px (no iOS zoom)' : '12px (triggers zoom!)'}
      </button>
    </div>
  );
}

function DarkModeElevationLadderDemo() {
  const [ladder, setLadder] = useState(true);
  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div
        className="w-full p-2.5 rounded-xl transition-colors"
        style={{ backgroundColor: ladder ? '#121212' : '#000000' }}
      >
        <div
          className="p-2 rounded-lg"
          style={{
            backgroundColor: ladder ? '#1E1E1E' : '#000000',
            boxShadow: ladder ? '0 0 0 1px rgba(255,255,255,0.08)' : '0 0 0 1px rgba(255,255,255,0.02)',
          }}
        >
          <div
            className="px-2 py-1.5 rounded-md text-[10.5px] font-medium"
            style={{
              backgroundColor: ladder ? '#2D2D2D' : '#000000',
              color: ladder ? '#E4E4E7' : '#FFFFFF',
              boxShadow: ladder ? '0 0 0 1px rgba(255,255,255,0.12)' : 'none',
            }}
          >
            Elevated popover (#2D2D2D)
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setLadder((l) => !l)}
        className="text-[11px] font-medium text-[var(--accent)] cursor-pointer"
      >
        {ladder ? 'Compare flat #000000' : 'Show luminance ladder'}
      </button>
    </div>
  );
}

function ConcreteProofCardDemo() {
  const [concrete, setConcrete] = useState(true);
  return (
    <div className="w-56 flex flex-col items-center gap-2">
      {concrete ? (
        <div className="w-full p-2.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] space-y-2">
          <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[10.5px] tabular-nums">
            <div><span className="font-semibold text-[var(--ink)]">74 km</span> <span className="text-[var(--ink-subtle)]">trail</span></div>
            <div><span className="font-semibold text-[var(--ink)]">5,210 m</span> <span className="text-[var(--ink-subtle)]">gain</span></div>
            <div><span className="font-semibold text-[var(--ink)]">CHF 2,350</span></div>
            <div className="text-emerald-700 dark:text-emerald-400 font-medium">8 spots left</div>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-1 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-[10.5px] font-medium">
              See summer dates
            </span>
            <span className="text-[10.5px] text-[var(--ink-muted)] underline underline-offset-2">
              Route map
            </span>
          </div>
        </div>
      ) : (
        <div className="w-full p-2.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex flex-col items-center gap-2 text-[10.5px] text-[var(--ink-muted)]">
          <div className="flex gap-2">
            <span>Fast</span><span>·</span><span>Secure</span><span>·</span><span>Easy</span>
          </div>
          <span className="px-3 py-1 rounded-lg bg-[var(--accent)] text-white font-medium">
            Get Started
          </span>
        </div>
      )}
      <button
        type="button"
        onClick={() => setConcrete((c) => !c)}
        className="text-[11px] font-medium text-[var(--accent)] cursor-pointer"
      >
        {concrete ? 'Compare vague emoji claims' : 'Show concrete proof card'}
      </button>
    </div>
  );
}

function EmotionDrivenCaptionsDemo() {
  type Tone = 'neutral' | 'sarcastic' | 'excited' | 'whisper';
  const [tone, setTone] = useState<Tone>('excited');
  const styles: Record<Tone, { wow: string; okay: string }> = {
    neutral: {
      wow: 'text-sm font-medium text-[var(--ink)]',
      okay: 'text-sm font-medium text-[var(--ink)]',
    },
    sarcastic: {
      wow: 'text-base italic tracking-wide font-semibold text-amber-600 dark:text-amber-400',
      okay: 'text-xs font-normal tracking-[0.14em] text-[var(--ink-muted)]',
    },
    excited: {
      wow: 'text-2xl font-bold tracking-[-0.04em] text-[var(--accent)] inline-block -rotate-2',
      okay: 'text-base font-semibold text-[var(--ink)]',
    },
    whisper: {
      wow: 'text-xs font-normal tracking-[0.12em] text-[var(--ink-subtle)]',
      okay: 'text-[11px] italic font-normal text-[var(--ink-subtle)]',
    },
  };

  return (
    <div className="w-56 flex flex-col items-center gap-3">
      <div className="w-full h-14 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-center gap-1.5">
        <span className={`transition-all duration-200 ease-out ${styles[tone].wow}`}>wow,</span>
        <span className={`transition-all duration-200 ease-out ${styles[tone].okay}`}>okay</span>
      </div>
      <div className="flex flex-wrap justify-center gap-1">
        {(['neutral', 'sarcastic', 'excited', 'whisper'] as Tone[]).map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tone === t}
            onClick={() => setTone(t)}
            className={`px-2 py-0.5 rounded-full text-[10.5px] font-medium capitalize cursor-pointer ${
              tone === t
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

function MiddleTruncationFilenamesDemo() {
  const [width, setWidth] = useState(148);
  const stem = 'quarterly-product-review-final';
  const suffix = '-v2.pdf';

  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div className="space-y-1.5 flex flex-col items-center w-full">
        <div style={{ width }} className="px-2 py-1 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[10.5px] font-mono text-[var(--ink-muted)] truncate">
          {stem}{suffix}
        </div>
        <div style={{ width }} className="px-2 py-1 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--accent)] text-[10.5px] font-mono text-[var(--ink)] flex min-w-0">
          <span className="truncate">{stem}</span>
          <span className="shrink-0 font-semibold text-[var(--accent)]">{suffix}</span>
        </div>
      </div>
      <input
        type="range"
        min={96}
        max={220}
        value={width}
        onChange={(e) => setWidth(Number(e.target.value))}
        aria-label="Filename container width"
        className="w-full accent-[var(--accent)] cursor-pointer"
      />
    </div>
  );
}

function EasedScrimGradientDemo() {
  const [eased, setEased] = useState(true);
  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div
        className="relative w-full h-24 rounded-xl overflow-hidden shadow-[0_0_0_1px_var(--ring-strong)] flex items-end p-2.5"
        style={{
          background: 'linear-gradient(145deg, #60a5fa 0%, #fbbf24 55%, #f472b6 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: eased
              ? 'linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.52) 22%, rgba(0,0,0,0.28) 44%, rgba(0,0,0,0.10) 68%, rgba(0,0,0,0.02) 86%, transparent 100%)'
              : 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 55%)',
          }}
        />
        <span className="relative z-10 text-xs font-semibold text-white">
          Alpine summer guide
        </span>
      </div>
      <button
        type="button"
        onClick={() => setEased((e) => !e)}
        className="text-[11px] font-medium text-[var(--accent)] cursor-pointer"
      >
        {eased ? '6-stop eased scrim' : 'Harsh 2-stop fade'}
      </button>
    </div>
  );
}

function OklchVsRgbGradientDemo() {
  const [pair, setPair] = useState<'bo' | 'pg'>('bo');
  const from = pair === 'bo' ? '#2563eb' : '#7c3aed';
  const to = pair === 'bo' ? '#f59e0b' : '#22c55e';

  return (
    <div className="w-56 flex flex-col gap-2">
      <div className="space-y-1">
        <div className="text-[10px] text-[var(--ink-subtle)]">Default sRGB (muddy center)</div>
        <div className="h-6 rounded-lg" style={{ background: `linear-gradient(90deg, ${from}, ${to})` }} />
      </div>
      <div className="space-y-1">
        <div className="text-[10px] font-medium text-[var(--accent)]">in oklch (vivid midpoint)</div>
        <div className="h-6 rounded-lg" style={{ background: `linear-gradient(90deg in oklch, ${from}, ${to})` }} />
      </div>
      <button
        type="button"
        onClick={() => setPair((p) => (p === 'bo' ? 'pg' : 'bo'))}
        className="self-center text-[11px] font-medium text-[var(--accent)] cursor-pointer"
      >
        Switch: {pair === 'bo' ? 'Purple → Green' : 'Blue → Orange'}
      </button>
    </div>
  );
}

function OpticalCapHeightTrimDemo() {
  const [trimmed, setTrimmed] = useState(true);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="relative px-4 h-10 rounded-full bg-[var(--ink)] text-[var(--bg)] inline-flex items-center justify-center">
        <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-red-400/55 pointer-events-none" />
        <span
          className="text-sm font-semibold tracking-tight leading-none transition-transform duration-150"
          style={{ transform: trimmed ? 'translateY(0px)' : 'translateY(2.5px)' }}
        >
          UPGRADE
        </span>
      </div>
      <button
        type="button"
        onClick={() => setTrimmed((t) => !t)}
        className="text-[11px] font-medium text-[var(--accent)] cursor-pointer"
      >
        {trimmed ? 'text-box-trim (centered)' : 'Default line-box (low)'}
      </button>
    </div>
  );
}

function RoundedGradientBorderAreaDemo() {
  const [clean, setClean] = useState(true);
  return (
    <div className="w-56 flex flex-col items-center gap-2.5">
      {clean ? (
        <div
          className="w-44 h-16 rounded-2xl flex items-center justify-center text-xs font-semibold text-[var(--ink)]"
          style={{
            border: '2px solid transparent',
            background:
              'linear-gradient(var(--surface), var(--surface)) padding-box, linear-gradient(120deg in oklch, #2563eb, #06b6d4) border-box',
          }}
        >
          Rounded border-area
        </div>
      ) : (
        <div
          className="w-44 h-16 rounded-2xl bg-[var(--surface)] flex items-center justify-center text-xs font-semibold text-[var(--ink)]"
          style={{
            border: '2px solid',
            borderImage: 'linear-gradient(120deg, #2563eb, #06b6d4) 1',
          }}
        >
          border-image (broken)
        </div>
      )}
      <button
        type="button"
        onClick={() => setClean((c) => !c)}
        className="text-[11px] font-medium text-[var(--accent)] cursor-pointer"
      >
        {clean ? 'Compare broken border-image' : 'Fix with rounded border-area'}
      </button>
    </div>
  );
}

export const TYPOGRAPHY_FORMS_DEMOS = {
  'tabular-numbers': TabularNumbersDemo,
  'balanced-headlines': BalancedHeadlinesDemo,
  'continuous-corners': ContinuousCornersDemo,
  'one-time-code-autofill': OneTimeCodeAutofillDemo,
  'idempotency-keys': IdempotencyKeysDemo,
  'concentric-border-radii': ConcentricBorderRadiiDemo,
  'optical-icon-alignment': OpticalIconAlignmentDemo,
  'hairline-translucent-borders': HairlineTranslucentBordersDemo,
  'blur-time-validation': BlurTimeValidationDemo,
  'auto-growing-textarea': AutoGrowingTextareaDemo,
  'pretty-wrap-and-ste-copy': PrettyWrapAndSteCopyDemo,
  'inline-click-to-rename': InlineClickToRenameDemo,
  'cmd-enter-textarea-submit': CmdEnterTextareaSubmitDemo,
  'mobile-16px-no-zoom-input': Mobile16pxNoZoomInputDemo,
  'dark-mode-elevation-ladder': DarkModeElevationLadderDemo,
  'concrete-proof-card': ConcreteProofCardDemo,
  'emotion-driven-captions': EmotionDrivenCaptionsDemo,
  'middle-truncation-filenames': MiddleTruncationFilenamesDemo,
  'eased-scrim-gradient': EasedScrimGradientDemo,
  'oklch-vs-rgb-gradient': OklchVsRgbGradientDemo,
  'optical-cap-height-trim': OpticalCapHeightTrimDemo,
  'rounded-gradient-border-area': RoundedGradientBorderAreaDemo,
};
