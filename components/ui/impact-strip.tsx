"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { FlaskConical, BarChart3, Users } from "lucide-react";
import { resumeData } from "@/lib/resume-data";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / 50;
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      setCount(Math.floor(start));
      if (start >= target) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const icons = [FlaskConical, BarChart3, Users];

export function ImpactStrip() {
  const { topImpact } = resumeData;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="impact" className="relative py-20 px-4" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-black via-blue-950/10 to-black" />

      <div className="relative max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center text-blue-400 text-xs font-bold tracking-widest uppercase mb-3"
        >
          Top 3 Impact
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center text-3xl md:text-4xl font-black text-white mb-12"
        >
          Measurable Results
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topImpact.map((item, i) => {
            const Icon = icons[i];
            const numericPart = parseInt(item.metric);
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="glass rounded-2xl p-8 text-center group cursor-default glow-blue hover:border-blue-500/40 transition-all"
              >
                <div className="mx-auto mb-4 h-14 w-14 rounded-xl bg-blue-600/20 flex items-center justify-center group-hover:bg-blue-600/30 transition-all">
                  <Icon size={26} className="text-blue-400" />
                </div>
                <div className="text-5xl font-black gradient-text mb-2">
                  <AnimatedCounter target={numericPart} suffix="+" />
                </div>
                <p className="text-white font-semibold text-lg mb-2">{item.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
