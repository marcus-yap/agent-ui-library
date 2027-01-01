import { Monitor, Smartphone } from 'lucide-react';
import type { LayoutBlueprint } from '../../types/catalog';
import { BrandToggleButton } from '../BrandToggleButton';
import { CopyButton } from '../CopyButton';

function BlueprintWireframe({ kind, mobile }: { kind: LayoutBlueprint['kind']; mobile: boolean }) {
  const frameClass = mobile ? 'w-24 mx-auto' : 'w-full';
  const block = 'rounded bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]';
  const accent = 'rounded bg-[var(--accent)]/20 shadow-[0_0_0_1px_var(--accent)]/40';

  if (kind === 'source-list') {
    return (
      <div className={`${frameClass} h-28 flex gap-2`}>
        {!mobile && <div className={`w-1/4 ${block} p-1.5 space-y-1`}><div className="h-2 rounded bg-[var(--ring-strong)]" /><div className={`h-2 ${accent}`} /><div className="h-2 rounded bg-[var(--ring)]" /></div>}
        <div className="flex-1 grid grid-cols-2 gap-1.5"><div className={block} /><div className={block} /><div className={block} /><div className={block} /></div>
      </div>
    );
  }
  if (kind === 'bento-hero') {
    return (
      <div className={`${frameClass} h-28 flex flex-col justify-between gap-2`}>
        <div className="mx-auto w-2/3 h-3 rounded bg-[var(--ink)]/20" />
        <div className={`flex-1 grid ${mobile ? 'grid-cols-2' : 'grid-cols-3'} gap-1.5`}><div className={accent} /><div className={block} /><div className={block} /><div className={block} /><div className={block} /><div className={block} /></div>
        <div className="mx-auto w-1/4 h-1.5 rounded bg-[var(--ring-strong)]" />
      </div>
    );
  }
  if (kind === 'split-ide') {
    return (
      <div className={`${frameClass} h-28 flex flex-col gap-1.5`}>
        <div className={`h-3.5 ${block}`} />
        <div className="flex-1 flex gap-1.5">{!mobile && <div className={`w-1/5 ${block}`} />}<div className={`flex-1 ${accent}`} />{!mobile && <div className={`w-1/4 ${block}`} />}</div>
        <div className={`h-2.5 ${block}`} />
      </div>
    );
  }
  if (kind === 'settings-sheet') {
    return (
      <div className={`${frameClass} h-28 flex items-center justify-center`}>
        <div className={`${mobile ? 'w-full' : 'w-3/5'} ${block} p-2 space-y-2`}>
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center justify-between"><span className="h-2 w-1/2 rounded bg-[var(--ring-strong)]" /><span className={`h-2.5 w-6 rounded-full ${i === 0 ? 'bg-[var(--accent)]' : 'bg-[var(--ring)]'}`} /></div>
          ))}
        </div>
      </div>
    );
  }
  if (kind === 'editorial-reader') {
    return (
      <div className={`${frameClass} h-28 flex items-center justify-center`}>
        <div className={`${mobile ? 'w-full' : 'w-1/2'} space-y-2`}><div className="h-3.5 w-4/5 rounded bg-[var(--ink)]/25" /><div className="h-2 w-full rounded bg-[var(--ring-strong)]" /><div className="h-2 w-11/12 rounded bg-[var(--ring-strong)]" /><div className={`h-7 ${accent}`} /></div>
      </div>
    );
  }
  return (
    <div className={`${frameClass} h-28 relative flex flex-col justify-center`}>
      {!mobile && <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-4 rounded-full ${accent}`} />}
      <div className={`grid ${mobile ? 'grid-cols-1' : 'grid-cols-2'} gap-1.5`}><div className={`h-10 ${block}`} /><div className={`h-10 ${block}`} /></div>
      {mobile && <div className="absolute bottom-0 inset-x-0 flex items-center justify-center gap-1"><div className={`flex-1 h-4 rounded-full ${accent}`} /><div className={`w-4 h-4 rounded-full ${accent}`} /></div>}
    </div>
  );
}

interface BlueprintsPanelProps {
  blueprints: LayoutBlueprint[];
  mobile: boolean;
  onMobileChange: (mobile: boolean) => void;
  selectedId?: string | null;
  onSelect?: (id: string) => void;
}

export function BlueprintsPanel({ blueprints, mobile, onMobileChange, selectedId, onSelect }: BlueprintsPanelProps) {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-[13px] text-[var(--ink-muted)]">
          Tested web and mobile app shells.
        </p>
        <div className="inline-flex items-center p-[3px] rounded-full bg-[var(--surface-subtle)]">
          <button type="button" onClick={() => onMobileChange(false)} className={`h-7 px-2.5 rounded-full text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer ${!mobile ? 'bg-[var(--surface)] text-[var(--ink)] shadow-sm' : 'text-[var(--ink-muted)]'}`}>
            <Monitor className="w-3.5 h-3.5" /> Desktop
          </button>
          <button type="button" onClick={() => onMobileChange(true)} className={`h-7 px-2.5 rounded-full text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer ${mobile ? 'bg-[var(--surface)] text-[var(--ink)] shadow-sm' : 'text-[var(--ink-muted)]'}`}>
            <Smartphone className="w-3.5 h-3.5" /> Mobile
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-9">
        {blueprints.map((bp) => (
          <article key={bp.id} className="flex flex-col gap-3">
            <div className="rounded-[18px] specimen-stage p-4">
              <BlueprintWireframe kind={bp.kind} mobile={mobile} />
            </div>
            <div className="space-y-1.5 px-0.5">
              <h3 className="font-display text-[15px] font-semibold text-[var(--ink)]">{bp.name}</h3>
              <p className="text-[12.5px] leading-[1.45] text-[var(--ink-muted)] line-clamp-1">{bp.summary}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <CopyButton text={bp.prompt} label="Copy prompt" />
                <CopyButton text={bp.tailwindSnippet} label="Copy shell" />
                {onSelect && <BrandToggleButton selected={selectedId === bp.id} onClick={() => onSelect(bp.id)} />}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
