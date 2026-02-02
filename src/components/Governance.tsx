"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { UserCheck, Anchor, Eye, Shield, Puzzle } from "lucide-react";

const principles = [
  {
    icon: UserCheck,
    number: "01",
    title: "Human-in-the-Loop",
    description: "AI augments judgment; it does not replace accountability. Final decisions always sit with named roles.",
    color: "text-indigo-400",
    bgColor: "bg-indigo-500/10",
  },
  {
    icon: Anchor,
    number: "02",
    title: "Strict Grounding",
    description: "RAG integration with approved data sources to eliminate hallucinations and ensure factual accuracy.",
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
  },
  {
    icon: Eye,
    number: "03",
    title: "Traceability",
    description: "A 'Confidence Layer' explaining the reasoning and sources behind every AI-generated insight.",
    color: "text-pink-400",
    bgColor: "bg-pink-500/10",
  },
  {
    icon: Shield,
    number: "04",
    title: "Security & Privacy",
    description: "Preservation of client confidentiality and full GDPR compliance across all AI operations.",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
  },
  {
    icon: Puzzle,
    number: "05",
    title: "Deep Integration",
    description: "Embedding AI into Microsoft 365, Salesforce, and Teams to prevent tool proliferation.",
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
  },
];

export default function Governance() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="governance" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0a0a]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-3xl" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-semibold tracking-widest text-emerald-400 uppercase mb-4 block">
            Non-Negotiable Governance
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ fontFamily: "var(--font-space-grotesk), system-ui, sans-serif" }}
          >
            Five Cross-Cutting{" "}
            <span className="gradient-text">Constraints</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            These principles protect the brand and ensure AI serves the organization
            responsibly. No exceptions.
          </p>
        </motion.div>

        <div className="grid gap-4">
          {principles.map((principle, index) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
              className="group"
            >
              <div className="flex items-center gap-6 p-6 bg-zinc-900/30 rounded-2xl border border-zinc-800 hover:bg-zinc-900/60 hover:border-zinc-700 transition-all duration-300">
                <div className={`w-16 h-16 rounded-2xl ${principle.bgColor} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  <principle.icon className={`w-8 h-8 ${principle.color}`} />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-mono text-zinc-600">{principle.number}</span>
                    <h3 className="text-lg font-semibold text-white">{principle.title}</h3>
                  </div>
                  <p className="text-zinc-400 text-sm md:text-base">{principle.description}</p>
                </div>

                <div className={`hidden md:block w-1 h-16 rounded-full bg-gradient-to-b ${
                  index === 0 ? "from-indigo-500 to-purple-500" :
                  index === 1 ? "from-purple-500 to-pink-500" :
                  index === 2 ? "from-pink-500 to-rose-500" :
                  index === 3 ? "from-emerald-500 to-teal-500" :
                  "from-amber-500 to-orange-500"
                } opacity-50 group-hover:opacity-100 transition-opacity`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
