import { SlopCompareStage } from '../../../components/SlopCompareStage';

export function Demo() {
  return (
    <SlopCompareStage
      slop={
        <div className="w-56 p-2.5 rounded-xl bg-[#FAF6F0] text-[#292524] shadow-[0_0_0_1px_rgba(0,0,0,0.08)] space-y-1.5">
          <div className="text-[12px] font-semibold leading-tight">
            Build <span className="italic font-serif font-normal">faster</span> today
          </div>
          <div className="flex items-center justify-between">
            <span className="px-2 py-0.5 rounded bg-[#C96442] text-white text-[9.5px] font-medium">
              Start free
            </span>
            <span className="text-[9.5px] font-mono text-emerald-700 bg-white/80 px-1.5 py-0.5 rounded">
              1,284 ↑12.4%
            </span>
          </div>
        </div>
      }
      crafted={
        <div className="w-56 p-2.5 rounded-xl bg-[#1C2620] text-[#F4F1E9] shadow-[0_0_0_1px_rgba(255,255,255,0.1)] space-y-1.5">
          <div className="text-[14px] font-semibold tracking-[-0.04em] leading-tight">
            North Ridge Trail
          </div>
          <div className="flex items-center justify-between text-[10px] text-[#D1CFC8]">
            <span>June – Sept · 74 km</span>
            <span className="underline underline-offset-2 text-[#F4F1E9]">Dates</span>
          </div>
        </div>
      }
    />
  );
}
