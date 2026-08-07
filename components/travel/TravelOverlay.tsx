"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useTravel } from "./TravelContext";

export default function TravelOverlay() {
  const { isTravelling, destination } = useTravel();

  return (
    <AnimatePresence>
      {isTravelling && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-black"
        >
          <motion.div
            animate={{
              scale: [0.6, 1.3, 1],
              opacity: [0.25, 0.9, 0.35],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
            className="absolute h-[480px] w-[480px] rounded-full bg-orange-500/70 blur-[160px]"
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ delay: 0.8, duration: 0.32 }}
            className="absolute inset-0 bg-white"
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="relative z-10 flex flex-col items-center"
          >
            <p className="text-[11px] uppercase tracking-[0.6em] text-orange-200/75">
              Destination
            </p>
            <motion.h1
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mt-3 text-5xl font-black tracking-[12px] text-orange-300 sm:text-6xl"
            >
              {destination?.toUpperCase()}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="mt-5 text-lg tracking-[5px] text-orange-200"
            >
              Establishing Space Connection...
            </motion.p>

            <div className="relative mt-12 h-2.5 w-80 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{
                  duration: 1.9,
                  ease: "easeInOut",
                }}
                className="h-full bg-gradient-to-r from-orange-500 via-yellow-300 to-white"
              />
            </div>

            <motion.div
              animate={{
                opacity: [0.35, 1, 0.35],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.1,
              }}
              className="mt-8 text-sm uppercase tracking-[0.45em] text-orange-100"
            >
              Travelling through Deep Space...
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}