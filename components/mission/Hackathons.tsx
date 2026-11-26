"use client";

import { motion } from "framer-motion";
import {
  Trophy,
  Brain,
  Cpu,
  Calendar,
  MapPin,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

type TechnicalEvent = {
  title: string;
  icon: LucideIcon;
  location: string;
  date: string;
  category: string;
  description: string;
  color: string;
  recognition?: string;
  departments?: string[];
  certificateHighlights?: string[];
};

const technicalEvents: TechnicalEvent[] = [
  {
    title: "HACKMITTEN 3.0",
    icon: Cpu,
    location: "Maharaja Institute of Technology, Thandavapura",
    date: "28–29 October 2026",
    category: "National-Level 24-Hour Hackathon",
    description:
      "Participated in the National-Level 24-Hour Hackathon organized by Maharaja Institute of Technology, Thandavapura.",
    color: "text-cyan-300",
    recognition: "Certificate of Participation",
    departments: [
      "Computer Science and Engineering",
      "Computer Science and Engineering (Artificial Intelligence & Machine Learning)",
    ],
  },
  {
    title: "PRAVRUTTI 2.0",
    icon: Sparkles,
    location: "Ramaiah University of Applied Sciences",
    date: "14–16 October 2026",
    category: "National-Level Technical Fest",
    description:
      "Participated in the National-Level Technical Fest organized by Ramaiah University of Applied Sciences.",
    color: "text-cyan-300",
    recognition: "Certificate of Participation",
  },
  {
    title: "CALMSTACK 24-HOUR HACKATHON",
    icon: Cpu,
    location: "Department of Computer Science and Engineering, Malnad College of Engineering",
    date: "25–26 September 2026",
    category: "24-Hour Hackathon",
    description:
      "Participated in the 24-hour hackathon organized by the Department of Computer Science and Engineering, Malnad College of Engineering.",
    color: "text-cyan-300",
    recognition: "Certificate of Participation",
    certificateHighlights: [
      "Problem-solving",
      "Creativity",
      "Teamwork",
      "Innovation",
      "Technical proficiency",
    ],
  },
  {
    title: "TECH TRIAD 2025",
    icon: Trophy,
    location:
      "Dayananda Sagar Academy of Technology & Management, Bengaluru",
    date: "2025",
    category: "International Tech Fest Hackathon",
    description:
      "Participated in an International Tech Fest Hackathon where our team designed and developed an AI-powered solution under a competitive environment with strict timelines.",
    color: "text-cyan-300",
  },
  {
    title: "HACK MITTEN 2.0",
    icon: Cpu,
    location:
      "Maharaja Institute of Technology, Mysuru",
    date: "2025",
    category: "National-Level Hackathon",
    description:
      "Worked in a multidisciplinary software development team during a National-Level Hackathon, collaborating on innovative technical solutions.",
    color: "text-green-300",
  },
  {
    title: "MONAITHON 2025",
    icon: Brain,
    location:
      "Jawaharlal Nehru New College of Engineering, Shivamogga",
    date: "2025",
    category: "National-Level AI Hackathon",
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
            Technical events, innovation and teamwork across national and
            international hackathons and festivals.
          </p>
        </motion.div>

        <div className="relative mt-24">

          <div className="absolute left-8 top-0 h-full w-[2px] bg-cyan-400/30" />

          <div className="space-y-16">

            {technicalEvents.map((item, index) => {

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
                        {item.date}
                      </div>

                      <div className="flex items-center gap-2">
                        <MapPin size={18} />
                        {item.location}
                      </div>

                    </div>

                    <p className="mt-4 inline-flex rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-cyan-100">
                      {item.category}
                    </p>

                    <p className="mt-6 leading-8 text-gray-300">
                      {item.description}
                    </p>

                    {item.departments && (
                      <div className="mt-5">
                        <p className="text-sm font-semibold text-cyan-100">Organizing departments</p>
                        <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-gray-300">
                          {item.departments.map((department) => (
                            <li key={department}>{department}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {item.certificateHighlights && (
                      <div className="mt-5">
                        <p className="text-sm font-semibold text-cyan-100">Certificate highlights</p>
                        <p className="mt-2 text-sm leading-7 text-gray-300">
                          {item.certificateHighlights.join(", ")}.
                        </p>
                      </div>
                    )}

                    {item.recognition && (
                      <p className="mt-5 text-sm text-cyan-100">
                        Recognition: {item.recognition}
                      </p>
                    )}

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