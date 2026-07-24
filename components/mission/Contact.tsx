"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Download,
} from "lucide-react";

import { FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative flex min-h-screen items-center justify-center px-8 py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-6xl rounded-[40px] border border-cyan-400/30 bg-cyan-500/10 p-10 backdrop-blur-xl shadow-[0_0_60px_rgba(34,211,238,.15)]"
      >
        <div className="text-center">
          <p className="tracking-[6px] uppercase text-cyan-300">
            EARTH TERMINAL
          </p>

          <h2 className="mt-3 text-6xl font-bold">
            Contact
          </h2>

          <p className="mt-6 text-gray-300">
            Establish communication with Commander Sachin A
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">

          {/* Email */}
          <a
            href="mailto:sachin129805@gmail.com"
            className="rounded-3xl border border-cyan-400/30 bg-cyan-500/5 p-7 transition-all duration-300 hover:scale-105 hover:border-cyan-300 hover:shadow-[0_0_35px_rgba(34,211,238,.35)]"
          >
            <Mail className="mb-5 text-cyan-300" size={34} />

            <h3 className="text-2xl font-bold">
              Email
            </h3>

            <p className="mt-4 text-gray-300">
              sachin129805@gmail.com
            </p>
          </a>

          {/* Phone */}
          <a
            href="tel:+919980561646"
            className="rounded-3xl border border-cyan-400/30 bg-cyan-500/5 p-7 transition-all duration-300 hover:scale-105 hover:border-cyan-300 hover:shadow-[0_0_35px_rgba(34,211,238,.35)]"
          >
            <Phone className="mb-5 text-cyan-300" size={34} />

            <h3 className="text-2xl font-bold">
              Phone
            </h3>

            <p className="mt-4 text-gray-300">
              +91 9980561646
            </p>
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/sachin129805"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-3xl border border-cyan-400/30 bg-cyan-500/5 p-7 transition-all duration-300 hover:scale-105 hover:border-cyan-300 hover:shadow-[0_0_35px_rgba(34,211,238,.35)]"
          >
            <FaLinkedin className="mb-5 text-cyan-300 text-[34px]" />

            <h3 className="text-2xl font-bold">
              LinkedIn
            </h3>

            <p className="mt-4 text-gray-300">
              linkedin.com/in/sachin129805
            </p>
          </a>

          {/* Location */}
          <div className="rounded-3xl border border-cyan-400/30 bg-cyan-500/5 p-7 transition-all duration-300 hover:scale-105 hover:border-cyan-300 hover:shadow-[0_0_35px_rgba(34,211,238,.35)]">
            <MapPin className="mb-5 text-cyan-300" size={34} />

            <h3 className="text-2xl font-bold">
              Location
            </h3>

            <p className="mt-4 text-gray-300">
              Hassan, Karnataka, India
            </p>
          </div>

        </div>

        <div className="mt-16 flex flex-col items-center">

          <p className="mb-4 text-green-400 font-semibold tracking-widest">
            SIGNAL STRENGTH
          </p>

          <div className="h-3 w-80 overflow-hidden rounded-full bg-white/10">
            <motion.div
              animate={{
                width: ["20%", "100%", "20%"],
              }}
              transition={{
                repeat: Infinity,
                duration: 3,
              }}
              className="h-full rounded-full bg-gradient-to-r from-green-400 to-cyan-400"
            />
          </div>

          <p className="mt-4 text-green-400">
            ● ONLINE
          </p>

          <a
            href="/resume.pdf"
            download
            className="mt-10 flex items-center gap-3 rounded-full border border-cyan-400 bg-cyan-500/10 px-8 py-4 text-lg font-bold text-cyan-300 transition-all duration-300 hover:scale-105 hover:bg-cyan-500/20 hover:shadow-[0_0_40px_rgba(34,211,238,.45)]"
          >
            <Download size={22} />
            Download Resume
          </a>

        </div>
      </motion.div>
    </section>
  );
}