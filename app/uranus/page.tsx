"use client";

import { motion } from "framer-motion";

import PlanetBackground from "@/components/planet/PlanetBackground";
import PlanetGrid from "@/components/planet/PlanetGrid";
import UranusCommunicationTerminal from "@/components/uranus/UranusCommunicationTerminal";

export default function UranusPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#020611] text-white">
      <PlanetBackground primary="#38bdf8" secondary="#0f172a" />
      <PlanetGrid />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-6 py-8 sm:px-8 lg:px-10 lg:py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <UranusCommunicationTerminal />
        </motion.div>
      </div>
    </main>
  );
}
