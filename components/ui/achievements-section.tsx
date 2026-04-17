"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, Star, TrendingUp, GraduationCap } from "lucide-react";
import { resumeData } from "@/lib/resume-data";

const typeConfig: Record<string, { icon: typeof Trophy; color: string; bg: string }> = {
  award: { icon: Trophy, color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/20" },
  scholarship: { icon: GraduationCap, color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20" },
  metric: { icon: TrendingUp, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
};

export function AchievementsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { achievements } = resumeData;

  return (
    <section id="achievements" className="relative py-24 px-4" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-black via-blue-950/5 to-black pointer-events-none" />

      <div className="relative max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-blue-400 text-xs font-bold tracking-widest uppercase mb-3 text-center"
        >
          Honors & Results
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-black text-white mb-14 text-center"
        >
          Achievements
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((item, i) => {
            const cfg = typeConfig[item.type] ?? typeConfig.metric;
            const Icon = cfg.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ delay: i * 0.07, duration: 0.5 }}
                whileHover={{ scale: 1.03, y: -4 }}
                className={`glass rounded-2xl p-6 border ${cfg.bg} cursor-default group transition-all`}
              >
                <div className={`inline-flex h-10 w-10 rounded-xl items-center justify-center mb-4 ${cfg.bg}`}>
                  <Icon size={20} className={cfg.color} />
                </div>
                <h3 className={`font-bold text-base mb-2 ${cfg.color}`}>{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.context}</p>
                {item.year && (
                  <p className="text-slate-600 text-xs mt-3 font-mono">{item.year}</p>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-12"
        >
          <p className="text-slate-500 text-xs font-bold tracking-widest uppercase mb-4 text-center">Certifications</p>
          <div className="flex flex-wrap justify-center gap-3">
            {resumeData.certifications.map((cert, i) => (
              <span key={i} className="flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-slate-300 border border-blue-900/30">
                <Star size={12} className="text-blue-400" />
                {cert.name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
