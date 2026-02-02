"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Video, Languages, Sparkles, Users, ArrowRight } from "lucide-react";

const features = [
  {
    icon: Video,
    title: "Smart Multi-Cam Broadcasting",
    description: "TV-quality production without TV-level costs. AI-powered camera switching and framing.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Languages,
    title: "LinguaAI",
    description: "Real-time speech-to-text and neural translation for global participation across languages.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Sparkles,
    title: "MediaForge",
    description: "Real-time media factory that automatically identifies viral highlights for sponsors.",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    icon: Users,
    title: "Audience Intelligence",
    description: "Real-time sentiment maps and speaker performance reports for actionable insights.",
    gradient: "from-emerald-500 to-teal-500",
  },
];

export default function EventOS() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="eventos" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0a0a]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-semibold tracking-widest text-cyan-400 uppercase mb-4 block">
            Growth Product
          </span>
          <h2
            className="text-4xl md:text-6xl font-bold mb-6"
            style={{ fontFamily: "var(--font-space-grotesk), system-ui, sans-serif" }}
          >
            <span className="text-white">Event</span>
            <span className="gradient-text">OS Live</span>
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-4">
            The AI Operating System for Live Events
          </p>
          <p className="text-lg text-zinc-500 max-w-3xl mx-auto">
            Productize Nteractive&apos;s delivery excellence. Turn one event into a{" "}
            <span className="text-white font-medium">year-long media asset</span> with
            measurable ROI for sponsors.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
              className="group"
            >
              <div className="h-full p-8 bg-zinc-900/50 rounded-2xl border border-zinc-800 hover:border-zinc-700 transition-all duration-300">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Value Proposition */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-8 p-8 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl border border-zinc-800">
            <div className="text-center sm:text-left">
              <span className="text-zinc-500 text-sm uppercase tracking-wider">Platform Promise</span>
              <p className="text-xl md:text-2xl text-white font-medium mt-2">
                One Event <ArrowRight className="inline w-6 h-6 mx-2 text-zinc-500" />
                Year-Long Media Asset
              </p>
            </div>
            <div className="h-px sm:h-16 w-full sm:w-px bg-zinc-700" />
            <div className="text-center sm:text-left">
              <span className="text-zinc-500 text-sm uppercase tracking-wider">For Sponsors</span>
              <p className="text-xl md:text-2xl gradient-text-gold font-bold mt-2">
                Measurable ROI
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
