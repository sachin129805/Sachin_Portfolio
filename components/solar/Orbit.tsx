"use client";

import { Line } from "@react-three/drei";

type OrbitProps = {
  radius: number;
};

export default function Orbit({ radius }: OrbitProps) {
  const points = [];

  for (let i = 0; i <= 64; i++) {
    const angle = (i / 64) * Math.PI * 2;

    points.push([
      Math.cos(angle) * radius,
      0,
      Math.sin(angle) * radius,
    ]);
  }

  return (
    <Line
      points={points}
      color="white"
      lineWidth={0.5}
      transparent
      opacity={0.15}
    />
  );
}