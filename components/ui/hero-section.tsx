"use client";

import { motion } from "framer-motion";
import { ArrowDown, Mail, ExternalLink, Download, Briefcase } from "lucide-react";
import { resumeData } from "@/lib/resume-data";

const allSkills = [
  "HPLC-UV/Vis", "LC-MS", "GC-FID", "NanoSight", "DLS", "Zeta Potential",
  "ICH Q2(R1)", "Bradford Assay", "Western Blot", "AutoDock Vina", "PyMOL",
  "cGMP", "iPSC Differentiation", "RED", "PAMPA", "GraphPad Prism",
  "HPLC-UV/Vis", "LC-MS", "GC-FID", "NanoSight", "DLS", "Zeta Potential",
  "ICH Q2(R1)", "Bradford Assay", "Western Blot", "AutoDock Vina", "PyMOL",
  "cGMP", "iPSC Differentiation", "RED", "PAMPA", "GraphPad Prism",
];

export function HeroSection() {
  const { basics } = resumeData;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20"
    >
      {/* Mesh background */}
      <div className="absolute inset-0 mesh-bg" />

      {/* Radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8"
        >
          <span className="h-2 w-2 rounded-full bg-green-400 pulse-glow" />
          <span className="text-sm text-green-400 font-medium">Open to Work</span>
          <span className="text-slate-500 text-sm">·</span>
          <span className="text-sm text-slate-400">Analytical Development & Research</span>
        </motion.div>

        {/* Monogram avatar */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="mx-auto mb-8 h-28 w-28 rounded-full border-2 border-blue-500/40 bg-gradient-to-br from-blue-600/30 to-slate-900 flex items-center justify-center glow-blue float"
        >
          <span className="gradient-text font-black text-3xl">AK</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-5xl md:text-7xl font-black tracking-tight mb-4"
        >
          <span className="text-white">Aashni </span>
          <span className="gradient-text">Khurana</span>
        </motion.h1>

        {/* Title */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-xl md:text-2xl text-blue-400 font-semibold mb-2 tracking-wide"
        >
          Research Scientist · {basics.currentOrg}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="text-slate-500 text-sm mb-8"
        >
          {basics.location}
        </motion.p>

        {/* Summary */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="max-w-2xl mx-auto text-slate-300 text-lg leading-relaxed mb-10"
        >
          I turn analytical data into drug development decisions. 4+ years across
          GMP batch release, federally funded method development, and cutting-edge
          nanoparticle therapeutics research.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          <button
            onClick={() => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" })}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all hover:shadow-lg hover:shadow-blue-600/30 active:scale-95"
          >
            <Briefcase size={18} />
            View Experience
          </button>
          <a
            href="/resume"
            className="flex items-center gap-2 px-6 py-3 rounded-xl glass text-slate-300 hover:text-white font-semibold transition-all hover:border-blue-500/50 active:scale-95"
          >
            <Download size={18} />
            Download Resume
          </a>
          <a
            href={basics.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-xl glass text-slate-400 hover:text-blue-400 transition-all"
          >
            <ExternalLink size={18} />
          </a>
          <a
            href={`mailto:${basics.email}`}
            className="flex items-center gap-2 px-5 py-3 rounded-xl glass text-slate-400 hover:text-blue-400 transition-all"
          >
            <Mail size={18} />
          </a>
        </motion.div>
      </div>

      {/* Skills marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="w-full overflow-hidden border-y border-blue-900/30 py-3 mb-0"
      >
        <div className="flex marquee-track gap-3 whitespace-nowrap">
          {allSkills.map((skill, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-blue-950/40 text-blue-300 border border-blue-800/30 flex-shrink-0"
            >
              <span className="h-1 w-1 rounded-full bg-blue-400" />
              {skill}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.2 },
          y: { delay: 1.5, duration: 1.8, repeat: Infinity },
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ArrowDown size={22} className="text-blue-500/60" />
      </motion.div>
    </section>
  );
}
