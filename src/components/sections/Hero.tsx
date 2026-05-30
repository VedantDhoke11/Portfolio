"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, Terminal, Cpu, Code, Database, Eye } from "lucide-react";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // Floating background elements
  const floatingSymbols = [
    { icon: <Code className="w-5 h-5" />, x: "15%", y: "20%", delay: 0 },
    { icon: <Cpu className="w-6 h-6" />, x: "80%", y: "15%", delay: 2 },
    { icon: <Database className="w-5 h-5" />, x: "75%", y: "70%", delay: 4 },
    { icon: <Eye className="w-5 h-5" />, x: "10%", y: "75%", delay: 1.5 },
  ];

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-slate-950 grid-bg"
    >
      {/* Background Radial Spotlights (Vercel / Stripe Style) */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-emerald-500/10 blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] rounded-full bg-violet-600/10 blur-[150px] animate-pulse-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-slate-900/50 blur-[100px] pointer-events-none" />

      {/* Floating Developer Symbols in Background */}
      {floatingSymbols.map((item, idx) => (
        <motion.div
          key={idx}
          style={{ position: "absolute", left: item.x, top: item.y }}
          animate={{
            y: [0, -15, 0],
            opacity: [0.15, 0.4, 0.15],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            delay: item.delay,
            ease: "easeInOut",
          }}
          className="text-emerald-500/40 hidden sm:block pointer-events-none select-none"
        >
          {item.icon}
        </motion.div>
      ))}

      <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
        {/* Top Tagline Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-emerald-400 text-xs font-semibold tracking-wide uppercase mb-8 shadow-inner"
        >
          <Terminal className="w-4 h-4 text-emerald-400" />
          <span>Available for Internships & Roles</span>
        </motion.div>

        {/* Name Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6"
        >
          <span className="text-white">Vedant </span>
          <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-indigo-400 bg-clip-text text-transparent">
            Dhoke
          </span>
        </motion.h1>

        {/* Dynamic Titles */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg sm:text-2xl font-semibold text-slate-300 mb-6 tracking-wide"
        >
          AI Engineer <span className="text-emerald-500">|</span> Software Engineer <span className="text-violet-500">|</span> Full Stack Developer
        </motion.p>

        {/* Detailed Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-slate-400 text-sm sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed font-light"
        >
          Building intelligent, high-performance applications leveraging RAG, OCR, LLM Integration, 
          and modern full-stack web architectures. Focused on developing production-ready solutions.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollToSection("projects")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold bg-emerald-500 hover:bg-emerald-600 text-slate-950 transition-all duration-300 shadow-lg shadow-emerald-500/20 active:scale-98 cursor-pointer group"
          >
            View Projects
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>

          <a
            href="/Vedant_Dhoke_Resume.txt"
            download="Vedant_Dhoke_Resume.txt"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 transition-all duration-300 active:scale-98 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>

          <button
            onClick={() => scrollToSection("contact")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold bg-transparent hover:bg-white/5 text-slate-300 hover:text-white transition-all duration-300 cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            Contact Me
          </button>
        </motion.div>
      </div>

      {/* Decorative Wave bottom separator */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
    </section>
  );
}
