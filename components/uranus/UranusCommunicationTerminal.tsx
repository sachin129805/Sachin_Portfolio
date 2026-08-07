"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Copy, ExternalLink, Mail, Orbit, Phone, Sparkles, UserRound } from "lucide-react";

type TerminalCard = {
  id: string;
  title: string;
  status: string;
  description: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  buttonLabel: string;
  buttonAction: () => void;
  variant?: "default" | "download" | "mailto" | "copy";
};

function TerminalCard({ card }: { card: TerminalCard }) {
  const Icon = card.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.4 }}
      className="rounded-[1.35rem] border border-cyan-400/20 bg-black/25 p-5 shadow-[0_0_30px_rgba(34,211,238,0.12)] backdrop-blur-xl"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-3 text-cyan-200">
          <Icon size={20} />
        </div>
        <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-[10px] uppercase tracking-[0.35em] text-cyan-100/80">
          {card.status}
        </span>
      </div>

      <h3 className="mt-6 text-xl font-semibold text-cyan-50">{card.title}</h3>
      <p className="mt-3 text-sm leading-8 text-cyan-100/80">{card.description}</p>

      <button
        type="button"
        onClick={card.buttonAction}
        className="mt-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-5 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-100 transition hover:scale-105 hover:bg-cyan-500/20"
      >
        {card.buttonLabel}
        <ArrowUpRight size={16} />
      </button>
    </motion.div>
  );
}

export default function UranusCommunicationTerminal() {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const phoneNumber = "+91 74061 54021";

  const handleOpenLink = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(phoneNumber);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "resume.pdf";
    link.click();
  };

  const cards: TerminalCard[] = [
    {
      id: "01",
      title: "LINKEDIN NETWORK",
      status: "ONLINE",
      description:
        "Connect with my professional profile to explore my experience, certifications, internships, and career journey.",
      icon: UserRound,
      buttonLabel: "ESTABLISH CONNECTION",
      buttonAction: () => handleOpenLink("https://linkedin.com/in/sachin129805"),
    },
    {
      id: "02",
      title: "GITHUB REPOSITORY",
      status: "ONLINE",
      description:
        "Explore my source code, AI projects, software development work, and open-source repositories.",
      icon: Sparkles,
      buttonLabel: "OPEN REPOSITORY",
      buttonAction: () => handleOpenLink("https://github.com/sachin129805"),
    },
    {
      id: "03",
      title: "MISSION DOSSIER",
      status: "READY",
      description:
        "Download my latest professional resume containing my education, skills, projects, internships, and achievements.",
      icon: ExternalLink,
      buttonLabel: "DOWNLOAD DOSSIER",
      buttonAction: handleDownload,
    },
    {
      id: "04",
      title: "DIRECT COMMUNICATION",
      status: "AVAILABLE",
      description:
        "Send me an email regarding internships, projects, collaborations, or professional opportunities.",
      icon: Mail,
      buttonLabel: "SEND MESSAGE",
      buttonAction: () => window.location.href = "mailto:sachin129805@gmail.com",
    },
    {
      id: "05",
      title: "VOICE COMMUNICATION",
      status: "AVAILABLE",
      description: "Reach me directly for professional discussions and opportunities.",
      icon: Phone,
      buttonLabel: copied ? "COPIED!" : "COPY NUMBER",
      buttonAction: handleCopy,
    },
  ];

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-black/30 p-7 shadow-[0_0_45px_rgba(34,211,238,0.14)] backdrop-blur-2xl sm:p-8 lg:p-10">
      <motion.div
        animate={{ opacity: [0.1, 0.22, 0.1], scale: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute inset-0 rounded-[2rem] bg-cyan-500/10 blur-[160px]"
      />

      <div className="relative z-10">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-[1.4rem] border border-cyan-400/20 bg-black/25 p-6 backdrop-blur-xl"
        >
          <div className="absolute inset-0 opacity-30">
            <div className="absolute left-4 top-4 h-24 w-24 rounded-full border border-cyan-400/20" />
            <div className="absolute right-8 top-6 h-36 w-36 rounded-full border border-cyan-400/15" />
            <div className="absolute inset-x-0 top-0 h-24 bg-[radial-gradient(circle,rgba(34,211,238,0.15),transparent_70%)]" />
          </div>

          <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.55em] text-cyan-200/80">Cosmos / Uranus</p>
              <h1 className="mt-3 text-4xl font-black tracking-[0.35em] text-cyan-300 sm:text-5xl lg:text-6xl">URANUS</h1>
              <h2 className="mt-3 text-xl font-semibold uppercase tracking-[0.35em] text-cyan-100/90 sm:text-2xl">
                COMMUNICATION TERMINAL
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-cyan-50/80">SECURE TRANSMISSION ONLINE</p>
            </div>
            <div className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-3 text-sm uppercase tracking-[0.35em] text-cyan-100/80">
              Holo-Link Active
            </div>
          </div>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="mt-8 relative overflow-hidden rounded-[1.4rem] border border-cyan-400/20 bg-black/20 p-5 backdrop-blur-xl"
        >
          <div className="absolute inset-0 opacity-30">
            <motion.div
              animate={{ x: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
              className="h-full w-40 bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent"
            />
          </div>

          <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.85)]" />
              <span className="text-sm uppercase tracking-[0.35em] text-cyan-100/80">signal wave synchronization</span>
            </div>
            <div className="text-sm uppercase tracking-[0.35em] text-cyan-100/70">stable uplink</div>
          </div>
        </motion.div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {cards.map((card, index) => (
            <TerminalCard key={card.id} card={{ ...card, buttonAction: card.buttonAction }} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 flex justify-center"
        >
          <button
            type="button"
            onClick={() => router.push("/boot")}
            className="inline-flex items-center gap-3 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-7 py-4 font-semibold uppercase tracking-[0.35em] text-cyan-200 transition hover:scale-105 hover:bg-cyan-500/20"
          >
            <Orbit size={18} />
            Return to Orbit
            <ArrowUpRight size={16} />
          </button>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 18 }).map((_, index) => (
          <motion.span
            key={index}
            animate={{
              x: [0, 100, -40],
              y: [0, -80, 60],
              opacity: [0, 0.75, 0],
            }}
            transition={{ duration: 8 + index * 0.35, repeat: Infinity, ease: "linear" }}
            className="absolute h-1.5 w-1.5 rounded-full bg-cyan-300/80"
            style={{
              left: `${8 + (index % 6) * 14}%`,
              top: `${10 + Math.floor(index / 6) * 16}%`,
            }}
          />
        ))}
      </div>
    </section>
  );
}
