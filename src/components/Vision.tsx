"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, Zap, Brain } from "lucide-react";

const visionPoints = [
  {
    icon: TrendingUp,
    title: "Margin Multiplier",
    description: "AI positioned not as a creative experiment, but as a direct investment in operating leverage that delivers measurable margin improvement."
  },
  {
    icon: Zap,
    title: "Better Judgment at Scale",
    description: "Embed intelligence into daily workflows to deliver consistent, high-quality decision-making across every team and region."
  },
  {
    icon: Brain,
    title: "Human-Centric Automation",
    description: "Remove administrative friction so your people can focus on what only humans do well: creativity, relationships, and strategic decision-making."
  }
];

export default function Vision() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="vision" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0f0f14] to-[#0a0a0a]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-semibold tracking-widest text-indigo-400 uppercase mb-4 block">
            Executive Vision
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ fontFamily: "var(--font-space-grotesk), system-ui, sans-serif" }}
          >
            Operational Excellence{" "}
            <span className="gradient-text">at Scale</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-3xl mx-auto">
            Nteractive is at an inflection point where scale and complexity are outstripping
            traditional operating models. The vision: position AI as a{" "}
            <span className="text-white font-medium">margin multiplier</span> and{" "}
            <span className="text-white font-medium">operating leverage investment</span>.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {visionPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.15 }}
              className="group relative"
            >
              <div className="gradient-border p-8 h-full hover:bg-zinc-900/50 transition-colors duration-300">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <point.icon className="w-7 h-7 text-indigo-400" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">{point.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{point.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quote Block */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 text-center"
        >
          <div className="inline-block gradient-border p-10 max-w-4xl">
            <p className="text-xl md:text-2xl text-zinc-300 italic leading-relaxed">
              &ldquo;We will not chase novelty; we will embed intelligence into daily workflows
              to deliver better judgment at scale.&rdquo;
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
