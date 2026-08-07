"use client";

import { motion } from "framer-motion";
import { Rocket, ShieldCheck, PenTool, Sparkles } from "lucide-react";

const projects = [
  {
    title: "COSMOS",
    icon: Rocket,
    status: "ACTIVE",
    color: "text-cyan-300",
    border: "border-cyan-400/40",
    glow: "hover:shadow-[0_0_40px_rgba(34,211,238,.35)]",
    description:
      "An interactive 3D portfolio built using Next.js, React Three Fiber and Three.js. Features a complete solar system, cinematic camera movement, animated planets, mission control interface and immersive user experience.",
    tech: [
      "Next.js",
      "React",
      "Three.js",
      "React Three Fiber",
      "Tailwind",
      "Framer Motion",
    ],
  },
  {
    title: "AEROWRITING",
    icon: PenTool,
    status: "COMPLETED",
    color: "text-green-300",
    border: "border-green-400/40",
    glow: "hover:shadow-[0_0_40px_rgba(34,197,94,.35)]",
    description:
      "Vision-based air writing application that detects hand movements and converts them into digital writing using computer vision and AI. Includes gesture recognition, virtual canvas and intelligent stroke processing.",
    tech: [
      "Python",
      "OpenCV",
      "MediaPipe",
      "TensorFlow",
      "YOLO",
    ],
  },
  {
    title: "CYBER DEFENSE SUITE",
    icon: ShieldCheck,
    status: "COMPLETED",
    color: "text-yellow-300",
    border: "border-yellow-400/40",
    glow: "hover:shadow-[0_0_40px_rgba(250,204,21,.35)]",
    description:
      "Security toolkit designed for demonstrating cybersecurity concepts with an easy-to-use interface and modular architecture for future expansion.",
    tech: [
      "Python",
      "Security",
      "Networking",
      "Automation",
    ],
  },
  {
    title: "SCOOBA",
    icon: Sparkles,
    status: "IN PROGRESS",
    color: "text-fuchsia-300",
    border: "border-fuchsia-400/40",
    glow: "hover:shadow-[0_0_40px_rgba(192,132,252,.35)]",
    description:
      "An AI-powered meeting intelligence platform that records conversations, transcribes speech, generates concise summaries, and extracts actionable tasks. Designed to improve productivity through intelligent speech processing and automation.",
    tech: [
      "Python",
      "Faster-Whisper",
      "LLMs",
      "Speech-to-Text",
      "NLP",
      "Automation",
    ],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative flex min-h-screen items-center justify-center px-8 py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-7xl"
      >
        <div className="text-center mb-16">

          <h3 className="tracking-[6px] uppercase text-cyan-300">
            MISSIONS
          </h3>

          <h2 className="mt-4 text-6xl font-bold">
            Featured Projects
          </h2>

          <p className="mt-6 mx-auto max-w-3xl text-gray-300 leading-8">
            Every project represents a mission completed with a
            focus on innovation, problem-solving and modern
            technologies.
          </p>

        </div>

        <div className="space-y-10">

          {projects.map((project, index) => {

            const Icon = project.icon;

            return (

              <motion.div
                key={project.title}
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.2,
                }}
                whileHover={{
                  scale: 1.02,
                }}
                className={`cursor-pointer rounded-[35px] border ${project.border} bg-cyan-500/10 backdrop-blur-xl p-10 transition-all duration-300 ${project.glow}`}
              >

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">

                  <div className="flex-1">

                    <div className="flex items-center gap-4">

                      <Icon
                        size={45}
                        className={project.color}
                      />

                      <div>

                        <p className={`font-semibold ${project.color}`}>
                          {project.status}
                        </p>

                        <h2 className="text-4xl font-bold">
                          {project.title}
                        </h2>

                      </div>

                    </div>

                    <p className="mt-8 leading-8 text-gray-300">
                      {project.description}
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3">

                      {project.tech.map((item) => (

                        <span
                          key={item}
                          className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200"
                        >
                          {item}
                        </span>

                      ))}

                    </div>

                  </div>


                </div>

              </motion.div>

            );

          })}

        </div>

      </motion.div>
    </section>
  );
}