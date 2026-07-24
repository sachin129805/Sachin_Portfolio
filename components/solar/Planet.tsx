"use client";

import { useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader, Mesh } from "three";
import { useRef } from "react";
import SaturnRing from "./SaturnRing";

type PlanetProps = {
  name: string;
  radius: number;
  distance: number;
  speed: number;
  texture: string;
};

export default function Planet({
  name,
  radius,
  distance,
  speed,
  texture,
}: PlanetProps) {
  const planetRef = useRef<Mesh>(null!);

  // Load texture
  const planetTexture = useLoader(TextureLoader, texture);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed;

    if (planetRef.current) {
      planetRef.current.position.x = Math.cos(t) * distance;
      planetRef.current.position.z = Math.sin(t) * distance;
      planetRef.current.rotation.y += 0.005;
    }
  });

  return (
    <group ref={planetRef}>
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshStandardMaterial map={planetTexture} />
      </mesh>

      {name.toLowerCase() === "saturn" && <SaturnRing />}
    </group>
  );
}