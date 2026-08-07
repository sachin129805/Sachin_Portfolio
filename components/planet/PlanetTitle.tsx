"use client";

import { motion } from "framer-motion";

type PlanetTitleProps = {
  planet: string;
  subtitle: string;
  color: string;
};

export default function PlanetTitle({
  planet,
  subtitle,
  color,
}: PlanetTitleProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -60,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.8,
      }}
      className="text-center"
    >
      <motion.h1
        animate={{
          textShadow: [
            `0 0 10px ${color}`,
            `0 0 35px ${color}`,
            `0 0 10px ${color}`,
          ],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
        className="text-6xl md:text-8xl font-black tracking-[12px]"
        style={{
          color,
        }}
      >
        {planet.toUpperCase()}
      </motion.h1>

      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 220 }}
        transition={{
          delay: 0.5,
          duration: 0.8,
        }}
        className="mx-auto mt-5 h-[2px]"
        style={{
          background: color,
        }}
      />

      <motion.p
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 0.9,
        }}
        className="mt-5 text-xl md:text-2xl tracking-[6px] text-white/80"
      >
        {subtitle}
      </motion.p>
    </motion.div>
  );
}