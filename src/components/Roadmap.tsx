"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Rocket, Scale, Target, TrendingUp } from "lucide-react";

const phases = [
  {
    phase: "Phase 1: MVP",
    timeline: "0-120 Days",
    icon: Rocket,
    color: "from-indigo-500 to-purple-500",
    borderColor: "border-indigo-500",
    metric: {
      value: "10-20%",
      label: "Reduction in proposal/planning prep time"
    },
    items: [
      {
        category: "Revenue",
        description: "First-draft proposals and sponsorship packaging"
      },
      {
        category: "Efficiency",
        description: "Project planning and risk surfacing"
      },
      {
        category: "Leadership",
        description: "Automated weekly executive briefings"
      }
    ]
  },
  {
    phase: "Phase 2: Scale",
    timeline: "4-18 Months",
    icon: Scale,
    color: "from-amber-500 to-orange-500",
    borderColor: "border-amber-500",
    metric: {
      value: "1-3pt",
      label: "Gross margin improvement through earlier intervention"
    },
    items: [
      {
        category: "Control",
        description: "Scenario modelling and forecast confidence scoring"
      },
      {
        category: "Leverage",
        description: "Knowledge assistants and automated onboarding"
      },
      {
        category: "Optimization",
        description: "Sponsorship pricing and deal probability modelling"
      }
    ]
  }
];

export default function Roadmap() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="roadmap" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0f0f14] to-[#0a0a0a]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-semibold tracking-widest text-amber-400 uppercase mb-4 block">
            The Road to Scale
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ fontFamily: "var(--font-space-grotesk), system-ui, sans-serif" }}
          >
            Phased{" "}
            <span className="gradient-text-gold">ROI Delivery</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            A disciplined, phase-gated roadmap to ensure capability before automation.
            Each phase builds on proven foundations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {phases.map((phase, phaseIndex) => (
            <motion.div
              key={phase.phase}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + phaseIndex * 0.2 }}
              className="relative"
            >
              <div className={`h-full p-8 bg-zinc-900/50 rounded-3xl border ${phase.borderColor}/30 hover:${phase.borderColor}/50 transition-all duration-300`}>
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${phase.color} flex items-center justify-center`}>
                    <phase.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{phase.phase}</h3>
                    <span className="text-sm text-zinc-500">{phase.timeline}</span>
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-4 mb-8">
                  {phase.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-4 bg-zinc-800/50 rounded-xl"
                    >
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${phase.color} mt-2 flex-shrink-0`} />
                      <div>
                        <span className="text-xs uppercase tracking-wider text-zinc-500 block mb-1">
                          {item.category}
                        </span>
                        <p className="text-zinc-300 text-sm">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Metric */}
                <div className={`p-4 rounded-xl bg-gradient-to-r ${phase.color} bg-opacity-10 border border-zinc-700`}>
                  <div className="flex items-center gap-4">
                    <Target className="w-8 h-8 text-white opacity-60" />
                    <div>
                      <span className="text-3xl font-bold text-white">{phase.metric.value}</span>
                      <p className="text-sm text-zinc-400">{phase.metric.label}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-zinc-800/50 rounded-full border border-zinc-700">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <span className="text-zinc-300">
              Capability <span className="text-white font-medium">before</span> automation
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
