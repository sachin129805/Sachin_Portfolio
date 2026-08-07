"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";

const missions = [
  {
    id: "MISSION-001",
    name: "COSMOS",
    status: "AUTHORIZED",
    classification: "TOP SECRET",
    objective: [
      "A cinematic 3D portfolio experience designed to present the creator's work through an immersive space-driven interface.",
      "It was built to merge storytelling, interactive design, and technical execution into a unified digital mission archive.",
      "The experience combines orbital navigation, animated planets, and mission control systems for a polished presentation.",
      "Its real-world purpose is to showcase technical capability while making exploration feel intuitive and memorable.",
      "The outcome is a highly visual, responsive experience that elevates the portfolio into a classified digital environment.",
    ],
    tech: ["Next.js", "React", "React Three Fiber", "Three.js", "Framer Motion", "Tailwind CSS", "TypeScript"],
    challenges: [
      "Creating a seamless 3D interface that remained performant across devices.",
      "Balancing cinematic motion with interactive clarity and navigation accessibility.",
      "Maintaining consistent visual storytelling across multiple planetary scenes.",
    ],
    solution: [
      "Used optimized React Three Fiber scenes with lightweight geometry and reactive camera motion.",
      "Applied Framer Motion transitions to preserve fluidity without overloading the interface.",
      "Structured the experience with reusable layout and scene components to keep the system maintainable.",
    ],
    outcome: [
      "Delivered a memorable portfolio experience that feels immersive and professional.",
      "Strengthened the presentation of technical work through storytelling and interactive exploration.",
      "Established a foundation for future expansion into deeper mission-themed interactions.",
    ],
  },
  {
    id: "MISSION-002",
    name: "Vision-Based Aerowriting",
    status: "DECLASSIFIED",
    classification: "RESTRICTED",
    objective: [
      "This project translates hand gestures into digital text using computer vision and real-time motion analysis.",
      "It was created to explore gesture-based interaction for accessible and futuristic input systems.",
      "Core functionality includes hand-tracking, gesture recognition, and virtual writing feedback.",
      "The system is relevant for assistive technology, interactive displays, and creative digital tools.",
      "The result is an intuitive interaction model that demonstrates practical computer vision in action.",
    ],
    tech: ["Python", "OpenCV", "MediaPipe", "TensorFlow", "YOLO", "NumPy"],
    challenges: [
      "Tracking hand motion accurately under variable lighting and camera conditions.",
      "Reducing false detections while keeping gesture response fast and fluid.",
      "Mapping gestures to a stable and readable digital writing experience.",
    ],
    solution: [
      "Leveraged MediaPipe hand landmarks for robust skeletal tracking and gesture interpretation.",
      "Integrated OpenCV preprocessing to improve detection reliability across environments.",
      "Refined gesture rules and feedback loops to create a consistent user experience.",
    ],
    outcome: [
      "Built a responsive air-writing prototype with practical interactive value.",
      "Strengthened understanding of real-time vision systems and human-computer interaction.",
      "Showcased how AI can power intuitive hands-free interfaces.",
    ],
  },
  {
    id: "MISSION-003",
    name: "Behavioral Authentication",
    status: "SECURED",
    classification: "CLASSIFIED",
    objective: [
      "This system analyzes behavioral patterns to support secure and adaptive user authentication.",
      "It was developed to evaluate whether behavioral signals can provide trustworthy identity verification.",
      "The application includes data collection, feature engineering, and classification for behavioral analysis.",
      "It has practical potential in fraud prevention, access control, and intelligent identity monitoring.",
      "The project demonstrates how machine learning can augment security systems without relying on a single factor.",
    ],
    tech: ["Python", "Scikit-Learn", "Flask", "Pandas", "NumPy", "HTML", "CSS", "JavaScript"],
    challenges: [
      "Working with noisy behavioral data and inconsistent sample quality.",
      "Selecting meaningful features without overfitting to limited patterns.",
      "Balancing model accuracy with a practical and explainable workflow.",
    ],
    solution: [
      "Used structured feature engineering and repeated validation to improve robustness.",
      "Applied classical machine learning models and evaluation metrics to compare approaches.",
      "Built the application with a lightweight web interface for clear experimentation and demonstration.",
    ],
    outcome: [
      "Created a usable prototype that highlights the value of behavioral biometrics.",
      "Improved understanding of model evaluation, feature selection, and practical security design.",
      "Illustrated how AI can strengthen authentication systems in realistic contexts.",
    ],
  },
  {
    id: "MISSION-004",
    name: "Retinal Vessel Segmentation",
    status: "ANALYZING",
    classification: "RESTRICTED",
    objective: [
      "This project focuses on medical image segmentation for identifying retinal vessels from eye scans.",
      "It was built to support more accurate medical image analysis and diagnostic workflows.",
      "The pipeline uses deep learning-based segmentation to isolate vessel structures from complex backgrounds.",
      "Its application spans ophthalmic diagnostics, screening support, and clinical research.",
      "The outcome is a high-impact AI solution with clear value in medical image interpretation.",
    ],
    tech: ["Python", "PyTorch", "MONAI", "U-Net", "OpenCV", "NumPy"],
    challenges: [
      "Separating thin vessel structures from noisy and low-contrast imaging data.",
      "Managing class imbalance while preserving accurate boundary detection.",
      "Training a model that generalizes across varying scan quality and anatomy.",
    ],
    solution: [
      "Implemented a U-Net-based segmentation approach tailored to medical imaging constraints.",
      "Used MONAI workflows and image preprocessing to improve consistency and performance.",
      "Applied validation strategies to tune the model for clinically relevant segmentation quality.",
    ],
    outcome: [
      "Developed a strong segmentation prototype with meaningful medical relevance.",
      "Expanded knowledge of deep learning for healthcare and image-based diagnostics.",
      "Demonstrated the importance of robust data handling in high-stakes AI systems.",
    ],
  },
  {
    id: "MISSION-005",
    name: "Smart Energy Meter",
    status: "DEPLOYABLE",
    classification: "PUBLIC",
    objective: [
      "This project creates a smart energy monitoring solution for tracking consumption and improving efficiency.",
      "It was developed to bring awareness to energy usage through embedded hardware and live monitoring interfaces.",
      "The system captures readings, processes them, and displays meaningful operational insights.",
      "It is useful for homes, small facilities, and sustainability-focused environments.",
      "The project demonstrates how embedded systems and cloud-connected data can support intelligent infrastructure.",
    ],
    tech: ["ESP32", "Embedded C", "IoT", "OLED Display", "Relay Module", "Cloud Integration"],
    challenges: [
      "Integrating hardware sensing with reliable network communication.",
      "Ensuring stable measurement and display behavior under varying runtime conditions.",
      "Designing a practical interface that remains readable and useful.",
    ],
    solution: [
      "Used ESP32 hardware with embedded firmware for reliable data acquisition and control.",
      "Structured the system around modular sensing and communication layers for maintainability.",
      "Connected the device to cloud-based workflows for reporting and monitoring.",
    ],
    outcome: [
      "Built a functioning smart monitoring concept with practical utility.",
      "Gained experience across embedded systems, hardware interfaces, and connected design.",
      "Showcased how low-level engineering can support intelligent energy solutions.",
    ],
  },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-[10px] uppercase tracking-[0.55em] text-orange-200/70">{children}</h3>;
}

