"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const duration = 1600;
    const raf = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min((elapsed / duration) * 100, 100);
      setProgress(pct);
      if (pct < 100) requestAnimationFrame(raf);
      else setTimeout(onComplete, 200);
    };
    requestAnimationFrame(raf);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      {/* Mesh background */}
      <div className="absolute inset-0 mesh-bg opacity-30" />

      {/* Monogram */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
        className="relative mb-10"
      >
        <div className="relative h-24 w-24 rounded-2xl border border-blue-500/40 bg-gradient-to-br from-blue-600/20 to-blue-900/20 backdrop-blur flex items-center justify-center glow-blue">
          <span
            className="gradient-text font-black tracking-tight"
            style={{ fontSize: "2.5rem", lineHeight: 1 }}
          >
            AK
          </span>
        </div>
        <motion.div
          className="absolute inset-0 rounded-2xl border border-blue-500/60"
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

      {/* Name */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-2 text-lg font-semibold tracking-widest text-blue-400 uppercase"
      >
        Aashni Khurana
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mb-12 text-sm text-slate-500 tracking-wide"
      >
        Research Scientist · Analytical Chemist
      </motion.p>

      {/* Progress bar */}
      <div className="w-48 h-px bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>
    </motion.div>
  );
}
