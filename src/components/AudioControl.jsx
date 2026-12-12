import { VolumeX } from 'lucide-react';

/**
 * Floating vinyl-disc audio control with concentric sound-wave ripple rings when playing.
 */
export default function AudioControl({ isPlaying, onToggle, visible }) {
  if (!visible) return null;

  return (
    <div className="fixed right-4 bottom-5 z-40 sm:right-[calc(50%-198px)]">
      <div className="relative flex items-center justify-center">
        {/* Dual concentric sound-wave ripples when audio is playing */}
        {isPlaying && (
          <>
            <span
              aria-hidden="true"
              className="animate-pulse-ring pointer-events-none absolute inset-0 rounded-full border border-[#C29642]/75"
            />
            <span
              aria-hidden="true"
              className="animate-pulse-ring-delayed pointer-events-none absolute inset-0 rounded-full border border-[#4B707D]/60"
            />
          </>
        )}

        <button
          type="button"
          onClick={onToggle}
          aria-label={isPlaying ? 'Matikan musik latar undangan' : 'Putar musik latar undangan'}
          aria-pressed={isPlaying}
          className="btn-tactile relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#375B67]/30 bg-white/92 text-[#375B67] shadow-[0_8px_22px_rgba(24,45,52,0.28)] backdrop-blur-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#375B67]"
        >
          {isPlaying ? (
            <span className="animate-vinyl relative flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#375B67]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#375B67]" />
              <span className="absolute top-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#C29642]" />
            </span>
          ) : (
            <VolumeX className="h-4.5 w-4.5 text-[#647B82]" />
          )}
        </button>
      </div>
    </div>
  );
}
