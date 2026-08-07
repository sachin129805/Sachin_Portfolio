"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Cpu, FolderTree, Orbit, Sparkles, Workflow } from "lucide-react";

const stack = [
  { category: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
  { category: "3D Graphics", items: ["React Three Fiber", "Three.js", "Drei"] },
  { category: "Animation", items: ["Framer Motion", "Motion UI", "Scroll Reveal"] },
  { category: "AI", items: ["Python", "OpenCV", "TensorFlow", "PyTorch"] },
  { category: "Tools", items: ["Git", "Vercel", "Figma", "VS Code"] },
];

const principles = [
  "Reusable Components",
  "Clean Architecture",
  "Performance First",
  "Responsive Design",
  "Scalable Development",
  "Maintainable Code",
];

const roadmap = [
  "Expand interactive 3D storytelling",
  "Add richer mission-driven micro-interactions",
  "Enhance accessibility and motion refinement",
  "Integrate more AI-powered experiences",
  "Deepen content personalization",
];

const folders = [
  "app/",
  "components/",
  "public/",
  "styles/",
  "data/",
  "types/",
  "lib/",
  "hooks/",
];

export default function PlutoDeveloperCore() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-violet-400/20 bg-black/30 p-7 shadow-[0_0_45px_rgba(167,139,250,0.14)] backdrop-blur-2xl sm:p-8 lg:p-10">
      <motion.div
        animate={{ opacity: [0.12, 0.24, 0.12], scale: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute inset-0 rounded-[2rem] bg-violet-500/10 blur-[150px]"
      />

      <div className="relative z-10">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-[1.35rem] border border-violet-400/20 bg-black/25 p-6 backdrop-blur-xl"
        >
          <div className="absolute inset-0 opacity-30">
            <div className="absolute left-6 top-6 h-24 w-24 rounded-full border border-violet-400/20" />
            <div className="absolute right-8 top-5 h-36 w-36 rounded-full border border-violet-400/15" />
          </div>

          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.55em] text-violet-200/80">Cosmos / Pluto</p>
              <h1 className="mt-3 text-4xl font-black tracking-[0.35em] text-violet-300 sm:text-5xl lg:text-6xl">PLUTO</h1>
              <h2 className="mt-3 text-xl font-semibold uppercase tracking-[0.35em] text-violet-100/90 sm:text-2xl">
                DEVELOPER CORE
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-violet-50/80">SYSTEM ARCHITECTURE</p>
            </div>
            <div className="rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-3 text-sm uppercase tracking-[0.35em] text-violet-100/80">
              Minimal Core Online
            </div>
          </div>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]"
        >
          <div className="rounded-[1.35rem] border border-violet-400/20 bg-black/20 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <Cpu className="text-violet-300" size={20} />
              <h3 className="text-lg font-semibold uppercase tracking-[0.35em] text-violet-200">Technology Stack</h3>
            </div>
            <div className="mt-6 space-y-4">
              {stack.map((section, index) => (
                <motion.div
                  key={section.category}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  className="rounded-[1rem] border border-violet-400/15 bg-violet-500/10 p-4"
                >
                  <p className="text-[10px] uppercase tracking-[0.4em] text-violet-200/70">{section.category}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {section.items.map((item) => (
                      <span key={item} className="rounded-full border border-violet-400/20 bg-black/20 px-3 py-1 text-sm text-violet-50/90">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.35rem] border border-violet-400/20 bg-black/20 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <Workflow className="text-violet-300" size={20} />
              <h3 className="text-lg font-semibold uppercase tracking-[0.35em] text-violet-200">COSMOS Architecture</h3>
            </div>
            <div className="mt-6 rounded-[1.15rem] border border-violet-400/15 bg-violet-500/10 p-5">
              <div className="flex items-center justify-between text-sm text-violet-50/80">
                <span>Experience Layer</span>
                <span>→</span>
                <span>Content Layer</span>
                <span>→</span>
                <span>Runtime Layer</span>
              </div>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mt-6 h-2 rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400"
              />
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  "Planet Routes",
                  "Shared Components",
                  "Motion Systems",
                ].map((item) => (
                  <div key={item} className="rounded-[0.9rem] border border-violet-400/15 bg-black/20 p-3 text-sm text-violet-50/80">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]"
        >
          <div className="rounded-[1.35rem] border border-violet-400/20 bg-black/20 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <FolderTree className="text-violet-300" size={20} />
              <h3 className="text-lg font-semibold uppercase tracking-[0.35em] text-violet-200">Folder Structure</h3>
            </div>
            <div className="mt-6 rounded-[1.15rem] border border-violet-400/15 bg-[#090411] p-5 font-mono text-sm leading-8 text-violet-100/80">
              <pre>{folders.join("\n")}</pre>
            </div>
          </div>

          <div className="rounded-[1.35rem] border border-violet-400/20 bg-black/20 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <Sparkles className="text-violet-300" size={20} />
              <h3 className="text-lg font-semibold uppercase tracking-[0.35em] text-violet-200">Engineering Principles</h3>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {principles.map((principle, index) => (
                <motion.div
                  key={principle}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.04 }}
                  className="rounded-[0.95rem] border border-violet-400/15 bg-violet-500/10 p-4 text-violet-50/90"
                >
                  {principle}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]"
        >
          <div className="rounded-[1.35rem] border border-violet-400/20 bg-black/20 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <Sparkles className="text-violet-300" size={20} />
              <h3 className="text-lg font-semibold uppercase tracking-[0.35em] text-violet-200">Future Roadmap</h3>
            </div>
            <div className="mt-6 space-y-3">
              {roadmap.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="rounded-[0.95rem] border border-violet-400/15 bg-violet-500/10 px-4 py-3 text-violet-50/90"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.35rem] border border-violet-400/20 bg-black/20 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <Cpu className="text-violet-300" size={20} />
              <h3 className="text-lg font-semibold uppercase tracking-[0.35em] text-violet-200">Credits</h3>
            </div>
            <p className="mt-6 text-lg text-violet-50/90">Designed &amp; Developed by Sachin A</p>
            <div className="mt-8 rounded-[1.15rem] border border-violet-400/15 bg-violet-500/10 p-5 text-sm leading-8 text-violet-50/80">
              <p>END OF TRANSMISSION</p>
              <p className="mt-3">Thank you for exploring COSMOS.</p>
              <p className="mt-3">Built with curiosity, creativity, and countless hours of learning.</p>
              <p className="mt-3">See you among the stars.</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 flex justify-center"
        >
          <Link
            href="/boot"
            className="inline-flex items-center gap-3 rounded-full border border-violet-400/30 bg-violet-500/10 px-7 py-4 font-semibold uppercase tracking-[0.35em] text-violet-200 transition hover:scale-105 hover:bg-violet-500/20"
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
