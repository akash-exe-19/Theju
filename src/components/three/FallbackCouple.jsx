import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Stylized sculpted couple holding hands with subtle breathing, gentle sway,
 * and a glowing golden thread connecting their intertwined hands.
 */
export default function FallbackCouple({ scrollRef }) {
  const groupRef = useRef();
  const leftCharRef = useRef();
  const rightCharRef = useRef();
  const leftHeadRef = useRef();
  const rightHeadRef = useRef();
  const threadRef = useRef();
  const handGlowRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const progress = scrollRef?.current ?? 0;

    // Gentle breathing and swaying while keeping held hands connected
    if (leftCharRef.current) {
      leftCharRef.current.position.y = Math.sin(t * 1.4) * 0.012;
      leftCharRef.current.rotation.z = Math.sin(t * 0.7) * 0.01;
      leftCharRef.current.position.x = -0.3;
    }

    if (rightCharRef.current) {
      rightCharRef.current.position.y = Math.sin(t * 1.4 + 0.6) * 0.012;
      rightCharRef.current.rotation.z = -Math.sin(t * 0.7 + 0.5) * 0.01;
      rightCharRef.current.position.x = 0.3;
    }

    if (leftHeadRef.current) {
      leftHeadRef.current.rotation.y = Math.sin(t * 0.5) * 0.06 + 0.14;
      leftHeadRef.current.rotation.z = Math.sin(t * 0.8) * 0.03;
    }

    if (rightHeadRef.current) {
      rightHeadRef.current.rotation.y = -Math.sin(t * 0.5 + 1) * 0.06 - 0.14;
      rightHeadRef.current.rotation.z = -Math.sin(t * 0.8) * 0.03;
    }

    // Golden thread pulsing between their clasped hands
    if (threadRef.current) {
      const pulse = 1 + Math.sin(progress * Math.PI) * 0.25;
      threadRef.current.scale.x = pulse;
    }

    if (handGlowRef.current) {
      handGlowRef.current.scale.setScalar(1 + Math.sin(t * 2.5) * 0.12);
    }
  });

  const skinMatA = (
    <meshStandardMaterial color="#e8b89a" roughness={0.45} metalness={0.05} />
  );
  const skinMatB = (
    <meshStandardMaterial color="#f0c7ad" roughness={0.42} metalness={0.05} />
  );

  return (
    <group ref={groupRef} position={[0, 0.02, 0]}>
      {/* Partner A (Left) */}
      <group ref={leftCharRef} position={[-0.3, 0, 0]}>
        {/* Legs */}
        <mesh position={[-0.08, 0.38, 0]} castShadow>
          <capsuleGeometry args={[0.065, 0.56, 8, 16]} />
          <meshStandardMaterial color="#1e293b" roughness={0.75} />
        </mesh>
        <mesh position={[0.08, 0.38, 0]} castShadow>
          <capsuleGeometry args={[0.065, 0.56, 8, 16]} />
          <meshStandardMaterial color="#1e293b" roughness={0.75} />
        </mesh>

        {/* Torso / Coat */}
        <mesh position={[0, 0.96, 0]} castShadow>
          <capsuleGeometry args={[0.15, 0.42, 12, 24]} />
          <meshStandardMaterial color="#334155" roughness={0.65} />
        </mesh>

        {/* Warm scarf accent */}
        <mesh position={[0, 1.23, 0]} rotation={[0.1, 0, 0]} castShadow>
          <torusGeometry args={[0.12, 0.04, 12, 24]} />
          <meshStandardMaterial color="#d97706" roughness={0.8} />
        </mesh>

        {/* Head */}
        <group ref={leftHeadRef} position={[0, 1.44, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.165, 24, 24]} />
            {skinMatA}
          </mesh>
          {/* Stylized Hair */}
          <mesh position={[0, 0.05, -0.02]} castShadow>
            <sphereGeometry args={[0.172, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
            <meshStandardMaterial color="#1c1917" roughness={0.6} />
          </mesh>
        </group>

        {/* Outer Left Arm & Hand */}
        <mesh position={[-0.17, 0.94, 0]} rotation={[0, 0, -0.14]} castShadow>
          <capsuleGeometry args={[0.046, 0.38, 8, 16]} />
          <meshStandardMaterial color="#334155" roughness={0.65} />
        </mesh>
        <mesh position={[-0.205, 0.71, 0]} castShadow>
          <sphereGeometry args={[0.042, 16, 16]} />
          {skinMatA}
        </mesh>

        {/* Inner Right Arm reaching to hold hands */}
        <mesh position={[0.215, 0.93, 0.075]} rotation={[-0.36, 0, 0.43]} castShadow>
          <capsuleGeometry args={[0.044, 0.3, 8, 16]} />
          <meshStandardMaterial color="#334155" roughness={0.65} />
        </mesh>
      </group>

      {/* Partner B (Right) */}
      <group ref={rightCharRef} position={[0.3, 0, 0]}>
        {/* Legs */}
        <mesh position={[-0.07, 0.36, 0]} castShadow>
          <capsuleGeometry args={[0.058, 0.52, 8, 16]} />
          <meshStandardMaterial color="#27272a" roughness={0.75} />
        </mesh>
        <mesh position={[0.07, 0.36, 0]} castShadow>
          <capsuleGeometry args={[0.058, 0.52, 8, 16]} />
          <meshStandardMaterial color="#27272a" roughness={0.75} />
        </mesh>

        {/* Stylized Dress / Coat */}
        <mesh position={[0, 0.88, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.21, 0.54, 24]} />
          <meshStandardMaterial color="#9f1239" roughness={0.6} />
        </mesh>

        {/* Upper Torso */}
        <mesh position={[0, 1.06, 0]} castShadow>
          <capsuleGeometry args={[0.125, 0.22, 12, 24]} />
          <meshStandardMaterial color="#be123c" roughness={0.6} />
        </mesh>

        {/* Head */}
        <group ref={rightHeadRef} position={[0, 1.38, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.155, 24, 24]} />
            {skinMatB}
          </mesh>
          {/* Stylized Hair Cap */}
          <mesh position={[0, 0.035, -0.02]} castShadow>
            <sphereGeometry args={[0.165, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.68]} />
            <meshStandardMaterial color="#292524" roughness={0.55} />
          </mesh>
          {/* Hair tie at back of head */}
          <mesh position={[0, 0.01, -0.172]} rotation={[Math.PI * 0.45, 0, 0]}>
            <torusGeometry args={[0.036, 0.012, 10, 20]} />
            <meshStandardMaterial color="#fbbf24" roughness={0.4} />
          </mesh>
          {/* Ponytail centered at the back, draping naturally backward */}
          <mesh position={[0, -0.09, -0.21]} rotation={[-0.34, 0, 0]} castShadow>
            <capsuleGeometry args={[0.048, 0.22, 10, 16]} />
            <meshStandardMaterial color="#292524" roughness={0.55} />
          </mesh>
        </group>

        {/* Outer Right Arm & Hand */}
        <mesh position={[0.165, 0.91, 0]} rotation={[0, 0, 0.18]} castShadow>
          <capsuleGeometry args={[0.04, 0.36, 8, 16]} />
          <meshStandardMaterial color="#be123c" roughness={0.6} />
        </mesh>
        <mesh position={[0.205, 0.69, 0]} castShadow>
          <sphereGeometry args={[0.038, 16, 16]} />
          {skinMatB}
        </mesh>

        {/* Inner Left Arm reaching to hold hands */}
        <mesh position={[-0.215, 0.92, 0.075]} rotation={[-0.36, 0, -0.43]} castShadow>
          <capsuleGeometry args={[0.04, 0.29, 8, 16]} />
          <meshStandardMaterial color="#be123c" roughness={0.6} />
        </mesh>
      </group>

      {/* Intertwined Hands & Glowing Golden Thread */}
      <group position={[0, 0.77, 0.14]}>
        {/* Partner A hand */}
        <mesh position={[-0.022, 0.005, 0]} rotation={[0.2, 0.3, 0.2]} castShadow>
          <sphereGeometry args={[0.044, 16, 16]} />
          {skinMatA}
        </mesh>
        {/* Partner B hand */}
        <mesh position={[0.022, -0.005, 0.012]} rotation={[0.2, -0.3, -0.2]} castShadow>
          <sphereGeometry args={[0.04, 16, 16]} />
          {skinMatB}
        </mesh>
        <mesh ref={handGlowRef}>
          <sphereGeometry args={[0.068, 16, 16]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#f59e0b"
            emissiveIntensity={2.0}
            transparent
            opacity={0.45}
            roughness={0.2}
          />
        </mesh>
        <mesh ref={threadRef} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.01, 0.01, 0.16, 12]} />
          <meshStandardMaterial
            color="#fde68a"
            emissive="#fbbf24"
            emissiveIntensity={2.8}
            transparent
            opacity={0.9}
          />
        </mesh>
        <pointLight color="#fbbf24" intensity={1.4} distance={2.5} />
      </group>
    </group>
  );
}
