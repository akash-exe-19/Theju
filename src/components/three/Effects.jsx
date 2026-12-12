import {
  EffectComposer,
  Bloom,
  DepthOfField,
  Vignette,
} from "@react-three/postprocessing";

export default function Effects({ isMobile }) {
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={0.55}
        luminanceThreshold={0.78}
        luminanceSmoothing={0.35}
        mipmapBlur
      />
      {!isMobile && (
        <DepthOfField
          focusDistance={0.015}
          focalLength={0.035}
          bokehScale={2.2}
        />
      )}
      <Vignette eskil={false} offset={0.18} darkness={0.55} />
    </EffectComposer>
  );
}
