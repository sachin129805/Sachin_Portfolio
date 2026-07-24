"use client";

import { motion } from "framer-motion";

export default function AnimatedBackground() {
  return (
    <>
      {/* Background Gradient */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background:
            "radial-gradient(circle at top, #0b1b3b 0%, #040812 45%, #010205 100%)",
          zIndex: -3,
        }}
      />

      {/* Animated Glow */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        style={{
          position: "fixed",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "#38bdf8",
          filter: "blur(180px)",
          top: -200,
          right: -150,
          zIndex: -2,
        }}
      />

      {/* Grid Overlay */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(0,255,255,.04) 1px, transparent 1px),linear-gradient(90deg, rgba(0,255,255,.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          zIndex: -1,
        }}
      />
    </>
  );
}