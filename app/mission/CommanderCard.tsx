"use client";

import { motion } from "framer-motion";

export default function CommanderCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -120 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
      whileHover={{
        scale: 1.03,
      }}
      style={{
        background: "rgba(20,30,50,.6)",
        border: "1px solid #38bdf8",
        borderRadius: 20,
        padding: 30,
        backdropFilter: "blur(18px)",
      }}
    >
      <h3 style={{ color: "#67e8f9" }}>
        COMMANDER
      </h3>

      <h1>Sachin A</h1>

      <p>AI & Machine Learning Engineer</p>

      <br />

      <p>📍 Hassan, Karnataka</p>

      <p>🟢 STATUS : ONLINE</p>

      <p>🚀 SYSTEM : COSMOS v1.0</p>
    </motion.div>
  );
}