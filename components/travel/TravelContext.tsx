"use client";

import { createContext, useContext, useEffect, useRef, useState, ReactNode } from "react";
import { useRouter } from "next/navigation";

export type PlanetName =
  | "Mercury"
  | "Venus"
  | "Earth"
  | "Mars"
  | "Jupiter"
  | "Saturn"
  | "Uranus"
  | "Neptune"
  | "Pluto"
  | null;

type PlanetPosition = [number, number, number];

type TravelContextType = {
  destination: PlanetName;
  isTravelling: boolean;
  travelTarget: PlanetPosition | null;
  travelTo: (planet: PlanetName) => void;
  finishTravel: () => void;
  registerPlanetPosition: (planet: PlanetName, position: PlanetPosition) => void;
};

const TravelContext = createContext<TravelContextType | null>(null);

const fallbackTargets: Record<Exclude<PlanetName, null>, PlanetPosition> = {
  Mercury: [-3.2, 0.4, 2.4],
  Venus: [-1.6, 0.6, 3.8],
  Earth: [0.4, 0.7, 4.4],
  Mars: [2.2, 0.3, 4.3],
  Jupiter: [6.2, 1.2, 4.8],
  Saturn: [8.8, 0.8, 4.1],
  Uranus: [11.6, 0.6, 2.8],
  Neptune: [14.2, 0.7, 1.2],
  Pluto: [16.4, 0.2, -0.1],
};

const planetRoutes: Record<Exclude<PlanetName, null>, string> = {
  Mercury: "/mercury",
  Venus: "/venus",
  Earth: "/boot",
  Mars: "/mars",
  Jupiter: "/jupiter",
  Saturn: "/saturn",
  Uranus: "/uranus",
  Neptune: "/neptune",
  Pluto: "/pluto",
};

export function TravelProvider({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const [destination, setDestination] = useState<PlanetName>(null);
  const [isTravelling, setTravelling] = useState(false);
  const [travelTarget, setTravelTarget] = useState<PlanetPosition | null>(null);
  const positionsRef = useRef<Record<string, PlanetPosition>>({});
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  function registerPlanetPosition(planet: PlanetName, position: PlanetPosition) {
    if (!planet) {
      return;
    }

    positionsRef.current[planet] = position;

    if (isTravelling && destination === planet) {
      setTravelTarget(position);
    }
  }

  function travelTo(planet: PlanetName) {
    if (!planet) {
      return;
    }

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    setDestination(planet);
    setTravelling(true);
    setTravelTarget(positionsRef.current[planet] ?? fallbackTargets[planet]);

    timerRef.current = setTimeout(() => {
      router.push(planetRoutes[planet]);
      window.setTimeout(() => {
        setTravelling(false);
      }, 180);
    }, 2400);
  }

  function finishTravel() {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    setTravelling(false);
  }

  return (
    <TravelContext.Provider
      value={{
        destination,
        isTravelling,
        travelTarget,
        travelTo,
        finishTravel,
        registerPlanetPosition,
      }}
    >
      {children}
    </TravelContext.Provider>
  );
}

export function useTravel() {
  const context = useContext(TravelContext);

  if (!context) {
    throw new Error("useTravel must be used inside TravelProvider");
  }

  return context;
}