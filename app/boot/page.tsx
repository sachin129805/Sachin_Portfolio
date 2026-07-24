"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const messages = [
  "Initializing COSMOS AI Core...",
  "Connecting Earth Station...",
  "Loading Solar Navigation...",
  "Authenticating Commander...",
  "Mission Database Loaded...",
  "Access Granted.",
];

export default function BootPage() {
  const router = useRouter();

  const [visibleLines, setVisibleLines] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let line = 0;

    const interval = setInterval(() => {
      line++;
      setVisibleLines(line);

      setProgress(Math.min((line / messages.length) * 100, 100));

      if (line >= messages.length) {
        clearInterval(interval);

        setTimeout(() => {
          router.push("/mission");
        }, 1500);
      }
    }, 700);

    return () => clearInterval(interval);
  }, [router]);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black text-green-400">

      {/* Background Glow */}

      <motion.div
        animate={{
          opacity: [0.15, 0.35, 0.15],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="absolute h-[700px] w-[700px] rounded-full bg-cyan-500 blur-[220px]"
      />

      <div className="relative z-10 w-full max-w-3xl rounded-2xl border border-green-500 bg-black/70 p-8 backdrop-blur-xl">

        <h1 className="mb-8 text-center text-4xl font-bold tracking-[6px] text-cyan-300">
          COSMOS BOOT
        </h1>

        <div className="mb-8 h-4 w-full overflow-hidden rounded-full bg-gray-800">

          <motion.div
            animate={{
              width: `${progress}%`,
            }}
            transition={{
              duration: 0.5,
            }}
            className="h-full bg-cyan-400"
          />

        </div>

        <p className="mb-6 text-right text-cyan-300">
          {Math.floor(progress)}%
        </p>

        <div className="space-y-3 font-mono text-lg">

          {messages.slice(0, visibleLines).map((msg, index) => (
            <motion.p
              key={index}
              initial={{
                opacity: 0,
                x: -20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
            >
              &gt; {msg}
            </motion.p>
          ))}

        </div>

        <motion.p
          animate={{
            opacity: [1, 0],
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
          }}
          className="mt-6 text-xl"
        >
          ▋
        </motion.p>

      </div>
    </main>
  );
}