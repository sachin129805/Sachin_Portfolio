"use client";

import { useFrame, useLoader } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { TextureLoader, Mesh, Vector3 } from "three";
import { useRef, useState } from "react";

import SaturnRing from "./SaturnRing";
import EarthAtmosphere from "./EarthAtmosphere";
import { useTravel, type PlanetName } from "@/components/travel/TravelContext";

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
  const { travelTo, registerPlanetPosition } = useTravel();

  const [hovered, setHovered] = useState(false);

  const planetRef = useRef<Mesh>(null!);

  const planetTexture = useLoader(TextureLoader, texture);
  const isPluto = name === "Pluto";
  const visualRadius = isPluto ? radius * 1.28 : radius;
  const hitboxRadius = visualRadius * 1.38;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed;

    if (planetRef.current) {
      planetRef.current.position.x = Math.cos(t) * distance;
      planetRef.current.position.z = Math.sin(t) * distance;

      planetRef.current.rotation.y += 0.003;

      const scale = hovered ? 1.08 : 1;
      planetRef.current.scale.set(scale, scale, scale);

      const worldPosition = new Vector3();
      planetRef.current.getWorldPosition(worldPosition);
      registerPlanetPosition(name as PlanetName, [worldPosition.x, worldPosition.y, worldPosition.z]);
    }
  });

  function handlePlanetClick() {
    travelTo(name as PlanetName);
  }

  return (
    <group
      ref={planetRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={handlePlanetClick}
    >
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[visualRadius, 64, 64]} />
        <meshBasicMaterial map={planetTexture} />
      </mesh>

      {isPluto && (
        <mesh>
          <sphereGeometry args={[hitboxRadius, 24, 24]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}

      {name === "Earth" && (
        <>
          <group scale={[radius, radius, radius]}>
            <EarthAtmosphere />
          </group>

        </>
      )}

      {name === "Saturn" && (
        <group scale={[radius, radius, radius]}>
          <SaturnRing />
        </group>
      )}
    </group>
  );
}