import { useEffect, useRef, useState } from 'react';

export function Demo() {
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
