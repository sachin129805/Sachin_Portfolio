"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, BadgeCheck, BriefcaseBusiness, Orbit, Sparkles, Trophy } from "lucide-react";

type AchievementCard = {
  id: string;
  title: string;
  organization?: string;
  status: string;
  description: string;
  details: string[];
  issuedBy?: string;
  date?: string;
  category?: string;
  participant?: string;
  recognition?: string;
  detailsLabel?: string;
};

const professionalExperience: AchievementCard[] = [
  {
    id: "ACH-001",
    title: "Python Developer Internship",
    organization: "Atlys Integrated Infotech",
    status: "SELECTED",
    description:
      "Successfully selected for the Python Developer Internship program at Atlys Integrated Infotech. The opportunity recognized my programming ability, technical knowledge, and enthusiasm for software development.",
    details: [
      "Selected after technical evaluation",
      "Python Development Internship",
      "Industry Exposure",
      "Internship Completion Certificate",
      "Letter of Recommendation",
      "Practical Software Development",
    ],
    issuedBy: "Atlys Integrated Infotech",
    date: "2025",
  },
  {
    id: "ACH-002",
    title: "AI Internship",
    organization: "Unlox",
    status: "COMPLETED",
    description:
      "Successfully completed the AI Internship at Unlox, gaining practical experience in Artificial Intelligence, Machine Learning, and real-world software development. Worked on AI-driven solutions while strengthening skills in problem-solving, model development, data processing, and collaborative software engineering.",
    details: [
      "AI Internship",
      "Machine Learning",
      "Artificial Intelligence",
      "Real-world Project Experience",
      "Problem Solving",
      "Team Collaboration",
      "Industry Exposure",
    ],
    issuedBy: "Unlox",
    date: "2025",
  },
];

const certifications: AchievementCard[] = [
  {
    id: "CERT-001",
    title: "Prompt Engineering for Everyone",
    organization: "IBM Cognitive Class",
    status: "COMPLETED",
    description:
      "Completed IBM's Prompt Engineering course focused on designing effective prompts for Large Language Models. Learned prompt optimization, structured prompting, context management, and practical AI communication techniques for improving generative AI responses.",
    details: [
      "Prompt Engineering",
      "Large Language Models",
      "Artificial Intelligence",
      "AI Communication",
      "Productivity",
    ],
    issuedBy: "IBM Cognitive Class",
    date: "2025",
  },
  {
    id: "CERT-002",
    title: "Introduction to MongoDB",
    organization: "MongoDB",
    status: "COMPLETED",
    description:
      "Successfully completed the MongoDB certification covering document databases, CRUD operations, indexing, schema design, aggregation, and NoSQL database management for scalable modern applications.",
    details: [
      "MongoDB",
      "NoSQL",
      "CRUD",
      "Aggregation",
      "Database Design",
    ],
    issuedBy: "MongoDB",
    date: "2025",
  },
  {
    id: "CERT-003",
    title: "Python Programming",
    organization: "IntrnForte",
    status: "COMPLETED",
    description:
      "Completed professional Python programming training covering Python fundamentals, object-oriented programming, functions, modules, file handling, exception handling, and practical software development.",
    details: [
      "Python",
      "OOP",
      "Problem Solving",
      "File Handling",
      "Programming Fundamentals",
    ],
    issuedBy: "IntrnForte",
    date: "2024",
  },
  {
    id: "CERT-004",
    title: "Artificial Intelligence with ChatGPT",
    organization: "IntrnForte",
    status: "COMPLETED",
    description:
      "Completed Artificial Intelligence with ChatGPT certification exploring prompt engineering, conversational AI, AI productivity, and practical applications of generative AI technologies.",
    details: [
      "ChatGPT",
      "Generative AI",
      "Prompt Engineering",
      "Artificial Intelligence",
      "AI Productivity",
    ],
    issuedBy: "IntrnForte",
    date: "2024",
  },
];

