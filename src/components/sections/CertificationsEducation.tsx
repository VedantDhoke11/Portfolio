"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, ExternalLink, Calendar, BookOpen } from "lucide-react";

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  driveUrl: string;
  skills: string[];
}

const CERTIFICATES: Certificate[] = [
  {
    title: "Programming in Java",
    issuer: "IIT (via NPTEL)",
    date: "Jul 2024 – Nov 2024",
    driveUrl: "https://drive.google.com/file/d/1joHRVTFS4aLiezUG7ta_BkoNlPtYjNBo/view?usp=drive_link",
    skills: ["Java", "OOP Concepts", "Algorithms"],
  },
  {
    title: "Google AI & ML Virtual Internship",
    issuer: "Eduskills Foundation (Google)",
    date: "Jul 2024 – Sep 2024",
    driveUrl: "https://drive.google.com/file/d/1jIKgC9LF015cOeaqv-btpa8wtJeKdvcB/view?usp=sharing",
    skills: ["Machine Learning", "Neural Networks", "Google Cloud AI"],
  },
];

export default function CertificationsEducation() {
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

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Accent Light Spots */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch"
        >
          {/* Left Column: Education (5 cols) */}
          <div id="education" className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <motion.div variants={itemVariants} className="space-y-2">
              <span className="text-emerald-400 font-semibold tracking-wider text-xs uppercase">Academics</span>
              <h2 className="text-3xl font-bold tracking-tight text-white">Education</h2>
              <p className="text-slate-400 font-light text-sm">
                Expected academic milestones and core specialization paths.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex-1 glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 relative flex flex-col justify-between shadow-xl"
            >
              {/* Corner accent glow */}
              <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-emerald-500/5 blur-2xl pointer-events-none" />

              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-emerald-400">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="px-2 py-0.5 rounded text-[8px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 uppercase">
                      Bachelor of Engineering
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1">
                      Artificial Intelligence & Data Science
                    </h3>
                  </div>
                </div>

                <hr className="border-white/5" />

                <div className="space-y-3 font-light text-slate-300 text-sm">
                  <p className="font-semibold text-white">
                    {"Vasantdada Patil Pratishthan's College of Engineering"}
                  </p>
                  <p className="text-xs text-slate-400">Mumbai University</p>
                  
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 pt-1">
                    <Calendar className="w-4 h-4" />
                    <span>2023 – 2027 (Expected Graduation)</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <BookOpen className="w-4 h-4" />
                    <span>Focus on RAG, OCR, neural networks, data systems</span>
                  </div>
                </div>
              </div>

              {/* CGPA display */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-light">Cumulative GPA (Sem I-V)</span>
                <span className="text-2xl font-black text-emerald-400">8.04 / 10</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Certifications (7 cols) */}
          <div id="certifications" className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <motion.div variants={itemVariants} className="space-y-2">
              <span className="text-emerald-400 font-semibold tracking-wider text-xs uppercase">Credentials</span>
              <h2 className="text-3xl font-bold tracking-tight text-white">Certifications</h2>
              <p className="text-slate-400 font-light text-sm">
                Industry-verified specialized certifications and professional coursework validation.
              </p>
            </motion.div>

            <div className="flex-1 space-y-4">
              {CERTIFICATES.map((cert, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="glass-panel glass-panel-hover p-6 rounded-2xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-violet-400 shrink-0">
                      <Award className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-white text-base leading-snug">{cert.title}</h4>
                      <p className="text-xs text-violet-400 font-medium">{cert.issuer}</p>
                      <p className="text-[11px] text-slate-500 font-light flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {cert.date}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {cert.skills.map((s) => (
                          <span key={s} className="px-2 py-0.5 rounded-lg text-[9px] font-mono bg-white/5 text-slate-400 border border-white/5">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <a
                    href={cert.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-white/5 hover:bg-emerald-500/15 border border-white/10 hover:border-emerald-500/30 text-slate-300 hover:text-emerald-400 transition-all duration-300 shrink-0 self-start sm:self-auto cursor-pointer"
                  >
                    <span>Verify</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
