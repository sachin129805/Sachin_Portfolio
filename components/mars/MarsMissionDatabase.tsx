"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Project = {
  id: string;
  name: string;
  description: string[];
  tech: string[];
  status?: string;
  githubUrl?: string;
  repositoryNote?: string;
};

const projects: Project[] = [
  {
    id: "MISSION-001",
    name: "COSMOS",
    description: [
      "An interactive 3D space portfolio that presents work through an immersive, planet-based interface.",
      "Planetary navigation connects the solar-system landing page with individual portfolio destinations.",
      "Three-dimensional scenes are built with React Three Fiber and Three.js.",
      "Framer Motion provides interface transitions and animation.",
      "Mission-control pages organize project, career, and achievement content.",
    ],
    tech: ["Next.js", "React", "React Three Fiber", "Three.js", "Framer Motion", "Tailwind CSS", "TypeScript"],
    githubUrl: "https://github.com/sachin129805/Sachin_Portfolio",
  },
  {
    id: "MISSION-002",
    name: "AEROWRITING",
    description: [
      "The existing Mars project record describes this as a vision-based air-writing project.",
      "That record says hand gestures are translated into digital text using computer-vision techniques.",
      "It lists hand tracking, gesture recognition, and writing feedback on a virtual canvas.",
      "The existing description identifies assistive technology and interactive displays as possible use cases.",
      "No matching public repository or README was found on the GitHub profile to verify these details.",
    ],
    tech: [],
    repositoryNote: "No public repository was found; technology stack and project status are unverified.",
  },
  {
    id: "MISSION-003",
    name: "SCOOBA",
    status: "UNDER ACTIVE DEVELOPMENT",
    description: [
      "An offline-first AI desktop assistant project written in Python.",
      "The README describes a modular, privacy-first, and security-first design.",
      "Its stated principles include clean architecture and user-controlled memory.",
      "Voice conversations, desktop automation, local memory, and plugins are listed as planned capabilities.",
      "The README marks the project as under active development and identifies the listed capabilities as planned.",
    ],
    tech: ["Python"],
    githubUrl: "https://github.com/sachin129805/SCOOBA",
  },
  {
    id: "MISSION-004",
    name: "Gym-Fitness_Assistant",
    description: [
      "A fitness ecosystem with a shared FastAPI backend and React and Streamlit frontend options.",
      "Its workout module uses MediaPipe Pose to analyze webcam joint angles and count repetitions.",
      "The diet and calorie coach uses BMR and activity inputs to suggest meal plans and grocery lists.",
      "Workout history supports habit, streak, skip-risk, form, and performance summaries.",
      "The gym assistant includes mood-aware responses and a location-based gym recommender.",
      "IoT sensor readings are simulated; the README distinguishes them from the real workout-vision module.",
    ],
    tech: ["Python", "FastAPI", "Supabase", "React", "Vite", "Streamlit", "MediaPipe"],
    githubUrl: "https://github.com/sachin129805/Gym-Fitness_Assistant",
  },
  {
    id: "MISSION-005",
    name: "RECOVER_AI",
    description: [
      "A digital-forensics and data-recovery application with a FastAPI backend and React frontend.",
      "Its scanner checks binary data for supported file signatures and calculates sample entropy.",
      "Fragment matching compares storage ranges, file types, signatures, entropy, sample sizes, and structural validation.",
      "Backend routes cover reconstruction, investigations, evidence, analysis, and recovery comparison.",
      "The matcher documentation describes its scores as engineering heuristics, not forensic probabilities or legal conclusions.",
    ],
    tech: ["Python", "FastAPI", "React", "Vite"],
    githubUrl: "https://github.com/sachin129805/RECOVER_AI",
  },
  {
    id: "MISSION-006",
    name: "AI_Resume_Analyser",
    description: [
      "An NLP-based Streamlit application for resume analysis and job-role recommendations.",
      "It extracts PDF and DOCX text, then cleans and normalizes the extracted content.",
      "A controlled skill dictionary detects and categorizes technical skills.",
      "Resume skills are compared with nine predefined job roles using skill overlap and TF-IDF similarity.",
      "The app recommends matching roles, identifies missing skills, and creates a learning roadmap with resources.",
      "It can generate a downloadable PDF analysis report and processes uploaded files temporarily.",
    ],
    tech: ["Python", "Streamlit", "pypdf", "python-docx", "TF-IDF"],
    githubUrl: "https://github.com/sachin129805/AI_Resume_Analyser",
  },
  {
    id: "MISSION-007",
    name: "Domain_RAg_chatbot",
    description: [
      "A Streamlit application for asking questions about an uploaded PDF document.",
      "The loader extracts text page by page and creates overlapping chunks that retain document and page metadata.",
      "Sentence Transformers generates normalized embeddings that are stored in a FAISS index.",
      "The pipeline retrieves relevant chunks and filters weak matches before building the answer context.",
      "A Groq-hosted language model answers from the retrieved document context.",
      "Responses include document and page citations, and the app reports when the document lacks an answer.",
    ],
    tech: ["Python", "Streamlit", "pypdf", "Sentence Transformers", "FAISS", "LangChain Groq"],
    githubUrl: "https://github.com/sachin129805/Domain_RAg_chatbot",
  },
  {
    id: "MISSION-008",
    name: "NEXA_AI",
    description: [
      "A full-stack multimodal AI platform with a Next.js frontend and FastAPI backend.",
      "The README lists a custom LLM, NLP pipeline, universal RAG, persistent memory, and personalization.",
      "Listed AI capabilities include multimodal interaction, image generation, agents, web search, and code execution.",
      "The platform also lists document, presentation, and spreadsheet generation and model comparison.",
      "Authentication, OTP, MFA, and analytics are included in the README feature list.",
      "Its documented structure separates frontend, backend, AI systems, and project documentation.",
    ],
    tech: ["Next.js", "FastAPI"],
    githubUrl: "https://github.com/sachin129805/NEXA_AI",
  },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-[10px] uppercase tracking-[0.55em] text-orange-200/70">{children}</h3>;
}

