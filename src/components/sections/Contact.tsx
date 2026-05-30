"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Github, ArrowUpRight } from "lucide-react";

interface ContactChannel {
  name: string;
  icon: React.ReactNode;
  value: string;
  href: string;
  description: string;
  colorClass: string;
}

const CHANNELS: ContactChannel[] = [
  {
    name: "Email",
    icon: <Mail className="w-6 h-6 text-emerald-400" />,
    value: "vedantdhoke311@gmail.com",
    href: "mailto:vedantdhoke311@gmail.com",
    description: "Drop a direct note for roles or opportunities.",
    colorClass: "group-hover:border-emerald-500/30 group-hover:text-emerald-400",
  },
  {
    name: "LinkedIn",
    icon: <Linkedin className="w-6 h-6 text-blue-400" />,
    value: "linkedin.com/in/vedant-dhoke",
    href: "https://linkedin.com/in/vedant-dhoke",
    description: "Connect professionally and message anytime.",
    colorClass: "group-hover:border-blue-500/30 group-hover:text-blue-400",
  },
  {
    name: "GitHub",
    icon: <Github className="w-6 h-6 text-slate-300" />,
    value: "github.com/VedantDhoke11",
    href: "https://github.com/VedantDhoke11",
    description: "Explore my RAG, OCR, and AI source repositories.",
    colorClass: "group-hover:border-slate-500/30 group-hover:text-white",
  },
];

export default function Contact() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const { currentTarget, clientX, clientY } = e;
    const rect = currentTarget.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    currentTarget.style.setProperty("--mouse-x", `${x}px`);
    currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section id="contact" className="py-28 bg-slate-950 relative overflow-hidden">
      {/* Background radial blurs */}
      <div className="absolute bottom-0 right-1/4 w-[350px] h-[350px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-violet-600/5 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-emerald-400 font-semibold tracking-wider text-xs uppercase">Get In Touch</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">{"Let's Connect"}</h2>
          <p className="text-slate-400 font-light text-sm sm:text-base leading-relaxed">
            I am actively seeking software engineering, AI engineering, or full-stack internships 
            and full-time opportunities. Reach out directly through any of the channels below.
          </p>
        </div>

        {/* Contact Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {CHANNELS.map((channel, idx) => (
            <motion.a
              key={idx}
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants}
              onMouseMove={handleMouseMove}
              className="group glass-panel p-6 rounded-2xl border border-white/5 flex flex-col justify-between hover:bg-slate-900/60 transition-all duration-300 relative shadow-lg min-h-[220px] cursor-pointer overflow-hidden"
            >
              {/* Interactive cursor spotlight */}
              <div className="absolute inset-0 radial-glow opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0" />

              {/* Corner arrow indicator */}
              <div className="absolute top-5 right-5 text-slate-500 group-hover:text-emerald-400 transition-colors z-10">
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>

              {/* Top area */}
              <div className="space-y-4 relative z-10">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 shrink-0 w-fit group-hover:bg-white/10 transition-colors">
                  {channel.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">
                    {channel.name}
                  </h3>
                  <p className="text-xs text-slate-400 font-light mt-1">
                    {channel.description}
                  </p>
                </div>
              </div>

              {/* Bottom value link */}
              <div className="pt-6 mt-auto border-t border-white/5 relative z-10">
                <span className={`text-xs font-semibold font-mono tracking-tight transition-colors ${channel.colorClass}`}>
                  {channel.value}
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
