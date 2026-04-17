"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const sections = ["Hero", "About", "Impact", "Experience", "Skills", "Education", "Contact"];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Hero");
  const { scrollYProgress } = useScroll();
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const handler = () => {
      const ids = sections.map((s) => s.toLowerCase());
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActive(id.charAt(0).toUpperCase() + id.slice(1));
          break;
        }
      }
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 h-0.5 bg-gradient-to-r from-blue-600 to-blue-400 z-50"
        style={{ width }}
      />

      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="fixed top-1 left-0 right-0 z-40 flex justify-center px-4"
      >
        <div className="glass rounded-2xl px-6 py-3 flex items-center gap-6 max-w-3xl w-full">
          {/* Logo */}
          <button onClick={() => scrollTo("hero")} className="mr-auto">
            <span className="gradient-text font-black text-lg">AK</span>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex gap-1">
            {sections.map((s) => (
              <button
                key={s}
                onClick={() => scrollTo(s)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  active === s
                    ? "bg-blue-600/20 text-blue-400"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-slate-400 hover:text-white"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed top-20 left-4 right-4 z-40 glass rounded-2xl p-4 flex flex-col gap-2"
        >
          {sections.map((s) => (
            <button
              key={s}
              onClick={() => scrollTo(s)}
              className="text-left px-4 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-blue-600/20 transition-all"
            >
              {s}
            </button>
          ))}
        </motion.div>
      )}
    </>
  );
}
