"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, Star, TrendingUp, GraduationCap, Award } from "lucide-react";
import { resumeData } from "@/lib/resume-data";

const typeConfig: Record<string, { icon: typeof Trophy; color: string; bg: string; border: string }> = {
  award:      { icon: Trophy,       color: "text-yellow-300", bg: "bg-yellow-500/10", border: "border-yellow-500/30" },
  scholarship:{ icon: GraduationCap,color: "text-purple-300", bg: "bg-purple-500/10", border: "border-purple-500/20" },
  metric:     { icon: TrendingUp,   color: "text-blue-300",   bg: "bg-blue-500/10",   border: "border-blue-500/20" },
};

export function AchievementsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { achievements, certifications } = resumeData;

  const topAward = achievements.find((a) => a.type === "award");
  const rest = achievements.filter((a) => a !== topAward);

  return (
    <section id="achievements" className="relative py-24 px-4 section-alt" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/8 to-transparent pointer-events-none" />

      <div className="relative max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="text-blue-400 text-xs font-bold tracking-widest uppercase">Honors & Results</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-2">Achievements</h2>
        </motion.div>

        {/* Dominant Trophy Card — 1st Place */}
        {topAward && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="relative mb-8 rounded-3xl overflow-hidden border border-yellow-500/30 bg-gradient-to-br from-yellow-950/40 via-slate-900/80 to-blue-950/40"
          >
            {/* Shimmer overlay */}
            <div className="absolute inset-0 shimmer pointer-events-none" />

            {/* Decorative background trophy */}
            <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-5">
              <Trophy size={160} className="text-yellow-300" />
            </div>

            <div className="relative z-10 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              {/* Trophy icon */}
              <div className="flex-shrink-0 h-20 w-20 rounded-2xl bg-gradient-to-br from-yellow-500/30 to-yellow-700/20 border border-yellow-500/40 flex items-center justify-center shadow-lg shadow-yellow-950/30">
                <Award size={40} className="text-yellow-300" />
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-xs font-bold tracking-widest uppercase text-yellow-400/80 bg-yellow-500/10 border border-yellow-500/20 px-3 py-1 rounded-full">
                    1st Place · Texas Academy of Science
                  </span>
                  <span className="text-xs text-slate-500 font-mono">{topAward.year}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white mb-2">{topAward.title}</h3>
                <p className="text-slate-400 leading-relaxed max-w-xl">{topAward.context}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Remaining achievement cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {rest.map((item, i) => {
            const cfg = typeConfig[item.type] ?? typeConfig.metric;
            const Icon = cfg.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ delay: 0.15 + i * 0.07, duration: 0.45 }}
                whileHover={{ scale: 1.03, y: -3 }}
                className={`rounded-2xl p-5 border ${cfg.bg} ${cfg.border} cursor-default transition-all`}
              >
                <div className={`inline-flex h-9 w-9 rounded-xl items-center justify-center mb-3 ${cfg.bg} border ${cfg.border}`}>
                  <Icon size={17} className={cfg.color} />
                </div>
                <h3 className={`font-bold text-sm mb-1.5 ${cfg.color} leading-snug`}>{item.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{item.context}</p>
                {item.year && <p className="text-slate-700 text-xs mt-2 font-mono">{item.year}</p>}
              </motion.div>
            );
          })}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.55 }}
          className="rounded-2xl bg-slate-900/50 border border-slate-800/60 p-5"
        >
          <p className="text-slate-500 text-xs font-bold tracking-widest uppercase mb-3">Certifications</p>
          <div className="flex flex-wrap gap-2">
            {certifications.map((cert, i) => (
              <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-950/40 text-blue-300 text-xs font-medium border border-blue-800/30">
                <Star size={10} className="text-blue-400" />
                {cert.name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
