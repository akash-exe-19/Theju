import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

/**
 * Stylized floating diorama island that subtly splits into two halves
 * connected by a glowing golden bridge as scroll progresses, symbolizing
 * bridging the long distance between City A and City B.
 */
export default function FloatingIsland({ scrollRef }) {
  const leftHalfRef = useRef();
  const rightHalfRef = useRef();
  const bridgeThreadRef = useRef();
  const islandGroupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const progress = scrollRef?.current ?? 0;

    // Gentle floating bob
    if (islandGroupRef.current) {
      islandGroupRef.current.position.y = Math.sin(t * 0.6) * 0.04;
    }

    // Island subtly splits during Chapters 2-4 and reunites at Horizon (Chapter 5)
    const split = Math.sin(progress * Math.PI) * 0.22;
    if (leftHalfRef.current) {
      leftHalfRef.current.position.x = -split;
    }
    if (rightHalfRef.current) {
      rightHalfRef.current.position.x = split;
    }
    if (bridgeThreadRef.current) {
      bridgeThreadRef.current.scale.x = 1 + split * 6;
      bridgeThreadRef.current.material.emissiveIntensity =
        1.5 + Math.sin(t * 2.2) * 0.4 + split * 2.5;
    }
  });

  return (
    <group ref={islandGroupRef} position={[0, -0.05, 0]}>
      {/* Left Island Half */}
      <group ref={leftHalfRef}>
        <mesh position={[-0.75, -0.1, 0]} receiveShadow>
          <cylinderGeometry args={[1.45, 1.15, 0.22, 24, 1, false, Math.PI * 0.5, Math.PI]} />
          <meshStandardMaterial color="#2c4a3e" roughness={0.85} />
        </mesh>
        <mesh position={[-0.75, -0.58, 0]}>
          <coneGeometry args={[1.15, 0.95, 10, 1, false, Math.PI * 0.5, Math.PI]} />
          <meshStandardMaterial color="#2b2638" roughness={0.92} flatShading />
        </mesh>
        {/* Stylized glowing flora / stone on left */}
        <mesh position={[-1.15, 0.08, -0.45]} castShadow>
          <dodecahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial color="#475569" roughness={0.9} flatShading />
        </mesh>
        <mesh position={[-1.35, 0.22, 0.35]}>
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshStandardMaterial
            color="#fde68a"
            emissive="#f59e0b"
            emissiveIntensity={2.2}
          />
        </mesh>
      </group>

      {/* Right Island Half */}
      <group ref={rightHalfRef}>
        <mesh position={[0.75, -0.1, 0]} receiveShadow>
          <cylinderGeometry args={[1.45, 1.15, 0.22, 24, 1, false, -Math.PI * 0.5, Math.PI]} />
          <meshStandardMaterial color="#2c4a3e" roughness={0.85} />
        </mesh>
        <mesh position={[0.75, -0.58, 0]}>
          <coneGeometry args={[1.15, 0.95, 10, 1, false, -Math.PI * 0.5, Math.PI]} />
          <meshStandardMaterial color="#2b2638" roughness={0.92} flatShading />
        </mesh>
        {/* Stylized glowing flora / stone on right */}
        <mesh position={[1.2, 0.09, 0.38]} castShadow>
          <dodecahedronGeometry args={[0.14, 0]} />
          <meshStandardMaterial color="#475569" roughness={0.9} flatShading />
        </mesh>
        <mesh position={[1.3, 0.24, -0.35]}>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshStandardMaterial
            color="#fbcfe8"
            emissive="#fb7185"
            emissiveIntensity={2.0}
          />
        </mesh>
      </group>

      {/* Center Core Platform under couple */}
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <cylinderGeometry args={[0.92, 0.72, 0.22, 32]} />
        <meshStandardMaterial color="#335749" roughness={0.85} />
      </mesh>
      <mesh position={[0, -0.52, 0]}>
        <coneGeometry args={[0.72, 0.85, 12]} />
        <meshStandardMaterial color="#241f31" roughness={0.92} flatShading />
      </mesh>

      {/* Glowing Golden Thread / Rift across the island */}
      <mesh ref={bridgeThreadRef} position={[0, 0.035, 0]}>
        <boxGeometry args={[0.35, 0.018, 1.85]} />
        <meshStandardMaterial
          color="#fde68a"
          emissive="#f59e0b"
          emissiveIntensity={1.6}
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* Floating Miniature Satellite Rocks */}
      <mesh position={[-2.2, -0.35, -1.1]} rotation={[0.4, 0.6, 0.2]}>
        <dodecahedronGeometry args={[0.22, 0]} />
        <meshStandardMaterial color="#2a2438" roughness={0.9} flatShading />
      </mesh>
      <mesh position={[2.35, -0.2, 0.9]} rotation={[0.2, 1.1, 0.5]}>
        <dodecahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial color="#2a2438" roughness={0.9} flatShading />
      </mesh>
      <mesh position={[1.7, -0.75, -1.6]} rotation={[0.8, 0.2, 0.1]}>
        <dodecahedronGeometry args={[0.14, 0]} />
        <meshStandardMaterial color="#2a2438" roughness={0.9} flatShading />
      </mesh>
    </group>
  );
}
