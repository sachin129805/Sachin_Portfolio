"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Rocket,
  Download,
  Earth,
  Sparkles,
} from "lucide-react";

export default function MissionComplete() {
  return (
    <section
      id="mission-complete"
      className="relative flex min-h-screen items-center justify-center px-8 py-20"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-5xl rounded-[40px] border border-cyan-400/30 bg-cyan-500/10 p-16 backdrop-blur-xl text-center shadow-[0_0_80px_rgba(34,211,238,.18)]"
      >
        {/* Rocket */}
        <motion.div
          animate={{
            y: [0, -15, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
        >
          <Rocket
            size={70}
            className="mx-auto text-cyan-300"
          />
        </motion.div>

        <p className="mt-8 tracking-[8px] uppercase text-cyan-300">
          Mission Status
        </p>

        <h1 className="mt-5 text-7xl font-extrabold">
          MISSION COMPLETE
        </h1>

        <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-gray-300">
          Thank you for taking the journey through my universe.
          Every project, skill and experience showcased here
          represents my passion for Artificial Intelligence,
          Machine Learning and building impactful technology.
        </p>

        {/* Status */}
        <div className="mt-12 flex items-center justify-center gap-3">

          <Sparkles className="text-yellow-300" />

          <span className="text-xl font-semibold text-green-400">
            SYSTEM SUCCESSFULLY EXPLORED
          </span>

        </div>

        {/* Buttons */}

        <div className="mt-16 flex flex-col items-center gap-6 md:flex-row md:justify-center">

          <motion.a
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.95,
            }}
            href="/resume.pdf"
            download
            className="flex items-center gap-3 rounded-full border border-cyan-400 bg-cyan-500/10 px-10 py-5 text-lg font-bold text-cyan-300 transition-all hover:bg-cyan-500/20 hover:shadow-[0_0_45px_rgba(34,211,238,.45)]"
          >
            <Download size={22} />

            Download Resume
          </motion.a>

          <motion.div
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.95,
            }}
          >
            <Link
              href="/"
              className="flex items-center gap-3 rounded-full border border-green-400 bg-green-500/10 px-10 py-5 text-lg font-bold text-green-300 transition-all hover:bg-green-500/20 hover:shadow-[0_0_45px_rgba(34,197,94,.45)]"
            >
              <Earth size={22} />

              Return To Solar System
            </Link>
          </motion.div>

        </div>

        {/* Footer */}

        <div className="mt-20 border-t border-cyan-400/20 pt-10">

          <h2 className="text-3xl font-bold text-cyan-300">
            Sachin A
          </h2>

          <p className="mt-4 text-gray-400">
            AI & Machine Learning Engineer
          </p>

          

        </div>

      </motion.div>
    </section>
  );
}