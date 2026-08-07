"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { PerspectiveCamera } from "three";
import { useTravel } from "@/components/travel/TravelContext";

export default function CameraController() {
  const { camera } = useThree();
  const { isTravelling } = useTravel();
  const perspectiveCamera = camera as PerspectiveCamera;

  useFrame(({ clock }) => {
    if (isTravelling) {
      return;
    }

    const t = clock.getElapsedTime() * 0.08;

    perspectiveCamera.position.x = Math.sin(t) * 40;
    perspectiveCamera.position.z = Math.cos(t) * 40;
    perspectiveCamera.position.y = 12 + Math.sin(t * 2) * 1.5;

    perspectiveCamera.lookAt(0, 0, 0);
    perspectiveCamera.fov = 50;
    perspectiveCamera.updateProjectionMatrix();
  });

  return null;
}
