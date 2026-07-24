"use client";

import { motion } from "framer-motion";
import { User, MapPin, Mail, GraduationCap, Target } from "lucide-react";

export default function Commander() {
  return (
    <section
      id="commander"
      className="relative flex min-h-screen items-center justify-center px-8 py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="w-full max-w-6xl rounded-[40px] border border-cyan-400/30 bg-cyan-500/10 p-10 backdrop-blur-xl shadow-[0_0_60px_rgba(34,211,238,.15)]"
      >
        <p className="mb-3 text-cyan-300 tracking-[6px] uppercase">
          Commander
        </p>

        <h1 className="mb-10 text-6xl font-bold text-white">
          Sachin A
        </h1>

        <div className="grid gap-12 lg:grid-cols-2">

          {/* LEFT */}

          <div>

            <div className="mb-8 flex items-center gap-4">
              <User className="text-cyan-300" size={30} />
              <div>
                <p className="text-gray-400">Role</p>
                <h3 className="text-2xl font-semibold">
                  AI & Machine Learning Student
                </h3>
              </div>
            </div>

            <div className="mb-8 flex items-center gap-4">
              <MapPin className="text-cyan-300" size={30} />
              <div>
                <p className="text-gray-400">Location</p>
                <h3 className="text-2xl font-semibold">
                  Hassan, India
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Mail className="text-cyan-300" size={30} />
              <div>
                <p className="text-gray-400">Email</p>
                <h3 className="text-xl font-semibold break-all">
                  sachin129805@gmail.com
                </h3>
              </div>
            </div>

          </div>

          {/* RIGHT */}

          <div>

            <div className="mb-10 flex items-start gap-4">
              <Target
                className="mt-1 text-cyan-300"
                size={30}
              />

              <div>

                <h3 className="mb-4 text-2xl font-bold">
                  Mission Objective
                </h3>

                <p className="leading-8 text-gray-300">
                  Artificial Intelligence and Machine Learning
                  student with a strong foundation in Python,
                  Machine Learning and problem solving.
                  Passionate about building innovative AI
                  solutions that solve real-world problems.
                  Seeking opportunities in AI research and
                  development while continuously expanding
                  technical expertise.
                </p>

              </div>

            </div>

            <div className="flex items-start gap-4">

              <GraduationCap
                className="mt-1 text-cyan-300"
                size={30}
              />

              <div>

                <h3 className="mb-4 text-2xl font-bold">
                  Education
                </h3>

                <div className="space-y-4">

                  <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/5 p-5">

                    <h4 className="text-xl font-semibold">
                      Rajeev Institute of Technology
                    </h4>

                    <p className="mt-2 text-gray-300">
                      B.E. Computer Science Engineering
                      (Artificial Intelligence &
                      Machine Learning)
                    </p>

                    <p className="mt-2 text-cyan-300">
                      2023 – 2027
                    </p>

                    <p className="mt-1 text-green-400">
                      CGPA : 7.9
                    </p>

                  </div>

                  <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/5 p-5">

                    <h4 className="text-xl font-semibold">
                      XII Karnataka State Board
                    </h4>

                    <p className="mt-2 text-green-400">
                      Percentage : 81.5%
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </motion.div>
    </section>
  );
}