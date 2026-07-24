"use client";

import { motion } from "framer-motion";

export default function MissionHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      style={{
        textAlign: "center",
        marginBottom: "60px",
      }}
    >
      <h1
        style={{
          fontSize: "4rem",
          color: "#67e8f9",
          letterSpacing: "8px",
        }}
      >
        COSMOS
      </h1>

      <h2
        style={{
          color: "#38bdf8",
          marginTop: 10,
        }}
      >
        MISSION CONTROL
      </h2>

      <p
        style={{
          color: "#94a3b8",
          marginTop: 15,
        }}
      >
        Artificial Intelligence • Machine Learning • Space Explorer
      </p>
    </motion.div>
  );
}