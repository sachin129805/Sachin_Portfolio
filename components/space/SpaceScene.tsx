"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import GalaxyBackground from "@/components/effects/GalaxyBackground";
import Lights from "./Lights";
import Stars from "./Stars";
import Sun from "./Sun";
import SunCorona from "./SunCorona";

import SolarSystem from "@/components/solar/SolarSystem";

export default function SpaceScene() {
  return (
    <Canvas
      shadows
      camera={{
        position: [35, 35, 35],
        fov: 50,
      }}
    >
      {/* Background */}
      <GalaxyBackground />

      {/* Lights */}
      <Lights />

      {/* Stars */}
      <Stars />

      {/* Move everything left and make it bigger */}
      <group position={[-6, 0, 0]} scale={[1.25, 1.25, 1.25]}>
        <Sun />
        <SunCorona />
        <SolarSystem />
      </group>

      {/* Camera Controls */}
      <OrbitControls
        target={[-6, 0, 0]}
        enablePan={false}
        enableZoom
        enableRotate
        enableDamping
        dampingFactor={0.08}
        minDistance={15}
        maxDistance={120}
        maxPolarAngle={Math.PI}
        minPolarAngle={0}
      />
    </Canvas>
  );
}