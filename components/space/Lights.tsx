"use client";

export default function Lights() {
  return (
    <>
      {/* Soft light everywhere */}
      <ambientLight intensity={2.2} color="#ffffff" />

      {/* Sun light */}
      <pointLight
        position={[0, 0, 0]}
        intensity={8}
        distance={500}
        decay={1}
        color="#fff6d5"
      />

      {/* Front */}
      <directionalLight
        position={[50, 40, 50]}
        intensity={2}
        color="#ffffff"
      />

      {/* Back */}
      <directionalLight
        position={[-50, 40, -50]}
        intensity={2}
        color="#ffffff"
      />

      {/* Left */}
      <directionalLight
        position={[-60, 0, 0]}
        intensity={1.8}
        color="#ffffff"
      />

      {/* Right */}
      <directionalLight
        position={[60, 0, 0]}
        intensity={1.8}
        color="#ffffff"
      />

      {/* Top */}
      <directionalLight
        position={[0, 60, 0]}
        intensity={1.8}
        color="#ffffff"
      />

      {/* Bottom */}
      <directionalLight
        position={[0, -60, 0]}
        intensity={1.8}
        color="#ffffff"
      />
    </>
  );
}