"use client";

import { motion } from "framer-motion";

import PlanetBackground from "@/components/planet/PlanetBackground";
import PlanetGrid from "@/components/planet/PlanetGrid";
import SaturnCareerTimeline from "@/components/saturn/SaturnCareerTimeline";

export default function SaturnPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050403] text-white">
      <PlanetBackground primary="#f59e0b" secondary="#231103" />
      <PlanetGrid />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-6 py-8 sm:px-8 lg:px-10 lg:py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <SaturnCareerTimeline />
        </motion.div>
      </div>
    </main>
  );
}
