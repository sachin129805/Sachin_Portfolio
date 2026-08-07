"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <main className="flex h-screen w-screen items-center justify-center overflow-hidden bg-black text-cyan-300">

      <div className="absolute inset-0 bg-[radial-gradient(circle,#2b1805_0%,#120902_55%,black_100%)]" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative z-10 text-center"
      >
        <motion.h1
          initial={{ scale: 0.7 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-7xl font-bold tracking-[12px]"
        >
          MERCURY
        </motion.h1>

        <p className="mt-6 text-2xl tracking-[5px] text-orange-300">
          COMMANDER PROFILE
        </p>

        <div className="mt-16 h-3 w-96 overflow-hidden rounded-full bg-white/10">

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{
              duration: 2.2,
              ease: "easeInOut",
            }}
            className="h-full bg-gradient-to-r from-orange-500 via-yellow-400 to-white"
          />

        </div>

        <motion.div
          animate={{
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.2,
          }}
          className="mt-8 space-y-2 text-orange-200"
        >
          <p>Initializing Mercury Systems...</p>
          <p>Loading Commander Profile...</p>
          <p>Preparing Mission Data...</p>
        </motion.div>

      </motion.div>

    </main>
  );
}