"use client";

import { useFrame, useThree } from "@react-three/fiber";

export default function CameraController() {
  const { camera } = useThree();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 0.08;

    camera.position.x = Math.sin(t) * 40;
    camera.position.z = Math.cos(t) * 40;
    camera.position.y = 12 + Math.sin(t * 2) * 1.5;

    camera.lookAt(0, 0, 0);
  });

  return null;
}
