import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { EcosystemResource, WebsiteEntry } from '../types/catalog';
import { WebsitesView } from './WebsitesView';
import { EcosystemView } from './EcosystemView';

export type ExploreSubTab = 'websites' | 'ecosystem';

interface ExploreViewProps {
  websites: WebsiteEntry[];
  ecosystem: EcosystemResource[];
  initialSubTab?: ExploreSubTab;
  onSubTabChange?: (sub: ExploreSubTab) => void;
  focusedWebsiteId?: string | null;
  focusedEcosystemId?: string | null;
  selectedWebsiteIds?: Set<string>;
  onToggleBrandWebsite?: (id: string) => void;
  onOpenPattern: (id: string) => void;
}

export function ExploreView({
  websites,
  ecosystem,
  initialSubTab = 'websites',
  onSubTabChange,
  focusedWebsiteId,
  focusedEcosystemId,
  selectedWebsiteIds,
  onToggleBrandWebsite,
  onOpenPattern,
}: ExploreViewProps) {
  const [subTab, setSubTab] = useState<ExploreSubTab>(initialSubTab);
  const [subMotion, setSubMotion] = useState<{ dir: -1 | 0 | 1; seq: number }>({ dir: 0, seq: 0 });
  const subPillRef = useRef<HTMLDivElement | null>(null);
  const subBtnRefs = useRef<Partial<Record<ExploreSubTab, HTMLButtonElement | null>>>({});
  const [subThumb, setSubThumb] = useState<{ left: number; width: number }>({ left: 0, width: 0 });

  useEffect(() => {
    setSubTab((prev) => {
      if (prev === initialSubTab) return prev;
      const dir: -1 | 1 = initialSubTab === 'ecosystem' ? 1 : -1;
      setSubMotion((m) => ({ dir, seq: m.seq + 1 }));
      return initialSubTab;
    });
  }, [initialSubTab]);

  useLayoutEffect(() => {
    const updateThumb = () => {
      const btn = subBtnRefs.current[subTab];
      if (!btn || btn.offsetWidth === 0) {
        setSubThumb({ left: 0, width: 0 });
        return;
      }
      setSubThumb({ left: btn.offsetLeft, width: btn.offsetWidth });
    };
    updateThumb();
    const ro = new ResizeObserver(updateThumb);
    if (subPillRef.current) ro.observe(subPillRef.current);
    window.addEventListener('resize', updateThumb);
    document.fonts?.ready?.then(updateThumb).catch(() => {});
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateThumb);
    };
  }, [subTab]);

  const switchSub = (next: ExploreSubTab) => {
    if (next === subTab) return;
    const dir: -1 | 1 = next === 'ecosystem' ? 1 : -1;
    setSubMotion((m) => ({ dir, seq: m.seq + 1 }));
    setSubTab(next);
    onSubTabChange?.(next);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-center sm:justify-start">
        <div
          ref={subPillRef}
          role="tablist"
          aria-label="Explore sections"
          className="relative inline-flex items-center p-[3px] rounded-full bg-[var(--surface-subtle)]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[3px] bottom-[3px] left-0 rounded-full bg-[var(--surface)] dark:bg-[#3a3a3c] shadow-sm transition-[transform,width,opacity] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(${subThumb.left}px)`,
              width: subThumb.width,
              opacity: subThumb.width > 0 ? 1 : 0,
            }}
          />
          <button
            ref={(el) => {
              subBtnRefs.current.websites = el;
            }}
            type="button"
            role="tab"
            aria-selected={subTab === 'websites'}
            onClick={() => switchSub('websites')}
            className={`relative z-10 px-4 py-1.5 rounded-full text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
              subTab === 'websites'
                ? 'text-[var(--ink)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            Great Websites <span className="opacity-65 tabular-nums ml-0.5">{websites.length}</span>
          </button>
          <button
            ref={(el) => {
              subBtnRefs.current.ecosystem = el;
            }}
            type="button"
            role="tab"
            aria-selected={subTab === 'ecosystem'}
            onClick={() => switchSub('ecosystem')}
            className={`relative z-10 px-4 py-1.5 rounded-full text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
              subTab === 'ecosystem'
                ? 'text-[var(--ink)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            Tools &amp; Skills <span className="opacity-65 tabular-nums ml-0.5">{ecosystem.length}</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-clip">
        <div
          key={`${subTab}-${subMotion.seq}`}
          className={
            subMotion.seq === 0
              ? undefined
              : subMotion.dir > 0
              ? 'page-scroll-sub-next'
              : 'page-scroll-sub-prev'
          }
        >
          {subTab === 'websites' ? (
            <WebsitesView
              websites={websites}
              focusedWebsiteId={focusedWebsiteId}
              selectedWebsiteIds={selectedWebsiteIds}
              onToggleBrandWebsite={onToggleBrandWebsite}
              onOpenPattern={onOpenPattern}
            />
          ) : (
            <EcosystemView
              resources={ecosystem}
              focusedEcosystemId={focusedEcosystemId}
            />
          )}
        </div>
      </div>
    </div>
  );
}
