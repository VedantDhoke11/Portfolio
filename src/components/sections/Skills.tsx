"use client";

import { motion } from "framer-motion";
import { Code2, LayoutGrid, BrainCircuit, Wrench, Lightbulb } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Languages",
    icon: <Code2 className="w-5 h-5 text-emerald-400" />,
    skills: ["Python", "Java", "C", "SQL"],
  },
  {
    title: "Frameworks & Libraries",
    icon: <LayoutGrid className="w-5 h-5 text-violet-400" />,
    skills: ["Next.js", "React.js", "Flask", "Supabase", "Tailwind CSS"],
  },
  {
    title: "AI & Machine Learning",
    icon: <BrainCircuit className="w-5 h-5 text-indigo-400" />,
    skills: ["RAG Pipelines", "Vector Embeddings", "LLM Integration", "OCR", "Document Intelligence"],
  },
  {
    title: "Tools & Platforms",
    icon: <Wrench className="w-5 h-5 text-blue-400" />,
    skills: ["Git", "GitHub", "Twilio", "Burp Suite", "Postman"],
  },
  {
    title: "Engineering Concepts",
    icon: <Lightbulb className="w-5 h-5 text-yellow-400" />,
    skills: ["REST API Design", "Full Stack Dev", "Anomaly Detection", "Document Systems"],
  },
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
  };

  return (
    <section id="skills" className="py-24 bg-slate-900/40 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 right-1/4 w-80 h-80 rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
          <span className="text-emerald-400 font-semibold tracking-wider text-xs uppercase">Tech Stack</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Technical Toolkit</h2>
          <p className="text-slate-400 font-light text-sm sm:text-base">
            Structured skill categories highlighting my expertise in software development and artificial intelligence.
          </p>
        </div>

        {/* Skills Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="glass-panel glass-panel-hover p-6 rounded-2xl border border-white/5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Category Header */}
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-emerald-400">
                    {category.icon}
                  </div>
                  <h3 className="font-bold text-white text-base tracking-wide">
                    {category.title}
                  </h3>
                </div>

                <hr className="border-white/5" />

                {/* Skill Badges List */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-950 text-slate-300 border border-white/5 hover:border-emerald-500/30 hover:text-emerald-300 transition-all duration-300 select-none cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
