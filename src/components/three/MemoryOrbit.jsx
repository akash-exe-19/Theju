import { useRef, useMemo, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { storyData } from "../../data/storyData";

function createFallbackTexture(memory) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  const [c1, c2] = memory.gradient || ["#1e1b4b", "#be185d"];
  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, c1);
  grad.addColorStop(1, c2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Soft glowing stars/orbs
  for (let i = 0; i < 24; i++) {
    ctx.beginPath();
    ctx.arc(
      (Math.sin(i * 12.9898) * 0.5 + 0.5) * 512,
      (Math.cos(i * 78.233) * 0.5 + 0.5) * 512,
      1.5 + (i % 4),
      0,
      Math.PI * 2
    );
    ctx.fillStyle = "rgba(255, 240, 210, 0.45)";
    ctx.fill();
  }

  ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
  ctx.font = "italic 34px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(memory.title, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLabelTexture(title, date) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#faf6ee";
  ctx.fillRect(0, 0, 512, 128);

  ctx.fillStyle = "#1f2937";
  ctx.font = "600 30px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(title, 256, 56);

  ctx.fillStyle = "#6b7280";
  ctx.font = "400 22px sans-serif";
  ctx.fillText(date, 256, 94);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function PolaroidFrame({ memory, index, total, scrollRef, onSelect }) {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [photoTex, setPhotoTex] = useState(() => createFallbackTexture(memory));

  useEffect(() => {
    if (!memory.image) return;
    const loader = new THREE.TextureLoader();
    let mounted = true;
    loader.load(
      memory.image,
      (tex) => {
        if (!mounted) return;
        tex.colorSpace = THREE.SRGBColorSpace;
        setPhotoTex(tex);
      },
      undefined,
      () => {}
    );
    return () => {
      mounted = false;
    };
  }, [memory.image]);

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

    // Visible primarily during Chapter 2 (12% - 45% scroll)
    const visibility =
      THREE.MathUtils.smoothstep(p, 0.1, 0.18) *
      (1 - THREE.MathUtils.smoothstep(p, 0.38, 0.48));

    groupRef.current.visible = visibility > 0.02;
    if (!groupRef.current.visible) return;

    // Rotate from right to left across the front, starting with #1 facing the camera
    const baseAngle = Math.PI / 2 - (index / total) * Math.PI * 2;
    const scrollSpin = (p - 0.15) * Math.PI * 1.4;
    const angle = baseAngle + scrollSpin + t * 0.12;
    const radius = 2.45;

    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const y = 0.95 + Math.sin(t * 0.9 + index * 1.5) * 0.14;

    groupRef.current.position.set(x, y, z);
    groupRef.current.lookAt(0, 0.95, 0);
    groupRef.current.rotateY(Math.PI); // Face outward toward orbiting camera

    const targetScale = (hovered ? 1.14 : 1.0) * (0.4 + visibility * 0.6);
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.1
    );
  });

  return (
    <group
      ref={groupRef}
      onClick={(e) => {
        if (!groupRef.current?.visible) return;
        e.stopPropagation();
        onSelect(memory);
      }}
      onPointerOver={(e) => {
        if (!groupRef.current?.visible) return;
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Polaroid Backing */}
      <mesh castShadow>
        <boxGeometry args={[0.92, 1.12, 0.03]} />
        <meshStandardMaterial color="#faf6ee" roughness={0.6} />
      </mesh>

      {/* Photo Plane (centered cleanly without caption text underneath) */}
      <mesh position={[0, 0.04, 0.018]}>
        <planeGeometry args={[0.8, 0.88]} />
        <meshBasicMaterial map={photoTex} />
      </mesh>

      {/* Floating Glass Memory Orb beside frame */}
      <mesh position={[0.56, 0.45, 0.08]}>
        <sphereGeometry args={[0.09, 20, 20]} />
        <meshPhysicalMaterial
          color={memory.accentColor || "#fbbf24"}
          emissive={memory.accentColor || "#f59e0b"}
          emissiveIntensity={hovered ? 1.5 : 0.65}
          roughness={0.1}
          metalness={0.1}
          transmission={0.6}
          thickness={0.4}
        />
      </mesh>
    </group>
  );
}

export default function MemoryOrbit({ scrollRef, onSelectMemory }) {
  const memories = storyData.memories;

  return (
    <group>
      {memories.map((memory, idx) => (
        <PolaroidFrame
          key={memory.id}
          memory={memory}
          index={idx}
          total={memories.length}
          scrollRef={scrollRef}
          onSelect={onSelectMemory}
        />
      ))}
    </group>
  );
}
