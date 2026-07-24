"use client";

export default function Sun() {
  return (
    <mesh>
      <sphereGeometry args={[2.8,64,64]} />

      <meshBasicMaterial
        color="#FFF2A6"
      />
    </mesh>
  );
}