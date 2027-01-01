import { useState } from 'react';
import { DemoModeToggle } from '../../DemoModeToggle';

export function Demo() {
  const [on, setOn] = useState(false);
  const [touched, setTouched] = useState(false);
  const [crafted, setCrafted] = useState(true);
  const toggle = () => {
    setTouched(true);
    setOn((v) => !v);
  };
  return (
    <div className="flex flex-col items-center gap-2.5">
      <DemoModeToggle
        crafted={crafted}
        onChange={setCrafted}
        craftedLabel="Squash"
        naiveLabel="Linear"
      />
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Squash and stretch toggle"
        onClick={toggle}
        className={`relative w-14 h-8 rounded-full p-1 transition-colors duration-200 cursor-pointer ${
          on ? 'bg-[var(--accent)]' : 'bg-zinc-300 dark:bg-zinc-700'
        }`}
      >
        <span
          className={`block w-6 h-6 rounded-full bg-white shadow-sm ${
            crafted && touched ? (on ? 'demo-squash-on' : 'demo-squash-off') : ''
          }`}
          style={
            crafted
              ? undefined
              : {
                  transform: on ? 'translateX(24px)' : 'translateX(0px)',
                  transition: 'transform 200ms linear',
                }
          }
        />
      </button>
      <span className="text-[11px] text-[var(--ink-muted)]">
        {crafted ? (on ? 'Elastic squash' : 'Elastic stretch') : 'Linear (rigid)'}
      </span>
    </div>
  );
}
