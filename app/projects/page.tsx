"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  GitBranch,
  ExternalLink,
} from "lucide-react";

const projects = [
  {
    title: "🌌 COSMOS",
    description:
      "Interactive 3D Space Portfolio built using Next.js, React Three Fiber and Three.js.",
    tech: ["Next.js", "React", "Three.js", "Tailwind"],
    github: "#",
    demo: "#",
  },
  {
    title: "✍️ Vision Based Aerowriting",
    description:
      "AI-powered air handwriting recognition using OpenCV, MediaPipe and YOLO.",
    tech: ["Python", "OpenCV", "MediaPipe", "YOLO"],
    github: "#",
    demo: "#",
  },
  {
    title: "⚡ Smart Energy Meter",
    description:
      "IoT-based energy monitoring system using ESP32 with cloud connectivity.",
    tech: ["ESP32", "IoT", "Firebase"],
    github: "#",
    demo: "#",
  },
  {
    title: "🛡 Behavioral Authentication",
    description:
      "Continuous authentication using typing behaviour and machine learning.",
    tech: ["Python", "ML", "Security"],
    github: "#",
    demo: "#",
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#020611] text-white">
      <div className="mx-auto max-w-7xl px-8 py-16">

        <Link
          href="/mission"
          className="mb-10 inline-flex items-center gap-2 rounded-full border border-cyan-400 px-6 py-3 text-cyan-300 transition hover:bg-cyan-500/20"
        >
          <ArrowLeft size={18} />
          Back to Mission Control
        </Link>

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center text-6xl font-bold text-cyan-300"
        >
          PROJECT GALLERY
        </motion.h1>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="rounded-3xl border border-cyan-500/30 bg-cyan-500/10 p-8 backdrop-blur-xl transition hover:border-cyan-300 hover:shadow-[0_0_40px_rgba(34,211,238,.35)]"
            >
              <h2 className="mb-4 text-3xl font-bold text-cyan-300">
                {project.title}
              </h2>

              <p className="mb-6 text-gray-300">
                {project.description}
              </p>

              <div className="mb-8 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-cyan-500/20 px-3 py-1 text-sm text-cyan-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-cyan-400 px-5 py-3 transition hover:bg-cyan-500/20"
                >
                  <GitBranch size={18} />
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-green-400 px-5 py-3 transition hover:bg-green-500/20"
                >
                  <ExternalLink size={18} />
                  Live Demo
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </main>
  );
}