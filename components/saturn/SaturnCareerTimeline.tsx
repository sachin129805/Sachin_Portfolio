"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Brain, CalendarDays, GraduationCap, Orbit, Sparkles } from "lucide-react";

const milestones = [
  {
    year: "2019",
    title: "SSLC (10th Grade)",
    meta: "SFS High School, Koppal • 85.5%",
    description:
      "Built a strong academic foundation in Mathematics, Science, and logical thinking, which sparked an interest in technology and engineering.",
    accent: "from-amber-400/40 to-yellow-300/20",
  },
  {
    year: "2021",
    title: "PUC (12th Grade)",
    meta: "MIPU Independent College, Hubli • 81.5%",
    description:
      "Strengthened analytical skills and developed a deeper curiosity for programming, computing, and engineering concepts.",
    accent: "from-amber-500/40 to-orange-400/20",
  },
  {
    year: "2023 – Present",
    title: "Bachelor of Engineering",
    meta: "Computer Science Engineering • AI & ML • Rajeev Institute of Technology • CGPA 7.9/10",
    description:
      "Currently pursuing my undergraduate degree with specialization in Artificial Intelligence and Machine Learning while actively developing software, AI applications, and participating in technical projects and hackathons.",
    accent: "from-orange-500/35 to-amber-400/20",
  },
  {
    year: "2024",
    title: "Technical Growth",
    meta: "Foundation Phase",
    description: [
      "Learned Python Programming",
      "Data Structures",
      "Machine Learning Fundamentals",
      "Built first AI applications",
    ],
    accent: "from-amber-400/30 to-yellow-300/15",
  },
  {
    year: "2025",
    title: "AI Development",
    meta: "Exploration Phase",
    description: [
      "Computer Vision",
      "Deep Learning",
      "OpenCV",
      "TensorFlow",
      "Research Projects",
      "Hackathons",
    ],
    accent: "from-orange-500/30 to-amber-400/15",
  },
  {
    year: "2026",
    title: "Professional Growth",
    meta: "Build Phase",
    description: [
      "Developed COSMOS Portfolio",
      "Built multiple AI projects",
      "Enhanced Full Stack development skills",
      "Internship Preparation",
      "Continuous AI learning",
    ],
    accent: "from-yellow-400/30 to-orange-400/15",
  },
  {
    year: "Future",
    title: "Career Vision",
    meta: "Next Horizon",
    description:
      "To begin my professional journey as an AI/ML Engineer while continuously learning emerging technologies and building intelligent systems that solve real-world problems.",
    accent: "from-amber-300/25 to-orange-500/15",
  },
];

const skills = [
  "Python",
  "Machine Learning",
  "Computer Vision",
  "Deep Learning",
  "Full Stack AI Development",
];

const goals = [
  {
    year: "2027",
    title: "AI / Machine Learning Engineer",
  },
  {
    year: "2029",
    title: "Senior Machine Learning Engineer",
  },
  {
    year: "2032",
    title: "AI Solutions Architect",
  },
];

