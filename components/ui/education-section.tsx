"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Calendar, FlaskConical, Award } from "lucide-react";
import { resumeData } from "@/lib/resume-data";

const degreeIcons = [FlaskConical, GraduationCap, GraduationCap, GraduationCap];
const degreeColors = [
  "from-blue-600 to-cyan-500",
  "from-indigo-600 to-blue-500",
  "from-slate-600 to-slate-500",
  "from-slate-700 to-slate-600",
];

export function EducationSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { education } = resumeData;

  return (
    <section id="education" className="relative py-24 px-4 overflow-hidden" ref={ref}>
      <div className="absolute left-1/2 top-0 w-96 h-96 bg-blue-600/5 rounded-full blur-[100px] -translate-x-1/2 pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-blue-400 text-xs font-bold tracking-widest uppercase">Academic Background</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-2">Education</h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical rail — visible at all sizes */}
          <motion.div
            className="absolute left-5 top-2 bottom-2 w-px origin-top"
            style={{ background: "linear-gradient(to bottom, #2563eb, #1d4ed844, transparent)" }}
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          />

          <div className="space-y-5">
            {education.map((edu, i) => {
              const Icon = degreeIcons[i] ?? GraduationCap;
              const grad = degreeColors[i] ?? degreeColors[1];
              const isMS = i === 0;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.12, duration: 0.5 }}
                  className="flex gap-4"
                >
                  {/* Node */}
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className={`relative z-10 h-11 w-11 rounded-xl bg-gradient-to-br ${grad} flex items-center justify-center shadow-md`}>
                      <Icon size={18} className="text-white" />
                    </div>
                  </div>

                  {/* Card */}
                  <div className={`flex-1 min-w-0 rounded-2xl border p-4 sm:p-5 transition-all ${
                    isMS
                      ? "bg-blue-950/30 border-blue-500/40"
                      : "bg-slate-900/50 border-slate-800/50"
                  }`}>
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                      <h3 className="text-white font-bold text-base sm:text-lg leading-tight">{edu.institution}</h3>
                      {isMS && (
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-600/20 text-blue-300 border border-blue-500/30 flex-shrink-0">
                          M.S. Thesis
                        </span>
                      )}
                    </div>
                    <p className={`text-sm font-semibold mb-1.5 bg-gradient-to-r ${grad} bg-clip-text text-transparent`}>
                      {edu.degree}
                    </p>
                    <p className="text-slate-500 text-xs flex items-center gap-1.5">
                      <Calendar size={10} />
                      {edu.dates}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Thesis spotlight card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="mt-10 relative rounded-2xl overflow-hidden border border-blue-500/30 bg-gradient-to-br from-blue-950/40 to-slate-900/70 p-6 sm:p-8"
        >
          {/* Decorative bg */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-5">
            <FlaskConical size={120} className="text-blue-400" />
          </div>
          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <p className="text-blue-400 text-xs font-bold tracking-widest uppercase">M.S. Thesis Research</p>
              <span className="flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-300 border border-yellow-500/20">
                <Award size={10} />
                Welch Foundation 2024
              </span>
            </div>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Delivered a fully validated{" "}
              <span className="text-blue-300 font-semibold">HPLC-UV and LC-MS method suite</span>{" "}
              for a federally funded cyanide antidote program. Analyzed{" "}
              <span className="text-white font-bold">150+ complex samples</span>, optimized
              gradients from scratch, and trained{" "}
              <span className="text-white font-bold">100+ scientists</span> on the analytical platform.
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              {["Cyanide Antidote Program", "ICH Q2(R1) Validation", "Pharmacokinetic Modeling", "HPLC-UV & LC-MS"].map((tag, i) => (
                <span key={i} className="text-xs px-2.5 py-1 rounded-lg bg-blue-950/60 text-blue-300 border border-blue-800/40">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
