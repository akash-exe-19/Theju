import { Volume2, VolumeX } from "lucide-react";

export default function AudioToggle({
  isMuted,
  activeTrackTitle,
  isTrackMuted,
  onToggle,
}) {
  const showingTrack = Boolean(activeTrackTitle);
  const muted = showingTrack ? isTrackMuted : isMuted;
  const label = showingTrack
    ? activeTrackTitle
    : muted
      ? "Sound Off"
      : "Ambient On";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={
        showingTrack
          ? `${isTrackMuted ? "Unmute" : "Mute"} ${activeTrackTitle}`
          : muted
            ? "Unmute ambient music"
            : "Mute ambient music"
      }
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-3.5 py-2 text-xs tracking-widest uppercase text-amber-100/80 backdrop-blur-md transition-all hover:border-amber-300/40 hover:bg-black/50 hover:text-amber-100 cursor-pointer"
    >
      {muted ? (
        <>
          <VolumeX className="h-3.5 w-3.5 text-amber-200/70" />
          <span>{label}</span>
        </>
      ) : (
        <>
          <Volume2 className="h-3.5 w-3.5 text-amber-300" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
