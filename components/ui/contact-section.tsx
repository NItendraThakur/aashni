"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, ExternalLink, MapPin, ArrowUpRight, Send, CheckCircle } from "lucide-react";
import { resumeData } from "@/lib/resume-data";

export function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { basics } = resumeData;

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    // Simulate submission — replace with real API call
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  };

  return (
    <section id="contact" className="relative py-24 px-4 section-alt" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/8 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <span className="text-blue-400 text-xs font-bold tracking-widest uppercase">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-2">Let&apos;s Connect</h2>
          <p className="text-slate-400 mt-3 max-w-xl mx-auto leading-relaxed">
            Seeking full-time roles in Analytical Development &amp; Research. If you&apos;re hiring or know someone who is — reach out.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact form — wider col */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3 rounded-2xl border border-slate-800/60 bg-slate-900/50 p-6 sm:p-8"
          >
            {status === "sent" ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center gap-4">
                <CheckCircle size={48} className="text-green-400" />
                <h3 className="text-xl font-bold text-white">Message Sent!</h3>
                <p className="text-slate-400 text-sm">Thank you for reaching out. I&apos;ll get back to you soon.</p>
                <button
                  onClick={() => { setStatus("idle"); setForm({ name: "", email: "", message: "" }); }}
                  className="mt-2 text-sm text-blue-400 hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-white font-bold text-lg mb-5">Send a Message</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide block mb-1.5">Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full rounded-xl bg-slate-800/60 border border-slate-700/50 text-white placeholder-slate-600 px-4 py-3 text-sm focus:outline-none focus:border-blue-500/60 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide block mb-1.5">Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full rounded-xl bg-slate-800/60 border border-slate-700/50 text-white placeholder-slate-600 px-4 py-3 text-sm focus:outline-none focus:border-blue-500/60 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide block mb-1.5">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about the opportunity..."
                    className="w-full rounded-xl bg-slate-800/60 border border-slate-700/50 text-white placeholder-slate-600 px-4 py-3 text-sm focus:outline-none focus:border-blue-500/60 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white font-semibold transition-all"
                >
                  {status === "sending" ? (
                    <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Send size={16} />
                  )}
                  {status === "sending" ? "Sending…" : "Send Message"}
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact info sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            <a
              href={`mailto:${basics.email}`}
              className="flex items-center gap-4 rounded-2xl border border-slate-800/60 bg-slate-900/50 p-5 hover:border-blue-500/40 transition-all group"
            >
              <div className="h-11 w-11 rounded-xl bg-blue-600/20 flex items-center justify-center group-hover:bg-blue-600/30 transition-all flex-shrink-0">
                <Mail size={20} className="text-blue-400" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold mb-0.5">Email</p>
                <p className="text-white text-sm font-medium truncate">{basics.email}</p>
              </div>
            </a>

            <a
              href={basics.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-slate-800/60 bg-slate-900/50 p-5 hover:border-blue-500/40 transition-all group"
            >
              <div className="h-11 w-11 rounded-xl bg-blue-600/20 flex items-center justify-center group-hover:bg-blue-600/30 transition-all flex-shrink-0">
                <ExternalLink size={20} className="text-blue-400" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold mb-0.5">LinkedIn</p>
                <p className="text-white text-sm font-medium flex items-center gap-1">
                  View Profile <ArrowUpRight size={12} className="text-slate-500" />
                </p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-slate-800/60 bg-slate-900/50 p-5">
              <div className="h-11 w-11 rounded-xl bg-blue-600/20 flex items-center justify-center flex-shrink-0">
                <MapPin size={20} className="text-blue-400" />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold mb-0.5">Location</p>
                <p className="text-white text-sm font-medium">{basics.location}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-green-500/20 bg-green-950/20 p-5">
              <div className="flex items-center gap-2 mb-1">
                <span className="h-2 w-2 rounded-full bg-green-400 pulse-glow" />
                <span className="text-green-400 text-xs font-bold uppercase tracking-wide">Open to Work</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                Actively seeking roles in Analytical Development &amp; Research. Available immediately.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="divider-line mb-6" />
          <p className="text-slate-600 text-sm">© 2025 Aashni Khurana · Research Scientist · Analytical Chemist</p>
        </motion.div>
      </div>
    </section>
  );
}
