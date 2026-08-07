"use client";

import { motion } from "framer-motion";

import PlanetBackground from "@/components/planet/PlanetBackground";
import PlanetGrid from "@/components/planet/PlanetGrid";
import MarsMissionDatabase from "@/components/mars/MarsMissionDatabase";

export default function MarsPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#060403] text-white">
      <PlanetBackground primary="#ff5f1f" secondary="#1f0804" />
      <PlanetGrid />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-6 py-8 sm:px-8 lg:px-10 lg:py-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <MarsMissionDatabase />
        </motion.div>
      </div>
    </main>
  );
}
