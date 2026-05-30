"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Calendar, ExternalLink, CheckCircle2 } from "lucide-react";

interface Milestone {
  id: string;
  type: "work" | "hackathon" | "learning";
  title: string;
  subtitle: string;
  company: string;
  date: string;
  achievements: string[];
  linkText?: string;
  linkUrl?: string;
  badge?: string;
}

const MILESTONES: Milestone[] = [
  {
    id: "probox",
    type: "work",
    title: "AI Engineering Intern",
    subtitle: "AI Engineering & Document Processing",
    company: "Probox Infotech",
    date: "Jan 2026 – Mar 2026",
    achievements: [
      "Designed and deployed an AI-powered medical document processing system supporting 5+ structured report formats, reducing manual extraction effort.",
      "Built an end-to-end RAG pipeline using vector embeddings and semantic retrieval to generate patient-specific report summaries, improving quality by ~15%.",
      "Integrated OCR, document retrieval, and LLM inference modules into a unified Flask REST API for seamless processing of unstructured medical data.",
      "Benchmarked multiple OCR and LLM configurations to identify optimal combinations balancing speed and accuracy for clinical document types."
    ],
    linkText: "View Offer Letter & Completion Certificate",
    linkUrl: "https://drive.google.com/file/d/1X_3-k6UfXHv7LlmY2gfssfGvZa8Ufh-V/view?usp=drive_link",
    badge: "Professional Experience"
  },
  {
    id: "hackathon",
    type: "hackathon",
    title: "Sentinel Security Creator",
    subtitle: "Plutonium Hackathon Winner",
    company: "Aurora & AISAC Tech Fest",
    date: "28–29 Mar 2026",
    achievements: [
      "Created a real-time log-monitoring system processing 1,000+ security events with anomaly detection and multi-vector attack correlation.",
      "Integrated IP intelligence enrichment and interactive security analytics dashboards for live threat visualization and incident triage.",
      "Validated system robustness via controlled brute-force simulation (Burp Suite) and implemented Twilio-based SMS alerting for cyberattack notifications."
    ],
    badge: "Hackathon Entry"
  },
  {
    id: "internship-assistant",
    type: "learning",
    title: "Project Lead & Core Developer",
    subtitle: "AI Internship Assistant Project",
    company: "Next.js · RAG · Supabase",
    date: "Mar 2026 – May 2026",
    achievements: [
      "Aggregated 500+ internship listings from Internshala, LinkedIn, and Unstop into a unified Next.js dashboard.",
      "Implemented a RAG-based resume analysis module for automated skill-gap detection and tailored internship recommendations using vector embeddings.",
      "Developed custom matching logic to rank and surface the most relevant opportunities based on user skills, preferences, and application history."
    ],
    badge: "Featured AI Project"
  }
];

export default function Experience() {
  const [selectedId, setSelectedId] = useState<string>("probox");

  const activeMilestone = MILESTONES.find((m) => m.id === selectedId) || MILESTONES[0];

  return (
    <section id="experience" className="py-24 bg-slate-900/40 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/3 left-0 w-72 h-72 rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
          <span className="text-emerald-400 font-semibold tracking-wider text-xs uppercase">Career Timeline</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Experience & Milestones</h2>
          <p className="text-slate-400 font-light text-sm sm:text-base">
            Click on the milestones on the left to see detailed achievements, tech stacks, and credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Timeline Panel */}
          <div className="lg:col-span-5 flex flex-col justify-start relative pl-4 lg:pl-8 border-l border-white/10 space-y-6 py-2">
            {MILESTONES.map((m) => {
              const isSelected = selectedId === m.id;
              return (
                <div
                  key={m.id}
                  onClick={() => setSelectedId(m.id)}
                  className={`group relative flex flex-col cursor-pointer transition-all duration-300 pl-6 ${
                    isSelected ? "text-emerald-400 scale-[1.02]" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {/* Timeline bullet */}
                  <div
                    className={`absolute left-[-5px] top-1.5 w-[9px] h-[9px] rounded-full border transition-all duration-300 ${
                      isSelected
                        ? "bg-emerald-400 border-emerald-400 ring-4 ring-emerald-500/20"
                        : "bg-slate-950 border-white/20 group-hover:border-white/40"
                    }`}
                    style={{ left: "-21px" }}
                  />

                  {/* Date badge */}
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium mb-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{m.date}</span>
                  </div>

                  {/* Title & Organization */}
                  <h3 className="font-semibold text-white group-hover:text-emerald-300 text-sm sm:text-base transition-colors">
                    {m.title}
                  </h3>
                  <p className="text-xs text-slate-400">{m.company}</p>
                </div>
              );
            })}
          </div>

          {/* Right Detail Card Panel */}
          <div className="lg:col-span-7 flex">
            <div className="w-full glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 flex flex-col justify-between relative shadow-xl overflow-hidden min-h-[400px]">
              {/* Highlight background blob inside card */}
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMilestone.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Top row */}
                    <div className="flex flex-wrap items-center gap-2 justify-between">
                      {activeMilestone.badge && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wider bg-emerald-500/10 text-emerald-400 uppercase border border-emerald-500/20">
                          {activeMilestone.badge}
                        </span>
                      )}
                      <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                        <Briefcase className="w-3.5 h-3.5" />
                        {activeMilestone.date}
                      </span>
                    </div>

                    {/* Role Title & Subtext */}
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                        {activeMilestone.title}
                      </h3>
                      <p className="text-sm font-medium text-emerald-400/90 mt-1">
                        {activeMilestone.company}
                      </p>
                      <p className="text-xs text-slate-400 italic">
                        {activeMilestone.subtitle}
                      </p>
                    </div>

                    <hr className="border-white/5 my-4" />

                    {/* Bullet Accomplishments */}
                    <div className="space-y-3.5">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Key Deliverables
                      </p>
                      <ul className="space-y-3">
                        {activeMilestone.achievements.map((bullet, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-sm text-slate-300 font-light leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Actions / External Link */}
                  {activeMilestone.linkUrl && (
                    <div className="pt-6">
                      <a
                        href={activeMilestone.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-300 cursor-pointer"
                      >
                        <span>{activeMilestone.linkText || "View Documents"}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
