"use client";

import { useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader, Mesh } from "three";
import { useRef } from "react";

type PlanetProps = {
  radius: number;
  distance: number;
  speed: number;
  texture: string;
};

export default function Planet({
  radius,
  distance,
  speed,
  texture,
}: PlanetProps) {
  const mesh = useRef<Mesh>(null!);

  const map = useLoader(TextureLoader, texture);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed;

    if (!mesh.current) return;

    mesh.current.position.x = Math.cos(t) * distance;
    mesh.current.position.z = Math.sin(t) * distance;

    mesh.current.rotation.y += 0.01;
  });

  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[radius, 64, 64]} />
      <meshStandardMaterial map={map} />
    </mesh>
  );
}