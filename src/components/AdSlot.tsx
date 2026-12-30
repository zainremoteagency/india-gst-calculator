import React from 'react';

export type AdSlotVariant = 'leaderboard' | 'rectangle' | 'in-content';

interface AdSlotProps {
  variant: AdSlotVariant;
  slotId: string;
  className?: string;
}

const VARIANT_CONFIG: Record<
  AdSlotVariant,
  {
    dimensionsLabel: string;
    containerClass: string;
    innerClass: string;
  }
> = {
  leaderboard: {
    dimensionsLabel: '728 × 90 Responsive Banner',
    containerClass: 'w-full max-w-[760px] mx-auto my-6 sm:my-8',
    innerClass: 'min-h-[90px] w-full px-4 py-3',
  },
  rectangle: {
    dimensionsLabel: '300 × 250 Medium Rectangle',
    containerClass: 'w-full max-w-[336px] mx-auto lg:mx-0 my-6 lg:my-0',
    innerClass: 'min-h-[250px] w-full px-5 py-6',
  },
  'in-content': {
    dimensionsLabel: '728 × 90 In-Content Unit',
    containerClass: 'w-full max-w-[760px] mx-auto my-8 sm:my-10',
    innerClass: 'min-h-[90px] w-full px-4 py-3',
  },
};

/**
 * Adsterra-compliant Advertisement Placeholder Slot
 *
 * ADSTERRA INTEGRATION INSTRUCTIONS (Post Domain Approval):
 * 1. Do NOT add popunders, social bars, or sticky overlays.
 * 2. Keep generous margin around interactive calculator buttons and inputs.
 * 3. After `india-gst-calculator.pages.dev` is approved in Adsterra:
 *    - Replace the placeholder box below with an isolated iframe or React ref container
 *      that injects the approved Adsterra Banner script (728x90 or 300x250) matching `slotId`.
 *    - Example:
 *      // const adRef = useRef<HTMLDivElement>(null);
 *      // Paste Adsterra `atOptions` + `invoke.js` script loader inside useEffect targeting adRef.current
 */
export const AdSlot: React.FC<AdSlotProps> = ({ variant, slotId, className = '' }) => {
  const config = VARIANT_CONFIG[variant];

  return (
    <aside
      aria-label="Advertisement"
      data-ad-slot={slotId}
      className={`no-print ${config.containerClass} ${className}`}
    >
      <div className="rounded-xl border border-slate-200/90 bg-white/80 p-3 shadow-xs">
        <div className="mb-2 flex items-center justify-between text-[11px] font-medium tracking-wide text-slate-400">
          <span>Advertisement</span>
          <span className="font-mono text-[10px] text-slate-400">{config.dimensionsLabel}</span>
        </div>

        {/* ADSTERRA_PASTE_POINT: Replace this inner placeholder div with approved Adsterra banner code */}
        <div
          className={`flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/80 text-center ${config.innerClass}`}
        >
          <p className="text-xs font-medium text-slate-500">Reserved Ad Space</p>
          <p className="mt-0.5 text-[11px] text-slate-400">
            Non-intrusive placement · No popunders or overlays
          </p>
        </div>
      </div>
    </aside>
  );
};
