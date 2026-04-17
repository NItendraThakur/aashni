"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronDown, MapPin, Calendar, Trophy } from "lucide-react";
import { resumeData } from "@/lib/resume-data";

export function ExperienceSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const { experience } = resumeData;

  return (
    <section id="experience" className="relative py-24 px-4" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-blue-400 text-xs font-bold tracking-widest uppercase mb-3 text-center"
        >
          Career Timeline
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-black text-white mb-14 text-center"
        >
          Experience
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-blue-600 via-blue-900/50 to-transparent hidden md:block" />

          <div className="space-y-4">
            {experience.map((job, i) => {
              const isOpen = openIdx === i;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.08 }}
                >
                  {/* Timeline dot */}
                  <div className="hidden md:block absolute left-4 w-4 h-4 rounded-full border-2 border-blue-500 bg-black mt-5" style={{ zIndex: 1 }} />

                  <div className="md:ml-16">
                    <button
                      onClick={() => setOpenIdx(isOpen ? null : i)}
                      className={`w-full text-left glass rounded-2xl p-5 transition-all hover:border-blue-500/40 ${
                        isOpen ? "border-blue-500/40 glow-blue" : ""
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h3 className="text-white font-bold text-lg">{job.role}</h3>
                          </div>
                          <p className="text-blue-400 font-semibold text-sm mb-2">{job.company}</p>
                          <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                            <span className="flex items-center gap-1">
                              <Calendar size={12} />
                              {job.dates} · {job.duration}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin size={12} />
                              {job.location}
                            </span>
                          </div>
                        </div>
                        <ChevronDown
                          size={18}
                          className={`text-blue-400 flex-shrink-0 mt-1 transition-transform ${isOpen ? "rotate-180" : ""}`}
                        />
                      </div>

                      {/* Highlight chips */}
                      <div className="flex flex-wrap gap-2 mt-3">
                        {job.highlights.map((h, j) => (
                          <span
                            key={j}
                            className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-950/60 text-blue-300 text-xs border border-blue-800/40"
                          >
                            <Trophy size={10} />
                            {h}
                          </span>
                        ))}
                      </div>
                    </button>

                    {/* Expanded bullets */}
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <ul className="glass rounded-2xl rounded-t-none border-t-0 p-5 pt-4 space-y-3">
                            {job.bullets.map((bullet, j) => (
                              <motion.li
                                key={j}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: j * 0.04 }}
                                className="flex gap-3 text-sm text-slate-300 leading-relaxed"
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-blue-500 flex-shrink-0 mt-2" />
                                {bullet}
                              </motion.li>
                            ))}
                          </ul>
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
