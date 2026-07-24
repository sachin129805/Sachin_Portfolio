"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { Mesh } from "three";
import { useRef } from "react";

function Sun() {
  const sunRef = useRef<Mesh>(null!);

  useFrame(() => {
    if (sunRef.current) {
      sunRef.current.rotation.y += 0.003;
    }
  });

  return (
    <mesh ref={sunRef}>
      <sphereGeometry args={[2, 64, 64]} />
      <meshStandardMaterial
        color="#FDB813"
        emissive="#FDB813"
        emissiveIntensity={2}
      />
    </mesh>
  );
}

export default function SolarSystem() {
  return (
    <Canvas camera={{ position: [0, 5, 15], fov: 60 }}>
      {/* Lights */}
      <ambientLight intensity={0.5} />
      <pointLight position={[0, 0, 0]} intensity={50} color="#FDB813" />

      {/* Background Stars */}
      <Stars
        radius={200}
        depth={100}
        count={8000}
        factor={6}
        fade
      />

      {/* Sun */}
      <Sun />

      {/* Camera Controls */}
      <OrbitControls enablePan={false} />
    </Canvas>
  );
}