"use client";

import { Rocket } from "lucide-react";
import { motion } from "framer-motion";

import StarsBackground from "@/components/mission/StarsBackground";

import Commander from "@/components/mission/Commander";
import Skills from "@/components/mission/Skills";
import Projects from "@/components/mission/Projects";
import Hackathons from "@/components/mission/Hackathons";
import Contact from "@/components/mission/Contact";
import MissionComplete from "@/components/mission/MissionComplete";

export default function MissionPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#020611] text-white scroll-smooth">

      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#0f2b56_0%,#050816_45%,#010205_100%)]" />

      <StarsBackground />

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{
          repeat: Infinity,
          duration: 8,
        }}
        className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-cyan-400 blur-[180px]"
      />

      <div className="relative z-10">

        {/* Hero */}
        <section className="flex min-h-screen flex-col items-center justify-center text-center">

          <Rocket
            size={70}
            className="mb-6 text-cyan-300"
          />

          <h1 className="text-7xl font-bold tracking-[12px] text-cyan-300">
            COSMOS
          </h1>

          <p className="mt-5 text-2xl text-cyan-100">
            MISSION CONTROL
          </p>

          <p className="mt-3 text-green-400">
            ● SYSTEM ONLINE
          </p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-16 animate-bounce text-cyan-300"
          >
            ↓ Scroll to Begin Mission ↓
          </motion.p>

        </section>

        <Commander />

        <Skills />

        <Projects />

        <Hackathons />

        <Contact />

        <MissionComplete />

      </div>

    </main>
  );
}