const technicalEvents: AchievementCard[] = [
  {
    id: "ACH-003",
    title: "HackMITTEN 2.0",
    status: "PARTICIPANT",
    category: "National-Level Hackathon",
    description:
      "Participated in HackMITTEN 2.0 National Level Hackathon where I collaborated with a multidisciplinary team to solve real-world engineering challenges. Improved teamwork, innovation, rapid prototyping, and software development skills.",
    details: [
      "National Level Hackathon",
      "Innovation",
      "Teamwork",
      "Problem Solving",
      "Rapid Development",
    ],
    date: "2025",
  },
  {
    id: "ACH-004",
    title: "MONAITHON 2025",
    status: "PARTICIPANT",
    category: "National-Level AI & ML Hackathon",
    description:
      "Participated in MONAITHON 2025, a National Level AI & ML Hackathon focused on building innovative AI solutions. Collaborated with talented participants while exploring machine learning, teamwork, and intelligent application development.",
    details: [
      "Artificial Intelligence",
      "Machine Learning",
      "Innovation",
      "Collaboration",
      "AI Development",
    ],
    date: "2025",
  },
  {
    id: "ACH-005",
    title: "TECH TRIAD 2025",
    status: "PARTICIPANT",
    category: "International Technology Fest Hackathon",
    description:
      "Participated in TECH TRIAD 2025 International Technology Fest Hackathon, presenting a cybersecurity-focused project while collaborating with developers from diverse technical backgrounds.",
    details: [
      "International Hackathon",
      "Cybersecurity",
      "Software Engineering",
      "Technical Presentation",
      "Collaboration",
    ],
    date: "2025",
  },
  {
    id: "EVT-001",
    title: "PRAVRUTTI 2.0",
    organization: "Ramaiah University of Applied Sciences",
    status: "PARTICIPANT",
    category: "National-Level Technical Fest",
    description:
      "Participated in PRAVRUTTI 2.0, a national-level technical fest organized by Ramaiah University of Applied Sciences.",
    details: [],
    date: "14–16 October 2026",
    participant: "Sachin A",
    recognition: "Certificate of Participation",
  },
  {
    id: "EVT-002",
    title: "HACKMITTEN 3.0",
    organization: "Maharaja Institute of Technology, Thandavapura",
    status: "PARTICIPANT",
    category: "National-Level 24-Hour Hackathon",
    description:
      "Participated in HACKMITTEN 3.0, a national-level 24-hour hackathon organized by Maharaja Institute of Technology, Thandavapura.",
    details: [
      "Computer Science and Engineering",
      "Computer Science and Engineering (Artificial Intelligence & Machine Learning)",
    ],
    detailsLabel: "Organizing Departments",
    date: "28–29 October 2026",
    participant: "Sachin A",
    recognition: "Certificate of Participation",
  },
  {
    id: "EVT-003",
    title: "CALMSTACK 24-HOUR HACKATHON",
    organization: "Department of Computer Science and Engineering, Malnad College of Engineering",
    status: "PARTICIPANT",
    category: "24-Hour Hackathon",
    description:
      "Participated in the CALMSTACK 24-Hour Hackathon organized by the Department of Computer Science and Engineering, Malnad College of Engineering.",
    details: [
      "Problem-solving",
      "Creativity",
      "Teamwork",
      "Innovation",
      "Technical proficiency",
    ],
    detailsLabel: "Certificate Highlights",
    date: "25–26 September 2026",
    participant: "Sachin A",
    recognition: "Certificate of Participation",
  },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix?: string }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frame = 0;
    const duration = 1200;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setValue(Math.round(progress * target));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return (
    <span>
      {value}
      {suffix}
    </span>
  );
}

