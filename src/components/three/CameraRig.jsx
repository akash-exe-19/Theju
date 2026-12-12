import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export default function CameraRig({ scrollRef }) {
  const { camera, size } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0.85, 1.35));
  const targetLook = useRef(new THREE.Vector3(0, 0.78, 0.14));
  const currentLook = useRef(new THREE.Vector3(0, 0.78, 0.14));

  // Adapt FOV for portrait mobile & tablet screens so wide 3D orbits stay in frame
  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const nextFov = aspect < 0.75 ? 64 : aspect < 1.15 ? 54 : 45;
    if (camera.fov !== nextFov) {
      camera.fov = nextFov;
      camera.updateProjectionMatrix();
    }
  }, [camera, size.width, size.height]);

  useFrame((_, delta) => {
    const p = scrollRef?.current ?? 0;
    const damp = 1 - Math.exp(-5.5 * delta);

    if (p < 0.15) {
      // Chapter 1: Tight close-up on intertwined hands -> pull back to reveal couple
      const t = p / 0.15;
      targetPos.current.set(
        THREE.MathUtils.lerp(0, 0, t),
        THREE.MathUtils.lerp(0.85, 1.35, t),
        THREE.MathUtils.lerp(1.35, 3.6, t)
      );
      targetLook.current.set(
        0,
        THREE.MathUtils.lerp(0.78, 0.95, t),
        THREE.MathUtils.lerp(0.14, 0, t)
      );
    } else if (p < 0.4) {
      // Chapter 2: 180-degree orbital arc around the couple & memory frames
      const t = (p - 0.15) / 0.25;
      const angle = t * Math.PI; // 0 to 180 deg
      const radius = 3.85;
      targetPos.current.set(
        Math.sin(angle) * radius,
        1.35 + Math.sin(t * Math.PI) * 0.25,
        Math.cos(angle) * radius
      );
      targetLook.current.set(0, 0.98, 0);
    } else if (p < 0.7) {
      // Chapter 3: Tilt up into the stars for "Us Wrapped" & Soundtrack Rings
      const t = (p - 0.4) / 0.3;
      const startX = Math.sin(Math.PI) * 3.85;
      const startZ = Math.cos(Math.PI) * 3.85;
      // Smoothly swing back to front-ish wide low angle tilting up
      targetPos.current.set(
        THREE.MathUtils.lerp(startX, 0, Math.min(1, t * 1.4)),
        THREE.MathUtils.lerp(1.35, 1.0, t),
        THREE.MathUtils.lerp(startZ, 4.3, Math.min(1, t * 1.3))
      );
      targetLook.current.set(0, THREE.MathUtils.lerp(0.98, 1.95, t), -0.8);
    } else if (p < 0.9) {
      // Chapter 4: Intimate view amidst glowing paper lanterns
      const t = (p - 0.7) / 0.2;
      targetPos.current.set(
        THREE.MathUtils.lerp(0, 0.55, t),
        THREE.MathUtils.lerp(1.0, 1.3, t),
        THREE.MathUtils.lerp(4.3, 3.85, t)
      );
      targetLook.current.set(0, THREE.MathUtils.lerp(1.95, 1.12, t), 0);
    } else {
      // Chapter 5: Wide cinematic silhouette shot toward glowing horizon sunrise
      const t = (p - 0.9) / 0.1;
      targetPos.current.set(
        THREE.MathUtils.lerp(0.55, 0, t),
        THREE.MathUtils.lerp(1.3, 1.22, t),
        THREE.MathUtils.lerp(3.85, 4.9, t)
      );
      targetLook.current.set(0, 1.15, THREE.MathUtils.lerp(0, -4.5, t));
    }

    camera.position.lerp(targetPos.current, damp);
    currentLook.current.lerp(targetLook.current, damp);
    camera.lookAt(currentLook.current);
  });

  return null;
}
