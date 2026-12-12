import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Sparkles, Stars } from "@react-three/drei";
import * as THREE from "three";

const COLOR_CH1 = new THREE.Color("#291731"); // Warm golden twilight
const COLOR_CH2 = new THREE.Color("#1a1430"); // Dreamy dusk
const COLOR_CH3 = new THREE.Color("#090b22"); // Deep indigo aurora
const COLOR_CH4 = new THREE.Color("#070815"); // Starry midnight
const COLOR_CH5 = new THREE.Color("#23152a"); // Horizon sunrise

const LIGHT_WARM = new THREE.Color("#ffb36b");
const LIGHT_COOL = new THREE.Color("#818cf8");
const LIGHT_SUNRISE = new THREE.Color("#fb923c");

function StylizedCloud({ position, scale = 1, speed = 0.08 }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.x = position[0] + Math.sin(t * speed) * 0.35;
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.9, 16, 16]} />
        <meshStandardMaterial
          color="#a78bfa"
          emissive="#4c1d95"
          emissiveIntensity={0.25}
          transparent
          opacity={0.14}
          roughness={1}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0.75, -0.1, 0.1]}>
        <sphereGeometry args={[0.68, 16, 16]} />
        <meshStandardMaterial
          color="#f472b6"
          emissive="#831843"
          emissiveIntensity={0.2}
          transparent
          opacity={0.12}
          roughness={1}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[-0.75, -0.15, -0.1]}>
        <sphereGeometry args={[0.65, 16, 16]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#78350f"
          emissiveIntensity={0.2}
          transparent
          opacity={0.1}
          roughness={1}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

export default function EnvironmentScene({ scrollRef }) {
  const { scene } = useThree();
  const rimLightRef = useRef();
  const ambientRef = useRef();
  const sunDiscRef = useRef();
  const sparklesGroupRef = useRef();
  const tempColor = useMemo(() => new THREE.Color(), []);
  const tempLightColor = useMemo(() => new THREE.Color(), []);

  useFrame((state) => {
    const p = scrollRef?.current ?? 0;
    const t = state.clock.getElapsedTime();

    // Sky background color transition across chapters
    if (p < 0.25) {
      tempColor.lerpColors(COLOR_CH1, COLOR_CH2, p / 0.25);
    } else if (p < 0.55) {
      tempColor.lerpColors(COLOR_CH2, COLOR_CH3, (p - 0.25) / 0.3);
    } else if (p < 0.85) {
      tempColor.lerpColors(COLOR_CH3, COLOR_CH4, (p - 0.55) / 0.3);
    } else {
      tempColor.lerpColors(COLOR_CH4, COLOR_CH5, (p - 0.85) / 0.15);
    }

    scene.background = tempColor;
    if (scene.fog) {
      scene.fog.color.copy(tempColor);
    }

    // Rim light color temperature
    if (rimLightRef.current) {
      if (p < 0.4) {
        tempLightColor.lerpColors(LIGHT_WARM, LIGHT_COOL, p / 0.4);
      } else if (p < 0.85) {
        tempLightColor.copy(LIGHT_COOL);
      } else {
        tempLightColor.lerpColors(LIGHT_COOL, LIGHT_SUNRISE, (p - 0.85) / 0.15);
      }
      rimLightRef.current.color.copy(tempLightColor);
      rimLightRef.current.intensity = p > 0.85 ? 4.2 : 2.6;
    }

    // Horizon sunrise glow in Chapter 5
    if (sunDiscRef.current) {
      const sunriseAlpha = THREE.MathUtils.smoothstep(p, 0.82, 0.98);
      sunDiscRef.current.visible = sunriseAlpha > 0.01;
      sunDiscRef.current.position.y = -2.5 + sunriseAlpha * 3.6;
      sunDiscRef.current.scale.setScalar(0.8 + sunriseAlpha * 0.6);
    }

    // Upward particle acceleration during Chapter 3 ("Us Wrapped")
    if (sparklesGroupRef.current) {
      const wrappedBoost =
        p > 0.38 && p < 0.72 ? Math.sin(((p - 0.38) / 0.34) * Math.PI) : 0;
      sparklesGroupRef.current.position.y =
        ((t * (0.05 + wrappedBoost * 0.6)) % 3) - 1.5;
    }
  });

  return (
    <>
      <fog attach="fog" args={["#291731", 8, 32]} />

      <ambientLight ref={ambientRef} intensity={0.55} color="#c4b5fd" />

      {/* Main warm key light */}
      <directionalLight
        position={[4, 6, 4]}
        intensity={1.5}
        color="#fde68a"
        castShadow
      />

      {/* Dynamic rim light behind the couple */}
      <directionalLight
        ref={rimLightRef}
        position={[-3, 3.5, -5]}
        intensity={2.6}
        color="#ffb36b"
      />

      {/* Soft fill */}
      <pointLight position={[0, 2.5, 2.5]} intensity={0.8} color="#f472b6" />

      {/* Starry sky */}
      <Stars
        radius={22}
        depth={30}
        count={2400}
        factor={3.5}
        saturation={0.5}
        fade
        speed={0.5}
      />

      {/* Floating golden fireflies / dust motes */}
      <group ref={sparklesGroupRef}>
        <Sparkles
          count={90}
          scale={[10, 6, 10]}
          size={2.6}
          speed={0.35}
          opacity={0.75}
          color="#fde68a"
        />
        <Sparkles
          count={50}
          scale={[12, 8, 12]}
          size={2.0}
          speed={0.25}
          opacity={0.5}
          color="#a78bfa"
        />
      </group>

      {/* Stylized twilight clouds */}
      <StylizedCloud position={[-4.5, 1.4, -5.5]} scale={1.5} speed={0.07} />
      <StylizedCloud position={[4.8, 2.0, -6.5]} scale={1.8} speed={0.05} />
      <StylizedCloud position={[0.5, -1.2, -7.5]} scale={2.1} speed={0.06} />
      <StylizedCloud position={[-5.5, -0.8, 2.5]} scale={1.2} speed={0.09} />

      {/* Horizon Sunrise Disc (Chapter 5) */}
      <group ref={sunDiscRef} position={[0, -2.5, -16]} visible={false}>
        <mesh>
          <circleGeometry args={[3.2, 48]} />
          <meshBasicMaterial color="#fb923c" transparent opacity={0.85} />
        </mesh>
        <mesh position={[0, 0, -0.1]}>
          <circleGeometry args={[5.2, 48]} />
          <meshBasicMaterial color="#f59e0b" transparent opacity={0.22} />
        </mesh>
      </group>
    </>
  );
}
