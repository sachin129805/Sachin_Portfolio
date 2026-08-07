"use client";

import { motion } from "framer-motion";
import MercuryPlanet from "./MercuryPlanet";

export default function MercuryHero() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-orange-400/25 bg-black/30 p-8 shadow-[0_0_60px_rgba(255,123,0,0.18)] backdrop-blur-2xl sm:p-10 lg:p-12">
      <motion.div
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.16, 0.32, 0.16],
        }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute inset-0 rounded-[2rem] bg-orange-500/20 blur-[140px]"
      />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="relative z-10 mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-orange-400/25 bg-black/30 px-4 py-3 backdrop-blur-xl"
      >
        <p className="text-[10px] uppercase tracking-[0.5em] text-orange-300">
          Cosmos / Mercury
        </p>
        <div className="flex items-center gap-3 text-sm text-orange-100/80">
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-orange-400 shadow-[0_0_10px_#fb923c]" />
            Commander Connected
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80]" />
            Signal Stable
          </span>
        </div>
      </motion.div>

      <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 }}
            className="text-sm uppercase tracking-[0.55em] text-orange-200/80"
          >
            Deep Space Profile
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-4 text-4xl font-black tracking-[0.35em] text-orange-300 sm:text-5xl lg:text-6xl"
          >
            COMMANDER DOSSIER
          </motion.h1>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 220 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="mx-auto mt-6 h-[2px] bg-gradient-to-r from-transparent via-orange-400 to-transparent lg:mx-0"
          />

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-8 text-orange-100/80 lg:mx-0"
          >
            AI/ML undergraduate, problem-solver, and builder of immersive intelligent systems.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="mx-auto w-full max-w-[420px]"
        >
          <MercuryPlanet />
        </motion.div>
      </div>
    </section>
  );
}