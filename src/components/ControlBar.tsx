import { ChevronDown, ChevronUp, Monitor, RotateCcw, Smartphone } from 'lucide-react';
import { formatSlideIndicator, TOTAL_SLIDES } from '../utils/presentation';

interface ControlBarProps {
  tvMode: boolean;
  activeSlideIndex: number;
  onToggleTvMode: () => void;
  onNavigateSlide: (index: number) => void;
  onReplayCurtain: () => void;
}

export function ControlBar({
  tvMode,
  activeSlideIndex,
  onToggleTvMode,
  onNavigateSlide,
  onReplayCurtain,
}: ControlBarProps) {
  const indicator = formatSlideIndicator(activeSlideIndex, TOTAL_SLIDES);

  return (
    <aside
      aria-label="Presentation controls"
      className="fixed top-3 right-3 sm:top-4 sm:right-4 z-50 flex items-center gap-1.5 rounded-full border border-[#0047CC]/25 bg-[#0A1A3F]/92 px-2 py-1.5 text-white shadow-xl backdrop-blur-md"
    >
      <span
        data-testid="slide-indicator"
        className="font-en px-2.5 text-xs font-extrabold tracking-wider tabular-nums text-[#FFD400] whitespace-nowrap shrink-0"
      >
        {indicator}
      </span>

      <button
        type="button"
        onClick={onReplayCurtain}
        title="Replay opening curtain"
        aria-label="Replay opening curtain"
        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-blue-100 hover:bg-white/15 hover:text-[#FFD400] transition-colors cursor-pointer"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      {tvMode && (
        <div className="flex items-center gap-0.5 border-x border-white/15 px-1">
          <button
            type="button"
            onClick={() => onNavigateSlide(activeSlideIndex - 1)}
            disabled={activeSlideIndex <= 0}
            aria-label="Previous section"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white hover:bg-white/15 disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-default"
          >
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigateSlide(activeSlideIndex + 1)}
            disabled={activeSlideIndex >= TOTAL_SLIDES - 1}
            aria-label="Next section"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white hover:bg-white/15 disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-default"
          >
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={onToggleTvMode}
        aria-pressed={tvMode}
        data-testid="tv-mode-toggle"
        className={`inline-flex items-center gap-2 rounded-full px-3 sm:px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD400] ${
          tvMode
            ? 'bg-[#FFD400] text-[#0A1A3F] hover:bg-[#ffe047]'
            : 'bg-[#0047CC] text-white hover:bg-[#0055ee]'
        }`}
      >
        {tvMode ? (
          <Smartphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        ) : (
          <Monitor className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">
          {tvMode ? 'TV മോഡ്: ഓൺ' : 'TV / പ്രസന്റേഷൻ മോഡ്'}
        </span>
        <span className="sm:hidden">{tvMode ? 'TV ഓൺ' : 'TV മോഡ്'}</span>
      </button>
    </aside>
  );
}
