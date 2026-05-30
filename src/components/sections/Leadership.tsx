"use client";

import { motion } from "framer-motion";
import { Coins, Trophy, CheckSquare, Target } from "lucide-react";

interface LeadershipRole {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  highlights: string[];
  color: string;
}

const ROLES: LeadershipRole[] = [
  {
    icon: <Coins className="w-6 h-6 text-emerald-400" />,
    title: "Treasurer",
    subtitle: "AISAC, Aurora Tech Fest & Plutonium Hackathon",
    highlights: [
      "Directed event budgeting and cashflows for multiple college technical fests.",
      "Coordinated sponsorship outreach to secure funding from industry partners.",
      "Managed financial books, receipts, and allocations for event infrastructure."
    ],
    color: "emerald"
  },
  {
    icon: <Trophy className="w-6 h-6 text-violet-400" />,
    title: "Captain",
    subtitle: "College Volleyball Team",
    highlights: [
      "Led the college volleyball team in competitive inter-college tournaments.",
      "Supervised training schedules, physical drills, and tactical gameplans.",
      "Promoted team cohesion, conflict resolution, and motivational leadership."
    ],
    color: "violet"
  }
];

export default function Leadership() {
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
    <section id="leadership" className="py-24 bg-slate-900/40 relative overflow-hidden">
      {/* Background glow spotlights */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
          <span className="text-emerald-400 font-semibold tracking-wider text-xs uppercase">Extracurriculars</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Leadership & Activities</h2>
          <p className="text-slate-400 font-light text-sm sm:text-base">
            Coordination and sports leadership experiences demonstrating communication, resource planning, and team management skills.
          </p>
        </div>

        {/* Leadership Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch"
        >
          {ROLES.map((role, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="glass-panel glass-panel-hover p-6 sm:p-8 rounded-2xl border border-white/5 flex flex-col justify-between relative shadow-xl overflow-hidden"
            >
              {/* Subtle radial spot color indicators */}
              <div 
                className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-[60px] pointer-events-none opacity-40 ${
                  role.color === "emerald" ? "bg-emerald-500/20" : "bg-violet-600/20"
                }`} 
              />

              <div className="space-y-6 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 shrink-0">
                    {role.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white leading-tight">
                      {role.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 font-medium italic">
                      {role.subtitle}
                    </p>
                  </div>
                </div>

                <hr className="border-white/5" />

                <div className="space-y-4">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5 text-slate-400" />
                    Key Milestones
                  </p>
                  <ul className="space-y-3.5">
                    {role.highlights.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3 text-sm text-slate-300 font-light leading-relaxed">
                        <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
