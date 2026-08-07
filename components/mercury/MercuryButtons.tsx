"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Download,
  ArrowLeft,
} from "lucide-react";

export default function MercuryButtons() {
  const buttonClass =
    "flex items-center justify-center gap-3 rounded-full border border-orange-400/40 bg-orange-500/10 px-8 py-4 font-semibold text-orange-300 backdrop-blur-xl transition-all";

  return (
    <section className="mx-auto mt-20 mb-24 flex flex-wrap justify-center gap-6">

      {/* Resume */}

      <motion.a
        whileHover={{
          scale: 1.06,
          y: -4,
        }}
        whileTap={{
          scale: 0.96,
        }}
        href="/resume.pdf"
        download="Sachin_A_Resume.pdf"
        className={buttonClass}
      >
        <Download size={20} />

        Download Resume
      </motion.a>

      {/* Return */}

      <motion.div
        whileHover={{
          scale: 1.06,
          y: -4,
        }}
        whileTap={{
          scale: 0.96,
        }}
      >
        <Link
          href="/"
          className={buttonClass}
        >
          <ArrowLeft size={20} />

          Return to Solar System
        </Link>
      </motion.div>

    </section>
  );
}