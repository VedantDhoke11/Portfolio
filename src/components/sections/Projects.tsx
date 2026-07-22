"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, AlertCircle, ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: "ai" | "security" | "freelance" | "all";
  tech: string[];
  description: string;
  highlights: string[];
  githubUrl?: string;
  demoUrl?: string;
  mockType: "internship" | "sentinel" | "sports-academy";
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
    mockType: "sentinel"
  },
  {
    id: "sports-academy",
    title: "Friends Sports Academy Management App",
    category: "freelance",
    tech: ["React (Mobile-first)", "Supabase", "PostgreSQL", "WhatsApp Gateway", "Recharts", "Tailwind CSS"],
    description: "A mobile-first administrative platform built for Friends Sports Academy to streamline operations, manage student rosters, orchestrate training schedules, and track financial metrics.",
    highlights: [
      "Designed a responsive mobile-first administrative portal with role-based logins and light/dark theme toggles.",
      "Built student and batch directories supporting real-time search, multi-sport categorizations, and enrollment tracking.",
      "Engineered a customized WhatsApp notification gateway to dispatch automated pending-fee reminders directly to parents.",
      "Integrated comprehensive analytical dashboards for tracking monthly P&L summaries and 30-day attendance trends."
    ],
    mockType: "sports-academy"
  }
];

const SPORTS_ACADEMY_SCREENSHOTS = [
  { src: "/screenshots/sports-academy-2.jpg", title: "Admin Dashboard Overview" },
  { src: "/screenshots/sports-academy-6.jpg", title: "Academy Hub Control Center" },
  { src: "/screenshots/sports-academy-3.jpg", title: "Student Roster Directory" },
  { src: "/screenshots/sports-academy-5.jpg", title: "Batch & Coach Schedules" },
  { src: "/screenshots/sports-academy-9.jpg", title: "WhatsApp Automated Reminders" },
  { src: "/screenshots/sports-academy-10.jpg", title: "Financial Analytics P&L" },
  { src: "/screenshots/sports-academy-11.jpg", title: "Attendance Trends & Analytics" },
  { src: "/screenshots/sports-academy-12.jpg", title: "Expense Registry & Logs" },
  { src: "/screenshots/sports-academy-7.jpg", title: "Settings - Light Mode Theme" },
  { src: "/screenshots/sports-academy-8.jpg", title: "Settings - Dark Mode Theme" },
  { src: "/screenshots/sports-academy-1.jpg", title: "Portal Login Screen" }
];

