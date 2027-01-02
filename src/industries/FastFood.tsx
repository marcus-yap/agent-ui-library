import { useState } from 'react';
import { moveWithArrows } from '../utils/moveWithArrows';
import { H, money } from './ui';

const MEALS = [
  { name: 'The Tuesday', what: 'Double burger, fries, drink', price: 7.9, cal: 1120, layers: ['#8A4B22', '#F4B52E', '#8A4B22', '#F4B52E'] },
  { name: 'The Small One', what: 'Single burger, fries, drink', price: 5.4, cal: 780, layers: ['#8A4B22', '#F4B52E'] },
  { name: 'Crispy Chicken', what: 'Chicken, slaw, fries, drink', price: 7.4, cal: 1010, layers: ['#DDA15E', '#DDE8B0'] },
  { name: 'Bean Burger', what: 'Black bean, fries, drink', price: 6.9, cal: 860, layers: ['#4A2B23', '#6DA544', '#D7402B'] },
];

function Burger({ layers }: { layers: string[] }) {
  const height = 9;
  const top = 40 - (layers.length * height) / 2;
  return (
    <svg viewBox="0 0 90 80" aria-hidden="true" className="w-[72px] @lg:w-[92px] shrink-0">
      <path d={`M10 ${top}a35 25 0 0 1 70 0z`} fill="#D98A35" />
      {[24, 38, 52, 64].map((x, i) => <ellipse key={x} cx={x} cy={top - (i % 2 ? 14 : 8)} rx="2.4" ry="1.4" fill="#FFF0CC" />)}
      {layers.map((color, i) => <rect key={i} x={i % 2 ? 7 : 10} y={top + 1.5 + i * height} width={i % 2 ? 76 : 70} height={height - 1} rx="3.5" fill={color} />)}
      <path d={`M10 ${top + 2 + layers.length * height}h70v4a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8z`} fill="#D98A35" />
    </svg>
  );
}

export default function FastFood() {
  const [chosen, setChosen] = useState(0);
  const [large, setLarge] = useState(false);
  const [placed, setPlaced] = useState(false);
  const meal = MEALS[chosen];
  const total = meal.price + (large ? 1.2 : 0);

  return (
    <div className="h-full flex flex-col">
      <div className="px-4 pt-4 flex items-end justify-between gap-3">
        <h3 className={`${H} text-[46px] @lg:text-[64px] leading-[0.8] uppercase`}>Say a number.</h3>
        <span className="text-[12px] font-semibold text-right leading-tight whitespace-nowrap">Big Tuesday<br />Open till 2 am</span>
      </div>
      <div role="radiogroup" aria-label="Meals" onKeyDown={moveWithArrows} className="flex-1 min-h-0 p-4 grid grid-cols-2 gap-2">
        {MEALS.map((item, i) => (
          <button
            key={item.name}
            type="button"
            role="radio"
            aria-checked={chosen === i}
            tabIndex={chosen === i ? 0 : -1}
            onClick={() => {
              setChosen(i);
              setPlaced(false);
            }}
            className={`relative min-h-0 rounded-[6px] p-2.5 text-left overflow-hidden cursor-pointer flex flex-col justify-between ${chosen === i ? 'bg-[var(--t-accent)] text-white' : 'bg-[var(--t-surface)] text-[var(--t-ink)]'}`}
          >
            <span className="flex items-start justify-between">
              <span className={`${H} text-[46px] @lg:text-[60px] leading-[0.75]`}>{i + 1}</span>
              <Burger layers={item.layers} />
            </span>
            <span className="block">
              <span className={`${H} block text-[21px] leading-none`}>{item.name}</span>
              <span className="mt-1 flex justify-between gap-1 text-[12px] font-semibold tabular-nums">
                <span>{money(item.price)}</span>
                <span className="font-medium">{item.cal} cal</span>
              </span>
            </span>
          </button>
        ))}
      </div>
      <div className="bg-[var(--t-ink)] text-[#FFF6DC] px-4 py-3 flex items-center justify-between gap-3">
        <span className="text-[12px] leading-snug min-w-0" role="status">
          {placed ? `Number ${chosen + 1}, lane 2. Go.` : meal.what}
          <label className="mt-0.5 flex items-center gap-1.5 cursor-pointer">
            <input type="checkbox" checked={large} onChange={(e) => {
                setLarge(e.target.checked);
                setPlaced(false);
              }} className="w-4 h-4 pointer-coarse:w-6 pointer-coarse:h-6 accent-[#F9D23C]" />
            Make it large, {money(1.2)}
          </label>
        </span>
        <button type="button" onClick={() => setPlaced(true)} className={`${H} h-12 px-4 rounded-[6px] bg-[var(--t-bg)] text-[var(--t-ink)] text-[22px] leading-none whitespace-nowrap cursor-pointer active:translate-y-px`}>
          Order {money(total)}
        </button>
      </div>
    </div>
  );
}