export default function SaturnCareerTimeline() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-amber-400/20 bg-black/30 p-7 shadow-[0_0_50px_rgba(251,191,36,0.14)] backdrop-blur-2xl sm:p-8 lg:p-10">
      <motion.div
        animate={{ opacity: [0.12, 0.24, 0.12], scale: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute inset-0 rounded-[2rem] bg-amber-500/10 blur-[150px]"
      />

      <div className="relative z-10">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[1.4rem] border border-amber-400/20 bg-black/30 px-6 py-8 backdrop-blur-xl"
        >
          <div className="absolute inset-0 opacity-30">
            <div className="absolute left-4 top-5 h-32 w-32 rounded-full border border-amber-400/20" />
            <div className="absolute left-8 top-10 h-48 w-48 rounded-full border border-amber-400/10" />
            <div className="absolute right-8 top-0 h-40 w-40 rounded-full border border-amber-400/15" />
          </div>

          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.55em] text-amber-200/80">Cosmos / Saturn</p>
              <h1 className="mt-3 text-4xl font-black tracking-[0.35em] text-amber-300 sm:text-5xl lg:text-6xl">SATURN</h1>
              <h2 className="mt-3 text-xl font-semibold uppercase tracking-[0.35em] text-amber-100/90 sm:text-2xl">
                CAREER TIMELINE
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-amber-50/80">
                Journey Through Knowledge
              </p>
            </div>
            <div className="rounded-full border border-amber-400/20 bg-amber-500/10 px-4 py-3 text-sm uppercase tracking-[0.35em] text-amber-100/80">
              Mission Archive
            </div>
          </div>
        </motion.header>

        <div className="mt-8 rounded-[1.4rem] border border-amber-400/20 bg-black/20 p-6 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <CalendarDays className="text-amber-300" size={20} />
            <h3 className="text-lg font-semibold uppercase tracking-[0.35em] text-amber-200">Timeline</h3>
          </div>

          <div className="mt-8 space-y-6">
            {milestones.map((item, index) => {
              const descriptionItems: string[] = Array.isArray(item.description)
                ? item.description
                : [item.description as string];

              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                  className="relative pl-8 sm:pl-12"
                >
                  <div className="absolute left-0 top-4 h-full w-[2px] bg-gradient-to-b from-amber-500/70 via-amber-400/30 to-transparent" />
                  <div className="absolute left-[-5px] top-4 h-3.5 w-3.5 rounded-full border-2 border-amber-300 bg-amber-500/80 shadow-[0_0_12px_rgba(251,191,36,0.65)]" />
                  <div className={`rounded-[1.2rem] border border-amber-400/15 bg-gradient-to-br ${item.accent} p-5 backdrop-blur-xl`}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-[10px] uppercase tracking-[0.45em] text-amber-100/80">{item.year}</p>
                      <span className="rounded-full border border-amber-400/20 bg-black/15 px-3 py-2 text-[11px] uppercase tracking-[0.35em] text-amber-100/80">
                        {item.meta}
                      </span>
                    </div>
                    <h4 className="mt-4 text-xl font-semibold text-amber-50">{item.title}</h4>
                    {Array.isArray(item.description) ? (
                      <ul className="mt-4 space-y-2 text-sm leading-7 text-amber-50/80">
                        {descriptionItems.map((bullet) => (
                          <li key={bullet}>• {bullet}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-4 text-sm leading-8 text-amber-50/80">{descriptionItems[0]}</p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[1.4rem] border border-amber-400/20 bg-black/20 p-6 backdrop-blur-xl"
          >
            <div className="flex items-center gap-3">
              <Sparkles className="text-amber-300" size={20} />
              <h3 className="text-lg font-semibold uppercase tracking-[0.35em] text-amber-200">Skills Evolution</h3>
            </div>
            <div className="mt-6 space-y-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-2xl border border-amber-400/15 bg-amber-500/10 px-4 py-4 text-amber-50/90"
                >
                  <div className="flex items-center justify-between">
                    <span>{skill}</span>
                    {index < skills.length - 1 && <span className="text-xs uppercase tracking-[0.35em] text-amber-200/80">↓</span>}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[1.4rem] border border-amber-400/20 bg-black/20 p-6 backdrop-blur-xl"
          >
            <div className="flex items-center gap-3">
              <Brain className="text-amber-300" size={20} />
              <h3 className="text-lg font-semibold uppercase tracking-[0.35em] text-amber-200">Mission Objective</h3>
            </div>
            <p className="mt-5 text-sm leading-8 text-amber-50/80">
              To continuously learn, innovate, and contribute to the field of Artificial Intelligence by developing intelligent, scalable, and impactful solutions that solve real-world challenges while growing as an AI/ML Engineer.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 rounded-[1.4rem] border border-amber-400/20 bg-black/20 p-6 backdrop-blur-xl"
        >
          <div className="flex items-center gap-3">
            <GraduationCap className="text-amber-300" size={20} />
            <h3 className="text-lg font-semibold uppercase tracking-[0.35em] text-amber-200">Future Goals</h3>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {goals.map((goal, index) => (
              <div key={goal.year} className="rounded-[1.1rem] border border-amber-400/15 bg-amber-500/10 p-5 text-amber-50/90">
                <p className="text-[10px] uppercase tracking-[0.45em] text-amber-200/80">{goal.year}</p>
                <h4 className="mt-3 text-lg font-semibold text-amber-50">{goal.title}</h4>
                {index < goals.length - 1 && <div className="mt-4 text-center text-amber-200/80">↓</div>}
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-8 text-amber-50/80">
            Build impactful AI products that improve people's lives.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 flex justify-center"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-3 rounded-full border border-amber-400/30 bg-amber-500/10 px-7 py-4 font-semibold uppercase tracking-[0.35em] text-amber-200 transition hover:scale-105 hover:bg-amber-500/20"
          >
            <Orbit size={18} />
            Return to Orbit
            <ArrowUpRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
