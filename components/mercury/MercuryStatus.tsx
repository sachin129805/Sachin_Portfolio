"use client";

import { motion } from "framer-motion";

const status = [
  "Commander Online",
  "Mission Ready",
  "AI Core Active",
  "Database Connected",
  "Recruitment Ready",
];

export default function MercuryStatus() {
  return (
    <section className="mx-auto w-full max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65 }}
        className="rounded-[2rem] border border-orange-400/20 bg-white/8 p-7 shadow-[0_0_35px_rgba(255,123,0,0.12)] backdrop-blur-2xl"
      >
        <h2 className="text-2xl font-semibold tracking-[0.25em] text-orange-300">
          Mission Status
        </h2>

        <div className="mt-6 space-y-4">
          {status.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ scale: 1.01, x: 4 }}
              className="flex items-center justify-between rounded-2xl border border-green-400/20 bg-green-500/10 px-4 py-4"
            >
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 1.4, delay: index * 0.15 }}
                  className="h-3 w-3 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80]"
                />
                <span className="text-white/90">{item}</span>
              </div>
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-green-300">
                Online
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}