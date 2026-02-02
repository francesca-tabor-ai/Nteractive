"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  FileText,
  Plane,
  BarChart3,
  AlertTriangle,
  BookOpen,
  ChevronRight,
} from "lucide-react";

const pillars = [
  {
    id: "commercial",
    icon: FileText,
    number: "I",
    title: "Commercial & Proposal Enablement",
    analogy: "The Elite Investment Banking Analyst",
    solution: "RAG-driven Context-Aware Proposal Drafting and Sponsorship Rights Packaging Assistants.",
    impact: "Junior teams prepare high-quality first drafts; senior leads focus on strategy, positioning, and winning the deal.",
    color: "from-indigo-500 to-blue-500",
    bgColor: "bg-indigo-500/10",
  },
  {
    id: "mobilization",
    icon: Plane,
    number: "II",
    title: "Project Setup & Mobilization",
    analogy: "Aviation Pre-Flight Checklists",
    solution: "Intelligent Project Plan Generation and Early Risk Identification.",
    impact: "No producer 'flies from memory.' We establish a reliable, automated baseline of dependencies and risks.",
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-500/10",
  },
  {
    id: "insight",
    icon: BarChart3,
    number: "III",
    title: "Executive & Operational Insight",
    analogy: "Mission Control Dashboards",
    solution: "Natural Language Business Querying and Insight-First Reporting.",
    impact: "Leaders receive synthesised signals and explanations rather than 'data dumps,' shifting focus from interpretation to action.",
    color: "from-pink-500 to-rose-500",
    bgColor: "bg-pink-500/10",
  },
  {
    id: "margin",
    icon: AlertTriangle,
    number: "IV",
    title: "Margin Monitoring & Forecast",
    analogy: "Manufacturing Early-Warning Systems",
    solution: "Continuous Margin Signal Detection and Explainable Margin Movement.",
    impact: "Detect 'margin drift' before it becomes unrecoverable, allowing for low-cost corrective actions.",
    color: "from-amber-500 to-orange-500",
    bgColor: "bg-amber-500/10",
  },
  {
    id: "knowledge",
    icon: BookOpen,
    number: "V",
    title: "Organisational Knowledge",
    analogy: "Clinical Decision Support",
    solution: "Knowledge Retrieval Assistants and Lessons-Learned Integration.",
    impact: "Collective experience becomes a compounding asset available at the 'point of care.'",
    color: "from-emerald-500 to-teal-500",
    bgColor: "bg-emerald-500/10",
  },
];

export default function Blueprint() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activePillar, setActivePillar] = useState(pillars[0].id);

  const active = pillars.find((p) => p.id === activePillar) || pillars[0];

  return (
    <section id="blueprint" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0c0c14] to-[#0a0a0a]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest text-purple-400 uppercase mb-4 block">
            The Architectural Blueprint
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ fontFamily: "var(--font-space-grotesk), system-ui, sans-serif" }}
          >
            Five Pillars of{" "}
            <span className="gradient-text">Transformation</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Each pillar is inspired by proven strategic analogies from industries
            where precision and reliability are non-negotiable.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-4 mb-12">
          {pillars.map((pillar, index) => (
            <motion.button
              key={pillar.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              onClick={() => setActivePillar(pillar.id)}
              className={`relative p-4 rounded-xl border transition-all duration-300 text-left ${
                activePillar === pillar.id
                  ? "bg-zinc-800/80 border-zinc-600"
                  : "bg-zinc-900/30 border-zinc-800 hover:bg-zinc-800/50"
              }`}
            >
              <div className={`w-10 h-10 rounded-lg ${pillar.bgColor} flex items-center justify-center mb-3`}>
                <pillar.icon className={`w-5 h-5 ${activePillar === pillar.id ? "text-white" : "text-zinc-400"}`} />
              </div>
              <span className="text-xs text-zinc-500 font-semibold">{pillar.number}</span>
              <h3 className={`text-sm font-medium ${activePillar === pillar.id ? "text-white" : "text-zinc-400"}`}>
                {pillar.title}
              </h3>
              {activePillar === pillar.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className={`absolute bottom-0 left-0 right-0 h-1 rounded-b-xl bg-gradient-to-r ${pillar.color}`}
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Active Pillar Detail */}
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="gradient-border p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${active.color} flex items-center justify-center`}>
                  <active.icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <span className="text-zinc-500 text-sm font-semibold">Pillar {active.number}</span>
                  <h3 className="text-2xl font-bold text-white">{active.title}</h3>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-wider text-zinc-500 block mb-2">
                    Strategic Analogy
                  </span>
                  <p className="text-lg text-amber-400 font-medium italic">
                    &ldquo;{active.analogy}&rdquo;
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-zinc-800/50 rounded-xl p-6">
                <span className="text-xs uppercase tracking-wider text-zinc-500 block mb-3">
                  Solution
                </span>
                <p className="text-zinc-300 leading-relaxed">{active.solution}</p>
              </div>

              <div className="bg-zinc-800/50 rounded-xl p-6">
                <span className="text-xs uppercase tracking-wider text-zinc-500 block mb-3">
                  Impact
                </span>
                <div className="flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <p className="text-zinc-300 leading-relaxed">{active.impact}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
