"use client";

import { ReactNode } from "react";
import PlanetBackground from "./PlanetBackground";
import PlanetGrid from "./PlanetGrid";
import PlanetTitle from "./PlanetTitle";

type PlanetLayoutProps = {
  planet: string;
  subtitle: string;
  color: string;
  primary: string;
  secondary: string;
  children: ReactNode;
};

export default function PlanetLayout({
  planet,
  subtitle,
  color,
  primary,
  secondary,
  children,
}: PlanetLayoutProps) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">

      {/* Animated Background */}
      <PlanetBackground
        primary={primary}
        secondary={secondary}
      />

      {/* Grid + Scan */}
      <PlanetGrid />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16">

        <PlanetTitle
          planet={planet}
          subtitle={subtitle}
          color={color}
        />

        <div className="mt-16">
          {children}
        </div>

      </div>

    </main>
  );
}