export default function MarsMissionDatabase() {
  const [activeMission, setActiveMission] = useState<number | null>(null);
  const router = useRouter();

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-orange-500/20 bg-black/40 p-7 shadow-[0_0_45px_rgba(255,107,0,0.14)] backdrop-blur-2xl sm:p-8 lg:p-10">
      <motion.div
        animate={{ opacity: [0.16, 0.3, 0.16], scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute inset-0 rounded-[2rem] bg-orange-500/10 blur-[140px]"
      />

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex flex-col gap-4 rounded-[1.2rem] border border-orange-500/20 bg-black/30 px-4 py-4 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between"
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.55em] text-orange-200/70">Mission Control / Mars</p>
            <h1 className="mt-2 text-3xl font-black tracking-[0.35em] text-orange-300 sm:text-4xl">MISSION DATABASE</h1>
          </div>
          <p className="text-sm uppercase tracking-[0.5em] text-orange-100/70">AUTHORIZED PERSONNEL ONLY</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22, duration: 0.7 }}
          className="mb-8 rounded-[1.4rem] border border-orange-500/20 bg-black/25 p-4 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.45em] text-orange-200/70">
            <span>Database Initialization</span>
            <span>01:34</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-orange-500/10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
              className="h-full bg-gradient-to-r from-orange-500 via-red-500 to-orange-200"
            />
          </div>
          <div className="mt-3 flex items-center gap-2 text-sm text-orange-100/80">
            <span className="h-2.5 w-2.5 rounded-full bg-orange-400 shadow-[0_0_10px_#fb923c]" />
            Mission archive synchronized
          </div>
        </motion.div>

        <div className="space-y-4">
          {missions.map((mission, index) => {
            const isOpen = activeMission === index;
            return (
              <motion.article
                key={mission.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ scale: 1.01, y: -2 }}
                onClick={() => setActiveMission(isOpen ? null : index)}
                className="cursor-pointer overflow-hidden rounded-[1.4rem] border border-orange-500/20 bg-orange-500/10 p-5 backdrop-blur-xl"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.5em] text-orange-200/70">{mission.id}</p>
                    <h2 className="mt-2 text-2xl font-semibold text-orange-100">{mission.name}</h2>
                  </div>
                  <div className="flex flex-wrap gap-3 text-sm">
                    <span className="rounded-full border border-orange-400/20 bg-black/20 px-3 py-2 text-orange-100/80">{mission.status}</span>
                    <span className="rounded-full border border-orange-400/20 bg-black/20 px-3 py-2 text-orange-100/80">{mission.classification}</span>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-6 grid gap-6 rounded-[1.2rem] border border-orange-500/15 bg-black/20 p-5 lg:grid-cols-[1.1fr_0.9fr]">
                        <div>
                          <SectionTitle>Objective</SectionTitle>
                          <div className="mt-3 space-y-2 text-sm leading-7 text-orange-50/80">
                            {mission.objective.map((item) => (
                              <p key={item}>{item}</p>
                            ))}
                          </div>
                        </div>
                        <div>
                          <SectionTitle>Technology Stack</SectionTitle>
                          <ul className="mt-3 space-y-2 text-sm leading-7 text-orange-50/80">
                            {mission.tech.map((item) => (
                              <li key={item}>• {item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-6 grid gap-6 rounded-[1.2rem] border border-orange-500/15 bg-black/20 p-5 lg:grid-cols-3">
                        <div>
                          <SectionTitle>Challenges</SectionTitle>
                          <ul className="mt-3 space-y-2 text-sm leading-7 text-orange-50/80">
                            {mission.challenges.map((item) => (
                              <li key={item}>• {item}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <SectionTitle>Solution</SectionTitle>
                          <ul className="mt-3 space-y-2 text-sm leading-7 text-orange-50/80">
                            {mission.solution.map((item) => (
                              <li key={item}>• {item}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <SectionTitle>Outcome</SectionTitle>
                          <ul className="mt-3 space-y-2 text-sm leading-7 text-orange-50/80">
                            {mission.outcome.map((item) => (
                              <li key={item}>• {item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-8 flex justify-center"
        >
          <button
            type="button"
            onClick={() => router.push("/boot")}
            className="rounded-full border border-orange-400/30 bg-orange-500/10 px-8 py-4 font-semibold uppercase tracking-[0.35em] text-orange-200 transition hover:scale-105 hover:bg-orange-500/20"
          >
            Return to Orbit
          </button>
        </motion.div>
      </div>
    </section>
  );
}