function AchievementCard({ item, accent }: { item: AchievementCard; accent: string }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.article
      whileHover={{ scale: 1.01, y: -2 }}
      className="overflow-hidden rounded-[1.25rem] border border-orange-400/20 bg-black/25 backdrop-blur-xl"
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left"
      >
        <div>
          <p className="text-[10px] uppercase tracking-[0.45em] text-amber-200/70">{item.id}</p>
          <h3 className="mt-2 text-lg font-semibold text-amber-50">{item.title}</h3>
          {item.organization && <p className="mt-2 text-sm text-amber-100/70">{item.organization}</p>}
          {(item.category || item.date) && (
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-amber-100/70">
              {item.category && (
                <span className="rounded-full border border-orange-400/15 bg-orange-500/10 px-2.5 py-1">
                  {item.category}
                </span>
              )}
              {item.date && (
                <span className="rounded-full border border-orange-400/15 bg-orange-500/10 px-2.5 py-1">
                  {item.date}
                </span>
              )}
            </div>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <span className={`rounded-full border border-orange-400/20 bg-gradient-to-r ${accent} px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-amber-50/90`}>
            {item.status}
          </span>
          <span className="text-xl text-amber-200">{open ? "−" : "+"}</span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="overflow-hidden"
          >
            <div className="border-t border-orange-400/15 px-5 py-5">
              <p className="text-sm leading-8 text-amber-50/80">{item.description}</p>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {item.details.length > 0 && (
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.4em] text-amber-200/70">
                      {item.detailsLabel ?? "Highlights"}
                    </p>
                    <ul className="mt-3 space-y-2 text-sm leading-7 text-amber-50/80">
                      {item.details.map((detail) => (
                        <li key={detail}>• {detail}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className={`space-y-3 rounded-[1rem] border border-orange-400/15 bg-black/20 p-4 text-sm text-amber-50/80 ${item.details.length === 0 ? "md:col-span-2" : ""}`}>
                  {item.issuedBy && (
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.4em] text-amber-200/70">Issued By</p>
                      <p className="mt-1">{item.issuedBy}</p>
                    </div>
                  )}
                  {item.date && (
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.4em] text-amber-200/70">Date</p>
                      <p className="mt-1">{item.date}</p>
                    </div>
                  )}
                  {item.participant && (
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.4em] text-amber-200/70">Participant</p>
                      <p className="mt-1">{item.participant}</p>
                    </div>
                  )}
                  {item.recognition && (
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.4em] text-amber-200/70">Recognition</p>
                      <p className="mt-1">{item.recognition}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

export default function JupiterAchievementVault() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-orange-400/20 bg-black/30 p-7 shadow-[0_0_45px_rgba(249,115,22,0.16)] backdrop-blur-2xl sm:p-8 lg:p-10">
      <motion.div
        animate={{ opacity: [0.12, 0.24, 0.12], scale: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute inset-0 rounded-[2rem] bg-orange-500/10 blur-[150px]"
      />

      <div className="relative z-10">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="overflow-hidden rounded-[1.35rem] border border-orange-400/20 bg-black/25 p-6 backdrop-blur-xl"
        >
          <div className="absolute inset-0 opacity-30">
            <div className="absolute left-6 top-6 h-24 w-24 rounded-full border border-orange-400/20" />
            <div className="absolute right-8 top-4 h-36 w-36 rounded-full border border-orange-400/15" />
          </div>

          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.55em] text-amber-200/80">Cosmos / Jupiter</p>
              <h1 className="mt-3 text-4xl font-black tracking-[0.35em] text-amber-300 sm:text-5xl lg:text-6xl">JUPITER</h1>
              <h2 className="mt-3 text-xl font-semibold uppercase tracking-[0.35em] text-amber-100/90 sm:text-2xl">
                ACHIEVEMENT VAULT
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-amber-50/80">VERIFIED RECORDS ONLY</p>
            </div>
            <div className="rounded-full border border-orange-400/20 bg-orange-500/10 px-4 py-3 text-sm uppercase tracking-[0.35em] text-amber-100/80">
              Classified Archive
            </div>
          </div>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.12, duration: 0.65 }}
          className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4"
        >
          {[
            { label: "Certifications", value: 4, icon: BadgeCheck },
            { label: "Hackathons", value: 5, icon: Trophy },
            { label: "Technical Fests", value: 1, icon: Sparkles },
            { label: "Professional Experiences", value: 2, icon: BriefcaseBusiness },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-[1.2rem] border border-orange-400/20 bg-black/20 p-4 backdrop-blur-xl">
                <div className="flex items-center gap-2 text-amber-200/80">
                  <Icon size={18} />
                  <span className="text-[10px] uppercase tracking-[0.35em]">{item.label}</span>
                </div>
                <div className="mt-4 text-3xl font-semibold text-amber-50">
                  <AnimatedCounter target={item.value} />
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-orange-500/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.min(100, item.value * 8)}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08, duration: 0.7 }}
                    className="h-full rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-white"
                  />
                </div>
              </div>
            );
          })}
        </motion.div>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[1.35rem] border border-orange-400/20 bg-black/20 p-5 backdrop-blur-xl"
          >
            <div className="flex items-center gap-3">
              <BriefcaseBusiness className="text-amber-300" size={18} />
              <h3 className="text-lg font-semibold uppercase tracking-[0.35em] text-amber-200">Professional Experience</h3>
            </div>
            <div className="mt-5 space-y-4">
              {professionalExperience.map((item) => (
                <AchievementCard key={item.id} item={item} accent="from-orange-500/30 to-amber-400/15" />
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08, duration: 0.6 }}
            className="rounded-[1.35rem] border border-orange-400/20 bg-black/20 p-5 backdrop-blur-xl"
          >
            <div className="flex items-center gap-3">
              <BadgeCheck className="text-amber-300" size={18} />
              <h3 className="text-lg font-semibold uppercase tracking-[0.35em] text-amber-200">Certification Vault</h3>
            </div>
            <div className="mt-5 space-y-4">
              {certifications.map((item) => (
                <AchievementCard key={item.id} item={item} accent="from-amber-500/30 to-orange-400/15" />
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16, duration: 0.6 }}
            className="rounded-[1.35rem] border border-orange-400/20 bg-black/20 p-5 backdrop-blur-xl"
          >
            <div className="flex items-center gap-3">
              <Trophy className="text-amber-300" size={18} />
              <h3 className="text-lg font-semibold uppercase tracking-[0.35em] text-amber-200">Technical Events Archive</h3>
            </div>
            <div className="mt-5 space-y-4">
              {technicalEvents.map((item) => (
                <AchievementCard key={item.id} item={item} accent="from-orange-400/25 to-amber-300/12" />
              ))}
            </div>
          </motion.section>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 flex justify-center"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-3 rounded-full border border-orange-400/30 bg-orange-500/10 px-7 py-4 font-semibold uppercase tracking-[0.35em] text-amber-200 transition hover:scale-105 hover:bg-orange-500/20"
          >
            <Orbit size={18} />
            Return to Orbit
            <ArrowUpRight size={16} />
          </Link>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 18 }).map((_, index) => (
          <motion.span
            key={index}
            animate={{
              x: [0, 100, -40],
              y: [0, -80, 60],
              opacity: [0, 0.9, 0],
            }}
            transition={{ duration: 8 + index * 0.35, repeat: Infinity, ease: "linear" }}
            className="absolute h-1.5 w-1.5 rounded-full bg-amber-300/80"
            style={{
              left: `${8 + (index % 6) * 14}%`,
              top: `${8 + Math.floor(index / 6) * 16}%`,
            }}
          />
        ))}
      </div>
    </section>
  );
}
