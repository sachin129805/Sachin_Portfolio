"use client";

import Planet from "./Planet";
import Orbit from "./Orbit";
import { planets } from "@/data/planets";

export default function SolarSystem() {
  return (
    <>
      {planets.map((planet) => (
        <group key={planet.name}>
          <Orbit radius={planet.distance} />

          <Planet
            name={planet.name}
            radius={planet.radius}
            distance={planet.distance}
            speed={planet.speed}
            texture={planet.texture}
          />
        </group>
      ))}
    </>
  );
}