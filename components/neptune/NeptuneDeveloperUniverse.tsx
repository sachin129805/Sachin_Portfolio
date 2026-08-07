"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, GitBranch, Orbit } from "lucide-react";

const featuredRepos = [
  {
    name: "COSMOS",
    description: "Immersive space-driven portfolio experience built with Next.js, React, and cinematic UI systems.",
    href: "https://github.com/sachin129805/cosmos-portfolio",
  },
  {
    name: "SCOOBA",
    description: "An AI-focused project experience with modern interfaces and thoughtful product design.",
    href: "https://github.com/sachin129805/scooba",
  },
  {
    name: "Vision-Based Aerowriting",
    description: "Gesture-driven interface built with computer vision and real-time input interpretation.",
    href: "https://github.com/sachin129805/vision-based-aerowriting",
  },
  {
    name: "Behavioral Authentication",
    description: "Behavior-based security prototype that explores practical identity verification concepts.",
    href: "https://github.com/sachin129805/behavioral-authentication",
  },
  {
    name: "Smart Energy Meter",
    description: "Embedded and connected energy monitoring system for intelligent infrastructure usage.",
    href: "https://github.com/sachin129805/smart-energy-meter",
  },
];

export default function NeptuneDeveloperUniverse() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-black/30 p-7 shadow-[0_0_45px_rgba(34,211,238,0.14)] backdrop-blur-2xl sm:p-8 lg:p-10">
      <motion.div
        animate={{ opacity: [0.1, 0.22, 0.1], scale: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute inset-0 rounded-[2rem] bg-cyan-500/10 blur-[150px]"
      />

      <div className="relative z-10">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-[1.35rem] border border-cyan-400/20 bg-black/25 p-6 backdrop-blur-xl"
        >
          <div className="absolute inset-0 opacity-30">
            <div className="absolute left-6 top-6 h-24 w-24 rounded-full border border-cyan-400/20" />
            <div className="absolute right-8 top-5 h-36 w-36 rounded-full border border-cyan-400/15" />
          </div>

          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.55em] text-cyan-200/80">Cosmos / Neptune</p>
              <h1 className="mt-3 text-4xl font-black tracking-[0.35em] text-cyan-300 sm:text-5xl lg:text-6xl">NEPTUNE</h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-cyan-50/80">SOURCE CODE ARCHIVES</p>
            </div>
          </div>
        </motion.header>

        <div className="mt-8 grid gap-6 lg:grid-cols-1">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[1.35rem] border border-cyan-400/20 bg-black/20 p-6 backdrop-blur-xl"
          >
            <div className="flex items-center gap-3">
              <GitBranch className="text-cyan-300" size={20} />
              <h3 className="text-lg font-semibold uppercase tracking-[0.35em] text-cyan-200">GitHub Profile</h3>
            </div>
            <p className="mt-4 text-sm leading-8 text-cyan-50/80">github.com/sachin129805</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="https://github.com/sachin129805"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-5 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-100 transition hover:scale-105 hover:bg-cyan-500/20"
              >
                Open GitHub
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featuredRepos.map((repo, index) => (
            <motion.a
              key={repo.name}
              href={repo.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              whileHover={{ scale: 1.01, y: -2 }}
              className="rounded-[1.15rem] border border-cyan-400/15 bg-cyan-500/10 p-5 backdrop-blur-xl"
            >
              <h4 className="text-lg font-semibold text-cyan-50">{repo.name}</h4>
              <p className="mt-3 text-sm leading-8 text-cyan-50/80">{repo.description}</p>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 flex justify-center"
        >
          <Link
            href="/boot"
            className="inline-flex items-center gap-3 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-7 py-4 font-semibold uppercase tracking-[0.35em] text-cyan-200 transition hover:scale-105 hover:bg-cyan-500/20"
          >
            <Orbit size={18} />
            Return to Orbit
            <ArrowUpRight size={16} />
          </Link>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 16 }).map((_, index) => (
          <motion.span
            key={index}
            animate={{
              x: [0, 90, -30],
              y: [0, -70, 60],
              opacity: [0, 0.8, 0],
            }}
            transition={{ duration: 8 + index * 0.3, repeat: Infinity, ease: "linear" }}
            className="absolute h-1.5 w-1.5 rounded-full bg-cyan-300/80"
            style={{
              left: `${8 + (index % 4) * 22}%`,
              top: `${10 + Math.floor(index / 4) * 18}%`,
            }}
          />
        ))}
      </div>
    </section>
  );
}
