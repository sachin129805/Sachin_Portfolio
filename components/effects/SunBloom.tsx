"use client";

import { EffectComposer, Bloom } from "@react-three/postprocessing";

export default function SunBloom() {
  return (
    <EffectComposer>
      <Bloom
        intensity={2}
        mipmapBlur
        luminanceThreshold={0.2}
      />
    </EffectComposer>
  );
}