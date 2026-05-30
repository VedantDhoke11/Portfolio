"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Terminal, AlertCircle, ArrowUpRight, CheckCircle2 } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: "ai" | "security" | "all";
  tech: string[];
  description: string;
  highlights: string[];
  githubUrl: string;
  demoUrl?: string;
  mockType: "internship" | "sentinel";
}

const PROJECTS: Project[] = [
  {
    id: "internship-assistant",
    title: "AI Internship Assistant",
    category: "ai",
    tech: ["Next.js", "RAG", "Supabase", "Vector Embeddings", "PostgreSQL"],
    description: "An intelligent platform that aggregates 500+ listings from Internshala, LinkedIn, and Unstop, providing automated skill-gap analysis and RAG-based recommendations using high-dimensional vector representations.",
    highlights: [
      "Aggregated 500+ listings in a unified dashboard.",
      "RAG resume analysis for automated skill-gap detection.",
      "Custom vector matching logic to score and rank opportunities.",
      "Tailored recommendations based on application history and preferences."
    ],
    githubUrl: "https://github.com/VedantDhoke11/Internship_Assistant",
    demoUrl: "https://github.com/VedantDhoke11/Internship_Assistant",
    mockType: "internship"
  },
  {
    id: "sentinel",
    title: "Sentinel – AI Security Operations Center",
    category: "security",
    tech: ["Python", "Flask", "Twilio API", "Security Analytics", "Burp Suite"],
    description: "A real-time log-monitoring system processing 1,000+ security events per second, utilizing anomaly detection algorithms and multi-vector correlation models, with Twilio SMS integrations for active intrusion responses.",
    highlights: [
      "Real-time monitoring of 1,000+ events with anomaly scoring.",
      "SMS alerts for high-severity cyberattacks via Twilio integration.",
      "Interactive threat analytics and network IP triage dashboard.",
      "Validated against brute-force simulated attacks using Burp Suite."
    ],
    githubUrl: "https://github.com/VedantDhoke11",
    demoUrl: "https://github.com/VedantDhoke11",
    mockType: "sentinel"
  }
];

