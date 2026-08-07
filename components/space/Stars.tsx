"use client";

import { Stars as DreiStars } from "@react-three/drei";
import { useTravel } from "@/components/travel/TravelContext";

export default function Stars() {
  const { isTravelling } = useTravel();

  return (
    <DreiStars
      radius={isTravelling ? 320 : 250}
      depth={isTravelling ? 140 : 80}
      count={12000}
      factor={isTravelling ? 14 : 7}
      saturation={0}
      fade
      speed={isTravelling ? 18 : 1}
    />
  );
}