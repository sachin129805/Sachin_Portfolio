"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Brain, GitBranch, Rocket, ShieldCheck, Sparkles } from "lucide-react";

type Project = {
  title: string;
  icon: typeof Rocket;
  status?: string;
  color: string;
  border: string;
  glow: string;
  description: string;
  tech: string[];
  github?: string;
};

const projects: Project[] = [
  {
    title: "COSMOS",
    icon: Rocket,
    color: "text-cyan-300",
    border: "border-cyan-400/40",
    glow: "hover:shadow-[0_0_40px_rgba(34,211,238,.35)]",
    description:
      "An interactive 3D space portfolio that presents projects through planetary navigation, animated scenes, and mission-control interfaces.",
    tech: [
      "Next.js",
      "React",
      "Three.js",
      "React Three Fiber",
      "Tailwind",
      "Framer Motion",
    ],
    github: "https://github.com/sachin129805/Sachin_Portfolio",
  },
  {
    title: "NEXA_AI",
    icon: Sparkles,
    color: "text-fuchsia-300",
    border: "border-fuchsia-400/40",
    glow: "hover:shadow-[0_0_40px_rgba(192,132,252,.35)]",
    description:
      "Full-stack multimodal AI platform. Its README describes an LLM and NLP/RAG workflows, persistent memory, AI agents, web search, code execution, and AI-generated documents, presentations, and spreadsheets.",
    tech: ["Next.js", "FastAPI"],
    github: "https://github.com/sachin129805/NEXA_AI",
  },
  {
    title: "Domain_RAg_chatbot",
    icon: Brain,
    color: "text-purple-300",
    border: "border-purple-400/40",
    glow: "hover:shadow-[0_0_40px_rgba(192,132,252,.35)]",
    description:
      "A Streamlit PDF question-answering app that extracts page text, chunks and embeds it, retrieves relevant passages from FAISS, and generates document-grounded answers with page citations.",
    tech: ["Python", "Streamlit", "FAISS", "Sentence Transformers", "Groq"],
    github: "https://github.com/sachin129805/Domain_RAg_chatbot",
  },
  {
    title: "AI_Resume_Analyser",
    icon: Brain,
    color: "text-purple-300",
    border: "border-purple-400/40",
    glow: "hover:shadow-[0_0_40px_rgba(192,132,252,.35)]",
    description:
      "An NLP-based resume and job-role analysis app. It extracts PDF/DOCX text, detects skills, compares resumes with predefined roles, identifies skill gaps, and generates a learning roadmap.",
    tech: ["Python", "Streamlit", "pypdf", "python-docx", "TF-IDF"],
    github: "https://github.com/sachin129805/AI_Resume_Analyser",
  },
  {
    title: "RECOVER_AI",
    icon: ShieldCheck,
    color: "text-yellow-300",
    border: "border-yellow-400/40",
    glow: "hover:shadow-[0_0_40px_rgba(250,204,21,.35)]",
    description:
      "A digital-forensics application with a FastAPI backend and web frontend. It scans for file signatures, analyzes candidate fragment relationships, and supports reconstruction and investigation/evidence workflows.",
    tech: ["Python", "FastAPI", "React", "Vite"],
    github: "https://github.com/sachin129805/RECOVER_AI",
  },
  {
    title: "Gym-Fitness_Assistant",
    icon: ShieldCheck,
    color: "text-green-300",
    border: "border-green-400/40",
    glow: "hover:shadow-[0_0_40px_rgba(34,197,94,.35)]",
    description:
      "A fitness ecosystem covering webcam-based pose and rep analysis, diet and calorie coaching, workout and habit tracking, performance summaries, and gym recommendations. The README notes that IoT readings are simulated.",
    tech: ["Python", "FastAPI", "Supabase", "React", "Vite", "Streamlit", "MediaPipe"],
    github: "https://github.com/sachin129805/Gym-Fitness_Assistant",
  },
  {
    title: "SCOOBA",
    icon: Sparkles,
    status: "UNDER ACTIVE DEVELOPMENT",
    color: "text-fuchsia-300",
    border: "border-fuchsia-400/40",
    glow: "hover:shadow-[0_0_40px_rgba(192,132,252,.35)]",
    description:
      "An offline-first, privacy-focused AI desktop assistant with a modular architecture. The README lists voice interaction and desktop automation among its planned capabilities.",
    tech: ["Python"],
    github: "https://github.com/sachin129805/SCOOBA",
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
            A selection of projects focused on problem-solving,
            experimentation and modern technologies.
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

                    <div className="flex flex-wrap items-center gap-4">

                      <Icon
                        size={45}
                        className={project.color}
                      />

                      <div className="min-w-0">

                        {project.status && (
                          <p className={`font-semibold ${project.color}`}>
                            {project.status}
                          </p>
                        )}

                        <h2 className="break-words text-4xl font-bold">
                          {project.title}
                        </h2>

                      </div>

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-500/20"
                        >
                          <GitBranch size={18} />
                          View on GitHub
                          <ArrowUpRight size={16} />
                        </a>
                      )}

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