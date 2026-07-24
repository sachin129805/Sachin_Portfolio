"use client";

import { useFrame, useLoader } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { TextureLoader, Mesh } from "three";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

import SaturnRing from "./SaturnRing";
import EarthAtmosphere from "./EarthAtmosphere";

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
  const router = useRouter();

  const [hovered, setHovered] = useState(false);

  const planetRef = useRef<Mesh>(null!);

  const planetTexture = useLoader(TextureLoader, texture);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed;

    if (planetRef.current) {
      planetRef.current.position.x = Math.cos(t) * distance;
      planetRef.current.position.z = Math.sin(t) * distance;

      planetRef.current.rotation.y += 0.003;

      const scale = hovered ? 1.08 : 1;
      planetRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group ref={planetRef}>
      <mesh
        castShadow
        receiveShadow
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => {
          if (name === "Earth") {
            router.push("/boot");
          }
        }}
      >
        <sphereGeometry args={[radius, 64, 64]} />

        {/* Planet always visible */}
        <meshBasicMaterial map={planetTexture} />
      </mesh>

      {/* Earth Atmosphere + Button */}
      {name === "Earth" && (
        <>
          <group scale={[radius, radius, radius]}>
            <EarthAtmosphere />
          </group>

          <Html
            position={[0, radius + 2.3, 0]}
            center
            distanceFactor={8}
            transform
            sprite
          >
            <button
              onClick={() => router.push("/boot")}
              style={{
                padding: "14px 28px",
                borderRadius: "999px",
                border: "1px solid #38bdf8",
                background: "rgba(8,20,40,0.6)",
                color: "#7dd3fc",
                fontWeight: "bold",
                letterSpacing: "3px",
                cursor: "pointer",
                fontSize: "14px",
                backdropFilter: "blur(12px)",
                boxShadow:
                  "0 0 25px rgba(56,189,248,.7), inset 0 0 18px rgba(56,189,248,.25)",
                animation: "pulse 2s infinite",
                whiteSpace: "nowrap",
              }}
            >
              ✦ CLICK HERE ✦
            </button>

            <style>{`
              @keyframes pulse {
                0% {
                  transform: translateY(0px) scale(1);
                  box-shadow: 0 0 15px rgba(56,189,248,.4);
                }
                50% {
                  transform: translateY(-10px) scale(1.08);
                  box-shadow: 0 0 40px rgba(56,189,248,.9);
                }
                100% {
                  transform: translateY(0px) scale(1);
                  box-shadow: 0 0 15px rgba(56,189,248,.4);
                }
              }
            `}</style>
          </Html>
        </>
      )}

      {/* Saturn Ring */}
      {name === "Saturn" && (
        <group scale={[radius, radius, radius]}>
          <SaturnRing />
        </group>
      )}
    </group>
  );
}