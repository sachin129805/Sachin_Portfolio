"use client";

import { motion } from "framer-motion";

import PlanetBackground from "@/components/planet/PlanetBackground";
import PlanetGrid from "@/components/planet/PlanetGrid";
import MercuryButtons from "@/components/mercury/MercuryButtons";
import MercuryHero from "@/components/mercury/MercuryHero";
import MercuryInfo from "@/components/mercury/MercuryInfo";
import MercuryStatus from "@/components/mercury/MercuryStatus";
import MercurySummary from "@/components/mercury/MercurySummary";

export default function MercuryPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      <PlanetBackground primary="#ff7b00" secondary="#2b1200" />
      <PlanetGrid />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-6 py-8 sm:px-8 lg:px-10 lg:py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <MercuryHero />
        </motion.div>

        <div className="mt-10 space-y-8">
          <MercuryInfo />
          <MercurySummary />
          <MercuryStatus />
          <MercuryButtons />
        </div>
      </div>
    </main>
  );
}