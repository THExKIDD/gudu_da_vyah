import { Volume2, VolumeX } from 'lucide-react';
import { WEDDING_DATA } from '../../data/wedding';

interface AudioToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function AudioToggle({ isPlaying, onToggle }: AudioToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Pause wedding shehnai' : 'Play wedding shehnai'}
      title={WEDDING_DATA.audio.label}
      className="fixed top-3.5 right-3.5 z-50 flex items-center gap-1.5 rounded-full border border-[#C9A24B]/70 bg-[#25030B]/85 px-3 py-2 text-[#E8CF8F] shadow-[0_6px_20px_rgba(0,0,0,0.45)] backdrop-blur-md transition-transform duration-300 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8CF8F] cursor-pointer"
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        {isPlaying && (
          <span className="absolute inset-0 rounded-full border border-[#E8CF8F]/50 animate-ping" />
        )}
        {isPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
      </span>
      <span className="font-display text-[10px] tracking-[0.16em] uppercase hidden sm:inline">
        {isPlaying ? 'Shehnai On' : 'Shehnai Off'}
      </span>
    </button>
  );
}
