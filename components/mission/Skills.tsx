"use client";

import { motion } from "framer-motion";
import { Cpu, BrainCircuit } from "lucide-react";

const skills = [
  "Python",
  "Artificial Intelligence",
  "Machine Learning",
  "Deep Learning",
  "Java",
  "MongoDB",
  "Web Development",
  "Prompt Engineering",
  "React",
  "Next.js",
  "Three.js",
  "TypeScript",
  "PyTorch",
  "TensorFlow",
  "OpenCV",
  "MediaPipe",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative flex min-h-screen items-center justify-center px-8 py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="w-full max-w-7xl rounded-[40px] border border-cyan-400/30 bg-cyan-500/10 backdrop-blur-xl p-10 shadow-[0_0_60px_rgba(34,211,238,.15)]"
      >
        <div className="text-center">

          <BrainCircuit
            className="mx-auto mb-6 text-cyan-300"
            size={60}
          />

          <p className="tracking-[6px] uppercase text-cyan-300">
            AI CORE
          </p>

          <h2 className="mt-3 text-6xl font-bold">
            Skills & Technologies
          </h2>

          <p className="mt-6 mx-auto max-w-3xl text-gray-300 leading-8">
            My technology stack combines Artificial Intelligence,
            Machine Learning, Full Stack Development and
            Computer Vision to build futuristic, intelligent
            applications.
          </p>

        </div>

        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{
                opacity: 0,
                scale: 0.7,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.05,
                duration: 0.4,
              }}
              whileHover={{
                scale: 1.08,
                rotate: -2,
              }}
              className="group cursor-pointer rounded-3xl border border-cyan-400/30 bg-cyan-500/5 p-6 transition-all duration-300 hover:border-cyan-300 hover:bg-cyan-400/10 hover:shadow-[0_0_35px_rgba(34,211,238,.45)]"
            >
              <Cpu
                size={34}
                className="mb-5 text-cyan-300 transition-transform duration-300 group-hover:rotate-180"
              />

              <h3 className="text-xl font-semibold">
                {skill}
              </h3>

              <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">

                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 1.2,
                    delay: index * 0.05,
                  }}
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                />

              </div>

            </motion.div>
          ))}

        </div>

      </motion.div>
    </section>
  );
}