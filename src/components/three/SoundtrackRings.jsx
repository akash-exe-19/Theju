import { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { storyData } from "../../data/storyData";

function VinylRing({ track, index, total, scrollRef, activeTrackId, onToggleTrack }) {
  const groupRef = useRef();
  const ringRef = useRef();
  const [hovered, setHovered] = useState(false);
  const isPlaying = activeTrackId === track.id;

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const p = scrollRef?.current ?? 0;
    const t = state.clock.getElapsedTime();

    // Visible during Chapter 3 (42% - 72% scroll)
    const visibility =
      THREE.MathUtils.smoothstep(p, 0.42, 0.5) *
      (1 - THREE.MathUtils.smoothstep(p, 0.68, 0.75));

    groupRef.current.visible = visibility > 0.02;
    if (!groupRef.current.visible) return;

    const spread = (index - (total - 1) / 2) * 1.45;
    groupRef.current.position.set(
      spread,
      2.15 + Math.sin(t * 1.1 + index * 1.2) * 0.12,
      -1.2
    );

    const baseScale = 0.5 + visibility * 0.5;
    const pulse = isPlaying ? 1 + Math.sin(t * 7) * 0.07 : hovered ? 1.1 : 1.0;
    groupRef.current.scale.setScalar(baseScale * pulse);

    if (ringRef.current) {
      ringRef.current.rotation.z = t * (isPlaying ? 1.4 : 0.35);
      ringRef.current.rotation.x = Math.sin(t * 0.6 + index) * 0.25 + 0.4;
    }
  });

  const ringColor = isPlaying ? "#f472b6" : hovered ? "#fde68a" : "#818cf8";

  return (
    <group
      ref={groupRef}
      onClick={(e) => {
        if (!groupRef.current?.visible) return;
        e.stopPropagation();
        onToggleTrack(track);
      }}
      onPointerOver={(e) => {
        if (!groupRef.current?.visible) return;
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Outer Vinyl / Audio Wave Ring */}
      <group ref={ringRef}>
        <mesh>
          <torusGeometry args={[0.42, 0.032, 16, 48]} />
          <meshStandardMaterial
            color={ringColor}
            emissive={ringColor}
            emissiveIntensity={isPlaying ? 2.4 : hovered ? 1.5 : 0.8}
            roughness={0.2}
          />
        </mesh>
        {/* Inner Vinyl Groove */}
        <mesh>
          <torusGeometry args={[0.28, 0.015, 12, 36]} />
          <meshStandardMaterial
            color="#1e1b4b"
            emissive={ringColor}
            emissiveIntensity={isPlaying ? 1.2 : 0.35}
          />
        </mesh>
        {/* Center Disc */}
        <mesh>
          <cylinderGeometry args={[0.14, 0.14, 0.02, 24]} />
          <meshStandardMaterial
            color={isPlaying ? "#fbbf24" : "#312e81"}
            emissive={isPlaying ? "#f59e0b" : "#4338ca"}
            emissiveIntensity={isPlaying ? 1.6 : 0.5}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function SoundtrackRings({ scrollRef, activeTrackId, onToggleTrack }) {
  const tracks = storyData.wrapped.soundtrack;

  return (
    <group>
      {tracks.map((track, idx) => (
        <VinylRing
          key={track.id}
          track={track}
          index={idx}
          total={tracks.length}
          scrollRef={scrollRef}
          activeTrackId={activeTrackId}
          onToggleTrack={onToggleTrack}
        />
      ))}
    </group>
  );
}
