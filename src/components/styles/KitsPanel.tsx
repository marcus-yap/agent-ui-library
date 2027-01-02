import { useState } from 'react';
import type { StyleKit } from '../../types/catalog';
import { BrandToggleButton } from '../BrandToggleButton';
import { CopyButton } from '../CopyButton';
import { KitScene } from './KitScene';

interface BrandKitCardProps {
  kit: StyleKit;
  highlighted: boolean;
  selected: boolean;
  onSelect?: (id: string) => void;
}

function BrandKitCard({ kit, highlighted, selected, onSelect }: BrandKitCardProps) {
  const [darkVariant, setDarkVariant] = useState(Boolean(kit.defaultDark));
  const palette = darkVariant && kit.dark ? kit.dark : kit.light;

  return (
    <article
      id={`style-${kit.id}`}
      className={`flex flex-col gap-3 min-w-0 rounded-[18px] scroll-mt-24 ${highlighted ? 'focus-highlight' : ''}`}
    >
      <KitScene kit={kit} palette={palette} darkVariant={darkVariant} onToggleDark={() => setDarkVariant((d) => !d)} />

      <div className="flex flex-col gap-2 px-0.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-[15.5px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
              {kit.name}
            </h3>
            <p className="text-[12.5px] text-[var(--ink-muted)] mt-0.5">{kit.summary}</p>
          </div>
          <div className="flex items-center gap-1 pt-1 shrink-0" aria-label="Color swatches">
            {[palette.bg, palette.surface, palette.accent, palette.ink].map((hex, i) => (
              <span
                key={`${hex}-${i}`}
                title={hex}
                className="w-3 h-3 rounded-full shadow-[inset_0_0_0_0.5px_rgba(128,128,128,0.45)]"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        </div>
        <div className="text-[11.5px] text-[var(--ink-subtle)] space-y-0.5">
          <div><strong className="text-[var(--ink-muted)] font-medium">Type:</strong> {kit.fontPair}</div>
          <div><strong className="text-[var(--ink-muted)] font-medium">Radii:</strong> {kit.radiusSpec} · <strong className="text-[var(--ink-muted)] font-medium">Motion:</strong> {kit.motionSpec}</div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <CopyButton text={kit.designMdPrompt} label="Copy DESIGN.md" />
          <CopyButton text={kit.cssTokens} label="Copy CSS" doneLabel="CSS copied" />
          {onSelect && <BrandToggleButton selected={selected} onClick={() => onSelect(kit.id)} />}
        </div>
      </div>
    </article>
  );
}

interface KitsPanelProps {
  kits: StyleKit[];
  query: string;
  highlightedId: string | null;
  selectedId?: string | null;
  onSelect?: (id: string) => void;
}

export function KitsPanel({ kits, query, highlightedId, selectedId, onSelect }: KitsPanelProps) {
  if (kits.length === 0) {
    return (
      <div className="rounded-[18px] bg-[var(--surface-subtle)] py-16 text-center text-[13px] text-[var(--ink-muted)]">
        No matching brand kits for &ldquo;{query}&rdquo;.
      </div>
    );
  }
  return (
    <div className="grid sm:grid-cols-2 min-[1700px]:grid-cols-3 gap-x-7 gap-y-10">
      {kits.map((kit) => (
        <BrandKitCard
          key={kit.id}
          kit={kit}
          highlighted={highlightedId === kit.id}
          selected={selectedId === kit.id}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
