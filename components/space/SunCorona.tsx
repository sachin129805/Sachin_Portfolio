"use client";

import { AdditiveBlending, BackSide } from "three";

export default function SunCorona() {
  return (
    <mesh>
      <sphereGeometry args={[3.4, 128, 128]} />

      <meshBasicMaterial
        color="#ffb347"
        transparent
        opacity={0.08}
        blending={AdditiveBlending}
        side={BackSide}
        depthWrite={false}
      />
    </mesh>
  );
}