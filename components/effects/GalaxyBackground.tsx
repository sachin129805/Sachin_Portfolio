"use client";

import { useLoader } from "@react-three/fiber";
import { TextureLoader, BackSide } from "three";

export default function GalaxyBackground() {
  const texture = useLoader(
    TextureLoader,
    "/textures/backgrounds/galaxy.jpg"
  );

  return (
    <mesh>
      <sphereGeometry args={[500, 64, 64]} />
      <meshBasicMaterial
        map={texture}
        side={BackSide}
      />
    </mesh>
  );
}