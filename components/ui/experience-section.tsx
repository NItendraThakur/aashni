"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronDown, MapPin, Calendar, Zap, Building2 } from "lucide-react";
import { resumeData } from "@/lib/resume-data";

const companyColors = [
  "from-blue-600 to-cyan-500",
  "from-blue-700 to-blue-500",
  "from-indigo-600 to-blue-500",
  "from-violet-600 to-blue-600",
  "from-blue-800 to-indigo-600",
  "from-slate-600 to-blue-700",
];

export function ExperienceSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const { experience } = resumeData;

  return (
    <section id="experience" className="relative py-24 px-4 overflow-hidden" ref={ref}>
      {/* Background accent */}
      <div className="absolute left-0 top-1/4 w-64 h-64 bg-blue-600/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-blue-400 text-xs font-bold tracking-widest uppercase">Career Timeline</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-2">Experience</h2>
          <p className="text-slate-500 mt-3 text-sm">4+ years across pharma QC, academic research & nanoparticle therapeutics</p>
        </motion.div>

        {/* Timeline container */}
        <div className="relative">
          {/* Animated vertical line */}
          <motion.div
            className="absolute left-[19px] sm:left-[23px] top-0 bottom-0 w-px origin-top"
            style={{ background: "linear-gradient(to bottom, #2563eb, #1e3a5f44, transparent)" }}
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
          />

          <div className="space-y-6">
            {experience.map((job, i) => {
              const isOpen = openIdx === i;
              const gradClass = companyColors[i % companyColors.length];

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.15 + i * 0.1, duration: 0.5 }}
                  className="flex gap-4 sm:gap-6"
                >
                  {/* Timeline node */}
                  <div className="flex flex-col items-center flex-shrink-0">
                    <motion.div
                      className={`relative z-10 h-10 w-10 rounded-xl bg-gradient-to-br ${gradClass} flex items-center justify-center shadow-lg`}
                      whileHover={{ scale: 1.1 }}
                    >
                      <Building2 size={16} className="text-white" />
                    </motion.div>
                  </div>

                  {/* Card */}
                  <div className="flex-1 min-w-0 pb-2">
                    {/* Header button */}
                    <button
                      onClick={() => setOpenIdx(isOpen ? null : i)}
                      className={`w-full text-left rounded-2xl p-4 sm:p-5 transition-all duration-300 border ${
                        isOpen
                          ? "bg-blue-950/30 border-blue-500/40 shadow-lg shadow-blue-950/20"
                          : "bg-slate-900/50 border-slate-800/60 hover:border-blue-800/50 hover:bg-slate-900/80"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          {/* Role */}
                          <h3 className="text-white font-bold text-base sm:text-lg leading-tight mb-0.5">
                            {job.role}
                          </h3>
                          {/* Company */}
                          <p className={`text-sm font-semibold bg-gradient-to-r ${gradClass} bg-clip-text text-transparent mb-2`}>
                            {job.company}
                          </p>
                          {/* Meta */}
                          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                            <span className="flex items-center gap-1">
                              <Calendar size={10} />
                              {job.dates}
                            </span>
                            <span className="text-slate-600">·</span>
                            <span className="flex items-center gap-1">
                              <MapPin size={10} />
                              {job.location}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 flex-shrink-0 mt-1">
                          <span className="hidden sm:block text-xs text-slate-600 font-mono">{job.duration}</span>
                          <div className={`h-7 w-7 rounded-lg flex items-center justify-center transition-all ${isOpen ? "bg-blue-600/30" : "bg-slate-800"}`}>
                            <ChevronDown
                              size={14}
                              className={`text-blue-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Highlight chips */}
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {job.highlights.map((h, j) => (
                          <span
                            key={j}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-blue-950/60 text-blue-300 border border-blue-800/30"
                          >
                            <Zap size={9} />
                            {h}
                          </span>
                        ))}
                      </div>
                    </button>

                    {/* Expandable bullets */}
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="mt-1 rounded-2xl rounded-t-none border border-t-0 border-blue-900/30 bg-slate-950/60 px-4 sm:px-5 py-4">
                            <ul className="space-y-2.5">
                              {job.bullets.map((bullet, j) => (
                                <motion.li
                                  key={j}
                                  initial={{ opacity: 0, x: -8 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: j * 0.035 }}
                                  className="flex gap-3 text-sm text-slate-400 leading-relaxed"
                                >
                                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500/70 flex-shrink-0 mt-[7px]" />
                                  <span>{bullet}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
