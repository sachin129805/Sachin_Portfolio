"use client";

import { Canvas } from "@react-three/fiber";

import GalaxyBackground from "@/components/effects/GalaxyBackground";
import CameraController from "@/components/camera/CameraController";
import SolarSystem from "@/components/solar/SolarSystem";
import TravelCamera from "@/components/travel/TravelCamera";
import TravelProvider from "@/components/travel/TravelProvider";

import Lights from "./Lights";
import Stars from "./Stars";
import Sun from "./Sun";
import SunCorona from "./SunCorona";

export default function SpaceScene() {
  return (
    <TravelProvider>
      <Canvas
        shadows
        camera={{
          position: [35, 35, 35],
          fov: 50,
        }}
      >
        <GalaxyBackground />

        <Lights />

        <Stars />

        <group position={[-6, 1.1, 0]} scale={[1.25, 1.25, 1.25]}>
          <Sun />
          <SunCorona />
          <SolarSystem />
        </group>

        <TravelCamera />
        <CameraController />
      </Canvas>
    </TravelProvider>
  );
}