export default function MarsMissionDatabase() {
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const router = useRouter();

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-orange-500/20 bg-black/40 p-7 shadow-[0_0_45px_rgba(255,107,0,0.14)] backdrop-blur-2xl sm:p-8 lg:p-10">
      <motion.div
        animate={{ opacity: [0.16, 0.3, 0.16], scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute inset-0 rounded-[2rem] bg-orange-500/10 blur-[140px]"
      />

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex flex-col gap-4 rounded-[1.2rem] border border-orange-500/20 bg-black/30 px-4 py-4 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between"
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.55em] text-orange-200/70">Mission Control / Mars</p>
            <h1 className="mt-2 text-3xl font-black tracking-[0.35em] text-orange-300 sm:text-4xl">FEATURED PROJECTS</h1>
          </div>
          <p className="text-sm uppercase tracking-[0.5em] text-orange-100/70">AUTHORIZED PERSONNEL ONLY</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22, duration: 0.7 }}
          className="mb-8 rounded-[1.4rem] border border-orange-500/20 bg-black/25 p-4 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.45em] text-orange-200/70">
            <span>Database Initialization</span>
            <span>01:34</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-orange-500/10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
              className="h-full bg-gradient-to-r from-orange-500 via-red-500 to-orange-200"
            />
          </div>
          <div className="mt-3 flex items-center gap-2 text-sm text-orange-100/80">
            <span className="h-2.5 w-2.5 rounded-full bg-orange-400 shadow-[0_0_10px_#fb923c]" />
            Mission archive synchronized
          </div>
        </motion.div>

        <div className="space-y-4">
          {projects.map((project, index) => {
            const isOpen = activeProject === index;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ scale: 1.01, y: -2 }}
                onClick={() => setActiveProject(isOpen ? null : index)}
                className="cursor-pointer overflow-hidden rounded-[1.4rem] border border-orange-500/20 bg-orange-500/10 p-5 backdrop-blur-xl"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.5em] text-orange-200/70">{project.id}</p>
                    <h2 className="mt-2 text-2xl font-semibold text-orange-100">{project.name}</h2>
                  </div>
                  <div className="flex flex-wrap gap-3 text-sm">
                    {project.status && (
                      <span className="rounded-full border border-orange-400/20 bg-black/20 px-3 py-2 text-orange-100/80">
                        {project.status}
                      </span>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-orange-100 transition hover:bg-orange-500/20"
                      >
                        View on GitHub
                      </a>
                    )}
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-6 grid gap-6 rounded-[1.2rem] border border-orange-500/15 bg-black/20 p-5 lg:grid-cols-[1.1fr_0.9fr]">
                        <div>
                          <SectionTitle>Project Description</SectionTitle>
                          <div className="mt-3 space-y-2 text-sm leading-7 text-orange-50/80">
                            {project.description.map((item) => (
                              <p key={item}>{item}</p>
                            ))}
                          </div>
                        </div>
                        <div>
                          <SectionTitle>Technology Stack</SectionTitle>
                          {project.tech.length > 0 ? (
                            <ul className="mt-3 space-y-2 text-sm leading-7 text-orange-50/80">
                              {project.tech.map((item) => (
                                <li key={item}>• {item}</li>
                              ))}
                            </ul>
                          ) : (
                            <p className="mt-3 text-sm leading-7 text-orange-50/70">
                              No public repository was found to verify this stack.
                            </p>
                          )}
                          {project.repositoryNote && (
                            <p className="mt-4 text-sm leading-7 text-orange-50/70">
                              {project.repositoryNote}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-8 flex justify-center"
        >
          <button
            type="button"
            onClick={() => router.push("/boot")}
            className="rounded-full border border-orange-400/30 bg-orange-500/10 px-8 py-4 font-semibold uppercase tracking-[0.35em] text-orange-200 transition hover:scale-105 hover:bg-orange-500/20"
          >
            Return to Orbit
          </button>
        </motion.div>
      </div>
    </section>
  );
}
