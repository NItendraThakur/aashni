"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { FlaskConical, BarChart3, Users, ShieldCheck } from "lucide-react";

const metrics = [
  {
    value: 50,
    suffix: "+",
    label: "Drug Batches",
    sub: "QC tested per week — zero delays",
    icon: FlaskConical,
    accent: "from-blue-600 to-cyan-500",
    glow: "rgba(37,99,235,0.25)",
  },
  {
    value: 150,
    suffix: "+",
    label: "Complex Samples",
    sub: "Analyzed for federally-funded PK program",
    icon: BarChart3,
    accent: "from-blue-500 to-blue-400",
    glow: "rgba(59,130,246,0.2)",
  },
  {
    value: 100,
    suffix: "+",
    label: "Scientists Trained",
    sub: "On HPLC platform & compliant documentation",
    icon: Users,
    accent: "from-indigo-600 to-blue-500",
    glow: "rgba(99,102,241,0.2)",
  },
  {
    value: 5,
    suffix: "+",
    label: "Analytical Platforms",
    sub: "HPLC, GC-FID, UV-Vis, RED, VTE qualified",
    icon: ShieldCheck,
    accent: "from-blue-700 to-indigo-500",
    glow: "rgba(67,56,202,0.2)",
  },
];

function Counter({ target, suffix, inView }: { target: number; suffix: string; inView: boolean }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const total = 50;
    const id = setInterval(() => {
      frame++;
      setVal(Math.round((frame / total) * target));
      if (frame >= total) clearInterval(id);
    }, 28);
    return () => clearInterval(id);
  }, [inView, target]);

  return <>{val}{suffix}</>;
}

export function ImpactStrip() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="impact" className="relative py-24 px-4 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/8 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <span className="text-blue-400 text-xs font-bold tracking-widest uppercase">By the Numbers</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-2">Measurable Impact</h2>
        </motion.div>

        {/* 4-card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {metrics.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 32, scale: 0.97 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ delay: i * 0.12, duration: 0.5, ease: "easeOut" }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="relative rounded-2xl border border-slate-800/70 bg-slate-900/60 p-6 overflow-hidden group cursor-default"
                style={{ boxShadow: inView ? `0 0 30px ${m.glow}` : "none" }}
              >
                {/* Gradient top bar */}
                <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${m.accent}`} />

                {/* Icon */}
                <div className={`inline-flex h-11 w-11 rounded-xl bg-gradient-to-br ${m.accent} items-center justify-center mb-4 shadow-lg`}>
                  <Icon size={20} className="text-white" />
                </div>

                {/* Number */}
                <div className={`text-5xl font-black bg-gradient-to-r ${m.accent} bg-clip-text text-transparent mb-1 tabular-nums`}>
                  <Counter target={m.value} suffix={m.suffix} inView={inView} />
                </div>

                {/* Label */}
                <p className="text-white font-bold text-base mb-1">{m.label}</p>
                <p className="text-slate-500 text-xs leading-relaxed">{m.sub}</p>

                {/* Hover glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${m.accent} opacity-0 group-hover:opacity-5 transition-opacity rounded-2xl`} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
