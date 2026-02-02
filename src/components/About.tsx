"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Rocket, Palette, CheckCircle } from "lucide-react";

const experiences = [
  {
    icon: Shield,
    company: "2021.ai",
    title: "Safe Adoption in High-Risk Settings",
    description: "Shipped agentic AI for healthcare, prioritising RAG and human-in-the-loop oversight to ensure clinician trust and patient safety.",
    color: "from-emerald-500 to-teal-500"
  },
  {
    icon: Rocket,
    company: "Azoma.ai",
    title: "GTM & Revenue Automation",
    description: "Led AI visibility strategies for global brands and owned end-to-end automation stacks that drove pipeline accuracy and conversion velocity.",
    color: "from-indigo-500 to-purple-500"
  },
  {
    icon: Palette,
    company: "HelloFresh",
    title: "Creative Automation at Scale",
    description: "Designed template-driven systems that increased creative throughput and reduced operational friction across global markets.",
    color: "from-pink-500 to-rose-500"
  }
];

const highlights = [
  "10+ years delivering automation in revenue-critical environments",
  "Expert in RAG, agentic AI, and human-in-the-loop systems",
  "Proven track record in regulated industries (healthcare, finance)",
  "End-to-end experience: product strategy to technical delivery"
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0a0a]" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - Intro */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-sm font-semibold tracking-widest text-pink-400 uppercase mb-4 block">
              Why Francesca Tabor?
            </span>
            <h2
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{ fontFamily: "var(--font-space-grotesk), system-ui, sans-serif" }}
            >
              <span className="text-white">Senior AI</span>{" "}
              <span className="gradient-text">Product Manager</span>
            </h2>
            <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
              I bring over a decade of experience delivering automation in revenue-critical
              and regulated environments. My approach combines deep technical understanding
              with pragmatic business impact.
            </p>

            <div className="space-y-4">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                  <span className="text-zinc-300">{highlight}</span>
                </motion.div>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-10 text-xl text-white font-medium"
            >
              I am prepared to move Nteractive from &ldquo;agency scale&rdquo; to a{" "}
              <span className="gradient-text-gold">platform-enabled capability</span>.
            </motion.p>
          </motion.div>

          {/* Right Column - Experience Cards */}
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 + index * 0.15 }}
                className="group"
              >
                <div className="relative p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800 hover:border-zinc-700 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${exp.color} bg-opacity-20 flex items-center justify-center flex-shrink-0`}>
                      <exp.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <span className="text-sm text-zinc-500 font-medium">{exp.company}</span>
                      <h3 className="text-lg font-semibold text-white mb-2">{exp.title}</h3>
                      <p className="text-zinc-400 text-sm leading-relaxed">{exp.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
