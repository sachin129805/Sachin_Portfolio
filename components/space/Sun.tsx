"use client";

import { useLoader, useFrame } from "@react-three/fiber";
import { TextureLoader } from "three";
import { Mesh } from "three";
import { useRef } from "react";

export default function Sun() {
  const texture = useLoader(
    TextureLoader,
    "/textures/sun/sun_surface.png"
  );

  const sunRef = useRef<Mesh>(null!);

  useFrame(() => {
    if (sunRef.current) {
      sunRef.current.rotation.y += 0.0015;
    }
  });

  return (
    <mesh ref={sunRef}>
      <sphereGeometry args={[2.8, 128, 128]} />
      <meshBasicMaterial map={texture} />
    </mesh>
  );
}