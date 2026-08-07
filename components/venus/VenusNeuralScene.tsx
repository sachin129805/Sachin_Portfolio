"use client";

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Float, Line, Stars } from "@react-three/drei";
import { Mesh, TextureLoader } from "three";
import { useMemo, useRef } from "react";

type NodeProps = {
  position: [number, number, number];
  color: string;
  speed: number;
  amplitude: number;
};

function NeuralNode({ position, color, speed, amplitude }: NodeProps) {
  const meshRef = useRef<Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.elapsedTime * speed;
    if (meshRef.current) {
      meshRef.current.position.set(
        position[0] + Math.sin(t + amplitude) * 0.18,
        position[1] + Math.cos(t * 0.9 + amplitude) * 0.18,
        position[2] + Math.sin(t * 1.2 + amplitude) * 0.18,
      );
      meshRef.current.scale.setScalar(0.8 + Math.sin(t * 2 + amplitude) * 0.28);
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.08, 24, 24]} />
      <meshBasicMaterial color={color} transparent opacity={0.95} />
    </mesh>
  );
}

function VenusCore() {
  const sphereRef = useRef<Mesh>(null!);
  const texture = useLoader(TextureLoader, "/textures/planets/venus.jpg");

  const nodes = useMemo(
    () => [
      { position: [2.2, 0.8, 0.2] as [number, number, number], color: "#60a5fa", speed: 1.2, amplitude: 0.3 },
      { position: [-1.9, 1.5, 0.8] as [number, number, number], color: "#8b5cf6", speed: 1.5, amplitude: 1.2 },
      { position: [0.8, -2.1, 1.2] as [number, number, number], color: "#38bdf8", speed: 1.1, amplitude: 0.8 },
      { position: [-1.1, -0.6, -2.1] as [number, number, number], color: "#a78bfa", speed: 1.3, amplitude: 1.7 },
    ],
    [],
  );

  useFrame((state, delta) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.35;
      sphereRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.12;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 3, 5]} intensity={2.4} color="#8b5cf6" />
      <pointLight position={[-3, -2, -4]} intensity={2.8} color="#38bdf8" />

      <Float speed={1.3} rotationIntensity={0.16} floatIntensity={0.6}>
        <mesh ref={sphereRef} castShadow receiveShadow>
          <sphereGeometry args={[1.8, 96, 96]} />
          <meshStandardMaterial
            map={texture}
            emissive="#1f1450"
            emissiveIntensity={0.22}
            metalness={0.04}
            roughness={0.9}
          />
        </mesh>
      </Float>

      {nodes.map((node, index) => (
        <NeuralNode key={index} {...node} />
      ))}

      <Line points={[[0, 0, 0], [2.1, 0.7, 0.2]]} color="#60a5fa" lineWidth={1.4} transparent opacity={0.7} />
      <Line points={[[0, 0, 0], [-1.8, 1.4, 0.7]]} color="#8b5cf6" lineWidth={1.4} transparent opacity={0.7} />
      <Line points={[[0, 0, 0], [0.7, -2.0, 1]]} color="#38bdf8" lineWidth={1.4} transparent opacity={0.7} />
      <Line points={[[0, 0, 0], [-1.0, -0.6, -2]]} color="#a78bfa" lineWidth={1.4} transparent opacity={0.7} />
    </group>
  );
}

export default function VenusNeuralScene() {
  return (
    <div className="relative mx-auto h-[340px] w-full max-w-[380px] overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-black/20 shadow-[0_0_35px_rgba(56,189,248,0.16)] sm:h-[420px]">
      <Canvas camera={{ position: [0, 0, 6.3], fov: 35 }}>
        <color attach="background" args={["#050817"]} />
        <VenusCore />
        <Stars radius={90} depth={60} count={2500} factor={3.8} saturation={0} fade speed={0.7} />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 rounded-[2rem] border border-cyan-400/20" />
    </div>
  );
}
