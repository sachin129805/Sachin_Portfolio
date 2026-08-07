"use client";

import { ReactNode, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, ChevronDown } from "lucide-react";

type TerminalSectionProps = {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
};

export default function TerminalSection({
  title,
  children,
  defaultOpen = false,
}: TerminalSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <motion.div
      layout
      className="mb-5 overflow-hidden rounded-2xl border border-orange-500/20 bg-black/40 backdrop-blur-xl"
    >
      {/* Header */}
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-6 py-5 text-left transition hover:bg-orange-500/10"
      >
        <div className="flex items-center gap-4">
          {open ? (
            <ChevronDown className="text-orange-400" size={22} />
          ) : (
            <ChevronRight className="text-orange-400" size={22} />
          )}

          <span className="text-lg font-semibold tracking-[3px] text-orange-300 uppercase">
            {title}
          </span>
        </div>

        <motion.div
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.25, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="h-3 w-3 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80]"
        />
      </button>

      {/* Expandable Content */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            layout
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            transition={{
              duration: 0.35,
            }}
            className="overflow-hidden"
          >
            <div className="border-t border-orange-500/20 p-6">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}