"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { resumeData } from "@/lib/resume-data";

const skillGroups = [
  { label: "Chromatography", key: "chromatography", color: "blue" },
  { label: "Spectroscopy & Detection", key: "spectroscopy", color: "cyan" },
  { label: "Particle Analysis", key: "particleAnalysis", color: "violet" },
  { label: "Assay Techniques", key: "assays", color: "indigo" },
  { label: "Molecular Modeling", key: "molecular", color: "purple" },
  { label: "Regulatory & Quality", key: "regulatory", color: "blue" },
  { label: "Biology Techniques", key: "biology", color: "teal" },
  { label: "Software & Tools", key: "software", color: "sky" },
];

const colorMap: Record<string, string> = {
  blue: "bg-blue-950/50 text-blue-300 border-blue-800/40",
  cyan: "bg-cyan-950/50 text-cyan-300 border-cyan-800/40",
  violet: "bg-violet-950/50 text-violet-300 border-violet-800/40",
  indigo: "bg-indigo-950/50 text-indigo-300 border-indigo-800/40",
  purple: "bg-purple-950/50 text-purple-300 border-purple-800/40",
  teal: "bg-teal-950/50 text-teal-300 border-teal-800/40",
  sky: "bg-sky-950/50 text-sky-300 border-sky-800/40",
};

export function SkillsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { skills } = resumeData;

  return (
    <section id="skills" className="relative py-24 px-4" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-blue-400 text-xs font-bold tracking-widest uppercase mb-3 text-center"
        >
          Technical Expertise
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-black text-white mb-14 text-center"
        >
          Skills
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group, i) => {
            const groupSkills = skills[group.key as keyof typeof skills] as string[];
            const chipClass = colorMap[group.color] ?? colorMap.blue;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.07 }}
                className="glass rounded-2xl p-6"
              >
                <h3 className="text-white font-bold text-sm mb-4 tracking-wide uppercase opacity-80">{group.label}</h3>
                <div className="flex flex-wrap gap-2">
                  {groupSkills.map((skill, j) => (
                    <motion.span
                      key={j}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={inView ? { scale: 1, opacity: 1 } : {}}
                      transition={{ delay: i * 0.07 + j * 0.04 }}
                      whileHover={{ scale: 1.06 }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${chipClass} cursor-default transition-transform`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Top Skills Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-8 glass rounded-2xl p-5 border-blue-500/20"
        >
          <p className="text-slate-500 text-xs font-bold tracking-widest uppercase mb-3">LinkedIn Top Skills</p>
          <div className="flex flex-wrap gap-3">
            {skills.topSkills.map((s, i) => (
              <span key={i} className="px-4 py-2 rounded-full bg-blue-600/20 text-blue-300 text-sm font-semibold border border-blue-500/30">
                {s}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