export default function Projects() {
  const [filter, setFilter] = useState<"all" | "ai" | "security">("all");

  const filteredProjects = PROJECTS.filter(
    (p) => filter === "all" || p.category === filter
  );

  // Mouse move listener to update custom CSS spotlight variables
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { currentTarget, clientX, clientY } = e;
    const rect = currentTarget.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    currentTarget.style.setProperty("--mouse-x", `${x}px`);
    currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section id="projects" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-1/4 left-10 w-96 h-96 rounded-full bg-emerald-500/5 blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-2">
            <span className="text-emerald-400 font-semibold tracking-wider text-xs uppercase">Portfolio Work</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Featured Projects</h2>
            <p className="text-slate-400 font-light max-w-lg text-sm">
              Showcasing full-stack engineering and intelligent application pipelines.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex items-center gap-1.5 p-1 glass-panel rounded-full border border-white/5 shrink-0 self-start md:self-auto">
            {(["all", "ai", "security"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer select-none ${
                  filter === cat
                    ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {cat === "all" ? "All Work" : cat === "ai" ? "AI / RAG" : "Security / Flask"}
              </button>
            ))}
          </div>
        </div>

        {/* Projects List */}
        <div className="space-y-16">
          <AnimatePresence mode="wait">
            {filteredProjects.map((p, idx) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                onMouseMove={handleMouseMove}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative"
              >
                {/* Visual Dashboard Mockup Card */}
                <div className="lg:col-span-6 w-full h-[320px] rounded-2xl glass-panel border border-white/5 overflow-hidden flex flex-col shadow-2xl relative group-hover:border-emerald-500/20 order-2 lg:order-1 transition-all duration-300">
                  
                  {/* Interactive Cursor Spotlight overlay */}
                  <div className="absolute inset-0 radial-glow opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0" />

                  {/* Browser Window Header */}
                  <div className="px-4 py-3 bg-slate-950 border-b border-white/5 flex items-center justify-between shrink-0 relative z-10">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                    </div>
                    <div className="text-[10px] text-slate-500 font-mono select-none px-4 py-0.5 rounded bg-white/5 max-w-[200px] truncate">
                      {p.mockType === "internship" ? "internship-assistant.vedant.dev" : "sentinel-soc.local:5000"}
                    </div>
                    <div className="w-8" />
                  </div>

                  {/* Render Visual Dashboards for Projects */}
                  <div className="flex-1 p-5 bg-slate-950/60 font-mono text-xs overflow-y-auto space-y-4 select-none relative z-10">
                    {p.mockType === "internship" ? (
                      /* Internship Assistant Mock Dashboard */
                      <div className="space-y-3.5">
                        <div className="flex justify-between items-center bg-white/5 border border-white/10 rounded-lg p-2.5">
                          <span className="text-[11px] text-slate-400">Aggregated Listings</span>
                          <span className="text-sm font-bold text-emerald-400">542 Opportunities</span>
                        </div>
                        <div className="space-y-2">
                          <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Matched Results for Resume.pdf</div>
                          <div className="border border-emerald-500/20 bg-emerald-500/5 rounded-lg p-2.5 space-y-1.5">
                            <div className="flex justify-between items-center">
                              <span className="text-white text-[11px] font-bold">Probox AI Developer</span>
                              <span className="px-2 py-0.5 rounded text-[8px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">94% Match</span>
                            </div>
                            <div className="text-[10px] text-slate-400 line-clamp-1">Requirements: Next.js, LLMs, API integration</div>
                          </div>
                          <div className="border border-white/5 bg-white/5 rounded-lg p-2.5 space-y-1.5">
                            <div className="flex justify-between items-center">
                              <span className="text-white text-[11px]">Vercel Frontend Intern</span>
                              <span className="px-2 py-0.5 rounded text-[8px] bg-indigo-500/20 text-indigo-300">89% Match</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* Sentinel SOC Dashboard */
                      <div className="space-y-3">
                        <div className="flex items-center justify-between border-b border-white/5 pb-2">
                          <div className="flex items-center gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">System Logs Active</span>
                          </div>
                          <span className="text-[10px] text-slate-500">1024 Events/Sec</span>
                        </div>
                        <div className="space-y-1.5">
                          <div className="p-2 rounded bg-red-500/10 border border-red-500/20 flex items-start gap-2">
                            <AlertCircle className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                            <div className="text-[10px] space-y-0.5 text-red-200">
                              <div className="font-bold flex items-center justify-between">
                                <span>CRITICAL: Brute-Force Alert</span>
                                <span>22:25:01</span>
                              </div>
                              <div>IP: 192.168.1.104 | Twilio Alert Triggered</div>
                            </div>
                          </div>
                          <div className="p-2 rounded bg-slate-900/60 border border-white/5 flex items-start gap-2">
                            <Terminal className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                            <div className="text-[10px] text-slate-400">
                              <span>INFO: IP Correlation analyzed. 992 alerts normal.</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Info Description Card */}
                <div className="lg:col-span-6 space-y-6 order-1 lg:order-2 relative z-10">
                  <div className="space-y-2">
                    <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                      {p.title}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tech.map((badge) => (
                        <span
                          key={badge}
                          className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider bg-white/5 text-slate-300 border border-white/10"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-slate-400 leading-relaxed font-light text-sm sm:text-base">
                    {p.description}
                  </p>

                  {/* Bullet Highlights */}
                  <div className="space-y-2.5">
                    {p.highlights.map((highlight, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300 font-light">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>

                  <hr className="border-white/5" />

                  {/* Links */}
                  <div className="flex gap-4">
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all duration-300 cursor-pointer select-none"
                    >
                      <Github className="w-4 h-4" />
                      GitHub Repo
                    </a>
                    {p.demoUrl && (
                      <a
                        href={p.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-600 transition-all duration-300 cursor-pointer shadow-md shadow-emerald-500/10 select-none"
                      >
                        Live Demo
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
