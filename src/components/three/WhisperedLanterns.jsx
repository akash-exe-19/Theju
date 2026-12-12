import { useRef, useState, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { storyData } from "../../data/storyData";

function PaperLantern({ note, index, total, scrollRef, onSelect }) {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);
  const isInteractive = Boolean(note.message);

  useEffect(() => {
    document.body.style.cursor = hovered && isInteractive ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered, isInteractive]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const p = scrollRef?.current ?? 0;
    const t = state.clock.getElapsedTime();

    // Visible during Chapter 4 (66% - 92% scroll)
    const visibility =
      THREE.MathUtils.smoothstep(p, 0.66, 0.74) *
      (1 - THREE.MathUtils.smoothstep(p, 0.88, 0.94));

    groupRef.current.visible = visibility > 0.02;
    if (!groupRef.current.visible) return;

    const angle = (index / total) * Math.PI * 1.4 - Math.PI * 0.7 + t * 0.08;
    const radius = 2.1 + (index % 2) * 0.45;
    const x = Math.sin(angle) * radius;
    const z = Math.cos(angle) * radius * 0.65 - 0.3;
    const y = 1.05 + Math.sin(t * 1.2 + index * 1.7) * 0.18;

    groupRef.current.position.set(x, y, z);
    groupRef.current.rotation.y = Math.sin(t * 0.5 + index) * 0.2;

    const scale = (hovered ? 1.18 : 1.0) * (0.3 + visibility * 0.7);
    groupRef.current.scale.setScalar(scale);
  });

  return (
    <group
      ref={groupRef}
      onClick={(e) => {
        if (!isInteractive || !groupRef.current?.visible) return;
        e.stopPropagation();
        onSelect(note);
      }}
      onPointerOver={(e) => {
        if (!isInteractive || !groupRef.current?.visible) return;
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Warm Paper Lantern Body */}
      <mesh>
        <cylinderGeometry args={[0.19, 0.14, 0.36, 12]} />
        <meshStandardMaterial
          color="#fef3c7"
          emissive="#f59e0b"
          emissiveIntensity={hovered ? 2.2 : 1.35}
          roughness={0.5}
          transparent
          opacity={0.92}
        />
      </mesh>
      {/* Lantern Rim */}
      <mesh position={[0, -0.18, 0]}>
        <torusGeometry args={[0.14, 0.014, 8, 24]} />
        <meshStandardMaterial color="#78350f" roughness={0.7} />
      </mesh>
      {/* Inner Flame Glow */}
      <pointLight color="#fbbf24" intensity={hovered ? 1.8 : 0.9} distance={2.2} />
    </group>
  );
}

function CelebratoryLanterns({ burstId }) {
  const groupRef = useRef();
  const startTimeRef = useRef(0);

  const items = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        x: (Math.sin(i * 19.3) * 0.5 + (i % 5 - 2) * 0.45) * 2.2,
        z: -2 - (i % 6) * 1.2,
        speed: 0.7 + (i % 5) * 0.22,
        delay: (i % 4) * 0.2,
        color: i % 3 === 0 ? "#fbbf24" : i % 3 === 1 ? "#fb7185" : "#fde68a",
      })),
    []
  );

  useEffect(() => {
    if (burstId > 0) {
      startTimeRef.current = performance.now() / 1000;
    }
  }, [burstId]);

  useFrame(() => {
    if (!groupRef.current || burstId === 0) return;
    const elapsed = performance.now() / 1000 - startTimeRef.current;

    groupRef.current.children.forEach((child, i) => {
      const cfg = items[i];
      const t = Math.max(0, elapsed - cfg.delay);
      if (t <= 0 || t > 10) {
        child.visible = false;
        return;
      }
      child.visible = true;
      child.position.set(
        cfg.x + Math.sin(t * 1.5 + i) * 0.25,
        -0.5 + t * cfg.speed,
        cfg.z
      );
      child.rotation.y = t * 0.8;
    });
  });

  if (burstId === 0) return null;

  return (
    <group ref={groupRef}>
      {items.map((cfg, idx) => (
        <mesh key={idx} visible={false}>
          <cylinderGeometry args={[0.1, 0.075, 0.2, 8]} />
          <meshStandardMaterial
            color={cfg.color}
            emissive={cfg.color}
            emissiveIntensity={2.1}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function WhisperedLanterns({
  scrollRef,
  onSelectNote,
  celebrateBurstId,
}) {
  const notes = storyData.openWhenNotes;

  return (
    <group>
      {notes.map((note, idx) => (
        <PaperLantern
          key={note.id}
          note={note}
          index={idx}
          total={notes.length}
          scrollRef={scrollRef}
          onSelect={onSelectNote}
        />
      ))}
      <CelebratoryLanterns burstId={celebrateBurstId} />
    </group>
  );
}