function ScreenshotCarousel() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const nextSlide = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCurrentIdx((prev) => (prev + 1) % SPORTS_ACADEMY_SCREENSHOTS.length);
  };

  const prevSlide = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCurrentIdx((prev) => (prev - 1 + SPORTS_ACADEMY_SCREENSHOTS.length) % SPORTS_ACADEMY_SCREENSHOTS.length);
  };

  // Keyboard navigation when zoomed
  useEffect(() => {
    if (!isZoomed) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        prevSlide();
      } else if (e.key === "Escape") {
        setIsZoomed(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isZoomed]);

  const active = SPORTS_ACADEMY_SCREENSHOTS[currentIdx];

  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-3 relative bg-slate-950/60 overflow-hidden select-none">
      {/* Device Frame (clickable to zoom) */}
      <div 
        onClick={() => setIsZoomed(true)}
        className="w-[210px] h-[420px] border-[8px] border-slate-800 rounded-[32px] bg-black overflow-hidden relative shadow-2xl flex flex-col shrink-0 mt-1 cursor-zoom-in group/phone hover:border-emerald-500/30 transition-colors duration-300"
      >
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-3 bg-slate-800 rounded-b-md z-20 flex items-center justify-center">
          <div className="w-2.5 h-0.5 bg-black rounded-full" />
        </div>
        
        {/* Hover zoom overlay */}
        <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/phone:opacity-100 transition-opacity duration-300 z-10 flex flex-col items-center justify-center gap-1 text-white font-sans">
          <ZoomIn className="w-6 h-6 text-emerald-400 drop-shadow-md animate-pulse" />
          <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-300 drop-shadow-md">Click to Expand</span>
        </div>

        {/* Image display */}
        <div className="flex-1 relative w-full h-full bg-slate-950 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentIdx}
              src={active.src}
              alt={active.title}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.25 }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>
        </div>

        {/* Screen Title overlay inside phone */}
        <div className="absolute bottom-2 left-2 right-2 px-1.5 py-0.5 bg-slate-950/90 backdrop-blur-xs border border-white/5 rounded text-[9px] font-mono text-emerald-400 text-center truncate z-20">
          {active.title}
        </div>
      </div>

      {/* Control Buttons */}
      <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-30">
        <button
          onClick={prevSlide}
          className="w-8 h-8 rounded-full bg-slate-900/90 hover:bg-slate-800 text-white flex items-center justify-center border border-white/10 pointer-events-auto transition-all cursor-pointer shadow-md active:scale-95"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={nextSlide}
          className="w-8 h-8 rounded-full bg-slate-900/90 hover:bg-slate-800 text-white flex items-center justify-center border border-white/10 pointer-events-auto transition-all cursor-pointer shadow-md active:scale-95"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Dots Indicator */}
      <div className="flex gap-1 justify-center mt-1 z-30 max-w-full flex-wrap px-4">
        {SPORTS_ACADEMY_SCREENSHOTS.map((_, idx) => (
          <button
            key={idx}
            onClick={(e) => {
              e.stopPropagation();
              setCurrentIdx(idx);
            }}
            className={`w-1 h-1 rounded-full transition-all cursor-pointer ${
              idx === currentIdx ? "bg-emerald-400 w-2.5" : "bg-white/15 hover:bg-white/30"
            }`}
          />
        ))}
      </div>

      {/* Lightbox / Zoom Modal */}
      <AnimatePresence>
        {isZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-[999] flex flex-col items-center justify-center p-4"
            onClick={() => setIsZoomed(false)}
          >
            {/* Modal Content Wrapper */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-full max-h-[85vh] flex flex-col items-center justify-center gap-4 px-12"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Expanded Mockup Frame */}
              <div className="w-[280px] xs:w-[320px] h-[560px] xs:h-[640px] border-[8px] border-slate-800 rounded-[36px] bg-black overflow-hidden relative shadow-2xl flex flex-col shrink-0">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-4 bg-slate-800 rounded-b-xl z-20 flex items-center justify-center">
                  <div className="w-3 h-1 bg-black rounded-full" />
                </div>
                
                {/* Full Image with Key for Slide change updates */}
                <div className="flex-1 relative w-full h-full bg-slate-950 overflow-y-auto">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentIdx}
                      src={active.src}
                      alt={active.title}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="w-full h-auto object-contain"
                    />
                  </AnimatePresence>
                </div>

                {/* Screen Title overlay inside phone */}
                <div className="absolute bottom-2 left-2 right-2 px-3 py-1 bg-slate-950/95 backdrop-blur-xs border border-white/10 rounded-lg text-xs font-mono text-emerald-400 text-center truncate z-20">
                  {active.title}
                </div>
              </div>

              {/* Modal Navigation Buttons (outside phone frame) */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 xs:-translate-x-8 z-50">
                <button
                  onClick={prevSlide}
                  className="w-10 h-10 rounded-full bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center border border-white/10 cursor-pointer shadow-lg hover:border-emerald-500/30 transition-all active:scale-95"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              </div>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 xs:translate-x-8 z-50">
                <button
                  onClick={nextSlide}
                  className="w-10 h-10 rounded-full bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center border border-white/10 cursor-pointer shadow-lg hover:border-emerald-500/30 transition-all active:scale-95"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
              
              {/* Close indicator/control outside modal */}
              <button
                onClick={() => setIsZoomed(false)}
                className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 rounded-xl text-xs font-bold cursor-pointer transition-all active:scale-95 shadow-lg shadow-emerald-500/10"
              >
                Close Preview
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<"all" | "ai" | "security" | "freelance">("all");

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
            {(["all", "ai", "security", "freelance"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer select-none ${
                  filter === cat
                    ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {cat === "all" ? "All Work" : cat === "ai" ? "AI / RAG" : cat === "security" ? "Security / Flask" : "Freelance Work"}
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
                <div className={`lg:col-span-6 w-full ${p.mockType === "sports-academy" ? "h-[520px]" : "h-[340px]"} rounded-2xl glass-panel border border-white/5 overflow-hidden flex flex-col shadow-2xl relative group-hover:border-emerald-500/20 order-2 lg:order-1 transition-all duration-300`}>
                  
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
                      {p.mockType === "internship" ? "internship-assistant.vedant.dev" : p.mockType === "sentinel" ? "sentinel-soc.local:5000" : "academy.friends-sports.in"}
                    </div>
                    <div className="w-8" />
                  </div>

                  {/* Render Visual Dashboards for Projects */}
                  <div className="flex-1 bg-slate-950/60 font-mono text-xs overflow-hidden select-none relative z-10 flex flex-col h-full animate-fade-in">
                    {p.mockType === "internship" ? (
                      /* Internship Assistant Mock Dashboard */
                      <div className="space-y-4 p-5 overflow-y-auto flex-1">
                        {/* Upper Stat widgets */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex flex-col justify-between">
                            <span className="text-[10px] text-slate-500 uppercase tracking-wider">Aggregated Opportunities</span>
                            <span className="text-base font-bold text-emerald-400 mt-1">542 Listings</span>
                          </div>
                          <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex flex-col justify-between">
                            <span className="text-[10px] text-slate-500 uppercase tracking-wider">User Match Ratio</span>
                            <span className="text-base font-bold text-violet-400 mt-1">94% Score</span>
                          </div>
                        </div>

                        {/* Resume Scan Simulation */}
                        <div className="space-y-2">
                          <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Active Analysis Pipeline</div>
                          <div className="border border-emerald-500/20 bg-emerald-500/5 rounded-xl p-3 space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-white text-[11px] font-bold">Resume_Vedant.pdf</span>
                              <span className="px-2 py-0.5 rounded text-[8px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Scan Success</span>
                            </div>
                            {/* Horizontal matching meter */}
                            <div className="space-y-1">
                              <div className="flex justify-between text-[9px] text-slate-400">
                                <span>Embedding Match</span>
                                <span>94.2%</span>
                              </div>
                              <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                                <div className="bg-emerald-500 h-full rounded-full" style={{ width: "94.2%" }} />
                              </div>
                            </div>
                            <div className="text-[10px] text-slate-400 line-clamp-1">Skill Gap: 0 detected. Suggesting AI Engineer positions.</div>
                          </div>
                        </div>
                      </div>
                    ) : p.mockType === "sentinel" ? (
                      /* Sentinel SOC Dashboard */
                      <div className="space-y-3 p-5 overflow-y-auto flex-1">
                        {/* Status bar */}
                        <div className="flex items-center justify-between border-b border-white/5 pb-2">
                          <div className="flex items-center gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">Live Traffic Socket Connect</span>
                          </div>
                          <span className="text-[10px] text-slate-500">1,024 Events/Sec</span>
                        </div>

                        {/* System Log Terminal Output */}
                        <div className="space-y-1.5 leading-relaxed text-[10px]">
                          <div className="flex gap-2">
                            <span className="text-violet-400 font-bold">INFO:</span>
                            <span className="text-slate-400">Socket.io channel created. Syncing event loops...</span>
                          </div>
                          <div className="flex gap-2">
                            <span className="text-emerald-400 font-bold">OK:</span>
                            <span className="text-slate-400">Twilio gateway response verified [SMS active]</span>
                          </div>
                          
                          {/* Highlighted Cyber Intrusion Warning box */}
                          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/25 flex items-start gap-2.5 mt-2">
                            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                            <div className="space-y-1 text-red-200">
                              <div className="font-bold flex items-center justify-between gap-4">
                                <span>CORRELATION ALERT: Brute-Force IP</span>
                                <span>22:51:04</span>
                              </div>
                              <div className="text-slate-400 font-mono text-[9px]">
                                Attacker: <span className="text-red-400 font-bold">192.168.1.104</span> | Vector: Login Bypass | SMS Dispatched
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* Sports Academy App Carousel */
                      <div className="flex-1 overflow-hidden relative flex flex-col h-full bg-slate-950/20">
                        <ScreenshotCarousel />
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
                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all duration-300 cursor-pointer select-none"
                      >
                        <Github className="w-4 h-4" />
                        GitHub Repo
                      </a>
                    )}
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
