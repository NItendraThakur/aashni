"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Building2, Microscope, FlaskConical } from "lucide-react";
import { resumeData } from "@/lib/resume-data";

const quickFacts = [
  { icon: Building2, label: "Current", value: "UC San Diego Health" },
  { icon: MapPin, label: "Location", value: "San Diego, CA" },
  { icon: FlaskConical, label: "Expertise", value: "Analytical Chemistry" },
  { icon: Microscope, label: "Focus", value: "Drug Dev & Research" },
];

export function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { basics } = resumeData;

  return (
    <section id="about" className="relative py-20 px-4" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
          {/* Avatar column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex flex-col items-center gap-6"
          >
            <div className="relative">
              <div className="h-40 w-40 rounded-3xl bg-gradient-to-br from-blue-600/40 to-slate-900 border border-blue-500/30 flex items-center justify-center glow-blue float">
                <span className="gradient-text font-black text-5xl tracking-tight">AK</span>
              </div>
              <div className="absolute -bottom-3 -right-3 h-12 w-12 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                <span className="h-3 w-3 rounded-full bg-green-400 pulse-glow" />
              </div>
            </div>

            {/* Quick fact pills */}
            <div className="grid grid-cols-2 gap-2 w-full max-w-xs">
              {quickFacts.map((fact, i) => {
                const Icon = fact.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    className="rounded-xl bg-slate-900/60 border border-slate-800/50 p-3"
                  >
                    <Icon size={13} className="text-blue-400 mb-1" />
                    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">{fact.label}</p>
                    <p className="text-white text-xs font-semibold leading-tight mt-0.5">{fact.value}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Bio column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-3"
          >
            <span className="text-blue-400 text-xs font-bold tracking-widest uppercase">About Me</span>
            <h2 className="text-3xl md:text-4xl font-black text-white mt-2 mb-6">
              Turning Data Into<br />
              <span className="gradient-text">Drug Development Decisions</span>
            </h2>

            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>
                Over <span className="text-white font-semibold">4+ years</span>, I have worked across every stage
                of the analytical pipeline — from GMP batch release in a regulated pharma environment to federally
                funded method development to cutting-edge nanoparticle therapeutics research.
              </p>
              <p>
                I don&apos;t just run assays. I{" "}
                <span className="text-blue-300">build the methods</span>, validate them to ICH standards, qualify
                the instruments, and make sure the data holds up under scrutiny.
              </p>
              <p>
                Currently at <span className="text-white font-semibold">UC San Diego Health</span>, characterizing
                nanoparticle therapeutics in iPSC-derived neuronal models using NanoSight, Bradford assays, and
                molecular docking studies with AutoDock Vina and PyMOL.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-6">
              {["GMP/cGMP", "ICH Q2(R1)", "HPLC-UV/Vis", "LC-MS", "NanoSight", "AutoDock Vina"].map((tag, i) => (
                <span key={i} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-950/50 text-blue-300 border border-blue-800/40">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
