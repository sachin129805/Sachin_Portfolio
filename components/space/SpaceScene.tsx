"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import GalaxyBackground from "@/components/effects/GalaxyBackground";
import SunBloom from "@/components/effects/SunBloom";

import Lights from "./Lights";
import Stars from "./Stars";
import Sun from "./Sun";

import SolarSystem from "@/components/solar/SolarSystem";

export default function SpaceScene() {
  return (
    <Canvas
      camera={{
        position:[0,12,35],
        fov:60
      }}
    >

      <GalaxyBackground/>

      <Lights/>

      <Stars/>

      <Sun/>

      <SolarSystem/>

      <OrbitControls
        enablePan={false}
        minDistance={8}
        maxDistance={120}
      />

      <SunBloom/>

    </Canvas>
  );
}