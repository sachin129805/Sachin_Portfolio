"use client";

export default function EarthAtmosphere() {
  return (
    <mesh scale={1.03}>
      <sphereGeometry args={[1, 64, 64]} />

      <meshBasicMaterial
        color="#4FC3F7"
        transparent
        opacity={0.08}
        side={2}
        depthWrite={false}
      />
    </mesh>
  );
}