"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import SpaceScene from "@/components/space/SpaceScene";

const NEVER_SHOW_KEY = "cosmos-welcome-never-show";

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);
  const [dontShowAgain, setDontShowAgain] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const storedPreference = window.localStorage.getItem(NEVER_SHOW_KEY);
    if (storedPreference === "true") {
      return;
    }

    const handleLoad = () => {
      window.setTimeout(() => {
        setIsVisible(true);
      }, 450);
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad, { once: true });
    }

    return () => {
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  const closePopup = () => {
    if (dontShowAgain) {
      window.localStorage.setItem(NEVER_SHOW_KEY, "true");
    }

    setIsVisible(false);
  };

  const handleDontShowAgain = (checked: boolean) => {
    setDontShowAgain(checked);

    if (checked) {
      window.localStorage.setItem(NEVER_SHOW_KEY, "true");
    } else {
      window.localStorage.removeItem(NEVER_SHOW_KEY);
    }
  };

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-black">
      <SpaceScene />

      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0 z-30 flex items-center justify-center bg-black/25 px-4 py-8 backdrop-blur-[2px]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl rounded-[28px] border border-cyan-400/40 bg-slate-950/60 p-8 shadow-[0_0_80px_rgba(56,189,248,0.18)] backdrop-blur-xl"
            >
              <div className="absolute inset-0 rounded-[28px] border border-cyan-300/20" />
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent" />
              <div className="absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-fuchsia-400/70 to-transparent" />

              <div className="relative z-10 space-y-6 text-center text-slate-100">
                <div className="space-y-2">
                  <p className="text-sm uppercase tracking-[0.45em] text-cyan-300/90">
                    COSMOS PORTFOLIO
                  </p>
                  <h1 className="text-3xl font-semibold tracking-[0.2em] text-white sm:text-4xl">
                    🚀 WELCOME TO COSMOS
                  </h1>
                </div>

                <p className="mx-auto max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                  Explore every planet to discover my complete professional journey.
                </p>

                <div className="mx-auto max-w-xl rounded-2xl border border-cyan-400/20 bg-white/5 p-4 text-left text-sm leading-7 text-slate-200 shadow-inner shadow-cyan-950/40">
                  <p className="mb-3 font-medium text-cyan-200">Each planet represents a different mission:</p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <ul className="space-y-1">
                      <li>☿ Mercury — Commander Profile</li>
                      <li>♀ Venus — AI Expertise</li>
                      <li>♂ Mars — Mission Database (Projects)</li>
                      <li>♃ Jupiter — Achievement Vault</li>
                      <li>🪐 Saturn — Career Timeline</li>
                    </ul>
                    <ul className="space-y-1">
                      <li>♅ Uranus — Communication Terminal</li>
                      <li>♆ Neptune — Source Code Archives</li>
                      <li>🪐 Pluto — Developer Core</li>
                    </ul>
                  </div>
                </div>

                <p className="text-sm text-slate-300">
                  ⭐ Click on every planet to experience 100% of the portfolio.
                </p>

                <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
                  <button
                    onClick={closePopup}
                    className="rounded-full border border-cyan-400/50 bg-cyan-400/15 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-100 transition hover:bg-cyan-400/25"
                  >
                    BEGIN EXPLORATION
                  </button>
                  <button
                    onClick={closePopup}
                    className="rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-200 transition hover:bg-white/20"
                  >
                    Skip Briefing
                  </button>
                </div>

                <label className="mt-2 flex items-center justify-center gap-2 text-sm text-slate-400">
                  <input
                    type="checkbox"
                    checked={dontShowAgain}
                    onChange={(event) => handleDontShowAgain(event.target.checked)}
                    className="h-4 w-4 rounded border-slate-600 bg-slate-900 accent-cyan-400"
                  />
                  <span>Don&apos;t show again</span>
                </label>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
