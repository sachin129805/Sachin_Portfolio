"use client";

import { Line } from "@react-three/drei";

type OrbitProps = {
  radius: number;
};

export default function Orbit({ radius }: OrbitProps) {
  const points: [number, number, number][] = [];

  for (let i = 0; i <= 128; i++) {
    const angle = (i / 128) * Math.PI * 2;

    points.push([
      Math.cos(angle) * radius,
      0,
      Math.sin(angle) * radius,
    ]);
  }

  return (
    <Line
      points={points}
      color="#4FC3F7"
      lineWidth={0.7}
      transparent
      opacity={0.28}
    />
  );
}