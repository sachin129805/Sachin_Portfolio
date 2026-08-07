"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, Mail, MapPin, Phone, User, School } from "lucide-react";

const personalInfo = [
  { icon: <User size={18} />, label: "Name", value: "Sachin A" },
  { icon: <Phone size={18} />, label: "Phone", value: "+91 9980561646" },
  { icon: <Mail size={18} />, label: "Email", value: "sachin129805@gmail.com" },
  { icon: <MapPin size={18} />, label: "Location", value: "Hassan, Karnataka, India" },
  { icon: <School size={18} />, label: "Institute", value: "Rajeev Institute of Technology" },
  {
    icon: <GraduationCap size={18} />,
    label: "Degree",
    value: "B.E Computer Science Engineering (AI & ML)",
  },
  { icon: <Award size={18} />, label: "CGPA", value: "7.9 / 10" },
];

const technicalSkills = [
  "Python",
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "NLP",
  "React",
  "Next.js",
  "React Three Fiber",
  "TensorFlow",
  "Problem Solving",
];

export default function MercuryInfo() {
  return (
    <section className="mx-auto w-full max-w-6xl">
      <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-[2rem] border border-orange-400/20 bg-white/8 p-7 shadow-[0_0_35px_rgba(255,123,0,0.12)] backdrop-blur-2xl"
        >
          <h2 className="text-2xl font-semibold tracking-[0.25em] text-orange-300">
            Personal Information
          </h2>

          <div className="mt-6 space-y-4">
            {personalInfo.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="flex items-start gap-4 rounded-2xl border border-orange-400/12 bg-black/20 px-4 py-4"
              >
                <div className="mt-0.5 rounded-full border border-orange-400/25 bg-orange-500/10 p-2 text-orange-300">
                  {item.icon}
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.45em] text-orange-200/70">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm text-white/90">{item.value}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-[2rem] border border-orange-400/20 bg-white/8 p-7 shadow-[0_0_35px_rgba(255,123,0,0.12)] backdrop-blur-2xl"
        >
          <h2 className="text-2xl font-semibold tracking-[0.25em] text-orange-300">
            Technical Skills
          </h2>

          <div className="mt-6 flex flex-wrap gap-3">
            {technicalSkills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                whileHover={{ scale: 1.04, y: -2 }}
                className="rounded-full border border-orange-400/25 bg-orange-500/10 px-4 py-2 text-sm text-orange-100"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}