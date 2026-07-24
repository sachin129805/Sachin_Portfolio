"use client";

export default function SaturnRing() {
  return (
    <mesh rotation={[Math.PI / 2.6, 0, 0]}>
      <ringGeometry args={[2.3, 3.8, 128]} />

      <meshStandardMaterial
        color="#C8B48A"
        transparent
        opacity={0.55}
        side={2}
      />
    </mesh>
  );
}