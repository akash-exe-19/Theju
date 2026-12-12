import { Canvas } from "@react-three/fiber";
import CoupleModel from "./CoupleModel";
import FloatingIsland from "./FloatingIsland";
import EnvironmentScene from "./EnvironmentScene";
import MemoryOrbit from "./MemoryOrbit";
import SoundtrackRings from "./SoundtrackRings";
import WhisperedLanterns from "./WhisperedLanterns";
import CameraRig from "./CameraRig";
import Effects from "./Effects";

export default function SceneCanvas({
  scrollRef,
  onSelectMemory,
  onSelectNote,
  activeTrackId,
  onToggleTrack,
  celebrateBurstId,
}) {
  return (
    <div className="fixed inset-0 w-screen h-screen z-0">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.85, 1.35], fov: 45, near: 0.1, far: 80 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          preserveDrawingBuffer: true,
        }}
      >
        <CameraRig scrollRef={scrollRef} />
        <EnvironmentScene scrollRef={scrollRef} />
        <FloatingIsland scrollRef={scrollRef} />
        <CoupleModel scrollRef={scrollRef} />
        <MemoryOrbit scrollRef={scrollRef} onSelectMemory={onSelectMemory} />
        <SoundtrackRings
          scrollRef={scrollRef}
          activeTrackId={activeTrackId}
          onToggleTrack={onToggleTrack}
        />
        <WhisperedLanterns
          scrollRef={scrollRef}
          onSelectNote={onSelectNote}
          celebrateBurstId={celebrateBurstId}
        />
        <Effects />
      </Canvas>
    </div>
  );
}
