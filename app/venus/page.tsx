"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Brain, Cpu, Sparkles, Zap } from "lucide-react";

import PlanetBackground from "@/components/planet/PlanetBackground";
import PlanetGrid from "@/components/planet/PlanetGrid";
import VenusNeuralScene from "@/components/venus/VenusNeuralScene";

const expertise = [
  {
    title: "Practical Machine Learning",
    description: "Designing supervised and unsupervised models, tuning performance, and translating data into reliable predictions.",
  },
  {
    title: "Deep Learning",
    description: "Building neural networks for classification, segmentation, and intelligent perception using modern frameworks.",
  },
  {
    title: "Applied AI Engineering",
    description: "Connecting models to real workflows through evaluation, deployment logic, and robust experimentation practices.",
  },
];

const chips = [
  "Python",
  "TensorFlow",
  "PyTorch",
  "OpenCV",
  "MediaPipe",
  "YOLO",
  "Scikit-Learn",
  "NumPy",
  "Pandas",
  "MONAI",
  "Streamlit",
  "Next.js",
  "Git",
  "SQL",
];

const workflow = [
  "Problem Identification",
  "Data Collection",
  "Data Preprocessing",
  "Model Training",
  "Evaluation & Validation",
  "Deployment",
  "Continuous Improvement",
];

const learning = [
  "Large Language Models (LLMs)",
  "Retrieval-Augmented Generation (RAG)",
  "AI Agents",
  "Model Context Protocol (MCP)",
  "LangChain",
];

export default function VenusPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030711] text-white">
      <PlanetBackground primary="#6d28d9" secondary="#112240" />
      <PlanetGrid />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-6 py-8 sm:px-8 lg:px-10 lg:py-12">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-black/30 p-8 shadow-[0_0_50px_rgba(56,189,248,0.14)] backdrop-blur-2xl sm:p-10 lg:p-12"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[1.2rem] border border-cyan-400/20 bg-black/30 px-4 py-3 backdrop-blur-xl">
            <p className="text-[10px] uppercase tracking-[0.55em] text-cyan-200/80">Cosmos / Venus</p>
            <div className="flex items-center gap-3 text-sm text-cyan-100/80">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
                AI Core Online
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-fuchsia-400 shadow-[0_0_10px_#d946ef]" />
                Neural Link Stable
              </span>
            </div>
          </div>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
            <div>
              <motion.p
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="text-sm uppercase tracking-[0.5em] text-cyan-200/80"
              >
                AI Core Profile
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-4 text-4xl font-black tracking-[0.28em] text-cyan-300 sm:text-5xl lg:text-6xl"
              >
                VENUS AI CORE
              </motion.h1>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: 220 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="mt-6 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
              />
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-6 max-w-2xl text-base leading-8 text-cyan-100/80"
              >
                A focused AI/ML builder crafting adaptive intelligence, thoughtful systems, and elegant machine-learning experiences.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.35 }}
            >
              <VenusNeuralScene />
            </motion.div>
          </div>
        </motion.section>

        <div className="mt-8 grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[2rem] border border-cyan-400/20 bg-white/8 p-7 shadow-[0_0_35px_rgba(56,189,248,0.12)] backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3">
              <Brain className="text-cyan-300" size={22} />
              <h2 className="text-2xl font-semibold tracking-[0.25em] text-cyan-300">AI Expertise</h2>
            </div>

            <div className="mt-6 space-y-4">
              {expertise.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-2xl border border-cyan-400/15 bg-black/20 p-4"
                >
                  <h3 className="text-lg font-semibold text-cyan-100">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-cyan-50/80">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[2rem] border border-cyan-400/20 bg-white/8 p-7 shadow-[0_0_35px_rgba(56,189,248,0.12)] backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3">
              <Cpu className="text-cyan-300" size={22} />
              <h2 className="text-2xl font-semibold tracking-[0.25em] text-cyan-300">Technology Stack</h2>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {chips.map((chip, index) => (
                <motion.span
                  key={chip}
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.04, y: -2 }}
                  className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-100"
                >
                  {chip}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-8 grid gap-8 xl:grid-cols-[1.02fr_0.98fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[2rem] border border-cyan-400/20 bg-white/8 p-7 shadow-[0_0_35px_rgba(56,189,248,0.12)] backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3">
              <Sparkles className="text-cyan-300" size={22} />
              <h2 className="text-2xl font-semibold tracking-[0.25em] text-cyan-300">AI Development Workflow</h2>
            </div>
            <div className="mt-6 space-y-4">
              {workflow.map((step, index) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  className="rounded-2xl border border-cyan-400/15 bg-cyan-500/10 px-4 py-4 text-cyan-50/90"
                >
                  <span className="mr-3 text-cyan-300">0{index + 1}</span>
                  {step}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[2rem] border border-cyan-400/20 bg-white/8 p-7 shadow-[0_0_35px_rgba(56,189,248,0.12)] backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3">
              <Zap className="text-cyan-300" size={22} />
              <h2 className="text-2xl font-semibold tracking-[0.25em] text-cyan-300">Currently Learning</h2>
            </div>
            <div className="mt-6 space-y-4">
              {learning.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-2xl border border-cyan-400/15 bg-black/20 px-4 py-4 text-cyan-50/90"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 rounded-[2rem] border border-cyan-400/20 bg-white/8 p-7 shadow-[0_0_35px_rgba(56,189,248,0.12)] backdrop-blur-2xl"
        >
          <h2 className="text-2xl font-semibold tracking-[0.25em] text-cyan-300">MISSION</h2>
          <div className="mt-3 h-[1px] w-24 bg-gradient-to-r from-cyan-400/70 to-transparent" />
          <p className="mt-5 text-left text-lg leading-9 text-cyan-50/90">
            To explore the frontiers of Artificial Intelligence by transforming ideas into intelligent systems. Through continuous learning, innovation, and practical implementation, I strive to build AI solutions that solve real-world problems and create meaningful impact.
          </p>
          <p className="mt-8 text-center text-sm italic leading-8 text-cyan-200/90 [text-shadow:0_0_12px_rgba(34,211,238,0.35)]">
            &quot;Exploring intelligence beyond boundaries.&quot;
          </p>
        </motion.div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-3 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-8 py-4 font-semibold text-cyan-200 transition hover:scale-105 hover:bg-cyan-500/20"
          >
            <ArrowLeft size={20} />
            Return to Orbit
          </Link>
        </div>
      </div>
    </main>
  );
}
