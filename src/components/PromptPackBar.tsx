import { useEffect } from 'react';
import { Check, Copy, ShoppingBag } from 'lucide-react';
import { useCopy } from '../hooks/useCopy';
import { countBrandBagItems, type ResolvedBrandBag } from '../utils/brandExport';

type Builder = typeof import('../brand/bag');
let builder: Builder | undefined;
const loadBuilder = async () => (builder ??= await import('../brand/bag'));

interface PromptPackBarProps {
  resolved: ResolvedBrandBag;
  onOpenCheckout: () => void;
  onCopySound?: () => void;
  aboveMobileDock?: boolean;
}

export function PromptPackBar({
  resolved,
  onOpenCheckout,
  onCopySound,
  aboveMobileDock = false,
}: PromptPackBarProps) {
  const { copied, copy } = useCopy();
  const total = countBrandBagItems(resolved.state);
  const shown = total > 0;
  // Ready before the tap. Safari refuses a copy that starts after a download.
  useEffect(() => {
    if (shown) loadBuilder().catch(() => {}); // the tap tries again
  }, [shown]);
  if (!shown) return null;

  const swatchColor =
    resolved.state.customAccent?.hex ??
    resolved.styleKit?.light.accent ??
    'var(--accent)';

  const copyDesignMd = async () => {
    const { designMdFor } = builder ?? (await loadBuilder());
    if (await copy(designMdFor(resolved))) onCopySound?.();
  };

  return (
    <div
      className={`fixed left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-xl transition-[bottom] duration-200 ${
        aboveMobileDock
          ? 'bottom-[calc(max(12px,env(safe-area-inset-bottom))+68px)] md:bottom-[max(1rem,env(safe-area-inset-bottom))]'
          : 'bottom-[max(1rem,env(safe-area-inset-bottom))]'
      }`}
    >
      <div className="px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-2xl bg-[#242428]/95 dark:bg-[#ececf0]/95 backdrop-blur-xl text-[#f5f5f7] dark:text-[#18181b] shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_18px_36px_-12px_rgba(0,0,0,0.45)] flex items-center justify-between gap-2 sm:gap-3 pack-bar-enter">
        <button
          type="button"
          onClick={onOpenCheckout}
          className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer whitespace-nowrap min-w-0"
        >
          <span
            className="w-3 h-3 rounded-full shrink-0 shadow-[0_0_0_1.5px_rgba(255,255,255,0.45)]"
            style={{ backgroundColor: swatchColor }}
          />
          <ShoppingBag className="w-3.5 h-3.5 shrink-0 opacity-85" />
          <span className="tabular-nums font-semibold">{total} in brand</span>
          {resolved.styleKit && (
            <span className="hidden sm:inline opacity-65 truncate max-w-[130px]">
              {resolved.styleKit.name}
            </span>
          )}
        </button>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={copyDesignMd}
            className="min-w-[108px] h-8 px-2.5 sm:px-3 rounded-full bg-white/12 hover:bg-white/20 dark:bg-black/10 dark:hover:bg-black/16 text-[#f5f5f7] dark:text-[#18181b] text-xs font-medium whitespace-nowrap inline-flex items-center justify-center gap-1.5 active:scale-[0.97] transition-[background-color,color,transform] duration-150 cursor-pointer"
          >
            <span className="relative w-3.5 h-3.5 flex items-center justify-center shrink-0">
              <Copy
                className={`w-3.5 h-3.5 absolute transition-[opacity,transform,filter] duration-[180ms] ease-out ${
                  copied ? 'opacity-0 scale-75 blur-[3px]' : 'opacity-100 scale-100 blur-0'
                }`}
              />
              <Check
                className={`w-3.5 h-3.5 absolute text-emerald-400 dark:text-emerald-700 transition-[opacity,transform,filter] duration-[180ms] ease-out ${
                  copied ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-75 blur-[3px]'
                }`}
              />
            </span>
            <span className={copied ? 'text-emerald-300 dark:text-emerald-800' : ''}>
              {copied ? 'Copied' : 'Copy spec'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenCheckout}
            className="h-8 px-3 sm:px-3.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-xs font-semibold whitespace-nowrap active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer"
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
