import { useLayoutEffect, useRef, useState } from 'react';

export function Demo() {
  const [selected, setSelected] = useState<number | null>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const firstRectRef = useRef<DOMRect | null>(null);

  const tiles = [
    { title: 'Alpha', grad: 'from-blue-500 to-indigo-600' },
    { title: 'Beta', grad: 'from-amber-400 to-orange-500' },
    { title: 'Gamma', grad: 'from-emerald-500 to-teal-600' },
  ];

  useLayoutEffect(() => {
    if (selected === null || !detailRef.current || !firstRectRef.current) return;
    const el = detailRef.current;
    const first = firstRectRef.current;
    const last = el.getBoundingClientRect();
    const dx = first.left - last.left;
    const dy = first.top - last.top;
    const sx = first.width / last.width;
    const sy = first.height / last.height;
    el.style.transition = 'none';
    el.style.transformOrigin = 'top left';
    el.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
    requestAnimationFrame(() => {
      el.style.transition = 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1)';
      el.style.transform = 'none';
    });
  }, [selected]);

  return (
    <div className="w-56">
      {selected === null ? (
        <div className="grid grid-cols-3 gap-2">
          {tiles.map((t, i) => (
            <button
              key={t.title}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              type="button"
              onClick={() => {
                firstRectRef.current = itemRefs.current[i]?.getBoundingClientRect() ?? null;
                setSelected(i);
              }}
              className={`h-16 rounded-xl bg-gradient-to-br ${t.grad} text-white text-[11px] font-medium flex items-end p-2 cursor-pointer`}
            >
              {t.title}
            </button>
          ))}
        </div>
      ) : (
        <div
          ref={detailRef}
          onClick={() => setSelected(null)}
          className={`h-24 rounded-xl bg-gradient-to-br ${tiles[selected].grad} text-white p-3 flex flex-col justify-between cursor-pointer shadow-lg`}
        >
          <span className="text-sm font-semibold">{tiles[selected].title}</span>
          <span className="text-[11px] opacity-85">Click to return</span>
        </div>
      )}
    </div>
  );
}
