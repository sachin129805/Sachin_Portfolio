"use client";

export default function SunCorona() {
  return (
    <mesh>
      <sphereGeometry args={[3.3, 64, 64]} />

      <meshBasicMaterial
        color="#FFCC66"
        transparent
        opacity={0.18}
      />
    </mesh>
  );
}