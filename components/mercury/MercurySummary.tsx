"use client";

import { motion } from "framer-motion";

const summary =
  "Artificial Intelligence and Machine Learning undergraduate with a strong foundation in Python, Machine Learning, and problem-solving. Experienced in developing AI-based projects and participating in national and international hackathons. Passionate about building innovative solutions using AI technologies and continuously expanding technical expertise. Seeking an AI/ML internship to contribute to real-world projects while gaining industry experience.";

export default function MercurySummary() {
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
          Professional Summary
        </h2>

        <motion.p
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.12 }}
          className="mt-6 text-lg leading-9 text-orange-50/90"
        >
          {summary}
        </motion.p>
      </motion.div>
    </section>
  );
}