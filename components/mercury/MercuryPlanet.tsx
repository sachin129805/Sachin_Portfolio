"use client";

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import { Mesh, TextureLoader } from "three";
import { useRef } from "react";

function MercuryMesh() {
  const meshRef = useRef<Mesh>(null!);
  const texture = useLoader(TextureLoader, "/textures/planets/mercury.jpg");

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.45;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.12;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.75} />
      <directionalLight position={[5, 4, 2]} intensity={2.4} color="#ffd4a3" />
      <pointLight position={[-5, -3, -2]} intensity={2.2} color="#ff7a00" />

      <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.8}>
        <mesh ref={meshRef} castShadow receiveShadow>
          <sphereGeometry args={[1.7, 96, 96]} />
          <meshStandardMaterial
            map={texture}
            emissive="#3a1600"
            emissiveIntensity={0.18}
            metalness={0.04}
            roughness={0.95}
          />
        </mesh>
      </Float>
    </group>
  );
}

export default function MercuryPlanet() {
  return (
    <div className="relative mx-auto h-[320px] w-full max-w-[360px] overflow-hidden rounded-full border border-orange-400/20 bg-black/20 sm:h-[420px]">
      <Canvas camera={{ position: [0, 0, 6], fov: 35 }}>
        <color attach="background" args={["#050505"]} />
        <MercuryMesh />
        <Stars radius={90} depth={60} count={3000} factor={4} saturation={0} fade speed={0.7} />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 rounded-full border border-orange-400/20" />
    </div>
  );
}
