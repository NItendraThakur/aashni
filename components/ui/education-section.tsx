"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Calendar } from "lucide-react";
import { resumeData } from "@/lib/resume-data";

export function EducationSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { education } = resumeData;

  return (
    <section id="education" className="relative py-24 px-4" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-blue-400 text-xs font-bold tracking-widest uppercase mb-3 text-center"
        >
          Academic Background
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-black text-white mb-14 text-center"
        >
          Education
        </motion.h2>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-blue-600 to-transparent hidden md:block" />

          <div className="space-y-6">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="md:ml-16 relative"
              >
                <div className="hidden md:block absolute -left-10 top-5 w-4 h-4 rounded-full border-2 border-blue-500 bg-black" />
                <div className="glass rounded-2xl p-6 hover:border-blue-500/30 transition-all group">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-xl bg-blue-600/20 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600/30 transition-all">
                      <GraduationCap size={20} className="text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg">{edu.institution}</h3>
                      <p className="text-blue-400 text-sm font-semibold mb-1">{edu.degree}</p>
                      <p className="text-slate-500 text-xs flex items-center gap-1">
                        <Calendar size={11} />
                        {edu.dates}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Extra thesis note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-10 glass rounded-2xl p-6 border-blue-500/20"
        >
          <p className="text-slate-500 text-xs font-bold tracking-widest uppercase mb-3">M.S. Thesis Research</p>
          <p className="text-slate-300 text-sm leading-relaxed">
            Delivered a fully validated HPLC UV and LC-MS method suite for a federally funded cyanide antidote
            program. Analyzed 150+ complex samples, optimized gradients from scratch, and trained over 100
            scientists on the platform. Awarded the{" "}
            <span className="text-blue-400 font-semibold">Welch Foundation Research Scholarship (2024)</span>.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
