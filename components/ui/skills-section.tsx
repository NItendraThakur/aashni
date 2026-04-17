"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { resumeData } from "@/lib/resume-data";
import { FlaskConical, Eye, Atom, TestTube2, Cpu, ShieldCheck, Dna, MonitorSmartphone } from "lucide-react";

const skillGroups = [
  {
    label: "Chromatography",
    key: "chromatography",
    icon: FlaskConical,
    tier: "Expert",
    desc: "HPLC method dev & validation per ICH Q2(R1)",
  },
  {
    label: "Spectroscopy & Detection",
    key: "spectroscopy",
    icon: Eye,
    tier: "Expert",
    desc: "UV-Vis, fluorescence, western blot detection",
  },
  {
    label: "Particle Analysis",
    key: "particleAnalysis",
    icon: Atom,
    tier: "Advanced",
    desc: "Nanoparticle characterization, BBB delivery models",
  },
  {
    label: "Assay Techniques",
    key: "assays",
    icon: TestTube2,
    tier: "Advanced",
    desc: "Protein binding, permeability & PK assays",
  },
  {
    label: "Molecular Modeling",
    key: "molecular",
    icon: Cpu,
    tier: "Advanced",
    desc: "Docking studies, protein-ligand interaction analysis",
  },
  {
    label: "Regulatory & Quality",
    key: "regulatory",
    icon: ShieldCheck,
    tier: "Expert",
    desc: "cGMP, GDP, SOPs, CAPA, FDA audit readiness",
  },
  {
    label: "Biology Techniques",
    key: "biology",
    icon: Dna,
    tier: "Proficient",
    desc: "iPSC differentiation, molecular biology methods",
  },
  {
    label: "Software & Data",
    key: "software",
    icon: MonitorSmartphone,
    tier: "Advanced",
    desc: "Statistical analysis, ELN documentation",
  },
];

const tierConfig: Record<string, { label: string; bar: number; color: string }> = {
  Expert:    { label: "Expert",    bar: 95, color: "bg-blue-500" },
  Advanced:  { label: "Advanced",  bar: 78, color: "bg-blue-400" },
  Proficient:{ label: "Proficient",bar: 62, color: "bg-blue-300/70" },
};

export function SkillsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [active, setActive] = useState<string | null>(null);
  const { skills } = resumeData;

  return (
    <section id="skills" className="relative py-24 px-4 overflow-hidden" ref={ref}>
      <div className="absolute right-0 top-1/3 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-blue-400 text-xs font-bold tracking-widest uppercase">Technical Expertise</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-2">Skills</h2>
          <p className="text-slate-500 mt-3 text-sm">Hover a category to explore the full toolkit</p>
        </motion.div>

        {/* 8-card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skillGroups.map((group, i) => {
            const Icon = group.icon;
            const tier = tierConfig[group.tier];
            const groupSkills = skills[group.key as keyof typeof skills] as string[];
            const isActive = active === group.key;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.06, duration: 0.45 }}
                onMouseEnter={() => setActive(group.key)}
                onMouseLeave={() => setActive(null)}
                onClick={() => setActive(isActive ? null : group.key)}
                className={`relative rounded-2xl p-5 cursor-pointer border transition-all duration-300 ${
                  isActive
                    ? "bg-blue-950/40 border-blue-500/50 shadow-lg shadow-blue-950/30"
                    : "bg-slate-900/50 border-slate-800/50 hover:border-blue-800/40"
                }`}
              >
                {/* Icon + tier */}
                <div className="flex items-start justify-between mb-3">
                  <div className={`h-9 w-9 rounded-xl flex items-center justify-center transition-all ${isActive ? "bg-blue-600/30" : "bg-slate-800"}`}>
                    <Icon size={16} className={isActive ? "text-blue-300" : "text-slate-400"} />
                  </div>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${
                    group.tier === "Expert"
                      ? "text-blue-300 bg-blue-950/60 border-blue-700/40"
                      : group.tier === "Advanced"
                      ? "text-blue-400/80 bg-blue-950/40 border-blue-800/30"
                      : "text-slate-500 bg-slate-900 border-slate-700/40"
                  }`}>
                    {group.tier}
                  </span>
                </div>

                {/* Label */}
                <h3 className={`font-bold text-sm mb-1 transition-colors ${isActive ? "text-white" : "text-slate-300"}`}>
                  {group.label}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">{group.desc}</p>

                {/* Proficiency bar */}
                <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${tier.color}`}
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${tier.bar}%` } : {}}
                    transition={{ delay: 0.3 + i * 0.06, duration: 0.8, ease: "easeOut" }}
                  />
                </div>

                {/* Expanded skill chips */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden mt-3"
                    >
                      <div className="flex flex-wrap gap-1.5 pt-1 border-t border-blue-900/30">
                        {groupSkills.map((skill, j) => (
                          <span
                            key={j}
                            className="text-xs px-2 py-0.5 rounded-md bg-blue-950/60 text-blue-300 border border-blue-800/30"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Top Skills banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.55 }}
          className="mt-6 rounded-2xl bg-gradient-to-r from-blue-950/40 to-slate-900/60 border border-blue-900/30 p-5"
        >
          <p className="text-xs font-bold tracking-widest text-slate-500 uppercase mb-3">LinkedIn Top Skills</p>
          <div className="flex flex-wrap gap-2">
            {skills.topSkills.map((s, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-full text-sm font-semibold bg-blue-600/20 text-blue-300 border border-blue-500/30"
              >
                {s}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

