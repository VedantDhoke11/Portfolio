"use client";

import { motion } from "framer-motion";
import { Cpu, Eye, Layout, GraduationCap, Code } from "lucide-react";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  const focusAreas = [
    {
      icon: <Cpu className="w-6 h-6 text-emerald-400" />,
      title: "AI Engineering & LLMs",
      description: "Building production-grade Retrieval-Augmented Generation (RAG) pipelines, integrating state-of-the-art LLMs, and implementing semantic retrieval systems.",
    },
    {
      icon: <Eye className="w-6 h-6 text-violet-400" />,
      title: "Document Intelligence",
      description: "Developing advanced OCR systems and intelligence workflows to process, extract, and clean structured content from unstructured formats like scans and reports.",
    },
    {
      icon: <Layout className="w-6 h-6 text-blue-400" />,
      title: "Full-Stack Applications",
      description: "Combining fast Next.js frontends with robust Python/Flask and Supabase backends to deliver secure, responsive, and data-driven RESTful systems.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 rounded-full bg-emerald-500/5 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          {/* Left Column: Title & Text */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div variants={itemVariants} className="space-y-2">
              <span className="text-emerald-400 font-semibold tracking-wider text-xs uppercase">About Me</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Engineering the Future of AI Applications
              </h2>
            </motion.div>

            <motion.p variants={itemVariants} className="text-slate-400 leading-relaxed font-light">
              I am a final-year **Artificial Intelligence & Data Science** student at Mumbai University with a deep passion for building software systems that make AI useful.
            </motion.p>
            
            <motion.p variants={itemVariants} className="text-slate-400 leading-relaxed font-light">
              My engineering experience ranges from building custom OCR extraction APIs in clinical settings, to creating personalized matching engines using high-dimensional vector embeddings. I enjoy working at the intersection of AI modeling and modern web architectures.
            </motion.p>

            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 pt-4">
              <div className="glass-panel p-4 rounded-xl border border-white/5">
                <GraduationCap className="w-5 h-5 text-emerald-400 mb-2" />
                <div className="text-xs text-slate-400">Education</div>
                <div className="text-sm font-semibold text-white">B.E. AI & DS (2027)</div>
              </div>
              <div className="glass-panel p-4 rounded-xl border border-white/5">
                <Code className="w-5 h-5 text-violet-400 mb-2" />
                <div className="text-xs text-slate-400">Current CGPA</div>
                <div className="text-sm font-semibold text-white">8.04 / 10</div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Focus Areas */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="text-xl font-semibold text-white">My Core Focus Areas</h3>
              <p className="text-sm text-slate-400 font-light">
                Here are the core areas of software and AI engineering where I spend most of my time coding and research:
              </p>
            </motion.div>

            <div className="space-y-4">
              {focusAreas.map((area, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="glass-panel glass-panel-hover p-6 rounded-2xl border border-white/5 flex gap-5 items-start"
                >
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 shrink-0">
                    {area.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-semibold text-white text-base">{area.title}</h4>
                    <p className="text-sm text-slate-400 leading-relaxed font-light">{area.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
