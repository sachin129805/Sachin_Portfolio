"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { useTravel } from "./TravelContext";

export default function TravelCamera() {
  const { camera } = useThree();
  const { isTravelling, travelTarget } = useTravel();
  const startTimeRef = useRef<number | null>(null);
  const startPositionRef = useRef(new THREE.Vector3());
  const targetPositionRef = useRef(new THREE.Vector3());
  const targetLookAtRef = useRef(new THREE.Vector3());
  const perspectiveCamera = camera as THREE.PerspectiveCamera;

  useFrame((state) => {
    if (!isTravelling) {
      startTimeRef.current = null;
      return;
    }

    if (startTimeRef.current === null) {
      startTimeRef.current = state.clock.elapsedTime;
      startPositionRef.current.copy(perspectiveCamera.position);
    }

    const target = travelTarget
      ? new THREE.Vector3(...travelTarget)
      : new THREE.Vector3(0, 0, 0);
    const elapsed = state.clock.elapsedTime - (startTimeRef.current ?? 0);
    const progress = Math.min(1, elapsed / 1.7);
    const eased = progress * progress * (3 - 2 * progress);

    targetPositionRef.current.copy(target).add(new THREE.Vector3(0, 2.4, 7.2));
    targetLookAtRef.current.copy(target).add(new THREE.Vector3(0, 0.35, 0));

    perspectiveCamera.position.lerpVectors(startPositionRef.current, targetPositionRef.current, eased);
    perspectiveCamera.lookAt(targetLookAtRef.current);
    perspectiveCamera.fov = THREE.MathUtils.lerp(50, 28, eased);
    perspectiveCamera.updateProjectionMatrix();
  });

  return null;
}
