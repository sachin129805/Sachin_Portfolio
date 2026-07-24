"use client";

import { motion } from "framer-motion";
import {
  Trophy,
  Brain,
  Cpu,
  Calendar,
  MapPin,
} from "lucide-react";

const hackathons = [
  {
    title: "TECH TRIAD 2025",
    icon: Trophy,
    location:
      "Dayananda Sagar Academy of Technology & Management, Bengaluru",
    description:
      "Participated in an International Tech Fest Hackathon where our team designed and developed an AI-powered solution under a competitive environment with strict timelines.",
    color: "text-cyan-300",
  },
  {
    title: "HACK MITTEN 2.0",
    icon: Cpu,
    location:
      "Maharaja Institute of Technology, Mysuru",
    description:
      "Worked in a multidisciplinary software development team during a National-Level Hackathon, collaborating on innovative technical solutions.",
    color: "text-green-300",
  },
  {
    title: "MONAITHON 2025",
    icon: Brain,
    location:
      "Jawaharlal Nehru New College of Engineering, Shivamogga",
    description:
      "Developed a medical image segmentation solution using MONAI and PyTorch during a National-Level AI Hackathon, focusing on deep learning for healthcare.",
    color: "text-purple-300",
  },
];

export default function Hackathons() {
  return (
    <section
      id="hackathons"
      className="relative min-h-screen flex items-center justify-center px-8 py-20"
    >
      <div className="w-full max-w-6xl">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="tracking-[6px] uppercase text-cyan-300">
            EXPERIENCE
          </p>

          <h2 className="mt-3 text-6xl font-bold">
            Hackathons
          </h2>

          <p className="mx-auto mt-6 max-w-3xl leading-8 text-gray-300">
            Competitive programming, innovation and teamwork
            through national and international hackathons.
          </p>
        </motion.div>

        <div className="relative mt-24">

          <div className="absolute left-8 top-0 h-full w-[2px] bg-cyan-400/30" />

          <div className="space-y-16">

            {hackathons.map((item, index) => {

              const Icon = item.icon;

              return (

                <motion.div
                  key={item.title}
                  initial={{
                    opacity: 0,
                    x: 60,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.2,
                  }}
                  className="relative pl-24"
                >

                  <div className="absolute left-0 top-5 flex h-16 w-16 items-center justify-center rounded-full border border-cyan-400 bg-[#021122]">

                    <Icon
                      className={item.color}
                      size={30}
                    />

                  </div>

                  <div className="rounded-3xl border border-cyan-400/30 bg-cyan-500/10 p-8 backdrop-blur-xl transition-all duration-300 hover:scale-[1.02] hover:border-cyan-300 hover:shadow-[0_0_40px_rgba(34,211,238,.35)]">

                    <h3 className="text-3xl font-bold">
                      {item.title}
                    </h3>

                    <div className="mt-4 flex flex-wrap gap-6 text-gray-400">

                      <div className="flex items-center gap-2">
                        <Calendar size={18} />
                        2025
                      </div>

                      <div className="flex items-center gap-2">
                        <MapPin size={18} />
                        {item.location}
                      </div>

                    </div>

                    <p className="mt-6 leading-8 text-gray-300">
                      {item.description}
                    </p>

                  </div>

                </motion.div>

              );

            })}

          </div>

        </div>

      </div>
    </section>
  );
}