"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, ArrowUpRight, Sparkles } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0c0c18] to-[#0a0a0a]" />

      {/* Gradient Orbs */}
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800/50 border border-zinc-700/50 mb-8">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-sm text-zinc-300">The Decision Requested</span>
          </div>

          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8"
            style={{ fontFamily: "var(--font-space-grotesk), system-ui, sans-serif" }}
          >
            <span className="text-white">Make Nteractive</span>
            <br />
            <span className="gradient-text">Harder to Replace</span>
          </h2>

          <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-4">
            By choosing to fund this transformation, the Board is choosing to make
            Nteractive{" "}
            <span className="text-white font-medium">more trusted</span>,{" "}
            <span className="text-white font-medium">more predictable</span>, and{" "}
            <span className="text-white font-medium">harder to replace</span>.
          </p>

          <p className="text-lg text-zinc-500 mb-12">
            I am ready to lead this shift from &ldquo;agency scale&rdquo; to a{" "}
            <span className="text-indigo-400 font-medium">compounding, experience-derived operational moat</span>.
          </p>

          {/* Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="gradient-border p-8 md:p-12 max-w-xl mx-auto"
          >
            <div className="mb-8">
              <h3
                className="text-2xl font-bold text-white mb-2"
                style={{ fontFamily: "var(--font-space-grotesk), system-ui, sans-serif" }}
              >
                Francesca Tabor
              </h3>
              <p className="text-zinc-400">Senior AI Product Manager</p>
            </div>

            <div className="space-y-4">
              <a
                href="mailto:info@francescatabor.com"
                className="group flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl hover:bg-zinc-800 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div className="text-left">
                    <span className="text-xs text-zinc-500 uppercase tracking-wider block">Email</span>
                    <span className="text-white">info@francescatabor.com</span>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors" />
              </a>

              <a
                href="tel:+447961930316"
                className="group flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl hover:bg-zinc-800 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-purple-400" />
                  </div>
                  <div className="text-left">
                    <span className="text-xs text-zinc-500 uppercase tracking-wider block">Phone</span>
                    <span className="text-white">+44 796 193 0316</span>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
