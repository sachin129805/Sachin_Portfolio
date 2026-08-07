"use client";

import { motion } from "framer-motion";

import PlanetBackground from "@/components/planet/PlanetBackground";
import PlanetGrid from "@/components/planet/PlanetGrid";
import JupiterAchievementVault from "@/components/jupiter/JupiterAchievementVault";

export default function JupiterPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080402] text-white">
      <PlanetBackground primary="#f59e0b" secondary="#2b1304" />
      <PlanetGrid />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-6 py-8 sm:px-8 lg:px-10 lg:py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <JupiterAchievementVault />
        </motion.div>
      </div>
    </main>
  );
}
