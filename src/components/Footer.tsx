"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <footer ref={ref} className="relative py-12 border-t border-zinc-800">
      <div className="absolute inset-0 bg-[#0a0a0a]" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-6xl mx-auto px-6"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="text-xl font-bold tracking-tight">
              <span className="text-white">NTERACTIVE</span>
              <span className="gradient-text ml-1">AI</span>
            </span>
            <p className="text-sm text-zinc-500 mt-1">
              Strategic AI Transformation Proposal
            </p>
          </div>

          <div className="flex items-center gap-8">
            <a href="#vision" className="text-sm text-zinc-500 hover:text-white transition-colors">
              Vision
            </a>
            <a href="#blueprint" className="text-sm text-zinc-500 hover:text-white transition-colors">
              Blueprint
            </a>
            <a href="#roadmap" className="text-sm text-zinc-500 hover:text-white transition-colors">
              Roadmap
            </a>
            <a href="#contact" className="text-sm text-zinc-500 hover:text-white transition-colors">
              Contact
            </a>
          </div>

          <p className="text-sm text-zinc-600">
            &copy; {new Date().getFullYear()} Francesca Tabor
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
