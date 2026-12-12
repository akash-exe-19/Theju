import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SceneCanvas from "./components/three/SceneCanvas";
import StoryOverlay from "./components/ui/StoryOverlay";
import AudioToggle from "./components/ui/AudioToggle";
import { MemoryModal, LanternModal } from "./components/ui/Modals";
import { audioEngine } from "./utils/ambientAudio";
import { storyData } from "./data/storyData";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export default function App() {
  const scrollTrackRef = useRef(null);
  const scrollRef = useRef(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedMemory, setSelectedMemory] = useState(null);
  const [selectedNote, setSelectedNote] = useState(null);
  const [isMuted, setIsMuted] = useState(false);
  const [activeTrackId, setActiveTrackId] = useState(null);
  const [isTrackMuted, setIsTrackMuted] = useState(false);
  const [celebrateBurstId, setCelebrateBurstId] = useState(0);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: scrollTrackRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.6,
      onUpdate: (self) => {
        scrollRef.current = self.progress;
        setScrollProgress(self.progress);
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  // Auto-start ambient music on load (and unlock AudioContext on first user gesture if browser suspends it)
  useEffect(() => {
    audioEngine.startBackground();

    const unlock = () => {
      audioEngine.ensureContext();
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("wheel", unlock);
    };

    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });
    window.addEventListener("touchstart", unlock, { passive: true });
    window.addEventListener("wheel", unlock, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("wheel", unlock);
      audioEngine.stopBackground();
    };
  }, []);

  const activeTrack = storyData.wrapped.soundtrack.find(
    (t) => t.id === activeTrackId
  );

  const handleToggleAudio = useCallback(() => {
    if (activeTrackId) {
      const muted = audioEngine.toggleTrackMute();
      setIsTrackMuted(muted);
      return;
    }
    const playing = audioEngine.toggleBackground();
    setIsMuted(!playing);
  }, [activeTrackId]);

  const handleToggleTrack = useCallback(
    (track) => {
      if (activeTrackId === track.id) {
        audioEngine.stopTrackSnippet();
        setActiveTrackId(null);
        setIsTrackMuted(false);
      } else {
        setIsMuted(true);
        setIsTrackMuted(false);
        setActiveTrackId(track.id);
        audioEngine.playTrackSnippet(track, () => {
          setActiveTrackId(null);
          setIsTrackMuted(false);
        });
      }
    },
    [activeTrackId]
  );

  const handleCelebrate = useCallback(() => {
    setCelebrateBurstId((id) => id + 1);
  }, []);

  return (
    <main className="relative w-full bg-[#090812]">
      {/* Full-viewport fixed 3D interactive canvas */}
      <SceneCanvas
        scrollRef={scrollRef}
        onSelectMemory={setSelectedMemory}
        onSelectNote={setSelectedNote}
        activeTrackId={activeTrackId}
        onToggleTrack={handleToggleTrack}
        celebrateBurstId={celebrateBurstId}
      />

      {/* Kinetic scroll-synced story overlay */}
      <StoryOverlay
        scrollProgress={scrollProgress}
        activeTrackId={activeTrackId}
        onToggleTrack={handleToggleTrack}
        onSelectNote={setSelectedNote}
        onCelebrate={handleCelebrate}
      />

      {/* Minimal corner ambient / track audio toggle */}
      <AudioToggle
        isMuted={isMuted}
        activeTrackTitle={activeTrack?.title}
        isTrackMuted={isTrackMuted}
        onToggle={handleToggleAudio}
      />

      {/* Interactive frosted-glass modals */}
      <MemoryModal
        memory={selectedMemory}
        onClose={() => setSelectedMemory(null)}
      />
      <LanternModal
        note={selectedNote}
        onClose={() => setSelectedNote(null)}
      />

      {/* 800vh scroll choreography track */}
      <div
        ref={scrollTrackRef}
        className="pointer-events-none relative z-10 h-[800vh] w-full"
      />
    </main>
  );
}
