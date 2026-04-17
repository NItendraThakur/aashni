"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, ExternalLink, MapPin, ArrowUpRight } from "lucide-react";
import { resumeData } from "@/lib/resume-data";

export function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { basics } = resumeData;

  return (
    <section id="contact" className="relative py-24 px-4" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-black via-blue-950/10 to-black pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-3xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-blue-400 text-xs font-bold tracking-widest uppercase mb-3"
        >
          Get In Touch
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-black text-white mb-4"
        >
          Let&apos;s Connect
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="text-slate-400 text-lg mb-12 leading-relaxed"
        >
          Currently seeking full-time roles in Analytical Development and Research. If
          you&apos;re hiring or know someone who is, I&apos;d love to connect.
        </motion.p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <motion.a
            href={`mailto:${basics.email}`}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.04, y: -2 }}
            className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-lg transition-all glow-blue"
          >
            <Mail size={20} />
            {basics.email}
          </motion.a>

          <motion.a
            href={basics.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.04, y: -2 }}
            className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl glass text-blue-400 font-semibold text-lg transition-all hover:border-blue-500/50"
          >
            <ExternalLink size={20} />
            LinkedIn
            <ArrowUpRight size={16} className="opacity-60" />
          </motion.a>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="flex items-center justify-center gap-2 text-slate-500 text-sm"
        >
          <MapPin size={14} />
          {basics.location}
        </motion.p>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.6 }}
        className="mt-20 text-center"
      >
        <div className="h-px bg-gradient-to-r from-transparent via-blue-900/50 to-transparent mb-8" />
        <p className="text-slate-600 text-sm">
          © 2025 Aashni Khurana · Research Scientist · Analytical Chemist
        </p>
      </motion.div>
    </section>
  );
}
