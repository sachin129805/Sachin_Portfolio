"use client";

import { motion } from "framer-motion";

type PlanetBackgroundProps = {
  primary: string;
  secondary: string;
};

export default function PlanetBackground({
  primary,
  secondary,
}: PlanetBackgroundProps) {
  return (
    <>
      {/* Main Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at top, ${primary} 0%, ${secondary} 45%, #000000 100%)`,
        }}
      />

      {/* Animated Glow */}
      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.15, 0.4, 0.15],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute -top-40 -right-40 h-[700px] w-[700px] rounded-full blur-[180px]"
        style={{
          background: primary,
        }}
      />

      {/* Bottom Glow */}
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.08, 0.25, 0.08],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute -bottom-56 -left-56 h-[800px] w-[800px] rounded-full blur-[220px]"
        style={{
          background: secondary,
        }}
      />
    </>
  );
}